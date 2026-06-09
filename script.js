const FAVORITES_KEY = "ai-rank-favorites";

const aiTools = [
  {
    id: "chatgpt",
    rank: 1,
    name: "ChatGPT",
    icon: "GPT",
    iconClass: "chatgpt",
    tag: "総合力 No.1",
    tagGold: true,
    crown: true,
    summary: "何でも相談できる万能AI。はじめての1つに最適。",
    description:
      "OpenAIが提供する対話型AIです。レポートの構成案、英語の添削、プログラミングの質問、就活のES添削など、幅広い用途に対応します。日本語も自然に使えます。",
    features: ["レポート作成", "英語学習", "プログラミング", "就活対策"],
    strength: "なんでも相談できる",
    free: "無料プランあり",
    scene: "初めてAIを使う人",
    url: "https://chat.openai.com/",
    hype: "🔥 最多支持",
  },
  {
    id: "claude",
    rank: 2,
    name: "Claude",
    icon: "CL",
    iconClass: "claude",
    tag: "文章力に強い",
    tagGold: false,
    crown: false,
    summary: "長文の読み書き・分析が得意。レポート向き。",
    description:
      "Anthropic社のAIです。長い文章を読み込んで要約したり、論理的な文章を書いたりするのが得意です。レポートや卒論の下書き、文献の整理に向いています。",
    features: ["長文要約", "論文読解", "文章添削", "アイデア出し"],
    strength: "長文の読み書き",
    free: "無料プランあり",
    scene: "レポート・論文",
    url: "https://claude.ai/",
    hype: "📝 レポート派",
  },
  {
    id: "perplexity",
    rank: 3,
    name: "Perplexity",
    icon: "PX",
    iconClass: "perplexity",
    tag: "リサーチ特化",
    tagGold: false,
    crown: false,
    summary: "調べ物に強い。出典付きで答えてくれる。",
    description:
      "検索とAIを組み合わせたツールです。質問すると、インターネット上の情報を調べて、出典（参照元）付きで回答してくれます。レポートの参考文献探しや、最新ニュースの調査に便利です。",
    features: ["文献検索", "出典表示", "最新情報", "ファクトチェック"],
    strength: "調べ物・出典付き回答",
    free: "無料プランあり",
    scene: "調べ物・リサーチ",
    url: "https://www.perplexity.ai/",
    hype: "🔍 調べ物最強",
  },
  {
    id: "notebooklm",
    rank: 4,
    name: "NotebookLM",
    icon: "NL",
    iconClass: "notebooklm",
    tag: "資料学習向け",
    tagGold: false,
    crown: false,
    summary: "自分の資料を読み込んで質問できる学習AI。",
    description:
      "Googleが提供するAIノートツールです。PDFやGoogleドキュメントなど自分の資料をアップロードして、その内容について質問できます。授業のスライドや教科書を読み込んで復習するのに最適です。",
    features: ["PDF読み込み", "資料要約", "試験対策", "音声解説"],
    strength: "自分の資料を学習",
    free: "無料",
    scene: "授業資料の復習",
    url: "https://notebooklm.google.com/",
    hype: "📚 試験前に神",
  },
];

const state = {
  searchQuery: "",
  filterMode: "all",
  favorites: new Set(),
};

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY));
    if (Array.isArray(saved)) {
      state.favorites = new Set(saved);
    }
  } catch {
    state.favorites = new Set();
  }
}

function saveFavorites() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify([...state.favorites]));
}

function isFavorite(id) {
  return state.favorites.has(id);
}

function toggleFavorite(id) {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
  } else {
    state.favorites.add(id);
  }
  saveFavorites();
  updateFavCounts();
  renderAll();
}

function getSearchableText(tool) {
  return [
    tool.name,
    tool.tag,
    tool.summary,
    tool.description,
    tool.strength,
    tool.scene,
    tool.free,
    tool.hype,
    ...tool.features,
  ]
    .join(" ")
    .toLowerCase();
}

function getFilteredTools() {
  const query = state.searchQuery.trim().toLowerCase();

  return aiTools.filter((tool) => {
    if (state.filterMode === "favorites" && !isFavorite(tool.id)) {
      return false;
    }
    if (query && !getSearchableText(tool).includes(query)) {
      return false;
    }
    return true;
  });
}

function getFavoriteTools() {
  return aiTools.filter((tool) => isFavorite(tool.id));
}

function buildCardHTML(tool, options = {}) {
  const { compact = false, showRank = true } = options;
  const fav = isFavorite(tool.id);

  return `
    <div class="card-shine" aria-hidden="true"></div>
    ${tool.crown && showRank ? '<div class="crown-badge anim-wiggle">👑</div>' : ""}
    <button
      type="button"
      class="fav-btn${fav ? " fav-btn--active" : ""}"
      data-fav-id="${tool.id}"
      aria-label="${fav ? `${tool.name}をお気に入りから削除` : `${tool.name}をお気に入りに追加`}"
      aria-pressed="${fav}"
    >
      <svg class="fav-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    </button>
    ${showRank ? `<div class="hype-badge">${tool.hype}</div>` : ""}
    <div class="rank-left">
      ${showRank ? `<div class="rank-badge rank-${tool.rank} anim-pop-badge">${tool.rank}</div>` : ""}
      <div class="tool-icon tool-icon--${tool.iconClass}">${tool.icon}</div>
    </div>
    <div class="rank-content">
      <h3>
        ${tool.name}
        <span class="rank-tag${tool.tagGold ? " rank-tag--gold" : ""}">${tool.tag}</span>
      </h3>
      <p class="rank-summary">${tool.summary}</p>
      ${compact ? "" : `<p class="rank-desc">${tool.description}</p>`}
      <div class="rank-features">
        ${tool.features.map((f, i) => `<span class="feature-tag visible" style="--tag-delay: ${i * 0.05}s">${f}</span>`).join("")}
      </div>
      <a href="${tool.url}" class="rank-link" target="_blank" rel="noopener noreferrer">
        公式サイトを開く
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </a>
    </div>
  `;
}

function renderRanking() {
  const list = document.getElementById("ranking-list");
  const emptyState = document.getElementById("empty-state");
  const resultText = document.getElementById("search-result-text");
  const filtered = getFilteredTools();

  list.innerHTML = "";

  filtered.forEach((tool, index) => {
    const card = document.createElement("article");
    card.className = `rank-card shine-card visible${tool.rank === 1 ? " rank-card--top" : ""}`;
    card.dataset.toolId = tool.id;
    card.style.transitionDelay = `${index * 0.1}s`;
    card.innerHTML = buildCardHTML(tool);
    list.appendChild(card);
  });

  const hasFilter = state.searchQuery.trim() || state.filterMode === "favorites";
  emptyState.hidden = filtered.length > 0;

  if (hasFilter) {
    resultText.textContent = `${filtered.length}件ヒット（全${aiTools.length}件中）`;
  } else {
    resultText.textContent = "";
  }

  initTiltEffect();
}

function renderFavorites() {
  const list = document.getElementById("favorites-list");
  const empty = document.getElementById("favorites-empty");
  const favTools = getFavoriteTools();

  list.innerHTML = "";

  favTools.forEach((tool, index) => {
    const card = document.createElement("article");
    card.className = "rank-card shine-card fav-card visible";
    card.dataset.toolId = tool.id;
    card.style.transitionDelay = `${index * 0.1}s`;
    card.innerHTML = buildCardHTML(tool, { compact: true, showRank: true });
    list.appendChild(card);
  });

  empty.hidden = favTools.length > 0;
  list.hidden = favTools.length === 0;
}

function renderCompareTable() {
  const tbody = document.getElementById("compare-table-body");
  const filtered = getFilteredTools();
  const filteredIds = new Set(filtered.map((t) => t.id));

  tbody.innerHTML = "";

  aiTools.forEach((tool, index) => {
    const row = document.createElement("tr");
    row.className = "table-row-reveal visible";
    row.dataset.toolId = tool.id;
    row.hidden = !filteredIds.has(tool.id);
    row.style.transitionDelay = `${index * 0.08}s`;
    row.innerHTML = `
      <td>
        <span class="rank-dot rank-dot--${tool.rank}"></span>${tool.name}
        ${isFavorite(tool.id) ? '<span class="table-fav" aria-label="お気に入り">♥</span>' : ""}
      </td>
      <td>${tool.strength}</td>
      <td>${tool.free}</td>
      <td>${tool.scene}</td>
    `;
    tbody.appendChild(row);
  });
}

function updateFavCounts() {
  const count = state.favorites.size;
  const navCount = document.getElementById("nav-fav-count");
  const pillCount = document.getElementById("pill-fav-count");

  if (navCount) {
    navCount.textContent = count;
    navCount.hidden = count === 0;
  }
  if (pillCount) {
    pillCount.textContent = count;
  }
}

function renderAll() {
  renderRanking();
  renderFavorites();
  renderCompareTable();
}

function initSearch() {
  const input = document.getElementById("search-input");
  const clearBtn = document.getElementById("search-clear");
  const pills = document.querySelectorAll(".filter-pill");

  input.addEventListener("input", () => {
    state.searchQuery = input.value;
    clearBtn.hidden = !input.value;
    renderAll();
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    state.searchQuery = "";
    clearBtn.hidden = true;
    input.focus();
    renderAll();
  });

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("filter-pill--active"));
      pill.classList.add("filter-pill--active");
      state.filterMode = pill.dataset.filter;
      renderAll();
    });
  });
}

function initFavoriteButtons() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".fav-btn");
    if (!btn) return;

    const id = btn.dataset.favId;
    if (!id) return;

    toggleFavorite(id);

    btn.classList.add("fav-btn--pop");
    setTimeout(() => btn.classList.remove("fav-btn--pop"), 400);
  });
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    ".reveal, .guide-step"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealElements.forEach((el) => observer.observe(el));
}

function animateCounters() {
  const counters = document.querySelectorAll(".engagement-value");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const duration = 2000;
        const start = performance.now();

        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(target * eased).toLocaleString();
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

function initParticles() {
  const canvas = document.getElementById("particles");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  let animId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(60, Math.floor(window.innerWidth / 20));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.1,
      hue: Math.random() > 0.5 ? 210 : 190,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 80%, 65%, ${p.opacity})`;
      ctx.fill();
    });

    animId = requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });

  return () => cancelAnimationFrame(animId);
}

function initCopyLink() {
  const btn = document.getElementById("copy-link-btn");
  const toast = document.getElementById("copy-toast");

  if (!btn || !toast) return;

  btn.addEventListener("click", async () => {
    const text = window.location.href;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const input = document.createElement("input");
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }

    toast.classList.add("show");
    btn.classList.add("copied");

    setTimeout(() => {
      toast.classList.remove("show");
      btn.classList.remove("copied");
    }, 2500);
  });
}

function initTiltEffect() {
  if (window.matchMedia("(max-width: 768px)").matches) return;

  document.querySelectorAll(".rank-card").forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "true";

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function initNavScroll() {
  const nav = document.querySelector(".nav");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      nav.classList.add("nav--scrolled");
    } else {
      nav.classList.remove("nav--scrolled");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadFavorites();
  updateFavCounts();
  initSearch();
  initFavoriteButtons();
  renderAll();
  initScrollReveal();
  animateCounters();
  initParticles();
  initCopyLink();
  initNavScroll();
});
