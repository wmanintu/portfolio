// The blocks a section can hold are described in src/views/BlogPost.vue.
// The examples are from the ERP app, version 0.6.0.
export default {
  en: {
    lede: "In my ERP project, Claude writes most of the code. That did not leave me without work. It changed which part of the work is mine.",
    sections: [
      {
        title: "What moved",
        blocks: [
          "The work did not disappear. It moved to before the code and after it.",
          {
            terms: [
              [
                "Before",
                "We agree on the problem: what will change, what is not included, and how we will know it is done. Claude drafts it, and I decide.",
              ],
              [
                "During",
                "The rules are written down, so the AI follows the same ones every time.",
              ],
              [
                "After",
                "Automatic tests check every change. Then I try it myself and decide whether it goes live.",
              ],
            ],
          },
        ],
      },
      {
        title: "“Can we build it?” became “should we?”",
        blocks: [
          "One plan for the ERP had a rule that cancelled an order by itself if nobody paid within 24 hours. The plan was detailed and ready to build. I decided against it for now, so unpaid orders stay until a person cancels them.",
          "When building gets cheap, it is easy to build too much. Saying no is now a bigger part of the job.",
        ],
      },
      {
        title: "Why experience still counts",
        blocks: [
          "Code from an AI can look finished and still be wrong. In the ERP, a refund of 10 became 20 if the connection dropped and someone pressed Save again. Nothing on the screen looked broken. The bug came out when the plan asked a simple question: what happens if this is sent twice?",
          "An AI can help to ask such questions, and it did here. But somebody has to build a process that asks them, and understand the answers.",
        ],
      },
      {
        title: "What I think matters now",
        blocks: [
          {
            list: [
              "Explaining a problem so clearly that someone else could solve it.",
              "Knowing how systems work, so a wrong answer stands out.",
              "Making checks that run every time, not only when somebody remembers.",
              "Understanding the people who will use it.",
              "Taking responsibility. “The AI wrote it” does not help a shop that paid a refund twice.",
            ],
          },
          "I still build software. I type less of it, and I decide more.",
        ],
      },
    ],
  },

  th: {
    lede: "ในโปรเจกต์ ERP ของผม Claude เป็นผู้เขียนโค้ดส่วนใหญ่ แต่ผมไม่ได้ว่างงาน สิ่งที่เปลี่ยนคืองานส่วนไหนเป็นของผม",
    sections: [
      {
        title: "งานที่ย้ายที่",
        blocks: [
          "งานไม่ได้หายไป แต่ย้ายไปอยู่ก่อนและหลังการเขียนโค้ด",
          {
            terms: [
              [
                "ก่อน",
                "ตกลงเรื่องปัญหากันก่อน ว่าจะเปลี่ยนอะไร ไม่รวมอะไร และจะรู้ได้อย่างไรว่างานเสร็จ Claude ร่างให้ และผมเป็นคนตัดสินใจ",
              ],
              [
                "ระหว่าง",
                "กฎต่าง ๆ เขียนไว้เป็นลายลักษณ์อักษร AI จึงทำตามกฎชุดเดียวกันทุกครั้ง",
              ],
              [
                "หลัง",
                "เทสต์อัตโนมัติตรวจทุกการเปลี่ยนแปลง จากนั้นผมลองเองและตัดสินใจว่าจะขึ้นออนไลน์หรือไม่",
              ],
            ],
          },
        ],
      },
      {
        title: "จาก “ทำได้ไหม” เป็น “ควรทำไหม”",
        blocks: [
          "แผนหนึ่งของ ERP มีกฎที่ยกเลิกคำสั่งซื้อเองถ้าไม่มีการจ่ายเงินภายใน 24 ชั่วโมง แผนละเอียดและพร้อมสร้างแล้ว แต่ผมตัดสินใจว่ายังไม่ทำในตอนนี้ คำสั่งซื้อที่ยังไม่จ่ายจึงอยู่ต่อไปจนกว่าจะมีคนยกเลิก",
          "เมื่อการสร้างทำได้ง่ายขึ้น ก็ง่ายที่จะสร้างมากเกินไป การปฏิเสธจึงเป็นส่วนสำคัญของงานมากขึ้น",
        ],
      },
      {
        title: "ทำไมประสบการณ์ยังสำคัญ",
        blocks: [
          "โค้ดจาก AI อาจดูเสร็จสมบูรณ์แต่ยังผิดอยู่ ใน ERP เงินคืน 10 กลายเป็น 20 ถ้าการเชื่อมต่อหลุดแล้วมีคนกดบันทึกซ้ำ ทั้งที่หน้าจอไม่มีอะไรดูผิดปกติ บั๊กนี้โผล่มาเมื่อแผนงานถามคำถามง่าย ๆ ว่า ถ้าส่งซ้ำสองครั้งจะเกิดอะไรขึ้น",
          "AI ช่วยถามคำถามแบบนี้ได้ และครั้งนี้ก็ช่วยจริง แต่ต้องมีคนสร้างกระบวนการที่ทำให้เกิดคำถาม และเข้าใจคำตอบ",
        ],
      },
      {
        title: "สิ่งที่ผมคิดว่าสำคัญในตอนนี้",
        blocks: [
          {
            list: [
              "อธิบายปัญหาให้ชัดจนคนอื่นแก้แทนได้",
              "เข้าใจว่าระบบทำงานอย่างไร จึงมองออกเมื่อคำตอบผิด",
              "สร้างการตรวจสอบที่ทำงานทุกครั้ง ไม่ใช่เฉพาะตอนที่มีคนนึกได้",
              "เข้าใจคนที่จะใช้งานจริง",
              "รับผิดชอบผลงาน คำว่า “AI เป็นคนเขียน” ไม่ช่วยร้านที่คืนเงินซ้ำไปแล้ว",
            ],
          },
          "ผมยังสร้างซอฟต์แวร์อยู่ เพียงแต่พิมพ์น้อยลงและตัดสินใจมากขึ้น",
        ],
      },
    ],
  },
};
