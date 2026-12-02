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

  const show = (nextIndex) => {
    if (screenshots.length === 0) return;

    index = (nextIndex + screenshots.length) % screenshots.length;
    const src = screenshots[index];

    image.hidden = false;
    fallback.hidden = true;
    image.src = src;
    image.alt =
      screenshots.length > 1
        ? `Screenshot ${index + 1} of ${screenshots.length}: ${projectTitle}`
        : `Screenshot of ${projectTitle}`;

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
      projectTitle = button.getAttribute('data-screenshot-title') ?? '';
      title.textContent = projectTitle;
      show(0);
      dialog.showModal();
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

  image.addEventListener('error', () => {
    image.hidden = true;
    fallback.hidden = false;
  });

  closeButton.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target === backdrop) dialog.close();
  });

  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    screenshots = [];
    index = 0;
  });
}
