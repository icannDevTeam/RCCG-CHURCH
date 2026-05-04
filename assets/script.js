// ============================================
//  RCCG City of David Jakarta — site script
// ============================================

// ===== Site config =====
const SITE = {
  name: 'City of David',
  sub: 'Jakarta · Indonesia',
  logo: 'image/logo.jpg',
  email: 'hello@rccgcityofdavid.id',
  website: 'https://rccgcityofdavid.id',
  youtube: 'https://www.youtube.com/@rccgcityofdavidjakartaindo655',
  instagram: 'https://instagram.com/rccgcodindonesia',
  facebook: 'https://facebook.com/rccgcodjakarta.rccgcodjakarta',
  address: 'Happy Puppy Mampang Prapatan,<br>2nd Floor, Jakarta, Indonesia',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Happy+Puppy+Mampang+Prapatan+Jakarta'
};

// ===== YouTube live config (mock-first) =====
// To enable real live data later, paste credentials below and set enabled to true.
const YOUTUBE_CONFIG = {
  apiKey: '',         // ← drop YouTube Data API v3 key here
  channelId: '',      // ← drop UC… channel ID here
  enabled: false      // ← flip to true once both filled
};

// ===== Nav links =====
const NAV = [
  { href: 'index.html',   label: 'Home',    keys: ['', 'index.html'] },
  { href: 'about.html',   label: 'About',   keys: ['about.html'] },
  { href: 'watch.html',   label: 'Watch',   keys: ['watch.html'] },
  { href: 'connect.html', label: 'Connect', keys: ['connect.html'] },
  { href: 'events.html',  label: 'Events',  keys: ['events.html'] },
  { href: 'visit.html',   label: 'Visit',   keys: ['visit.html'] },
  { href: 'give.html',    label: 'Give',    keys: ['give.html'] }
];

function currentPageKey() {
  const path = window.location.pathname.split('/').pop();
  return path || 'index.html';
}

// ===== SVG icons =====
const ICONS = {
  youtube: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
  instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2 0 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c0 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2 0-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c0-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.2 0-3.5 0-4.7.1-1.1 0-1.7.2-2.1.4-.5.2-.9.4-1.2.8-.4.3-.6.7-.8 1.2-.2.4-.3 1-.4 2.1-.1 1.2-.1 1.5-.1 4.7s0 3.5.1 4.7c0 1.1.2 1.7.4 2.1.2.5.4.9.8 1.2.3.4.7.6 1.2.8.4.2 1 .3 2.1.4 1.2.1 1.5.1 4.7.1s3.5 0 4.7-.1c1.1 0 1.7-.2 2.1-.4.5-.2.9-.4 1.2-.8.4-.3.6-.7.8-1.2.2-.4.3-1 .4-2.1.1-1.2.1-1.5.1-4.7s0-3.5-.1-4.7c0-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.2-.3-.4-.7-.6-1.2-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.5-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 8a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2zm6.3-8.2a1.2 1.2 0 1 1-2.3 0 1.2 1.2 0 0 1 2.3 0z"/></svg>',
  facebook: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9V15h-2.5v-3h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.5V12H16l-.4 3h-2.2v6.9A10 10 0 0 0 22 12z"/></svg>'
};

// ===== Render header =====
function renderHeader() {
  const host = document.getElementById('site-header');
  if (!host) return;
  const key = currentPageKey();
  const links = NAV.map(n => {
    const active = n.keys.includes(key) ? ' class="active"' : '';
    return `<a href="${n.href}"${active}>${n.label}</a>`;
  }).join('');

  host.innerHTML = `
    <header class="navbar" id="navbar">
      <div class="nav-inner">
        <a href="index.html" class="brand">
          <img src="${SITE.logo}" alt="${SITE.name} logo" class="brand-mark" />
          <div class="brand-text">
            <span class="brand-title">${SITE.name}</span>
            <span class="brand-sub">${SITE.sub}</span>
          </div>
        </a>
        <nav class="nav-links">${links}</nav>
        <a href="visit.html" class="btn btn-primary nav-cta">Plan a Visit</a>
        <button class="hamburger" id="hamburger" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="mobile-menu" id="mobileMenu">${links}</div>
    </header>
  `;
}

// ===== Render footer =====
function renderFooter() {
  const host = document.getElementById('site-footer');
  if (!host) return;
  host.innerHTML = `
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <a href="index.html" class="brand">
            <img src="${SITE.logo}" alt="${SITE.name} logo" class="brand-mark" />
            <div class="brand-text">
              <span class="brand-title">${SITE.name}</span>
              <span class="brand-sub">${SITE.sub}</span>
            </div>
          </a>
          <p class="footer-blurb">A vibrant worship community committed to sharing the love of Christ, growing in the Word, and impacting lives for God's Kingdom.</p>
          <div class="socials">
            <a href="${SITE.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${ICONS.youtube}</a>
            <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
            <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
          </div>
        </div>
        <div>
          <h5>Explore</h5>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="watch.html">Watch Live</a></li>
            <li><a href="events.html">Events</a></li>
            <li><a href="connect.html">Get Involved</a></li>
          </ul>
        </div>
        <div>
          <h5>Connect</h5>
          <ul>
            <li><a href="visit.html">Plan a Visit</a></li>
            <li><a href="give.html">Give</a></li>
            <li><a href="${SITE.youtube}" target="_blank" rel="noopener">YouTube</a></li>
            <li><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></li>
          </ul>
        </div>
        <div>
          <h5>Visit</h5>
          <p>${SITE.address}</p>
          <p><a href="${SITE.website}" target="_blank" rel="noopener">${SITE.website.replace('https://','')}</a></p>
        </div>
      </div>
      <div class="container footer-bottom">
        <p>© <span id="year"></span> RCCG City of David Jakarta. All rights reserved.</p>
        <p>Built with faith ✦ Jakarta, Indonesia</p>
      </div>
    </footer>
  `;
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

// ===== Wire navbar/menu interactions (after render) =====
function wireNav() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
    mobileMenu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => mobileMenu.classList.remove('open'))
    );
  }
}

// ===== Reveal-on-scroll =====
function wireReveals() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(el => io.observe(el));
}

// ===== Hero typewriter (only on landing page) =====
function wireTypewriter() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.tw');
  if (!targets.length) return;
  if (reduce) {
    targets.forEach(el => { el.textContent = el.dataset.tw || ''; });
    return;
  }
  const caret = document.querySelector('.tw-caret');
  const speed = 65;
  function typeOne(el) {
    return new Promise(resolve => {
      const text = el.dataset.tw || '';
      const startDelay = parseInt(el.dataset.twDelay || '0', 10);
      let i = 0;
      setTimeout(function tick() {
        if (caret) el.parentNode.insertBefore(caret, el.nextSibling);
        el.textContent = text.slice(0, i);
        if (i++ <= text.length) setTimeout(tick, speed);
        else resolve();
      }, startDelay);
    });
  }
  (async () => { for (const el of targets) await typeOne(el); })();
}

// ===== Countdown to next Sunday 10:00 AM Jakarta (WIB, UTC+7) =====
function wireCountdown() {
  const host = document.getElementById('countdown');
  if (!host) return;

  function nextSundayJakartaMs() {
    // Jakarta is UTC+7 (no DST). Sunday 10:00 WIB === 03:00 UTC.
    const now = new Date();
    const utcDay = now.getUTCDay();
    const utcHour = now.getUTCHours();
    let daysToSun = (7 - utcDay) % 7;
    if (daysToSun === 0 && utcHour >= 3) daysToSun = 7;
    return Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate() + daysToSun,
      3, 0, 0
    );
  }

  function tick() {
    const diff = nextSundayJakartaMs() - Date.now();
    if (diff <= 0) {
      host.innerHTML = '<span class="cd-live">We\'re live now. Join us!</span>';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    host.innerHTML = `
      <div class="cd-cell"><strong>${d}</strong><span>days</span></div>
      <div class="cd-cell"><strong>${String(h).padStart(2,'0')}</strong><span>hrs</span></div>
      <div class="cd-cell"><strong>${String(m).padStart(2,'0')}</strong><span>min</span></div>
      <div class="cd-cell"><strong>${String(s).padStart(2,'0')}</strong><span>sec</span></div>
    `;
  }
  tick();
  setInterval(tick, 1000);
}

// ===== Mock sermons (used until YouTube API enabled) =====
const MOCK_SERMONS = [
  { id: 'm1', title: 'Walking In Your God-Given Purpose', date: 'Apr 27, 2026', series: 'Sunday Worship',     img: 'image/streaming.jpeg', duration: '52:14' },
  { id: 'm2', title: 'Living By The Spirit',              date: 'Apr 20, 2026', series: 'Word & Spirit',      img: 'image/pastor.jpeg',    duration: '38:05' },
  { id: 'm3', title: 'The Power of Worship',              date: 'Apr 13, 2026', series: 'Faith & Foundations',img: 'image/stream.jpeg',    duration: '42:18' },
  { id: 'm4', title: 'Built For Community',               date: 'Apr 6, 2026',  series: 'Kingdom Culture',    img: 'image/multemedia.jpeg',duration: '46:33' },
  { id: 'm5', title: 'Anchored In Hope',                  date: 'Mar 30, 2026', series: 'Sunday Worship',     img: 'image/streaming.jpeg', duration: '49:02' },
  { id: 'm6', title: 'A Heart That Pleases God',          date: 'Mar 23, 2026', series: 'Sunday Worship',     img: 'image/pastor.jpeg',    duration: '44:51' }
];

function renderSermons(items) {
  const host = document.getElementById('sermon-grid');
  if (!host) return;
  host.innerHTML = items.map(s => `
    <a class="msg-card" href="${SITE.youtube}" target="_blank" rel="noopener">
      <div class="msg-thumb">
        <img src="${s.img}" alt="" loading="lazy">
        ${s.duration ? `<span class="duration">${s.duration}</span>` : ''}
      </div>
      <div class="msg-body">
        <p class="series">${s.series} · ${s.date}</p>
        <h4>${s.title}</h4>
      </div>
    </a>
  `).join('');
}

async function fetchYouTubeData() {
  const cacheKey = 'cod_yt_cache_v1';
  const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
  if (cached && Date.now() - cached.t < 3600000) return cached.data;

  const { apiKey, channelId } = YOUTUBE_CONFIG;
  const liveUrl   = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&eventType=live&type=video&key=${apiKey}`;
  const recentUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&order=date&type=video&maxResults=12&key=${apiKey}`;

  const [liveRes, recentRes] = await Promise.all([fetch(liveUrl), fetch(recentUrl)]);
  const live   = await liveRes.json();
  const recent = await recentRes.json();
  const data = {
    isLive: !!(live.items && live.items.length),
    liveId: live.items?.[0]?.id?.videoId || null,
    sermons: (recent.items || []).map(i => ({
      id: i.id.videoId,
      title: i.snippet.title,
      date: new Date(i.snippet.publishedAt).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' }),
      series: 'Sunday Worship',
      img: i.snippet.thumbnails?.high?.url || i.snippet.thumbnails?.medium?.url || 'image/streaming.jpeg',
      duration: ''
    }))
  };
  localStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), data }));
  return data;
}

async function wireWatchPage() {
  const player = document.getElementById('live-player');
  const badge  = document.getElementById('live-badge');
  const chat   = document.getElementById('live-chat');
  const grid   = document.getElementById('sermon-grid');
  if (!player && !grid) return;

  const setOffline = () => {
    if (badge) {
      badge.className = 'live-badge offline';
      badge.innerHTML = '<span class="dot"></span> Offline · Next service Sunday 10 AM WIB';
    }
    if (player) {
      player.innerHTML = `
        <div class="live-poster">
          <img src="image/streaming.jpeg" alt="">
          <div class="live-poster-inner">
            <div class="live-poster-eyebrow">Sunday Worship Service</div>
            <h3>We'll be live this Sunday at 10:00 AM (WIB)</h3>
            <p>Watch any past sermon below, or set a reminder to join us live.</p>
            <a href="${SITE.youtube}" target="_blank" rel="noopener" class="btn btn-primary">Watch on YouTube</a>
          </div>
        </div>`;
    }
    if (chat) {
      chat.innerHTML = `
        <div class="chat-placeholder">
          <h4>Live chat</h4>
          <p>Live chat opens automatically when we go live on Sunday morning.</p>
        </div>`;
    }
  };

  const setLive = (videoId) => {
    if (badge) {
      badge.className = 'live-badge live';
      badge.innerHTML = '<span class="dot"></span> LIVE NOW';
    }
    if (player) {
      player.innerHTML = `
        <div class="live-frame">
          <iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1" title="Live service"
            allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
        </div>`;
    }
    if (chat) {
      const host = window.location.hostname || 'localhost';
      chat.innerHTML = `<iframe src="https://www.youtube.com/live_chat?v=${videoId}&embed_domain=${host}" title="Live chat"></iframe>`;
    }
  };

  if (!YOUTUBE_CONFIG.enabled || !YOUTUBE_CONFIG.apiKey || !YOUTUBE_CONFIG.channelId) {
    setOffline();
    renderSermons(MOCK_SERMONS);
    return;
  }

  try {
    const data = await fetchYouTubeData();
    if (data.isLive && data.liveId) setLive(data.liveId);
    else setOffline();
    renderSermons(data.sermons.length ? data.sermons : MOCK_SERMONS);
  } catch (err) {
    console.warn('YouTube fetch failed, falling back to mock:', err);
    setOffline();
    renderSermons(MOCK_SERMONS);
  }
}

// ===== FAQ accordion =====
function wireFaq() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => item.classList.toggle('open'));
  });
}

// ===== Copy-to-clipboard =====
function wireCopy() {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        const orig = btn.textContent;
        btn.textContent = 'Copied ✓';
        setTimeout(() => btn.textContent = orig, 1600);
      } catch (e) { /* noop */ }
    });
  });
}

// ===== Boot =====
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  wireNav();
  wireScrollProgress();
  wireReveals();
  wireParallax();
  wireTypewriter();
  wireCountdown();
  wireWatchPage();
  wireFaq();
  wireCopy();
  wireCounters();
  wireVerseRotator();
  wireTilt();
});

// ===== Scroll progress bar =====
function wireScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);
  const update = () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    bar.style.transform = `scaleX(${Math.max(0, Math.min(1, scrolled))})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ===== Parallax for page-hero backgrounds =====
function wireParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layers = document.querySelectorAll('.page-hero-bg');
  if (!layers.length) return;
  let ticking = false;
  const update = () => {
    layers.forEach(el => {
      const rect = el.getBoundingClientRect();
      const offset = Math.max(-200, Math.min(200, rect.top * -0.25));
      el.style.transform = `translate3d(0, ${offset}px, 0) scale(1.12)`;
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

// ===== Animated stat counters =====
function wireCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const animate = (el) => {
    const end = parseInt(el.dataset.counter, 10) || 0;
    const dur = 1600;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  counters.forEach(el => io.observe(el));
}

// ===== Verse rotator (give page) =====
function wireVerseRotator() {
  const rotator = document.querySelector('[data-verse-rotator]');
  if (!rotator) return;
  const slides = rotator.querySelectorAll('.verse-slide');
  if (slides.length < 2) return;
  let i = 0;
  slides[0].classList.add('active');
  setInterval(() => {
    slides[i].classList.remove('active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('active');
  }, 5500);
}

// ===== Subtle 3D tilt on cards =====
function wireTilt() {
  if (window.matchMedia('(hover: none)').matches) return;
  const cards = document.querySelectorAll('[data-tilt]');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${y * -6}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

