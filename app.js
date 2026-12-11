// PlayEarn List — unlock button wiring.
// Two separate OGAds lockers, kept minimal so visitors pick one clear path:
//  - Games buttons -> "PlayEarn US Games" (9v2o1g), JS locker loaded in
//    index.html; its trigger function is og_load(). The locker removes
//    itself after 1 completion and reveals the locked content in place.
//  - Survey button -> "Surveys & Gift Cards" (5n79rw) via its direct link,
//    so the survey path shows only survey/email offers, no app installs.

var lockerScriptLoaded = false;

function loadLockerScript(done) {
  if (lockerScriptLoaded || typeof og_load === 'function') {
    lockerScriptLoaded = true;
    done();
    return;
  }
  var s = document.createElement('script');
  s.type = 'text/javascript';
  s.id = 'ogjs';
  s.src = 'https://trkoffer.net/cl/js/9v2o1g';
  s.onload = function () { lockerScriptLoaded = true; done(); };
  s.onerror = function () {
    window.location.href = 'https://trkoffer.net/cl/i/9v2o1g';
  };
  document.body.appendChild(s);
}

function openLocker() {
  // Load the locker script only on click: loading it at page load made the
  // locker auto-trigger and redirect visitors before they saw the page.
  loadLockerScript(function () {
    if (typeof og_load === 'function') {
      og_load();
    } else {
      window.location.href = 'https://trkoffer.net/cl/i/9v2o1g';
    }
  });
}

function openSurveyLocker() {
  window.location.href = 'https://trkoffer.net/cl/i/5n79rw';
}

function openItalyLocker() {
  // Italy locker "PlayEarn IT Apps" (5n79p6): only the six boosted IT
  // offers (eBay, Enilive, HeyLight, Cleanfox iOS/Android, Audible paid sub).
  window.location.href = 'https://trkoffer.net/cl/i/5n79p6';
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

  var italyBtn = document.getElementById('unlock-btn-5');
  if (italyBtn) italyBtn.addEventListener('click', openItalyLocker);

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
