// Keep public installation instructions usable without scripting.
// Private release URLs must never replace the public guide links.
(function () {
  'use strict';
  var version = document.body.getAttribute('data-version');
  if (!version) return;
  document.querySelectorAll('[data-version-text]').forEach(function (el) {
    el.textContent = version;
  });
}());
