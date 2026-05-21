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

const interactives = document.querySelectorAll('a, button, .project-card, .about-card, .skill-item, .doing-item, .pricing-card, .framer-benefit');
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
    desc: "I didn't want to just freelance — I wanted to build something with a name, an identity, a vision. So I built Webloom Media: my own branding and web agency.",
    detail: 'Built entirely in Framer from a Figma design. The site focuses on a strong first impression, a clear service structure, and a guided visual hierarchy that funnels visitors toward contact. Webloom is live and actively taking on clients.',
    link: 'https://webloommedia.nl/',
    linkLabel: 'Visit Webloom Media'
  },
  unico: {
    label: 'E-commerce · 2025',
    title: 'Unico Food',
    tags: ['WordPress', 'Figma', 'CSS', 'JavaScript'],
    image: 'unico%20food.png',
    desc: 'Unico Food is a beloved local food retailer in Roosendaal — but they had no online presence. I designed and built their full webshop, giving loyal customers a way to order from the brand they already love.',
    detail: 'Designed in Figma with a colleague, then built in WordPress with custom CSS and JavaScript. Multiple rounds of client feedback sharpened usability, visual clarity, and checkout reliability at every stage.',
    link: 'https://unico-food.nl/',
    linkLabel: 'Visit Unico Food'
  },
  biertje: {
    label: 'App concept · 2024',
    title: 'Biertje',
    tags: ['Figma', 'UI/UX'],
    image: 'biertje%20mockup%20.png',
    desc: "I noticed students track calories, sleep, and steps — but nobody tracks how much they're drinking. So I built Biertje: a social experience that makes awareness playful, not preachy.",
    detail: 'Through user validation and multiple design iterations, Biertje evolved into a full social app concept. It features a social feed, in-app games for nights out, a statistics screen for habit reflection, and both dark and light modes — all refined through real user testing.',
    link: null,
    linkLabel: null
  },
  momentum: {
    label: 'App concept · 2024',
    title: 'Momentum',
    tags: ['Figma', 'UI/UX'],
    image: 'momentum%20mockup.png',
    desc: 'Most gym-goers juggle three apps to track one workout. Momentum was my answer: one focused app for workouts, nutrition, and progress — with an onboarding flow that actually knows who you are.',
    detail: 'User research revealed deep frustration with fragmented fitness tools. I translated those findings into low and high-fidelity Figma designs, refined through usability testing. The final concept includes a 9-screen main app and a 5-screen personalised onboarding flow.',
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
const panelContent = overlay.querySelector('.proj-panel-content');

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
  panelContent.scrollTop = 0;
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

document.querySelectorAll('.proj-open-btn').forEach(btn => {
  btn.addEventListener('click', e => e.stopPropagation());
});

document.querySelectorAll('.project-card[data-project]').forEach(card => {
  card.addEventListener('click', () => openOverlay(card.dataset.project));
});

closeBtn.addEventListener('click', closeOverlay);
backdrop.addEventListener('click', closeOverlay);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) closeOverlay();
});

// Pricing card selection — FLIP animation
const pricingCards = Array.from(document.querySelectorAll('.pricing-card'));
let pricingAnimating = false;

pricingCards.forEach((card, i) => {
  card.dataset.pricingOrder = i + 1;
  card.style.order = i + 1;
});

pricingCards.forEach(card => {
  card.addEventListener('click', () => {
    if (pricingAnimating) return;
    const featured = document.querySelector('.pricing-card--featured');
    if (card === featured) return;

    pricingAnimating = true;
    const clickedOrder = parseInt(card.dataset.pricingOrder);

    // FLIP — First: snapshot all card positions before any change
    const firstRects = new Map();
    pricingCards.forEach(c => firstRects.set(c, c.getBoundingClientRect()));

    // FLIP — Last: apply new order (cards snap in DOM instantly)
    card.dataset.pricingOrder = 2;
    card.style.order = 2;
    featured.dataset.pricingOrder = clickedOrder;
    featured.style.order = clickedOrder;

    // Transfer visual state
    featured.classList.remove('pricing-card--featured');
    card.classList.add('pricing-card--featured');
    featured.querySelector('.pricing-cta')?.classList.remove('pricing-cta--dark');
    card.querySelector('.pricing-cta')?.classList.add('pricing-cta--dark');
    // FLIP — Invert: move cards back to their old visual positions using transforms
    pricingCards.forEach(c => {
      const first = firstRects.get(c);
      const last = c.getBoundingClientRect();
      const dx = first.left - last.left;
      if (dx === 0) return;
      c.style.transition = 'none';
      c.style.transform = `translateX(${dx}px)`;
    });

    // FLIP — Play: let CSS transition animate them to their real positions
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pricingCards.forEach(c => {
          c.style.transition = 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), background 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s, box-shadow 0.4s';
          c.style.transform = '';
        });
        setTimeout(() => {
          pricingCards.forEach(c => { c.style.transition = ''; });
          pricingAnimating = false;
        }, 600);
      });
    });
  });
});

