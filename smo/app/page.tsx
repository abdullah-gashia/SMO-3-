"use client";

import { useEffect, useRef, useState } from "react";
import {
  HOUSE_KEYS,
  HOUSES,
  QUESTIONS,
  scoreSubmission,
  type HouseKey,
} from "@/lib/quiz";

type Screen = "welcome" | "form" | "result";

interface ResultData {
  house: HouseKey;
  scores: Record<HouseKey, number>;
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [fullName, setFullName] = useState("");
  const [nickname, setNickname] = useState("");
  const [major, setMajor] = useState("");
  const [instagram, setInstagram] = useState("");
  const [phone, setPhone] = useState("");
  const [answers, setAnswers] = useState<Record<string, string[] | string>>({});
  const [qErrors, setQErrors] = useState<Record<string, boolean>>({});
  const [globalError, setGlobalError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ResultData | null>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  function go(s: Screen) {
    setScreen(s);
    window.scrollTo(0, 0);
  }

  // Animate bars when result screen mounts
  useEffect(() => {
    if (screen !== "result" || !barsRef.current) return;
    const fills =
      barsRef.current.querySelectorAll<HTMLSpanElement>(".bar-fill");
    const t = setTimeout(() => {
      fills.forEach((el) => {
        el.style.width = el.dataset.pct + "%";
      });
    }, 200);
    return () => clearTimeout(t);
  }, [screen, result]);

  // ── Checkbox / radio handlers ────────────────────────────────
  function toggleCheckbox(qid: string, value: string, max: number) {
    setAnswers((prev) => {
      const current = (prev[qid] as string[]) ?? [];
      if (current.includes(value)) {
        return { ...prev, [qid]: current.filter((v) => v !== value) };
      }
      if (current.length >= max) return prev;
      return { ...prev, [qid]: [...current, value] };
    });
    setQErrors((e) => ({ ...e, [qid]: false }));
  }

  function setRadio(qid: string, value: string) {
    setAnswers((prev) => ({ ...prev, [qid]: [value] }));
    setQErrors((e) => ({ ...e, [qid]: false }));
  }

  function setText(qid: string, value: string) {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  }

  // ── Submit ───────────────────────────────────────────────────
  async function handleSubmit() {
    let valid = true;
    const newErrors: Record<string, boolean> = {};

    if (!fullName.trim() || !nickname.trim()) {
      valid = false;
    }

    for (const q of QUESTIONS) {
      if (q.optional || q.noscore || q.type === "text") continue;
      const picked = answers[q.id];
      const count = Array.isArray(picked) ? picked.length : picked ? 1 : 0;
      if (count === 0) {
        valid = false;
        newErrors[q.id] = true;
      }
    }

    setQErrors(newErrors);
    setGlobalError(!valid);

    if (!valid) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          nickname: nickname.trim(),
          major: major.trim(),
          instagram: instagram.trim(),
          phone: phone.trim(),
          answers,
        }),
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      setResult({ house: data.house, scores: data.scores });
      go("result");
    } catch {
      alert("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    } finally {
      setSubmitting(false);
    }
  }

  // ── Render helpers ───────────────────────────────────────────
  function renderQuestion(q: (typeof QUESTIONS)[number]) {
    const picked = (answers[q.id] as string[] | undefined) ?? [];
    const selectedCount = picked.length;
    const max = q.max ?? 1;
    const hasError = qErrors[q.id];
    const star = q.optional || q.noscore ? "" : " *";

    return (
      <div className="q" key={q.id} id={`card_${q.id}`}>
        {q.type === "checkbox" && (
          <span className="counter">
            {selectedCount} / {max}
          </span>
        )}
        <div className="qnum">{q.num}</div>
        <div className="qtitle">
          {q.title}
          {star}
        </div>
        <div className="qhint">{q.hint}</div>

        {q.type === "text" ? (
          <div className="field">
            <textarea
              id={q.id}
              placeholder="พิมพ์ข้อความถึงพี่ๆ ได้เลย…"
              value={(answers[q.id] as string) ?? ""}
              onChange={(e) => setText(q.id, e.target.value)}
            />
          </div>
        ) : (
          <div className="opts">
            {q.options?.map((opt) => {
              const isSelected = picked.includes(opt.v);
              const isLocked =
                q.type === "checkbox" &&
                !isSelected &&
                selectedCount >= max;

              return (
                <div
                  key={opt.v}
                  className={`opt${q.type === "radio" ? " radio" : ""}${isSelected ? " selected" : ""}${isLocked ? " locked" : ""}`}
                  onClick={() => {
                    if (isLocked) return;
                    if (q.type === "checkbox") {
                      toggleCheckbox(q.id, opt.v, max);
                    } else {
                      setRadio(q.id, opt.v);
                    }
                  }}
                >
                  <span
                    className={`mark${q.type === "radio" ? " radio" : ""}${isSelected ? " checked" : ""}`}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                    >
                      <path
                        d="M2 6l3 3 5-6"
                        stroke="#1a1330"
                        strokeWidth="2.2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="label">
                    {opt.v}
                    <small>{opt.th}</small>
                  </span>
                </div>
              );
            })}
          </div>
        )}

        <div className={`err${hasError ? " show" : ""}`}>
          ⚠️ ข้อนี้ต้องเลือกอย่างน้อย 1 ข้อ
        </div>
      </div>
    );
  }

  // ── Result screen ────────────────────────────────────────────
  function renderResult() {
    if (!result) return null;
    const h = HOUSES[result.house];
    const max = Math.max(...HOUSE_KEYS.map((k) => result.scores[k]), 1);
    const sorted = [...HOUSE_KEYS].sort(
      (a, b) => result.scores[b] - result.scores[a]
    );

    return (
      <div className="wrap result">
        <div
          className="planet"
          style={{
            background: `radial-gradient(circle at 35% 30%, ${h.hex}, #2a1f3d 90%)`,
            boxShadow: `0 0 70px -10px ${h.hex}`,
          }}
        >
          {h.emoji}
        </div>
        <div className="res-tag">Your house is</div>
        <div className="res-house" style={{ color: h.hex }}>
          {h.name}
        </div>
        <div className="res-desc">{h.desc}</div>

        <div className="bars" ref={barsRef}>
          {sorted.map((k) => {
            const pct = Math.round((result.scores[k] / max) * 100);
            return (
              <div className="bar-row" key={k}>
                <span
                  className="bar-name"
                  style={{ color: HOUSES[k].hex }}
                >
                  {HOUSES[k].emoji} {HOUSES[k].name}
                </span>
                <span className="bar-track">
                  <span
                    className="bar-fill"
                    data-pct={pct}
                    style={{ background: HOUSES[k].hex, width: 0 }}
                  />
                </span>
                <span className="bar-val">{result.scores[k]}</span>
              </div>
            );
          })}
        </div>

        <div className="res-note">
          บันทึกคำตอบเรียบร้อยแล้ว 💫 เดี๋ยวพี่ๆ จะติดต่อกลับไปนะ
          <br />
          &ldquo;ทุกดวงดาวมีพื้นที่ของตัวเองเสมอ&rdquo;
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space" />
      <div className="stars" />

      {/* ── Welcome ── */}
      <section
        className={`screen${screen === "welcome" ? " active" : ""}`}
        id="welcome"
      >
        <div className="wrap welcome">
          <div className="kicker">Student Affairs · House Sorting</div>
          <h1 className="title">
            Find Your
            <br />
            Orbit
          </h1>
          <div className="planetline">🏅 🌟 🌿 💗 🪐</div>
          <p className="lead en">
            Welcome to our universe! ✨ This form helps you find the house that
            best matches your personality, interests, and energy — a space to
            connect with friends, seniors, and a community that feels like home.
            There are no right or wrong answers. Just be yourself.
          </p>
          <div className="divider" />
          <p className="lead">
            ยินดีต้อนรับเข้าสู่จักรวาลของพวกเรา ✨
            แบบฟอร์มนี้จะช่วยให้น้องๆ ได้อยู่ในบ้านที่เข้ากับ personality
            ความสนใจ และ energy ของตัวเองมากที่สุด เพื่อให้เจอเพื่อน พี่ และ
            community ที่สบายใจที่สุด 💫 ไม่มีคำตอบถูกหรือผิด
            ตอบตามความเป็นตัวเองได้เลยนะ 🌷
          </p>
          <div style={{ marginTop: 34, display: "flex", gap: 12 }}>
            <button className="btn" onClick={() => go("form")}>
              เริ่มเลย · Begin →
            </button>
          </div>
        </div>
      </section>

      {/* ── Form ── */}
      <section
        className={`screen${screen === "form" ? " active" : ""}`}
        id="form"
      >
        <div className="wrap">
          <div className="formhead">
            <div className="section-tag">Section 1</div>
            <div className="section-title">About You · ข้อมูลของน้อง</div>
          </div>

          <div className="q">
            <div className="field">
              <label>Full name (ชื่อ-นามสกุล) *</label>
              <input
                type="text"
                placeholder="ชื่อ นามสกุล"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Nickname (ชื่อเล่น) *</label>
              <input
                type="text"
                placeholder="ชื่อเล่น"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Major (สาขา)</label>
              <input
                type="text"
                placeholder="สาขาวิชา"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Instagram (IG)</label>
              <input
                type="text"
                placeholder="@username"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Phone number (เบอร์โทร)</label>
              <input
                type="text"
                placeholder="0XX-XXX-XXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="formhead">
            <div className="section-tag">Section 2 · Your Vibe 🌙</div>
            <div className="section-title">ความสนใจและบุคลิกภาพ</div>
          </div>

          {QUESTIONS.map(renderQuestion)}

          <div className={`err${globalError ? " show" : ""}`} id="formErr">
            ⚠️ กรุณากรอกชื่อ–นามสกุล, ชื่อเล่น และตอบทุกข้อที่มี *
            ให้ครบนะ
          </div>

          <div className="submitbar">
            <button
              className="btn"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? "กำลังส่ง…" : "ส่งคำตอบ · Find my house ✨"}
            </button>
          </div>
        </div>
      </section>

      {/* ── Result ── */}
      <section
        className={`screen${screen === "result" ? " active" : ""}`}
        id="result"
      >
        {renderResult()}
      </section>
    </>
  );
}
