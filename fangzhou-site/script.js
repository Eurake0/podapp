const projects = [
  { name: 'RiskLens', symbol: 'RL', type: 'AI PRODUCT', category: 'ai', description: '让金融法律 AI 的结论回到可核验原文。', tags: ['法律 AI', 'RAG', '多 Agent'], color: '#0c5748', text: '#fff', image: 'projects/risklens/assets/dashboard.png', url: 'projects/risklens/index.html' },
  { name: 'Y Markdown', symbol: 'Y', type: 'DESKTOP TOOL', category: 'tool', description: '本地优先的 Markdown 阅读与知识连接工具。', tags: ['Markdown', '本地优先', '知识图谱'], color: '#18172a', text: '#fff', image: 'projects/y-markdown/assets/y-app.png', url: 'projects/y-markdown/index.html' },
  { name: '创意实验室', symbol: '∞', type: 'EXPERIMENT', category: 'lab', description: '关于 AI、视觉与交互的一组小型实验。', tags: ['实验', '创意'], color: '#ff927f', url: '' },
  { name: '个人导航站', symbol: 'FZ', type: 'WEB SPACE', category: 'web', description: '收纳项目、工具与长期想法的个人数字空间。', tags: ['网站', '作品集'], color: '#d9ff68', url: 'https://fangzhou.chat/' },
  { name: '自动化工作台', symbol: '⚙', type: 'PRODUCTIVITY', category: 'tool', description: '把重复工作整理成清楚、可靠的自动化流程。', tags: ['工具', '自动化'], color: '#9fdcff', url: '' },
  { name: 'AI 视觉笔记', symbol: '✦', type: 'AI LAB', category: 'ai', description: '记录生成式 AI、视觉表达与产品思考。', tags: ['AI', '视觉'], color: '#f4dc68', url: '' }
];

const grid = document.querySelector('#project-grid');
const filters = [...document.querySelectorAll('.filter-button')];

function projectMarkup(project, index) {
  const tagName = project.url ? 'a' : 'article';
  const isExternal = /^https?:\/\//.test(project.url);
  const linkAttributes = project.url ? `href="${project.url}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''} aria-label="访问 ${project.name}"` : 'aria-label="项目网址即将公开"';
  const status = project.url ? '<span class="project-arrow" aria-hidden="true">↗</span>' : '<span class="project-status">即将公开</span>';
  const revealDelay = (index % 3) * 90;
  const visual = project.image
    ? `<div class="project-preview"><img src="${project.image}" alt="" loading="lazy"></div>`
    : `<div class="project-symbol" aria-hidden="true">${project.symbol}</div>`;
  return `<${tagName} class="project-card reveal${project.url ? '' : ' is-pending'}" ${linkAttributes} style="background:${project.color};color:${project.text || '#111113'};--reveal-delay:${revealDelay}ms" data-category="${project.category}">
    <div class="project-top"><span>${String(index + 1).padStart(2, '0')} / ${project.type}</span>${status}</div>
    ${visual}
    <div><h3>${project.name}</h3><p>${project.description}</p><div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</div></div>
  </${tagName}>`;
}

function renderProjects(filter = 'all') {
  const visible = projects.filter(project => filter === 'all' || project.category === filter);
  grid.innerHTML = visible.map(project => projectMarkup(project, projects.indexOf(project))).join('');
  observeReveals(grid);
}

filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => { item.classList.remove('active'); item.setAttribute('aria-pressed', 'false'); });
  button.classList.add('active');
  button.setAttribute('aria-pressed', 'true');
  renderProjects(button.dataset.filter);
}));

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
menuButton.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', event => {
  if (event.target.matches('a')) { document.body.classList.remove('menu-open'); menuButton.setAttribute('aria-expanded', 'false'); }
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initTypewriter() {
  const target = document.querySelector('[data-typewriter]');
  if (!target) return;

  const text = target.dataset.typewriter || '';
  if (reduceMotion) {
    target.textContent = text;
    return;
  }

  const wait = duration => new Promise(resolve => window.setTimeout(resolve, duration));

  async function loop() {
    while (true) {
      for (let index = 1; index <= text.length; index += 1) {
        target.textContent = text.slice(0, index);
        await wait(170);
      }
      await wait(1600);
      for (let index = text.length - 1; index >= 0; index -= 1) {
        target.textContent = text.slice(0, index);
        await wait(95);
      }
      await wait(650);
    }
  }

  loop();
}

const revealObserver = !reduceMotion && 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
  : null;

function observeReveals(root = document) {
  root.querySelectorAll('.reveal:not([data-reveal-bound])').forEach(item => {
    item.dataset.revealBound = 'true';
    if (revealObserver) revealObserver.observe(item);
    else item.classList.add('visible');
  });
}

const topButton = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => topButton.classList.toggle('visible', window.scrollY > 700), { passive: true });
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

function initHeroOrbit() {
  const hero = document.querySelector('.hero');
  const orbit = document.querySelector('.hero-orbit');
  const allItems = [...document.querySelectorAll('[data-orbit-item]')];
  if (!hero || !orbit || !allItems.length) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileQuery = window.matchMedia('(max-width: 800px)');
  const loopDuration = 15000;
  let phase = Math.PI / 2;
  let lastTime = 0;
  let currentSpeed = 1;
  let targetSpeed = 1;
  let frameId = 0;

  allItems.forEach(item => {
    const image = item.querySelector('img');
    image?.addEventListener('error', () => {
      image.remove();
      item.style.background = 'linear-gradient(135deg, #17171a, #7456ff 58%, #d9ff68)';
    }, { once: true });
  });

  const lerp = (start, end, amount) => start + (end - start) * amount;

  function renderOrbit() {
    const rect = orbit.getBoundingClientRect();
    const isMobile = mobileQuery.matches;
    const items = isMobile ? allItems.slice(0, 4) : allItems;
    const centerX = rect.width / 2;
    const centerY = rect.height * (isMobile ? 0.52 : 0.51);
    const radiusX = rect.width * (isMobile ? 0.43 : 0.46);
    const radiusY = rect.height * (isMobile ? 0.31 : 0.34);

    allItems.forEach((item, index) => {
      item.style.display = index < items.length ? '' : 'none';
    });

    items.forEach((item, index) => {
      const angle = phase + (index / items.length) * Math.PI * 2;
      const depth = (Math.sin(angle) + 1) / 2;
      const x = centerX + Math.cos(angle) * radiusX;
      const y = centerY + Math.sin(angle) * radiusY;
      const scale = lerp(isMobile ? 0.68 : 0.58, isMobile ? 1.08 : 1.45, depth);
      const opacity = lerp(isMobile ? 0.48 : 0.3, 1, depth);
      const blur = lerp(isMobile ? 0.7 : 1.3, 0, depth);
      const z = Math.round(lerp(10, 55, depth));
      const tilt = Number(item.dataset.tilt || 0) + Math.cos(angle) * 0.7;

      item.style.transform = `translate3d(${x}px, ${y}px, ${Math.round(depth * 140)}px) translate(-50%, -50%) rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      item.style.opacity = opacity.toFixed(3);
      item.style.filter = blur > 0.08 ? `blur(${blur.toFixed(2)}px)` : 'none';
      item.style.zIndex = String(z);
    });
  }

  function animate(time) {
    if (!lastTime) lastTime = time;
    const delta = Math.min(time - lastTime, 50);
    lastTime = time;
    currentSpeed += (targetSpeed - currentSpeed) * Math.min(delta / 260, 1);

    if (!document.hidden) {
      phase = (phase + (delta / loopDuration) * Math.PI * 2 * currentSpeed) % (Math.PI * 2);
      renderOrbit();
    }
    frameId = requestAnimationFrame(animate);
  }

  function syncMotionPreference() {
    cancelAnimationFrame(frameId);
    lastTime = 0;
    if (motionQuery.matches) renderOrbit();
    else frameId = requestAnimationFrame(animate);
  }

  hero.addEventListener('pointerenter', () => { targetSpeed = 0.25; });
  hero.addEventListener('pointerleave', () => { targetSpeed = 1; });
  window.addEventListener('resize', renderOrbit, { passive: true });
  mobileQuery.addEventListener('change', renderOrbit);
  motionQuery.addEventListener('change', syncMotionPreference);
  document.addEventListener('visibilitychange', () => { lastTime = 0; });

  renderOrbit();
  syncMotionPreference();
}

document.querySelector('#year').textContent = new Date().getFullYear();
renderProjects();
initTypewriter();
initHeroOrbit();
observeReveals();
