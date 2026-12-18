"use strict";

const preferenceKey = "worrapong-portfolio-language";
const locale = (th, en) => ({th, en});
let language = "th";

const supplySteps = [
  {title: locale("ติดตามการผลิต", "Monitor production"), detail: locale("เกษตรกรบันทึกกิจกรรมการปลูกและติดตามสภาพแวดล้อม เพื่อเตรียมข้อมูลสำหรับล็อตสินค้าในอนาคต", "The farmer records crop activities and growing conditions to prepare traceable product information for a future batch.")},
  {title: locale("เก็บเกี่ยวและระบุล็อต", "Harvest and identify the batch"), detail: locale("บันทึกวันเก็บเกี่ยว จำนวน และหลักฐานการคัดคุณภาพก่อนบรรจุสินค้า โดยค่าที่สังเกตและประเมินต้องแยกกัน", "Harvest date, quantity and quality-check evidence are recorded before packing. Observations and assessments remain distinct.")},
  {title: locale("จัดสินค้าและคำสั่งซื้อ", "Manage inventory and orders"), detail: locale("ร้านค้ารับข้อมูลล็อต วางแผนสต็อกและจัดสินค้าตามคำสั่งซื้อที่ยืนยันแล้ว โดยลูกค้าสามารถค้นพบสินค้าก่อนซื้อได้", "The store receives batch information, manages inventory, and prepares confirmed orders. Customers can discover products before purchase.")},
  {title: locale("วางแผนและจัดส่ง", "Coordinate delivery"), detail: locale("เจ้าหน้าที่จัดรอบขนส่ง คนขับรับงานและบันทึกการรับสินค้า การส่งมอบ หรือข้อยกเว้นตามจุดรับผิดชอบ", "The logistics agent plans shipments. The driver records collection, delivery and exceptions at each handoff.")},
  {title: locale("รับสินค้าและตรวจสอบที่มา", "Receive and trace the product"), detail: locale("ลูกค้าตรวจข้อมูลแหล่งผลิตและเส้นทางของสินค้าที่ได้รับ จากนั้นให้ความคิดเห็นหรือวางแผนสั่งซื้อซ้ำ", "The customer reviews the product's available origin and journey information, then gives feedback or plans a repeat purchase.")},
];

const roles = {
  customer: {
    device: locale("มือถือ", "Mobile web"),
    title: locale("ค้นพบ ติดตาม และซื้อสินค้า", "Discover, follow and purchase"),
    summary: locale("ให้ลูกค้าติดตามแหล่งผลิตและประวัติสินค้า ก่อนตัดสินใจสั่งซื้อผ่านช่องทางที่เหมาะสม", "Help customers follow farms and product history before choosing a purchase channel."),
    steps: [
      [locale("ค้นพบสินค้า", "Discover products"), locale("ดูข้อมูลฟาร์ม สินค้า และกิจกรรมการผลิต", "Browse farms, products and production activity.")],
      [locale("เก็บความสนใจ", "Save your interests"), locale("บันทึกสินค้าไว้ใน Pin & Bucket ติดตามการเติบโตและการเก็บเกี่ยว", "Save products in Pin & Bucket, follow growth and receive harvest updates.")],
      [locale("ซื้อและติดตาม", "Purchase and track"), locale("เลือกช่องทางซื้อ ยืนยันคำสั่งซื้อ ติดตามสถานะและประเมินหลังรับสินค้า", "Choose a purchase channel, confirm the order, track its progress and review after receipt.")],
    ],
    note: locale("การ Pin แสดงความสนใจเท่านั้น ไม่ใช่คำสั่งซื้อที่ยืนยันแล้ว", "A pin is a signal of interest, not a confirmed order."),
  },
  farmer: {
    device: locale("คอมพิวเตอร์ / มือถือ", "PC / mobile web"),
    title: locale("จัดการการผลิตและเตรียมสินค้า", "Manage production and prepare products"),
    summary: locale("เชื่อมข้อมูลสภาพแวดล้อม แผนการผลิต และการบันทึกกิจกรรม เพื่อส่งต่อข้อมูลที่ตรวจสอบได้", "Connect environmental observations, production plans and activity records to prepare verifiable information."),
    steps: [
      [locale("ดูแผนการผลิต", "Review the production plan"), locale("ติดตามงานที่ต้องทำและสภาพพืชหรือสัตว์ในแต่ละรอบ", "Review production tasks and growing or animal conditions for each cycle.")],
      [locale("บันทึกการสังเกต", "Record observations"), locale("บันทึกกิจกรรมและข้อมูลที่วัดได้ แยกจากผลประเมินของระบบ", "Record activities and measurements separately from system assessments.")],
      [locale("เตรียมล็อตสินค้า", "Prepare a product batch"), locale("ระบุจำนวนและผลคัดคุณภาพ ก่อนส่งข้อมูลสินค้าให้ร้านค้า", "Record batch quantities and quality checks before handing product information to the store.")],
    ],
    note: locale("ระบบเซนเซอร์และอุปกรณ์จริงยังต้องผ่านการทดสอบภาคสนาม", "Physical sensors and actuators still require field validation."),
  },
  store: {
    device: locale("คอมพิวเตอร์ (แนวทาง)", "PC web (proposed)"),
    title: locale("จัดการสต็อกและเตรียมคำสั่งซื้อ", "Manage stock and prepare orders"),
    summary: locale("ช่วยร้านค้าเชื่อมข้อมูลล็อตจากผู้ผลิตเข้ากับสต็อกและการจัดสินค้า", "Connect producer batch information to inventory and fulfillment workflows."),
    steps: [
      [locale("รับข้อมูลสินค้า", "Receive product information"), locale("ตรวจข้อมูลล็อต จำนวน และหลักฐานคุณภาพที่มี", "Review batch identifiers, quantities and available quality evidence.")],
      [locale("จัดการสต็อก", "Manage inventory"), locale("แยกสินค้าที่มีอยู่และสินค้าที่จัดสรรให้คำสั่งซื้อแล้ว", "Distinguish available stock from quantities assigned to confirmed orders.")],
      [locale("เตรียมจัดส่ง", "Prepare fulfillment"), locale("จัดสินค้าและส่งรายละเอียดที่จำเป็นไปยังเจ้าหน้าที่ขนส่ง", "Prepare products and pass necessary shipment details to the logistics agent.")],
    ],
    note: locale("ข้อมูลสต็อกในต้นแบบเป็นข้อมูลจำลอง ไม่ใช่สินค้าคงคลังจริง", "Prototype inventory records are simulated, not live stock."),
  },
  agent: {
    device: locale("คอมพิวเตอร์", "PC web"),
    title: locale("บริหารงานขนส่ง", "Coordinate logistics"),
    summary: locale("วางแผนการรับและจัดส่งสินค้าให้เหมาะสมกับผู้รับผิดชอบและข้อกำหนดของสินค้า", "Plan pickup and delivery around assigned staff and product handling requirements."),
    steps: [
      [locale("ตรวจรายการขนส่ง", "Review shipment requests"), locale("ดูต้นทาง ปลายทาง ล็อตสินค้า และข้อกำหนดที่เกี่ยวข้อง", "Review origin, destination, batch reference and handling requirements.")],
      [locale("มอบหมายงาน", "Assign delivery work"), locale("วางแผนรอบและส่งงานให้คนขับที่รับผิดชอบ", "Plan a shipment and assign it to the responsible driver.")],
      [locale("ติดตามสถานะและข้อยกเว้น", "Monitor status and exceptions"), locale("ติดตามการรับสินค้า การจัดส่ง และรายการที่ต้องแก้ไข", "Track collection, delivery and exceptions requiring resolution.")],
    ],
    note: locale("ข้อมูลขนส่งและห่วงโซ่ความเย็นในต้นแบบเป็นข้อมูลจำลอง", "Transport and cold-chain records in the prototype are simulated."),
  },
  driver: {
    device: locale("แท็บเล็ต", "Tablet web"),
    title: locale("รับงานและยืนยันการส่งมอบ", "Collect and deliver products"),
    summary: locale("ให้คนขับใช้งานหน้าจอที่เหมาะกับแท็บเล็ตระหว่างปฏิบัติงานขนส่ง", "Give the driver a tablet-oriented workflow for shipment handoffs."),
    steps: [
      [locale("เปิดงานที่ได้รับมอบหมาย", "Open an assigned task"), locale("ตรวจจุดรับสินค้า ปลายทาง และรายการขนส่ง", "Review pickup, destination and shipment details.")],
      [locale("บันทึกการรับสินค้า", "Record collection"), locale("ยืนยันล็อตที่รับและบันทึกปัญหาที่พบ", "Record which batch was collected and any observed exceptions.")],
      [locale("ส่งมอบสินค้า", "Record delivery"), locale("บันทึกสถานะส่งมอบพร้อมหลักฐานที่กำหนด หรือระบุเหตุที่ยังไม่สำเร็จ", "Record the delivery state and required evidence, or note why delivery remains incomplete.")],
    ],
    note: locale("ต้นแบบยังไม่ได้เชื่อมต่อระบบติดตามรถหรืออุปกรณ์จริง", "The prototype does not connect to live vehicle tracking or physical devices."),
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
