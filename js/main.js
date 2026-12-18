const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const state = { theme: 'light', menuOpen: false, projects: 'loading' };
const root = document.documentElement;
const themeButton = $('#theme-toggle');
const menuButton = $('#menu-toggle');
const menu = $('#nav-links');
const storageKey = 'portfolio-theme';

const renderTheme = () => {
  root.dataset.theme = state.theme;
  const dark = state.theme === 'dark';
  themeButton.textContent = dark ? '☀' : '◐';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', dark ? '라이트 모드 전환' : '다크 모드 전환');
};
try {
  const saved = localStorage.getItem(storageKey);
  state.theme = saved === 'dark' || saved === 'light' ? saved :
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch { /* Storage can be unavailable in private contexts. */ }
renderTheme();
themeButton.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(storageKey, state.theme); } catch { /* Theme still works. */ }
  renderTheme();
});

const renderMenu = () => {
  menu.classList.toggle('active', state.menuOpen);
  menuButton.setAttribute('aria-expanded', String(state.menuOpen));
  menuButton.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
};
menuButton.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});
// HTML의 onclick 대신 부모 메뉴에 리스너를 연결해 링크 클릭을 위임한다.
// 링크가 추가되어도 리스너를 다시 등록할 필요가 없다.
menu.addEventListener('click', (event) => {
  if (!event.target.closest('a')) return;
  state.menuOpen = false;
  renderMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.menuOpen) {
    state.menuOpen = false;
    renderMenu();
    menuButton.focus();
  }
});
matchMedia('(min-width: 768px)').addEventListener('change', () => {
  state.menuOpen = false;
  renderMenu();
});

const updateScroll = () => {
  $('#header').classList.toggle('scrolled', window.scrollY >= 60);
  $('#to-top').hidden = window.scrollY < 300;
};
window.addEventListener('scroll', updateScroll, { passive: true });
$('#to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
updateScroll();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.remove('pending');
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.2 });
  $$('.reveal').forEach((section) => {
    section.classList.add('pending');
    observer.observe(section);
  });
}

// Escape remote text before placing it in the card template.
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const renderProjects = (repos = []) => {
  const status = $('#project-status');
  const grid = $('#project-grid');
  $('#retry').hidden = state.projects !== 'error';
  grid.innerHTML = '';
  status.hidden = false;
  if (state.projects === 'loading') status.textContent = '프로젝트 로딩 중...';
  if (state.projects === 'error') status.textContent = '프로젝트를 불러올 수 없습니다.';
  if (state.projects === 'empty') status.textContent = '표시할 프로젝트가 없습니다.';
  if (state.projects === 'success') {
    status.hidden = true;
    grid.innerHTML = repos.map(({ name, description, language, stargazers_count, html_url }) => {
      const url = /^https:\/\/github\.com\//i.test(html_url) ? html_url : 'https://github.com/y-hue34';
      return `<article class="project-card"><h3>${escapeHTML(name)}</h3>
        <p>${escapeHTML(description || '설명이 없는 저장소입니다.')}</p>
        <div class="project-meta">${escapeHTML(language || '언어 미지정')} · ★ ${Number(stargazers_count) || 0}</div>
        <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">저장소 보기 ↗</a></article>`;
    }).join('');
  }
};
const loadProjects = async () => {
  state.projects = 'loading';
  renderProjects();
  try {
    const repos = [];
    let page = 1;
    let next = true;
    while (next) {
      const response = await fetch(`https://api.github.com/users/y-hue34/repos?per_page=100&sort=updated&page=${page}`);
      if (!response.ok) throw new Error(`GitHub API: ${response.status}`);
      const batch = await response.json();
      if (!Array.isArray(batch)) throw new Error('Unexpected response');
      repos.push(...batch);
      next = batch.length === 100;
      page += 1;
    }
    const visible = repos.filter(({ fork, archived }) => !fork && !archived);
    state.projects = visible.length ? 'success' : 'empty';
    renderProjects(visible);
  } catch {
    state.projects = 'error';
    renderProjects();
  }
};
$('#retry').addEventListener('click', loadProjects);
loadProjects();

const form = $('#contact-form');
const fields = ['name', 'email', 'message'].map((id) => ({
  id, input: $('#' + id), error: $('#' + id + '-error')
}));
const validate = ({ id, input, error }) => {
  const value = input.value.trim();
  let message = '';
  if (!value) message = '필수 항목을 입력해 주세요.';
  else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = '올바른 이메일 형식을 입력해 주세요.';
  error.textContent = message;
  input.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
};
fields.forEach((field) => field.input.addEventListener('input', () => {
  if (field.input.hasAttribute('aria-invalid')) validate(field);
  $('#form-status').textContent = '';
}));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const results = fields.map(validate);
  if (results.every(Boolean)) {
    $('#form-status').textContent = '입력 검증이 완료되었습니다. 문의 내용이 확인되었습니다.';
    form.reset();
    fields.forEach(({ input }) => input.removeAttribute('aria-invalid'));
  } else {
    $('#form-status').textContent = '';
    fields[results.indexOf(false)].input.focus();
  }
});
