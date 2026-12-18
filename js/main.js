'use strict';

const byId = id => document.getElementById(id);
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>';
const root = document.documentElement;
const theme = byId('theme');
const nav = byId('navigation');
const menu = byId('menu');
const menuIcon = menu.innerHTML;
const themeMeta = document.querySelector('meta[name="theme-color"]');

function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  themeMeta.content = getComputedStyle(root).getPropertyValue('--paper').trim();
}
syncTheme();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  syncTheme();
  try { localStorage.setItem('hk-theme', root.dataset.theme); } catch {}
});

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.innerHTML = open ? icon('close') : menuIcon;
}
menu.addEventListener('click', () => {
  setMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus({preventScroll: true});
});
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !event.composedPath().includes(menu)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && !menu.contains(event.target) && nav.classList.contains('open')) setMenu(false);
});
matchMedia('(min-width: 721px)').addEventListener('change', () => setMenu(false));

const sections = [...nav.querySelectorAll('a'), document.querySelector('.actions a')].map(link => ({
  link, section: document.querySelector(link.hash)
}));
let current;
function highlightSection() {
  const threshold = Math.min(180, window.innerHeight * .25);
  let active = sections[0];
  for (const item of sections) {
    if (item.section.getBoundingClientRect().top <= threshold) active = item;
  }
  // Near the footer, several anchors can share the last available scroll position.
  if (window.scrollY + window.innerHeight >= root.scrollHeight - 3) {
    const target = sections.find(item => item.link.hash === location.hash);
    active = target && target.section.getBoundingClientRect().top >= document.querySelector('header').offsetHeight - 1
      ? target : sections.at(-1);
  }
  if (active === current) return;
  current?.link.removeAttribute('aria-current');
  active.link.setAttribute('aria-current', 'location');
  current = active;
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);

// Project text comes only from the local catalog. Search input never enters the HTML.
const grid = byId('project-grid');
const panel = byId('search-panel');
const query = byId('query');
const openSearch = byId('search-toggle');
const filters = [...document.querySelectorAll('[data-filter]')];
let category = 'all';

function projectLink(url, label) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', label + ' (opens in a new tab)');
  return link;
}

function makeProject(project, i) {
  const {repo, title, live, docs, image, platform, description, tech} = project;
  const source = 'https://github.com/HariAcharyaKhatri/' + repo;
  const url = live || docs || source;
  const label = title + (live ? ' live site' : docs ? ' documentation' : ' on GitHub');
  const card = document.createElement('article');
  card.className = 'project';
  card.dataset.repo = repo;
  const cover = projectLink(url, label);
  cover.className = 'cover';
  // The adjacent title is the keyboard link for this same destination.
  cover.tabIndex = -1;
  const artwork = new Image(478, 267);
  artwork.alt = '';
  artwork.loading = i < 3 ? 'eager' : 'lazy';
  artwork.src = 'assets/projects/' + image + '.webp';
  const status = document.createElement('span');
  status.className = live ? 'status live' : 'status';
  status.textContent = live ? 'Live' : docs ? 'Docs' : platform;
  if (live || docs) status.insertAdjacentHTML('beforeend', icon('arrow'));
  cover.append(artwork, status);
  const row = document.createElement('div');
  row.className = 'title-row';
  const heading = document.createElement('h3');
  const link = projectLink(url, label);
  link.textContent = title;
  if (live || docs) link.insertAdjacentHTML('beforeend', icon('arrow'));
  heading.append(link);
  const code = projectLink(source, title + ' source code on GitHub');
  code.className = 'source';
  code.title = 'View source on GitHub';
  code.innerHTML = icon('github') + 'Code';
  row.append(heading, code);
  const summary = document.createElement('p');
  summary.textContent = description;
  const tags = document.createElement('div');
  tags.className = 'tags';
  for (const name of tech) {
    const tag = document.createElement('span');
    tag.textContent = name;
    tags.append(tag);
  }
  card.append(cover, row, summary, tags);
  grid.append(card);
  const search = [title, repo, description, ...tech, project.keywords, platform, project.category].join(' ').toLowerCase();
  return { card, project, search };
}

const entries = typeof PROJECTS_DATA === 'undefined' ? [] : PROJECTS_DATA.map(makeProject);

function filterProjects() {
  const terms = query.value.toLowerCase().trim().split(/\s+/);
  let count = 0;
  for (const {card, project, search} of entries) {
    const match = category === 'all' || category === project.category || (category === 'live' && project.live);
    card.hidden = !match || !terms.every(term => search.includes(term));
    if (!card.hidden) count++;
  }
  filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === category)));
  byId('count').textContent = count;
  byId('result').textContent = count + ' of ' + entries.length + ' projects shown';
  byId('empty').hidden = count !== 0;
  highlightSection();
}

function setSearch(open) {
  panel.hidden = !open;
  openSearch.setAttribute('aria-expanded', String(open));
  if (open) {
    query.focus({preventScroll: true});
    query.select();
  } else {
    query.value = '';
    openSearch.focus({preventScroll: true});
    filterProjects();
  }
}

if (entries.length) {
  byId('fallback').hidden = true;
  byId('controls').hidden = false;
  filters.forEach(btn => btn.addEventListener('click', () => {
    category = btn.dataset.filter;
    filterProjects();
  }));
  query.addEventListener('input', filterProjects);
  openSearch.addEventListener('click', () => setSearch(panel.hidden));
  byId('close-search').addEventListener('click', () => setSearch(false));
  byId('clear').addEventListener('click', () => {
    category = 'all';
    query.value = '';
    filterProjects();
    filters[0].focus();
  });
  filterProjects();
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    } else if (!panel.hidden) setSearch(false);
  }
  if (event.key === '/' && entries.length && !event.ctrlKey && !event.altKey && !event.metaKey &&
      !event.target.closest('input, textarea, [contenteditable]')) {
    event.preventDefault();
    byId('projects').scrollIntoView();
    setSearch(true);
  }
});

byId('year').textContent = new Date().getFullYear();
const address = byId('mail').textContent;
const copy = byId('copy-mail');
let resetCopy;
copy.addEventListener('click', async () => {
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText(address);
    copy.innerHTML = icon('check');
    byId('copy-status').textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(byId('mail'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    byId('copy-status').textContent = 'Email selected. Copy it with your device’s copy command.';
  }
  resetCopy = setTimeout(() => {
    byId('copy-status').textContent = '';
    copy.innerHTML = icon('copy');
  }, 3500);
});

byId('mail-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = 'Portfolio enquiry from ' + data.get('sender').trim();
  const body = data.get('message').trim() + '\n\n' + data.get('sender').trim() + '\n' + data.get('email');
  window.location.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});
