/**
 * PrepAI — Theme, Workspace Shell, Quick Jump & UI Controller
 * Manages light/dark preference, sidebar rail state, Zen mode, and tabbed showcases.
 */
(function () {
  'use strict';

  var THEME_KEY = 'prepai_theme';
  var SIDEBAR_KEY = 'prepai_sidebar_collapsed';

  function getSavedTheme() {
    try {
      var t = localStorage.getItem(THEME_KEY);
      if (t === 'light' || t === 'dark') return t;
    } catch (e) {}
    return 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#09090b' : '#ffffff');

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      var isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      var icon = btn.querySelector('i');
      if (icon) {
        icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      }
      var label = btn.querySelector('.theme-label');
      if (label) label.textContent = isDark ? 'Light' : 'Dark';
    });

    window.dispatchEvent(new CustomEvent('prepai:themechange', { detail: { theme: theme } }));
  }

  // Apply immediately before paint to minimize flash
  applyTheme(getSavedTheme());

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getSavedTheme());

    // Theme toggle buttons
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
        applyTheme(next);
      });
    });

    // Populate user info in topbar/sidebar badges if present on pages other than dashboard
    try {
      var userRaw = localStorage.getItem('user');
      if (userRaw) {
        var u = JSON.parse(userRaw);
        var name = (u && u.fullName && u.fullName.trim()) ? u.fullName.trim() : '';
        if (name) {
          var first = name.split(' ')[0];
          var navName = document.getElementById('navUserName');
          var navAv = document.getElementById('navAvatar');
          if (navName && navName.textContent === 'Candidate') navName.textContent = name;
          if (navAv && navAv.textContent === 'C') navAv.textContent = first.charAt(0).toUpperCase();
        }
      }
    } catch (e) {}

    // App shell collapsible sidebar (desktop) + mobile drawer
    var shell = document.querySelector('.app-shell');
    var sidebar = document.getElementById('appSidebar');
    var collapseBtn = document.getElementById('sidebarCollapseBtn');
    var mobileSidebarBtn = document.getElementById('mobileSidebarToggle');
    var sidebarBackdrop = document.getElementById('sidebarBackdrop');

    if (shell && sidebar) {
      try {
        if (localStorage.getItem(SIDEBAR_KEY) === '1' && window.innerWidth > 1024) {
          shell.classList.add('sidebar-collapsed');
          if (collapseBtn) collapseBtn.setAttribute('aria-expanded', 'false');
        }
      } catch (e) {}

      if (collapseBtn) {
        collapseBtn.addEventListener('click', function () {
          var collapsed = shell.classList.toggle('sidebar-collapsed');
          collapseBtn.setAttribute('aria-expanded', String(!collapsed));
          try { localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0'); } catch (e) {}
        });
      }

      function closeMobileSidebar() {
        sidebar.classList.remove('mobile-open');
        if (sidebarBackdrop) sidebarBackdrop.classList.remove('open');
        if (mobileSidebarBtn) mobileSidebarBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      }

      if (mobileSidebarBtn) {
        mobileSidebarBtn.addEventListener('click', function () {
          var isOpen = sidebar.classList.toggle('mobile-open');
          if (sidebarBackdrop) sidebarBackdrop.classList.toggle('open', isOpen);
          mobileSidebarBtn.setAttribute('aria-expanded', String(isOpen));
          document.body.classList.toggle('nav-open', isOpen);
        });
      }

      if (sidebarBackdrop) {
        sidebarBackdrop.addEventListener('click', closeMobileSidebar);
      }

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && sidebar.classList.contains('mobile-open')) {
          closeMobileSidebar();
        }
      });
    }

    // Zen mode toggle on coding IDE
    var zenBtn = document.getElementById('zenModeBtn');
    if (zenBtn) {
      zenBtn.addEventListener('click', function () {
        var active = document.body.classList.toggle('is-zen');
        zenBtn.setAttribute('aria-pressed', String(active));
        var label = zenBtn.querySelector('span');
        if (label) label.textContent = active ? 'Exit Zen' : 'Zen Mode';
        window.setTimeout(function () {
          window.dispatchEvent(new Event('resize'));
        }, 120);
      });
    }

    // Generic accessible tabs controller ([data-tab-group])
    document.querySelectorAll('[data-tab-group]').forEach(function (group) {
      var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
      var panels = Array.prototype.slice.call(group.querySelectorAll('[role="tabpanel"]'));

      function selectTab(targetTab, focusIt) {
        var targetId = targetTab.getAttribute('data-tab-target');
        tabs.forEach(function (t) {
          var selected = t === targetTab;
          t.setAttribute('aria-selected', String(selected));
          t.classList.toggle('active', selected);
          t.tabIndex = selected ? 0 : -1;
        });
        panels.forEach(function (p) {
          var match = p.id === targetId;
          if (match) p.removeAttribute('hidden');
          else p.setAttribute('hidden', '');
        });
        if (focusIt) targetTab.focus();
      }

      tabs.forEach(function (tab, idx) {
        tab.addEventListener('click', function () { selectTab(tab, false); });
        tab.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            var next = e.key === 'ArrowRight'
              ? tabs[(idx + 1) % tabs.length]
              : tabs[(idx - 1 + tabs.length) % tabs.length];
            selectTab(next, true);
          } else if (e.key === 'Home') {
            e.preventDefault();
            selectTab(tabs[0], true);
          } else if (e.key === 'End') {
            e.preventDefault();
            selectTab(tabs[tabs.length - 1], true);
          }
        });
      });
    });

    // Quick-jump command palette (<dialog>)
    var cmdDialog = document.getElementById('quickJumpDialog');
    var cmdInput = document.getElementById('quickJumpInput');
    var cmdItems = cmdDialog ? Array.prototype.slice.call(cmdDialog.querySelectorAll('.cmd-item')) : [];

    function openCmd() {
      if (!cmdDialog || typeof cmdDialog.showModal !== 'function') return;
      if (cmdInput) cmdInput.value = '';
      filterCmd('');
      cmdDialog.showModal();
      if (cmdInput) cmdInput.focus();
    }

    function filterCmd(q) {
      var query = (q || '').trim().toLowerCase();
      cmdItems.forEach(function (item) {
        var hay = (item.textContent || '').toLowerCase() + ' ' + (item.getAttribute('data-keywords') || '').toLowerCase();
        item.hidden = query !== '' && hay.indexOf(query) === -1;
      });
    }

    if (cmdDialog) {
      document.querySelectorAll('[data-cmd-open]').forEach(function (trigger) {
        trigger.addEventListener('click', openCmd);
      });

      document.addEventListener('keydown', function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          if (cmdDialog.open) cmdDialog.close();
          else openCmd();
        }
      });

      cmdDialog.addEventListener('click', function (e) {
        if (e.target === cmdDialog) cmdDialog.close();
      });

      if (cmdInput) {
        cmdInput.addEventListener('input', function () { filterCmd(cmdInput.value); });
      }

      cmdItems.forEach(function (item) {
        item.addEventListener('click', function () {
          if (item.hasAttribute('data-cmd-theme')) {
            var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
            applyTheme(next);
          }
          cmdDialog.close();
        });
      });
    }
  });
})();
