document.addEventListener("DOMContentLoaded", function () {
  // Light / dark toggle (top-right). The choice is kept per visitor.
  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var root = document.documentElement;
      var dark = root.dataset.theme !== "dark";
      if (dark) root.dataset.theme = "dark"; else delete root.dataset.theme;
      try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
    });
  }

  // Equations: render with KaTeX; raw TeX stays visible if KaTeX fails to load.
  if (window.katex) {
    document.querySelectorAll(".eq[data-tex]").forEach(function (el) {
      try {
        katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false });
        el.classList.add("rendered");
      } catch (e) { /* keep raw TeX */ }
    });
  }

  // Videos: show the expected file path when a file is missing.
  var icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h11a2 2 0 0 1 2 2v2.5l4-2.5v10l-4-2.5V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/></svg>';
  function showPlaceholder(video, path) {
    if (!video.parentElement) return;
    var ph = document.createElement("div");
    ph.className = "placeholder";
    ph.innerHTML = icon + "<span>Video goes here</span><code>" + path + "</code>";
    video.parentElement.replaceChild(ph, video);
  }
  document.querySelectorAll("video source").forEach(function (src) {
    var video = src.parentElement;
    var path = src.getAttribute("src");
    // The 404 can arrive before this script runs, so check the current state too.
    if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      showPlaceholder(video, path);
      return;
    }
    src.addEventListener("error", function () { showPlaceholder(video, path); });
    fetch(path, { method: "HEAD" }).then(function (r) {
      if (!r.ok) showPlaceholder(video, path);
    }).catch(function () { /* file:// or offline: leave the player */ });
  });

  // Example descriptions: clamp to three lines with a toggle.
  document.querySelectorAll(".ex").forEach(function (card) {
    var desc = card.querySelector(".desc");
    if (desc.scrollHeight <= desc.clientHeight + 2) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "more";
    btn.textContent = "More";
    btn.addEventListener("click", function () {
      var open = card.classList.toggle("open");
      btn.textContent = open ? "Less" : "More";
    });
    desc.after(btn);
  });

  // Genre filter.
  var chips = document.querySelectorAll(".chip[data-genre]");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      var g = chip.dataset.genre;
      document.querySelectorAll(".ex").forEach(function (card) {
        card.hidden = !(g === "all" || card.dataset.genre === g);
      });
    });
  });

  // Copy BibTeX.
  document.querySelectorAll(".copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = document.getElementById(btn.dataset.target).textContent;
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = "Copy"; }, 1500);
      });
    });
  });
});

// Clip switcher for the in-betweening comparison.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".clip-player").forEach(function (player) {
    var video = player.querySelector("video");
    var caption = player.querySelector(".clip-caption");
    var chips = player.querySelectorAll(".chip[data-src]");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        video.src = chip.dataset.src;
        if (caption) caption.textContent = chip.dataset.caption || "";
        video.play().catch(function () {});
      });
    });
  });
});
