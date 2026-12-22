/* Runs in <head>, before the page is drawn, so the right theme shows at once.
   Change the word dark on the next line to light or system for another default. */
let themeChoice = 'dark';
try { themeChoice = localStorage.getItem('theme') || themeChoice } catch {}

const lightQuery = matchMedia('(prefers-color-scheme: light)');
const getTheme = () => themeChoice;
const applyTheme = () => {
  const system = lightQuery.matches ? 'light' : 'dark';
  document.documentElement.dataset.mode = themeChoice === 'system' ? system : themeChoice;
};
const setTheme = value => {
  themeChoice = value;
  applyTheme();
  try { localStorage.setItem('theme', value) } catch {}
};

lightQuery.addEventListener('change', applyTheme);
applyTheme();
