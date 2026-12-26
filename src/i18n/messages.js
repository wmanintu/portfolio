// All the words on the site, in English and Thai.
// Keys are shared; each language must have every key.

export const messages = {
  en: {
    title: "Wut Manintu, web application developer",
    description:
      "Wut Manintu is a web application developer in Bangkok, Thailand, working with Vue.js and React.",
    pages: {
      erpPost: {
        title: "How I build an ERP with an AI factory | Wut Manintu",
        description:
          "The process behind my ERP app: what the AI does, what machines check, and what only I decide.",
      },
    },
    skipLink: "Skip to content",
    nav: {
      label: "Sections",
      projects: "Personal projects",
      blog: "Blog",
      contact: "Contact",
    },
    theme: {
      toLight: "Switch to light theme",
      toDark: "Switch to dark theme",
    },
    language: {
      label: "Language",
    },
    intro: {
      role: "Web application developer",
      lede: "I build responsive web applications with Vue.js and React, from the interface to the services behind it. I now work with AI agents and workflow automation.",
      background:
        "I lived in the United States for about 15 years and now live and work in Thailand.",
      email: "Email me",
      resume: "Download resume (PDF)",
    },
    projects: {
      title: "Personal projects",
      builtWith: "Built with",
      visit: "Visit site",
      article: "How I built it",
      source: "Source code",
      sourceFor: "for",
    },
    contact: {
      title: "Contact",
      invite:
        "For work enquiries or questions about a project, email is the quickest way to reach me.",
      zoomLabel: "Map zoom",
      mapLabel: (place) => `Map showing Bangkok, Thailand, zoomed to ${place}`,
      zoom: { city: "Bangkok", country: "Thailand", world: "World" },
    },
  },

  th: {
    title: "Wut Manintu นักพัฒนาเว็บแอปพลิเคชัน",
    description:
      "Wut Manintu นักพัฒนาเว็บแอปพลิเคชันที่กรุงเทพฯ ทำงานด้วย Vue.js และ React",
    pages: {
      erpPost: {
        title: "ผมสร้าง ERP ด้วยโรงงาน AI อย่างไร | Wut Manintu",
        description:
          "กระบวนการเบื้องหลังแอป ERP ของผม ว่า AI ทำอะไร ระบบอัตโนมัติตรวจอะไร และเรื่องใดที่ผมตัดสินใจเอง",
      },
    },
    skipLink: "ข้ามไปยังเนื้อหา",
    nav: {
      label: "หัวข้อ",
      projects: "ผลงานส่วนตัว",
      blog: "บล็อก",
      contact: "ติดต่อ",
    },
    theme: {
      toLight: "เปลี่ยนเป็นธีมสว่าง",
      toDark: "เปลี่ยนเป็นธีมมืด",
    },
    language: {
      label: "ภาษา",
    },
    intro: {
      role: "นักพัฒนาเว็บแอปพลิเคชัน",
      lede: "พัฒนาเว็บแอปพลิเคชันที่ใช้งานได้ทุกขนาดหน้าจอด้วย Vue.js และ React ตั้งแต่ส่วนติดต่อผู้ใช้ไปจนถึงระบบเบื้องหลัง ปัจจุบันทำงานด้าน AI Agent และการทำเวิร์กโฟลว์อัตโนมัติ",
      background:
        "เคยใช้ชีวิตอยู่ที่สหรัฐอเมริกาประมาณ 15 ปี และตอนนี้อาศัยและทำงานอยู่ที่ประเทศไทย",
      email: "ส่งอีเมล",
      resume: "ดาวน์โหลดเรซูเม่ (PDF)",
    },
    projects: {
      title: "ผลงานส่วนตัว",
      builtWith: "สร้างด้วย",
      visit: "เข้าชมเว็บไซต์",
      article: "ผมสร้างอย่างไร",
      source: "ซอร์สโค้ด",
      sourceFor: "ของ",
    },
    contact: {
      title: "ติดต่อ",
      invite: "ติดต่อเรื่องงานหรือสอบถามเกี่ยวกับผลงาน อีเมลเป็นช่องทางที่ติดต่อได้เร็วที่สุด",
      zoomLabel: "ระดับการซูมแผนที่",
      mapLabel: (place) => `แผนที่กรุงเทพฯ ประเทศไทย ซูมไปที่${place}`,
      zoom: { city: "กรุงเทพฯ", country: "ประเทศไทย", world: "โลก" },
    },
  },
};
