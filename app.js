const TIP_STORAGE_KEY = "personal_kofi_tips";

function getTipCount() {
  const saved = Number(localStorage.getItem(TIP_STORAGE_KEY) || "0");
  return Number.isNaN(saved) ? 0 : saved;
}

function renderTipCounter() {
  const count = getTipCount();
  const badge = document.getElementById("tip-count");
  badge.textContent = `${count} personal ${count === 1 ? "tip" : "tips"} logged`;
}

function setupTips() {
  renderTipCounter();
  const tipBtn = document.getElementById("tip-btn");
  tipBtn.addEventListener("click", () => {
    const nextCount = getTipCount() + 1;
    localStorage.setItem(TIP_STORAGE_KEY, String(nextCount));
    renderTipCounter();
  });
}

function setupTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const panels = {
    posts: document.getElementById("posts-section"),
    shop: document.getElementById("shop-section")
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => b.classList.toggle("active", b === btn));
      Object.entries(panels).forEach(([key, panel]) => {
        panel.classList.toggle("active", key === target);
      });
    });
  });
}

function renderPosts(posts, activeTag = "All") {
  const listEl = document.getElementById("posts-list");
  const filtered =
    activeTag === "All"
      ? posts
      : posts.filter((post) => post.tag === activeTag);

  listEl.innerHTML = "";

  filtered.forEach((post) => {
    const article = document.createElement("article");
    article.className = "card";

    const imageHtml = post.image
      ? `<img src="${post.image}" alt="${post.title}" />`
      : "";

    article.innerHTML = `
      ${imageHtml}
      <div class="card-body">
        <div class="card-meta">${post.date} · ${post.tag}</div>
        <h2>${post.title}</h2>
        <p>${post.body}</p>
      </div>
    `;
    listEl.appendChild(article);
  });
}

function setupPostFilters(posts) {
  const filtersEl = document.getElementById("post-filters");
  const tags = ["All", ...new Set(posts.map((post) => post.tag).filter(Boolean))];
  let activeTag = "All";

  filtersEl.innerHTML = "";
  tags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn ${tag === activeTag ? "active" : ""}`;
    btn.textContent = tag;
    btn.addEventListener("click", () => {
      activeTag = tag;
      filtersEl.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b.textContent === activeTag);
      });
      renderPosts(posts, activeTag);
    });
    filtersEl.appendChild(btn);
  });

  renderPosts(posts, activeTag);
}

function renderShopItems(items) {
  const shopEl = document.getElementById("shop-list");
  shopEl.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("a");
    card.className = "card card-link";
    card.href = `item.html?id=${encodeURIComponent(item.id)}`;

    const imageHtml = item.image
      ? `<img src="${item.image}" alt="${item.title}" />`
      : "";

    card.innerHTML = `
      ${imageHtml}
      <div class="card-body">
        <div class="card-meta">${item.label} · ${item.format}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="card-footer">
          <span class="download-link">Open Page →</span>
        </div>
      </div>
    `;

    shopEl.appendChild(card);
  });
}

async function init() {
  setupTips();
  setupTabs();

  try {
    const [postsRes, shopRes] = await Promise.all([
      fetch("data/posts.json"),
      fetch("data/shop.json")
    ]);
    const [posts, shopItems] = await Promise.all([
      postsRes.json(),
      shopRes.json()
    ]);

    setupPostFilters(posts);
    renderShopItems(shopItems);
  } catch (err) {
    console.error("Failed to load site data:", err);
  }
}

init();
