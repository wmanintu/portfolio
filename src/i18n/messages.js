// All the words on the site, in English and Thai.
// Keys are shared; each language must have every key.

export const messages = {
  en: {
    title: "Wut Manintu, frontend developer",
    description:
      "Wut Manintu is a frontend developer in Bangkok, Thailand, building responsive web apps with Vue.js.",
    skipLink: "Skip to content",
    nav: {
      label: "Sections",
      projects: "Personal projects",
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
      lede: "I'm a frontend developer based in Bangkok, Thailand. I build responsive web apps with Vue.js, turning ideas into things people can click, and I photograph the places I travel to.",
      background:
        "I lived in the United States for about 15 years and now live and work in Thailand. I work in both English and Thai.",
      nowBefore: "It's",
      nowAfter: "in Bangkok right now.",
      email: "Email me",
    },
    projects: {
      title: "Personal projects",
      builtWith: "Built with",
      visit: "Visit site",
      source: "Source code",
      sourceFor: "for",
    },
    contact: {
      title: "Contact",
      invite:
        "Have a project in mind or just want to say hello? Email is the quickest way to reach me.",
      zoomLabel: "Map zoom",
      mapLabel: (place) => `Map showing Bangkok, Thailand, zoomed to ${place}`,
      zoom: { city: "Bangkok", country: "Thailand", world: "World" },
    },
  },

  th: {
    title: "Wut Manintu นักพัฒนา Frontend",
    description:
      "Wut Manintu นักพัฒนา Frontend ที่กรุงเทพฯ สร้างเว็บแอปที่ใช้งานได้ทุกขนาดหน้าจอด้วย Vue.js",
    skipLink: "ข้ามไปยังเนื้อหา",
    nav: {
      label: "หัวข้อ",
      projects: "ผลงานส่วนตัว",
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
      lede: "นักพัฒนา Frontend ประจำกรุงเทพฯ สร้างเว็บแอปที่ใช้งานได้ทุกขนาดหน้าจอด้วย Vue.js เปลี่ยนไอเดียให้เป็นสิ่งที่คนกดใช้งานได้จริง และชอบถ่ายภาพสถานที่ที่ได้ไปเที่ยว",
      background:
        "เคยใช้ชีวิตอยู่ที่สหรัฐอเมริกาประมาณ 15 ปี ปัจจุบันอาศัยและทำงานอยู่ที่ประเทศไทย ทำงานได้ทั้งภาษาไทยและภาษาอังกฤษ",
      nowBefore: "ตอนนี้ที่กรุงเทพฯ เวลา",
      nowAfter: "",
      email: "ส่งอีเมล",
    },
    projects: {
      title: "ผลงานส่วนตัว",
      builtWith: "สร้างด้วย",
      visit: "เข้าชมเว็บไซต์",
      source: "ซอร์สโค้ด",
      sourceFor: "ของ",
    },
    contact: {
      title: "ติดต่อ",
      invite: "มีโปรเจกต์ในใจ หรืออยากทักทายกัน? อีเมลคือช่องทางที่ติดต่อได้เร็วที่สุด",
      zoomLabel: "ระดับการซูมแผนที่",
      mapLabel: (place) => `แผนที่กรุงเทพฯ ประเทศไทย ซูมไปที่${place}`,
      zoom: { city: "กรุงเทพฯ", country: "ประเทศไทย", world: "โลก" },
    },
  },
};
