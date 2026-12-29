<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <h2 id="projects-title" class="title">{{ t.projects.title }}</h2>

    <ul class="project-list">
      <li
        v-for="project in localized"
        :key="project.name"
        class="project"
        :class="{ wide: project.picture, alone: project.alone }"
      >
        <h3 class="title project-name">
          <a :href="project.site" target="_blank" rel="noopener">
            {{ project.name }}
          </a>
        </h3>

        <div class="project-body">
          <p class="summary">{{ project.summary }}</p>
          <p class="detail">{{ project.detail }}</p>

          <p class="stack">
            <span class="visually-hidden">{{ t.projects.builtWith }} </span>
            {{ project.stack.join(", ") }}
          </p>

          <p class="pills">
            <a :href="project.site" target="_blank" rel="noopener">
              {{ t.projects.visit
              }}<span class="visually-hidden">: {{ project.name }}</span>
            </a>
            <RouterLink
              v-if="project.article"
              :to="{ name: 'post', params: { slug: project.article } }"
            >
              {{ t.projects.article
              }}<span class="visually-hidden">: {{ project.name }}</span>
            </RouterLink>
            <a
              v-if="project.source"
              :href="project.source"
              target="_blank"
              rel="noopener"
            >
              {{ t.projects.source
              }}<span class="visually-hidden">
                {{ t.projects.sourceFor }} {{ project.name }}</span
              >
            </a>
          </p>
        </div>

        <!-- The name and "Visit site" are links already, so the picture is
             left out for the keyboard and for screen readers. -->
        <a
          v-if="project.picture"
          class="picture"
          :href="project.site"
          target="_blank"
          rel="noopener"
          tabindex="-1"
          aria-hidden="true"
        >
          <span
            class="frame"
            :class="{ centered: project.centered }"
            :style="zoomStyle(project.zoom)"
          >
            <img
              :src="project.picture[locale]"
              width="1100"
              height="708"
              alt=""
              loading="lazy"
            />
          </span>
        </a>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useLocale } from "../composables/useLocale.js";
import erp from "../assets/erp-reports.webp";
import move from "../assets/move.webp";
import preOrder from "../assets/preorder.webp";
import kruaWaiEn from "../assets/kruawai-en.webp";
import kruaWaiTh from "../assets/kruawai-th.webp";
import subSandwich from "../assets/sub-sandwich.webp";

const { locale, t } = useLocale();

// The part of a picture that phones show, as fractions of the picture.
// The styles use it on small screens only.
const zoomStyle = ({ left, top, width }) => ({
  "--left": `${-100 * left}%`,
  "--top": `${-100 * top}%`,
  "--part": width,
});

const projects = [
  {
    name: "ERP",
    picture: { en: erp, th: erp },
    zoom: { left: 0.323, top: 0.055, width: 0.43 },
    // The demo sleeps when nobody visits, so the first
    // page can take up to a minute.
    site: "https://erp-demo-8xag.onrender.com/",
    article: "erp-ai-factory",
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
    name: "Move",
    picture: { en: move, th: move },
    zoom: { left: 0.092, top: 0.205, width: 0.62 },
    // One URL: the page switches between Thai and English itself.
    site: "https://wmanintu.github.io/portfolio/move/",
    source: "https://github.com/wmanintu/portfolio/tree/master/public/move",
    summary: {
      en: "A workout planner for losing weight that tells you which exercises to do and how many, with the equipment you have or none at all, including quiet workouts for an apartment.",
      th: "แอปวางแผนออกกำลังกายเพื่อลดน้ำหนัก บอกว่าควรทำท่าไหนและกี่ครั้ง ใช้อุปกรณ์ที่มีหรือไม่ใช้เลยก็ได้ มีแบบเงียบสำหรับคนอยู่คอนโดหรืออพาร์ตเมนต์ด้วย",
    },
    detail: {
      en: "Pick your equipment, level, time and the body parts to focus on, and it writes a weekly plan. A workout mode guides you through each exercise and rest with a silent timer, and your ratings make the next workout easier or harder. It also explains every exercise and tool, logs your weight, suggests a healthy goal and reports your progress. Everything you save stays in your browser, and you can sync it through your own Google Drive. Light and dark themes, and Thai and English.",
      th: "เลือกอุปกรณ์ ระดับ เวลา และส่วนของร่างกายที่อยากเน้น แล้วแอปจะจัดแผนรายสัปดาห์ให้ มีโหมดออกกำลังกายที่พาทำทีละท่าพร้อมตัวจับเวลาแบบไม่มีเสียง และปรับครั้งต่อไปให้ง่ายขึ้นหรือยากขึ้นตามที่คุณให้คะแนน อธิบายทุกท่าและทุกอุปกรณ์ บันทึกน้ำหนัก แนะนำเป้าหมายที่เหมาะกับสุขภาพ และสรุปความคืบหน้า ข้อมูลทั้งหมดเก็บไว้ในเบราว์เซอร์ของคุณ และซิงค์ผ่าน Google Drive ของคุณเองได้ มีโหมดสว่างและมืด ทั้งภาษาไทยและอังกฤษ",
    },
    stack: ["JavaScript", "HTML", "CSS", "GitHub Pages"],
  },
  {
    name: "Inside a Sub",
    picture: { en: subSandwich, th: subSandwich },
    zoom: { left: 0.169, top: 0, width: 0.661 },
    centered: true,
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
    picture: { en: kruaWaiEn, th: kruaWaiTh },
    zoom: { left: 0.01, top: 0.07, width: 0.62 },
    // The demo opens in Thai unless the address asks for English.
    site: {
      en: "https://kruawai-demo.manintu-wut.workers.dev/?lang=en",
      th: "https://kruawai-demo.manintu-wut.workers.dev/",
    },
    // The source repository is private, so no "Source code" link.
    summary: {
      en: "A Thai-first ordering app for small restaurants: guests order from a QR code at the table, the kitchen sees it instantly, and staff take cash or PromptPay. The live demo opens as the owner, manager, waiter, kitchen or a customer with one click.",
      th: "แอปสั่งอาหารและจัดการร้านสำหรับร้านอาหารไทยขนาดเล็ก ลูกค้าสแกน QR สั่งเองที่โต๊ะ ครัวเห็นออเดอร์ทันที และพนักงานเก็บเงินสดหรือพร้อมเพย์ ลองใช้เดโมได้ทันที เลือกเป็นเจ้าของร้าน ผู้จัดการ พนักงานเสิร์ฟ ครัว หรือลูกค้าได้ด้วยคลิกเดียว",
    },
    detail: {
      en: "The kitchen screen splits orders by station and times every ticket. Checkout works out change, splits bills and totals the cash for each shift. Owners copy menus between branches, set prices for each one, see sales and best sellers, and give staff a PIN that opens only the screens they need. It has light and dark modes and eight color themes. The demo data is made up and starts again every Monday. I built the React app, the manuals in Astro, and the Hono API on Cloudflare Workers, with live updates through Durable Objects.",
      th: "จอครัวแยกออเดอร์ตามแผนกและจับเวลาทุกบัตร หน้าเก็บเงินคิดเงินทอน แบ่งจ่าย และสรุปเงินสดทุกกะ เจ้าของร้านคัดลอกเมนูระหว่างสาขา ตั้งราคาแยกแต่ละสาขา ดูยอดขายและเมนูขายดี และให้พนักงานเข้างานด้วย PIN ที่เปิดเฉพาะหน้าจอที่ต้องใช้ มีโหมดสว่างและมืด พร้อมธีมสีแปดแบบ ข้อมูลในเดโมเป็นข้อมูลสมมติและเริ่มใหม่ทุกวันจันทร์ ผมสร้างแอปด้วย React คู่มือด้วย Astro และ API ด้วย Hono บน Cloudflare Workers โดยอัปเดตข้อมูลสดผ่าน Durable Objects",
    },
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Astro",
      "Hono",
      "Cloudflare Workers",
      "Durable Objects",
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
    picture: { en: preOrder, th: preOrder },
    zoom: { left: 0.02, top: 0, width: 0.96 },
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
    stack: ["Vue", "Pinia", "Firebase Auth", "Cloud Firestore", "Tailwind CSS"],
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

// Projects without a picture stand in pairs. One that is left without a
// neighbor, before a wide card or at the end, fills its row.
let inRow = 0;
const alone = new Set();
projects.forEach((project, index) => {
  inRow = project.picture ? 0 : inRow + 1;
  const next = projects[index + 1];
  if (inRow % 2 === 1 && (!next || next.picture)) alone.add(project.name);
});

const localized = computed(() =>
  projects.map((p) => ({
    ...p,
    alone: alone.has(p.name),
    // A site is one address, or one per language.
    site: typeof p.site === "string" ? p.site : p.site[locale.value],
    summary: p.summary[locale.value],
    detail: p.detail[locale.value],
  })),
);
</script>

<style scoped>
.projects {
  padding-top: var(--space);
}

/* Cards. Those with a picture are as wide as the page. */
.project-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.75rem, 1.5vw, 1.25rem);
  margin: clamp(2rem, 4vw, 3.5rem) 0 0;
  padding: 0;
  list-style: none;
}

.project {
  display: flex;
  flex-direction: column;
  padding: clamp(1.5rem, 3.2vw, 2.75rem);
  overflow: hidden;
  border-radius: var(--round);
  background: var(--card);
}

.alone {
  grid-column: 1 / -1;
}

.alone .project-body {
  max-width: 44rem;
}

.project-name {
  font-size: var(--step-2);
}

.summary {
  margin-top: 0.75rem;
  font-weight: 500;
}

.detail,
.stack {
  margin-top: 0.75rem;
  color: var(--muted);
  font-size: 0.94em;
}

.pills {
  margin-top: 1.4rem;
}

/* The picture stands on the bottom edge of its card. */
.picture {
  display: block;
  margin-top: auto;
  margin-bottom: calc(-1 * clamp(1.5rem, 3.2vw, 2.75rem));
  padding-top: clamp(1.75rem, 3.2vw, 2.75rem);
}

/* The line keeps a pale picture apart from its card. */
.frame {
  position: relative;
  display: block;
  overflow: hidden;
  border: 1px solid var(--edge);
  border-bottom: 0;
  border-radius: calc(var(--round) * 0.6) calc(var(--round) * 0.6) 0 0;
}

@media (min-width: 901px) {
  .wide {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-template-rows: auto 1fr;
    column-gap: clamp(2rem, 4vw, 4rem);
  }

  /* Here it also runs off the right edge. */
  .wide .picture {
    position: relative;
    min-height: 24rem;
    grid-row: 1 / 3;
    grid-column: 2;
    margin-top: 0;
    margin-right: calc(-1 * clamp(1.5rem, 3.2vw, 2.75rem));
    padding-top: 0;
  }

  /* The text sets the height of the card, and the picture fills it. */
  .frame {
    position: absolute;
    inset: 0;
    border-right: 0;
    border-radius: calc(var(--round) * 0.6) 0 0 0;
  }

  .frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 0 0;
  }

  /* For a picture of one thing rather than of a page. */
  .centered img {
    object-position: 50% 0;
  }
}

@media (max-width: 900px) {
  .project-list {
    grid-template-columns: minmax(0, 1fr);
  }

  .frame {
    aspect-ratio: 5 / 4;
  }

  /* A whole screen is too small to read here, so only a part is shown:
     see "zoom" above. */
  .frame img {
    width: calc(100% / var(--part));
    max-width: none;
    height: auto;
    transform: translate(var(--left), var(--top));
  }
}
</style>
