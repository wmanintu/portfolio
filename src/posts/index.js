// Every blog post, newest first. To add one:
//   1. Add it here. `slug` is its address: /blog/<slug>.
//   2. Write src/posts/content/<slug>.js, in both languages.
// The list, the address, the page title and the link preview follow by
// themselves. Keep this file free of imports: vite.config.js reads it too.

export const posts = [
  {
    slug: "erp-ai-helper-gemini",
    date: "2026-12-26",
    en: {
      title: "How I use Gemini for the AI helper in my ERP",
      summary:
        "A chat helper that answers only from the manual: what it cannot do, how it protects data, and how I check it.",
    },
    th: {
      // \u2060 keeps the word ผู้ช่วย on one line.
      title: "ผมใช้ Gemini ทำผู้\u2060ช่วย AI ใน ERP อย่างไร",
      summary:
        "แชตผู้ช่วยที่ตอบจากคู่มือเท่านั้น: มันทำอะไรไม่ได้ ดูแลข้อมูลอย่างไร และผมตรวจคำตอบอย่างไร",
    },
  },
  {
    slug: "developer-role-with-ai",
    date: "2026-12-19",
    en: {
      title: "How AI changed my job as a developer",
      summary:
        "Less typing, more deciding: what moved, what stayed mine, and what I think matters now.",
    },
    th: {
      // \u2060 keeps the word นักพัฒนา on one line.
      title: "AI เปลี่ยนงานนัก\u2060พัฒนาของผมอย่างไร",
      summary:
        "พิมพ์น้อยลง ตัดสินใจมากขึ้น: งานส่วนไหนย้ายไป ส่วนไหนยังเป็นของผม และอะไรที่ผมคิดว่าสำคัญในตอนนี้",
    },
  },
  {
    slug: "erp-maintenance-mode",
    date: "2026-12-12",
    en: {
      title: "How maintenance mode works in my ERP",
      summary:
        "Closing a business app for an update, without anybody losing what they were doing.",
    },
    th: {
      title: "โหมดปิดปรับปรุงใน ERP ของผมทำงานอย่างไร",
      summary: "ปิดแอปธุรกิจเพื่ออัปเดต โดยไม่มีใครเสียงานที่ทำค้างไว้",
    },
  },
  {
    slug: "erp-ai-factory",
    date: "2026-12-05",
    en: {
      title: "How I build an ERP with an AI factory",
      summary:
        "The process behind my ERP app: what the AI does, what machines check, and what only I decide.",
    },
    th: {
      title: "ผมสร้าง ERP ด้วยโรงงาน AI อย่างไร",
      summary:
        "กระบวนการเบื้องหลังแอป ERP ของผม ว่า AI ทำอะไร ระบบอัตโนมัติตรวจอะไร และเรื่องใดที่ผมตัดสินใจเอง",
    },
  },
];

export const findPost = (slug) => posts.find((post) => post.slug === slug);

export const formatDate = (date, locale) =>
  new Intl.DateTimeFormat(locale === "th" ? "th-TH" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
