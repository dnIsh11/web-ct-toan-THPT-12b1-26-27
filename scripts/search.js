(async function () {
  "use strict";
 
  // ===== Cấu hình =====
  const SEARCH_URL  = "/search";   // trang kết quả khi nhấn Enter mà không chọn gợi ý
  const MAX_RESULTS = 8;
 
  const data = await fetch("../data/search_data.json");
  const DATA = await data.json();
 
  const root  = document.querySelector(".site-search");
  if (!root) return;
  const input = root.querySelector("input");
  if (!input) return;
 
  // Tạo danh sách gợi ý nếu HTML chưa có sẵn
  let list = root.querySelector(".site-search__list");
  if (!list) {
    list = document.createElement("ul");
    list.className = "site-search__list";
    list.hidden = true;
    root.appendChild(list);
  }
  list.id = list.id || "site-search-suggestions";
  list.setAttribute("role", "listbox");
 
  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-haspopup", "listbox");
  input.setAttribute("aria-controls", list.id);
  input.setAttribute("aria-expanded", "false");
 
  let items = [];
  let activeIndex = -1;
 
  // Bỏ dấu + hạ chữ thường, từng ký tự một để chỉ số khớp với chuỗi gốc
  const fold = s =>
    Array.from(s.normalize("NFC"))
      .map(c => c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase())
      .join("");
 
  const escapeHtml = s =>
    s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
 
  function highlight(text, start, length) {
    const t = text.normalize("NFC");
    return escapeHtml(t.slice(0, start)) +
           "<mark>" + escapeHtml(t.slice(start, start + length)) + "</mark>" +
           escapeHtml(t.slice(start + length));
  }
 
  function search(query) {
    const fq = fold(query);
    return DATA
      .map(d => ({ d, idx: fold(d.title).indexOf(fq) }))
      .filter(r => r.idx !== -1)
      .sort((a, b) => a.idx - b.idx || a.d.title.length - b.d.title.length)
      .slice(0, MAX_RESULTS)
      .map(r => Object.assign({}, r.d, { idx: r.idx, len: fq.length }));
  }
 
  function render() {
    const q = input.value.trim();
    if (!q) return close();
 
    const results = search(q);
    list.innerHTML = results.length
      ? results.map((r, i) => 
          `<li class="site-search__item" id="site-search-opt-${i}" role="option" data-url=".${escapeHtml(r.url)}">` +
            `<span>${highlight(r.title, r.idx, r.len)}</span>` +
            (r.meta ? `<span class="site-search__meta">${escapeHtml(r.meta)}</span>` : "") +
          `</li>`).join("")
      : `<li class="site-search__empty" role="presentation">Không có gợi ý phù hợp</li>`;
 
    items = Array.from(list.querySelectorAll(".site-search__item"));
    activeIndex = -1;
    input.removeAttribute("aria-activedescendant");
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }
 
  function close() {
    list.hidden = true;
    list.innerHTML = "";
    items = [];
    activeIndex = -1;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  }
 
  function setActive(i) {
    items.forEach(el => el.classList.remove("is-active"));
    activeIndex = i;
    if (i >= 0) {
      items[i].classList.add("is-active");
      items[i].scrollIntoView({ block: "nearest" });
      input.setAttribute("aria-activedescendant", items[i].id);
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  }
 
  function go() {
    if (activeIndex >= 0) {
      location.href = items[activeIndex].dataset.url;
      return;
    }
    const q = input.value.trim();
    if (q) location.href = SEARCH_URL + "?q=" + encodeURIComponent(q);
  }
 
  input.addEventListener("input", render);
  input.addEventListener("focus", () => { if (input.value.trim()) render(); });
 
  input.addEventListener("keydown", e => {
    const open = !list.hidden && items.length;
    if (e.key === "ArrowDown" && open) {
      e.preventDefault();
      setActive((activeIndex + 1) % items.length);
    } else if (e.key === "ArrowUp" && open) {
      e.preventDefault();
      setActive((activeIndex - 1 + items.length) % items.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go();
    } else if (e.key === "Escape") {
      close();
    }
  });
 
  // mousedown (không phải click) để không bị mất focus trước khi chọn
  list.addEventListener("mousedown", e => {
    const li = e.target.closest(".site-search__item");
    if (li) {
      e.preventDefault();
      location.href = li.dataset.url;
    }
  });
 
  root.addEventListener("submit", e => { e.preventDefault(); go(); });
 
  document.addEventListener("click", e => {
    if (!root.contains(e.target)) close();
  });
})();
 