// The blocks a section can hold are described in src/views/BlogPost.vue.
// The figures were read from the ERP repository on 26 December 2026, at
// version 0.6.0. Stations: `by` is "ai", "me" or "machine", named in `who`.
import overviewEn from "../../assets/erp-overview-en.webp";
import overviewTh from "../../assets/erp-overview-th.webp";

export default {
  en: {
    lede: "Claude is co-author of 46 of the 47 commits in my ERP app. This is the process around that code: what the AI does, what machines check, and what only I decide.",
    cover: {
      image: overviewEn,
      width: 1600,
      height: 1000,
      alt: "The ERP demo's overview page for a manager, with a list of what to do first: approvals waiting, late orders, overdue invoices and items running low.",
      caption:
        "What a manager sees first in the demo. The company and all its figures are made up.",
    },
    sections: [
      {
        title: "The app",
        blocks: [
          "The app is for small companies that buy, stock and sell things. It covers quotations, orders, invoices, stock in several warehouses, barcode scanning, loans, returns, booths, expenses and Thai tax papers, in English and Thai. It is built with TypeScript, Vue, Hono and PostgreSQL.",
          "An ERP is a hard test for code written with AI, because mistakes can be quiet. A page can look right while the stock is counted twice, or while a price reaches someone who should not see it. So the process around the code matters as much as the code.",
        ],
      },
      {
        title: "The factory line",
        blocks: [
          "By “AI factory” I mean a fixed line that work goes through, from an idea to the live demo. Each station has one owner.",
          {
            stations: [
              {
                name: "Card",
                by: "ai",
                text: "An idea, or a report sent from inside the app, becomes a card in GitHub Projects. Claude writes down the problem, what will change, what is not included, and how we will know it is done.",
              },
              {
                name: "Choose",
                by: "me",
                text: "I pick what comes next and answer the open questions on the card.",
              },
              {
                name: "Plan",
                by: "ai",
                text: "Large work gets a written plan before any code: the decisions, the rules that must not change, the tasks, and a list of what could go wrong.",
              },
              {
                name: "Build",
                by: "ai",
                text: "Claude works on a separate branch and writes the tests, the manual and the documentation together with the feature.",
              },
              {
                name: "Test",
                by: "machine",
                text: "GitHub Actions runs a strict type check and about 1,200 tests of the server and the screens, some of them on a real PostgreSQL server. No AI is involved in this step.",
              },
              {
                name: "Fresh review",
                by: "ai",
                text: "After a large step, a reviewer with fresh eyes tries to break it, starting from the plan's list of what could go wrong. Each fault gets a test that fails first, and then the fix.",
              },
              {
                name: "Try it",
                by: "me",
                text: "The card tells me how to try the change in a few plain steps. I say yes, or the card goes back to Build with the reason on it.",
              },
              {
                name: "Release",
                by: "machine",
                text: "After my yes, the branch is merged and the live demo updates itself. A Git hook refuses uploads that take any other route.",
              },
            ],
            who: {
              ai: "Claude",
              me: "Me",
              machine: "Automatic",
            },
          },
        ],
      },
      {
        title: "The board",
        blocks: [
          "I follow all of this in GitHub Projects. The board has six columns, and the column of a card shows whose turn it is.",
          {
            terms: [
              ["New", "A report or an idea has just arrived."],
              ["Chosen", "I want it next."],
              [
                "Building",
                "Claude is working on it. What will change was agreed on the card first.",
              ],
              ["Checking", "It is finished, and all tests are running."],
              ["Ready to try", "The tests pass, and it waits for me."],
              ["Live", "I tried it and said yes, and it is online."],
            ],
          },
          "I move cards to Chosen and to Live, and Claude moves them in between. The questions, my answers and the reason for a no are all written on the card, so the story of a change stays in one place.",
        ],
      },
      {
        title: "One card, from start to finish",
        blocks: [
          "Card 3 began as a report sent from the app. The app had said “version 0.1.0” since the first day, so nobody could tell whether a problem was found before or after a fix.",
          "Claude proposed a version number in the menu, a “What's new” page, and a test that fails when a version has no note. It built them, the tests passed, and the card moved to “Ready to try”.",
          "Then a review of the screens found seven things to improve. For example, nothing showed that the version could be clicked, and the line was too small for a thumb. I asked for all seven, and the card went back to Building.",
          "Claude had also suggested calling it version 1.0.0. I chose 0.2.0, because no real business uses the app yet. The first one that does will make it 1.0.0.",
        ],
      },
      {
        title: "Rules the AI has to follow",
        blocks: [
          "The repository has a file of rules, CLAUDE.md, that Claude reads before it works. It grows with the app. Some of the rules:",
          {
            list: [
              "Money and quantities that are saved are calculated in the database, not in JavaScript.",
              "Stock changes only by adding a stock move, and every change is saved together with a line in the history.",
              "A step that can need approval always goes through the same function, so there is no way around it.",
              "Only made-up data is used.",
              "Nothing goes online without my yes for exactly that version.",
            ],
          },
          "A written rule can still be missed, so many rules are also tests. One opens the app's pages in Thai and looks for English that was left behind. One fails when the documentation names a file that no longer exists. Another refuses loose types in the code.",
        ],
      },
      {
        title: "The biggest job so far",
        blocks: [
          "On 23 and 24 December the whole app moved to Vue and TypeScript, in ten steps. The app had to work after every step. Before the old pages were removed, a recording was made of what up to ten people with different rights saw on them, and the new screens were compared with that.",
          "The planning alone found a real bug. If the connection dropped and someone pressed Save again, the work was done twice: adding 5 to stock added 10, and a refund of 10 became 20. Now each of those forms carries a key, and the server saves it once however often it arrives.",
          "The fresh review of that same step found seven more faults, although the tests were passing.",
          "The tests were tested too. In one step, the code was broken on purpose in 35 places. Seven of those breaks went unnoticed at first, so each got a test.",
        ],
      },
      {
        title: "What the factory cannot do",
        blocks: [
          "Tests do not notice that a page is confusing, or that a sentence in the manual is no longer true. That is why I try each version myself before it goes online.",
          "The factory also cannot tell me what a real shop needs. No business uses the app yet, so every priority is still partly a guess. The next big card is to find one friendly shop, let it use the app for two weeks, and write down what confused people or was missing.",
        ],
      },
      {
        title: "Try the demo",
        blocks: [
          "Choose any of the made-up staff members and look around. The first visit can take up to a minute, and the data starts again every Monday.",
          {
            link: "https://erp-demo-8xag.onrender.com/",
            text: "Open the ERP demo",
          },
        ],
      },
    ],
  },
  th: {
    lede: "Claude เป็นผู้ร่วมเขียน 46 จาก 47 คอมมิตในแอป ERP ของผม บทความนี้เล่าถึงกระบวนการรอบโค้ดเหล่านั้น ว่า AI ทำอะไร ระบบอัตโนมัติตรวจอะไร และเรื่องใดที่ผมต้องตัดสินใจเอง",
    cover: {
      image: overviewTh,
      width: 1600,
      height: 1000,
      alt: "หน้าภาพรวมของเดโม ERP ในมุมมองผู้จัดการ แสดงรายการที่ควรทำก่อน เช่น คำขอที่รออนุมัติ คำสั่งขายที่ส่งช้า ใบแจ้งหนี้เกินกำหนด และสินค้าใกล้หมด",
      caption: "สิ่งแรกที่ผู้จัดการเห็นในเดโม บริษัทและตัวเลขทั้งหมดเป็นข้อมูลสมมติ",
    },
    sections: [
      {
        title: "ตัวแอป",
        blocks: [
          "แอปนี้ทำมาสำหรับบริษัทขนาดเล็กที่ซื้อ เก็บสต็อก และขายสินค้า ครอบคลุมใบเสนอราคา คำสั่งซื้อขาย ใบแจ้งหนี้ สต็อกหลายคลัง การสแกนบาร์โค้ด การยืม การรับคืน การออกบูธ ค่าใช้จ่าย และเอกสารภาษีไทย ใช้ได้ทั้งภาษาไทยและภาษาอังกฤษ สร้างด้วย TypeScript, Vue, Hono และ PostgreSQL",
          "ERP เป็นบททดสอบที่ยากสำหรับโค้ดที่เขียนร่วมกับ AI เพราะความผิดพลาดอาจไม่แสดงให้เห็น หน้าจออาจดูถูกต้อง ทั้งที่สต็อกถูกนับซ้ำ หรือราคาถูกส่งไปถึงคนที่ไม่ควรเห็น กระบวนการรอบโค้ดจึงสำคัญไม่แพ้ตัวโค้ด",
        ],
      },
      {
        title: "สายการผลิต",
        blocks: [
          "“โรงงาน AI” ของผมคือสายการผลิตที่มีขั้นตอนแน่นอน งานจะผ่านตั้งแต่ยังเป็นไอเดียไปจนถึงเดโมที่ใช้งานได้จริง และแต่ละสถานีมีผู้รับผิดชอบเพียงหนึ่งเดียว",
          {
            stations: [
              {
                name: "การ์ด",
                by: "ai",
                text: "ไอเดียหรือรายงานที่ส่งจากในแอปจะกลายเป็นการ์ดใน GitHub Projects โดย Claude เขียนว่าปัญหาคืออะไร จะเปลี่ยนอะไร ไม่รวมอะไร และจะรู้ได้อย่างไรว่างานเสร็จ",
              },
              {
                name: "เลือก",
                by: "me",
                text: "ผมเลือกว่าจะทำอะไรต่อ และตอบคำถามที่ยังค้างอยู่บนการ์ด",
              },
              {
                name: "วางแผน",
                by: "ai",
                text: "งานใหญ่ต้องมีแผนเป็นลายลักษณ์อักษรก่อนเขียนโค้ด ทั้งสิ่งที่ตัดสินใจแล้ว กฎที่ห้ามเปลี่ยน รายการงาน และสิ่งที่อาจผิดพลาด",
              },
              {
                name: "สร้าง",
                by: "ai",
                text: "Claude ทำงานบน branch แยก และเขียนเทสต์ คู่มือ และเอกสารไปพร้อมกับฟีเจอร์",
              },
              {
                name: "ทดสอบ",
                by: "machine",
                text: "GitHub Actions ตรวจ type แบบเข้มงวด และรันเทสต์ราว 1,200 รายการทั้งฝั่งเซิร์ฟเวอร์และหน้าจอ บางส่วนรันบนเซิร์ฟเวอร์ PostgreSQL จริง ขั้นตอนนี้ไม่ใช้ AI เลย",
              },
              {
                name: "รีวิวด้วยมุมมองใหม่",
                by: "ai",
                text: "หลังจบงานขั้นใหญ่ ผู้รีวิวที่มองงานด้วยสายตาใหม่จะพยายามทำให้มันพัง โดยเริ่มจากรายการสิ่งที่อาจผิดพลาดในแผน ข้อบกพร่องแต่ละข้อต้องมีเทสต์ที่ไม่ผ่านก่อน แล้วจึงแก้",
              },
              {
                name: "ลองใช้",
                by: "me",
                text: "การ์ดบอกวิธีลองเป็นขั้นตอนสั้น ๆ ถ้าผมไม่อนุมัติ การ์ดจะกลับไปที่ขั้นตอนสร้างพร้อมเหตุผล",
              },
              {
                name: "ปล่อยเวอร์ชัน",
                by: "machine",
                text: "เมื่อผมอนุมัติแล้ว branch จะถูก merge และเดโมจะอัปเดตเอง โดยมี Git hook คอยปฏิเสธการอัปโหลดที่ไม่ผ่านเส้นทางนี้",
              },
            ],
            who: {
              ai: "Claude",
              me: "ผม",
              machine: "อัตโนมัติ",
            },
          },
        ],
      },
      {
        title: "บอร์ดงาน",
        blocks: [
          "ผมติดตามทั้งหมดนี้ใน GitHub Projects บอร์ดมีหกคอลัมน์ และคอลัมน์ที่การ์ดอยู่บอกว่าตอนนี้เป็นตาของใคร",
          {
            terms: [
              ["New", "รายงานหรือไอเดียที่เพิ่งเข้ามา"],
              ["Chosen", "ผมอยากให้ทำเป็นลำดับต่อไป"],
              ["Building", "Claude กำลังทำ โดยตกลงกันบนการ์ดก่อนแล้วว่าจะเปลี่ยนอะไร"],
              ["Checking", "ทำเสร็จแล้ว และกำลังรันเทสต์ทั้งหมด"],
              ["Ready to try", "เทสต์ผ่านแล้ว และรอผมลอง"],
              ["Live", "ผมลองและอนุมัติแล้ว และขึ้นออนไลน์แล้ว"],
            ],
          },
          "ผมย้ายการ์ดไปที่ Chosen และ Live ส่วน Claude ย้ายการ์ดในช่วงระหว่างนั้น คำถาม คำตอบของผม และเหตุผลที่ไม่อนุมัติเขียนไว้บนการ์ดทั้งหมด เรื่องราวของการเปลี่ยนแปลงแต่ละอย่างจึงอยู่ในที่เดียว",
        ],
      },
      {
        title: "การ์ดหนึ่งใบ ตั้งแต่ต้นจนจบ",
        blocks: [
          "การ์ดใบที่ 3 เริ่มจากรายงานที่ส่งมาจากในแอป แอปแสดง “เวอร์ชัน 0.1.0” มาตั้งแต่วันแรก จึงไม่มีใครบอกได้ว่าปัญหาที่พบเกิดก่อนหรือหลังการแก้ไข",
          "Claude เสนอให้แสดงเลขเวอร์ชันในเมนู มีหน้า “มีอะไรใหม่” และมีเทสต์ที่จะไม่ผ่านหากเวอร์ชันใดไม่มีบันทึก จากนั้นก็สร้างจนเสร็จ เทสต์ผ่าน และการ์ดย้ายไปที่ “Ready to try”",
          "ต่อมาการรีวิวหน้าจอพบจุดที่ควรปรับปรุงเจ็ดข้อ เช่น ไม่มีอะไรบอกว่าเลขเวอร์ชันกดได้ และบรรทัดนั้นเล็กเกินไปสำหรับนิ้วโป้ง ผมขอให้แก้ทั้งเจ็ดข้อ การ์ดจึงกลับไปที่ Building",
          "Claude เสนอให้เรียกว่าเวอร์ชัน 1.0.0 ด้วย แต่ผมเลือก 0.2.0 เพราะยังไม่มีธุรกิจจริงใช้แอปนี้ เมื่อมีธุรกิจแรกใช้งาน จึงจะเป็น 1.0.0",
        ],
      },
      {
        title: "กฎที่ AI ต้องทำตาม",
        blocks: [
          "ใน repository มีไฟล์กฎชื่อ CLAUDE.md ที่ Claude อ่านก่อนเริ่มงาน และไฟล์นี้เพิ่มขึ้นตามแอป ตัวอย่างกฎมีดังนี้",
          {
            list: [
              "เงินและจำนวนที่บันทึกต้องคำนวณในฐานข้อมูล ไม่คำนวณใน JavaScript",
              "สต็อกเปลี่ยนได้ด้วยการเพิ่มรายการเคลื่อนไหวเท่านั้น และทุกการเปลี่ยนแปลงบันทึกพร้อมประวัติเสมอ",
              "ขั้นตอนที่อาจต้องขออนุมัติผ่านฟังก์ชันเดียวกันเสมอ จึงไม่มีทางอ้อม",
              "ใช้ข้อมูลสมมติเท่านั้น",
              "ไม่มีอะไรขึ้นออนไลน์จนกว่าผมจะอนุมัติเวอร์ชันนั้นโดยเฉพาะ",
            ],
          },
          "กฎที่เขียนไว้ก็ยังพลาดได้ กฎหลายข้อจึงเป็นเทสต์ด้วย เทสต์หนึ่งเปิดหน้าต่าง ๆ ของแอปเป็นภาษาไทยแล้วหาภาษาอังกฤษที่หลงเหลืออยู่ อีกเทสต์จะไม่ผ่านเมื่อเอกสารอ้างถึงไฟล์ที่ไม่มีแล้ว และอีกเทสต์ไม่ยอมให้ใช้ type แบบหลวม ๆ ในโค้ด",
        ],
      },
      {
        title: "งานใหญ่ที่สุดที่ผ่านมา",
        blocks: [
          "วันที่ 23 และ 24 ธันวาคม ทั้งแอปย้ายมาใช้ Vue และ TypeScript โดยแบ่งเป็นสิบขั้น และแอปต้องใช้งานได้หลังจบทุกขั้น ก่อนลบหน้าเก่า มีการบันทึกไว้ว่าผู้ใช้สูงสุดสิบคนที่มีสิทธิ์ต่างกันเห็นอะไรบ้าง แล้วนำหน้าจอใหม่มาเทียบ",
          "แค่ขั้นวางแผนก็พบบั๊กจริงแล้ว ถ้าการเชื่อมต่อหลุดแล้วมีคนกดบันทึกซ้ำ งานจะถูกทำสองครั้ง เพิ่มสต็อก 5 กลายเป็น 10 และคืนเงิน 10 กลายเป็น 20 ตอนนี้ฟอร์มเหล่านั้นมีคีย์ประจำตัว เซิร์ฟเวอร์จึงบันทึกครั้งเดียวไม่ว่าจะส่งมากี่ครั้ง",
          "การรีวิวด้วยมุมมองใหม่ในขั้นเดียวกันพบข้อบกพร่องเพิ่มอีกเจ็ดข้อ ทั้งที่เทสต์ผ่านอยู่แล้ว",
          "ตัวเทสต์เองก็ถูกทดสอบด้วย ในขั้นหนึ่งมีการจงใจทำให้โค้ดพัง 35 จุด ตอนแรกมีเจ็ดจุดที่เทสต์จับไม่ได้ จึงเพิ่มเทสต์ให้ทุกจุด",
        ],
      },
      {
        title: "สิ่งที่โรงงานทำไม่ได้",
        blocks: [
          "เทสต์ไม่รู้ว่าหน้าไหนชวนสับสน หรือประโยคไหนในคู่มือไม่จริงแล้ว ผมจึงลองทุกเวอร์ชันด้วยตัวเองก่อนขึ้นออนไลน์",
          "โรงงานบอกไม่ได้เช่นกันว่าร้านจริงต้องการอะไร ตอนนี้ยังไม่มีธุรกิจใช้แอปนี้ การจัดลำดับความสำคัญจึงยังเป็นการเดาอยู่ส่วนหนึ่ง การ์ดใหญ่ใบต่อไปคือหาร้านที่ยินดีลองใช้สองสัปดาห์ แล้วจดไว้ว่าอะไรทำให้สับสนหรือยังขาดอยู่",
        ],
      },
      {
        title: "ลองใช้เดโม",
        blocks: [
          "เลือกเป็นพนักงานสมมติคนใดก็ได้แล้วลองดูรอบ ๆ การเข้าครั้งแรกอาจใช้เวลาถึงหนึ่งนาที และข้อมูลจะเริ่มใหม่ทุกวันจันทร์",
          {
            link: "https://erp-demo-8xag.onrender.com/",
            text: "เปิดเดโม ERP",
          },
        ],
      },
    ],
  },
};
