// Cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateRing() {
  rx += (mx - rx) * 0.14;
  ry += (my - ry) * 0.14;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

const interactives = document.querySelectorAll('a, button, .project-card, .about-card, .skill-item');
interactives.forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

document.addEventListener('mousedown', () => document.body.classList.add('clicking'));
document.addEventListener('mouseup', () => document.body.classList.remove('clicking'));

// Nav scroll — dark hero → light nav on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.7);
});

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

// Project Overlay
const projectData = {
  webloom: {
    label: 'Agency · 2025',
    title: 'Webloom Media',
    tags: ['Framer', 'Figma', 'Branding'],
    image: 'webloom.avif',
    desc: 'Homepage for a branding and website agency focused on delivering a clean first impression with clear service explanations and contact options.',
    detail: 'Developed a single-page website featuring organised service sections and consistent visual design hierarchy. The site communicates agency capabilities and facilitates client outreach through clear service blocks and a guided visual flow.',
    link: 'https://webloommedia.nl/',
    linkLabel: 'Visit Webloom Media'
  },
  unico: {
    label: 'E-commerce · 2025',
    title: 'Unico Food',
    tags: ['WordPress', 'Figma', 'CSS', 'JavaScript'],
    image: 'unico%20food.png',
    desc: 'This webshop for Unico Food was built in WordPress with a focus on readability, a logical flow from category to product, and a reliable checkout experience for daily customers.',
    detail: 'Designed the webshop in Figma together with a colleague, then built it in WordPress with custom CSS and JavaScript. The project went through several rounds of client feedback, each iteration sharpening usability and visual clarity.',
    link: 'https://unico-food.nl/',
    linkLabel: 'Visit Unico Food'
  },
  biertje: {
    label: 'App concept · 2024',
    title: 'Biertje',
    tags: ['Figma', 'UI/UX'],
    image: 'biertje%20mockup%20.png',
    desc: 'A social app concept built around nights out with friends — featuring games, social feeds, and recap screens in both dark and light modes.',
    detail: 'Through the use of user validation and user testing, I was able to create a strong app concept through several iterations. The design explores friends functionality, in-app games, statistics screens, and a social feed, all refined through real feedback to feel intuitive and fun.',
    link: null,
    linkLabel: null
  },
  momentum: {
    label: 'App concept · 2024',
    title: 'Momentum',
    tags: ['Figma', 'UI/UX'],
    image: 'momentum%20mockup.png',
    desc: 'A mobile-first fitness and nutrition app concept designed to help users track workouts and nutrition with a personalised dashboard and onboarding flow.',
    detail: 'Employed an iterative design process incorporating user research to identify beginner pain points. Translated findings into low and high-fidelity designs refined through usability testing. The final result includes a 9-screen main app and a 5-screen onboarding flow that personalises the experience through clear step-by-step guidance.',
    link: null,
    linkLabel: null
  }
};

const overlay = document.getElementById('proj-overlay');
const backdrop = overlay.querySelector('.proj-backdrop');
const panel = overlay.querySelector('.proj-panel');
const closeBtn = overlay.querySelector('.proj-close');
const panelImg = overlay.querySelector('.proj-panel-img');
const panelLabel = overlay.querySelector('.proj-panel-label');
const panelTitle = overlay.querySelector('.proj-panel-title');
const panelTags = overlay.querySelector('.proj-panel-tags');
const panelDesc = overlay.querySelector('.proj-panel-desc');
const panelDetail = overlay.querySelector('.proj-panel-detail');
const panelLink = overlay.querySelector('.proj-panel-link');

function openOverlay(key) {
  const data = projectData[key];
  if (!data) return;

  panelImg.src = data.image;
  panelImg.alt = data.title;
  panelLabel.textContent = data.label;
  panelTitle.textContent = data.title;
  panelDesc.textContent = data.desc;
  panelDetail.textContent = data.detail;

  panelTags.innerHTML = data.tags
    .map(t => `<span class="proj-panel-tag">${t}</span>`)
    .join('');

  if (data.link) {
    panelLink.href = data.link;
    panelLink.textContent = data.linkLabel;
    panelLink.insertAdjacentHTML('beforeend', `<svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12L12 1M4.5 1H12v7.5"/></svg>`);
    panelLink.style.display = 'inline-flex';
  } else {
    panelLink.style.display = 'none';
  }

  panel.scrollTop = 0;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // add close button to hovering interactives
  closeBtn.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
  closeBtn.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
}

function closeOverlay() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.project-card[data-project]').forEach(card => {
  card.addEventListener('click', () => openOverlay(card.dataset.project));
});

closeBtn.addEventListener('click', closeOverlay);
backdrop.addEventListener('click', closeOverlay);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) closeOverlay();
});
