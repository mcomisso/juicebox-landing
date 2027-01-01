const demo = document.querySelector(".demo");
const trigger = document.querySelector(".try-demo");
const phone = document.querySelector(".try-phone");
const log = document.querySelector(".log");
const summary = document.querySelector(".demo-summary");
const date = document.querySelector("#demo-date");
const overdue = date.textContent;

function showDemo(open) {
  demo.hidden = !open;
  trigger.setAttribute("aria-expanded", String(open));
  trigger.textContent = open ? "Close demo" : "Try demo";
  phone.disabled = open;
  const target = open ? log : trigger;
  target.focus({ preventScroll: true });
  (open ? demo : trigger).scrollIntoView({ block: "nearest" });
}

trigger.addEventListener("click", () => showDemo(demo.hidden));
phone.addEventListener("click", () => showDemo(true));
demo.querySelector(".done").addEventListener("click", () => showDemo(false));
demo.addEventListener("keydown", event => {
  if (event.key === "Escape") showDemo(false);
});
log.addEventListener("click", () => {
  const charged = demo.toggleAttribute("data-charged");
  summary.textContent = charged ? "Charge logged. Reminder in 13 days." : "";
  date.textContent = charged ? "Due in 14 days" : overdue;
  log.textContent = charged ? "Reset demo" : "Log charge";
});
if (location.hash === "#explore") showDemo(true);
