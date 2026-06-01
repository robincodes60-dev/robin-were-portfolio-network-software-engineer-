/* ─── PORTFOLIO JS — Robin Otieno Were ────────────────────── */

document.getElementById('year').textContent = new Date().getFullYear();

// Nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
    const idx = siblings.indexOf(entry.target);
    setTimeout(() => entry.target.classList.add('visible'), idx * 75);
    revealObs.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObs.observe(el));

// Counter animation
document.querySelectorAll('.stat-num').forEach(el => {
  const obs = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    const target = parseInt(el.dataset.target, 10);
    const step   = 1400 / target;
    let cur = 0;
    const t = setInterval(() => {
      cur++;
      el.textContent = cur;
      if (cur >= target) clearInterval(t);
    }, step);
    obs.unobserve(el);
  }, { threshold: 0.5 });
  obs.observe(el);
});

// Skill bars
document.querySelectorAll('.bar-fill').forEach(el => {
  const obs = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    el.style.width = el.dataset.w + '%';
    obs.unobserve(el);
  }, { threshold: 0.3 });
  obs.observe(el);
});

// Star rating
const stars        = document.querySelectorAll('#starRating span');
const ratingInput  = document.getElementById('tRating');
let currentRating  = 5;

function setStars(n) {
  stars.forEach((s, i) => s.classList.toggle('active', i < n));
}
setStars(5);

stars.forEach(star => {
  star.addEventListener('mouseenter', () => setStars(parseInt(star.dataset.val)));
  star.addEventListener('mouseleave', () => setStars(currentRating));
  star.addEventListener('click', () => {
    currentRating = parseInt(star.dataset.val);
    ratingInput.value = currentRating;
    setStars(currentRating);
  });
});

// Testimonial form
const testiForm    = document.getElementById('testiForm');
const testiSuccess = document.getElementById('testiSuccess');
const testiGrid    = document.getElementById('testiGrid');

function sanitize(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

function getInitials(name) {
  return name.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function starsStr(n) {
  return '★'.repeat(n) + '☆'.repeat(5 - n);
}

function appendCard(t) {
  const card = document.createElement('div');
  card.className = 'testi-card';
  card.innerHTML = `
    <div class="testi-stars">${starsStr(parseInt(t.rating))}</div>
    <blockquote>"${sanitize(t.message)}"</blockquote>
    <div class="testi-author">
      <div class="testi-avatar">${sanitize(getInitials(t.name))}</div>
      <div>
        <strong>${sanitize(t.name)}</strong>
        <span>${sanitize(t.role)}</span>
      </div>
    </div>`;
  card.style.cssText = 'opacity:0;transform:translateY(20px);transition:opacity 0.5s ease,transform 0.5s ease;';
  testiGrid.appendChild(card);
  requestAnimationFrame(() => {
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  });
}

// Load persisted
try {
  JSON.parse(localStorage.getItem('row_testimonials') || '[]').forEach(appendCard);
} catch (e) {}

testiForm.addEventListener('submit', e => {
  e.preventDefault();
  const name    = document.getElementById('tName').value.trim();
  const role    = document.getElementById('tRole').value.trim();
  const message = document.getElementById('tMessage').value.trim();
  const rating  = ratingInput.value;

  if (!name || !role || !message) {
    ['tName','tRole','tMessage'].forEach(id => {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        el.style.borderColor = '#cc0000';
        setTimeout(() => el.style.borderColor = '', 1500);
      }
    });
    return;
  }

  const t = { name, role, message, rating };
  try {
    const saved = JSON.parse(localStorage.getItem('row_testimonials') || '[]');
    saved.push(t);
    localStorage.setItem('row_testimonials', JSON.stringify(saved));
  } catch (e) {}

  appendCard(t);
  testiForm.style.display = 'none';
  testiSuccess.style.display = 'block';
  testiForm.reset();
  currentRating = 5;
  setStars(5);
});