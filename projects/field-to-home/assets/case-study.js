"use strict";

const preferenceKey = "worrapong-portfolio-language";
const locale = (th, en) => ({th, en});
let language = "th";

const supplySteps = [
  {title: locale("ปลูกผักที่ฟาร์ม", "Grow at the farm"), detail: locale("เกษตรกรดูแลผักและบันทึกการเติบโต", "The farmer cares for the crop and records its growth.")},
  {title: locale("เก็บเกี่ยว", "Harvest the crop"), detail: locale("บันทึกวันเก็บเกี่ยว จำนวน และผลตรวจคุณภาพที่มี", "The farmer records harvest date, quantity and available quality checks.")},
  {title: locale("สินค้าเข้าร้าน", "Products reach the shop"), detail: locale("ร้านค้าจัดการสินค้าที่มีพร้อมขายและเตรียมคำสั่งซื้อ", "The shop manages available stock and prepares confirmed orders.")},
  {title: locale("จัดส่งสินค้า", "Deliver the order"), detail: locale("ทีมขนส่งวางแผนรับสินค้าและส่งถึงลูกค้า", "The delivery team plans pickup and delivers to the customer.")},
  {title: locale("ถึงบ้านคุณ", "Arrive at your home"), detail: locale("ลูกค้ารับสินค้า ดูที่มา และให้ความคิดเห็น", "The customer receives the food, reviews its available origin information and gives feedback.")},
];

const roles = {
  customer: {
    device: locale("มือถือ", "Mobile web"),
    title: locale("ซื้ออาหารสด", "Buy fresh food"),
    summary: locale("เลือกซื้อสินค้าที่พร้อมขายและดูที่มาของอาหาร", "Shop for available products and see where the food comes from."),
    steps: [
      [locale("เลือกสินค้า", "Find products"), locale("ค้นหาสินค้าที่พร้อมขายและดูข้อมูลฟาร์ม", "Search available products and view farm information.")],
      [locale("ซื้อสินค้าที่พร้อมขาย", "Buy available products"), locale("เลือกช่องทางซื้อและยืนยันคำสั่งซื้อ", "Choose a purchase channel and confirm the order.")],
      [locale("ติดตามและรับสินค้า", "Track and receive"), locale("ดูสถานะจัดส่ง รับสินค้า และให้ความคิดเห็น", "Track delivery, receive the order and leave feedback.")],
    ],
    note: locale("ติดตามสินค้าที่ยังไม่พร้อมขายไว้ได้ การบันทึกความสนใจไม่ใช่คำสั่งซื้อ", "You can follow products that are not ready to sell. Saving your interest is not an order."),
  },
  farmer: {
    device: locale("คอมพิวเตอร์ / มือถือ", "PC / mobile web"),
    title: locale("ดูแลฟาร์มและเตรียมสินค้า", "Manage the farm"),
    summary: locale("รู้ว่าต้องทำอะไรในฟาร์ม และเตรียมข้อมูลก่อนส่งสินค้า", "Know what needs doing and prepare information before sending products."),
    steps: [
      [locale("ดูงานวันนี้", "Check today's tasks"), locale("ดูแผนการผลิตและสภาพพืชหรือสัตว์", "Check the production plan and crop or animal conditions.")],
      [locale("บันทึกการดูแล", "Record farm activity"), locale("บันทึกสิ่งที่วัดได้และสิ่งที่ได้ทำ", "Record actual measurements and completed activities.")],
      [locale("เตรียมสินค้า", "Prepare products"), locale("บันทึกจำนวนและผลตรวจคุณภาพที่มี เพื่อส่งต่อให้ร้านค้า", "Record quantities and available quality checks for the shop.")],
    ],
    note: locale("เซนเซอร์และอุปกรณ์จริงยังต้องทดสอบในฟาร์ม", "Physical devices still need farm trials."),
  },
  store: {
    device: locale("คอมพิวเตอร์ (แนวทาง)", "PC web (proposed)"),
    title: locale("จัดการสินค้าและคำสั่งซื้อ", "Manage the shop"),
    summary: locale("ดูว่าสินค้ามาจากไหน มีเหลือเท่าไร และต้องจัดส่งอะไร", "See where products come from, what is in stock and what needs delivery."),
    steps: [
      [locale("รับสินค้า", "Receive products"), locale("ตรวจข้อมูลสินค้า จำนวน และที่มา", "Review product details, quantity and origin.")],
      [locale("จัดการสินค้าที่มี", "Manage stock"), locale("แยกสินค้าที่พร้อมขายจากสินค้าที่ถูกจองในคำสั่งซื้อแล้ว", "Separate available stock from stock assigned to confirmed orders.")],
      [locale("เตรียมส่งสินค้า", "Prepare delivery"), locale("จัดสินค้าที่ลูกค้าสั่งและส่งข้อมูลให้ทีมขนส่ง", "Pack confirmed orders and share shipment information with the delivery team.")],
    ],
    note: locale("ตัวอย่างสต็อกเป็นข้อมูลจำลอง", "Stock records are simulated."),
  },
  agent: {
    device: locale("คอมพิวเตอร์", "PC web"),
    title: locale("วางแผนการจัดส่ง", "Plan deliveries"),
    summary: locale("จัดรอบและมอบหมายงานให้คนขับ", "Plan shipments and assign drivers."),
    steps: [
      [locale("ดูรายการจัดส่ง", "Review shipments"), locale("ดูจุดรับ จุดส่ง และข้อกำหนดของสินค้า", "Check pickup, destination and handling needs.")],
      [locale("มอบหมายคนขับ", "Assign a driver"), locale("วางแผนเที่ยวรถและส่งงานให้คนขับ", "Plan the trip and assign a driver.")],
      [locale("ติดตามการจัดส่ง", "Track deliveries"), locale("ดูสถานะและปัญหาที่ต้องแก้ไข", "Check delivery status and reported problems.")],
    ],
    note: locale("ข้อมูลขนส่งเป็นข้อมูลจำลอง", "Delivery records are simulated."),
  },
  driver: {
    device: locale("แท็บเล็ต", "Tablet web"),
    title: locale("รับและส่งสินค้า", "Pick up and deliver"),
    summary: locale("ดูงานขนส่งและบันทึกการส่งมอบบนแท็บเล็ต", "View delivery tasks and record handoffs on a tablet."),
    steps: [
      [locale("ดูงานที่ได้รับ", "Open a task"), locale("ดูจุดรับ จุดส่ง และรายการสินค้า", "Check pickup, destination and products.")],
      [locale("รับสินค้า", "Pick up"), locale("บันทึกสินค้าที่รับและแจ้งปัญหา", "Record the collected products and report problems.")],
      [locale("ส่งถึงลูกค้า", "Deliver"), locale("บันทึกผลการส่งมอบพร้อมหลักฐานที่กำหนด", "Record the delivery outcome and required evidence.")],
    ],
    note: locale("ยังไม่ได้เชื่อมระบบติดตามรถจริง", "Live vehicle tracking is not connected."),
  },
};

const engineeringScenarios = {
  normal: [
    {title: locale("โหนดประเมินข้อมูลจำลอง", "Evaluate synthetic observations"), detail: locale("แบบจำลองสร้างค่าการสังเกต โหนดประเมินนโยบายและตรวจสอบข้อจำกัดด้านความปลอดภัยก่อนจำลองการทำงาน", "The environment model produces observations. The virtual node evaluates its policy and independent safety constraints before simulating actuation."), nodes: ["model", "policy"]},
    {title: locale("จัดเก็บและส่งข้อมูล", "Journal and synchronize telemetry"), detail: locale("โหนดบันทึกข้อความด้วยตัวระบุคงที่ ก่อนส่งไปยัง Go API เมื่อออนไลน์", "The node durably journals a message with its stable identity, then sends it to the authenticated Go API while online."), nodes: ["journal", "network", "api"]},
    {title: locale("ยืนยันข้อมูลที่บันทึกแล้ว", "Acknowledge committed state"), detail: locale("PostgreSQL บันทึกข้อความและข้อมูลที่เกี่ยวข้องในธุรกรรมเดียว หน้าจออ่านประวัติและแสดงสถานะรายงานล่าสุด", "PostgreSQL commits message identity and associated observations/events together. The dashboard reads history and last-reported state."), nodes: ["api", "db", "dashboard"]},
  ],
  offline: [
    {title: locale("การเชื่อมต่อขาดหาย", "The network is unavailable"), detail: locale("ระบบ Backend ไม่ตอบกลับ โหนดไม่ถือว่าข้อมูลได้ถูกบันทึกที่ปลายทางแล้ว", "The backend cannot be reached. The node does not assume telemetry has been committed remotely."), nodes: ["network", "journal"]},
    {title: locale("โหนดทำงานได้ในเครื่อง", "Autonomous local operation continues"), detail: locale("โหนดยังคงประเมินนโยบายล่าสุดที่ถูกต้องและตรวจสอบเงื่อนไขความปลอดภัย โดยไม่รอ Backend", "The virtual node continues evaluating its last valid policy and safety limits without waiting for the backend."), nodes: ["model", "policy"]},
    {title: locale("เก็บข้อมูลรอการส่งภายหลัง", "Keep pending telemetry"), detail: locale("บันทึกที่ยังไม่ได้รับการยืนยันถูกเก็บตามขอบเขตการเก็บรักษา ข้อมูลที่แสดงในหน้าจออาจล้าสมัย ไม่ใช่หลักฐานว่าโหนดหยุดทำงาน", "Unacknowledged records remain in the bounded journal. Stale dashboard information does not prove the local node has stopped."), nodes: ["journal"]},
  ],
  reconnect: [
    {title: locale("กลับมาเชื่อมต่อ", "Reconnect to the backend"), detail: locale("โหนดส่งข้อความค้างด้วยตัวระบุและลำดับเดิม ไม่สร้างตัวระบุใหม่สำหรับการส่งซ้ำ", "The node resends pending telemetry with the original message IDs and sequences, rather than minting new identities for retries."), nodes: ["journal", "network", "api"]},
    {title: locale("ตรวจสอบข้อมูลซ้ำ", "Handle retries idempotently"), detail: locale("Backend ยืนยันเฉพาะข้อมูลที่บันทึกสำเร็จหรือเคยบันทึกไว้แล้ว และป้องกันไม่ให้ข้อมูลย้อนหลังแทนค่าล่าสุด", "The backend acknowledges committed or previously committed messages and prevents delayed observations from replacing newer readings."), nodes: ["api", "db"]},
    {title: locale("เปรียบเทียบสถานะ", "Reconcile desired and reported state"), detail: locale("โหนดตรวจสอบนโยบายที่เผยแพร่ก่อนเปิดใช้งาน และรายงานเวอร์ชันที่ใช้งานจริงให้หน้าจอเปรียบเทียบ", "The node validates a published desired policy before activation and reports active versions for reconciliation."), nodes: ["dashboard", "api", "network", "policy"]},
  ],
};

const byId = id => document.getElementById(id);
const supplyButtons = Array.from(document.querySelectorAll("[data-supply]"));
const roleButtons = Array.from(document.querySelectorAll("[data-role-key]"));
const scenarioButtons = Array.from(document.querySelectorAll("[data-scenario]"));
const languageButtons = Array.from(document.querySelectorAll(".languages button"));
const translations = Array.from(document.querySelectorAll("[data-en], [data-alt-en], [data-aria-en]")).map(element => {
  const attribute = element.hasAttribute("data-alt-en") ? "alt" :
    element.hasAttribute("data-aria-en") ? "aria-label" :
    element.matches("meta") ? "content" : null;
  const en = attribute === "alt" ? element.dataset.altEn :
    attribute === "aria-label" ? element.dataset.ariaEn : element.dataset.en;
  return {element, attribute, th: attribute ? element.getAttribute(attribute) : element.textContent, en};
});

const state = {
  supply: {index: 0, playing: false, timer: null},
  role: "customer",
  scenario: "normal",
  engineering: {index: 0, playing: false, timer: null},
};
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const message = pair => pair[language];

function setText(id, value) { byId(id).textContent = value; }

function renderSupply() {
  const current = state.supply.index;
  supplyButtons.forEach((button, i) => {
    button.classList.toggle("active", i === current);
    button.setAttribute("aria-pressed", String(i === current));
    button.parentElement.classList.toggle("passed", i < current);
    button.parentElement.classList.toggle("playing", state.supply.playing && i === current && i < supplySteps.length - 1 && !reducedMotion.matches);
  });
  const step = supplySteps[current];
  setText("supply-heading", message(step.title));
  setText("supply-detail", message(step.detail));
  setText("supply-count", (current + 1) + " / " + supplySteps.length);
  const label = state.supply.playing ? locale("หยุดชั่วคราว", "Pause") :
    current === supplySteps.length - 1 ? locale("เล่นซ้ำ", "Replay") : locale("เล่นเส้นทาง", "Play journey");
  setText("supply-play", message(label));
  byId("supply-prev").disabled = current === 0;
  byId("supply-next").disabled = current === supplySteps.length - 1;
}

function renderRole() {
  const role = roles[state.role];
  roleButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.roleKey === state.role)));
  setText("role-device", message(role.device));
  setText("role-title", message(role.title));
  setText("role-summary", message(role.summary));
  setText("role-note", message(role.note));
  const items = role.steps.map(([heading, detail]) => {
    const item = document.createElement("li");
    const h4 = document.createElement("h4");
    const p = document.createElement("p");
    h4.textContent = message(heading);
    p.textContent = message(detail);
    item.append(h4, p);
    return item;
  });
  byId("role-steps").replaceChildren(...items);
}

function renderEngineering() {
  const steps = engineeringScenarios[state.scenario];
  const current = state.engineering.index;
  const step = steps[current];
  scenarioButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.scenario === state.scenario)));
  ["model", "policy", "journal", "network", "api", "db", "dashboard"].forEach(node => {
    byId("node-" + node).classList.toggle("active", step.nodes.includes(node));
  });
  const offline = state.scenario === "offline";
  byId("node-network").classList.toggle("offline", offline);
  setText("network-state", message(offline ? locale("ขาดการเชื่อมต่อ", "Offline") : state.scenario === "reconnect" ? locale("เชื่อมต่ออีกครั้ง", "Reconnected") : locale("HTTP", "HTTP")));
  setText("network-caption", message(offline ? locale("รอการเชื่อมต่อ", "Awaiting connection") : locale("ส่งข้อมูล / รับนโยบาย", "Telemetry / policy")));
  setText("eng-heading", message(step.title));
  setText("eng-detail", message(step.detail));
  setText("eng-count", (current + 1) + " / " + steps.length);
  byId("eng-prev").disabled = current === 0;
  byId("eng-next").disabled = current === steps.length - 1;
  setText("eng-play", message(state.engineering.playing ? locale("หยุดชั่วคราว", "Pause") : current === steps.length - 1 ? locale("เล่นซ้ำ", "Replay") : locale("เล่นสถานการณ์", "Play scenario")));
  document.querySelector(".engineering-panel").classList.toggle("playing", state.engineering.playing && !reducedMotion.matches);
}

function setLanguage(next) {
  language = next === "en" ? "en" : "th";
  document.documentElement.lang = language;
  translations.forEach(({element, attribute, th, en}) => {
    const value = language === "en" ? en : th;
    if (attribute) element.setAttribute(attribute, value);
    else element.textContent = value;
  });
  languageButtons.forEach(button => button.setAttribute("aria-pressed", String(button.lang === language)));
  renderSupply();
  renderRole();
  renderEngineering();
}

function flowLength(name) { return name === "supply" ? supplySteps.length : engineeringScenarios[state.scenario].length; }
function renderFlow(name) { name === "supply" ? renderSupply() : renderEngineering(); }
function pause(name) {
  const flow = state[name];
  if (flow.timer !== null) clearInterval(flow.timer);
  flow.timer = null;
  flow.playing = false;
}
function selectStep(name, index) {
  pause(name);
  const flow = state[name];
  flow.index = Math.max(0, Math.min(index, flowLength(name) - 1));
  renderFlow(name);
}
function togglePlayback(name) {
  const flow = state[name];
  if (flow.playing) {
    pause(name);
    renderFlow(name);
    return;
  }
  if (flow.index === flowLength(name) - 1) flow.index = 0;
  flow.playing = true;
  renderFlow(name);
  flow.timer = setInterval(() => {
    if (flow.index < flowLength(name) - 1) flow.index++;
    if (flow.index === flowLength(name) - 1) pause(name);
    renderFlow(name);
  }, 3000);
}

supplyButtons.forEach(button => button.addEventListener("click", () => selectStep("supply", Number(button.dataset.supply))));
byId("supply-prev").addEventListener("click", () => selectStep("supply", state.supply.index - 1));
byId("supply-next").addEventListener("click", () => selectStep("supply", state.supply.index + 1));
byId("supply-play").addEventListener("click", () => togglePlayback("supply"));

roleButtons.forEach(button => button.addEventListener("click", () => {
  state.role = button.dataset.roleKey;
  renderRole();
}));
scenarioButtons.forEach(button => button.addEventListener("click", () => {
  pause("engineering");
  state.scenario = button.dataset.scenario;
  state.engineering.index = 0;
  renderEngineering();
}));
byId("eng-prev").addEventListener("click", () => selectStep("engineering", state.engineering.index - 1));
byId("eng-next").addEventListener("click", () => selectStep("engineering", state.engineering.index + 1));
byId("eng-play").addEventListener("click", () => togglePlayback("engineering"));
byId("technical-details").addEventListener("toggle", () => {
  if (!byId("technical-details").open) {
    pause("engineering");
    renderEngineering();
  }
});
languageButtons.forEach(button => button.addEventListener("click", () => {
  setLanguage(button.lang);
  try { localStorage.setItem(preferenceKey, language); } catch {}
}));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pause("supply");
    pause("engineering");
    renderSupply();
    renderEngineering();
  }
});

try { setLanguage(localStorage.getItem(preferenceKey)); }
catch { setLanguage("th"); }
