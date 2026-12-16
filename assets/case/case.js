// Case-study pages: separate EN (/work/*.html) and AR (/ar/work/*.html) URLs.
(function () {
  document.addEventListener('click', function (e) {
    var backBtn = e.target.closest && e.target.closest('.cs-back');
    if (backBtn) {
      try { sessionStorage.setItem('al_return_from_sub', '1'); } catch (err) {}
    }
  });
})();
