"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { HOUSE_KEYS, HOUSES } from "@/lib/quiz";

interface SubmissionRow {
  id: number;
  createdAt: Date;
  fullName: string;
  nickname: string;
  major: string | null;
  instagram: string | null;
  phone: string | null;
  house: string;
  // Prisma returns Json columns as JsonValue (may be null at the type level)
  scores: Record<string, number> | null;
  answers: Record<string, string[] | string> | null;
}

type SortKey = keyof SubmissionRow;

function fmtTime(d: Date) {
  return new Date(d).toLocaleString("th-TH", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function listOf(val: string[] | string | undefined): string {
  if (!val) return "-";
  const arr = Array.isArray(val) ? val : [val];
  return arr.length ? arr.join(", ") : "-";
}

function j(val: string[] | string | undefined): string {
  if (!val) return "";
  const arr = Array.isArray(val) ? val : [val];
  return arr.join(" | ");
}

function csvCell(v: unknown): string {
  const s = v == null ? "" : String(v);
  return `"${s.replace(/"/g, '""')}"`;
}

export default function DashboardTable({
  submissions,
}: {
  submissions: SubmissionRow[];
}) {
  const router = useRouter();
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortDir, setSortDir] = useState<1 | -1>(-1);

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === 1 ? -1 : 1));
    } else {
      setSortKey(key);
      setSortDir(1);
    }
  }

  const counts: Record<string, number> = {};
  HOUSE_KEYS.forEach((k) => (counts[k] = 0));
  submissions.forEach((s) => {
    if (s.house in counts) counts[s.house]++;
  });

  const sorted = [...submissions].sort((a, b) => {
    const rawX = a[sortKey];
    const rawY = b[sortKey];
    const x: string | number =
      rawX instanceof Date
        ? rawX.getTime()
        : rawX == null
          ? ""
          : String(rawX);
    const y: string | number =
      rawY instanceof Date
        ? rawY.getTime()
        : rawY == null
          ? ""
          : String(rawY);
    if (x > y) return sortDir;
    if (x < y) return -sortDir;
    return 0;
  });

  function exportCSV() {
    if (!submissions.length) {
      alert("ยังไม่มีข้อมูล");
      return;
    }
    const head = [
      "เวลา",
      "ชื่อเล่น",
      "ชื่อ-สกุล",
      "สาขา",
      "IG",
      "เบอร์",
      "บ้านที่ได้",
      ...HOUSE_KEYS.map((k) => "คะแนน " + HOUSES[k].name),
      "Q6",
      "Q7",
      "Q8",
      "Q9",
      "Q10",
      "Q11",
      "Q14",
      "Q15",
      "Q16",
    ];

    const rows = submissions.map((s) => {
      const a = s.answers ?? {};
      return [
        fmtTime(s.createdAt),
        s.nickname,
        s.fullName,
        s.major ?? "",
        s.instagram ?? "",
        s.phone ?? "",
        HOUSES[s.house as keyof typeof HOUSES]?.name ?? s.house,
        ...HOUSE_KEYS.map((k) => (s.scores ?? {})[k] ?? 0),
        j(a.q6),
        j(a.q7),
        j(a.q8),
        j(a.q9),
        j(a.q10),
        j(a.q11),
        j(a.q14),
        j(a.q15),
        (a.q16 as string) || "",
      ];
    });

    const csv =
      "﻿" +
      [head, ...rows]
        .map((row) => row.map(csvCell).join(","))
        .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "find-your-orbit.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="wrap-dash">
      <div className="admin">
        <h2>📡 SMO Dashboard</h2>
        <p className="admin-sub">
          คำตอบของน้องๆ ทั้งหมด — เห็นเฉพาะพี่สโมที่เข้าผ่านลิงก์ลับ
        </p>

        <div className="toolbar">
          <button className="pill" onClick={exportCSV}>
            ⬇️ Export CSV
          </button>
          <button className="pill" onClick={() => router.refresh()}>
            🔄 Refresh
          </button>
          <a className="pill" href="/">
            ← หน้าฟอร์ม
          </a>
        </div>

        <div className="stat-grid">
          <div className="stat">
            <div className="n">{submissions.length}</div>
            <div className="l">ทั้งหมด</div>
          </div>
          {HOUSE_KEYS.map((k) => (
            <div className="stat" key={k}>
              <div className="n" style={{ color: HOUSES[k].hex }}>
                {counts[k]}
              </div>
              <div className="l">
                {HOUSES[k].emoji} {HOUSES[k].name}
              </div>
            </div>
          ))}
        </div>

        {submissions.length === 0 ? (
          <div className="empty">ยังไม่มีคำตอบเข้ามา 🌙</div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  {(
                    [
                      ["createdAt", "เวลา"],
                      ["nickname", "ชื่อเล่น"],
                      ["fullName", "ชื่อ-สกุล"],
                    ] as [SortKey, string][]
                  ).map(([key, label]) => (
                    <th key={key} onClick={() => handleSort(key)}>
                      {label}{" "}
                      {sortKey === key ? (sortDir === 1 ? "▲" : "▼") : ""}
                    </th>
                  ))}
                  <th>สาขา</th>
                  <th>IG</th>
                  <th>เบอร์</th>
                  <th onClick={() => handleSort("house")}>
                    บ้าน{" "}
                    {sortKey === "house" ? (sortDir === 1 ? "▲" : "▼") : ""}
                  </th>
                  <th>คะแนน 5 บ้าน</th>
                  <th>Q6</th>
                  <th>Q7</th>
                  <th>Q8</th>
                  <th>Q9</th>
                  <th>Q10 / Q11</th>
                  <th>เพื่อน Q14</th>
                  <th>อยากได้ Q15</th>
                  <th>ข้อความ Q16</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((s) => {
                  const houseInfo =
                    HOUSES[s.house as keyof typeof HOUSES];
                  const sc = HOUSE_KEYS.map(
                    (k) =>
                      `${HOUSES[k].emoji}${(s.scores ?? {})[k] ?? 0}`
                  ).join(" · ");
                  const a = s.answers ?? {};

                  return (
                    <tr key={s.id}>
                      <td className="ans">{fmtTime(s.createdAt)}</td>
                      <td>
                        <b>{s.nickname}</b>
                      </td>
                      <td>{s.fullName}</td>
                      <td className="ans">{s.major ?? "-"}</td>
                      <td className="ans">{s.instagram ?? "-"}</td>
                      <td className="ans">{s.phone ?? "-"}</td>
                      <td>
                        {houseInfo ? (
                          <span
                            className="chip"
                            style={{ background: houseInfo.hex }}
                          >
                            {houseInfo.emoji} {houseInfo.name}
                          </span>
                        ) : (
                          s.house
                        )}
                      </td>
                      <td className="ans">{sc}</td>
                      <td className="ans">{listOf(a.q6)}</td>
                      <td className="ans">{listOf(a.q7)}</td>
                      <td className="ans">{listOf(a.q8)}</td>
                      <td className="ans">{listOf(a.q9)}</td>
                      <td className="ans">
                        {listOf(a.q10)}
                        <br />
                        {listOf(a.q11)}
                      </td>
                      <td className="ans">{listOf(a.q14)}</td>
                      <td className="ans">{listOf(a.q15)}</td>
                      <td className="ans">{(a.q16 as string) || "-"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
