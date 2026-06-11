export type HouseKey = "mars" | "supernova" | "polaris" | "venus" | "saturn";

export interface HouseMeta {
  name: string;
  emoji: string;
  hex: string;
  desc: string;
}

export interface QuestionOption {
  v: string;
  th: string;
  score?: Partial<Record<HouseKey, number>>;
}

export interface Question {
  id: string;
  type: "checkbox" | "radio" | "text";
  max?: number;
  num: string;
  title: string;
  hint: string;
  options?: QuestionOption[];
  noscore?: boolean;
  optional?: boolean;
  weight?: number;
}

export const HOUSES: Record<HouseKey, HouseMeta> = {
  mars: {
    name: "Mars",
    emoji: "🏅",
    hex: "#e5634d",
    desc: "สายกีฬา ลุย ท้าทาย พลังงานล้นเหลือ ชอบกิจกรรม outdoor และการแข่งขัน",
  },
  supernova: {
    name: "Supernova",
    emoji: "🌟",
    hex: "#ffd66b",
    desc: "สาย performance เต้น ร้องเพลง ขึ้นเวที ทำคอนเทนต์ เกิดมาเพื่อเปล่งประกาย",
  },
  polaris: {
    name: "Polaris",
    emoji: "🌿",
    hex: "#7fd99a",
    desc: "สายฮีลใจ คาเฟ่ หนังสือ deep talk ใจดี ดูแลเพื่อน อบอุ่นเหมือนบ้าน",
  },
  venus: {
    name: "Venus",
    emoji: "💗",
    hex: "#ff9ece",
    desc: "สาย K-pop ซีรีส์ นิยาย aesthetic ละมุน มีโลกส่วนตัวที่สวยงาม",
  },
  saturn: {
    name: "Saturn",
    emoji: "🪐",
    hex: "#d9b26a",
    desc: "สายเกม บอร์ดเกม วางแผน กลยุทธ์ ชอบคิด และเก่งงานเบื้องหลัง",
  },
};

export const HOUSE_KEYS: HouseKey[] = [
  "mars",
  "supernova",
  "polaris",
  "venus",
  "saturn",
];

export const QUESTIONS: Question[] = [
  {
    id: "q6",
    type: "checkbox",
    max: 3,
    num: "ข้อ 6 · Q6",
    title: "วันว่างในฝันของคุณคืออะไร?",
    hint: "What is your ideal day off? — เลือกได้ไม่เกิน 3",
    options: [
      { v: "Going to cafe", th: "ไปคาเฟ่", score: { polaris: 2 } },
      { v: "Playing sports", th: "เล่นกีฬา", score: { mars: 2 } },
      { v: "Playing game", th: "เล่นเกมกับเพื่อน", score: { saturn: 2 } },
      {
        v: "Watching movie or series",
        th: "ดูหนัง ซีรีส์",
        score: { venus: 2 },
      },
      {
        v: "Reading books",
        th: "อ่านหนังสือ ฟัง podcast",
        score: { polaris: 2 },
      },
      {
        v: "Dance, Sing a song",
        th: "เต้น ร้องเพลง",
        score: { supernova: 2 },
      },
      {
        v: "Creating content",
        th: "ถ่ายรูป เต้น TikTok content",
        score: { supernova: 2 },
      },
      { v: "Rest", th: "นอนพักเงียบๆ", score: { polaris: 2 } },
      {
        v: "Going to concert, Event",
        th: "ไปคอนเสิร์ต งานอีเวนต์",
        score: { supernova: 2, venus: 1 },
      },
      { v: "Play board games", th: "เล่นบอร์ดเกม", score: { saturn: 2 } },
    ],
  },
  {
    id: "q7",
    type: "radio",
    max: 1,
    num: "ข้อ 7 · Q7",
    title: "ถ้าอยู่ในงานกิจกรรม คุณมักเป็นคนแบบไหน?",
    hint: "At events — เลือก 1 ข้อ",
    options: [
      {
        v: "The one who takes the stage",
        th: "คนขึ้นเวที",
        score: { supernova: 3 },
      },
      {
        v: "The organizer behind the scenes",
        th: "คนจัดระบบเบื้องหลัง",
        score: { saturn: 3 },
      },
      {
        v: "The conversation starter",
        th: "คนชวนเพื่อนคุย",
        score: { mars: 2 },
      },
      {
        v: "The one who takes care of friends",
        th: "คนดูแลเพื่อน",
        score: { polaris: 3 },
      },
      {
        v: "The most active participant",
        th: "คนเล่นกิจกรรมเต็มที่",
        score: { mars: 3 },
      },
      {
        v: "The one who takes photos",
        th: "คนคอยถ่ายรูปเก็บโมเมนต์",
        score: { supernova: 2 },
      },
      {
        v: "The quiet supporter",
        th: "คนเงียบๆ แต่พร้อมซัพพอร์ต",
        score: { polaris: 3 },
      },
    ],
  },
  {
    id: "q8",
    type: "checkbox",
    max: 3,
    num: "ข้อ 8 · Q8",
    title: "เพื่อนมักบอกว่าคุณเป็นคน…",
    hint: "Your friends always say you are… — เลือก 3 ข้อ",
    options: [
      { v: "Energetic", th: "พลังงานล้น", score: { mars: 2, supernova: 1 } },
      { v: "Calm", th: "ใจเย็น", score: { polaris: 2 } },
      { v: "Funny", th: "ตลก", score: { mars: 1, supernova: 1 } },
      {
        v: "Thoughtful",
        th: "คิดเยอะ ใส่ใจ",
        score: { polaris: 2, venus: 2, saturn: 1 },
      },
      { v: "Competitive", th: "ชอบแข่งขัน", score: { mars: 2 } },
      { v: "Supportive", th: "คอยซัพพอร์ต", score: { polaris: 2 } },
      { v: "Introvert", th: "เก็บตัว", score: { saturn: 2 } },
      {
        v: "Extrovert",
        th: "เข้าสังคมเก่ง",
        score: { mars: 1, supernova: 2 },
      },
      { v: "Chill", th: "ชิลล์ๆ", score: { polaris: 2, venus: 2 } },
    ],
  },
  {
    id: "q9",
    type: "checkbox",
    max: 2,
    num: "ข้อ 9 · Q9",
    title: "เวลารู้สึกเหนื่อยหรือเครียด คุณมัก…",
    hint: "When tired or stressed — เลือก 2 ข้อ",
    options: [
      {
        v: "Go out and join activities",
        th: "ออกไปทำกิจกรรม",
        score: { mars: 2 },
      },
      {
        v: "Listen to music",
        th: "ฟังเพลง",
        score: { supernova: 2, venus: 2 },
      },
      { v: "Play game", th: "เล่นเกม", score: { saturn: 2 } },
      { v: "Talk with friends", th: "คุยกับเพื่อน", score: { polaris: 2 } },
      {
        v: "Spend time alone quietly",
        th: "อยู่คนเดียวเงียบๆ",
        score: { saturn: 2 },
      },
      {
        v: "Read novels or watch series",
        th: "อ่านนิยาย ดูซีรีส์",
        score: { venus: 2 },
      },
      {
        v: "Go to a cafe or take a walk",
        th: "ไปคาเฟ่ เดินเล่น",
        score: { polaris: 2 },
      },
      { v: "Play sports", th: "เล่นกีฬา", score: { mars: 2 } },
    ],
  },
  {
    id: "q10",
    type: "radio",
    max: 1,
    num: "ข้อ 10 · Q10",
    weight: 5,
    title: "บ้านไหนที่คุณรู้สึกว่า “ตรงกับตัวเองที่สุด”",
    hint: "Which house represents you most? (+5)",
    options: [
      {
        v: "🏅 outdoor challenge energetic",
        th: "สายชอบเล่นกีฬา",
        score: { mars: 5 },
      },
      {
        v: "💃 performance เต้น ร้องเพลง stage content",
        th: "สาย performance",
        score: { supernova: 5 },
      },
      {
        v: "🧺 lifestyle healing picnic cafe deep talk",
        th: "สาย lifestyle healing",
        score: { polaris: 5 },
      },
      {
        v: "🎹 K-pop fandom นิยาย aesthetic",
        th: "สาย K-pop / aesthetic",
        score: { venus: 5 },
      },
      {
        v: "🎮 board game e-sport strategy",
        th: "สายเกม / strategy",
        score: { saturn: 5 },
      },
    ],
  },
  {
    id: "q11",
    type: "radio",
    max: 1,
    num: "ข้อ 11 · Q11",
    weight: 10,
    title: "อันดับที่หนึ่ง ที่อยากเข้ามากที่สุด",
    hint: "Your #1 most-wanted house (+10)",
    options: [
      {
        v: "🏅 outdoor challenge energetic",
        th: "สายชอบเล่นกีฬา",
        score: { mars: 10 },
      },
      {
        v: "💃 performance เต้น ร้องเพลง stage content",
        th: "สาย performance",
        score: { supernova: 10 },
      },
      {
        v: "🧺 lifestyle healing picnic cafe deep talk",
        th: "สาย lifestyle healing",
        score: { polaris: 10 },
      },
      {
        v: "🎹 K-pop fandom นิยาย aesthetic",
        th: "สาย K-pop / aesthetic",
        score: { venus: 10 },
      },
      {
        v: "🎮 board game e-sport strategy",
        th: "สายเกม / strategy",
        score: { saturn: 10 },
      },
    ],
  },
  {
    id: "q14",
    type: "radio",
    max: 1,
    num: "ข้อ 14 · Q14",
    noscore: true,
    optional: true,
    title: "คุณอยากเจอเพื่อนแบบไหนในมหาลัย?",
    hint: "What kind of friends do you want to meet?",
    options: [
      { v: "Travel buddy", th: "เพื่อนสายเที่ยว" },
      { v: "Chat buddy", th: "เพื่อนคุยได้ทุกเรื่อง" },
      { v: "Gaming buddy", th: "เพื่อนเล่นเกม" },
      { v: "Activity buddy", th: "เพื่อนสายกิจกรรม" },
    ],
  },
  {
    id: "q15",
    type: "radio",
    max: 1,
    num: "ข้อ 15 · Q15",
    noscore: true,
    optional: true,
    title: "คุณอยากได้อะไรจาก “บ้าน” นี้มากที่สุด?",
    hint: "What would you most like from this home?",
    options: [
      { v: "New friends", th: "เพื่อนใหม่" },
      { v: "Safe space", th: "เซฟโซน" },
      { v: "Community", th: "คอมมูนิตี้" },
      { v: "Fun activities", th: "กิจกรรมสนุกๆ" },
      { v: "Shared interests", th: "คนที่มีความสนใจเหมือนกัน" },
      { v: "Mentor", th: "พี่ที่คอยดูแล" },
      { v: "Campus connections", th: "Connection ในมหาลัย" },
    ],
  },
  {
    id: "q16",
    type: "text",
    noscore: true,
    optional: true,
    num: "ข้อ 16 · Q16",
    title: "มีอะไรที่อยากบอกพี่สโมสรไหม 🌷",
    hint: "Any message for SMO? 🌷",
  },
];

function houseFromOption(v: string | undefined): HouseKey | null {
  if (!v) return null;
  for (const q of QUESTIONS) {
    const opt = q.options?.find((o) => o.v === v);
    if (opt?.score) return Object.keys(opt.score)[0] as HouseKey;
  }
  return null;
}

export function scoreSubmission(
  answers: Record<string, string[] | string>
): { scores: Record<HouseKey, number>; house: HouseKey } {
  const scores: Record<HouseKey, number> = {
    mars: 0,
    supernova: 0,
    polaris: 0,
    venus: 0,
    saturn: 0,
  };

  for (const q of QUESTIONS) {
    if (q.noscore || q.type === "text") continue;
    const raw = answers[q.id];
    const picked: string[] = Array.isArray(raw) ? raw : raw ? [raw] : [];
    for (const v of picked) {
      const opt = q.options?.find((o) => o.v === v);
      if (opt?.score) {
        for (const [h, pts] of Object.entries(opt.score)) {
          scores[h as HouseKey] += pts as number;
        }
      }
    }
  }

  const q11Val = Array.isArray(answers.q11) ? answers.q11[0] : answers.q11;
  const q10Val = Array.isArray(answers.q10) ? answers.q10[0] : answers.q10;
  const tieHouse = houseFromOption(q11Val) ?? houseFromOption(q10Val);

  let winner = HOUSE_KEYS[0];
  for (const h of HOUSE_KEYS) {
    if (scores[h] > scores[winner]) {
      winner = h;
    } else if (scores[h] === scores[winner] && h === tieHouse) {
      winner = h;
    }
  }

  return { scores, house: winner };
}
