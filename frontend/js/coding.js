document.addEventListener('DOMContentLoaded', async () => {
  const token = localStorage.getItem('token');
  if (!token) { window.location.href = 'login.html'; return; }

  const baseUrl = window.API_BASE_URL || '';
  const notify = (msg, type) =>
    (window.showToast ? window.showToast(msg, type || 'info') : alert(msg));

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  let currentUserId = 'anon';
  try {
    const rawUser = localStorage.getItem('user');
    if (rawUser) currentUserId = JSON.parse(rawUser).id || 'anon';
  } catch (e) {}

  // Logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.clear();
      window.location.href = 'login.html';
    });
  }

  // Ace Editor setup + LeetCode shortcuts + font size persistence
  const editor = ace.edit('editor');
  const langSelect = document.getElementById('langSelect');
  const fontSizeLabel = document.getElementById('fontSizeLabel');
  const cursorPosLabel = document.getElementById('cursorPosLabel');
  const toolbarStatus = document.getElementById('editorToolbarStatus');

  function syncAceTheme() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    editor.setTheme(isLight ? 'ace/theme/chrome' : 'ace/theme/tomorrow_night');
  }
  syncAceTheme();
  window.addEventListener('prepai:themechange', syncAceTheme);

  let editorFontSize = parseInt(localStorage.getItem('prepai_editor_font') || '14', 10);
  if (!Number.isFinite(editorFontSize) || editorFontSize < 11 || editorFontSize > 22) editorFontSize = 14;

  function applyEditorFont(size) {
    editorFontSize = Math.max(11, Math.min(22, size));
    editor.setFontSize(`${editorFontSize}px`);
    if (fontSizeLabel) fontSizeLabel.textContent = `${editorFontSize}px`;
    localStorage.setItem('prepai_editor_font', String(editorFontSize));
  }

  editor.session.setMode('ace/mode/python');
  editor.setOptions({
    fontSize: `${editorFontSize}px`,
    showPrintMargin: false,
    enableBasicAutocompletion: true,
    enableLiveAutocompletion: true,
    tabSize: 4,
    useSoftTabs: true
  });
  applyEditorFont(editorFontSize);

  if (cursorPosLabel) {
    editor.selection.on('changeCursor', () => {
      const pos = editor.getCursorPosition();
      cursorPosLabel.textContent = `Ln ${pos.row + 1}, Col ${pos.column + 1}`;
    });
  }

  editor.commands.addCommand({
    name: 'runSampleCases',
    bindKey: { win: 'Ctrl-Enter', mac: 'Command-Enter' },
    exec: () => document.getElementById('runCodeBtn').click()
  });
  editor.commands.addCommand({
    name: 'submitSolution',
    bindKey: { win: 'Ctrl-Shift-Enter', mac: 'Command-Shift-Enter' },
    exec: () => document.getElementById('submitCodeBtn').click()
  });

  // State
  let questions = [];
  let currentQIndex = 0;
  let userResults = {};
  let sessionSubmissions = {};
  let activeTestCases = [];
  let activeCaseIndex = 0;
  let activeLang = langSelect.value || 'python';
  let suppressDraftSave = false;

  const ACE_MODES = { cpp: 'c_cpp', java: 'java', python: 'python', javascript: 'javascript' };

  function draftKey(qId, lang) {
    return `prepai_draft_${currentUserId}_${qId}_${lang}`;
  }

  function saveCurrentDraft() {
    if (suppressDraftSave || !questions[currentQIndex]) return;
    const q = questions[currentQIndex];
    try {
      localStorage.setItem(draftKey(q._id, activeLang), editor.getValue());
    } catch (e) {}
  }

  editor.session.on('change', saveCurrentDraft);

  function getStarterCode(q, lang) {
    if (q && q.starterCode && q.starterCode[lang]) return q.starterCode[lang];
    return '';
  }

  function loadEditorCode(q, lang, forceStarter = false) {
    activeLang = lang;
    editor.session.setMode(`ace/mode/${ACE_MODES[lang] || 'python'}`);

    let codeToLoad = getStarterCode(q, lang);
    if (!forceStarter && q) {
      try {
        const saved = localStorage.getItem(draftKey(q._id, lang));
        if (saved !== null && saved.trim() !== '') codeToLoad = saved;
      } catch (e) {}
    }

    suppressDraftSave = true;
    editor.setValue(codeToLoad || '');
    editor.clearSelection();
    suppressDraftSave = false;
    updateSignatureIndicators(q);
  }

  function updateSignatureIndicators(q) {
    const modeLabel = document.getElementById('editorModeLabel');
    const sigBar = document.getElementById('signaturePreviewBar');
    const sigCode = document.getElementById('signaturePreviewCode');

    if (q && q.functionSignature && q.functionSignature.methodName) {
      const sig = q.functionSignature;
      if (modeLabel) modeLabel.textContent = `Solution.${sig.methodName}`;
      if (sigBar && sigCode) {
        sigCode.textContent = `Solution.${sig.methodName}(${sig.paramHint || ''}) -> ${sig.returnType || 'any'}`;
        sigBar.classList.remove('hidden');
      }
    } else {
      if (modeLabel) modeLabel.textContent = 'Standard Program';
      if (sigBar) sigBar.classList.add('hidden');
    }
  }

  langSelect.addEventListener('change', (e) => {
    saveCurrentDraft();
    const newLang = e.target.value;
    if (questions[currentQIndex]) {
      loadEditorCode(questions[currentQIndex], newLang);
    } else {
      editor.session.setMode(`ace/mode/${ACE_MODES[newLang] || 'python'}`);
      activeLang = newLang;
    }
  });

  // Editor toolbar actions + accessible toolbar fallback when focusgroup is absent
  const fontDecBtn = document.getElementById('fontDecBtn');
  const fontIncBtn = document.getElementById('fontIncBtn');
  const copyCodeBtn = document.getElementById('copyCodeBtn');
  const resetCodeBtn = document.getElementById('resetCodeBtn');
  const maxEditorBtn = document.getElementById('maxEditorBtn');
  const codingWorkspace = document.getElementById('codingWorkspace');

  if (fontDecBtn) fontDecBtn.addEventListener('click', () => applyEditorFont(editorFontSize - 1));
  if (fontIncBtn) fontIncBtn.addEventListener('click', () => applyEditorFont(editorFontSize + 1));

  if (copyCodeBtn) {
    copyCodeBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(editor.getValue());
        if (toolbarStatus) toolbarStatus.textContent = 'Code copied to clipboard';
        notify('Code copied', 'success');
      } catch (e) {
        if (toolbarStatus) toolbarStatus.textContent = 'Copy failed';
        notify('Clipboard copy blocked', 'error');
      }
    });
  }

  if (resetCodeBtn) {
    resetCodeBtn.addEventListener('click', () => {
      const q = questions[currentQIndex];
      if (!q) return;
      try { localStorage.removeItem(draftKey(q._id, langSelect.value)); } catch (e) {}
      loadEditorCode(q, langSelect.value, true);
      if (toolbarStatus) toolbarStatus.textContent = 'Starter function restored';
      notify('Reset to predefined starter code', 'info');
    });
  }

  if (maxEditorBtn && codingWorkspace) {
    maxEditorBtn.addEventListener('click', () => {
      const isMax = codingWorkspace.classList.toggle('is-editor-maximized');
      maxEditorBtn.setAttribute('aria-pressed', String(isMax));
      window.setTimeout(() => editor.resize(), 60);
    });
  }

  const zenModeBtn = document.getElementById('zenModeBtn');
  if (zenModeBtn) {
    zenModeBtn.addEventListener('click', () => {
      window.setTimeout(() => editor.resize(), 80);
    });
  }

  // Roving tabindex fallback for role="toolbar" when native focusgroup is unsupported
  const toolbarEl = document.querySelector('.editor-toolbar-actions[role="toolbar"]');
  if (toolbarEl && !('focusGroup' in HTMLElement.prototype)) {
    const items = Array.from(toolbarEl.querySelectorAll('button'));
    items.forEach((b, i) => { b.tabIndex = i === 0 ? 0 : -1; });
    toolbarEl.addEventListener('focusin', ({ target }) => {
      if (items.includes(target)) {
        items.forEach((b) => { b.tabIndex = b === target ? 0 : -1; });
      }
    });
    toolbarEl.addEventListener('keydown', (e) => {
      const idx = items.indexOf(document.activeElement);
      if (idx === -1) return;
      const rtl = getComputedStyle(toolbarEl).direction === 'rtl';
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + (rtl ? -1 : 1) + items.length) % items.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx + (rtl ? 1 : -1) + items.length) % items.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = items.length - 1;
      if (nextIdx !== -1) {
        e.preventDefault();
        items[nextIdx].focus();
      }
    });
  }

  // Stopwatch timer
  let stopwatchSeconds = 0;
  let stopwatchRunning = false;
  let stopwatchHandle = null;
  const stopwatchDisplay = document.getElementById('stopwatchDisplay');
  const timerToggleBtn = document.getElementById('timerToggleBtn');
  const timerResetBtn = document.getElementById('timerResetBtn');

  function formatStopwatch(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startStopwatch() {
    if (stopwatchHandle) clearInterval(stopwatchHandle);
    stopwatchRunning = true;
    if (timerToggleBtn) timerToggleBtn.setAttribute('aria-pressed', 'true');
    stopwatchHandle = setInterval(() => {
      if (!stopwatchRunning) return;
      stopwatchSeconds++;
      if (stopwatchDisplay) stopwatchDisplay.textContent = formatStopwatch(stopwatchSeconds);
    }, 1000);
  }

  if (timerToggleBtn) {
    timerToggleBtn.addEventListener('click', () => {
      stopwatchRunning = !stopwatchRunning;
      timerToggleBtn.setAttribute('aria-pressed', String(stopwatchRunning));
    });
  }
  if (timerResetBtn) {
    timerResetBtn.addEventListener('click', () => {
      stopwatchSeconds = 0;
      if (stopwatchDisplay) stopwatchDisplay.textContent = '00:00';
    });
  }

  // Draggable split pane resizers (pointer + keyboard)
  const verticalResizer = document.getElementById('verticalResizer');
  const horizontalResizer = document.getElementById('horizontalResizer');
  const testDrawer = document.getElementById('testDrawer');

  function setLeftPanePct(pct) {
    const clamped = Math.max(25, Math.min(72, pct));
    if (codingWorkspace) codingWorkspace.style.setProperty('--left-pane-pct', `${clamped}%`);
    if (verticalResizer) verticalResizer.setAttribute('aria-valuenow', String(Math.round(clamped)));
    editor.resize();
  }

  function setDrawerHeightPx(px) {
    const clamped = Math.max(130, Math.min(520, px));
    if (codingWorkspace) codingWorkspace.style.setProperty('--drawer-height', `${clamped}px`);
    if (horizontalResizer) horizontalResizer.setAttribute('aria-valuenow', String(Math.round(clamped)));
    editor.resize();
  }

  if (verticalResizer && codingWorkspace) {
    let draggingV = false;
    verticalResizer.addEventListener('pointerdown', (e) => {
      draggingV = true;
      verticalResizer.classList.add('is-dragging');
      verticalResizer.setPointerCapture(e.pointerId);
    });
    verticalResizer.addEventListener('pointermove', (e) => {
      if (!draggingV) return;
      const rect = codingWorkspace.getBoundingClientRect();
      if (rect.width > 0) setLeftPanePct(((e.clientX - rect.left) / rect.width) * 100);
    });
    verticalResizer.addEventListener('pointerup', () => {
      draggingV = false;
      verticalResizer.classList.remove('is-dragging');
    });
    verticalResizer.addEventListener('dblclick', () => setLeftPanePct(44));
    verticalResizer.addEventListener('keydown', (e) => {
      const curr = parseFloat(verticalResizer.getAttribute('aria-valuenow') || '44');
      if (e.key === 'ArrowLeft') { e.preventDefault(); setLeftPanePct(curr - 2); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); setLeftPanePct(curr + 2); }
    });
  }

  if (horizontalResizer && codingWorkspace && testDrawer) {
    let draggingH = false;
    horizontalResizer.addEventListener('pointerdown', (e) => {
      draggingH = true;
      horizontalResizer.classList.add('is-dragging');
      horizontalResizer.setPointerCapture(e.pointerId);
      expandDrawerIfCollapsed();
    });
    horizontalResizer.addEventListener('pointermove', (e) => {
      if (!draggingH) return;
      const rightPanelRect = document.getElementById('rightPanel').getBoundingClientRect();
      setDrawerHeightPx(rightPanelRect.bottom - e.clientY);
    });
    horizontalResizer.addEventListener('pointerup', () => {
      draggingH = false;
      horizontalResizer.classList.remove('is-dragging');
    });
    horizontalResizer.addEventListener('dblclick', () => setDrawerHeightPx(250));
    horizontalResizer.addEventListener('keydown', (e) => {
      const curr = parseFloat(horizontalResizer.getAttribute('aria-valuenow') || '250');
      if (e.key === 'ArrowUp') { e.preventDefault(); expandDrawerIfCollapsed(); setDrawerHeightPx(curr + 24); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); expandDrawerIfCollapsed(); setDrawerHeightPx(curr - 24); }
    });
  }

  // Problem List Modal + Full 502-Problem LeetCode Catalog Explorer
  const probListModal = document.getElementById('probListModal');
  const closeProbListModalBtn = document.getElementById('closeProbListModalBtn');
  const probListTableBody = document.getElementById('probListTableBody');
  const probListBtn = document.getElementById('probListBtn');
  const browseCatalogBtn = document.getElementById('browseCatalogBtn');
  const plTabCatalog = document.getElementById('plTabCatalog');
  const plTabRound = document.getElementById('plTabRound');
  const plTotalBadge = document.getElementById('plTotalBadge');
  const plRoundCount = document.getElementById('plRoundCount');
  const catalogFiltersBar = document.getElementById('catalogFiltersBar');
  const catalogPaginationBar = document.getElementById('catalogPaginationBar');
  const catalogSearchInput = document.getElementById('catalogSearchInput');
  const catalogTopicSelect = document.getElementById('catalogTopicSelect');
  const catalogDiffSelect = document.getElementById('catalogDiffSelect');
  const catalogRangeInfo = document.getElementById('catalogRangeInfo');
  const catalogPrevBtn = document.getElementById('catalogPrevBtn');
  const catalogNextBtn = document.getElementById('catalogNextBtn');
  const catalogPageLabel = document.getElementById('catalogPageLabel');

  let lastModalOpener = null;
  let modalMode = 'catalog'; // 'catalog' | 'round'
  let catalogPage = 1;
  let catalogTotal = 0;
  let catalogTopicsLoaded = false;
  let historyLoaded = false;

  async function ensureHistoryLoaded() {
    if (historyLoaded) return;
    historyLoaded = true;
    try {
      const historyRes = await fetch(`${baseUrl}/api/coding/result`, { headers: { 'Authorization': `Bearer ${token}` } });
      if (historyRes && historyRes.ok) {
        const hData = await historyRes.json().catch(() => null);
        if (hData && Array.isArray(hData.results)) {
          hData.results.forEach((r) => {
            const qKey = typeof r.questionId === 'object' ? (r.questionId._id || r.questionId.id) : r.questionId;
            if (!qKey) return;
            const mapped = {
              ...r,
              status: r.status === 'PASS' ? 'Accepted' : (r.status === 'FAIL' ? 'Wrong Answer' : r.status)
            };
            userResults[qKey] = mapped;
            sessionSubmissions[qKey] = [mapped];
          });
        }
      }
    } catch (e) {}
  }

  function setModalMode(mode) {
    modalMode = mode;
    if (plTabCatalog) {
      plTabCatalog.classList.toggle('active', mode === 'catalog');
      plTabCatalog.setAttribute('aria-selected', String(mode === 'catalog'));
    }
    if (plTabRound) {
      plTabRound.classList.toggle('active', mode === 'round');
      plTabRound.setAttribute('aria-selected', String(mode === 'round'));
    }
    if (catalogFiltersBar) catalogFiltersBar.classList.toggle('hidden', mode !== 'catalog');
    if (catalogPaginationBar) catalogPaginationBar.classList.toggle('hidden', mode !== 'catalog');
    if (mode === 'catalog') {
      loadCatalog(catalogPage);
    } else {
      renderProblemListModal();
    }
  }

  async function openProbModal(preferredMode) {
    lastModalOpener = document.activeElement;
    if (plRoundCount) plRoundCount.textContent = String(questions.length);
    if (probListModal) {
      probListModal.classList.remove('hidden');
      if (closeProbListModalBtn) closeProbListModalBtn.focus();
    }
    await ensureHistoryLoaded();
    const initialMode = preferredMode || (questions.length > 0 ? modalMode : 'catalog');
    setModalMode(initialMode);
  }
  function closeProbModal() {
    if (probListModal && !probListModal.classList.contains('hidden')) {
      probListModal.classList.add('hidden');
      if (lastModalOpener && document.contains(lastModalOpener)) lastModalOpener.focus();
    }
  }

  if (probListBtn) probListBtn.addEventListener('click', () => openProbModal());
  if (browseCatalogBtn) browseCatalogBtn.addEventListener('click', () => openProbModal('catalog'));
  if (plTabCatalog) plTabCatalog.addEventListener('click', () => setModalMode('catalog'));
  if (plTabRound) plTabRound.addEventListener('click', () => setModalMode('round'));
  if (closeProbListModalBtn) closeProbListModalBtn.addEventListener('click', closeProbModal);
  if (probListModal) {
    probListModal.addEventListener('click', (e) => {
      if (e.target === probListModal) closeProbModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !probListModal.classList.contains('hidden')) closeProbModal();
    });
  }

  async function openQuestionFromCatalog(questionId) {
    try {
      const res = await fetch(`${baseUrl}/api/coding/question/${questionId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok || !data.question) {
        notify(data.message || 'Failed to load question', 'error');
        return;
      }
      const q = data.question;
      let idx = questions.findIndex(item => item._id === q._id);
      if (idx === -1) {
        questions.push(q);
        idx = questions.length - 1;
      } else {
        questions[idx] = q;
      }
      if (plRoundCount) plRoundCount.textContent = String(questions.length);
      document.getElementById('startView').classList.add('hidden');
      codingWorkspace.classList.remove('hidden');
      loadQuestion(idx);
      if (!stopwatchRunning) startStopwatch();
      closeProbModal();
    } catch (e) {
      notify('Error loading selected problem.', 'error');
    }
  }

  async function loadCatalog(page = 1) {
    if (!probListTableBody) return;
    catalogPage = Math.max(1, page);
    const topic = catalogTopicSelect ? catalogTopicSelect.value : 'all';
    const difficulty = catalogDiffSelect ? catalogDiffSelect.value : '';
    const search = catalogSearchInput ? catalogSearchInput.value.trim() : '';
    const limit = 50;

    probListTableBody.innerHTML = '<tr><td colspan="6" class="text-center py-4">Loading DSA sheet problems…</td></tr>';

    try {
      const qs = new URLSearchParams({ topic, difficulty, search, page: String(catalogPage), limit: String(limit) });
      const res = await fetch(`${baseUrl}/api/coding/catalog?${qs.toString()}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) {
        probListTableBody.innerHTML = `<tr><td colspan="6" class="text-center py-4">${escapeHtml(data.message || 'Failed to load catalog')}</td></tr>`;
        return;
      }

      catalogTotal = data.total || 0;
      if (plTotalBadge && topic === 'all' && !difficulty && !search) {
        plTotalBadge.textContent = String(catalogTotal);
      }

      if (!catalogTopicsLoaded && Array.isArray(data.topics) && catalogTopicSelect) {
        catalogTopicsLoaded = true;
        const totalAll = data.topics.reduce((acc, t) => acc + (t.count || 0), 0);
        catalogTopicSelect.innerHTML = `<option value="all">All Topics (${totalAll})</option>` +
          data.topics.map(t => `<option value="${escapeHtml(t.topic)}">${escapeHtml(t.topic)} (${t.count})</option>`).join('');
        if (topic && topic !== 'all') catalogTopicSelect.value = topic;
      }

      const items = data.items || [];
      if (items.length === 0) {
        probListTableBody.innerHTML = '<tr><td colspan="6" class="text-center py-4">No problems match the selected filters.</td></tr>';
      } else {
        probListTableBody.innerHTML = '';
        items.forEach((item, i) => {
          const tr = document.createElement('tr');
          const diffClass = (item.difficulty || 'Easy').toLowerCase();
          const solved = isQuestionSolved(item._id);
          const isActive = questions[currentQIndex] && questions[currentQIndex]._id === item._id;
          const statusHtml = solved
            ? '<span class="badge badge-success"><i class="fa-solid fa-check"></i> Solved</span>'
            : (isActive ? '<span class="badge badge-primary">Active</span>' : '<span class="pl-status-none">Solve</span>');

          const numLabel = item.sheetSr || ((catalogPage - 1) * limit + i + 1);
          tr.innerHTML = `
            <td class="pl-idx">${numLabel}</td>
            <td class="pl-title">
              <div>${escapeHtml(item.title)}</div>
              ${item.subtopic ? `<div class="pl-sub">${escapeHtml(item.subtopic)}</div>` : ''}
            </td>
            <td><span class="diff-badge badge-${escapeHtml(diffClass)}">${escapeHtml(item.difficulty || 'Easy')}</span></td>
            <td class="pl-topics">${escapeHtml((item.topics || [item.category]).join(', '))}</td>
            <td class="pl-acc">${escapeHtml(item.acceptanceRate || '—')}</td>
            <td class="pl-action">${statusHtml}</td>
          `;
          tr.addEventListener('click', () => openQuestionFromCatalog(item._id));
          probListTableBody.appendChild(tr);
        });
      }

      const totalPages = Math.max(1, Math.ceil(catalogTotal / limit));
      const startNum = catalogTotal === 0 ? 0 : (catalogPage - 1) * limit + 1;
      const endNum = Math.min(catalogTotal, catalogPage * limit);
      if (catalogRangeInfo) catalogRangeInfo.textContent = `Showing ${startNum}–${endNum} of ${catalogTotal} problems`;
      if (catalogPageLabel) catalogPageLabel.textContent = `Page ${catalogPage} / ${totalPages}`;
      if (catalogPrevBtn) catalogPrevBtn.disabled = catalogPage <= 1;
      if (catalogNextBtn) catalogNextBtn.disabled = catalogPage >= totalPages;
    } catch (e) {
      probListTableBody.innerHTML = '<tr><td colspan="6" class="text-center py-4">Network error loading catalog.</td></tr>';
    }
  }

  let searchDebounce = null;
  if (catalogSearchInput) {
    catalogSearchInput.addEventListener('input', () => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => loadCatalog(1), 220);
    });
  }
  if (catalogTopicSelect) catalogTopicSelect.addEventListener('change', () => loadCatalog(1));
  if (catalogDiffSelect) catalogDiffSelect.addEventListener('change', () => loadCatalog(1));
  if (catalogPrevBtn) catalogPrevBtn.addEventListener('click', () => loadCatalog(catalogPage - 1));
  if (catalogNextBtn) catalogNextBtn.addEventListener('click', () => loadCatalog(catalogPage + 1));

  function isQuestionSolved(qId) {
    const r = userResults[qId];
    return Boolean(r && (r.status === 'Accepted' || r.status === 'PASS'));
  }

  function updateProgressChip() {
    const chip = document.getElementById('probProgressChip');
    const solvedPill = document.getElementById('probSolvedPill');
    const solvedCount = questions.filter(q => isQuestionSolved(q._id)).length;
    if (chip && questions.length > 0) {
      chip.textContent = `${currentQIndex + 1}/${questions.length} · ${solvedCount} Solved`;
    }
    if (solvedPill && questions[currentQIndex]) {
      solvedPill.classList.toggle('hidden', !isQuestionSolved(questions[currentQIndex]._id));
    }
  }

  function renderProblemListModal() {
    if (!probListTableBody || !questions) return;
    if (questions.length === 0) {
      probListTableBody.innerHTML = '<tr><td colspan="6" class="text-center py-4">No active practice round yet. Switch to <strong>All DSA Sheet (502)</strong> or click Launch Practice Round.</td></tr>';
      return;
    }
    probListTableBody.innerHTML = '';
    questions.forEach((q, idx) => {
      const tr = document.createElement('tr');
      const diffClass = (q.difficulty || 'Easy').toLowerCase();
      const solved = isQuestionSolved(q._id);
      const statusHtml = solved
        ? '<span class="badge badge-success"><i class="fa-solid fa-check"></i> Solved</span>'
        : (idx === currentQIndex ? '<span class="badge badge-primary">Active</span>' : '<span class="pl-status-none">Unattempted</span>');

      tr.innerHTML = `
        <td class="pl-idx">${q.sheetSr || (idx + 1)}</td>
        <td class="pl-title">${escapeHtml(q.title)}</td>
        <td><span class="diff-badge badge-${escapeHtml(diffClass)}">${escapeHtml(q.difficulty || 'Easy')}</span></td>
        <td class="pl-topics">${escapeHtml((q.topics || q.tags || []).join(', '))}</td>
        <td class="pl-acc">${escapeHtml(q.acceptanceRate || '—')}</td>
        <td class="pl-action">${statusHtml}</td>
      `;

      tr.addEventListener('click', () => {
        loadQuestion(idx);
        closeProbModal();
      });

      probListTableBody.appendChild(tr);
    });
  }

  // Launch & hydrate prior submissions cleanly
  const startTestBtn = document.getElementById('startTestBtn');
  startTestBtn.addEventListener('click', async () => {
    const btnText = startTestBtn.querySelector('.btn-text');
    const spinner = startTestBtn.querySelector('.spinner');
    if (btnText) btnText.classList.add('hidden');
    if (spinner) spinner.classList.remove('hidden');
    startTestBtn.disabled = true;

    try {
      const [startRes] = await Promise.all([
        fetch(`${baseUrl}/api/coding/start`, { headers: { 'Authorization': `Bearer ${token}` } }),
        ensureHistoryLoaded()
      ]);
      const data = await startRes.json();

      if (startRes.ok && data.questions && data.questions.length > 0) {
        questions = data.questions;
        if (plRoundCount) plRoundCount.textContent = String(questions.length);
        if (data.selectedRole) {
          const badge = document.getElementById('topRoleBadge');
          if (badge) badge.innerHTML = `<i class="fa-solid fa-code-branch" aria-hidden="true"></i> Track: ${escapeHtml(data.selectedRole)}`;
        }

        document.getElementById('startView').classList.add('hidden');
        codingWorkspace.classList.remove('hidden');

        loadQuestion(0);
        startStopwatch();
      } else {
        notify(data.message || 'Failed to start coding round', 'error');
      }
    } catch (e) {
      notify('Network error starting coding assessment.', 'error');
    } finally {
      if (btnText) btnText.classList.remove('hidden');
      if (spinner) spinner.classList.add('hidden');
      startTestBtn.disabled = false;
    }
  });

  // Navigation Controls
  document.getElementById('prevProbBtn').addEventListener('click', () => {
    if (currentQIndex > 0) loadQuestion(currentQIndex - 1);
  });
  document.getElementById('nextProbBtn').addEventListener('click', () => {
    if (currentQIndex < questions.length - 1) loadQuestion(currentQIndex + 1);
  });
  document.getElementById('shuffleProbBtn').addEventListener('click', () => {
    if (questions.length > 0) loadQuestion(Math.floor(Math.random() * questions.length));
  });

  // Editable Testcase Console Management
  const testcaseInputEl = document.getElementById('testcaseInputDisplay');
  const testcaseOutputEl = document.getElementById('testcaseOutputDisplay');
  const tcInputCasesBar = document.getElementById('tcInputCasesBar');
  const addCustomCaseBtn = document.getElementById('addCustomCaseBtn');
  const resetCasesBtn = document.getElementById('resetCasesBtn');

  function getDefaultCasesForQuestion(q) {
    if (q && q.testCases && q.testCases.length > 0) {
      return q.testCases.map(tc => ({
        input: tc.input || '',
        output: tc.output || tc.expectedOutput || '',
        isCustom: false
      }));
    }
    return [{
      input: (q && q.sampleInput) || '',
      output: (q && q.sampleOutput) || '',
      isCustom: false
    }];
  }

  function renderTestcaseTabs() {
    if (!tcInputCasesBar) return;
    tcInputCasesBar.innerHTML = '';
    activeTestCases.forEach((tc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tc-case-pill ${idx === activeCaseIndex ? 'active' : ''}`;
      btn.textContent = tc.isCustom ? `Custom ${idx + 1}` : `Case ${idx + 1}`;
      btn.addEventListener('click', () => selectTestcase(idx));
      tcInputCasesBar.appendChild(btn);
    });
    syncTestcaseFields();
  }

  function selectTestcase(idx) {
    activeCaseIndex = Math.max(0, Math.min(idx, activeTestCases.length - 1));
    document.querySelectorAll('#tcInputCasesBar .tc-case-pill').forEach((b, i) => {
      b.classList.toggle('active', i === activeCaseIndex);
    });
    syncTestcaseFields();
  }

  function syncTestcaseFields() {
    const tc = activeTestCases[activeCaseIndex] || { input: '', output: '' };
    if (testcaseInputEl) {
      if ('value' in testcaseInputEl) testcaseInputEl.value = tc.input || '';
      else testcaseInputEl.textContent = tc.input || '';
    }
    if (testcaseOutputEl) {
      if ('value' in testcaseOutputEl) testcaseOutputEl.value = tc.output || '';
      else testcaseOutputEl.textContent = tc.output || '';
    }
  }

  if (testcaseInputEl) {
    testcaseInputEl.addEventListener('input', () => {
      if (activeTestCases[activeCaseIndex]) {
        activeTestCases[activeCaseIndex].input = testcaseInputEl.value;
      }
    });
  }
  if (testcaseOutputEl) {
    testcaseOutputEl.addEventListener('input', () => {
      if (activeTestCases[activeCaseIndex]) {
        activeTestCases[activeCaseIndex].output = testcaseOutputEl.value;
        activeTestCases[activeCaseIndex].isCustom = true;
      }
    });
  }

  if (addCustomCaseBtn) {
    addCustomCaseBtn.addEventListener('click', () => {
      if (activeTestCases.length >= 6) {
        notify('Maximum 6 active testcases allowed.', 'info');
        return;
      }
      const base = activeTestCases[activeCaseIndex] || activeTestCases[0] || { input: '', output: '' };
      activeTestCases.push({ input: base.input || '', output: '', isCustom: true });
      activeCaseIndex = activeTestCases.length - 1;
      renderTestcaseTabs();
      if (testcaseInputEl && typeof testcaseInputEl.focus === 'function') testcaseInputEl.focus();
    });
  }

  if (resetCasesBtn) {
    resetCasesBtn.addEventListener('click', () => {
      const q = questions[currentQIndex];
      if (!q) return;
      activeTestCases = getDefaultCasesForQuestion(q);
      activeCaseIndex = 0;
      renderTestcaseTabs();
      notify('Sample testcases restored', 'info');
    });
  }

  function loadQuestion(index) {
    if (questions[currentQIndex] && currentQIndex !== index) {
      saveCurrentDraft();
    }
    currentQIndex = index;
    const q = questions[index];

    document.getElementById('probTitle').textContent = `${q.sheetSr || (index + 1)}. ${q.title}`;
    const badge = document.getElementById('probDifficulty');
    const diff = (q.difficulty || 'Easy').toLowerCase();
    badge.textContent = q.difficulty || 'Easy';
    badge.className = `diff-badge badge-${diff}`;

    const topicsContainer = document.getElementById('probTopics');
    topicsContainer.innerHTML = '';
    const topicsList = q.topics && q.topics.length > 0 ? q.topics : (q.tags || ['DSA']);
    topicsList.forEach(t => {
      const span = document.createElement('span');
      span.className = 'topic-chip';
      span.textContent = String(t);
      topicsContainer.appendChild(span);
    });

    document.getElementById('metaAcceptance').textContent = q.acceptanceRate || '84.2%';
    document.getElementById('metaSubmissions').textContent = typeof q.submissionsCount === 'number'
      ? q.submissionsCount.toLocaleString()
      : (q.submissionsCount || '1,240');
    document.getElementById('metaRole').textContent = q.role || 'Software Engineer';

    document.getElementById('probDesc').textContent = q.description;
    if (q.functionSignature && q.functionSignature.methodName) {
      document.getElementById('probInputFmt').textContent =
        `Arguments passed automatically to Solution.${q.functionSignature.methodName}(${q.functionSignature.paramHint || ''}). ${q.inputFormat || ''}`;
      document.getElementById('probOutputFmt').textContent =
        `Return type: ${q.functionSignature.returnType || 'value'} — ${q.outputFormat || ''}`;
    } else {
      document.getElementById('probInputFmt').textContent = q.inputFormat || 'Standard input stdin';
      document.getElementById('probOutputFmt').textContent = q.outputFormat || 'Standard output stdout';
    }
    document.getElementById('probConstraints').textContent = q.constraints || 'Standard execution limits apply.';

    const followUpBlock = document.getElementById('followUpBlock');
    const followUpText = document.getElementById('probFollowUp');
    if (q.followUp) {
      followUpText.textContent = q.followUp;
      followUpBlock.classList.remove('hidden');
    } else {
      followUpBlock.classList.add('hidden');
    }

    const exContainer = document.getElementById('examplesContainer');
    const publicCases = (q.testCases && q.testCases.length > 0)
      ? q.testCases
      : [{ input: q.sampleInput, output: q.sampleOutput, explanation: 'Sample test case execution.' }];

    exContainer.innerHTML = publicCases.map((tc, idx) => `
      <div class="example-card">
        <div class="example-card-title">Example ${idx + 1}:</div>
        <div class="example-field">
          <span class="field-label">Input:</span>
          <pre>${escapeHtml(tc.input || '')}</pre>
        </div>
        <div class="example-field">
          <span class="field-label">Output:</span>
          <pre>${escapeHtml(tc.output || tc.expectedOutput || '')}</pre>
        </div>
        ${tc.explanation ? `
          <div class="example-field">
            <span class="field-label">Explanation:</span>
            <div class="example-explanation">${escapeHtml(tc.explanation)}</div>
          </div>
        ` : ''}
      </div>
    `).join('');

    renderAccordions(q);

    activeTestCases = getDefaultCasesForQuestion(q);
    activeCaseIndex = 0;
    renderTestcaseTabs();

    loadEditorCode(q, langSelect.value);
    updateProgressChip();

    document.getElementById('idleState').classList.remove('hidden');
    document.getElementById('activeState').classList.add('hidden');
    switchDrawerTab('testcase');
    switchLeftTab('description');
    renderLeftExtraPanels(q);
  }

  function renderAccordions(q) {
    const hintsCount = document.getElementById('hintsCount');
    const hintsBody = document.getElementById('hintsBody');
    const btnToggleHints = document.getElementById('btnToggleHints');
    const hintsCard = document.getElementById('accordionHintsCard');

    if (q.hints && q.hints.length > 0) {
      hintsCount.textContent = q.hints.length;
      hintsBody.innerHTML = q.hints.map((h, i) => `
        <div class="hint-box"><strong>Hint ${i + 1}:</strong> ${escapeHtml(h)}</div>
      `).join('');
      hintsCard.classList.remove('hidden');
    } else {
      hintsCard.classList.add('hidden');
    }
    bindAccordion(btnToggleHints, hintsCard, hintsBody);

    const similarBody = document.getElementById('similarBody');
    const btnToggleSimilar = document.getElementById('btnToggleSimilar');
    const similarCard = document.getElementById('accordionSimilarCard');

    if (q.similarQuestions && q.similarQuestions.length > 0) {
      similarBody.innerHTML = q.similarQuestions.map(sq => `
        <div class="similar-row">
          <span class="similar-title">${escapeHtml(sq.title)}</span>
          <span class="diff-badge badge-${escapeHtml((sq.difficulty || 'Easy').toLowerCase())}">${escapeHtml(sq.difficulty || 'Easy')}</span>
        </div>
      `).join('');
      similarCard.classList.remove('hidden');
    } else {
      similarCard.classList.add('hidden');
    }
    bindAccordion(btnToggleSimilar, similarCard, similarBody);

    bindAccordion(
      document.getElementById('btnToggleDiscussion'),
      document.getElementById('accordionDiscussionCard'),
      document.getElementById('discussionBody')
    );
  }

  function bindAccordion(button, card, body) {
    if (!button || button.hasListener) return;
    button.hasListener = true;
    button.addEventListener('click', () => {
      const open = card.classList.toggle('open');
      body.classList.toggle('hidden', !open);
      button.setAttribute('aria-expanded', String(open));
    });
  }

  const ptabPanels = {
    description: document.getElementById('ptabPanelDescription'),
    editorial: document.getElementById('ptabPanelEditorial'),
    solutions: document.getElementById('ptabPanelSolutions'),
    submissions: document.getElementById('ptabPanelSubmissions')
  };

  function switchLeftTab(tabKey) {
    document.querySelectorAll('.ptab-btn[data-ptab]').forEach(btn => {
      const active = btn.getAttribute('data-ptab') === tabKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.keys(ptabPanels).forEach(k => {
      if (ptabPanels[k]) ptabPanels[k].classList.toggle('hidden', k !== tabKey);
    });
    if (tabKey === 'submissions' && questions[currentQIndex]) {
      renderLeftExtraPanels(questions[currentQIndex]);
    }
  }

  document.querySelectorAll('.ptab-btn[data-ptab]').forEach(btn => {
    btn.addEventListener('click', () => switchLeftTab(btn.getAttribute('data-ptab')));
  });

  function renderLeftExtraPanels(q) {
    const edBox = document.getElementById('editorialNotesContainer');
    const apBox = document.getElementById('approachesNotesContainer');
    const subBox = document.getElementById('submissionsListContainer');

    if (edBox) {
      const hintsHtml = (q.hints && q.hints.length)
        ? q.hints.map((h, i) => `<div class="hint-box"><strong>Step ${i + 1}:</strong> ${escapeHtml(h)}</div>`).join('')
        : '<div class="fmt-box">Analyze time complexity constraints first to determine whether linear, two-pointer, or logarithmic patterns apply.</div>';
      edBox.innerHTML = `
        <div class="example-card">
          <div class="example-card-title">Key Insights &amp; Constraints</div>
          <p class="accordion-note mb-3">${escapeHtml(q.constraints || 'Target optimal asymptotic runtime and minimal auxiliary space.')}</p>
          ${hintsHtml}
        </div>
      `;
    }

    if (apBox) {
      const topics = (q.topics && q.topics.length ? q.topics : (q.tags || ['Algorithms'])).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('');
      const sigHint = q.functionSignature
        ? `<div class="fmt-box mt-2">Method: Solution.${escapeHtml(q.functionSignature.methodName)}(${escapeHtml(q.functionSignature.paramHint || '')}) -&gt; ${escapeHtml(q.functionSignature.returnType || 'any')}</div>`
        : '';
      apBox.innerHTML = `
        <div class="example-card">
          <div class="example-card-title">Pattern Classification</div>
          <div class="tags-container mb-3">${topics}</div>
          <p class="accordion-note">Verify edge cases with a clean invariant, then eliminate repeated scans using hash tables, stacks, two pointers, or binary search.</p>
          ${sigHint}
        </div>
        ${q.followUp ? `<div class="fmt-box is-followup"><strong>Follow-up Challenge:</strong> ${escapeHtml(q.followUp)}</div>` : ''}
      `;
    }

    if (subBox) {
      const history = sessionSubmissions[q._id] || (userResults[q._id] ? [userResults[q._id]] : []);
      if (history.length === 0) {
        subBox.innerHTML = `
          <div class="empty-state">
            <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
            <p>No submissions yet for <strong>${escapeHtml(q.title)}</strong>. Click <strong>Submit</strong> after testing sample cases.</p>
          </div>
        `;
      } else {
        subBox.innerHTML = history.map((res, sIdx) => {
          const passed = res.status === 'Accepted' || res.status === 'PASS' || res.passedTestCases === res.totalTestCases;
          const rtText = res.executionTime || (res.runtimeMs ? `${res.runtimeMs} ms` : '—');
          const langLabel = res.language || activeLang;
          const when = res.submittedAt ? new Date(res.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now';
          return `
            <div class="example-card mb-3">
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="res-status-chip ${passed ? 'status-accepted' : 'status-wrong'}">
                  <i class="fa-solid fa-${passed ? 'circle-check' : 'circle-xmark'}" aria-hidden="true"></i>
                  ${escapeHtml(res.status || (passed ? 'Accepted' : 'Wrong Answer'))}
                </span>
                <span class="runtime-pill">${escapeHtml(langLabel)} · ${escapeHtml(rtText)}</span>
              </div>
              <div class="flex items-center justify-between gap-2">
                <span class="accordion-note tabular-nums">${res.passedTestCases || 0} / ${res.totalTestCases || 0} cases · ${escapeHtml(when)}</span>
                ${res.submittedCode ? `<button type="button" class="icon-tool-btn restore-sub-btn" data-sub-idx="${sIdx}"><i class="fa-solid fa-code" aria-hidden="true"></i> Restore</button>` : ''}
              </div>
            </div>
          `;
        }).join('');

        subBox.querySelectorAll('.restore-sub-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const item = history[parseInt(btn.getAttribute('data-sub-idx'), 10)];
            if (!item || !item.submittedCode) return;
            if (item.language && ACE_MODES[item.language]) {
              langSelect.value = item.language;
              activeLang = item.language;
              editor.session.setMode(`ace/mode/${ACE_MODES[item.language]}`);
            }
            suppressDraftSave = true;
            editor.setValue(item.submittedCode);
            editor.clearSelection();
            suppressDraftSave = false;
            saveCurrentDraft();
            notify('Submission code loaded into editor', 'info');
          });
        });
      }
    }
  }

  // Drawer Tabs & Collapse
  const tabTestcase = document.getElementById('tabTestcase');
  const tabTestResult = document.getElementById('tabTestResult');
  const testcaseContent = document.getElementById('testcaseTabContent');
  const testResultContent = document.getElementById('testResultTabContent');
  const toggleDrawerBtn = document.getElementById('toggleDrawerBtn');
  let isDrawerCollapsed = false;

  function switchDrawerTab(tab) {
    const isCase = tab === 'testcase';
    tabTestcase.classList.toggle('active', isCase);
    tabTestcase.setAttribute('aria-selected', String(isCase));
    tabTestResult.classList.toggle('active', !isCase);
    tabTestResult.setAttribute('aria-selected', String(!isCase));
    testcaseContent.classList.toggle('hidden', !isCase);
    testResultContent.classList.toggle('hidden', isCase);
  }

  tabTestcase.addEventListener('click', () => switchDrawerTab('testcase'));
  tabTestResult.addEventListener('click', () => switchDrawerTab('testresult'));

  toggleDrawerBtn.addEventListener('click', () => {
    isDrawerCollapsed = !isDrawerCollapsed;
    testDrawer.classList.toggle('collapsed', isDrawerCollapsed);
    toggleDrawerBtn.setAttribute('aria-expanded', String(!isDrawerCollapsed));
    toggleDrawerBtn.innerHTML = isDrawerCollapsed
      ? '<i class="fa-solid fa-chevron-up" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
    window.setTimeout(() => editor.resize(), 180);
  });
  window.addEventListener('resize', () => editor.resize());

  function expandDrawerIfCollapsed() {
    if (isDrawerCollapsed) {
      testDrawer.classList.remove('collapsed');
      toggleDrawerBtn.setAttribute('aria-expanded', 'true');
      toggleDrawerBtn.innerHTML = '<i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
      isDrawerCollapsed = false;
    }
  }

  // RUN CODE HANDLER (with live edited testcases)
  document.getElementById('runCodeBtn').addEventListener('click', async () => {
    const q = questions[currentQIndex];
    if (!q) return;
    const code = editor.getValue();
    const lang = langSelect.value;

    switchDrawerTab('testresult');
    expandDrawerIfCollapsed();

    const activeState = document.getElementById('activeState');
    const idleState = document.getElementById('idleState');
    idleState.classList.add('hidden');
    activeState.classList.remove('hidden');
    activeState.innerHTML = `
      <div class="drawer-running">
        <i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i>
        Executing Solution against ${activeTestCases.length} testcase(s)…
      </div>
    `;

    try {
      const res = await fetch(`${baseUrl}/api/coding/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ questionId: q._id, language: lang, code, testCases: activeTestCases })
      });
      const data = await res.json();
      if (res.ok) renderRunResult(data);
      else renderError(data.message || 'Execution error');
    } catch (e) {
      renderError('Network error connecting to execution server.');
    }
  });

  function renderCaseDiffHtml(tc, isHidden = false, caseIdx = 0) {
    if (tc.status === 'Compilation Error' || tc.compileOutput) {
      return `<div class="fmt-box is-error"><pre>${escapeHtml(tc.compileOutput || 'Compilation Error')}</pre></div>`;
    }
    if (tc.status === 'Runtime Error' || tc.stderr) {
      return `
        ${tc.debugStdout ? `<div class="diff-field-card is-span-3 mb-2"><label>Stdout</label><pre>${escapeHtml(tc.debugStdout)}</pre></div>` : ''}
        <div class="fmt-box is-error"><pre>${escapeHtml(tc.stderr || 'Runtime Error')}</pre></div>
      `;
    }
    if (isHidden) {
      return `
        <div class="fmt-box is-locked">
          <div class="hidden-case-title ${tc.passed ? 'is-pass' : 'is-fail'}">
            <i class="fa-solid fa-lock" aria-hidden="true"></i>
            Hidden test case ${caseIdx + 1}: ${tc.passed ? 'Passed' : 'Failed'}
          </div>
          <p class="hidden-case-note">Inputs and expected outputs for hidden evaluation cases are protected.</p>
        </div>
      `;
    }

    const expectedDisplay = tc.status === 'Executed' && !tc.expectedOutput
      ? '(Custom input — no expected check)'
      : (tc.expectedOutput || tc.output || '');

    return `
      <div class="output-diff-grid">
        ${tc.debugStdout ? `
          <div class="diff-field-card is-span-3">
            <label><i class="fa-solid fa-terminal" aria-hidden="true"></i> Stdout</label>
            <pre>${escapeHtml(tc.debugStdout)}</pre>
          </div>
        ` : ''}
        <div class="diff-field-card">
          <label><i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i> Input</label>
          <pre>${escapeHtml(tc.input || '')}</pre>
        </div>
        <div class="diff-field-card">
          <label><i class="fa-solid fa-terminal" aria-hidden="true"></i> Output</label>
          <pre class="${tc.passed ? 'is-pass' : 'is-fail'}">${escapeHtml(tc.yourOutput !== null && tc.yourOutput !== undefined ? tc.yourOutput : '(Empty)')}</pre>
        </div>
        <div class="diff-field-card">
          <label><i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i> Expected</label>
          <pre class="is-expected">${escapeHtml(expectedDisplay)}</pre>
        </div>
      </div>
    `;
  }

  function renderRunResult(data) {
    const activeState = document.getElementById('activeState');

    if (data.status === 'Compilation Error' || data.compileOutput) {
      activeState.innerHTML = `
        <div class="res-metrics-row">
          <span class="res-status-chip status-compile"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Compilation Error</span>
        </div>
        <div class="fmt-box is-error"><pre>${escapeHtml(data.compileOutput || data.stderr || 'Syntax error occurred.')}</pre></div>
      `;
      return;
    }

    const testCasesList = data.testCases && data.testCases.length > 0 ? data.testCases : [{
      testCaseNum: 1,
      passed: data.passed || data.status === 'Accepted',
      input: data.input,
      yourOutput: data.yourOutput,
      debugStdout: data.debugStdout || '',
      expectedOutput: data.expectedOutput,
      status: data.status,
      stderr: data.stderr
    }];

    const passedCount = data.passedTestCases !== undefined ? data.passedTestCases : (data.passed ? testCasesList.length : 0);
    const totalCount = data.totalTestCases !== undefined ? data.totalTestCases : testCasesList.length;
    const isOverallAccepted = passedCount === totalCount && data.status !== 'Compilation Error' && data.status !== 'Runtime Error';
    const rtBadge = data.runtimeMs ? `<span class="runtime-pill tabular-nums">Runtime: ${data.runtimeMs} ms</span>` : '';

    let html = `
      <div class="res-metrics-row">
        <div class="flex items-center gap-3 flex-wrap">
          <span class="res-status-chip ${isOverallAccepted ? 'status-accepted' : 'status-wrong'}">
            <i class="fa-solid fa-${isOverallAccepted ? 'circle-check' : 'circle-xmark'}" aria-hidden="true"></i>
            ${isOverallAccepted ? 'Accepted' : escapeHtml(data.status || 'Wrong Answer')}
          </span>
          <span class="res-pass-counter tabular-nums">${passedCount} / ${totalCount} cases passed</span>
        </div>
        ${rtBadge}
      </div>
      <div class="tc-cases-bar mb-2" id="runResultTabs">
        ${testCasesList.map((tc, idx) => `
          <button type="button" class="tc-case-pill ${idx === 0 ? 'active' : ''} ${tc.passed ? 'pass-pill' : 'fail-pill'}" data-run-idx="${idx}">
            ${tc.passed ? '✓' : '✗'} ${tc.isCustom ? 'Custom' : 'Case'} ${tc.testCaseNum || (idx + 1)}
          </button>
        `).join('')}
      </div>
      <div id="runResultCaseContent"></div>
    `;

    activeState.innerHTML = html;

    const selectTab = (tabIdx) => {
      document.querySelectorAll('#runResultTabs .tc-case-pill').forEach((btn, i) => btn.classList.toggle('active', i === tabIdx));
      const contentEl = document.getElementById('runResultCaseContent');
      if (contentEl && testCasesList[tabIdx]) {
        contentEl.innerHTML = renderCaseDiffHtml(testCasesList[tabIdx], false, tabIdx);
      }
    };

    document.querySelectorAll('#runResultTabs [data-run-idx]').forEach(btn => {
      btn.addEventListener('click', () => selectTab(parseInt(btn.getAttribute('data-run-idx'), 10)));
    });
    window.currentRunTestCases = testCasesList;
    window.selectRunCaseTab = selectTab;
    selectTab(0);
  }

  function renderError(msg) {
    const activeState = document.getElementById('activeState');
    activeState.innerHTML = `
      <div class="res-metrics-row">
        <span class="res-status-chip status-wrong"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Error</span>
      </div>
      <div class="fmt-box is-error"><pre>${escapeHtml(msg)}</pre></div>
    `;
  }

  // SUBMIT SOLUTION HANDLER
  document.getElementById('submitCodeBtn').addEventListener('click', async () => {
    const q = questions[currentQIndex];
    if (!q) return;
    const code = editor.getValue();
    const lang = langSelect.value;
    const qId = q._id;

    switchDrawerTab('testresult');
    expandDrawerIfCollapsed();

    const activeState = document.getElementById('activeState');
    const idleState = document.getElementById('idleState');
    idleState.classList.add('hidden');
    activeState.classList.remove('hidden');
    activeState.innerHTML = `
      <div class="drawer-running">
        <i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i>
        Judging Solution against public + hidden evaluation cases…
      </div>
    `;

    const submitBtn = document.getElementById('submitCodeBtn');
    const origHtml = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> Judging…';
    submitBtn.disabled = true;

    try {
      const res = await fetch(`${baseUrl}/api/coding/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ questionId: qId, language: lang, code })
      });
      const data = await res.json();
      if (res.ok && data.result) {
        const enrichedResult = { ...data.result, submittedCode: code };
        userResults[qId] = enrichedResult;
        sessionSubmissions[qId] = [enrichedResult, ...(sessionSubmissions[qId] || [])].slice(0, 15);
        updateProgressChip();
        renderSubmitResult(enrichedResult);
        renderLeftExtraPanels(q);
      } else {
        renderError(data.message || 'Submission failed');
      }
    } catch (e) {
      renderError('Network error during submission.');
    } finally {
      submitBtn.innerHTML = origHtml;
      submitBtn.disabled = false;
    }
  });

  function renderSubmitResult(result) {
    const activeState = document.getElementById('activeState');
    const { status, passedTestCases, totalTestCases, testCases, runtimeMs, executionTime } = result;

    if (status === 'Compilation Error' || (testCases && testCases.length > 0 && testCases[0].status === 'Compilation Error')) {
      const compileErr = (testCases && testCases[0].compileOutput) || 'Compilation Error';
      activeState.innerHTML = `
        <div class="res-metrics-row">
          <span class="res-status-chip status-compile"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Compilation Error</span>
        </div>
        <div class="fmt-box is-error"><pre>${escapeHtml(compileErr)}</pre></div>
      `;
      return;
    }

    const isPass = status === 'Accepted' || status === 'PASS' || passedTestCases === totalTestCases;
    const publicCount = questions[currentQIndex].testCases ? questions[currentQIndex].testCases.length : 3;
    const publicPassed = Math.min(publicCount, passedTestCases);
    const hiddenPassed = Math.max(0, passedTestCases - publicPassed);
    const hiddenTotal = Math.max(0, totalTestCases - publicCount);
    const rtText = executionTime || (runtimeMs ? `${runtimeMs} ms` : '');

    let html = `
      <div class="res-metrics-row">
        <div class="flex items-center gap-3 flex-wrap">
          <span class="res-status-chip ${isPass ? 'status-accepted' : 'status-wrong'}">
            <i class="fa-solid fa-${isPass ? 'circle-check' : 'circle-xmark'}" aria-hidden="true"></i>
            ${isPass ? 'Accepted' : 'Wrong Answer'}
          </span>
          <span class="res-pass-counter tabular-nums">${passedTestCases} / ${totalTestCases} testcases passed</span>
          ${rtText ? `<span class="runtime-pill tabular-nums">Runtime: ${escapeHtml(rtText)}</span>` : ''}
        </div>
        <div class="submit-meta">
          <span>Public: <strong>${publicPassed} / ${publicCount}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Hidden: <strong class="${isPass ? 'is-pass' : 'is-fail'}">${hiddenPassed} / ${hiddenTotal}</strong></span>
        </div>
      </div>
    `;

    if (testCases && testCases.length > 0) {
      html += `
        <div class="tc-cases-bar mb-2" id="submitCaseTabs">
          ${testCases.map((tc, idx) => `
            <button type="button" class="tc-case-pill ${idx === 0 ? 'active' : ''} ${tc.passed ? 'pass-pill' : 'fail-pill'}" data-sub-case-idx="${idx}">
              ${tc.passed ? '✓' : '✗'} ${idx >= publicCount ? 'Hidden' : 'Case'} ${idx + 1}
            </button>
          `).join('')}
        </div>
        <div id="submitCaseContent"></div>
      `;
    }

    activeState.innerHTML = html;

    if (testCases && testCases.length > 0) {
      const selectSubmitTab = (tabIdx) => {
        document.querySelectorAll('#submitCaseTabs .tc-case-pill').forEach((btn, i) => btn.classList.toggle('active', i === tabIdx));
        const contentEl = document.getElementById('submitCaseContent');
        if (contentEl && testCases[tabIdx]) {
          contentEl.innerHTML = renderCaseDiffHtml(testCases[tabIdx], tabIdx >= publicCount, tabIdx);
        }
      };
      document.querySelectorAll('#submitCaseTabs [data-sub-case-idx]').forEach(btn => {
        btn.addEventListener('click', () => selectSubmitTab(parseInt(btn.getAttribute('data-sub-case-idx'), 10)));
      });
      window.currentSubmitTestCases = testCases;
      window.selectSubmitCaseTab = selectSubmitTab;
      // Auto-select the first failing testcase if any so user spots issues immediately
      const firstFailIdx = testCases.findIndex(tc => !tc.passed);
      selectSubmitTab(firstFailIdx !== -1 ? firstFailIdx : 0);
    }
  }
});
