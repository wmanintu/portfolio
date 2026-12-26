// All the words on the site, in English and Thai.
// Keys are shared; each language must have every key.

export const messages = {
  en: {
    name: { first: "Wut", nickname: "Ohm", last: "Manintu" },
    title: "Wut Manintu, web application developer",
    description:
      "Wut Manintu is a web application developer in Bangkok, Thailand, working with Vue.js and React.",
    skipLink: "Skip to content",
    nav: {
      label: "Sections",
      projects: "Projects",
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
      label: "About",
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
      picture: (name) => `A screenshot of ${name}`,
      visit: "Visit site",
      article: "How I built it",
      source: "Source code",
      sourceFor: "for",
    },
    blog: {
      title: "Blog",
      label: "All posts",
      summary: "Notes on how I build things.",
      all: "All blog posts",
      contact: "Want to talk about this, or about work?",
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
    name: { first: "วุฒิ", nickname: "โอม", last: "มณินทุ" },
    title: "วุฒิ มณินทุ นักพัฒนาเว็บแอปพลิเคชัน",
    description:
      "วุฒิ มณินทุ (Wut Manintu) นักพัฒนาเว็บแอปพลิเคชันที่กรุงเทพฯ ทำงานด้วย Vue.js และ React",
    skipLink: "ข้ามไปยังเนื้อหา",
    nav: {
      label: "หัวข้อ",
      projects: "ผลงาน",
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
      label: "เกี่ยวกับผม",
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
      picture: (name) => `ภาพหน้าจอของ ${name}`,
      visit: "เข้าชมเว็บไซต์",
      article: "ผมสร้างอย่างไร",
      source: "ซอร์สโค้ด",
      sourceFor: "ของ",
    },
    blog: {
      title: "บล็อก",
      label: "ทั้งหมด",
      summary: "บันทึกเรื่องวิธีที่ผมสร้างสิ่งต่าง ๆ",
      all: "บทความทั้งหมด",
      contact: "อยากคุยเรื่องนี้ หรือเรื่องงาน?",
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

// The title and description of the list of blog posts, in each language.
export const blogPage = { en: messages.en.blog, th: messages.th.blog };
