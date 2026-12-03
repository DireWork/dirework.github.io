const labels = {
  ru: {
    brand:"К. Сермяжко", navigation:"Навигация", language:"Язык", skip:"Перейти к маршруту",
    navPath:"Маршрут", navWork:"Достижения", navSkills:"Навыки", navContact:"Контакты",
    specialization:"Senior QA · Автоматизация на Python", route:"Карьерный путь",
    quality:"Отвечаю за качество продукта.", work:"Инженерные достижения", skills:"Навыки и технологии", top:"Наверх ↑"
  },
  en: {
    brand:"K. Sermyazhko", navigation:"Navigation", language:"Language", skip:"Skip to the journey",
    navPath:"Journey", navWork:"Achievements", navSkills:"Skills", navContact:"Contact",
    specialization:"Senior QA · Python test automation", route:"My career path",
    quality:"I take responsibility for product quality.", work:"Engineering achievements", skills:"Skills and technologies", top:"Back to top ↑"
  }
};
const $ = selector => document.querySelector(selector);
const journey = $("#journey");
const pin = $(".pin");
const annotations = $("#annotations");
const staticScene = matchMedia("(prefers-reduced-motion: reduce), (max-height: 520px)");
const buildingIds = ["campus","epam","intex","fintech"];
const query = new URLSearchParams(location.search);
let preferred;
try { preferred = localStorage.getItem("portfolio-language") } catch { /* Optional on file URLs. */ }
let lang = (query.get("lang") || preferred) === "en" ? "en" : "ru";
let lastProgress = -1;

function element(tag, value, className) {
  const item = document.createElement(tag);
  if (value) item.textContent = value;
  if (className) item.className = className;
  return item;
}

function renderJourney(force = false) {
  if (staticScene.matches) {
    if (lastProgress !== -1 || force) {
      for (const caption of annotations.children) caption.removeAttribute("style");
      window.drawCareerWorld(0);
    }
    lastProgress = -1;
    return;
  }
  const span = journey.offsetHeight - pin.offsetHeight;
  const fraction = Math.max(0, Math.min(1, -journey.getBoundingClientRect().top / span));
  // Slow the walk around each doorway, with space to read the final stop before the pin releases.
  const path = Math.min(3, fraction * 3 / .94);
  const progress = path - .42 * Math.sin(2 * Math.PI * path) / (2 * Math.PI);
  if (!force && progress === lastProgress) return;
  lastProgress = progress;
  window.drawCareerWorld(progress);
  const anchors = window.getCareerLabelAnchors?.() || [];
  for (const [index, point] of anchors.entries()) {
    const caption = annotations.children[index];
    if (!caption) continue;
    const distance = Math.abs(progress - index);
    const opacity = Math.max(0, Math.min(1, (.46 - distance) / .31));
    caption.style.opacity = String(opacity * opacity * (3 - 2 * opacity));
    caption.style.transform = "translate(" + point.x + "px," + point.y + "px) translate(-50%,-100%) rotate(" + point.angle + "deg)";
  }
}

function render() {
  const copy = portfolioContent[lang], text = labels[lang];
  document.documentElement.lang = lang;
  document.title = copy.name + " — " + copy.role;
  $("meta[name=description]").content = copy.name + ". " + copy.intro;
  document.querySelectorAll("[data-t]").forEach(item => item.textContent = text[item.dataset.t]);
  document.querySelectorAll("[data-label]").forEach(item => item.setAttribute("aria-label", text[item.dataset.label]));
  document.querySelectorAll("[data-lang]").forEach(item => item.setAttribute("aria-pressed", String(item.dataset.lang === lang)));

  const [first, last] = copy.name.split(" ");
  $("#name").replaceChildren(document.createTextNode(first + " "), element("span", last));
  $("#specialization").textContent = text.specialization;
  $("#intro").textContent = copy.intro;
  $(".hero-portrait").alt = copy.name;
  annotations.replaceChildren(...copy.stages.map((stage, index) => {
    const note = element("article", null, "annotation");
    const sketch = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    sketch.setAttribute("class", "station-sketch");
    sketch.setAttribute("aria-hidden", "true");
    sketch.setAttribute("viewBox", "-126 -193 252 206");
    sketch.setAttribute("stroke", "#25271f");
    sketch.setAttribute("stroke-linejoin", "round");
    sketch.setAttribute("fill", "none");
    const drawing = document.createElementNS(sketch.namespaceURI, "use");
    drawing.setAttribute("href", "#cw-view-" + buildingIds[index]);
    sketch.append(drawing);
    note.append(sketch, element("p", stage.period, "period"), element("h3", stage.name),
      element("p", stage.role, "role"), element("p", stage.body, "detail"));
    if (stage.mix) note.append(element("p", stage.mix, "stage-mix"));
    note.append(element("p", stage.tools, "stage-tools"));
    return note;
  }));
  $("#achievements").replaceChildren(...copy.achievements.map(item => {
    const article = element("article", null, "result");
    article.append(element("h3", item.title), element("p", item.body));
    return article;
  }));
  $("#skill-list").replaceChildren(...copy.skills.map(item => {
    const article = element("article", null, "skill");
    article.append(element("h3", item.title), element("p", item.body), element("div", item.tools, "tools"));
    return article;
  }));
  const telegram = element("a", "Telegram");
  telegram.href = "https://t.me/" + copy.contact.telegram.slice(1);
  const mail = element("a", copy.contact.email);
  mail.href = "mailto:" + copy.contact.email;
  $("#links").replaceChildren(telegram, mail);
  $("#signature").textContent = copy.name + " · " + copy.role;
  window.resizeCareerWorld?.();
  renderJourney(true);
}

document.querySelectorAll("[data-lang]").forEach(button => button.onclick = () => {
  lang = button.dataset.lang;
  try { localStorage.setItem("portfolio-language", lang) } catch { /* Storage is optional. */ }
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  try { history.replaceState(null, "", url) } catch { /* File URL restrictions vary. */ }
  render();
});
let frame = 0;
addEventListener("scroll", () => {
  if (!frame) frame = requestAnimationFrame(() => { frame = 0; renderJourney() });
}, {passive:true});
addEventListener("careerworldresize", () => renderJourney(true));
staticScene.addEventListener("change", () => renderJourney(true));
render();
