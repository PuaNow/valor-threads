(function () {
  var grid = document.getElementById("grid");
  var count = document.getElementById("count");
  var empty = document.getElementById("empty");
  var buttons = document.querySelectorAll(".filters [data-branch]");
  var dialog = document.getElementById("lightbox");
  var fullImg = document.getElementById("lb-img");
  var caption = document.getElementById("lb-cap");
  var frame = document.querySelector(".lb");
  var prev = document.querySelector(".lb-prev");
  var next = document.querySelector(".lb-next");

  if (!grid || !count) return;

  var cards = function () {
    return Array.prototype.slice.call(grid.querySelectorAll(".card"));
  };

  var visible = function () {
    return cards().filter(function (card) {
      return !card.hidden;
    });
  };

  var tally = { all: cards().length };
  cards().forEach(function (card) {
    var branch = card.dataset.branch;
    tally[branch] = (tally[branch] || 0) + 1;
  });

  buttons.forEach(function (button) {
    var n = tally[button.dataset.branch] || 0;
    var name = button.textContent.trim();
    button.setAttribute("aria-label", n === 1 ? name + ", 1 design" : name + ", " + n + " designs");
    var badge = document.createElement("span");
    badge.className = "filter-count";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = String(n);
    button.appendChild(badge);

    button.addEventListener("click", function () {
      var branch = button.dataset.branch;
      buttons.forEach(function (item) {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });
      var shown = 0;
      cards().forEach(function (card) {
        var show = branch === "all" || card.dataset.branch === branch;
        card.hidden = !show;
        if (show) shown += 1;
      });
      count.textContent = shown === 1 ? "Showing 1 design" : "Showing " + shown + " designs";
      if (empty) empty.hidden = shown !== 0;
    });
  });

  if (!dialog || typeof dialog.showModal !== "function" || !fullImg || !caption) return;

  var current = 0;

  function metaFor(card) {
    var title = card.querySelector("h2").textContent.trim();
    var year = card.querySelector("time").textContent.trim();
    var branch = card.querySelector(".branch").textContent.trim();
    var formation = card.querySelector(".formation");
    var formationText = formation ? formation.textContent.trim() : "";
    var bits = [year, branch];
    if (formationText) bits.push(formationText);
    return { title: title, detail: bits.join(" · ") };
  }

  function showAt(index) {
    var items = visible();
    if (!items.length) return;
    current = (index + items.length) % items.length;
    var card = items[current];
    var link = card.querySelector(".thumb");
    var thumb = link.querySelector("img");
    var meta = metaFor(card);

    fullImg.classList.add("is-loading");
    fullImg.alt = thumb.getAttribute("alt") || meta.title;
    fullImg.onload = function () {
      fullImg.classList.remove("is-loading");
    };
    fullImg.onerror = function () {
      fullImg.classList.remove("is-loading");
    };
    fullImg.src = link.getAttribute("href");

    caption.textContent = "";
    var strong = document.createElement("strong");
    strong.id = "lb-title";
    strong.textContent = meta.title;
    var span = document.createElement("span");
    span.textContent = meta.detail;
    caption.appendChild(strong);
    caption.appendChild(span);

    var solo = items.length < 2;
    prev.hidden = solo;
    next.hidden = solo;
  }

  function openFrom(link) {
    var items = visible();
    var card = link.closest(".card");
    var index = items.indexOf(card);
    showAt(index < 0 ? 0 : index);
    if (!dialog.open) dialog.showModal();
  }

  grid.addEventListener("click", function (event) {
    var link = event.target.closest("a.thumb");
    if (!link || !grid.contains(link)) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    openFrom(link);
  });

  prev.addEventListener("click", function () {
    showAt(current - 1);
  });
  next.addEventListener("click", function () {
    showAt(current + 1);
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog || event.target === frame) dialog.close();
  });

  document.querySelector(".lb-close").addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showAt(current - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showAt(current + 1);
    }
  });

  dialog.addEventListener("close", function () {
    fullImg.removeAttribute("src");
  });
})();
