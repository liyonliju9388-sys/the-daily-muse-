/**
 * THE DAILY MUSE // ARIA VANCE - Blogger Girl Application Logic
 * Full interactive blogging suite with Author Profile, Lookbook Grid,
 * Shop Favorites, CRUD, Markdown studio, and Comments.
 */

(function () {
  'use strict';

  // ==========================================================================
  // APP STATE
  // ==========================================================================
  const state = {
    posts: [],
    comments: {},
    bookmarks: [],
    likes: [],
    activeCategory: 'All',
    activeTag: null,
    searchQuery: '',
    sortBy: 'latest',
    viewMode: 'grid',
    currentEditingPostId: null,
    currentReadingPostId: null,
    theme: localStorage.getItem('blogger_theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  };

  // ==========================================================================
  // INITIALIZATION & LOCAL STORAGE
  // ==========================================================================
  function initApp() {
    loadStoredData();
    applyTheme(state.theme);
    setupEventListeners();
    setupMarkdownToolbar();
    setupCoverPresets();
    
    // Initial Component Renders
    renderHeroProfile();
    renderCategories();
    renderBlogFeed();
    renderLookbookMoodboard();
    renderShopFavorites();
    renderTagCloud();
    renderTopReads();
    renderSidebarProfile();
    updateBookmarkBadge();
    initReadingProgressBar();
  }

  function loadStoredData() {
    try {
      const savedPosts = localStorage.getItem('blogger_posts_v2');
      state.posts = savedPosts ? JSON.parse(savedPosts) : [...INITIAL_BLOG_POSTS];
      
      const savedComments = localStorage.getItem('blogger_comments_v2');
      state.comments = savedComments ? JSON.parse(savedComments) : { ...INITIAL_COMMENTS };

      const savedBookmarks = localStorage.getItem('blogger_bookmarks');
      state.bookmarks = savedBookmarks ? JSON.parse(savedBookmarks) : [];

      const savedLikes = localStorage.getItem('blogger_likes');
      state.likes = savedLikes ? JSON.parse(savedLikes) : [];
    } catch (e) {
      console.warn('Error loading localStorage, using default seed data:', e);
      state.posts = [...INITIAL_BLOG_POSTS];
      state.comments = { ...INITIAL_COMMENTS };
      state.bookmarks = [];
      state.likes = [];
    }
  }

  function savePostsToStorage() {
    localStorage.setItem('blogger_posts_v2', JSON.stringify(state.posts));
  }

  function saveCommentsToStorage() {
    localStorage.setItem('blogger_comments_v2', JSON.stringify(state.comments));
  }

  function saveBookmarksToStorage() {
    localStorage.setItem('blogger_bookmarks', JSON.stringify(state.bookmarks));
  }

  function saveLikesToStorage() {
    localStorage.setItem('blogger_likes', JSON.stringify(state.likes));
  }

  // ==========================================================================
  // THEME MANAGEMENT
  // ==========================================================================
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('blogger_theme', theme);

    const themeIcon = document.getElementById('theme-toggle-icon');
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill text-warning' : 'bi bi-moon-stars-fill text-primary';
    }
  }

  function toggleTheme() {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
    showToast(`Switched to ${newTheme === 'dark' ? 'Midnight Velvet 🌙' : 'Rose Linen 🌸'} mode`, 'info');
  }

  // ==========================================================================
  // READING PROGRESS BAR
  // ==========================================================================
  function initReadingProgressBar() {
    const progressBar = document.getElementById('reading-progress-bar');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      progressBar.style.width = `${progress}%`;
    });
  }

  // ==========================================================================
  // MARKDOWN TO HTML PARSER
  // ==========================================================================
  function parseMarkdown(md) {
    if (!md) return '';
    let html = md;

    // Code blocks ```lang ... ```
    html = html.replace(/```([\s\S]*?)```/g, (match, p1) => {
      const escaped = escapeHtml(p1.trim());
      return `<pre><code>${escaped}</code></pre>`;
    });

    // Inline code `code`
    html = html.replace(/`([^`]+)`/g, (match, p1) => `<code>${escapeHtml(p1)}</code>`);

    // Headings
    html = html.replace(/^### (.*$)/gim, '<h3 class="mt-4 mb-3">$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2 class="mt-4 mb-3">$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1 class="mt-4 mb-3">$1</h1>');
    html = html.replace(/^#### (.*$)/gim, '<h4 class="mt-3 mb-2">$1</h4>');

    // Blockquotes
    html = html.replace(/^\> (.*$)/gim, '<blockquote>$1</blockquote>');

    // Bold and Italic
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');

    // Bullet lists
    html = html.replace(/^\* (.*$)/gim, '<li class="mb-2">$1</li>');
    html = html.replace(/^- (.*$)/gim, '<li class="mb-2">$1</li>');
    html = html.replace(/(<li.*<\/li>)/s, '<ul class="ps-4 my-3">$1</ul>');

    // Images ![alt](url)
    html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="img-fluid rounded-4 my-3 d-block shadow-sm">');

    // Links [text](url)
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary text-decoration-underline">$1</a>');

    // Paragraphs
    const paragraphs = html.split(/\n\s*\n/);
    return paragraphs.map(p => {
      p = p.trim();
      if (!p) return '';
      if (p.startsWith('<h') || p.startsWith('<pre') || p.startsWith('<blockquote') || p.startsWith('<ul') || p.startsWith('<img')) {
        return p;
      }
      return `<p class="mb-3">${p.replace(/\n/g, '<br>')}</p>`;
    }).join('');
  }

  function escapeHtml(string) {
    return String(string)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function calculateReadTime(text) {
    const wordCount = (text || '').trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(wordCount / 200));
  }

  // ==========================================================================
  // HERO BLOGGER GIRL PROFILE SHOWCASE
  // ==========================================================================
  function renderHeroProfile() {
    const container = document.getElementById('hero-profile-container');
    if (!container) return;

    const totalLikes = state.posts.reduce((acc, p) => acc + (p.likes || 0), 0);

    container.innerHTML = `
      <div class="hero-profile-section">
        <div class="row align-items-center g-4">
          
          <!-- Avatar & Status -->
          <div class="col-md-auto text-center text-md-start">
            <div class="hero-profile-avatar-wrap">
              <img src="${AUTHOR_PROFILE.avatar}" alt="${AUTHOR_PROFILE.name}" class="hero-profile-avatar">
              <span class="hero-status-pill"><i class="bi bi-geo-alt-fill text-danger me-1"></i>${AUTHOR_PROFILE.location}</span>
            </div>
          </div>

          <!-- Bio & Credentials -->
          <div class="col-md">
            <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
              <span class="badge bg-primary rounded-pill px-3 py-1 text-white font-serif">Welcome to The Daily Muse</span>
              <span class="profile-pill-badge"><i class="bi bi-stars text-warning"></i> Creator & Nomad</span>
            </div>

            <h1 class="display-6 fw-bold mb-2 font-serif">${AUTHOR_PROFILE.name}</h1>
            <p class="text-muted fs-6 mb-3 pe-lg-4 line-clamp-2">
              ${AUTHOR_PROFILE.bio}
            </p>

            <!-- Social Links & Action Buttons -->
            <div class="d-flex align-items-center flex-wrap gap-2 pt-1">
              <button class="btn btn-primary rounded-pill px-4 fw-semibold" data-bs-toggle="modal" data-bs-target="#aboutAriaModal">
                <i class="bi bi-person-heart me-1"></i> Read My Story
              </button>
              <button class="btn btn-outline-secondary rounded-pill px-3" data-bs-toggle="modal" data-bs-target="#writePostModal">
                <i class="bi bi-pencil-square me-1"></i> Write a Story
              </button>

              <div class="d-flex align-items-center gap-1 ms-md-2 mt-2 mt-md-0">
                <a href="${AUTHOR_PROFILE.socials.instagram}" target="_blank" class="social-circle-btn" title="Instagram"><i class="bi bi-instagram"></i></a>
                <a href="${AUTHOR_PROFILE.socials.pinterest}" target="_blank" class="social-circle-btn" title="Pinterest"><i class="bi bi-pinterest"></i></a>
                <a href="${AUTHOR_PROFILE.socials.tiktok}" target="_blank" class="social-circle-btn" title="TikTok"><i class="bi bi-tiktok"></i></a>
                <a href="${AUTHOR_PROFILE.socials.youtube}" target="_blank" class="social-circle-btn" title="YouTube"><i class="bi bi-youtube"></i></a>
              </div>
            </div>
          </div>

          <!-- Stats Boxes -->
          <div class="col-lg-auto col-12">
            <div class="d-flex flex-row flex-lg-column gap-2 justify-content-center">
              <div class="profile-stat-box flex-grow-1">
                <div class="profile-stat-number">${AUTHOR_PROFILE.stats.monthlyReaders}</div>
                <div class="profile-stat-label">Monthly Readers</div>
              </div>
              <div class="profile-stat-box flex-grow-1">
                <div class="profile-stat-number">${AUTHOR_PROFILE.stats.countriesVisited}</div>
                <div class="profile-stat-label">Countries Visited</div>
              </div>
              <div class="profile-stat-box flex-grow-1">
                <div class="profile-stat-number">${totalLikes}</div>
                <div class="profile-stat-label">Story Loves</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;
  }

  // ==========================================================================
  // RENDERING CATEGORIES
  // ==========================================================================
  function renderCategories() {
    const container = document.getElementById('categories-pill-container');
    if (!container) return;

    container.innerHTML = BLOG_CATEGORIES.map(cat => {
      const count = cat === 'All' ? state.posts.length : state.posts.filter(p => p.category.toLowerCase() === cat.toLowerCase()).length;
      const isActive = state.activeCategory.toLowerCase() === cat.toLowerCase() && !state.activeTag;
      return `
        <button class="category-pill ${isActive ? 'active' : ''}" data-category="${cat}">
          ${cat} <span class="badge ${isActive ? 'bg-white text-danger' : 'bg-body-secondary text-body'} rounded-pill ms-1 font-monospace">${count}</span>
        </button>
      `;
    }).join('');
  }

  // ==========================================================================
  // RENDERING BLOG FEED
  // ==========================================================================
  function renderBlogFeed() {
    const feedContainer = document.getElementById('blog-posts-feed');
    const resultsCountEl = document.getElementById('results-count');
    if (!feedContainer) return;

    let filtered = [...state.posts];

    // Filter by Category
    if (state.activeCategory && state.activeCategory !== 'All') {
      filtered = filtered.filter(p => p.category.toLowerCase() === state.activeCategory.toLowerCase());
    }

    // Filter by Tag
    if (state.activeTag) {
      filtered = filtered.filter(p => p.tags && p.tags.some(t => t.toLowerCase() === state.activeTag.toLowerCase()));
    }

    // Filter by Search Query
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q))) ||
        p.author.name.toLowerCase().includes(q)
      );
    }

    // Sort Posts
    if (state.sortBy === 'latest') {
      filtered.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
    } else if (state.sortBy === 'oldest') {
      filtered.sort((a, b) => new Date(a.publishedDate) - new Date(b.publishedDate));
    } else if (state.sortBy === 'likes') {
      filtered.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    } else if (state.sortBy === 'readTime') {
      filtered.sort((a, b) => a.readTime - b.readTime);
    }

    // Update Result Counter
    if (resultsCountEl) {
      const filterLabel = state.activeTag ? `Tag: #${state.activeTag}` : (state.activeCategory !== 'All' ? state.activeCategory : 'All Stories');
      resultsCountEl.innerHTML = `Showing <strong>${filtered.length}</strong> ${filtered.length === 1 ? 'story' : 'stories'} in <span class="text-primary fw-bold font-serif">${filterLabel}</span>`;
    }

    // Empty state
    if (filtered.length === 0) {
      feedContainer.innerHTML = `
        <div class="col-12 text-center py-5">
          <div class="p-5 rounded-4 bg-surface border">
            <i class="bi bi-journal-x display-4 text-muted mb-3 d-block"></i>
            <h4 class="fw-bold font-serif">No Stories Found</h4>
            <p class="text-muted mb-4">We couldn't find any articles matching your search or filters.</p>
            <button class="btn btn-outline-primary rounded-pill px-4" id="btn-reset-filters">
              <i class="bi bi-arrow-counterclockwise me-1"></i> Clear Filters
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-reset-filters')?.addEventListener('click', resetFilters);
      return;
    }

    // Render Grid / List Cards
    const isList = state.viewMode === 'list';
    feedContainer.className = `row g-4 posts-container ${isList ? 'list-view' : 'grid-view'}`;

    feedContainer.innerHTML = filtered.map(post => {
      const isBookmarked = state.bookmarks.includes(post.id);
      const isLiked = state.likes.includes(post.id);
      const postComments = state.comments[post.id] || [];

      return `
        <div class="${isList ? 'col-12' : 'col-md-6'}">
          <article class="post-card">
            <div class="post-thumb-wrap btn-read-article" data-post-id="${post.id}">
              <img src="${post.coverImage}" alt="${escapeHtml(post.title)}" loading="lazy">
              <span class="post-category-badge">${escapeHtml(post.category)}</span>
            </div>

            <div class="post-body">
              <div class="d-flex align-items-center gap-2 mb-2 text-muted small">
                <span><i class="bi bi-calendar3 me-1"></i>${post.publishedDate}</span>
                <span>•</span>
                <span><i class="bi bi-clock me-1"></i>${post.readTime} min read</span>
              </div>

              <h3 class="post-title btn-read-article" data-post-id="${post.id}">
                ${escapeHtml(post.title)}
              </h3>

              <p class="post-excerpt">
                ${escapeHtml(post.excerpt)}
              </p>

              <div class="d-flex flex-wrap gap-1 mb-3">
                ${(post.tags || []).slice(0, 3).map(tag => `
                  <span class="badge bg-body-secondary text-secondary small clickable-tag" data-tag="${tag}">#${tag}</span>
                `).join('')}
              </div>

              <div class="post-footer">
                <div class="d-flex align-items-center gap-2">
                  <img src="${post.author.avatar}" alt="${escapeHtml(post.author.name)}" class="rounded-circle" style="width:28px;height:28px;object-fit:cover;">
                  <span class="small fw-semibold text-body">${escapeHtml(post.author.name)}</span>
                </div>

                <div class="d-flex align-items-center gap-1">
                  <button class="post-action-btn btn-like ${isLiked ? 'active-like' : ''}" data-post-id="${post.id}" title="Like">
                    <i class="bi ${isLiked ? 'bi-heart-fill text-danger' : 'bi-heart'}"></i>
                    <span class="small">${post.likes || 0}</span>
                  </button>

                  <button class="post-action-btn btn-read-article" data-post-id="${post.id}" title="Comments">
                    <i class="bi bi-chat-text"></i>
                    <span class="small">${postComments.length}</span>
                  </button>

                  <button class="post-action-btn btn-bookmark ${isBookmarked ? 'active-bookmark' : ''}" data-post-id="${post.id}" title="Bookmark">
                    <i class="bi ${isBookmarked ? 'bi-bookmark-fill text-primary' : 'bi-bookmark'}"></i>
                  </button>

                  <div class="dropdown">
                    <button class="post-action-btn" data-bs-toggle="dropdown" aria-expanded="false" title="More">
                      <i class="bi bi-three-dots-vertical"></i>
                    </button>
                    <ul class="dropdown-menu dropdown-menu-end shadow-sm">
                      <li><a class="dropdown-item btn-edit-post" href="javascript:void(0)" data-post-id="${post.id}"><i class="bi bi-pencil me-2 text-warning"></i> Edit Story</a></li>
                      <li><a class="dropdown-item text-danger btn-delete-post" href="javascript:void(0)" data-post-id="${post.id}"><i class="bi bi-trash me-2"></i> Delete Story</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      `;
    }).join('');
  }

  // ==========================================================================
  // LOOKBOOK / INSTAGRAM MOODBOARD
  // ==========================================================================
  function renderLookbookMoodboard() {
    const container = document.getElementById('lookbook-moodboard-grid');
    if (!container) return;

    container.innerHTML = INSTAGRAM_MOODBOARD.map(item => `
      <div class="col-4 col-md-2">
        <div class="moodboard-card">
          <img src="${item.image}" alt="Lookbook" loading="lazy">
          <div class="moodboard-overlay">
            <i class="bi bi-instagram fs-4 mb-1"></i>
            <small class="fw-bold mb-1"><i class="bi bi-heart-fill text-danger me-1"></i>${item.likes}</small>
            <span style="font-size:0.68rem;" class="line-clamp-2">${item.caption}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ==========================================================================
  // SHOP MY FAVORITES / CURRENTLY LOVING
  // ==========================================================================
  function renderShopFavorites() {
    const container = document.getElementById('shop-favorites-row');
    if (!container) return;

    container.innerHTML = SHOP_FAVORITES.map(item => `
      <div class="col-6 col-md-3">
        <div class="shop-item-card">
          <div class="position-relative">
            <img src="${item.image}" alt="${escapeHtml(item.title)}" class="shop-item-thumb" loading="lazy">
            <span class="badge bg-white text-danger position-absolute top-0 start-0 m-2 shadow-sm rounded-pill font-serif small">${item.tag}</span>
          </div>
          <div class="p-3 d-flex flex-column flex-grow-1">
            <small class="text-muted mb-1">${item.category}</small>
            <h6 class="fw-bold font-serif mb-2 line-clamp-2">${escapeHtml(item.title)}</h6>
            <div class="d-flex align-items-center justify-content-between mt-auto pt-2">
              <span class="fw-bold text-primary">${item.price}</span>
              <button class="btn btn-sm btn-outline-primary rounded-pill btn-shop-item" data-item="${escapeHtml(item.title)}">
                View <i class="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ==========================================================================
  // SIDEBAR WIDGETS
  // ==========================================================================
  function renderSidebarProfile() {
    const container = document.getElementById('sidebar-profile-widget');
    if (!container) return;

    container.innerHTML = `
      <div class="text-center">
        <img src="${AUTHOR_PROFILE.avatar}" class="rounded-circle shadow-sm mb-3" style="width:84px;height:84px;object-fit:cover;border:3px solid var(--primary-subtle);" alt="${AUTHOR_PROFILE.name}">
        <h5 class="fw-bold font-serif mb-1">${AUTHOR_PROFILE.name}</h5>
        <p class="text-muted small mb-2"><i class="bi bi-geo-alt me-1 text-danger"></i>${AUTHOR_PROFILE.location}</p>
        <p class="text-muted small mb-3">Writer, nomad, and lover of neutral knits, cozy cafes, and thoughtful design.</p>
        
        <div class="d-flex justify-content-center gap-2 mb-3">
          <a href="${AUTHOR_PROFILE.socials.instagram}" target="_blank" class="social-circle-btn"><i class="bi bi-instagram"></i></a>
          <a href="${AUTHOR_PROFILE.socials.pinterest}" target="_blank" class="social-circle-btn"><i class="bi bi-pinterest"></i></a>
          <a href="${AUTHOR_PROFILE.socials.tiktok}" target="_blank" class="social-circle-btn"><i class="bi bi-tiktok"></i></a>
        </div>

        <button class="btn btn-outline-primary btn-sm w-100 rounded-pill" data-bs-toggle="modal" data-bs-target="#aboutAriaModal">
          <i class="bi bi-sparkles me-1"></i> More About Aria
        </button>
      </div>
    `;
  }

  function renderTagCloud() {
    const container = document.getElementById('trending-tags-cloud');
    if (!container) return;

    const tagCounts = {};
    state.posts.forEach(post => {
      (post.tags || []).forEach(t => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });

    const sortedTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]);

    container.innerHTML = sortedTags.map(([tag, count]) => {
      const isActive = state.activeTag && state.activeTag.toLowerCase() === tag.toLowerCase();
      return `
        <span class="tag-badge clickable-tag ${isActive ? 'active' : ''}" data-tag="${tag}">
          #${tag} <small class="opacity-75">(${count})</small>
        </span>
      `;
    }).join('');
  }

  function renderTopReads() {
    const container = document.getElementById('top-reads-container');
    if (!container) return;

    const topPosts = [...state.posts].sort((a, b) => (b.likes || 0) - (a.likes || 0)).slice(0, 4);

    container.innerHTML = topPosts.map(post => `
      <div class="d-flex gap-3 align-items-center py-2 border-bottom cursor-pointer btn-read-article" data-post-id="${post.id}">
        <img src="${post.coverImage}" alt="${escapeHtml(post.title)}" style="width:65px;height:65px;border-radius:0.75rem;object-fit:cover;" loading="lazy">
        <div class="flex-grow-1">
          <div class="small fw-bold font-serif line-clamp-2 text-body">${escapeHtml(post.title)}</div>
          <div class="text-muted small mt-1">
            <span class="text-danger"><i class="bi bi-heart-fill me-1"></i>${post.likes || 0}</span> • <span>${post.readTime} min</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ==========================================================================
  // ARTICLE READER MODAL
  // ==========================================================================
  function openArticleReader(postId) {
    const post = state.posts.find(p => p.id === postId);
    if (!post) return;

    state.currentReadingPostId = postId;
    const isBookmarked = state.bookmarks.includes(post.id);
    const isLiked = state.likes.includes(post.id);
    const comments = state.comments[post.id] || [];

    const modalBody = document.getElementById('post-reader-content');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <div class="mb-4">
        <div class="d-flex align-items-center gap-2 mb-3">
          <span class="badge bg-primary rounded-pill px-3 py-2 text-white font-serif">${escapeHtml(post.category)}</span>
          <span class="text-muted small"><i class="bi bi-clock me-1"></i>${post.readTime} min read</span>
          <span class="text-muted small">•</span>
          <span class="text-muted small"><i class="bi bi-calendar3 me-1"></i>${post.publishedDate}</span>
        </div>

        <h1 class="display-6 fw-bold font-serif mb-3">${escapeHtml(post.title)}</h1>

        <!-- Author Header -->
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-3 py-3 border-top border-bottom">
          <div class="d-flex align-items-center gap-3">
            <img src="${post.author.avatar}" alt="${escapeHtml(post.author.name)}" class="rounded-circle" style="width:48px;height:48px;object-fit:cover;border:2px solid var(--primary-subtle);">
            <div>
              <div class="fw-bold text-body font-serif">${escapeHtml(post.author.name)}</div>
              <div class="text-muted small">${escapeHtml(post.author.role || 'Fashion & Lifestyle Creator')}</div>
            </div>
          </div>

          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-outline-danger btn-sm rounded-pill btn-like ${isLiked ? 'active' : ''}" data-post-id="${post.id}">
              <i class="bi ${isLiked ? 'bi-heart-fill' : 'bi-heart'} me-1"></i> <span class="like-count">${post.likes || 0}</span>
            </button>
            <button class="btn btn-outline-primary btn-sm rounded-pill btn-bookmark ${isBookmarked ? 'active' : ''}" data-post-id="${post.id}">
              <i class="bi ${isBookmarked ? 'bi-bookmark-fill' : 'bi-bookmark'} me-1"></i> Save Story
            </button>
            <button class="btn btn-outline-secondary btn-sm rounded-pill" id="btn-share-post">
              <i class="bi bi-share me-1"></i> Share
            </button>
          </div>
        </div>
      </div>

      <!-- Hero Image -->
      <img src="${post.coverImage}" alt="${escapeHtml(post.title)}" class="article-hero-img shadow-sm mb-4">

      <!-- Markdown Parsed Content -->
      <div class="article-content mb-5">
        ${parseMarkdown(post.content)}
      </div>

      <!-- Tags Section -->
      <div class="d-flex flex-wrap gap-2 mb-5 pt-3 border-top">
        ${(post.tags || []).map(tag => `
          <button class="btn btn-sm btn-body-secondary rounded-pill text-body clickable-tag" data-tag="${tag}">#${tag}</button>
        `).join('')}
      </div>

      <!-- Author Bio Box -->
      <div class="author-bio-box mb-5">
        <img src="${post.author.avatar}" alt="${escapeHtml(post.author.name)}" class="rounded-circle shadow-sm" style="width:72px;height:72px;object-fit:cover;border:3px solid #fff;">
        <div>
          <h5 class="fw-bold font-serif mb-1">Written with love by ${escapeHtml(post.author.name)}</h5>
          <p class="text-muted small mb-2">${escapeHtml(post.author.bio || AUTHOR_PROFILE.bio)}</p>
          <div class="d-flex gap-2">
            <a href="${AUTHOR_PROFILE.socials.instagram}" target="_blank" class="text-primary small fw-semibold text-decoration-none"><i class="bi bi-instagram me-1"></i>Instagram</a>
            <span class="text-muted">•</span>
            <a href="${AUTHOR_PROFILE.socials.pinterest}" target="_blank" class="text-primary small fw-semibold text-decoration-none"><i class="bi bi-pinterest me-1"></i>Pinterest</a>
          </div>
        </div>
      </div>

      <!-- Comments Section -->
      <div class="comments-section pt-4 border-top">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h4 class="fw-bold font-serif m-0"><i class="bi bi-chat-heart text-danger me-2"></i> Reader Comments (${comments.length})</h4>
        </div>

        <!-- Add Comment Form -->
        <div class="card p-3 mb-4 bg-body-tertiary border-0 rounded-4">
          <form id="comment-form" data-post-id="${post.id}">
            <div class="row g-2 mb-2">
              <div class="col-md-6">
                <input type="text" class="form-control form-control-sm rounded-3" id="comment-author" placeholder="Your Name" required>
              </div>
            </div>
            <div class="mb-2">
              <textarea class="form-control rounded-3" id="comment-text" rows="3" placeholder="Leave a sweet comment or question for Aria..." required></textarea>
            </div>
            <div class="d-flex justify-content-end">
              <button type="submit" class="btn btn-primary btn-sm rounded-pill px-4">
                <i class="bi bi-send me-1"></i> Post Comment
              </button>
            </div>
          </form>
        </div>

        <!-- Comments List -->
        <div id="comments-list-container">
          ${renderCommentsHtml(comments)}
        </div>
      </div>
    `;

    const modalElement = document.getElementById('postReaderModal');
    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
    modal.show();

    // Hook comment submit
    document.getElementById('comment-form')?.addEventListener('submit', handleCommentSubmit);
    document.getElementById('btn-share-post')?.addEventListener('click', () => sharePost(post));
  }

  function renderCommentsHtml(comments) {
    if (!comments || comments.length === 0) {
      return `<p class="text-muted text-center py-4">No comments yet. Be the first to leave some love!</p>`;
    }

    return comments.map(c => `
      <div class="comment-item">
        <div class="d-flex align-items-center justify-content-between mb-2">
          <div class="d-flex align-items-center gap-2">
            <img src="${c.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}" class="rounded-circle" style="width:32px;height:32px;object-fit:cover;" alt="${escapeHtml(c.author)}">
            <span class="fw-bold small text-body font-serif">${escapeHtml(c.author)}</span>
          </div>
          <span class="text-muted" style="font-size:0.75rem;">${c.date}</span>
        </div>
        <p class="mb-1 text-body" style="font-size:0.92rem;">${escapeHtml(c.text)}</p>
      </div>
    `).join('');
  }

  function handleCommentSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const postId = form.dataset.postId;
    const authorInput = document.getElementById('comment-author');
    const textInput = document.getElementById('comment-text');

    const author = authorInput.value.trim();
    const text = textInput.value.trim();

    if (!author || !text) return;

    if (!state.comments[postId]) {
      state.comments[postId] = [];
    }

    const newComment = {
      id: 'c-' + Date.now(),
      author: author,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      date: new Date().toISOString().split('T')[0],
      text: text,
      likes: 0
    };

    state.comments[postId].unshift(newComment);
    saveCommentsToStorage();

    const commentsContainer = document.getElementById('comments-list-container');
    if (commentsContainer) {
      commentsContainer.innerHTML = renderCommentsHtml(state.comments[postId]);
    }

    form.reset();
    showToast('Thank you for leaving a comment! 💖', 'success');
    renderBlogFeed();
  }

  function sharePost(post) {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Article link copied to clipboard! ✨', 'success');
    }
  }

  // ==========================================================================
  // BOOKMARKS MANAGEMENT
  // ==========================================================================
  function toggleBookmark(postId) {
    const idx = state.bookmarks.indexOf(postId);
    if (idx > -1) {
      state.bookmarks.splice(idx, 1);
      showToast('Removed from saved list', 'info');
    } else {
      state.bookmarks.push(postId);
      showToast('Saved to your reading list! 🌸', 'success');
    }

    saveBookmarksToStorage();
    updateBookmarkBadge();
    renderBookmarksDrawer();
    renderBlogFeed();
  }

  function updateBookmarkBadge() {
    const countBadge = document.getElementById('bookmarks-count-badge');
    if (countBadge) {
      countBadge.textContent = state.bookmarks.length;
      countBadge.style.display = state.bookmarks.length > 0 ? 'inline-block' : 'none';
    }
  }

  function renderBookmarksDrawer() {
    const container = document.getElementById('bookmarks-list-container');
    if (!container) return;

    const bookmarkedPosts = state.posts.filter(p => state.bookmarks.includes(p.id));

    if (bookmarkedPosts.length === 0) {
      container.innerHTML = `
        <div class="text-center py-5 text-muted">
          <i class="bi bi-bookmark-heart display-4 mb-3 d-block text-danger"></i>
          <p class="mb-0 fw-semibold">Your saved list is empty.</p>
          <small>Bookmark your favorite stories to read them anytime.</small>
        </div>
      `;
      return;
    }

    container.innerHTML = bookmarkedPosts.map(post => `
      <div class="bookmark-item">
        <img src="${post.coverImage}" alt="${escapeHtml(post.title)}" style="width:64px;height:64px;border-radius:0.75rem;object-fit:cover;">
        <div class="flex-grow-1">
          <div class="fw-bold small font-serif text-body line-clamp-2 cursor-pointer btn-read-article" data-post-id="${post.id}" data-bs-dismiss="offcanvas">
            ${escapeHtml(post.title)}
          </div>
          <div class="text-muted small mt-1">${post.readTime} min • ${post.category}</div>
        </div>
        <button class="btn btn-sm text-danger btn-bookmark" data-post-id="${post.id}" title="Remove">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `).join('');
  }

  // ==========================================================================
  // LIKES MANAGEMENT
  // ==========================================================================
  function toggleLike(postId) {
    const post = state.posts.find(p => p.id === postId);
    if (!post) return;

    const idx = state.likes.indexOf(postId);
    if (idx > -1) {
      state.likes.splice(idx, 1);
      post.likes = Math.max(0, (post.likes || 1) - 1);
    } else {
      state.likes.push(postId);
      post.likes = (post.likes || 0) + 1;
      showToast('Loved this story! 💕', 'success');
    }

    savePostsToStorage();
    saveLikesToStorage();
    renderBlogFeed();
    renderHeroProfile();
    renderTopReads();

    // Update reader modal like count if open
    if (state.currentReadingPostId === postId) {
      const isLiked = state.likes.includes(postId);
      const likeBtn = document.querySelector('#postReaderModal .btn-like');
      if (likeBtn) {
        likeBtn.classList.toggle('active', isLiked);
        likeBtn.querySelector('.like-count').textContent = post.likes;
        likeBtn.querySelector('i').className = `bi ${isLiked ? 'bi-heart-fill' : 'bi-heart'} me-1`;
      }
    }
  }

  // ==========================================================================
  // POST CREATION / EDITING STUDIO
  // ==========================================================================
  function openCreatePostModal() {
    state.currentEditingPostId = null;
    document.getElementById('writePostModalLabel').innerHTML = '<i class="bi bi-stars text-danger me-2"></i> Write New Story';
    document.getElementById('btn-submit-post').textContent = 'Publish Story ✨';
    
    // Clear form
    document.getElementById('post-form').reset();
    document.getElementById('post-cover-url').value = COVER_PRESETS[0].url;
    document.getElementById('live-preview-pane').innerHTML = '<p class="text-muted text-center py-4">Story preview will render here...</p>';
    
    updateCoverPresetSelection(COVER_PRESETS[0].url);

    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('writePostModal'));
    modal.show();
  }

  function openEditPostModal(postId) {
    const post = state.posts.find(p => p.id === postId);
    if (!post) return;

    state.currentEditingPostId = postId;
    document.getElementById('writePostModalLabel').innerHTML = '<i class="bi bi-pencil me-2 text-warning"></i> Edit Story';
    document.getElementById('btn-submit-post').textContent = 'Update Story';

    document.getElementById('post-title-input').value = post.title;
    document.getElementById('post-category-select').value = post.category;
    document.getElementById('post-author-input').value = post.author.name;
    document.getElementById('post-tags-input').value = (post.tags || []).join(', ');
    document.getElementById('post-excerpt-input').value = post.excerpt;
    document.getElementById('post-cover-url').value = post.coverImage;
    document.getElementById('post-content-input').value = post.content;
    document.getElementById('post-featured-check').checked = !!post.featured;

    updateCoverPresetSelection(post.coverImage);
    updateLivePreview();

    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('writePostModal'));
    modal.show();
  }

  function handlePostFormSubmit(e) {
    e.preventDefault();

    const title = document.getElementById('post-title-input').value.trim();
    const category = document.getElementById('post-category-select').value;
    const authorName = document.getElementById('post-author-input').value.trim() || AUTHOR_PROFILE.name;
    const tagsRaw = document.getElementById('post-tags-input').value.trim();
    const excerpt = document.getElementById('post-excerpt-input').value.trim();
    const coverUrl = document.getElementById('post-cover-url').value.trim() || COVER_PRESETS[0].url;
    const content = document.getElementById('post-content-input').value.trim();
    const isFeatured = document.getElementById('post-featured-check').checked;

    if (!title || !content) {
      showToast('Please provide a title and story content.', 'warning');
      return;
    }

    const tags = tagsRaw ? tagsRaw.split(',').map(t => t.trim().replace(/^#/, '')).filter(Boolean) : ['Lifestyle'];
    const readTime = calculateReadTime(content);

    if (state.currentEditingPostId) {
      const post = state.posts.find(p => p.id === state.currentEditingPostId);
      if (post) {
        post.title = title;
        post.category = category;
        post.author.name = authorName;
        post.tags = tags;
        post.excerpt = excerpt || title;
        post.coverImage = coverUrl;
        post.content = content;
        post.readTime = readTime;
        post.featured = isFeatured;
        showToast('Story updated successfully! 🌸', 'success');
      }
    } else {
      const newPost = {
        id: 'post-' + Date.now(),
        title: title,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        excerpt: excerpt || title,
        category: category,
        tags: tags,
        coverImage: coverUrl,
        author: {
          name: authorName,
          role: 'Fashion & Lifestyle Creator',
          avatar: AUTHOR_PROFILE.avatar,
          bio: AUTHOR_PROFILE.bio
        },
        publishedDate: new Date().toISOString().split('T')[0],
        readTime: readTime,
        likes: 0,
        views: 1,
        featured: isFeatured,
        content: content
      };

      state.posts.unshift(newPost);
      showToast('New story published! ✨', 'success');
    }

    savePostsToStorage();
    renderCategories();
    renderBlogFeed();
    renderTagCloud();
    renderTopReads();
    renderHeroProfile();

    const modal = bootstrap.Modal.getInstance(document.getElementById('writePostModal'));
    if (modal) modal.hide();
  }

  function deletePost(postId) {
    if (!confirm('Are you sure you want to permanently delete this story?')) return;

    state.posts = state.posts.filter(p => p.id !== postId);
    state.bookmarks = state.bookmarks.filter(id => id !== postId);
    delete state.comments[postId];

    savePostsToStorage();
    saveBookmarksToStorage();
    saveCommentsToStorage();

    renderCategories();
    renderBlogFeed();
    renderTagCloud();
    renderTopReads();
    renderHeroProfile();
    updateBookmarkBadge();
    renderBookmarksDrawer();

    showToast('Story deleted.', 'info');
  }

  // ==========================================================================
  // MARKDOWN TOOLBAR & PREVIEW
  // ==========================================================================
  function setupMarkdownToolbar() {
    const textarea = document.getElementById('post-content-input');
    const toolbar = document.querySelector('.editor-toolbar');
    if (!textarea || !toolbar) return;

    toolbar.addEventListener('click', e => {
      const btn = e.target.closest('.tool-btn');
      if (!btn) return;

      const action = btn.dataset.tool;
      insertFormatting(textarea, action);
      updateLivePreview();
    });

    textarea.addEventListener('input', updateLivePreview);
  }

  function insertFormatting(textarea, action) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = textarea.value.substring(start, end);
    let replacement = '';

    switch (action) {
      case 'bold':
        replacement = `**${selected || 'bold text'}**`;
        break;
      case 'italic':
        replacement = `*${selected || 'italic text'}*`;
        break;
      case 'heading':
        replacement = `\n### ${selected || 'Subtitle Heading'}\n`;
        break;
      case 'quote':
        replacement = `\n> ${selected || 'Inspiring quote goes here'}\n`;
        break;
      case 'code':
        replacement = `\n\`\`\`javascript\n${selected || '// code snippet'}\n\`\`\`\n`;
        break;
      case 'list':
        replacement = `\n* ${selected || 'List item'}\n`;
        break;
      case 'link':
        replacement = `[${selected || 'Link description'}](https://example.com)`;
        break;
      case 'image':
        replacement = `![${selected || 'Aesthetic image'}](https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80)`;
        break;
    }

    textarea.setRangeText(replacement, start, end, 'end');
    textarea.focus();
  }

  function updateLivePreview() {
    const content = document.getElementById('post-content-input')?.value || '';
    const previewPane = document.getElementById('live-preview-pane');
    if (previewPane) {
      previewPane.innerHTML = parseMarkdown(content) || '<p class="text-muted text-center py-4">Story preview will render here...</p>';
    }
  }

  function setupCoverPresets() {
    const container = document.getElementById('cover-presets-row');
    if (!container) return;

    container.innerHTML = COVER_PRESETS.map(preset => `
      <div class="col-4 col-sm-2">
        <img src="${preset.url}" alt="${preset.name}" class="img-fluid cover-preset-thumb w-100" data-url="${preset.url}" title="${preset.name}">
      </div>
    `).join('');

    container.addEventListener('click', e => {
      const thumb = e.target.closest('.cover-preset-thumb');
      if (!thumb) return;

      const url = thumb.dataset.url;
      document.getElementById('post-cover-url').value = url;
      updateCoverPresetSelection(url);
    });
  }

  function updateCoverPresetSelection(url) {
    document.querySelectorAll('.cover-preset-thumb').forEach(thumb => {
      thumb.classList.toggle('active', thumb.dataset.url === url);
    });
  }

  // ==========================================================================
  // EVENT LISTENERS
  // ==========================================================================
  function setupEventListeners() {
    document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);

    // Global click delegation
    document.addEventListener('click', e => {
      // Read Article Trigger
      const readBtn = e.target.closest('.btn-read-article, .hero-title-link');
      if (readBtn && !e.target.closest('.btn-like, .btn-bookmark, .dropdown, .clickable-tag, .btn-shop-item')) {
        const postId = readBtn.dataset.postId;
        if (postId) openArticleReader(postId);
        return;
      }

      // Like Trigger
      const likeBtn = e.target.closest('.btn-like');
      if (likeBtn) {
        e.stopPropagation();
        const postId = likeBtn.dataset.postId;
        if (postId) toggleLike(postId);
        return;
      }

      // Bookmark Trigger
      const bookmarkBtn = e.target.closest('.btn-bookmark');
      if (bookmarkBtn) {
        e.stopPropagation();
        const postId = bookmarkBtn.dataset.postId;
        if (postId) toggleBookmark(postId);
        return;
      }

      // Edit Post Trigger
      const editBtn = e.target.closest('.btn-edit-post');
      if (editBtn) {
        e.stopPropagation();
        const postId = editBtn.dataset.postId;
        if (postId) openEditPostModal(postId);
        return;
      }

      // Delete Post Trigger
      const deleteBtn = e.target.closest('.btn-delete-post');
      if (deleteBtn) {
        e.stopPropagation();
        const postId = deleteBtn.dataset.postId;
        if (postId) deletePost(postId);
        return;
      }

      // Category Pill Click
      const categoryPill = e.target.closest('.category-pill');
      if (categoryPill) {
        state.activeCategory = categoryPill.dataset.category;
        state.activeTag = null;
        renderCategories();
        renderBlogFeed();
        renderTagCloud();
        return;
      }

      // Clickable Tag Click
      const tagBtn = e.target.closest('.clickable-tag');
      if (tagBtn) {
        const tag = tagBtn.dataset.tag;
        state.activeTag = tag;
        renderBlogFeed();
        renderTagCloud();
        renderCategories();
        
        const readerModal = bootstrap.Modal.getInstance(document.getElementById('postReaderModal'));
        if (readerModal) readerModal.hide();
        return;
      }

      // Shop Item Click
      const shopBtn = e.target.closest('.btn-shop-item');
      if (shopBtn) {
        const item = shopBtn.dataset.item;
        showToast(`Added "${item}" to your wishlist! 🛍️`, 'success');
        return;
      }
    });

    // Search Inputs (Desktop & Mobile, Debounced)
    let searchTimeout;
    document.querySelectorAll('.nav-search-input').forEach(input => {
      input.addEventListener('input', e => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
          state.searchQuery = e.target.value;
          document.querySelectorAll('.nav-search-input').forEach(other => {
            if (other !== e.target) other.value = e.target.value;
          });
          renderBlogFeed();
        }, 250);
      });
    });

    // Sort Dropdown
    document.getElementById('sort-select')?.addEventListener('change', e => {
      state.sortBy = e.target.value;
      renderBlogFeed();
    });

    // View Mode Toggle
    document.getElementById('view-grid-btn')?.addEventListener('click', () => {
      state.viewMode = 'grid';
      document.getElementById('view-grid-btn').classList.add('active');
      document.getElementById('view-list-btn').classList.remove('active');
      renderBlogFeed();
    });

    document.getElementById('view-list-btn')?.addEventListener('click', () => {
      state.viewMode = 'list';
      document.getElementById('view-list-btn').classList.add('active');
      document.getElementById('view-grid-btn').classList.remove('active');
      renderBlogFeed();
    });

    // Write Post Form Submit
    document.getElementById('post-form')?.addEventListener('submit', handlePostFormSubmit);

    // Open Write Studio Modal
    document.getElementById('btn-write-article')?.addEventListener('click', openCreatePostModal);

    // Offcanvas Bookmarks Trigger
    const bookmarksDrawer = document.getElementById('offcanvasBookmarks');
    bookmarksDrawer?.addEventListener('show.bs.offcanvas', renderBookmarksDrawer);

    // Newsletter Forms
    document.getElementById('newsletter-form')?.addEventListener('submit', handleNewsletterSubmit);
    document.getElementById('footer-newsletter-form')?.addEventListener('submit', handleNewsletterSubmit);

    // Reset Demo Data
    document.getElementById('btn-reset-demo-data')?.addEventListener('click', () => {
      if (confirm('Reset blog data to default lifestyle stories?')) {
        localStorage.removeItem('blogger_posts_v2');
        localStorage.removeItem('blogger_comments_v2');
        localStorage.removeItem('blogger_bookmarks');
        localStorage.removeItem('blogger_likes');
        loadStoredData();
        renderCategories();
        renderBlogFeed();
        renderTagCloud();
        renderTopReads();
        renderHeroProfile();
        updateBookmarkBadge();
        showToast('Blog stories reset to default! ✨', 'info');
      }
    });
  }

  function resetFilters() {
    state.activeCategory = 'All';
    state.activeTag = null;
    state.searchQuery = '';
    document.querySelectorAll('.nav-search-input').forEach(input => input.value = '');
    renderCategories();
    renderBlogFeed();
    renderTagCloud();
  }

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    const input = e.target.querySelector('input[type="email"]');
    if (input && input.value) {
      showToast(`Welcome to The Muse Club, ${escapeHtml(input.value)}! 💌`, 'success');
      input.value = '';
    }
  }

  // ==========================================================================
  // TOAST NOTIFICATIONS
  // ==========================================================================
  function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const iconMap = {
      success: 'bi-heart-fill text-danger',
      warning: 'bi-exclamation-triangle-fill text-warning',
      danger: 'bi-x-circle-fill text-danger',
      info: 'bi-stars text-primary'
    };

    const toastId = 'toast-' + Date.now();
    const toastHtml = `
      <div id="${toastId}" class="toast custom-toast align-items-center show" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="d-flex">
          <div class="toast-body d-flex align-items-center gap-2">
            <i class="bi ${iconMap[type] || iconMap.info} fs-5"></i>
            <span class="small fw-semibold font-serif">${message}</span>
          </div>
          <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
      </div>
    `;

    toastContainer.insertAdjacentHTML('beforeend', toastHtml);
    const toastEl = document.getElementById(toastId);
    
    setTimeout(() => {
      toastEl?.classList.remove('show');
      setTimeout(() => toastEl?.remove(), 300);
    }, 3500);
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();
