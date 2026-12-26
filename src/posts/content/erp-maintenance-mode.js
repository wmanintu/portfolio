// The blocks a section can hold are described in src/views/BlogPost.vue.
// Read from src/upkeep.ts and web/upkeep.ts of the ERP app, version 0.6.0.
import previewEn from "../../assets/erp-maintenance-en.webp";
import previewTh from "../../assets/erp-maintenance-th.webp";

export default {
  en: {
    lede: "Updating a business app means closing it while people may be in the middle of something. This is how my ERP does it without losing their work.",
    sections: [
      {
        title: "Warn first",
        blocks: [
          "An admin chooses when the app closes, how long it takes, how early people are told, and a short message. A notice then appears on every page. In the last 15 minutes it counts down and asks everybody to save.",
          "Before saving the plan, the admin sees exactly what everybody else will see:",
          {
            image: previewEn,
            width: 1523,
            height: 1526,
            alt: "The ERP's preview of its maintenance messages: the first warning, the countdown, what people see while the app is closed, and the message when it is open again.",
            caption:
              "The preview follows the form while the admin fills it in.",
          },
          "The same page shows who is using the app now, and warns about an import that is still running, unfinished scans, and booths that sell today.",
        ],
      },
      {
        title: "Close without losing work",
        blocks: [
          "At the chosen time the app closes by itself for everybody except admins. Pages that are already open stay open, with everything that was typed.",
          "If someone presses Save, the server answers “later”: nothing was saved, and nothing was refused. Barcode scans wait in a queue and are sent again by themselves. A booth sale waits for the seller to press “Try again”. Scans and sales carry a key, so sending one twice counts once.",
        ],
      },
      {
        title: "A person opens it again",
        blocks: [
          "The app never opens by itself, even when the planned time is over. A clock cannot know whether the update worked, so an admin looks first and then opens it. If it takes longer, they add time and everybody sees the new time.",
          "After that, waiting pages carry on. If the app is a new version, they ask people to save and load the page again.",
          "One small case took extra care: an admin presses “Call it off” just as the app closes. That must not open an app that is being updated, so the server refuses and says that it has just closed.",
        ],
      },
    ],
  },

  th: {
    lede: "การอัปเดตแอปธุรกิจหมายถึงการปิดแอปในขณะที่อาจมีคนทำงานค้างอยู่ นี่คือวิธีที่ ERP ของผมทำโดยไม่ให้งานของใครหาย",
    sections: [
      {
        title: "เตือนก่อน",
        blocks: [
          "แอดมินเลือกว่าแอปจะปิดเมื่อไร ใช้เวลานานเท่าไร จะเตือนล่วงหน้าแค่ไหน และใส่ข้อความสั้น ๆ ได้ จากนั้นทุกหน้าจะมีประกาศ และใน 15 นาทีสุดท้ายจะนับถอยหลังพร้อมขอให้ทุกคนบันทึกงาน",
          "ก่อนบันทึกแผน แอดมินจะเห็นตรงตามที่คนอื่นจะเห็น",
          {
            image: previewTh,
            width: 1523,
            height: 1526,
            alt: "หน้าตัวอย่างข้อความปิดปรับปรุงของ ERP แสดงคำเตือนแรก การนับถอยหลัง สิ่งที่เห็นระหว่างปิด และข้อความเมื่อแอปเปิดอีกครั้ง",
            caption: "ตัวอย่างเปลี่ยนตามฟอร์มทันทีที่แอดมินกรอก",
          },
          "หน้าเดียวกันยังแสดงว่าตอนนี้ใครใช้แอปอยู่ และเตือนถ้ามีการนำเข้าข้อมูลที่ยังไม่เสร็จ การสแกนที่ค้างอยู่ หรือบูธที่ขายในวันนี้",
        ],
      },
      {
        title: "ปิดโดยงานไม่หาย",
        blocks: [
          "เมื่อถึงเวลา แอปจะปิดเองสำหรับทุกคนยกเว้นแอดมิน หน้าที่เปิดอยู่แล้วยังเปิดต่อได้ พร้อมทุกอย่างที่พิมพ์ไว้",
          "ถ้ามีคนกดบันทึก เซิร์ฟเวอร์จะตอบว่า “ไว้ทีหลัง” คือยังไม่ได้บันทึก และไม่ได้ปฏิเสธ การสแกนบาร์โค้ดจะรอในคิวแล้วส่งใหม่เอง ส่วนการขายที่บูธจะรอให้ผู้ขายกด “ลองอีกครั้ง” การสแกนและการขายมีคีย์ประจำตัว ส่งซ้ำจึงนับเพียงครั้งเดียว",
        ],
      },
      {
        title: "คนเป็นผู้เปิดอีกครั้ง",
        blocks: [
          "แอปไม่เปิดเองเด็ดขาด แม้จะเลยเวลาที่วางแผนไว้ เพราะนาฬิกาไม่รู้ว่าอัปเดตสำเร็จหรือไม่ แอดมินจึงตรวจก่อนแล้วค่อยเปิด ถ้าใช้เวลานานกว่าที่คิด ก็เพิ่มเวลาได้ และทุกคนจะเห็นเวลาใหม่",
          "หลังจากนั้นหน้าที่รออยู่จะทำงานต่อ ถ้าแอปเป็นเวอร์ชันใหม่ จะขอให้บันทึกงานแล้วโหลดหน้าใหม่",
          "มีกรณีเล็ก ๆ ที่ต้องระวังเป็นพิเศษ คือแอดมินกดยกเลิกแผนในจังหวะที่แอปเพิ่งปิดพอดี การกดนั้นต้องไม่ไปเปิดแอปที่กำลังอัปเดต เซิร์ฟเวอร์จึงปฏิเสธและแจ้งว่าแอปเพิ่งปิด",
        ],
      },
    ],
  },
};
