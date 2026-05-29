/* ============================================
   TECHMAROC — APP.JS
   Full Feature JavaScript
   ============================================ */

'use strict';

// ====== DATA ======
const CATEGORIES = [
  { id: 1, name: 'Électricien', icon: 'fas fa-bolt', desc: 'Installation & dépannage électrique', color: 'linear-gradient(135deg,#f59e0b,#ef4444)', reviews: 342, rating: 4.8 },
  { id: 2, name: 'Plombier', icon: 'fas fa-tint', desc: 'Fuite, installation & chauffage', color: 'linear-gradient(135deg,#0ea5e9,#0066ff)', reviews: 287, rating: 4.7 },
  { id: 3, name: 'Menuisier', icon: 'fas fa-hammer', desc: 'Menuiserie bois & aluminium', color: 'linear-gradient(135deg,#92400e,#d97706)', reviews: 156, rating: 4.6 },
  { id: 4, name: 'Peintre', icon: 'fas fa-paint-roller', desc: 'Peinture intérieure & extérieure', color: 'linear-gradient(135deg,#7c3aed,#a855f7)', reviews: 198, rating: 4.7 },
  { id: 5, name: 'Climatisation', icon: 'fas fa-snowflake', desc: 'Installation, nettoyage & réparation', color: 'linear-gradient(135deg,#06b6d4,#0891b2)', reviews: 421, rating: 4.9 },
  { id: 6, name: 'Réparateur TV', icon: 'fas fa-tv', desc: 'Tous types TV & home cinéma', color: 'linear-gradient(135deg,#1d4ed8,#3b82f6)', reviews: 134, rating: 4.5 },
  { id: 7, name: 'Réparateur Téléphone', icon: 'fas fa-mobile-alt', desc: 'Écran, batterie & logiciels', color: 'linear-gradient(135deg,#059669,#10b981)', reviews: 567, rating: 4.8 },
  { id: 8, name: 'Réparateur Ordinateur', icon: 'fas fa-laptop', desc: 'PC, Mac & logiciels', color: 'linear-gradient(135deg,#0f172a,#1e3a8a)', reviews: 312, rating: 4.7 },
  { id: 9, name: 'Serrurier', icon: 'fas fa-key', desc: 'Ouverture & remplacement de serrures', color: 'linear-gradient(135deg,#374151,#6b7280)', reviews: 89, rating: 4.9 },
  { id: 10, name: 'Mécanicien Automobile', icon: 'fas fa-car', desc: 'Révision, pneus & réparations', color: 'linear-gradient(135deg,#dc2626,#b91c1c)', reviews: 245, rating: 4.6 },
  { id: 11, name: 'Jardinier', icon: 'fas fa-seedling', desc: 'Entretien, taille & aménagement', color: 'linear-gradient(135deg,#16a34a,#22c55e)', reviews: 67, rating: 4.7 },
  { id: 12, name: 'Agent de Nettoyage', icon: 'fas fa-broom', desc: 'Ménage, vitres & désinfection', color: 'linear-gradient(135deg,#0284c7,#38bdf8)', reviews: 389, rating: 4.8 },
  { id: 13, name: 'Caméras de Surveillance', icon: 'fas fa-video', desc: 'Installation & maintenance CCTV', color: 'linear-gradient(135deg,#7f1d1d,#ef4444)', reviews: 178, rating: 4.8 },
  { id: 14, name: 'Installation Réseau', icon: 'fas fa-network-wired', desc: 'WiFi, LAN & câblage réseau', color: 'linear-gradient(135deg,#1e3a5f,#0066ff)', reviews: 201, rating: 4.7 },
  { id: 15, name: 'Fibre Optique', icon: 'fas fa-plug', desc: 'Installation & dépannage fibre', color: 'linear-gradient(135deg,#0f766e,#14b8a6)', reviews: 143, rating: 4.9 },
];

const TECHNICIANS = [
  { id: 1, name: 'Youssef Tazi', specialty: 'Électricien', city: 'Casablanca', district: 'Maârif', rating: 4.9, reviews: 124, missions: 312, price: 120, status: 'online', badge: 'top', color: '#f59e0b', skills: ['Tableau électrique','Domotique','LED'], exp: 8 },
  { id: 2, name: 'Fatima Zahra', specialty: 'Réparateur Téléphone', city: 'Rabat', district: 'Hay Riad', rating: 4.8, reviews: 89, missions: 215, price: 80, status: 'online', badge: 'verified', color: '#059669', skills: ['iPhone','Samsung','Huawei'], exp: 5 },
  { id: 3, name: 'Omar Benali', specialty: 'Plombier', city: 'Marrakech', district: 'Guéliz', rating: 4.7, reviews: 67, missions: 178, price: 100, status: 'offline', badge: 'verified', color: '#0ea5e9', skills: ['Fuite','Chaudière','WC'], exp: 12 },
  { id: 4, name: 'Khalid Idrissi', specialty: 'Climatisation', city: 'Casablanca', district: 'Ain Diab', rating: 5.0, reviews: 156, missions: 401, price: 150, status: 'online', badge: 'top', color: '#06b6d4', skills: ['Daikin','Hitachi','Samsung'], exp: 10 },
  { id: 5, name: 'Samira Chaoui', specialty: 'Peintre', city: 'Fès', district: 'Agdal', rating: 4.8, reviews: 42, missions: 95, price: 90, status: 'online', badge: 'new', color: '#a855f7', skills: ['Décoration','Tadelakt','Enduit'], exp: 3 },
  { id: 6, name: 'Hassan Rochdi', specialty: 'Réparateur Ordinateur', city: 'Casablanca', district: 'Casablanca', rating: 4.7, reviews: 98, missions: 267, price: 110, status: 'online', badge: 'verified', color: '#1e3a8a', skills: ['Windows','Mac','Virus'], exp: 7 },
  { id: 7, name: 'Rachid Moussaoui', specialty: 'Serrurier', city: 'Rabat', district: 'Agdal', rating: 4.9, reviews: 33, missions: 78, price: 200, status: 'online', badge: 'top', color: '#374151', skills: ['Urgence','Blindage','Coffre'], exp: 15 },
  { id: 8, name: 'Nadia Lamrani', specialty: 'Agent de Nettoyage', city: 'Marrakech', district: 'Hivernage', rating: 4.8, reviews: 201, missions: 512, price: 70, status: 'offline', badge: 'verified', color: '#0284c7', skills: ['Ménage','Vitres','Post-travaux'], exp: 6 },
];

const REVIEWS = [
  { name: 'Mohamed K.', city: 'Casablanca', text: 'Service impeccable ! Le technicien est arrivé dans l\'heure et a résolu mon problème d\'électricité très rapidement. Je recommande vivement TechMaroc.', rating: 5, service: 'Électricien', color: '#f59e0b' },
  { name: 'Asmaa B.', city: 'Rabat', text: 'Excellent service de réparation de téléphone. Mon écran iPhone a été remplacé en 30 minutes, qualité parfaite. Prix très raisonnable.', rating: 5, service: 'Réparateur Téléphone', color: '#059669' },
  { name: 'Karim F.', city: 'Marrakech', text: 'Plombier très professionnel, ponctuel et propre dans son travail. A réglé ma fuite en moins d\'une heure. Très satisfait !', rating: 5, service: 'Plombier', color: '#0ea5e9' },
  { name: 'Salma H.', city: 'Fès', text: 'Installation clim parfaite. L\'équipe était efficace et respectueuse. La plateforme TechMaroc est vraiment pratique pour trouver des professionnels.', rating: 4, service: 'Climatisation', color: '#06b6d4' },
  { name: 'Youssef M.', city: 'Casablanca', text: 'Mon ordinateur était complètement bloqué, le technicien l\'a réparé en 2h. Très content du résultat. Je referai appel à TechMaroc sans hésiter.', rating: 5, service: 'Réparateur Ordinateur', color: '#1e3a8a' },
  { name: 'Hind R.', city: 'Tanger', text: 'Peinture intérieure de mon appartement, travail soigné et finitions parfaites. Tarif honnête et délai respecté. Bravo !', rating: 5, service: 'Peintre', color: '#a855f7' },
];

// ====== APP STATE ======
const state = {
  theme: localStorage.getItem('tm_theme') || 'dark',
  favorites: JSON.parse(localStorage.getItem('tm_favorites') || '[]'),
  bookings: JSON.parse(localStorage.getItem('tm_bookings') || '[]'),
  messages: JSON.parse(localStorage.getItem('tm_messages') || '[]'),
  currentTech: null,
  reviewsIndex: 0,
  fabOpen: false,
  statsAnimated: false,
};

// ====== INIT ======
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initTheme();
  initParticles();
  initNavbar();
  renderCategories();
  renderTechnicians('all');
  renderReviews();
  initScrollReveal();
  initCounters();
  initSearch();
  initDatePicker();
  initLoaderParticles();
});

// ====== LOADER ======
function initLoader() {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }, 2400);
  document.body.style.overflow = 'hidden';
}

function initLoaderParticles() {
  const container = document.getElementById('loaderParticles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position:absolute;
      width:${Math.random()*4+2}px;
      height:${Math.random()*4+2}px;
      border-radius:50%;
      background:rgba(0,102,255,${Math.random()*0.5+0.1});
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      animation: floatP ${Math.random()*4+4}s ease-in-out infinite;
      animation-delay: ${Math.random()*4}s;
    `;
    container.appendChild(p);
  }
  if (!document.getElementById('loaderParticleStyle')) {
    const s = document.createElement('style');
    s.id = 'loaderParticleStyle';
    s.textContent = '@keyframes floatP { 0%,100%{transform:translate(0,0)} 50%{transform:translate('+
      (Math.random()*40-20)+'px,'+(-Math.random()*60-20)+'px)} }';
    document.head.appendChild(s);
  }
}

// ====== PARTICLES ======
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.4 + 0.1,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,102,255,${p.alpha})`;
      ctx.fill();
    });
    // Connect nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,102,255,${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

// ====== THEME ======
function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
}

document.getElementById('themeToggle').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('tm_theme', state.theme);
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
});

function updateThemeIcon() {
  const icon = document.getElementById('themeIcon');
  icon.className = state.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ====== NAVBAR ======
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

// ====== RENDER CATEGORIES ======
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = CATEGORIES.map((cat, i) => `
    <div class="category-card scroll-reveal" style="--delay:${(i % 5) * 0.08}s" onclick="searchByCategory('${cat.name}')">
      <div class="cat-icon" style="background:${cat.color}">
        <i class="${cat.icon}"></i>
      </div>
      <div class="cat-name">${cat.name}</div>
      <div class="cat-desc">${cat.desc}</div>
      <div class="cat-meta">
        <span class="stars">${renderStars(cat.rating)}</span>
        <span>${cat.rating} (${cat.reviews} avis)</span>
      </div>
      <button class="cat-btn">Voir les techniciens</button>
    </div>
  `).join('');

  // Re-observe new elements
  setTimeout(initScrollReveal, 100);
}

function searchByCategory(name) {
  document.getElementById('searchInput').value = name;
  document.querySelector('#techniciens').scrollIntoView({ behavior: 'smooth' });
  filterTechsByName(name);
}

// ====== RENDER TECHNICIANS ======
function renderTechnicians(city = 'all') {
  const grid = document.getElementById('techniciansGrid');
  const filtered = city === 'all' ? TECHNICIANS : TECHNICIANS.filter(t => t.city === city);

  grid.innerHTML = filtered.map(tech => `
    <div class="tech-card" data-id="${tech.id}">
      <div class="tech-card-header">
        <div class="tech-avatar" style="background:${tech.color}">
          ${tech.name.charAt(0)}
          <span class="tech-status ${tech.status}"></span>
        </div>
        <div class="tech-info">
          <h3>${tech.name}</h3>
          <div class="tech-specialty"><i class="fas fa-tools"></i> ${tech.specialty}</div>
          <div class="tech-location"><i class="fas fa-map-marker-alt"></i> ${tech.district}, ${tech.city}</div>
        </div>
        <div class="tech-badge">
          ${tech.badge === 'top' ? '<span class="badge badge-top"><i class="fas fa-star"></i> Top</span>' : ''}
          ${tech.badge === 'new' ? '<span class="badge badge-new"><i class="fas fa-sparkles"></i> Nouveau</span>' : ''}
          ${tech.badge === 'verified' ? '<span class="badge badge-verified"><i class="fas fa-check"></i> Vérifié</span>' : ''}
        </div>
      </div>
      <div class="tech-card-body">
        <div class="tech-rating">
          <span class="rating-stars">${renderStars(tech.rating)}</span>
          <span class="rating-num">${tech.rating}</span>
          <span class="rating-count">(${tech.reviews} avis)</span>
        </div>
        <div class="tech-skills">
          ${tech.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
        </div>
        <div class="tech-stats">
          <span class="tech-stat"><i class="fas fa-briefcase"></i> ${tech.missions} missions</span>
          <span class="tech-stat"><i class="fas fa-clock"></i> ${tech.exp} ans exp.</span>
          <span class="tech-stat"><i class="fas fa-circle" style="color:${tech.status === 'online' ? '#10b981' : '#6b7280'}; font-size:0.5rem"></i> ${tech.status === 'online' ? 'En ligne' : 'Hors ligne'}</span>
        </div>
      </div>
      <div class="tech-card-footer">
        <div class="tech-price">${tech.price} MAD <span>/ heure</span></div>
        <div class="tech-actions">
          <button class="btn-icon ${isFavorite(tech.id) ? 'active' : ''}" onclick="toggleFavorite(${tech.id},this)" title="Ajouter aux favoris">
            <i class="${isFavorite(tech.id) ? 'fas' : 'far'} fa-heart" style="${isFavorite(tech.id) ? 'color:#ef4444' : ''}"></i>
          </button>
          <button class="btn-icon chat" onclick="openChat(${tech.id})" title="Envoyer un message"><i class="fas fa-comment"></i></button>
          <button class="btn-sm" onclick="openTechProfile(${tech.id})">Voir profil</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterTechs(city, btn) {
  document.querySelectorAll('.tf').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTechnicians(city);
}

function filterTechsByName(name) {
  const grid = document.getElementById('techniciansGrid');
  const filtered = TECHNICIANS.filter(t => t.specialty === name);
  if (filtered.length === 0) { renderTechnicians('all'); return; }
  
  grid.innerHTML = filtered.map(tech => `
    <div class="tech-card">
      <div class="tech-card-header">
        <div class="tech-avatar" style="background:${tech.color}">${tech.name.charAt(0)}</div>
        <div class="tech-info">
          <h3>${tech.name}</h3>
          <div class="tech-specialty">${tech.specialty}</div>
          <div class="tech-location"><i class="fas fa-map-marker-alt"></i> ${tech.city}</div>
        </div>
      </div>
      <div class="tech-card-body">
        <div class="tech-rating">
          <span class="rating-stars">${renderStars(tech.rating)}</span>
          <span class="rating-num">${tech.rating}</span>
        </div>
      </div>
      <div class="tech-card-footer">
        <div class="tech-price">${tech.price} MAD<span>/h</span></div>
        <button class="btn-sm" onclick="openTechProfile(${tech.id})">Voir profil</button>
      </div>
    </div>
  `).join('');
}

// ====== RENDER REVIEWS ======
function renderReviews() {
  const track = document.getElementById('reviewsTrack');
  const dots = document.getElementById('sliderDots');

  track.innerHTML = REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="review-avatar" style="background:${r.color}">${r.name.charAt(0)}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-city"><i class="fas fa-map-marker-alt"></i> ${r.city}</div>
        </div>
      </div>
      <div class="review-stars">${renderStars(r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-service"><i class="fas fa-tools"></i> ${r.service}</div>
    </div>
  `).join('');

  dots.innerHTML = REVIEWS.map((_, i) => `<div class="dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></div>`).join('');
  updateSlider();
}

function updateSlider() {
  const track = document.getElementById('reviewsTrack');
  const cards = track.querySelectorAll('.review-card');
  const cardW = cards[0] ? cards[0].offsetWidth + 24 : 0;
  const perView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  const max = Math.max(0, REVIEWS.length - perView);
  state.reviewsIndex = Math.min(state.reviewsIndex, max);
  track.style.transform = `translateX(-${state.reviewsIndex * cardW}px)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === state.reviewsIndex));
}

function slideReviews(dir) {
  const perView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  const max = Math.max(0, REVIEWS.length - perView);
  state.reviewsIndex = Math.max(0, Math.min(max, state.reviewsIndex + dir));
  updateSlider();
}

function goToSlide(i) { state.reviewsIndex = i; updateSlider(); }
window.addEventListener('resize', updateSlider);

// ====== SCROLL REVEAL ======
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
}

// ====== COUNTERS ======
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !state.statsAnimated) {
      state.statsAnimated = true;
      document.querySelectorAll('.stat-number').forEach(el => {
        const target = parseInt(el.dataset.target);
        animateCounter(el, 0, target, 2000);
      });
    }
  }, { threshold: 0.5 });

  const stats = document.querySelector('.hero-stats');
  if (stats) observer.observe(stats);
}

function animateCounter(el, start, end, duration) {
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (end - start) * eased);
    el.textContent = current >= 1000 ? (current / 1000).toFixed(1) + 'k' : current;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = end >= 1000 ? (end / 1000).toFixed(0) + 'k' : end;
  }
  requestAnimationFrame(update);
}

// ====== SEARCH ======
function initSearch() {
  const input = document.getElementById('searchInput');
  const suggestions = document.getElementById('searchSuggestions');
  const all = [...CATEGORIES.map(c => ({ name: c.name, icon: c.icon, type: 'category' }))];

  input.addEventListener('input', () => {
    const val = input.value.trim().toLowerCase();
    if (!val) { suggestions.style.display = 'none'; return; }
    const matches = all.filter(x => x.name.toLowerCase().includes(val));
    if (!matches.length) { suggestions.style.display = 'none'; return; }
    suggestions.innerHTML = matches.slice(0, 6).map(m => `
      <div class="suggestion-item" onclick="quickSearch('${m.name}')">
        <i class="${m.icon}"></i> ${m.name}
      </div>
    `).join('');
    suggestions.style.display = 'block';
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-field')) suggestions.style.display = 'none';
  });
}

function performSearch() {
  const q = document.getElementById('searchInput').value.trim();
  const loc = document.getElementById('locationInput').value.trim();
  if (q) { showToast(`Recherche : "${q}" ${loc ? 'à ' + loc : ''}`, 'info'); }
  document.querySelector('#techniciens').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('searchSuggestions').style.display = 'none';
}

function quickSearch(name) {
  document.getElementById('searchInput').value = name;
  document.getElementById('searchSuggestions').style.display = 'none';
  searchByCategory(name);
}

function searchOnMap() {
  const val = document.getElementById('mapSearch').value;
  if (val) showToast(`Recherche sur la carte : "${val}"`);
}

// ====== GEOLOCATION ======
document.getElementById('locateBtn').addEventListener('click', () => {
  if (!navigator.geolocation) { showToast('Géolocalisation non supportée', 'error'); return; }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      document.getElementById('locationInput').value = 'Position détectée';
      showToast('Position détectée avec succès !');
    },
    () => showToast('Impossible d\'accéder à votre position', 'error')
  );
});

function filterMap(type, btn) {
  document.querySelectorAll('.map-filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  showToast(`Filtre carte : ${type === 'all' ? 'Tous les techniciens' : type === 'available' ? 'Disponibles' : 'Top notés'}`);
}

// ====== DATE PICKER ======
function initDatePicker() {
  const dateInput = document.getElementById('bookDate');
  if (dateInput) {
    const today = new Date();
    dateInput.min = today.toISOString().split('T')[0];
    const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
    dateInput.value = tomorrow.toISOString().split('T')[0];
  }
}

// ====== MODALS ======
function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('open');
  requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('visible')));
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('visible');
  setTimeout(() => { modal.classList.remove('open'); document.body.style.overflow = ''; }, 300);
}

function switchModal(fromId, toId) {
  closeModal(fromId);
  setTimeout(() => openModal(toId), 350);
}

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});

// ====== AUTH ======
function handleLogin(e) {
  e.preventDefault();
  showToast('Connexion réussie ! Bienvenue sur TechMaroc.');
  closeModal('loginModal');
  setTimeout(() => openModal('dashboardModal'), 400);
}

function handleRegister(e) {
  e.preventDefault();
  showToast('Compte créé avec succès ! Bienvenue !');
  closeModal('registerModal');
}

function handleTechRegister(e) {
  e.preventDefault();
  showToast('Candidature envoyée ! Nous vous contacterons sous 24h.');
  closeModal('techRegisterModal');
}

function switchTab(type, context) { /* tab logic */ }

// ====== PASSWORD TOGGLE ======
function togglePass(id) {
  const input = document.getElementById(id);
  const btn = input.nextElementSibling.querySelector('i');
  if (input.type === 'password') { input.type = 'text'; btn.className = 'fas fa-eye-slash'; }
  else { input.type = 'password'; btn.className = 'fas fa-eye'; }
}

// Password strength
document.getElementById('regPass')?.addEventListener('input', function() {
  const bar = document.getElementById('passStrength');
  const v = this.value;
  let score = 0;
  if (v.length >= 8) score++;
  if (/[A-Z]/.test(v)) score++;
  if (/[0-9]/.test(v)) score++;
  if (/[^A-Za-z0-9]/.test(v)) score++;
  const colors = ['#ef4444','#f59e0b','#10b981','#0066ff'];
  const widths = ['25%','50%','75%','100%'];
  bar.style.background = colors[score - 1] || 'transparent';
  bar.style.width = widths[score - 1] || '0';
});

// ====== MULTI-STEP FORM ======
function nextStep(n) {
  const current = document.querySelector('.form-step.active');
  const next = document.getElementById(`techStep${n}`);
  const steps = document.querySelectorAll('.prog-step');
  current.classList.remove('active');
  next.classList.add('active');
  steps[n - 2]?.classList.add('done');
  steps[n - 1]?.classList.add('active');
}

function prevStep(n) {
  const current = document.querySelector('.form-step.active');
  const prev = document.getElementById(`techStep${n}`);
  const steps = document.querySelectorAll('.prog-step');
  current.classList.remove('active');
  prev.classList.add('active');
  steps[n]?.classList.remove('active', 'done');
}

// ====== FILE UPLOAD ======
function triggerUpload(id) { document.getElementById(id)?.click(); }

function previewFile(input, zoneId) {
  const zone = document.getElementById(zoneId);
  if (!zone) return;
  const file = input.files[0];
  if (!file) return;
  if (file.type.startsWith('image/')) {
    const reader = new FileReader();
    reader.onload = (e) => {
      zone.style.backgroundImage = `url(${e.target.result})`;
      zone.style.backgroundSize = 'cover';
      zone.style.backgroundPosition = 'center';
      zone.querySelector('p').textContent = file.name;
      zone.querySelector('span').textContent = 'Cliquez pour changer';
    };
    reader.readAsDataURL(file);
  } else {
    zone.querySelector('p').textContent = file.name;
    zone.querySelector('span').textContent = 'Fichier chargé ✓';
  }
}

// ====== FAVORITES ======
function isFavorite(id) { return state.favorites.includes(id); }

function toggleFavorite(id, btn) {
  const idx = state.favorites.indexOf(id);
  const icon = btn.querySelector('i');
  if (idx === -1) {
    state.favorites.push(id);
    icon.className = 'fas fa-heart';
    icon.style.color = '#ef4444';
    showToast('Ajouté aux favoris !');
  } else {
    state.favorites.splice(idx, 1);
    icon.className = 'far fa-heart';
    icon.style.color = '';
    showToast('Retiré des favoris');
  }
  localStorage.setItem('tm_favorites', JSON.stringify(state.favorites));
}

// ====== TECH PROFILE ======
function openTechProfile(id) {
  const tech = TECHNICIANS.find(t => t.id === id);
  if (!tech) return;
  state.currentTech = tech;

  const content = document.getElementById('techProfileContent');
  content.innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar-lg" style="background:${tech.color}">${tech.name.charAt(0)}</div>
      <div class="profile-meta">
        <h2>${tech.name}</h2>
        <div class="tech-specialty" style="font-size:1rem;margin-bottom:8px"><i class="fas fa-tools"></i> ${tech.specialty}</div>
        <div class="tech-rating" style="margin-bottom:8px">
          <span class="rating-stars">${renderStars(tech.rating)}</span>
          <span class="rating-num">${tech.rating}/5</span>
          <span class="rating-count">(${tech.reviews} avis)</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <span class="badge badge-verified"><i class="fas fa-check"></i> Vérifié</span>
          <span style="font-size:0.82rem;color:var(--text3)"><i class="fas fa-map-marker-alt"></i> ${tech.district}, ${tech.city}</span>
          <span style="font-size:0.82rem;color:${tech.status==='online'?'#10b981':'#6b7280'}">
            <i class="fas fa-circle" style="font-size:0.5rem"></i> ${tech.status === 'online' ? 'En ligne maintenant' : 'Hors ligne'}
          </span>
        </div>
      </div>
    </div>
    <div class="profile-body">
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:2rem">
        <div style="background:var(--surface);border-radius:12px;padding:1rem;text-align:center">
          <div style="font-family:var(--font-head);font-size:1.5rem;font-weight:800">${tech.missions}</div>
          <div style="font-size:0.78rem;color:var(--text3)">Missions</div>
        </div>
        <div style="background:var(--surface);border-radius:12px;padding:1rem;text-align:center">
          <div style="font-family:var(--font-head);font-size:1.5rem;font-weight:800">${tech.exp} ans</div>
          <div style="font-size:0.78rem;color:var(--text3)">Expérience</div>
        </div>
        <div style="background:var(--surface);border-radius:12px;padding:1rem;text-align:center">
          <div style="font-family:var(--font-head);font-size:1.5rem;font-weight:800">${tech.price} MAD</div>
          <div style="font-size:0.78rem;color:var(--text3)">/ heure</div>
        </div>
      </div>
      <div class="profile-section">
        <h3>Compétences</h3>
        <div class="tech-skills">${tech.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}</div>
      </div>
      <div class="profile-section">
        <h3>Disponibilités</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${['Lun','Mar','Mer','Jeu','Ven','Sam'].map(d => `<span style="padding:6px 12px;border-radius:8px;background:rgba(0,102,255,0.1);color:var(--primary);font-size:0.82rem;font-weight:600">${d}</span>`).join('')}
        </div>
      </div>
      <div class="profile-section">
        <h3>Derniers avis clients</h3>
        <div style="display:flex;flex-direction:column;gap:0.8rem">
          <div style="background:var(--surface);border-radius:12px;padding:1rem">
            <div style="font-size:0.85rem;color:var(--gold)">★★★★★</div>
            <p style="font-size:0.85rem;color:var(--text2);margin-top:6px;font-style:italic">"Excellent travail, très professionnel et rapide."</p>
            <div style="font-size:0.75rem;color:var(--text3);margin-top:6px">— Ahmed M., il y a 2 jours</div>
          </div>
          <div style="background:var(--surface);border-radius:12px;padding:1rem">
            <div style="font-size:0.85rem;color:var(--gold)">★★★★★</div>
            <p style="font-size:0.85rem;color:var(--text2);margin-top:6px;font-style:italic">"Ponctuel, efficace et tarif honnête. Je recommande !"</p>
            <div style="font-size:0.75rem;color:var(--text3);margin-top:6px">— Karima B., il y a 5 jours</div>
          </div>
        </div>
      </div>
      <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:1.5rem">
        <button class="btn-primary" style="flex:1" onclick="openBookingFor(${tech.id})">
          <i class="fas fa-calendar-plus"></i> Réserver maintenant
        </button>
        <button class="btn-ghost" onclick="closeModal('techProfileModal');openChat(${tech.id})">
          <i class="fas fa-comment"></i> Envoyer un message
        </button>
      </div>
    </div>
  `;
  openModal('techProfileModal');
}

// ====== BOOKING ======
function openBookingFor(techId) {
  const tech = TECHNICIANS.find(t => t.id === techId);
  if (!tech) return;
  state.currentTech = tech;
  document.getElementById('bookingTechName').textContent = `Réserver avec ${tech.name} — ${tech.specialty}`;
  closeModal('techProfileModal');
  setTimeout(() => openModal('bookingModal'), 350);
}

function handleBooking(e) {
  e.preventDefault();
  const date = document.getElementById('bookDate').value;
  const time = document.getElementById('bookTime').value;
  const booking = {
    id: Date.now(),
    techId: state.currentTech?.id,
    techName: state.currentTech?.name,
    specialty: state.currentTech?.specialty,
    date, time, status: 'confirmed', createdAt: new Date().toISOString()
  };
  state.bookings.push(booking);
  localStorage.setItem('tm_bookings', JSON.stringify(state.bookings));
  closeModal('bookingModal');
  showToast(`Réservation confirmée avec ${booking.techName} le ${date} à ${time} !`);
  renderDashboard();
}

// ====== CHAT ======
function openChat(techId) {
  const tech = TECHNICIANS.find(t => t.id === techId);
  if (!tech) return;
  state.currentTech = tech;
  document.getElementById('chatName').textContent = tech.name;
  document.getElementById('chatAvatar').textContent = tech.name.charAt(0);
  document.getElementById('chatAvatar').style.background = tech.color;

  const messages = document.getElementById('chatMessages');
  messages.innerHTML = `
    <div class="chat-msg received">
      <div class="msg-bubble">Bonjour ! Je suis ${tech.name}, comment puis-je vous aider ?</div>
      <div class="msg-time">Il y a 2 min</div>
    </div>
  `;
  openModal('chatModal');
}

function handleChatKey(e) { if (e.key === 'Enter') sendChatMessage(); }

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  const messages = document.getElementById('chatMessages');
  const time = new Date().toLocaleTimeString('fr-MA', { hour: '2-digit', minute: '2-digit' });

  messages.innerHTML += `
    <div class="chat-msg sent">
      <div class="msg-bubble">${escapeHtml(text)}</div>
      <div class="msg-time">${time}</div>
    </div>
  `;
  input.value = '';
  messages.scrollTop = messages.scrollHeight;

  // Auto reply
  setTimeout(() => {
    const replies = [
      'Je serai disponible demain matin !',
      'Bien reçu, je prends note.',
      'D\'accord, je peux passer dans l\'heure.',
      'Quel est votre adresse exacte ?',
      'Parfait, nous sommes d\'accord !',
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    messages.innerHTML += `
      <div class="chat-msg received">
        <div class="msg-bubble">${reply}</div>
        <div class="msg-time">${new Date().toLocaleTimeString('fr-MA', { hour: '2-digit', minute: '2-digit' })}</div>
      </div>
    `;
    messages.scrollTop = messages.scrollHeight;
  }, 1500);
}

// ====== DASHBOARD ======
function renderDashboard() {
  const upcoming = document.getElementById('upcomingList');
  if (!upcoming) return;
  const colors = { confirmed: '#10b981', pending: '#f59e0b', done: '#0066ff' };
  upcoming.innerHTML = state.bookings.slice(-3).reverse().map(b => `
    <div class="upcoming-item">
      <span class="upcoming-dot" style="background:${colors[b.status] || '#0066ff'}"></span>
      <div class="upcoming-info">
        <div class="upcoming-title">${b.specialty} — ${b.techName}</div>
        <div class="upcoming-meta">${b.date} à ${b.time}</div>
      </div>
      <span class="upcoming-status" style="background:${colors[b.status]}20;color:${colors[b.status]}">
        ${b.status === 'confirmed' ? 'Confirmé' : b.status === 'pending' ? 'En attente' : 'Terminé'}
      </span>
    </div>
  `).join('') || '<p style="color:var(--text3);font-size:0.9rem">Aucune réservation pour le moment.</p>';

  const bookingsList = document.getElementById('bookingsList');
  if (bookingsList) {
    bookingsList.innerHTML = state.bookings.length ? state.bookings.map(b => `
      <div class="upcoming-item">
        <span class="upcoming-dot" style="background:#0066ff"></span>
        <div class="upcoming-info">
          <div class="upcoming-title">${b.specialty} — ${b.techName}</div>
          <div class="upcoming-meta">${b.date} à ${b.time}</div>
        </div>
        <span class="upcoming-status" style="background:rgba(16,185,129,0.1);color:#10b981">Confirmé</span>
      </div>
    `).join('') : '<p style="color:var(--text3);font-size:0.9rem">Aucune réservation.</p>';
  }

  const favList = document.getElementById('favoritesList');
  if (favList) {
    const favTechs = TECHNICIANS.filter(t => state.favorites.includes(t.id));
    favList.innerHTML = favTechs.length ? favTechs.map(t => `
      <div class="upcoming-item">
        <div class="tech-avatar" style="background:${t.color};width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700">${t.name.charAt(0)}</div>
        <div class="upcoming-info">
          <div class="upcoming-title">${t.name}</div>
          <div class="upcoming-meta">${t.specialty} — ${t.city}</div>
        </div>
        <button class="btn-sm" onclick="openTechProfile(${t.id});closeModal('dashboardModal')">Voir</button>
      </div>
    `).join('') : '<p style="color:var(--text3);font-size:0.9rem">Aucun favori.</p>';
  }
}

function showDashTab(name, btn) {
  document.querySelectorAll('.dash-item').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(`tab-${name}`)?.classList.add('active');
  renderDashboard();
}

// Override openModal to also render dashboard
const _openModal = openModal;
window.openModal = function(id) {
  _openModal(id);
  if (id === 'dashboardModal') renderDashboard();
};

// ====== FAB ======
function toggleFab() {
  state.fabOpen = !state.fabOpen;
  document.getElementById('fabOptions').classList.toggle('open', state.fabOpen);
  document.getElementById('fabIcon').className = state.fabOpen ? 'fas fa-times' : 'fas fa-plus';
}

function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

// ====== TOAST ======
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  toastMsg.textContent = msg;
  toast.style.background = type === 'error' ? '#ef4444' : type === 'info' ? '#0066ff' : '#10b981';
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3500);
}

// ====== UTILITIES ======
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '<i class="fas fa-star"></i>';
  if (half) stars += '<i class="fas fa-star-half-alt"></i>';
  for (let i = full + (half ? 1 : 0); i < 5; i++) stars += '<i class="far fa-star"></i>';
  return stars;
}

function escapeHtml(text) {
  const d = document.createElement('div');
  d.textContent = text;
  return d.innerHTML;
}

// ====== KEYBOARD ESC ======
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => closeModal(m.id));
  }
});

// ====== SCROLL EVENTS ======
window.addEventListener('scroll', () => {
  // Parallax for hero
  const hero = document.querySelector('.hero-bg');
  if (hero) hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;
});

// ====== RE-OBSERVE AFTER RENDER ======
setTimeout(initScrollReveal, 500);

// ====== SMOOTH ANCHOR LINKS ======
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

console.log('%c TechMaroc Platform v1.0 ', 'background:#0066ff;color:#fff;font-size:16px;padding:8px 16px;border-radius:8px;font-weight:bold');
console.log('%c Built with ❤ in Morocco ', 'color:#0066ff;font-size:12px');