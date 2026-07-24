(function () {
  var ZOOM_SCALE = 2.2;

  document.addEventListener('DOMContentLoaded', function () {
    var lightbox = document.getElementById('lightbox');
    var stage = document.getElementById('lightboxStage');
    var img = document.getElementById('lightboxImg');
    var tagEl = document.getElementById('lightboxTag');
    var nameEl = document.getElementById('lightboxName');
    var closeBtn = document.getElementById('lightboxClose');
    var prevBtn = document.getElementById('lightboxPrev');
    var nextBtn = document.getElementById('lightboxNext');

    var thumbs = Array.prototype.slice.call(document.querySelectorAll('.galeria-grid .dish img'));
    if (!lightbox || thumbs.length === 0) return;

    var items = thumbs.map(function (thumbImg) {
      return { src: thumbImg.getAttribute('src'), key: thumbImg.getAttribute('data-key') };
    });

    var currentIndex = -1;
    var lastFocused = null;

    var zoomed = false, tx = 0, ty = 0;
    var dragging = false, moved = false, startX = 0, startY = 0, startTx = 0, startTy = 0;

    function currentLang() {
      return document.documentElement.lang || 'es';
    }

    function renderCaption() {
      var item = items[currentIndex];
      if (!item || !window.jdrI18n) return;
      tagEl.textContent = window.jdrI18n.translate(currentLang(), item.key + '.tag');
      nameEl.textContent = window.jdrI18n.translate(currentLang(), item.key + '.name');
      img.alt = nameEl.textContent;
    }

    function applyTransform() {
      img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + (zoomed ? ZOOM_SCALE : 1) + ')';
    }

    function resetZoom() {
      zoomed = false;
      tx = 0;
      ty = 0;
      stage.classList.remove('zoomed');
      applyTransform();
    }

    function clampPan() {
      var rect = stage.getBoundingClientRect();
      var maxX = (rect.width * (ZOOM_SCALE - 1)) / 2;
      var maxY = (rect.height * (ZOOM_SCALE - 1)) / 2;
      tx = Math.max(-maxX, Math.min(maxX, tx));
      ty = Math.max(-maxY, Math.min(maxY, ty));
    }

    function show(index) {
      currentIndex = (index + items.length) % items.length;
      resetZoom();
      img.src = items[currentIndex].src;
      renderCaption();
    }

    function open(index) {
      lastFocused = document.activeElement;
      show(index);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      closeBtn.focus();
      document.addEventListener('keydown', onKeydown);
    }

    function close() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      resetZoom();
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKeydown);
      if (lastFocused) lastFocused.focus();
    }

    function next() { show(currentIndex + 1); }
    function prev() { show(currentIndex - 1); }

    function onKeydown(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    }

    document.querySelectorAll('.galeria-grid .dish').forEach(function (dish, index) {
      dish.addEventListener('click', function () { open(index); });
    });

    img.addEventListener('pointerdown', function (e) {
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      startTx = tx;
      startTy = ty;
      img.setPointerCapture(e.pointerId);
    });

    img.addEventListener('pointermove', function (e) {
      if (!dragging || !zoomed) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      tx = startTx + dx;
      ty = startTy + dy;
      clampPan();
      applyTransform();
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      if (!moved) {
        zoomed = !zoomed;
        if (!zoomed) { tx = 0; ty = 0; }
        clampPan();
        applyTransform();
        stage.classList.toggle('zoomed', zoomed);
      }
    }

    img.addEventListener('pointerup', endDrag);
    img.addEventListener('pointercancel', endDrag);
    img.addEventListener('click', function (e) { e.stopPropagation(); });

    closeBtn.addEventListener('click', close);
    nextBtn.addEventListener('click', function (e) { e.stopPropagation(); next(); });
    prevBtn.addEventListener('click', function (e) { e.stopPropagation(); prev(); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target === stage) close();
    });

    document.addEventListener('jdr:languagechange', function () {
      if (lightbox.classList.contains('open')) renderCaption();
    });
  });
})();
