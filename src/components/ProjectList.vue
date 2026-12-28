<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <h2 id="projects-title" class="headline section-name">
      {{ t.projects.title }}
    </h2>

    <ul class="pictures">
      <li v-for="project in withPicture" :key="project.name">
        <a
          class="picture"
          :href="project.site"
          target="_blank"
          rel="noopener"
          tabindex="-1"
        >
          <img
            :src="project.picture[locale]"
            :width="project.picture.width"
            :height="project.picture.height"
            :alt="t.projects.picture(project.name)"
            loading="lazy"
          />
        </a>
        <ProjectText :project="project" />
      </li>
    </ul>

    <ul class="others">
      <li v-for="project in others" :key="project.name">
        <ProjectText :project="project" />
      </li>
    </ul>
  </section>
</template>

<script setup>
import { computed } from "vue";
import ProjectText from "./ProjectText.vue";
import { useLocale } from "../composables/useLocale.js";
import erpEn from "../assets/erp-overview-en.webp";
import erpTh from "../assets/erp-overview-th.webp";
import subEn from "../assets/sub-sandwich-en.webp";
import subTh from "../assets/sub-sandwich-th.webp";
import tv from "../assets/thai-tv.webp";

const { locale, t } = useLocale();

// The first three have a picture and stand first.
const projects = [
  {
    name: "ERP",
    // The demo sleeps when nobody visits, so the first
    // page can take up to a minute.
    site: "https://erp-demo-8xag.onrender.com/",
    article: "erp-ai-factory",
    picture: { en: erpEn, th: erpTh, width: 1600, height: 1000 },
    // The source repository is private, so no "Source code" link.
    summary: {
      en: "A business management app for small companies: sales, purchasing, stock in several warehouses, invoices and reports in one place. The live demo opens as any of its made-up staff members with one click.",
      th: "แอปบริหารธุรกิจสำหรับบริษัทขนาดเล็ก รวมงานขาย งานซื้อ สต็อกหลายคลัง ใบแจ้งหนี้ และรายงานไว้ในที่เดียว ลองใช้เดโมได้ทันที เลือกเป็นพนักงานสมมติคนใดก็ได้ด้วยคลิกเดียว",
    },
    detail: {
      en: "Staff scan goods in and out with a barcode scanner or a phone camera, managers approve the steps that matter, and each role sees only what it needs. It also handles expiry dates, loans and repairs, pop-up booths, and large imports from older systems. The demo data is made up and starts again every Monday. The app and the demo are in English and Thai, and the screens are built with Vue and TypeScript. The first visit can take up to a minute.",
      th: "พนักงานสแกนสินค้าเข้าออกด้วยเครื่องอ่านบาร์โค้ดหรือกล้องมือถือ ผู้จัดการอนุมัติขั้นตอนสำคัญ และแต่ละบทบาทเห็นเฉพาะสิ่งที่ต้องใช้ รองรับวันหมดอายุ การยืมและซ่อมสินค้า การออกบูธ และการนำเข้าข้อมูลจำนวนมากจากระบบเดิม ข้อมูลในเดโมเป็นข้อมูลสมมติและเริ่มใหม่ทุกวันจันทร์ แอปและเดโมใช้ได้ทั้งภาษาไทยและภาษาอังกฤษ หน้าจอสร้างด้วย Vue และ TypeScript การเข้าครั้งแรกอาจใช้เวลาถึงหนึ่งนาที",
    },
    stack: [
      "Vue",
      "TypeScript",
      "Vite",
      "Node.js",
      "Hono",
      "PostgreSQL",
      "Tailwind CSS",
      "Neon",
      "Render",
    ],
  },
  {
    name: "Inside a Sub",
    picture: { en: subEn, th: subTh, width: 1100, height: 914 },
    // One URL: the page switches between Thai and English itself.
    site: "https://wmanintu.github.io/portfolio/sub-sandwich/",
    source:
      "https://github.com/wmanintu/portfolio/tree/master/public/sub-sandwich",
    summary: {
      en: "An interactive 3D sub sandwich you can turn and take apart layer by layer, in four styles: a turkey and ham classic, an Italian deli sub, a veggie sub and a meatball marinara.",
      th: "แซนด์วิชซับแบบ 3 มิติที่หมุนและแยกดูได้ทีละชั้น มีสี่สไตล์ ได้แก่ ไก่งวงและแฮมคลาสสิก แซนด์วิชอิตาเลียนแบบเดลี แซนด์วิชผักรวม และมีตบอลมารินารา",
    },
    detail: {
      en: "Every layer is modelled in code and labelled beside the stack. Click, scroll or swipe to focus a layer and read what it adds, with estimated calories, protein, carbs, fat and sodium and a calories-by-layer chart. Light and dark themes, a phone layout, and Thai and English.",
      th: "ทุกชั้นสร้างโมเดลด้วยโค้ดและมีป้ายชื่ออยู่ข้างแซนด์วิช คลิก เลื่อน หรือปัดเพื่อดูแต่ละชั้นใกล้ ๆ พร้อมคำอธิบายและค่าประมาณแคลอรี โปรตีน คาร์โบไฮเดรต ไขมัน และโซเดียม รวมถึงกราฟแคลอรีแต่ละชั้น มีโหมดสว่างและมืด รองรับมือถือ ทั้งภาษาไทยและอังกฤษ",
    },
    stack: ["JavaScript", "Three.js", "WebGL", "GitHub Pages"],
  },
  {
    name: "Thai TV 90s–2000s",
    picture: { en: tv, th: tv, width: 900, height: 776 },
    // One URL: the site switches between Thai and English itself.
    site: "https://wmanintu.github.io/thai-tv/",
    source: "https://github.com/wmanintu/thai-tv",
    summary: {
      en: "A retro Thai TV you can channel-surf: about 3,000 music videos, commercials, soap openings, cartoons, trailers, news, game shows, sports and station idents from 1990 to 2009, with static between channels.",
      th: "ทีวีไทยย้อนยุคที่กดเปลี่ยนช่องได้จริง มีเอ็มวี โฆษณา ไตเติ้ลละคร การ์ตูน ตัวอย่างหนัง ข่าว เกมโชว์ กีฬา และไตเติ้ลช่อง ราว 3,000 คลิปจากปี 2533 ถึง 2552 พร้อมเสียงซ่าระหว่างเปลี่ยนช่อง",
    },
    detail: {
      en: "An unbranded 90s CRT with scan lines, with filters by era and year, full screen, swipe controls on phones, light and dark themes, and Thai and English. Every clip plays from its original uploader on YouTube. A monthly GitHub Actions job removes clips that can no longer play, and each quarter adds new ones through the YouTube Data API.",
      th: "จอ CRT ยุค 90 ไม่มีโลโก้ พร้อมเส้นสแกน เลือกยุคและปีได้ ดูเต็มจอ ปัดเปลี่ยนช่องบนมือถือ มีโหมดสว่างและมืด ทั้งภาษาไทยและอังกฤษ ทุกคลิปเล่นจาก YouTube ของผู้อัปโหลดเดิม ระบบบน GitHub Actions ตรวจทุกเดือนและนำคลิปที่เล่นไม่ได้ออก และเพิ่มคลิปใหม่ทุกไตรมาสผ่าน YouTube Data API",
    },
    stack: [
      "JavaScript",
      "YouTube IFrame API",
      "YouTube Data API",
      "Node.js",
      "GitHub Actions",
      "GitHub Pages",
    ],
  },
  {
    name: "KruaWai",
    // Thai is the site's main language; English lives under /en/.
    site: {
      en: "https://kruawai-site.pages.dev/en/",
      th: "https://kruawai-site.pages.dev/",
    },
    // The source repository is private, so no "Source code" link.
    summary: {
      en: "A Thai-first restaurant ordering and operations app for small restaurants: owners manage menus and branches, staff take orders at the table, guests order from a QR code, and the kitchen sees tickets instantly.",
      th: "แอปสั่งอาหารและจัดการร้านสำหรับร้านอาหารไทยขนาดเล็ก เจ้าของร้านจัดการเมนูและสาขา พนักงานสั่งอาหารที่โต๊ะ ลูกค้าสั่งผ่าน QR และออเดอร์ไปถึงครัวทันที",
    },
    detail: {
      en: "The app covers the full service flow: QR menus, staff table orders, a kitchen display, cash and PromptPay checkout, split payments, tips, reports and multi-branch staff permissions. I built the React and Astro front ends, the Hono API on Cloudflare Workers, and the D1, R2 and Durable Objects data layer.",
      th: "ครอบคลุมขั้นตอนการทำงานตั้งแต่เมนู QR การสั่งที่โต๊ะ จอครัว การเก็บเงินสดและ PromptPay การแบ่งชำระ ทิป รายงาน ไปจนถึงสิทธิ์พนักงานหลายสาขา ผมสร้างทั้งส่วนหน้า React และ Astro, API ด้วย Hono บน Cloudflare Workers และชั้นข้อมูล D1, R2 และ Durable Objects",
    },
    stack: [
      "React",
      "TypeScript",
      "Astro",
      "Hono",
      "Cloudflare Workers",
      "D1",
      "R2",
    ],
  },
  {
    name: "Mee Mai",
    // Thai is the site's main language; English lives under /en/.
    site: {
      en: "https://wmanintu.github.io/outfit-finder/en/",
      th: "https://wmanintu.github.io/outfit-finder/",
    },
    source: "https://github.com/wmanintu/outfit-finder",
    summary: {
      en: "Clothes, shoes, bags and wallets you can buy right now in Thailand. “Mee mai?” (มีไหม, “do you have it?”) is what Thai shoppers ask staff; this site answers it before you go.",
      th: "เสื้อผ้า รองเท้า กระเป๋า และกระเป๋าสตางค์ที่ซื้อได้ทันทีในประเทศไทย “มีไหม?” คือคำที่เราถามพนักงานในร้าน เว็บนี้ตอบให้ก่อนออกจากบ้าน",
    },
    detail: {
      en: "Thousands of items from more than 20 brands, such as UNIQLO, MUJI, Levi's and COS, read each week from the brands' official Thai stores, with every source credited on the site. Filter by occasion, budget and your saved sizes, then buy from the brand's own store.",
      th: "สินค้าหลายพันชิ้นจากกว่า 20 แบรนด์ เช่น UNIQLO, MUJI, Levi's และ COS อัปเดตทุกสัปดาห์จากร้านค้าออนไลน์ทางการของแต่ละแบรนด์ในไทย และระบุแหล่งข้อมูลไว้บนเว็บ กรองตามโอกาส งบประมาณ และไซซ์ที่บันทึกไว้ แล้วซื้อได้จากร้านของแบรนด์โดยตรง",
    },
    stack: ["JavaScript", "Node.js", "GitHub Actions", "GitHub Pages"],
  },
  {
    name: "PreOrder",
    site: "https://preorder-8a6e9.web.app",
    // No public repository, so no "Source code" link.
    summary: {
      en: "A real-time food pre-order board for friends and co-workers. Everyone sees what the others have ordered as it happens, so group orders don't end up with duplicates.",
      th: "กระดานสั่งอาหารล่วงหน้าแบบเรียลไทม์สำหรับเพื่อนและเพื่อนร่วมงาน ทุกคนเห็นทันทีว่าคนอื่นสั่งอะไรไปแล้ว การสั่งรวมจึงไม่ซ้ำกัน",
    },
    detail: {
      en: "Someone sets up a menu and shares a private invite link. Friends sign in, place their order and watch the list update live. Useful for lunch runs and any group food order.",
      th: "สร้างเมนูแล้วแชร์ลิงก์เชิญแบบส่วนตัว เพื่อน ๆ เข้าสู่ระบบ สั่งอาหาร แล้วดูรายการอัปเดตสด ๆ เหมาะกับการสั่งข้าวเที่ยงและการสั่งอาหารรวมทุกแบบ",
    },
    stack: ["Vue", "Pinia", "Firebase Auth", "Cloud Firestore", "Bootstrap"],
  },
  {
    name: "Photo Gallery",
    site: "https://upbeat-fermi-00bd6b.netlify.app",
    source: "https://github.com/wmanintu/photo-gallery",
    summary: {
      en: "My favorite photos from Thailand's markets, Taiwan's mountains, Korea's cities and the countryside of Georgia, USA.",
      th: "ภาพโปรดจากตลาดในไทย ภูเขาในไต้หวัน เมืองในเกาหลี และชนบทของรัฐจอร์เจีย สหรัฐอเมริกา",
    },
    detail: {
      en: "Shot on a Canon Rebel T3i, mostly with a 50mm f/1.8 for portraits and street scenes and a 70–200mm f/4 for landscapes.",
      th: "ถ่ายด้วย Canon Rebel T3i ส่วนใหญ่ใช้เลนส์ 50mm f/1.8 สำหรับภาพบุคคลและภาพสตรีท และ 70–200mm f/4 สำหรับภาพวิว",
    },
    stack: ["React", "Imgur", "Bulma", "Netlify"],
  },
  {
    name: "Music Space",
    site: "https://tidal-horizon-233700.web.app",
    source: "https://github.com/wmanintu/youtube-queue",
    summary: {
      en: "Shared music rooms for teams and friends. Anyone can add songs from YouTube to a room's queue, and the music plays in sync on every device that has the room open.",
      th: "ห้องฟังเพลงร่วมกันสำหรับทีมและเพื่อน ๆ ใครก็เพิ่มเพลงจาก YouTube เข้าคิวของห้องได้ และเพลงจะเล่นพร้อมกันบนทุกอุปกรณ์ที่เปิดห้องนั้นอยู่",
    },
    detail: {
      en: "A Discover page shows YouTube's music charts and trending songs by country and genre, and what each room played in the last 24 hours. It began as YouTube Queue, a React learning project.",
      th: "หน้า Discover แสดงชาร์ตเพลงและเพลงมาแรงบน YouTube แยกตามประเทศและแนวเพลง พร้อมเพลงที่แต่ละห้องเปิดในรอบ 24 ชั่วโมง โปรเจกต์นี้เริ่มต้นจาก YouTube Queue โปรเจกต์ฝึกเขียน React",
    },
    stack: ["Vue", "Pinia", "Firebase", "YouTube API", "Bulma"],
  },
];

const localized = computed(() =>
  projects.map((p) => ({
    ...p,
    // A site is one address, or one per language.
    site: typeof p.site === "string" ? p.site : p.site[locale.value],
    summary: p.summary[locale.value],
    detail: p.detail[locale.value],
  })),
);
const withPicture = computed(() => localized.value.filter((p) => p.picture));
const others = computed(() => localized.value.filter((p) => !p.picture));
</script>

<style scoped>
.projects {
  margin: 0 var(--gutter);
  padding-bottom: var(--space);
}

/* A thick line over the name of the section, a thin one below. */
.section-name {
  margin-bottom: clamp(1.5rem, 3vw, 2.5rem);
  padding: 0.6rem 0 0.8rem;
  border-top: 5px solid var(--ink);
  border-bottom: 1px solid var(--ink);
  text-align: center;
}

ul {
  display: grid;
  gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 4vw, 4rem);
  margin: 0;
  padding: 0;
  list-style: none;
}

.pictures {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

/* The lead story: its picture is twice as wide as its text. */
.pictures li:first-child {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 3vw, 3rem);
  align-items: center;
}

.picture {
  display: grid;
  place-items: center;
  margin-bottom: 1.25rem;
  aspect-ratio: 1.2;
  overflow: hidden;
  background: var(--mat);
}

.pictures li:first-child .picture {
  margin: 0;
  padding: 7% 7% 0;
  aspect-ratio: auto;
}

.pictures li:nth-child(3) .picture {
  padding: 0 17%;
  background: var(--red);
}

.picture img {
  width: 100%;
  height: auto;
}

.pictures li:first-child img {
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: 0 0;
}

/* Two stories in the first row, three in the second. */
.others {
  grid-template-columns: repeat(6, minmax(0, 1fr));
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.others li {
  grid-column: span 2;
  padding-top: 1.25rem;
  border-top: 1px solid var(--ink);
}

.others li:nth-child(-n + 2) {
  grid-column: span 3;
}

@media (max-width: 900px) {
  .pictures li:first-child {
    grid-template-columns: minmax(0, 1fr);
  }

  .others li,
  .others li:nth-child(-n + 2) {
    grid-column: span 3;
  }

  .others li:last-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 640px) {
  .pictures,
  .others {
    grid-template-columns: minmax(0, 1fr);
  }

  .others li:nth-child(n) {
    grid-column: auto;
  }
}
</style>
