const journey = select(".trip");
const stage = select(".stage");
const track = select(".track");
const route = select(".route");
const car = select(".taxi");
const street = select(".stripes");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const stops = [
  ["Beirut", "بيروت"],
  ["Corner Shop", "الدكّان", "coast"],
  ["The Arches", "القناطر", "coast"],
  ["Village Road", "طريق الضيعة", "hills"],
  ["Watermill", "الطاحونة", "hills"],
  ["Paper Kite", "الطيّارة", "home"],
  ["Back Home", "البيت", "home"],
];
const last = stops.length - 1;
const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
const scenes = [select(".start")];
const markers = [];
const arrowIcon = '<svg aria-hidden="true"><use href="#arrow"/></svg>';

function buildStop(n) {
  const [name, , background] = stops[n];
  const panel = document.createElement("section");
  panel.className = "scene stop " + background + (n % 2 ? " upper" : " lower");
  panel.setAttribute("aria-label", name);
  panel.innerHTML = `
    <div class="landscape"></div>
    <div class="print">
      <button class="print-face"><span class="poster"></span>
        <span class="caption"><strong></strong>${arrowIcon}</span>
      </button>
      <div class="flip">
        <button aria-label="Previous print">${arrowIcon}</button>
        <span aria-live="polite"></span>
        <button aria-label="Next print">${arrowIcon}</button>
      </div>
    </div>`;
  const frame = panel.querySelector(".poster");
  const face = panel.querySelector(".print-face");
  const printsPerStop = 3;
  const first = (n - 1) * printsPerStop;
  let page = 0;
  function flip(direction) {
    page = (page + direction + printsPerStop) % printsPerStop;
    const project = projects[first + page];
    const image = project.video ? document.createElement("video") : new Image();
    if (project.video) {
      image.muted = image.playsInline = image.loop = true;
      image.preload = "none";
      image.poster = cover(project);
      image.src = "assets/work/p" + project.id + ".mp4";
      image.setAttribute("aria-label", project.alt);
    } else {
      image.src = cover(project);
      image.alt = project.alt;
    }
    frame.replaceChildren(image);
    if (project.video)
      frame.insertAdjacentHTML(
        "beforeend",
        '<span class="play"><svg><use href="#play"/></svg></span>',
      );
    panel.querySelector("strong").textContent = project.title;
    panel.querySelector(".flip span").textContent =
      "0" + (page + 1) + " / 0" + printsPerStop;
    face.setAttribute(
      "aria-label",
      (project.video ? "Play " : "View ") + project.title,
    );
    if (direction) refreshPreviews();
    if (direction && !motion.matches)
      face.animate(
        [
          { transform: "rotate(-5deg) translateX(-6%)", opacity: 0.45 },
          { transform: "rotate(0)", opacity: 1 },
        ],
        { duration: 320, easing: "ease-out" },
      );
  }
  flip(0);
  face.onclick = () => openViewer(first + page);
  panel.querySelector(".flip button:first-child").onclick = () => flip(-1);
  panel.querySelector(".flip button:last-child").onclick = () => flip(1);
  if (n === 5)
    panel.querySelector(".landscape").innerHTML = `
    <svg class="kite" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
      <path class="thread-mobile" d="M630 385Q690 235 540 115" stroke="#291B11" fill="none" stroke-width="2"/>
      <path class="thread" d="M750 385Q716 236 540 115" stroke="#291B11" fill="none" stroke-width="1"/>
      <g><path fill="#ed2c0f" stroke="#86180e" d="M487 66l79 19-9 68-43-32Z"/><path fill="#a70e09" stroke="none" d="M487 66l79 19-28 25-24 11Z"/>
      <path d="M557 153q14 27 9 47t38 33" stroke="#da2514" fill="none" stroke-width="3"/></g>
    </svg>`;
  if (n === last)
    panel.insertAdjacentHTML("beforeend", '<div class="snow"></div>');
  track.append(panel);
  scenes.push(panel);
}

stops.forEach(([name, arabic], n) => {
  if (n) buildStop(n);
  const marker = document.createElement("button");
  marker.setAttribute("aria-label", "Go to " + name);
  marker.innerHTML = "<span>" + name + "</span>";
  marker.onclick = () => travel(n);
  route.append(marker);
  markers.push(marker);
});

let active = -1,
  stepHeight,
  framePending = false;
const prints = scenes.map((scene) => scene.querySelector(".print"));
let inView = true;
function refreshPreviews() {
  scenes.forEach((scene, i) => {
    const preview = scene.querySelector("video");
    if (!preview) return;
    if (
      i === active &&
      inView &&
      !document.querySelector("dialog[open]") &&
      !motion.matches &&
      !document.hidden
    )
      preview.play().catch(() => {
        /* The cover stays visible when autoplay is blocked. */
      });
    else preview.pause();
  });
}
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  refreshPreviews();
}).observe(stage);
const watchPreview = new MutationObserver(refreshPreviews);
for (const viewer of document.querySelectorAll("dialog"))
  watchPreview.observe(viewer, {
    attributes: true,
    attributeFilter: ["open"],
  });
document.addEventListener("visibilitychange", refreshPreviews);
motion.addEventListener("change", refreshPreviews);
function travel(n) {
  if (n > last) return select("#about").scrollIntoView();
  window.scrollTo({
    top: journey.offsetTop + Math.max(n, 0) * stepHeight,
    behavior: motion.matches ? "instant" : "smooth",
  });
}
function render() {
  framePending = false;
  const scroll = clamp(
    (window.scrollY - journey.offsetTop) / stepHeight,
    0,
    last,
  );
  const n = Math.round(scroll);
  // A pause around each print keeps it readable between short scrolls.
  let f = clamp(((scroll % 1) - 0.09) / 0.82, 0, 1);
  f = f * f * (3 - 2 * f);
  const t = motion.matches ? n : Math.floor(scroll) + f;
  track.style.transform = "translate3d(" + -100 * t + "%,0,0)";
  for (let i = Math.floor(t); i <= Math.ceil(t); i++) {
    prints[i]?.style.setProperty("--offset", (i - t) * 22 + "vw");
  }
  const distance = motion.matches ? 0 : scroll * stage.clientWidth;
  street.style.transform =
    "translate3d(" + ((-distance * 1.35) % 120) + "px,0,0)";
  car.style.setProperty("--turn", distance * 0.65 + "deg");
  car.style.setProperty("--away", Math.min(t, 1));
  car.style.setProperty("--move", Math.sin(scroll * Math.PI * 2) * 4 + "vw");
  car.style.setProperty("--bounce", Math.sin(distance / 31) * 1.3 + "px");
  car.style.setProperty("--dusk", clamp(t - 4, 0, 2) / 2);
  route.style.setProperty("--progress", (scroll / last) * 100 + "%");
  if (n === active) return;
  active = n;
  refreshPreviews();
  scenes.forEach((s, i) => {
    s.inert = i !== n;
    markers[i].setAttribute("aria-current", i === n ? "step" : "false");
    markers[i].classList.toggle("passed", i < n);
  });
  select("#place").innerHTML =
    stops[n][0] + ' <span lang="ar" dir="rtl">' + stops[n][1] + "</span>";
  select("#drive span").textContent =
    n === last ? "Meet Rawad" : "Scroll to drive";
  select("#backward").disabled = !n;
  select("#forward").setAttribute(
    "aria-label",
    n === last ? "Meet Rawad" : "Next stop",
  );
}
function measure() {
  stepHeight = (journey.offsetHeight - stage.offsetHeight) / last;
  render();
}
select("#drive").onclick = select("#forward").onclick = () =>
  travel(active + 1);
select("#backward").onclick = () => travel(active - 1);
window.addEventListener(
  "scroll",
  () => {
    if (!framePending) requestAnimationFrame(render);
    framePending = true;
  },
  { passive: true },
);
window.addEventListener("resize", measure);
motion.addEventListener("change", render);
window.addEventListener("keydown", (event) => {
  if (
    document.querySelector("dialog[open]") ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    window.scrollY > last * stepHeight + 1
  )
    return;
  if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    travel(active + (event.key === "ArrowLeft" ? -1 : 1));
  }
});
measure();
// Settle partial scrolls on a print without intercepting wheel or touch input.
let settle,
  previousY = window.scrollY,
  dragging = false;
window.addEventListener("touchstart", () => (dragging = true), {
  passive: true,
});
window.addEventListener("touchend", () => {
  dragging = false;
  alignScene();
});
window.addEventListener("touchcancel", () => (dragging = false));
function alignScene() {
  clearTimeout(settle);
  const direction = Math.sign(window.scrollY - previousY);
  previousY = window.scrollY;
  if (motion.matches || dragging || window.scrollY >= last * stepHeight) return;
  settle = setTimeout(() => {
    const pos = (window.scrollY - journey.offsetTop) / stepHeight;
    const fraction = pos % 1;
    if (
      fraction <= 0.09 ||
      fraction >= 0.91 ||
      document.querySelector("dialog[open]") ||
      dragging
    )
      return;
    travel(
      direction === 1
        ? Math.ceil(pos)
        : direction === -1
          ? Math.floor(pos)
          : Math.round(pos),
    );
  }, 220);
}
window.addEventListener("scroll", alignScene, { passive: true });
