(function () {
  const THEMES = ["all", "courage", "friendship", "family", "dreams", "funny"];
  const STORAGE = "dqg-favorites-v1";
  const filtersEl = document.getElementById("filters");
  const card = document.getElementById("card");
  const quoteEl = document.getElementById("quote");
  const attrEl = document.getElementById("attr");
  const themePill = document.getElementById("theme-pill");
  const newBtn = document.getElementById("new");
  const speakBtn = document.getElementById("speak");
  const favBtn = document.getElementById("fav");
  const copyBtn = document.getElementById("copy");
  const shareBtn = document.getElementById("share");
  const favWrap = document.getElementById("favorites-wrap");
  const favList = document.getElementById("favorites");
  const toast = document.getElementById("toast");
  const sparkles = document.getElementById("sparkles");

  let quotes = [];
  let theme = "all";
  let current = null;
  let recent = [];

  function loadFavs() {
    try { return JSON.parse(localStorage.getItem(STORAGE) || "[]"); }
    catch (e) { return []; }
  }
  function saveFavs(ids) { localStorage.setItem(STORAGE, JSON.stringify(ids)); }

  function pool() {
    return theme === "all" ? quotes.slice() : quotes.filter((q) => q.theme === theme);
  }

  function pick() {
    const list = pool();
    if (!list.length) return null;
    const avoid = new Set(recent);
    let choices = list.filter((q) => !avoid.has(q.id));
    if (!choices.length) {
      recent = [];
      choices = list;
    }
    const next = choices[Math.floor(Math.random() * choices.length)];
    recent.push(next.id);
    if (recent.length > Math.min(8, Math.max(2, list.length - 1))) recent.shift();
    return next;
  }

  function burst() {
    const rect = newBtn.getBoundingClientRect();
    const colors = ["#ffd56a", "#ff5d7a", "#5ef0c3", "#cbb6ff", "#fff"];
    for (let i = 0; i < 16; i++) {
      const s = document.createElement("span");
      s.className = "burst";
      const angle = (Math.PI * 2 * i) / 16;
      const dist = 60 + Math.random() * 80;
      s.style.left = rect.left + rect.width / 2 + "px";
      s.style.top = rect.top + rect.height / 2 + "px";
      s.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      s.style.setProperty("--dy", Math.sin(angle) * dist + "px");
      s.style.background = colors[i % colors.length];
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 720);
    }
  }

  function renderFavorites() {
    const ids = loadFavs();
    const items = ids.map((id) => quotes.find((q) => q.id === id)).filter(Boolean);
    favWrap.hidden = items.length === 0;
    favList.innerHTML = "";
    items.forEach((q) => {
      const li = document.createElement("li");
      li.innerHTML = "<button type='button' data-remove='" + q.id + "'>Remove</button><p>“" +
        escapeHtml(q.text) + "”</p><span>" + escapeHtml(q.character) + " · " +
        escapeHtml(q.movie) + " (" + q.year + ")</span>";
      favList.appendChild(li);
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  function line(q) {
    return "“" + q.text + "” — " + q.character + ", " + q.movie + " (" + q.year + ")";
  }

  function show(q, animate) {
    current = q;
    themePill.textContent = q.theme;
    quoteEl.textContent = "“" + q.text + "”";
    attrEl.textContent = q.character + " · " + q.movie + " (" + q.year + ")";
    const fav = loadFavs().indexOf(q.id) !== -1;
    favBtn.setAttribute("aria-pressed", fav ? "true" : "false");
    favBtn.textContent = fav ? "Saved" : "Save favorite";
    if (animate) {
      card.classList.remove("pop");
      void card.offsetWidth;
      card.classList.add("pop");
      newBtn.classList.remove("pulse");
      void newBtn.offsetWidth;
      newBtn.classList.add("pulse");
      burst();
    }
  }

  function next(animate) {
    const q = pick();
    if (q) show(q, animate);
  }

  function buildFilters() {
    THEMES.forEach((t) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = t === "all" ? "All themes" : t.charAt(0).toUpperCase() + t.slice(1);
      b.setAttribute("aria-pressed", t === theme ? "true" : "false");
      b.dataset.theme = t;
      filtersEl.appendChild(b);
    });
  }

  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-theme]");
    if (!b) return;
    theme = b.dataset.theme;
    recent = [];
    Array.from(filtersEl.querySelectorAll("button")).forEach((btn) => {
      btn.setAttribute("aria-pressed", btn === b ? "true" : "false");
    });
    next(true);
  });

  newBtn.addEventListener("click", () => next(true));

  speakBtn.addEventListener("click", () => {
    if (!current || !window.speechSynthesis) {
      showToast("Read aloud is not available on this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(
      current.text + ". Said by " + current.character + ", in " + current.movie + "."
    );
    u.rate = 0.92;
    u.pitch = 1.05;
    window.speechSynthesis.speak(u);
  });

  favBtn.addEventListener("click", () => {
    if (!current) return;
    const ids = loadFavs();
    const i = ids.indexOf(current.id);
    if (i === -1) ids.unshift(current.id);
    else ids.splice(i, 1);
    saveFavs(ids);
    show(current, false);
    renderFavorites();
    showToast(i === -1 ? "Saved to favorites." : "Removed from favorites.");
  });

  favList.addEventListener("click", (e) => {
    const b = e.target.closest("[data-remove]");
    if (!b) return;
    saveFavs(loadFavs().filter((id) => id !== b.getAttribute("data-remove")));
    if (current) show(current, false);
    renderFavorites();
  });

  copyBtn.addEventListener("click", async () => {
    if (!current) return;
    const text = line(current);
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied to the clipboard.");
    } catch (err) {
      showToast("Could not copy automatically.");
    }
  });

  shareBtn.addEventListener("click", async () => {
    if (!current) return;
    const text = line(current);
    if (navigator.share) {
      try { await navigator.share({ text: text }); }
      catch (err) { /* user canceled */ }
    } else {
      try {
        await navigator.clipboard.writeText(text);
        showToast("Share is not available, so it was copied instead.");
      } catch (err) {
        showToast("Sharing is not available in this browser.");
      }
    }
  });

  fetch("data/quotes.json")
    .then((r) => {
      if (!r.ok) throw new Error("quotes " + r.status);
      return r.json();
    })
    .then((data) => {
      quotes = data.quotes || [];
      buildFilters();
      renderFavorites();
      next(false);
    })
    .catch(() => {
      themePill.textContent = "Oops";
      quoteEl.textContent = "The quote list could not be loaded. Try opening this page with a small local server, or refresh.";
    });
})();
