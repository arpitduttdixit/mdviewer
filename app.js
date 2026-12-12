const picker = document.querySelector('#picker');
const welcome = document.querySelector('#welcome');
const reader = document.querySelector('#reader');
const content = document.querySelector('#content');
const status = document.querySelector('#status');
const overlay = document.querySelector('#overlay');
let request = 0;

document.querySelector('#open').onclick = () => picker.click();
document.querySelector('#dropzone').onclick = () => picker.click();
picker.onchange = () => openFile(picker.files[0]);
document.querySelector('#close').onclick = () => {
  request++;
  reader.hidden = true;
  welcome.hidden = false;
  content.replaceChildren();
  status.textContent = '';
  document.title = 'Markdown viewer';
  document.querySelector('#dropzone').focus();
};

async function openFile(file) {
  picker.value = '';
  if (!file) return;
  if (!/\.(md|markdown|mdown|mkd|txt)$/i.test(file.name)) {
    status.textContent = 'Choose a Markdown (.md, .markdown) or text (.txt) file.';
    return;
  }
  const current = ++request;
  try {
    const source = await file.text();
    if (current !== request) return;
    content.innerHTML = DOMPurify.sanitize(marked.parse(source), {
      USE_PROFILES: { html: true },
      FORBID_TAGS: ['img', 'video', 'audio', 'source', 'iframe', 'style', 'form', 'input'],
      FORBID_ATTR: ['style'],
    });
    for (const link of content.querySelectorAll('a')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    if (!source.trim()) content.textContent = 'This file is empty.';
    document.querySelector('#filename').textContent = file.name;
    document.title = `${file.name} · Markdown viewer`;
    welcome.hidden = true;
    reader.hidden = false;
    status.textContent = '';
    window.scrollTo(0, 0);
    content.focus({ preventScroll: true });
  } catch {
    if (current === request) status.textContent = 'This file could not be read. Please try opening it again.';
  }
}

let depth = 0;
window.addEventListener('dragenter', event => {
  if (!event.dataTransfer.types.includes('Files')) return;
  event.preventDefault();
  depth++;
  overlay.hidden = false;
});
window.addEventListener('dragover', event => {
  event.preventDefault();
  event.dataTransfer.dropEffect = 'copy';
});
window.addEventListener('dragleave', () => {
  if (--depth <= 0) { depth = 0; overlay.hidden = true; }
});
window.addEventListener('drop', event => {
  event.preventDefault();
  depth = 0;
  overlay.hidden = true;
  if (event.dataTransfer.files.length > 1) {
    status.textContent = 'Please open one file at a time.';
    return;
  }
  openFile(event.dataTransfer.files[0]);
});
