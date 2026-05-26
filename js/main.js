// ===== গল্পকথা Main JavaScript =====

document.addEventListener('DOMContentLoaded', function () {
  initSearch();
  initMobileMenu();
  renderPage();
  updateReadingProgress();
});

// ===== Search =====
function initSearch() {
  const modal = document.getElementById('searchModal');
  const openBtn = document.getElementById('searchBtn');
  const closeBtn = document.getElementById('searchClose');
  const input = document.getElementById('searchInput');

  if (!modal) return;

  openBtn?.addEventListener('click', () => {
    modal.classList.add('active');
    setTimeout(() => input?.focus(), 100);
  });

  closeBtn?.addEventListener('click', () => modal.classList.remove('active'));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.remove('active');
  });

  document.getElementById('searchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input?.value.trim();
    if (q) {
      window.location.href = `category.html?search=${encodeURIComponent(q)}`;
    }
  });
}

// ===== Mobile Menu =====
function initMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const openBtn = document.getElementById('menuBtn');
  const closeBtn = document.getElementById('menuClose');

  openBtn?.addEventListener('click', () => menu?.classList.add('active'));
  closeBtn?.addEventListener('click', () => menu?.classList.remove('active'));
}

// ===== Page Routing =====
function renderPage() {
  const path = window.location.pathname;
  const page = path.includes('story.html') ? 'story'
    : path.includes('category.html') ? 'category'
    : 'home';

  if (page === 'home') renderHome();
  else if (page === 'story') renderStory();
  else if (page === 'category') renderCategory();
}

// ===== Render Homepage =====
function renderHome() {
  renderFeaturedStory();
  renderHeroSidebar();
  renderStoriesGrid();
  renderSidebar();
}

function renderFeaturedStory() {
  const el = document.getElementById('featuredStory');
  if (!el) return;
  const story = storiesData.find(s => s.featured) || storiesData[0];
  el.innerHTML = `
    <img src="${story.thumbnail}" alt="${story.title}" class="featured-img" loading="lazy" onerror="this.src='https://picsum.photos/seed/${story.id}/600/420'">
    <div class="featured-overlay">
      <div class="featured-meta">
        <span>✍️ ${story.author}</span>
        <span>📖 ${story.readTime}</span>
        <span>👁 ${story.views}</span>
      </div>
      <h2 class="featured-title">${story.title}</h2>
      <p class="featured-excerpt">${story.excerpt}</p>
    </div>
    <span class="featured-badge">⭐ বিশেষ নির্বাচন</span>
  `;
  el.onclick = () => window.location.href = `story.html?id=${story.id}`;
}

function renderHeroSidebar() {
  const el = document.getElementById('heroSidebar');
  if (!el) return;
  const stories = storiesData.filter(s => s.featured).slice(0, 3);
  el.innerHTML = stories.map(s => `
    <div class="hero-sidebar-story" onclick="window.location.href='story.html?id=${s.id}'">
      <img src="${s.thumbnail}" alt="${s.title}" class="sidebar-story-img" onerror="this.src='https://picsum.photos/seed/${s.id}/90/80'">
      <div class="sidebar-story-info">
        <div class="sidebar-story-cat">${s.category}</div>
        <div class="sidebar-story-title">${s.title}</div>
        <div class="sidebar-story-meta">
          <span>✍️ ${s.author}</span>
          <span>📖 ${s.readTime}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderStoriesGrid() {
  const el = document.getElementById('storiesGrid');
  if (!el) return;
  el.innerHTML = storiesData.map(s => storyCardHTML(s)).join('');
}

function storyCardHTML(s) {
  return `
    <div class="story-card" onclick="window.location.href='story.html?id=${s.id}'">
      <div class="story-card-img-wrap">
        <img src="${s.thumbnail}" alt="${s.title}" class="story-card-img" loading="lazy" onerror="this.src='https://picsum.photos/seed/${s.id}/600/400'">
        <span class="story-card-cat">${s.category}</span>
      </div>
      <div class="story-card-body">
        <h3 class="story-card-title">${s.title}</h3>
        <p class="story-card-excerpt">${s.excerpt}</p>
        <div class="story-card-meta">
          <span class="author">✍️ ${s.author}</span>
          <div class="stats">
            <span>📖 ${s.readTime}</span>
            <span>👁 ${s.views}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== Render Sidebar =====
function renderSidebar() {
  renderCategoryWidget();
  renderPopularWidget();
  renderTagsWidget();
}

function renderCategoryWidget() {
  const el = document.getElementById('categoryWidget');
  if (!el) return;
  el.innerHTML = categories.map(c => `
    <div class="category-item" onclick="window.location.href='category.html?cat=${encodeURIComponent(c.name)}'">
      <div class="category-item-left">
        <span class="category-item-icon">${c.icon}</span>
        <span class="category-item-name">${c.name}</span>
      </div>
      <span class="category-item-count">${c.count}</span>
    </div>
  `).join('');
}

function renderPopularWidget() {
  const el = document.getElementById('popularWidget');
  if (!el) return;
  const sorted = [...storiesData].sort((a, b) => parseInt(b.views.replace(/,/g, '')) - parseInt(a.views.replace(/,/g, ''))).slice(0, 5);
  el.innerHTML = sorted.map((s, i) => `
    <div class="popular-story" onclick="window.location.href='story.html?id=${s.id}'">
      <div class="popular-story-num">0${i + 1}</div>
      <div>
        <div class="popular-story-title">${s.title}</div>
        <div class="popular-story-meta">👁 ${s.views} • 📖 ${s.readTime}</div>
      </div>
    </div>
  `).join('');
}

function renderTagsWidget() {
  const el = document.getElementById('tagsWidget');
  if (!el) return;
  const allTags = storiesData.flatMap(s => s.tags);
  const uniqueTags = [...new Set(allTags)];
  el.innerHTML = uniqueTags.map(tag => `
    <span class="tag-item" onclick="window.location.href='category.html?tag=${encodeURIComponent(tag)}'">${tag}</span>
  `).join('');
}

// ===== Render Story Page =====
function renderStory() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const story = storiesData.find(s => s.id === id) || storiesData[0];

  // Update page title
  document.title = `${story.title} - গল্পকথা`;

  const el = document.getElementById('storyContent');
  if (el) {
    el.innerHTML = `
      <div class="story-header">
        <div class="story-category-tag">
          ❤️ ${story.category}
        </div>
        <h1 class="story-main-title">${story.title}</h1>
        <div class="story-info-bar">
          <span><strong class="author-name">✍️ ${story.author}</strong></span>
          <span>📅 ${story.date}</span>
          <span>📖 ${story.readTime}</span>
          <span>👁 ${story.views} পাঠক</span>
        </div>
      </div>
      <img src="${story.thumbnail}" alt="${story.title}" class="story-cover" onerror="this.src='https://picsum.photos/seed/${story.id}/800/400'">
      <div class="story-content">${story.content}</div>
      <div class="story-tags-section">
        <div class="story-tags-title">ট্যাগ:</div>
        <div class="tags-cloud">
          ${story.tags.map(t => `<span class="tag-item">${t}</span>`).join('')}
        </div>
      </div>
      <div class="share-bar">
        <span class="share-label">শেয়ার করুন:</span>
        <div class="share-buttons">
          <button class="share-btn share-fb" onclick="shareFB()">📘 Facebook</button>
          <button class="share-btn share-tw" onclick="shareTW()">🐦 Twitter</button>
          <button class="share-btn share-wa" onclick="shareWA()">💚 WhatsApp</button>
          <button class="share-btn share-copy" onclick="copyLink()">🔗 লিংক কপি</button>
        </div>
      </div>
    `;
  }

  renderRelatedStories(story);
  renderSidebar();
}

function renderRelatedStories(currentStory) {
  const el = document.getElementById('relatedGrid');
  if (!el) return;
  const related = storiesData.filter(s => s.id !== currentStory.id && s.category === currentStory.category).slice(0, 3);
  el.innerHTML = related.map(s => storyCardHTML(s)).join('');
}

// ===== Render Category Page =====
function renderCategory() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  const tag = params.get('tag');
  const search = params.get('search');

  let filtered = storiesData;
  let pageTitle = 'সকল গল্প';

  if (cat) {
    filtered = storiesData.filter(s => s.category === cat);
    pageTitle = cat;
  } else if (tag) {
    filtered = storiesData.filter(s => s.tags.includes(tag));
    pageTitle = `#${tag}`;
  } else if (search) {
    const q = search.toLowerCase();
    filtered = storiesData.filter(s =>
      s.title.includes(search) ||
      s.excerpt.includes(search) ||
      s.author.includes(search) ||
      s.tags.some(t => t.includes(search))
    );
    pageTitle = `"${search}" এর ফলাফল`;
  }

  const titleEl = document.getElementById('pageTitle');
  if (titleEl) titleEl.textContent = pageTitle;

  const countEl = document.getElementById('resultCount');
  if (countEl) countEl.textContent = `${filtered.length}টি গল্প পাওয়া গেছে`;

  const el = document.getElementById('categoryGrid');
  if (el) {
    if (filtered.length === 0) {
      el.innerHTML = '<div style="text-align:center;padding:60px;color:var(--text-muted);font-size:18px;">কোনো গল্প পাওয়া যায়নি 😔</div>';
    } else {
      el.innerHTML = filtered.map(s => storyCardHTML(s)).join('');
    }
  }

  renderSidebar();
}

// ===== Reading Progress =====
function updateReadingProgress() {
  const bar = document.getElementById('readingProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / total) * 100;
    bar.style.width = `${Math.min(progress, 100)}%`;
  });
}

// ===== Share Functions =====
function shareFB() {
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
}
function shareTW() {
  const title = document.querySelector('.story-main-title')?.textContent || 'গল্পকথা';
  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(window.location.href)}`, '_blank');
}
function shareWA() {
  const title = document.querySelector('.story-main-title')?.textContent || 'গল্পকথা';
  window.open(`https://wa.me/?text=${encodeURIComponent(title + ' ' + window.location.href)}`, '_blank');
}
function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    showToast('লিংক কপি করা হয়েছে! ✓');
  });
}

// ===== Toast =====
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}
