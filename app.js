// PlayEarn List — unlock button wiring.
// Two separate OGAds lockers, kept minimal so visitors pick one clear path:
//  - Games buttons -> "PlayEarn US Games" (9v2o1g), JS locker loaded in
//    index.html; its trigger function is og_load(). The locker removes
//    itself after 1 completion and reveals the locked content in place.
//  - Survey button -> "Surveys & Gift Cards" (5n79rw) via its direct link,
//    so the survey path shows only survey/email offers, no app installs.

function openLocker() {
  if (typeof og_load === 'function') {
    og_load();
  } else {
    // Fallback if the locker script failed to load (e.g. ad blocker):
    // send the visitor to the locker's direct link.
    window.location.href = 'https://trkoffer.net/cl/i/9v2o1g';
  }
}

function openSurveyLocker() {
  window.location.href = 'https://trkoffer.net/cl/i/5n79rw';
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

  var surveyBtn = document.getElementById('unlock-btn-4');
  if (surveyBtn) surveyBtn.addEventListener('click', openSurveyLocker);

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
