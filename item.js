async function loadItemDetail() {
  const params = new URLSearchParams(window.location.search);
  const itemId = params.get("id");

  const titleEl = document.getElementById("detail-title");
  const metaEl = document.getElementById("detail-meta");
  const descEl = document.getElementById("detail-description");
  const imgEl = document.getElementById("detail-image");
  const downloadEl = document.getElementById("detail-download");

  try {
    const res = await fetch("data/shop.json");
    const items = await res.json();
    const item = items.find((entry) => entry.id === itemId);

    if (!item) {
      titleEl.textContent = "sorry, item not found";
      descEl.textContent = "check the link or go home...";
      imgEl.style.display = "none";
      downloadEl.style.display = "none";
      return;
    }

    document.title = `${item.title} — browny's archive`;
    metaEl.textContent = `${item.label} · ${item.format}`;
    titleEl.textContent = item.title;
    descEl.textContent = item.description;

    if (item.image) {
      imgEl.src = item.image;
      imgEl.alt = item.title;
      imgEl.style.display = "block";
    } else {
      imgEl.removeAttribute("src");
      imgEl.style.display = "none";
    }

    downloadEl.href = item.fileUrl;
  } catch (err) {
    console.error("item details failed to load, and here's why:", err);
    titleEl.textContent = "sorry, the item could not load";
    descEl.textContent = "please try reloading the page.";
    imgEl.style.display = "none";
    downloadEl.style.display = "none";
  }
}

loadItemDetail();
