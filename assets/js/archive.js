(function () {
  'use strict';

  // 1. Hero slideshow (replicates original Vegas fade on s1/s2/s3)
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    var current = 0;
    setInterval(function () {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 6000);
  }

  // 2. Graceful handling for external storage images not present in assets/storage/
  function handleMissingImage(img) {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = '1';
    var filename = img.dataset.storageFile || 'image';
    var cardContainer = img.closest('.item.image, .rec-img, .program-hero-poster');
    if (cardContainer) {
      cardContainer.classList.add('img-missing');
      return;
    }
    var placeholder = document.createElement('span');
    placeholder.className = 'archive-missing-img';
    placeholder.innerHTML =
      '<i class="fa fa-picture-o" aria-hidden="true"></i> ' +
      '<span>Archived photo (external storage): <code>' +
      filename.replace(/[<>&"]/g, '') +
      '</code></span>';
    if (img.parentNode) {
      img.parentNode.replaceChild(placeholder, img);
    }
  }

  var storageImgs = document.querySelectorAll('img[data-storage-file]');
  storageImgs.forEach(function (img) {
    img.addEventListener('error', function () {
      handleMissingImage(img);
    });
    if (img.complete && img.naturalWidth === 0) {
      handleMissingImage(img);
    }
  });

  // 3. Client-side search & status filter on index.html
  var keywordInput = document.getElementById('search-keyword');
  var searchBtn = document.getElementById('search-submit');
  var filterPills = document.querySelectorAll('.filter-pill');
  var cards = document.querySelectorAll('.item-box.real-item');
  var countEl = document.getElementById('search-count');
  var activeFilter = 'active';

  function applyFilter() {
    if (!cards.length) return;
    var q = (keywordInput ? keywordInput.value : '').trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var status = card.dataset.status || 'active';
      var haystack = (card.dataset.search || '').toLowerCase();
      var statusOk = activeFilter === 'all' || status === activeFilter;
      var queryOk = !q || haystack.indexOf(q) !== -1;
      if (statusOk && queryOk) {
        card.classList.remove('is-hidden');
        visible++;
      } else {
        card.classList.add('is-hidden');
      }
    });
    if (countEl) {
      countEl.textContent = 'Showing ' + visible + ' of ' + cards.length + ' programs';
    }
  }

  if (keywordInput) {
    keywordInput.addEventListener('input', applyFilter);
    keywordInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyFilter();
      }
    });
  }
  if (searchBtn) {
    searchBtn.addEventListener('click', applyFilter);
  }
  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      filterPills.forEach(function (p) {
        p.classList.remove('active');
      });
      pill.classList.add('active');
      activeFilter = pill.dataset.filter || 'active';
      applyFilter();
    });
  });
  if (cards.length) {
    applyFilter();
  }

  // 4. Head message notification (matches original #head-msg behavior)
  window.showArchiveMsg = function (text) {
    var bar = document.getElementById('head-msg');
    var msg = document.getElementById('msg');
    if (!bar || !msg) return;
    msg.textContent = text;
    bar.style.transition = 'top 0.45s ease';
    bar.style.top = '0px';
    clearTimeout(window.__headMsgTimer);
    window.__headMsgTimer = setTimeout(function () {
      bar.style.top = '-100px';
    }, 2800);
  };
})();
