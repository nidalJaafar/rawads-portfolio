// The Behance boards stay intact. These viewports use the 1400px-wide layout.
const boardHeight = {
  3: 2589,
  4: 2589,
  5: 2589,
  7: 2940,
  8: 2940,
  9: 2950,
  10: 2950,
  11: 1852,
  12: 2571,
};
function boardUrl(board) {
  return "assets/studio/" + String(board).padStart(2, "0") + ".webp";
}
function artwork([board, x, y, w, h, alt]) {
  const frame = document.createElement("span");
  frame.className = "artwork";
  frame.style.aspectRatio = w + "/" + h;
  frame.style.setProperty("--ratio", w / h);
  const img = new Image();
  img.alt = alt;
  img.src = boardUrl(board);
  Object.assign(img.style, {
    width: 140000 / w + "%",
    height: (boardHeight[board] * 100) / h + "%",
    left: (-100 * x) / w + "%",
    top: (-100 * y) / h + "%",
  });
  frame.append(img);
  return frame;
}
function identity(board, offset, labels) {
  const parts = [
    [68, 294, 490, 339],
    [595, 294, 299, 339],
    [69, 674, 618, 398],
    [718, 674, 617, 398],
    [69, 1105, 618, 438],
    [718, 1105, 617, 438],
    [69, 1576, 618, 445],
    [718, 1576, 617, 445],
  ];
  return parts.map(([x, y, w, h], i) => [
    board,
    x,
    y + offset,
    w,
    h,
    labels[i],
  ]);
}
function campaign(board, brand) {
  const feed = Array.from({ length: 8 }, (_, i) => [
    board,
    (board === 5 ? 77 : 83) + 317 * (i % 4),
    452 + 390 * Math.floor(i / 4),
    293,
    361,
    brand + " feed design " + (i + 1),
  ]);
  const stories = Array.from({ length: 4 }, (_, i) => [
    board,
    (board === 5 ? 82 : 88) + 317 * i,
    1330,
    279,
    507,
    brand + " story " + (i + 1),
  ]);
  return [
    ["Feed", feed],
    ["Stories", stories],
  ];
}
const posterSets = [
  [12, 42, 300, 1316, 708, "Meraki / Herbs and spices"],
  [12, 42, 1055, 1316, 708, "Eight Solutions / On the road"],
  [12, 42, 1805, 1316, 708, "Charm / Jewellery in the clouds"],
];
const logos = [
  "Eight Solutions",
  "Bait El Karam",
  "Charm",
  "Meraki",
  "Loading Fries",
  "Al Baydar",
  "Ash Hospitality",
  "Point",
  "Take the step",
  "Louloua",
].map((name, i) => [
  11,
  i % 2 ? 744 : 99,
  292 + 308 * Math.floor(i / 2),
  590,
  279,
  name + " logo",
]);
const caseStudies = [
  {
    key: "karam",
    palette: ["#b22b30", "#a4d6f3", "#1e3868"],
    name: "Bait El Karam",
    year: 2025,
    category: "Brand identity",
    type: ["identity"],
    story:
      "An arched doorway frames the Bait El Karam name. The arch appears again on the shop sign, cups and takeaway boxes. A series of red and blue illustrations pairs Lebanese sayings with landmarks like the columns of Baalbek.",
    cover: [
      8,
      71,
      1096,
      613,
      438,
      "Bait El Karam round illuminated street sign",
    ],
    groups: [
      [
        "Identity",
        identity(8, -5, [
          "Bilingual wordmark",
          "Symbol",
          "Burger layout on navy",
          "Grill layout on white",
          "Exterior sign",
          "App icon",
          "Takeaway packaging",
          "Poster on concrete",
        ]),
      ],
      [
        "Illustration",
        [
          [
            8,
            72,
            2102,
            1255,
            760,
            "Red and blue illustrations of Lebanese landmarks and lettering",
          ],
        ],
      ],
    ],
  },
  {
    key: "meraki",
    palette: ["#7c9b3e", "#597837", "#bd8e6e"],
    name: "Meraki",
    year: 2021,
    category: "Brand identity",
    type: ["identity"],
    story:
      "A single leaf grows from the letter m. The mark appears on menus, stationery and spice labels, while the posters let mint leaves, saffron threads and green onions interrupt the lettering.",
    cover: [
      7,
      76,
      2112,
      1250,
      755,
      "Meraki mint and saffron posters on concrete",
    ],
    groups: [
      [
        "Identity",
        identity(7, 0, [
          "Meraki wordmark",
          "Leaf symbol",
          "Letterhead",
          "Printed menu",
          "Stationery",
          "Spring onion poster",
          "Chili and cinnamon labels",
          "Business cards",
        ]),
      ],
      ["Posters", [posterSets[0]]],
    ],
  },
  {
    key: "point",
    palette: ["#fdfdef", "#949874", "#895f3d"],
    name: "Point",
    year: 2023,
    category: "Brand identity",
    type: ["identity"],
    story:
      "Point’s mark starts with two dots and a pair of stitches. The stitches repeat across parcel tape, wrapping paper and embroidered pieces, with olive and warm brown tying the materials together.",
    cover: [9, 76, 2114, 1250, 757, "Point mark over an embroidered landscape"],
    groups: [
      [
        "Identity",
        identity(9, 7, [
          "Point wordmark",
          "Stitch symbol",
          "Cross-stitch heart",
          "Embroidered initial",
          "Gift wrap",
          "Parcel tape and packaging",
          "Wall posters",
          "Repeating stitch pattern",
        ]),
      ],
    ],
  },
  {
    key: "misk",
    name: "Misk Fine Chicken",
    year: 2025,
    category: "Social media",
    type: ["social"],
    story:
      "Alternating red and green backgrounds give the feed a checkerboard rhythm. For Stories, the food photography takes over the frame, leaving room for just a few words.",
    cover: [
      3,
      100,
      1933,
      1210,
      595,
      "Misk feed artwork floating around a phone",
    ],
    groups: campaign(3, "Misk"),
  },
  {
    key: "eight",
    palette: ["#e7e6e9", "#1a3560", "#fbb315"],
    name: "Eight Solutions",
    year: 2022,
    category: "Identity & social media",
    type: ["identity", "social"],
    story:
      "Two diagonal cuts turn an eight into a lightning bolt. Navy and yellow carry that shape from the storefront to product graphics, where flowing oil cuts across the frame.",
    cover: [10, 75, 2114, 1250, 757, "Eight Solutions wordmark on an engine"],
    campaignCover: [
      4,
      100,
      1933,
      1210,
      595,
      "Eight Solutions social campaign on a phone",
    ],
    groups: [
      [
        "Identity",
        identity(10, 3, [
          "Wordmark",
          "Lightning symbol",
          "Oil graphic",
          "Automotive graphic",
          "Business cards",
          "Rubber stamp",
          "Mug",
          "Building sign",
        ]),
      ],
      ...campaign(4, "Eight Solutions"),
      ["Posters", [posterSets[1]]],
    ],
  },
  {
    key: "charm",
    name: "Charm",
    category: "Social media",
    type: ["social"],
    story:
      "The first set pairs gemstones with dark, reflective surfaces. In the second, gold and emerald pieces float on clouds against a deep pink sky.",
    cover: [
      5,
      86,
      1936,
      1215,
      596,
      "Charm jewellery campaign presented on a phone",
    ],
    groups: [...campaign(5, "Charm"), ["Posters", [posterSets[2]]]],
  },
  {
    key: "logos",
    name: "Logo collection",
    category: "10 marks",
    type: ["logos"],
    story:
      "Ten marks in one colour. The collection brings together Arabic and Latin lettering, monograms and symbols for businesses in food, hospitality, jewellery and craft.",
    cover: [
      11,
      88,
      288,
      1225,
      592,
      "Monochrome logos for Eight Solutions, Bait El Karam, Charm and Meraki",
    ],
    groups: [["Logos", logos]],
  },
  {
    key: "posters",
    name: "Poster series",
    category: "3 triptychs",
    type: ["posters"],
    story:
      "Three sets of posters, each built around a different subject. Fresh herbs break through bold type, engine oil meets the landscape, and jewellery appears against a sky of clouds.",
    cover: posterSets[0],
    groups: [["Posters", posterSets]],
  },
];
const studio = select("#studio"),
  caseDialog = select("#case"),
  detail = select("#detail");
const linkArrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
let filter = "all",
  visibleStudies = caseStudies,
  caseList,
  studyIndex;
function renderStudio() {
  const collections = ["logos", "posters"].includes(filter);
  visibleStudies = caseStudies.filter(
    (item) => filter === "all" || item.type.includes(filter),
  );
  studio.hidden = !visibleStudies.length;
  select("#series").hidden = filter !== "all" && filter !== "lebnene";
  studio.replaceChildren();
  studio.classList.toggle("collection", collections);
  studio.classList.toggle("all", filter === "all");
  visibleStudies.forEach((study, i) => {
    const entries = collections ? study.groups[0][1] : [study.cover];
    entries.forEach((entry) => {
      const button = document.createElement("button");
      button.className = "study";
      if (
        (study.type.includes("social") && filter !== "identity") ||
        collections ||
        study.key === "logos" ||
        study.key === "posters"
      )
        button.classList.add("wide");
      button.innerHTML =
        '<span class="study-cover"></span><span class="study-label"><strong></strong><span></span></span>' +
        linkArrow;
      button
        .querySelector(".study-cover")
        .append(
          artwork(
            filter === "social" && study.campaignCover
              ? study.campaignCover
              : entry,
          ),
        );
      button.querySelector("strong").textContent = collections
        ? entry[5]
        : study.name;
      button.querySelector(".study-label span").textContent = collections
        ? ""
        : study.category;
      button.onclick = () =>
        collections ? enlarge(entry) : showCase(visibleStudies, i);
      studio.append(button);
    });
  });
}
select("#filters").addEventListener("click", (event) => {
  const choice = event.target.closest("[data-filter]");
  if (!choice) return;
  filter = choice.dataset.filter;
  select("#filters")
    .querySelectorAll("button")
    .forEach((b) => b.setAttribute("aria-pressed", b === choice));
  renderStudio();
});
layouts.forEach((button) =>
  button.addEventListener("click", () => {
    studio.classList.toggle("grid", button.dataset.layout === "grid");
    studio.classList.toggle("list", button.dataset.layout === "list");
  }),
);
function enlarge(entry) {
  const panel = detail.querySelector("div");
  panel.style.width =
    "min(94vw, " +
    (entry[3] / entry[4]) * 81 +
    "dvh, " +
    entry[3] * 1.7 +
    "px)";
  panel.replaceChildren(artwork(entry));
  detail.showModal();
}
detail.addEventListener("click", () => detail.close());
function showCase(list, index) {
  caseList = list;
  studyIndex = (index + list.length) % list.length;
  const study = list[studyIndex];
  select("#case-name").textContent = study.name;
  select("#discipline").textContent = [study.category, study.year]
    .filter(Boolean)
    .join("  /  ");
  select("#case-story").textContent = study.story;
  select("#case-index").textContent = studyIndex + 1 + " / " + list.length;
  const sections = select("#sections"),
    plates = select("#plates");
  sections.replaceChildren();
  plates.replaceChildren();
  function plate(entry, parent) {
    const button = document.createElement("button");
    button.setAttribute("aria-label", "Enlarge " + entry[5]);
    button.append(artwork(entry));
    button.onclick = () => enlarge(entry);
    parent.append(button);
  }
  const socialFirst =
    list === visibleStudies && filter === "social" && study.campaignCover;
  if (!["logos", "posters"].includes(study.key))
    plate(socialFirst ? study.campaignCover : study.cover, plates);
  const groups = socialFirst
    ? [...study.groups.slice(1), study.groups[0]]
    : study.groups;
  for (const [name, entries] of groups) {
    const group = document.createElement("section");
    group.className = "plate-group " + name.toLowerCase();
    group.innerHTML = "<h3>" + name + "</h3>";
    if (
      study.campaignCover &&
      ((socialFirst && name === "Identity") ||
        (!socialFirst && name === "Feed"))
    ) {
      plate(socialFirst ? study.cover : study.campaignCover, group);
      group.lastChild.classList.add("group-banner");
    }
    entries.forEach((entry, k) => {
      if (name === "Identity" && k === 2) {
        const palette = document.createElement("div");
        palette.className = "palette";
        palette.setAttribute("role", "img");
        palette.setAttribute(
          "aria-label",
          "Colours sampled from the identity board: " +
            study.palette.join(", "),
        );
        for (const color of study.palette) {
          const sample = document.createElement("span");
          sample.style.backgroundColor = color;
          palette.append(sample);
        }
        group.append(palette);
      }
      plate(entry, group);
    });
    plates.append(group);
    if (study.groups.length > 1) {
      const jump = document.createElement("button");
      jump.innerHTML = name + linkArrow;
      jump.onclick = () =>
        caseDialog.scrollTo({
          top: group.offsetTop - 78,
          behavior: motion.matches ? "instant" : "smooth",
        });
      sections.append(jump);
    }
  }
  select("#next-case").innerHTML =
    "Next project <strong>" +
    list[(studyIndex + 1) % list.length].name +
    "</strong>" +
    linkArrow;
  if (!caseDialog.open) caseDialog.showModal();
  caseDialog.scrollTop = 0;
}
function moveCase(delta) {
  showCase(caseList, studyIndex + delta);
}
select("#close-case").onclick = () => caseDialog.close();
select(".case-nav button:first-child").onclick = () => moveCase(-1);
select(".case-nav button:last-child").onclick = select("#next-case").onclick =
  () => moveCase(1);
caseDialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveCase(-1);
  if (event.key === "ArrowRight") moveCase(1);
});
renderStudio();
