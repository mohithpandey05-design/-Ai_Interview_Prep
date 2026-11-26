/**
 * PrepAI — Shared auth page enhancements.
 *
 * Progressive enhancement only: every auth form still submits and validates
 * through its own page script (login.js, signup.js, …). Nothing here changes
 * the showAlert() contract those scripts rely on.
 *
 * Note: OTP auto-advance/paste is owned by verify-otp.js — deliberately not
 * duplicated here, since two handlers would advance focus twice per keystroke.
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var toggles = document.querySelectorAll('[data-toggle-password]');

    Array.prototype.forEach.call(toggles, function (btn) {
      btn.addEventListener('click', function () {
        var input = document.getElementById(btn.getAttribute('data-toggle-password'));
        if (!input) return;

        var showing = input.type === 'text';
        input.type = showing ? 'password' : 'text';
        btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');

        var icon = btn.querySelector('i');
        if (icon) icon.className = showing ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash';
      });
    });
  });
})();
