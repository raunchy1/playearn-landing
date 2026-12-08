// PlayEarn List — unlock button wiring.
// OGAds Content Locker "PlayEarn US Games" (9v2o1g) script is loaded in
// index.html; its trigger function is og_load(). The locker removes itself
// after 1 completion and reveals the locked content in place.

function openLocker() {
  if (typeof og_load === 'function') {
    og_load();
  } else {
    // Fallback if the locker script failed to load (e.g. ad blocker):
    // send the visitor to the locker's direct link.
    window.location.href = 'https://trkoffer.net/cl/i/9v2o1g';
  }
}

function closeLocker() {
  var modal = document.getElementById('locker-modal');
  if (modal) {
    modal.hidden = true;
    document.body.style.overflow = '';
  }
}

document.addEventListener('DOMContentLoaded', function () {
  ['unlock-btn', 'unlock-btn-2', 'unlock-btn-3'].forEach(function (id) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', openLocker);
  });

  var closeBtn = document.getElementById('locker-close');
  if (closeBtn) closeBtn.addEventListener('click', closeLocker);

  var modal = document.getElementById('locker-modal');
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeLocker();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLocker();
  });
});
