/* ============================================================
   SANI MOTORS — Interactive Motion & Frosted Glass UI Engine
   ============================================================ */

(function () {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';

  function injectAmbientAndCurtain() {
    if (!document.querySelector('.ambient-canvas')) {
      const ambient = document.createElement('div');
      ambient.className = 'ambient-canvas';
      ambient.innerHTML = `
        <div class="ambient-orb ambient-orb--gold"></div>
        <div class="ambient-orb ambient-orb--ice"></div>
        <div class="ambient-orb ambient-orb--warm"></div>
      `;
      document.body.prepend(ambient);
    }

    if (!document.querySelector('.page-curtain')) {
      const curtain = document.createElement('div');
      curtain.className = 'page-curtain';
      curtain.innerHTML = `<div class="curtain-brand">SANI MOTORS</div>`;
      document.body.appendChild(curtain);
      requestAnimationFrame(() => {
        setTimeout(() => curtain.classList.add('is-hidden'), 120);
      });
    }
  }

  function injectNavigation() {
    const primaryLinks = [
      { href: 'index.html', label: 'Ana Sayfa' },
      { href: 'vitrin.html', label: 'Vitrin' },
      { href: 'ekspertiz.html', label: 'Ekspertiz' },
      { href: 'karsilastir.html', label: 'Karşılaştır' },
      { href: 'finansman.html', label: 'Finansman' },
      { href: 'takas.html', label: 'Takas' }
    ];

    const header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML = `
      <nav class="nav-bar" aria-label="Ana Navigasyon">
        <a href="index.html" class="brand-mark">
          <span class="brand-emblem">S</span>
          <span>SANI MOTORS</span>
        </a>
        <div class="nav-links">
          ${primaryLinks.map(l => `
            <a href="${l.href}" class="nav-link ${currentFile === l.href ? 'is-active' : ''}">${l.label}</a>
          `).join('')}
        </div>
        <div class="nav-actions">
          <a href="iletisim.html" class="btn btn--primary btn--sm nav-cta-desktop">VIP Randevu</a>
          <button type="button" class="nav-menu-btn" id="openMegaMenuBtn" aria-label="Tüm 10 sayfayı aç">
            <span class="nav-menu-icon"><span></span><span></span></span>
            <span>10 Sayfa</span>
          </button>
        </div>
      </nav>
    `;

    const mega = document.createElement('div');
    mega.className = 'mega-menu';
    mega.id = 'megaMenu';
    const pages = window.SANI_PAGES || [];
    mega.innerHTML = `
      <div class="mega-menu-inner">
        <div class="mega-menu-top">
          <div>
            <span class="eyebrow">Showroom Rehberi</span>
            <h2 class="section-title" style="margin-top: 10px;">Tüm 10 Deneyim Sayfası</h2>
          </div>
          <button type="button" class="mega-menu-close" id="closeMegaMenuBtn" aria-label="Menüyü kapat">×</button>
        </div>
        <div class="mega-menu-grid">
          ${pages.map(p => `
            <a href="${p.href}" class="mega-card glass-shimmer ${currentFile === p.href ? 'is-active' : ''}">
              <span class="mega-card-num">SAYFA ${p.num}</span>
              <div>
                <div class="mega-card-title">${p.title}</div>
                <div class="mega-card-desc">${p.desc}</div>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    `;

    document.body.prepend(mega);
    document.body.prepend(header);

    const openBtn = document.getElementById('openMegaMenuBtn');
    const closeBtn = document.getElementById('closeMegaMenuBtn');
    openBtn.addEventListener('click', () => mega.classList.add('is-open'));
    closeBtn.addEventListener('click', () => mega.classList.remove('is-open'));
    mega.addEventListener('click', (e) => {
      if (e.target === mega) mega.classList.remove('is-open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') mega.classList.remove('is-open');
    });

    window.addEventListener('scroll', () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  function injectFooter() {
    const shell = document.querySelector('.page-shell');
    if (!shell || document.querySelector('.site-footer')) return;

    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <a href="index.html" class="brand-mark" style="margin-bottom: 18px;">
              <span class="brand-emblem">S</span>
              <span>SANI MOTORS</span>
            </a>
            <p style="color: var(--text-secondary); font-size: 0.9rem; max-width: 34ch;">
              İstanbul'un seçkin koleksiyon ve süperspor otomobil galerisi. Şeffaf ekspertiz, buzlu cam showroom mimarisi ve özel teslimat deneyimi.
            </p>
          </div>
          <div class="footer-col">
            <h4>Koleksiyon</h4>
            <div class="footer-links">
              <a href="index.html">Ana Sayfa</a>
              <a href="vitrin.html">İnteraktif Vitrin</a>
              <a href="arac-detay.html">Araç Detayı</a>
              <a href="satis-arsivi.html">Satılanlar Arşivi</a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Araç & Finans</h4>
            <div class="footer-links">
              <a href="ekspertiz.html">Ekspertiz Şeması</a>
              <a href="karsilastir.html">Araç Karşılaştır</a>
              <a href="finansman.html">Finansman Simülatörü</a>
              <a href="takas.html">Takas & Değerleme</a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Kurumsal</h4>
            <div class="footer-links">
              <a href="hakkimizda.html">Hakkımızda</a>
              <a href="iletisim.html">VIP Randevu</a>
              <a href="tel:+902125550190">+90 212 555 01 90</a>
              <a href="mailto:vip@sanimotors.com.tr">vip@sanimotors.com.tr</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Sani Motors Otomotiv A.Ş. Tüm hakları saklıdır.</span>
          <span class="mono">NİŞANTAŞI • ETİLER GLASS LOUNGE</span>
        </div>
      </div>
    `;
    shell.appendChild(footer);
  }

  function initSpotlightAndTilt() {
    document.addEventListener('pointermove', (e) => {
      const panels = document.querySelectorAll('.glass-panel');
      for (const panel of panels) {
        const rect = panel.getBoundingClientRect();
        if (
          e.clientX >= rect.left - 80 &&
          e.clientX <= rect.right + 80 &&
          e.clientY >= rect.top - 80 &&
          e.clientY <= rect.bottom + 80
        ) {
          panel.style.setProperty('--mx', `${e.clientX - rect.left}px`);
          panel.style.setProperty('--my', `${e.clientY - rect.top}px`);
        }
      }
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
      const card = e.target.closest('.tilt-card');
      if (!card) return;
      const onMove = (ev) => {
        const rect = card.getBoundingClientRect();
        const x = (ev.clientX - rect.left) / rect.width - 0.5;
        const y = (ev.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${(-y * 5.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg) translateY(-4px)`;
      };
      const onLeave = () => {
        card.style.transform = '';
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerleave', onLeave);
      };
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerleave', onLeave);
    });
  }

  function initScrollReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const start = performance.now();
        const dur = 1400;
        const step = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = (target * eased).toFixed(decimals);
          el.textContent = `${prefix}${Number(val).toLocaleString('tr-TR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.unobserve(el);
      }
    }, { threshold: 0.35 });
    counters.forEach(c => io.observe(c));
  }

  function initPageTransitions() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:') || link.target === '_blank') return;
      e.preventDefault();
      const curtain = document.querySelector('.page-curtain');
      if (curtain) {
        curtain.classList.remove('is-hidden');
        setTimeout(() => { window.location.href = href; }, 220);
      } else {
        window.location.href = href;
      }
    });
  }

  window.showToast = function (message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('is-show'), 3600);
  };

  window.openQuickView = function (vehicleId) {
    const v = (window.SANI_VEHICLES || []).find(item => item.id === vehicleId);
    if (!v) return;
    let backdrop = document.getElementById('quickViewBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop';
      backdrop.id = 'quickViewBackdrop';
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('is-open');
      });
    }
    backdrop.innerHTML = `
      <div class="modal-box glass-panel glass-panel--strong">
        <div style="position: relative; aspect-ratio: 16/8; overflow: hidden;">
          <img src="${v.image}" alt="${v.brand} ${v.model}" style="width:100%; height:100%; object-fit:cover;">
          <button type="button" id="closeQuickView" class="mega-menu-close" style="position:absolute; top:16px; right:16px; width:40px; height:40px;">×</button>
          <span class="tag tag--gold" style="position:absolute; top:16px; left:16px;">${v.badge}</span>
        </div>
        <div style="padding: 28px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
            <div>
              <div class="vehicle-card-brand">${v.brand} • ${v.year}</div>
              <h3 style="font-size:1.75rem; font-weight:600; margin-top:4px;">${v.model}</h3>
            </div>
            <div class="vehicle-price" style="font-size:1.45rem;">${window.formatTRY(v.price)}<small>KDV Dahil Tahmini</small></div>
          </div>
          <p style="color:var(--text-secondary); margin-top:14px;">${v.summary}</p>
          <div class="hero-spotlight-specs" style="margin-top:20px;">
            <div><div class="spec-mini-label">Güç</div><div class="spec-mini-value">${v.hp} HP</div></div>
            <div><div class="spec-mini-label">0-100 km/s</div><div class="spec-mini-value">${v.zeroHundred} sn</div></div>
            <div><div class="spec-mini-label">Kilometre</div><div class="spec-mini-value">${window.formatKM(v.km)}</div></div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:18px;">
            ${v.highlights.map(h => `<span class="tag">${h}</span>`).join('')}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:24px;">
            <a href="arac-detay.html?id=${v.id}" class="btn btn--primary">Detaylı İncele</a>
            <a href="ekspertiz.html?id=${v.id}" class="btn btn--glass">Ekspertiz Raporu</a>
            <a href="finansman.html?price=${v.price}" class="btn btn--glass">Kredi Hesapla</a>
          </div>
        </div>
      </div>
    `;
    document.getElementById('closeQuickView').addEventListener('click', () => backdrop.classList.remove('is-open'));
    requestAnimationFrame(() => backdrop.classList.add('is-open'));
  };

  window.renderVehicleCard = function (v, extraClass = '') {
    return `
      <article class="vehicle-card glass-panel glass-shimmer tilt-card reveal ${extraClass}" onclick="window.location.href='arac-detay.html?id=${v.id}'">
        <div class="vehicle-card-media">
          <img src="${v.image}" alt="${v.brand} ${v.model}" loading="lazy">
          <div class="vehicle-card-overlay">
            <span class="tag tag--gold">${v.badge}</span>
            <span class="tag">${v.year}</span>
          </div>
        </div>
        <div class="vehicle-card-body">
          <div>
            <div class="vehicle-card-brand">${v.brand} • ${v.category}</div>
            <h3 class="vehicle-card-title">${v.model}</h3>
          </div>
          <div class="vehicle-card-meta">
            <span>${v.hp} HP</span>
            <span>•</span>
            <span>${v.zeroHundred} sn</span>
            <span>•</span>
            <span>${window.formatKM(v.km)}</span>
          </div>
          <div class="vehicle-card-footer">
            <div class="vehicle-price">${window.formatTRY(v.price)}<small>${v.location}</small></div>
            <button type="button" class="btn btn--glass btn--sm" onclick="event.stopPropagation(); window.openQuickView('${v.id}')">Hızlı Bakış</button>
          </div>
        </div>
      </article>
    `;
  };

  document.addEventListener('DOMContentLoaded', () => {
    injectAmbientAndCurtain();
    injectNavigation();
    injectFooter();
    initSpotlightAndTilt();
    initScrollReveals();
    initCounters();
    initPageTransitions();
  });
})();
