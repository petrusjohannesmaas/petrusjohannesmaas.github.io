export function setupScreenshotPreview() {
  const dialog = document.querySelector('[data-screenshot-dialog]');
  if (!(dialog instanceof HTMLDialogElement) || dialog.dataset.previewReady === 'true') return;

  const image = dialog.querySelector('[data-screenshot-image]');
  const title = dialog.querySelector('[data-screenshot-title]');
  const count = dialog.querySelector('[data-screenshot-count]');
  const fallback = dialog.querySelector('[data-screenshot-fallback]');
  const backdrop = dialog.querySelector('[data-screenshot-backdrop]');
  const closeButton = dialog.querySelector('[data-screenshot-close]');
  const prevButton = dialog.querySelector('[data-screenshot-prev]');
  const nextButton = dialog.querySelector('[data-screenshot-next]');
  if (
    !image ||
    !title ||
    !count ||
    !fallback ||
    !backdrop ||
    !closeButton ||
    !prevButton ||
    !nextButton
  ) {
    return;
  }

  dialog.dataset.previewReady = 'true';

  let screenshots = [];
  let index = 0;
  let projectTitle = '';

  // Each change fades the current screenshot out, swaps the source, and fades the new
  // one in once it has loaded. `swap` counts changes, so a quick run of clicks only
  // shows the last screenshot asked for.
  const FADE_MS = 120;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let swap = 0;

  const reveal = () => requestAnimationFrame(() => image.classList.remove('is-fading'));

  // A project's screenshots of the same width (the same kind of capture, such as desktop
  // or phone) show at one scale: the largest at which every one of them fits the viewer.
  // Otherwise a taller screenshot is shrunk more than a short one and looks narrower.
  // `sizes` maps each source to its natural [width, height].
  let sizes = new Map();

  const measure = (list) =>
    Promise.all(
      list.map(
        (src) =>
          new Promise((resolve) => {
            const probe = new Image();
            probe.onload = () => resolve([src, [probe.naturalWidth, probe.naturalHeight]]);
            probe.onerror = () => resolve([src, [0, 0]]);
            probe.src = src;
          }),
      ),
    ).then((entries) => new Map(entries));

  const fit = () => {
    const size = sizes.get(screenshots[index]);
    if (!size || !size[0]) {
      image.style.width = '';
      return;
    }
    const style = getComputedStyle(backdrop);
    const room = [
      backdrop.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
      backdrop.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom),
    ];
    let scale = 1;
    for (const [width, height] of sizes.values()) {
      if (width === size[0] && height) scale = Math.min(scale, room[0] / width, room[1] / height);
    }
    image.style.width = `${Math.floor(size[0] * scale)}px`;
  };

  window.addEventListener('resize', () => {
    if (dialog.open) fit();
  });

  const fadeTo = (src, alt) => {
    const current = ++swap;
    const hadImage = image.hasAttribute('src') && !image.hidden;
    image.classList.add('is-fading');
    const apply = () => {
      if (current !== swap) return;
      image.hidden = false;
      fallback.hidden = true;
      image.alt = alt;
      fit();
      image.src = src;
      if (image.complete && image.naturalWidth > 0) reveal();
    };
    if (hadImage && !reduceMotion.matches) setTimeout(apply, FADE_MS);
    else apply();
  };

  const show = (nextIndex) => {
    if (screenshots.length === 0) return;

    index = (nextIndex + screenshots.length) % screenshots.length;
    const src = screenshots[index];

    fadeTo(
      src,
      screenshots.length > 1
        ? `Screenshot ${index + 1} of ${screenshots.length}: ${projectTitle}`
        : `Screenshot of ${projectTitle}`,
    );

    const multiple = screenshots.length > 1;
    count.hidden = !multiple;
    count.textContent = multiple ? `${index + 1} of ${screenshots.length}` : '';
    prevButton.hidden = !multiple;
    nextButton.hidden = !multiple;
  };

  document.querySelectorAll('[data-screenshots]').forEach((button) => {
    button.addEventListener('click', () => {
      let list;
      try {
        list = JSON.parse(button.getAttribute('data-screenshots') ?? '[]');
      } catch {
        return;
      }
      if (!Array.isArray(list) || list.length === 0) return;

      screenshots = list;
      sizes = new Map();
      projectTitle = button.getAttribute('data-screenshot-title') ?? '';
      title.textContent = projectTitle;
      image.classList.add('is-fading');
      dialog.showModal();
      // Show the first screenshot once every size is known, so it opens at the shared scale.
      measure(list).then((measured) => {
        if (screenshots !== list) return;
        sizes = measured;
        show(0);
      });
    });
  });

  prevButton.addEventListener('click', () => show(index - 1));
  nextButton.addEventListener('click', () => show(index + 1));

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + 1);
    }
  });

  image.addEventListener('load', reveal);

  image.addEventListener('error', () => {
    image.hidden = true;
    fallback.hidden = false;
    image.classList.remove('is-fading');
  });

  closeButton.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target === backdrop) dialog.close();
  });

  dialog.addEventListener('close', () => {
    swap++;
    image.removeAttribute('src');
    image.classList.add('is-fading');
    screenshots = [];
    sizes = new Map();
    image.style.width = '';
    index = 0;
  });
}
