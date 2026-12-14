(async function loadPortfolio() {
  const loader = document.getElementById("loader");
  const progress = loader.querySelector('[role="progressbar"]');
  const percent = loader.querySelector("#loader-percent");
  const status = loader.querySelector('[role="status"]');
  const retry = loader.querySelector("button");

  try {
    // Reuse eager page images. Add CSS backgrounds and boards only shown
    // inside a project or filter. Count each URL once, even across mockups.
    const images = new Map(
      Array.from(document.images, (img) => [img.src, img]),
    );
    const extra = [
      "assets/grain.svg",
      "assets/trip/city.webp",
      "assets/trip/coast.webp",
      "assets/trip/hills.webp",
      "assets/trip/home.webp",
      "assets/studio/profile.webp",
      ...projects.map(cover),
      ...Object.keys(boardHeight).map(boardUrl),
    ];
    for (const src of extra) {
      const url = new URL(src, document.baseURI).href;
      if (images.has(url)) continue;
      const image = new Image();
      image.src = url;
      images.set(url, image);
    }

    let loaded = 0;
    async function waitForImage(image) {
      if (!image.complete) {
        await new Promise((resolve, reject) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", reject, { once: true });
        });
      }
      if (!image.naturalWidth) throw new Error(image.src);
      const value = Math.floor((++loaded * 100) / images.size);
      loader.style.setProperty("--loaded", value + "%");
      progress.setAttribute("aria-valuenow", value);
      Array.from(progress.children).forEach((stop, i) => {
        stop.classList.toggle(
          "passed",
          value >= (100 * i) / (progress.childElementCount - 1),
        );
      });
      percent.textContent = value + "%";
    }
    await Promise.all(Array.from(images.values(), waitForImage));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await loader.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 300,
        delay: 150,
        easing: "ease-out",
        fill: "forwards",
      }).finished;
    }
    loader.close();
    loader.remove();
  } catch {
    status.textContent = "Artwork couldn’t load";
    retry.hidden = false;
  }
})();
