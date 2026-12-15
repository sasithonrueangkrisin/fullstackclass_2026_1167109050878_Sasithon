const themeButton = document.getElementById('themeBtn');

function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeButton.textContent = dark ? '☀️ โหมดสว่าง' : '🌙 โหมดมืด';
  try {
    localStorage.setItem('cv-dark', dark ? '1' : '0');
  } catch (error) {
    // The theme still works for this page when browser storage is unavailable.
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('cv-dark');
} catch (error) {
  // Use the default light theme when browser storage is unavailable.
}
setTheme(savedTheme === '1');
themeButton.addEventListener('click', () => {
  setTheme(!document.body.classList.contains('dark'));
});

document.getElementById('printBtn').addEventListener('click', () => window.print());

requestAnimationFrame(() => setTimeout(() => {
  document.querySelectorAll('.fill').forEach((fill) => {
    fill.style.width = `${fill.dataset.w}%`;
  });
}, 150));

const photo = document.getElementById('photo');
const fileInput = document.getElementById('file');

photo.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) return;

  photo.style.backgroundImage = `url(${URL.createObjectURL(file)})`;
  photo.textContent = '';
});
