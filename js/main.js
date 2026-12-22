{
/* ---------- Render ---------- */
const $ = id => document.getElementById(id), C = CONTENT;
const icon = (n, big) => `<svg class="i${big ? ' l' : ''}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
/* A real link when there is one, otherwise a button that says what is missing. */
const link = (url, what, cls, inner, label) => {
  const a = `${cls ? ` class="${cls}"` : ''}${label ? ` aria-label="${label}"` : ''}`;
  return url ? `<a href="${url}"${/^http/.test(url) ? ' target="_blank" rel="noopener"' : ''}${a}>${inner}</a>`
             : `<button type="button" data-missing="${what}"${a}>${inner}</button>`;
};
const tags = (t, line) => `<ul class="tags${line ? ' line' : ''}">${t.map(x => `<li>${x}</li>`).join('')}</ul>`;

document.querySelectorAll('[data-t]').forEach(e => e.textContent = C[e.dataset.t]);
$('tagline').innerHTML = C.tagline;
$('year').textContent = new Date().getFullYear();
$('photo').innerHTML = `<img src="${C.photo}" alt="${C.name}">`;
$('cta').innerHTML = link(C.links.resume, 'your resume', 'btn lg', icon('download') + 'Download Resume') + '<a class="btn lg out" href="#projects">View My Work</a>';
$('social').innerHTML = link(C.links.github, 'your GitHub link', '', icon('github'), 'GitHub') + link(C.links.linkedin, 'your LinkedIn link', '', icon('linkedin'), 'LinkedIn') + `<a href="#contact" aria-label="Email">${icon('mail')}</a>`;
$('stats').innerHTML = C.stats.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('');
$('skillgrid').innerHTML = C.skills.map(([i, t, s]) => `<article class="card skill"><h3>${icon(i, 1)}${t}</h3>${tags(s)}</article>`).join('');
/* One card, used for both jobs and education. */
const entry = (i, title, org, e) => `<article class="card job"><header><div><h3>${icon(i, 1)}${title}</h3><p>${org}</p></div>
  <div class="when"><span>${icon('calendar')}${e.dates}</span><span>${icon('map-pin')}${e.place}</span></div></header><p>${e.text}</p>${tags(e.tags, 1)}</article>`;
$('jobs').innerHTML = C.jobs.map(j => entry('briefcase', j.role, j.company, j)).join('');
$('schools').innerHTML = C.education.map(s => entry('graduation-cap', s.degree, s.school, s)).join('');
/* GitHub and Demo show only when the project has that link. */
const projectLinks = p => {
  const b = (p.code ? link(p.code, '', 'btn sm out', icon('github') + 'GitHub') : '') + (p.demo ? link(p.demo, '', 'btn sm', icon('external-link') + 'Demo') : '');
  return b && `<div class="go">${b}</div>`;
};
$('projgrid').innerHTML = C.projects.map(p => `<article class="card proj"><div class="shot"><img src="${p.image}" alt="${p.title}"></div>
  <div class="body"><h3>${p.title}</h3><p>${p.text}</p>${tags(p.tags)}${projectLinks(p)}</div></article>`).join('');
$('ways').innerHTML = [
  ['mail', 'Email', `<a href="mailto:${C.email}">${C.email}</a>`],
  C.phone && ['phone', 'Phone', `<a href="tel:${C.phone.replace(/[^+\d]/g, '')}">${C.phone}</a>`],
  ['map-pin', 'Location', `<p>${C.location}</p>`]
].filter(Boolean).map(([i, t, v]) => `<div class="card way">${icon(i, 1)}<div><h3>${t}</h3>${v}</div></div>`).join('');

/* ---------- Missing links ---------- */
let gone;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-missing]');
  if (!b) return;
  $('toast').textContent = `This button is waiting for ${b.dataset.missing}.`;
  clearTimeout(gone); gone = setTimeout(() => $('toast').textContent = '', 3000);
});

/* ---------- Theme menu ---------- */
const menu = $('menu'), tb = $('theme');
const paint = () => menu.innerHTML = ['Light', 'Dark', 'System'].map(t => `<button role="menuitemradio" data-v="${t.toLowerCase()}" aria-checked="${getTheme() === t.toLowerCase()}">${t}${icon('check')}</button>`).join('');
const show = on => { if (on) paint(); menu.hidden = !on; tb.setAttribute('aria-expanded', on); if (on) menu.querySelector('[aria-checked=true]').focus() };
tb.addEventListener('click', () => { nav(false); show(menu.hidden) });
menu.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { setTheme(b.dataset.v); show(false); tb.focus() } });
menu.addEventListener('keydown', e => {
  const all = [...menu.children], i = all.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); all[(i + (e.key === 'ArrowDown' ? 1 : 2)) % 3].focus() }
  if (e.key === 'Escape') { show(false); tb.focus() }
  if (e.key === 'Tab') show(false);
});
document.addEventListener('pointerdown', e => { if (!menu.hidden && !e.target.closest('#menu,#theme')) show(false) });

/* ---------- Phone navigation ---------- */
const bg = $('burger');
function nav(on) { $('links').classList.toggle('open', on); bg.setAttribute('aria-expanded', on); bg.innerHTML = icon(on ? 'x' : 'menu', 1); bg.setAttribute('aria-label', on ? 'Close navigation' : 'Open navigation') }
bg.addEventListener('click', () => nav(!$('links').classList.contains('open')));
$('links').addEventListener('click', () => nav(false));

/* ---------- Contact form: opens the visitor's email app with the message ready ---------- */
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const v = i => $('f-' + i).value.trim(), a = document.createElement('a');
  a.href = `mailto:${C.email}?subject=${encodeURIComponent(v('subject') || 'Message from ' + v('name'))}&body=${encodeURIComponent(v('message') + '\n\n' + v('name') + '\n' + v('email'))}`;
  document.body.append(a); a.click(); a.remove();
  $('note').textContent = `Your email app should open with this message ready to send. If it doesn't, write to ${C.email}.`;
});
}
