const projects = [
  {
    id: 2,
    title: "The Corner Shop",
    arabic: "بالفي أو بالحي؟",
    alt: "A man resting outside a neighborhood shop",
    post: "DgdI3WdxQCx",
    video: true,
  },
  {
    id: 17,
    title: "Sour Lemon",
    arabic: "ليمونة حامضة",
    alt: "A slice of lemon surrounded by red circles",
    post: "DdPFst5oSA7",
    video: false,
  },
  {
    id: 10,
    title: "The Phone Call",
    arabic: "تلفن عيّاش",
    alt: "Three vintage telephone receivers suspended on cords",
    post: "Dee-eXmoW7X",
    video: false,
  },
  {
    id: 1,
    title: "The Arches",
    arabic: "حد القناطر",
    alt: "A white sailboat seen through tall stone arches",
    post: "DgiSlNDxY52",
  },
  {
    id: 6,
    title: "The Window",
    arabic: "شبّاك حبيبي",
    alt: "A flowerpot on the sill of a green vine-covered window",
    post: "Dew5QqJIgfW",
    video: true,
  },
  {
    id: 12,
    title: "At the Cinema",
    arabic: "على باب السيما",
    alt: "A torn red cinema ticket over Arabic type",
    post: "Dd60jHTo2fq",
    video: true,
  },
  {
    id: 3,
    title: "To the Village",
    arabic: "يا رايح عضيعتنا",
    alt: "A car carrying bundles on a village road",
    post: "Df5GFpCoYu3",
    video: true,
  },
  {
    id: 14,
    title: "The Bus",
    arabic: "البوسطة",
    alt: "A red Lebanese bus on a winding road",
    post: "DdoxaVFhG-O",
    video: false,
  },
  {
    id: 8,
    title: "Conditions",
    arabic: "مش ضروري",
    alt: "Red Arabic lettering in a dense typographic composition",
    post: "DfC6r5KIyfb",
    video: false,
  },
  {
    id: 0,
    title: "The Watermill",
    arabic: "يا سهر الليالي",
    alt: "A wooden watermill reflected in the water",
    post: "Dgx0Lx_IVy_",
    video: true,
  },
  {
    id: 13,
    title: "Hours",
    arabic: "ساعات ساعات",
    alt: "A black clock with a golden pendulum",
    post: "Dd4I8Ono7B_",
    video: false,
  },
  {
    id: 16,
    title: "Silent Roses",
    arabic: "الورد بيبقى سكوت",
    alt: "Red petals falling from a gray rose",
    post: "DdUSbHsovyk",
    video: false,
  },
  {
    id: 5,
    title: "Paper Kite",
    arabic: "طيري يا طيارة",
    alt: "A child flying a red kite",
    post: "DfU9nV0IJ4d",
  },
  {
    id: 11,
    title: "Before Time",
    arabic: "حبّوا بعضن...تركوا بعضن",
    alt: "Clock hands encircled by red Roman numerals",
    post: "DeM16htoBxw",
    video: false,
  },
  {
    id: 15,
    title: "I’ll Be Fine",
    arabic: "هبقى كويس",
    alt: "A ribbon of red catching fire against black",
    post: "Ddb7FwLIfC3",
    video: false,
  },
  {
    id: 4,
    title: "Grandmother",
    arabic: "يا ستي الختيارة",
    alt: "Snow falling on a house with glowing windows",
    post: "DfnEaK4sAki",
  },
  {
    id: 9,
    title: "Moon Neighbors",
    arabic: "نحنا والقمر جيران",
    alt: "A full moon framed by a curtained red window",
    post: "De1769KIjDK",
    video: true,
  },
  {
    id: 7,
    title: "The Match",
    arabic: "ولّعت الكبريتي",
    alt: "A single match burning bright red",
    post: "DdWxdRaBul-",
    video: false,
  },
];

const select = (selector) => document.querySelector(selector);
const gallery = select("#gallery");
const layouts = document.querySelectorAll("[data-layout]");
const cover = (project) => "assets/work/p" + project.id + ".jpg";

projects.forEach((project, index) => {
  const button = document.createElement("button");
  button.className = "project";
  button.innerHTML = `
    <span class="preview"><img src="${cover(project)}" alt="${project.alt}"></span>
    <span class="project-title">${project.title}</span>
    <span class="arabic" lang="ar" dir="rtl">${project.arabic}</span>`;
  button.addEventListener("click", () => openViewer(index));
  gallery.append(button);
});

layouts.forEach((button) =>
  button.addEventListener("click", () => {
    gallery.className = button.dataset.layout;
    layouts.forEach((option) =>
      option.setAttribute("aria-pressed", option === button),
    );
  }),
);

const dialog = select("#viewer");
const media = select("#media");
const link = select("#original");
let current;
function openViewer(index) {
  current = index;
  const project = projects[index];
  const reel = !project;
  media.replaceChildren();
  select("#viewer-title").textContent = reel
    ? "RawAds® — Showreel"
    : project.title;
  select(".viewer-footer").hidden = reel;
  if (!reel) {
    link.href = "https://www.instagram.com/reel/" + project.post + "/";
    select("#position").textContent = index + 1 + " / " + projects.length;
  }
  if (reel || project.video) {
    const video = document.createElement("video");
    const portrait = window.matchMedia("(max-aspect-ratio: 4/5)").matches;
    const showreel = portrait ? "assets/reel-mobile.mp4" : "assets/reel.mp4";
    video.src = reel ? showreel : "assets/work/p" + project.id + ".mp4";
    if (!reel) video.poster = cover(project);
    video.setAttribute(
      "aria-label",
      reel ? "Three animated Lebanese posters, without sound" : project.alt,
    );
    video.muted = video.playsInline = video.controls = true;
    media.append(video);
    video.play().catch(() => {
      /* Native controls allow manual playback. */
    });
  } else {
    const image = new Image();
    image.src = cover(project);
    image.alt = project.alt;
    media.append(image);
  }
  if (!dialog.open) dialog.showModal();
}
function step(amount) {
  if (current !== undefined)
    openViewer((current + amount + projects.length) % projects.length);
}
select("#showreel").addEventListener("click", () => openViewer());
select("#prev").addEventListener("click", () => step(-1));
select("#next").addEventListener("click", () => step(1));
select("#dismiss").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => media.replaceChildren());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog || event.target === media) dialog.close();
});
dialog.addEventListener("keydown", (event) => {
  if (event.target.tagName === "VIDEO") return;
  if (event.key === "ArrowLeft") step(-1);
  if (event.key === "ArrowRight") step(1);
});

const menu = select(".menu");
const nav = select("#navigation");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
