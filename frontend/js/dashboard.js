/**
 * PrepAI — Dashboard (Interview Center)
 *
 * Renders the candidate's pipeline state from the API. All presentation lives
 * in css/style.css + css/dashboard.css; this file only sets text and classes.
 * The mobile drawer is owned by js/nav.js — deliberately not duplicated here.
 */
document.addEventListener('DOMContentLoaded', async () => {
  const token = localStorage.getItem('token');

  if (!token) {
    window.location.href = 'login.html';
    return;
  }

  const baseUrl = window.API_BASE_URL || '';
  const $ = (id) => document.getElementById(id);

  const notify = (msg, type) => {
    if (typeof window.showToast === 'function') window.showToast(msg, type);
  };

  function isValidCandidateName(name) {
    if (!name || typeof name !== 'string') return false;
    const t = name.trim();
    if (t.length < 2 || t.length > 60) return false;
    if (!/[a-zA-Z]{2,}/.test(t)) return false;
    if (/[%\/\\\[\]\(\)\{\}<>=+\*^\$#@!\?;:_~\|]/.test(t)) return false;
    if (/\d/.test(t)) return false;
    const lower = t.toLowerCase();
    const subTerms = ['http://', 'https://', 'www.', '%pdf', 'pdf-', '.com', '.org', '.net', '.edu', '.io', '.pdf', 'linkedin', 'github'];
    if (subTerms.some(term => lower.includes(term))) return false;
    const wordTerms = ['pdf', 'resume', 'curriculum vitae', 'curriculum', 'vitae', 'cv', 'profile', 'contact', 'education', 'skills', 'experience', 'projects'];
    return !wordTerms.some(kw => new RegExp(`\\b${kw.replace('.', '\\.')}\\b`, 'i').test(lower));
  }

  /* --- Small render helpers ---------------------------------------------- */

  // Fill a key/value pill, marking it muted when there is nothing to show.
  function setPill(id, value) {
    const el = $(id);
    if (!el) return;
    const has = value !== undefined && value !== null && String(value).trim() !== '';
    el.textContent = has ? String(value).trim() : 'Not set';
    el.classList.toggle('is-empty', !has);
  }

  function setRing(pathId, textId, percent, suffix) {
    const pct = Math.max(0, Math.min(100, Number(percent) || 0));
    const path = $(pathId);
    if (path) path.setAttribute('stroke-dasharray', `${pct}, 100`);
    const text = $(textId);
    if (text) text.textContent = `${pct}${suffix || ''}`;
  }

  function setStatusBadge(id, label, variant) {
    const el = $(id);
    if (!el) return;
    el.textContent = label;
    el.className = variant === 'done' ? 'badge-percent-green'
                 : variant === 'open' ? 'badge-locked-blue'
                 : 'badge-locked-gray';
  }

  function markStepCompleted(stepId, statusId, labelText) {
    const step = $(stepId);
    if (step) {
      step.classList.add('completed');
      step.classList.remove('current');
      const icon = step.querySelector('.circle-num-icon, .circle-lock-icon');
      if (icon) {
        icon.className = 'circle-check-icon';
        icon.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
      }
    }
    setStatusBadge(statusId, labelText, 'done');
  }

  function markStepCurrent(stepId, statusId, labelText) {
    const step = $(stepId);
    if (step && !step.classList.contains('completed')) step.classList.add('current');
    if (step && step.classList.contains('completed')) return;
    setStatusBadge(statusId, labelText, 'open');
  }

  function setRoundState(cardId, btnId, statusId, opts) {
    const card = $(cardId);
    const btn = $(btnId);
    const status = $(statusId);

    if (card) card.classList.toggle('is-locked', !!opts.locked);
    if (status) status.textContent = opts.statusText;
    if (btn) {
      btn.className = opts.btnClass;
      btn.innerHTML = `<i class="fa-solid ${opts.btnIcon}" aria-hidden="true"></i> ${opts.btnLabel}`;
      btn.setAttribute('aria-disabled', opts.locked ? 'true' : 'false');
    }
  }

  function summarise(done, nextLabel) {
    const bar = $('pipelineSummary');
    if (!bar) return;
    const text = nextLabel
      ? `${done} of 5 completed · next: ${nextLabel}`
      : 'All 5 stages completed — nice work.';
    bar.innerHTML = `<div class="circle-check-icon" aria-hidden="true"><i class="fa-solid fa-check"></i></div><span>${text}</span>`;
  }

  /* --- Logout ------------------------------------------------------------ */

  const logoutBtn = $('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = 'login.html';
    });
  }

  /* --- Load ------------------------------------------------------------- */

  try {
    const profileRes = await fetch(`${baseUrl}/api/user/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (!profileRes.ok) {
      localStorage.clear();
      window.location.href = 'login.html';
      return;
    }

    const { user } = await profileRes.json();

    const availableRolesList = [
      'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
      'MERN Stack Developer', 'Python Developer', 'Java Developer', 'C++ Developer',
      'Data Analyst', 'Data Scientist', 'AI/ML Engineer', 'DevOps Engineer',
      'Cloud Engineer', 'Mobile Developer', 'QA / Test Engineer', 'Cybersecurity Engineer'
    ];

    /* --- Identity -------------------------------------------------------- */

    const hasValidName = isValidCandidateName(user.fullName);
    const displayName = hasValidName ? user.fullName.trim() : '';
    const firstName = hasValidName ? displayName.split(' ')[0] : '';

    $('welcomeHeading').textContent = hasValidName ? `Welcome back, ${firstName}` : 'Welcome back';
    $('navUserName').textContent = hasValidName ? displayName : 'Candidate';
    $('navAvatar').textContent = hasValidName ? firstName.charAt(0).toUpperCase() : 'C';

    if (hasValidName && user.isResumeDerivedName) {
      const b = $('resumeDerivedBadge');
      if (b) b.classList.remove('hidden');
    }

    setPill('profileNamePill', displayName);
    setPill('profileEmailPill', user.email);
    setPill('profileCollegePill', user.college);
    setPill('profileBranchPill', user.branch);

    const skillsRow = $('profileSkillsRow');
    if (skillsRow) {
      skillsRow.innerHTML = '';
      const skills = Array.isArray(user.skills) ? user.skills : [];
      if (skills.length) {
        skills.slice(0, 8).forEach((skill, i) => {
          const span = document.createElement('span');
          span.className = i === 0 ? 'skill-tag-blue' : 'skill-tag-gray';
          span.textContent = skill;
          skillsRow.appendChild(span);
        });
      } else {
        const span = document.createElement('span');
        span.className = 'skill-tag-gray';
        span.textContent = 'No skills added yet';
        skillsRow.appendChild(span);
      }
      const add = document.createElement('a');
      add.href = 'profile.html';
      add.className = 'skill-plus-btn';
      add.setAttribute('aria-label', 'Add skills on your profile');
      add.textContent = '+';
      skillsRow.appendChild(add);
    }

    /* --- Role ------------------------------------------------------------ */

    const selectedRole = user.selectedRole || user.detectedRole || 'Software Engineer';
    const detectedRole = user.detectedRole || 'Software Engineer';

    $('selectedRoleText').textContent = selectedRole;
    $('roleChip').classList.remove('hidden');

    const matchRoleText = $('matchRoleText');
    if (matchRoleText) matchRoleText.textContent = selectedRole;
    const kpiTrackName = $('kpiTrackName');
    if (kpiTrackName) kpiTrackName.textContent = selectedRole;

    if (user.detectedRole) {
      $('detectedRoleText').textContent = detectedRole;
      $('detectedRoleChip').classList.remove('hidden');
    }

    const roleBanner = $('roleBanner');
    const bannerRoleText = $('bannerRoleText');
    const confirmRoleBtnName = $('confirmRoleBtnName');
    const bannerRoleSelect = $('bannerRoleSelect');

    async function updateRoleOnServer(newRole) {
      try {
        const rRes = await fetch(`${baseUrl}/api/user/role`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ selectedRole: newRole })
        });
        const rData = await rRes.json();
        if (rRes.ok && rData.user) {
          $('selectedRoleText').textContent = rData.user.selectedRole;
          if (matchRoleText) matchRoleText.textContent = rData.user.selectedRole;
          const kpiTrack = $('kpiTrackName');
          if (kpiTrack) kpiTrack.textContent = rData.user.selectedRole;
          roleBanner.classList.add('hidden');
          notify(`Target role set to ${rData.user.selectedRole}`, 'success');
        } else {
          notify(rData.message || 'Failed to update role', 'error');
        }
      } catch (e) {
        notify('Network error updating role', 'error');
      }
    }

    if (user.resumeUploaded && user.detectedRole) {
      bannerRoleText.textContent = detectedRole;
      confirmRoleBtnName.textContent = `(${detectedRole})`;
      roleBanner.classList.remove('hidden');

      bannerRoleSelect.innerHTML = availableRolesList.map(r =>
        `<option value="${r}" ${r === selectedRole ? 'selected' : ''}>${r}</option>`
      ).join('');

      $('confirmRoleBtn').onclick = () => updateRoleOnServer(detectedRole);
      $('changeRoleBtn').onclick = () => updateRoleOnServer(bannerRoleSelect.value);
    }

    /* --- Profile completion ring ----------------------------------------- */

    const fieldsToCheck = ['phone', 'college', 'branch', 'graduationYear', 'skills', 'linkedin', 'github', 'resumeUploaded'];
    let completed = 0;
    fieldsToCheck.forEach(f => {
      if (user[f]) {
        if (Array.isArray(user[f]) && user[f].length > 0) completed++;
        else if (typeof user[f] === 'string' && user[f].trim() !== '') completed++;
        else if (typeof user[f] === 'boolean' && user[f]) completed++;
        else if (typeof user[f] === 'number') completed++;
      }
    });

    const percent = Math.round((completed / fieldsToCheck.length) * 100);
    setRing('profileCirclePath', 'completionPercent', percent, '%');
    const kpiProfilePct = $('kpiProfilePct');
    if (kpiProfilePct) kpiProfilePct.textContent = `${percent}%`;

    const pBar = $('progressBar');
    if (pBar) pBar.style.width = `${percent}%`;

    /* --- Pipeline stages -------------------------------------------------- */

    let stagesDone = 0;
    let nextStage = 'Resume upload';

    // Stage 1 — resume upload
    if (user.resumeUploaded) {
      markStepCompleted('stepResumeUpload', 'statusResumeUpload', 'Uploaded');
      stagesDone++;
      nextStage = 'ATS analysis';
    } else {
      markStepCurrent('stepResumeUpload', 'statusResumeUpload', 'Start here');
    }

    // Stage 2 — ATS analysis
    let latestAnalysis = null;
    try {
      const analysisRes = await fetch(`${baseUrl}/api/resume/analysis`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const analysisData = await analysisRes.json();

      if (analysisRes.ok && analysisData.analysis) {
        const a = analysisData.analysis;
        latestAnalysis = a;
        const score = Number(a.resumeScore) || 0;

        $('analysisEmpty').classList.add('hidden');
        $('analysisDetails').classList.remove('hidden');

        setRing('atsCirclePath', 'dashResumeScore', score, '');
        $('dashResumeScoreBadge').textContent = `${score}%`;
        const kpiAtsScore = $('kpiAtsScore');
        if (kpiAtsScore) kpiAtsScore.textContent = `${score}%`;

        const valuePath = $('atsCirclePath');
        if (valuePath) {
          valuePath.classList.remove('is-success', 'is-warning');
          valuePath.classList.add(score >= 70 ? 'is-success' : 'is-warning');
        }

        const renderTags = (arr, elId, cssClass, emptyText) => {
          const container = $(elId);
          if (!container) return;
          container.innerHTML = '';
          const items = arr || [];
          if (!items.length) {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = emptyText;
            container.appendChild(span);
            return;
          }
          items.forEach(item => {
            const span = document.createElement('span');
            span.className = `tag ${cssClass}`;
            span.textContent = item;
            container.appendChild(span);
          });
        };

        renderTags(a.detectedSkills, 'dashDetectedSkills', 'tag-success', 'None detected');
        renderTags(a.missingSkills, 'dashMissingSkills', 'tag-danger', 'Nothing missing');

        markStepCompleted('stepResumeAnalyze', 'statusResumeAnalyze', `Score ${score}%`);
        stagesDone++;
        nextStage = 'Aptitude test';
      } else if (user.resumeUploaded) {
        markStepCurrent('stepResumeAnalyze', 'statusResumeAnalyze', 'Ready');
      }
    } catch (e) {
      console.error('Analysis fetch error:', e);
    }

    // Stage 3 — aptitude
    let aptitudePassed = false;
    let latestAptResult = null;

    if (user.aptitudeCompleted) {
      try {
        const aptRes = await fetch(`${baseUrl}/api/aptitude/result`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const aptData = await aptRes.json();

        if (aptRes.ok && aptData.result) {
          const r = aptData.result;
          latestAptResult = r;
          aptitudePassed = r.status === 'PASS';

          $('dashAptitudeStatus').textContent = `Completed — ${r.status}`;
          $('dashAptitudeResult').classList.remove('hidden');
          $('dashAptScore').textContent = r.score;
          $('dashAptPercentage').textContent = `${r.percentage}%`;
          const kpiAptStatus = $('kpiAptStatus');
          if (kpiAptStatus) kpiAptStatus.textContent = `${r.percentage}% (${r.status})`;

          const aptBtn = $('dashAptActionBtn');
          aptBtn.className = 'btn-yellow-outline';
          aptBtn.innerHTML = '<i class="fa-solid fa-rotate-right" aria-hidden="true"></i> Retake';

          markStepCompleted('stepAptitude', 'statusAptitude', `${r.status} (${r.percentage}%)`);
          stagesDone++;
          nextStage = 'Coding round';
        }
      } catch (e) {
        console.error('Aptitude fetch error:', e);
      }
    } else {
      $('dashAptitudeResult').classList.add('hidden');
      markStepCurrent('stepAptitude', 'statusAptitude', 'Available');
    }

    // Stage 4 — coding. Unlocked once the aptitude round has been attempted.
    const codingUnlocked = user.aptitudeCompleted || user.codingCompleted;

    if (user.codingCompleted) {
      setRoundState('dashCodingCard', 'dashCodingActionBtn', 'dashCodingStatus', {
        locked: false,
        statusText: 'Completed — score saved',
        btnClass: 'btn-gray-outline',
        btnIcon: 'fa-eye',
        btnLabel: 'Review'
      });
      markStepCompleted('stepCoding', 'statusCoding', 'Completed');
      stagesDone++;
      nextStage = 'AI interview';
    } else if (codingUnlocked) {
      setRoundState('dashCodingCard', 'dashCodingActionBtn', 'dashCodingStatus', {
        locked: false,
        statusText: 'Unlocked — ready for assessment',
        btnClass: 'btn-blue-solid',
        btnIcon: 'fa-play',
        btnLabel: 'Start'
      });
      markStepCurrent('stepCoding', 'statusCoding', 'Unlocked');
    }

    // Stage 5 — interview
    const interviewUnlocked = user.codingCompleted || user.interviewCompleted;
    let latestInterviewReport = null;

    if (user.interviewCompleted) {
      setRoundState('dashInterviewCard', 'dashInterviewActionBtn', 'dashInterviewStatus', {
        locked: false,
        statusText: 'Completed — report ready',
        btnClass: 'btn-gray-outline',
        btnIcon: 'fa-file-lines',
        btnLabel: 'View report'
      });
      markStepCompleted('stepInterview', 'statusInterview', 'Completed');
      stagesDone++;
      nextStage = null;

      try {
        const intRes = await fetch(`${baseUrl}/api/interview/report`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const intData = await intRes.json();
        if (intRes.ok && intData.report) {
          latestInterviewReport = intData.report;
          $('dashInterviewResult').classList.remove('hidden');
          $('dashIntScore').textContent = intData.report.overallScore || 0;
        }
      } catch (e) {
        console.error('Interview report fetch error:', e);
      }
    } else if (interviewUnlocked) {
      setRoundState('dashInterviewCard', 'dashInterviewActionBtn', 'dashInterviewStatus', {
        locked: false,
        statusText: 'Unlocked — AI video interview ready',
        btnClass: 'btn-blue-solid',
        btnIcon: 'fa-play',
        btnLabel: 'Start'
      });
      markStepCurrent('stepInterview', 'statusInterview', 'Unlocked');
      const lock = $('stepInterview').querySelector('.circle-lock-icon');
      if (lock) {
        lock.className = 'circle-num-icon';
        lock.textContent = '5';
      }
    }

    /* --- Progress & Performance Portal (Bars & Graphs) ------------------- */

    function setupPortalFilterTabs() {
      const tabs = document.querySelectorAll('.portal-tab-btn');
      const panels = document.querySelectorAll('#analyticsChartsGrid .chart-panel');
      if (!tabs.length || !panels.length) return;

      tabs.forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-graph-filter') || 'all';
          tabs.forEach((t) => {
            const active = t === btn;
            t.classList.toggle('active', active);
            t.setAttribute('aria-selected', String(active));
          });
          panels.forEach((p) => {
            const group = p.getAttribute('data-graph-group');
            p.classList.toggle('is-hidden', filter !== 'all' && group !== filter);
          });
        });
      });
    }

    function renderStageBarChart(stageBars) {
      const container = $('stageBarChart');
      if (!container) return;
      container.innerHTML = '';

      const bars = Array.isArray(stageBars) ? stageBars : [];
      const doneCount = bars.filter((b) => b.completed).length;
      const summaryEl = $('stageChartSummary');
      if (summaryEl) summaryEl.textContent = `${doneCount} / ${bars.length || 5} active`;

      const canvas = document.createElement('div');
      canvas.className = 'vbar-canvas';

      const labelsRow = document.createElement('div');
      labelsRow.className = 'vbar-labels';

      const fillNodes = [];
      bars.forEach((bar) => {
        const val = Math.max(0, Math.min(100, Number(bar.value) || 0));

        const col = document.createElement('div');
        col.className = 'vbar-col';
        col.title = `${bar.label}: ${val}%`;

        const valEl = document.createElement('span');
        valEl.className = 'vbar-value';
        valEl.textContent = `${val}%`;

        const track = document.createElement('div');
        track.className = 'vbar-track';

        const fill = document.createElement('div');
        fill.className = 'vbar-fill ' + (val === 0 ? 'is-zero' : (val >= 70 || bar.completed ? 'is-done' : 'is-mid'));
        fill.style.height = '0%';
        fillNodes.push({ el: fill, height: val > 0 ? `${val}%` : '2px' });

        track.appendChild(fill);
        col.appendChild(valEl);
        col.appendChild(track);
        canvas.appendChild(col);

        const lbl = document.createElement('div');
        lbl.className = 'vbar-label';
        lbl.textContent = bar.label || '';
        labelsRow.appendChild(lbl);
      });

      container.appendChild(canvas);
      container.appendChild(labelsRow);

      requestAnimationFrame(() => {
        fillNodes.forEach((n) => { n.el.style.height = n.height; });
      });
    }

    function renderScoreTrendChart(timeline) {
      const container = $('scoreTrendChart');
      if (!container) return;
      container.innerHTML = '';

      const points = Array.isArray(timeline) ? timeline : [];
      const countEl = $('trendPointCount');
      if (countEl) countEl.textContent = `${points.length} checkpoint${points.length === 1 ? '' : 's'}`;

      if (points.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'chart-empty-box';
        const icon = document.createElement('i');
        icon.className = 'fa-solid fa-chart-line';
        icon.setAttribute('aria-hidden', 'true');
        const msg = document.createElement('span');
        msg.textContent = 'Complete your ATS resume scan, aptitude test, or first coding submission to plot your score trend.';
        empty.appendChild(icon);
        empty.appendChild(msg);
        container.appendChild(empty);
        return;
      }

      const SVG_NS = 'http://www.w3.org/2000/svg';
      const W = 460;
      const H = 195;
      const padL = 34;
      const padR = 18;
      const padT = 16;
      const padB = 28;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.setAttribute('class', 'trend-svg');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Score progression trend graph');

      const defs = document.createElementNS(SVG_NS, 'defs');
      const grad = document.createElementNS(SVG_NS, 'linearGradient');
      grad.setAttribute('id', 'trendAreaGrad');
      grad.setAttribute('x1', '0');
      grad.setAttribute('y1', '0');
      grad.setAttribute('x2', '0');
      grad.setAttribute('y2', '1');
      const stop1 = document.createElementNS(SVG_NS, 'stop');
      stop1.setAttribute('offset', '0%');
      stop1.setAttribute('stop-color', 'var(--primary)');
      stop1.setAttribute('stop-opacity', '0.28');
      const stop2 = document.createElementNS(SVG_NS, 'stop');
      stop2.setAttribute('offset', '100%');
      stop2.setAttribute('stop-color', 'var(--primary)');
      stop2.setAttribute('stop-opacity', '0.01');
      grad.appendChild(stop1);
      grad.appendChild(stop2);
      defs.appendChild(grad);
      svg.appendChild(defs);

      [0, 25, 50, 75, 100].forEach((tick) => {
        const y = padT + plotH - (tick / 100) * plotH;
        const line = document.createElementNS(SVG_NS, 'line');
        line.setAttribute('x1', String(padL));
        line.setAttribute('y1', String(y));
        line.setAttribute('x2', String(W - padR));
        line.setAttribute('y2', String(y));
        line.setAttribute('class', 'trend-grid-line');
        svg.appendChild(line);

        const text = document.createElementNS(SVG_NS, 'text');
        text.setAttribute('x', String(padL - 6));
        text.setAttribute('y', String(y + 3));
        text.setAttribute('text-anchor', 'end');
        text.setAttribute('class', 'trend-axis-label');
        text.textContent = `${tick}%`;
        svg.appendChild(text);
      });

      const coords = points.map((pt, idx) => {
        const score = Math.max(0, Math.min(100, Number(pt.score) || 0));
        const x = points.length === 1
          ? padL + plotW / 2
          : padL + (idx / (points.length - 1)) * plotW;
        const y = padT + plotH - (score / 100) * plotH;
        return { x, y, score, pt };
      });

      if (coords.length > 1) {
        const lineD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
        const areaD = `${lineD} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

        const areaPath = document.createElementNS(SVG_NS, 'path');
        areaPath.setAttribute('d', areaD);
        areaPath.setAttribute('fill', 'url(#trendAreaGrad)');
        svg.appendChild(areaPath);

        const linePath = document.createElementNS(SVG_NS, 'path');
        linePath.setAttribute('d', lineD);
        linePath.setAttribute('class', 'trend-line-path');
        svg.appendChild(linePath);
      }

      const tooltip = document.createElement('div');
      tooltip.className = 'trend-tooltip hidden';
      container.appendChild(svg);
      container.appendChild(tooltip);

      coords.forEach((c, idx) => {
        // Show sparse x-axis labels if many points so text never overlaps
        const showLabel = coords.length <= 6 || idx === 0 || idx === coords.length - 1 || idx % 2 === 0;
        if (showLabel) {
          const xLbl = document.createElementNS(SVG_NS, 'text');
          xLbl.setAttribute('x', c.x.toFixed(1));
          xLbl.setAttribute('y', String(H - 6));
          xLbl.setAttribute('text-anchor', 'middle');
          xLbl.setAttribute('class', 'trend-axis-label');
          const shortLbl = String(c.pt.label || '').slice(0, 10);
          xLbl.textContent = shortLbl;
          svg.appendChild(xLbl);
        }

        const dot = document.createElementNS(SVG_NS, 'circle');
        dot.setAttribute('cx', c.x.toFixed(1));
        dot.setAttribute('cy', c.y.toFixed(1));
        dot.setAttribute('r', '4.5');
        dot.setAttribute('class', 'trend-point-dot');
        dot.setAttribute('tabindex', '0');

        const showTip = () => {
          tooltip.innerHTML = '';
          const titleEl = document.createElement('strong');
          titleEl.textContent = `${c.pt.label}: ${c.score}%`;
          const subEl = document.createElement('small');
          subEl.textContent = c.pt.status ? `${c.pt.type} • ${c.pt.status}` : (c.pt.type || 'checkpoint');
          tooltip.appendChild(titleEl);
          tooltip.appendChild(subEl);
          tooltip.style.left = `${(c.x / W) * 100}%`;
          tooltip.style.top = `${(c.y / H) * 100}%`;
          tooltip.classList.remove('hidden');
        };
        const hideTip = () => tooltip.classList.add('hidden');

        dot.addEventListener('mouseenter', showTip);
        dot.addEventListener('focus', showTip);
        dot.addEventListener('mouseleave', hideTip);
        dot.addEventListener('blur', hideTip);
        svg.appendChild(dot);
      });
    }

    function renderCodingAptBars(coding, aptitude) {
      const container = $('codingAptBars');
      if (!container) return;
      container.innerHTML = '';

      const solvedBadge = $('codingSolvedBadge');
      if (solvedBadge && coding) {
        solvedBadge.textContent = `${coding.solvedTotal || 0} solved / ${coding.attemptedTotal || 0} tried`;
      }

      // 1. Coding Difficulty Progress Bars
      const codingGroup = document.createElement('div');
      codingGroup.className = 'hbar-group';

      const codingTitle = document.createElement('div');
      codingTitle.className = 'hbar-group-title';
      const ctLeft = document.createElement('span');
      ctLeft.textContent = 'DSA Coding Progress';
      const ctRight = document.createElement('span');
      ctRight.textContent = `Avg Score: ${coding ? (coding.averageScore || 0) : 0}%`;
      codingTitle.appendChild(ctLeft);
      codingTitle.appendChild(ctRight);
      codingGroup.appendChild(codingTitle);

      const totals = (coding && coding.totalsByDifficulty) || { Easy: 0, Medium: 0, Hard: 0 };
      const solved = (coding && coding.solvedByDifficulty) || { Easy: 0, Medium: 0, Hard: 0 };
      const fills = [];

      [
        { key: 'Easy', cls: 'is-easy' },
        { key: 'Medium', cls: 'is-medium' },
        { key: 'Hard', cls: 'is-hard' }
      ].forEach((diff) => {
        const s = Number(solved[diff.key] || 0);
        const t = Number(totals[diff.key] || 0);
        const pct = t > 0 ? Math.min(100, Math.round((s / t) * 100)) : 0;

        const row = document.createElement('div');
        row.className = 'hbar-row';

        const lbl = document.createElement('span');
        lbl.className = 'hbar-label';
        lbl.textContent = diff.key;

        const track = document.createElement('div');
        track.className = 'hbar-track';
        const fill = document.createElement('div');
        fill.className = `hbar-fill ${diff.cls}`;
        fills.push({ el: fill, width: s > 0 && pct < 3 ? '3%' : `${pct}%` });
        track.appendChild(fill);

        const val = document.createElement('span');
        val.className = 'hbar-val';
        val.textContent = `${s} / ${t}`;

        row.appendChild(lbl);
        row.appendChild(track);
        row.appendChild(val);
        codingGroup.appendChild(row);
      });

      // 2. Aptitude Accuracy Split Bar + Wrong Repeat Queue
      const aptGroup = document.createElement('div');
      aptGroup.className = 'hbar-group';

      const aptTitle = document.createElement('div');
      aptTitle.className = 'hbar-group-title';
      const atLeft = document.createElement('span');
      atLeft.textContent = 'Aptitude Accuracy & Repeat Queue';
      const atRight = document.createElement('span');
      const pendingRepeat = aptitude ? (aptitude.pendingRepeatCount || 0) : 0;
      atRight.textContent = aptitude && aptitude.attempted
        ? `${aptitude.correctAnswers}/${aptitude.totalQuestions} Correct · ${pendingRepeat} to repeat`
        : 'Not attempted yet';
      aptTitle.appendChild(atLeft);
      aptTitle.appendChild(atRight);
      aptGroup.appendChild(aptTitle);

      const splitBar = document.createElement('div');
      splitBar.className = 'apt-split-bar';
      const totalQ = aptitude && aptitude.totalQuestions ? aptitude.totalQuestions : 15;
      const correctPct = aptitude && aptitude.attempted ? Math.round(((aptitude.correctAnswers || 0) / totalQ) * 100) : 0;
      const wrongPct = aptitude && aptitude.attempted ? Math.round(((aptitude.wrongAnswers || 0) / totalQ) * 100) : 0;

      const segOk = document.createElement('div');
      segOk.className = 'apt-seg-correct';
      segOk.title = `Correct: ${aptitude ? aptitude.correctAnswers : 0}`;
      const segErr = document.createElement('div');
      segErr.className = 'apt-seg-wrong';
      segErr.title = `Wrong: ${aptitude ? aptitude.wrongAnswers : 0}`;
      splitBar.appendChild(segOk);
      splitBar.appendChild(segErr);
      aptGroup.appendChild(splitBar);

      const catRow = document.createElement('div');
      catRow.className = 'repeat-cat-row';
      const wrongByCat = (aptitude && aptitude.wrongByCategory) || { Quantitative: 0, Logical: 0, Verbal: 0 };
      ['Quantitative', 'Logical', 'Verbal'].forEach((cat) => {
        const cnt = Number(wrongByCat[cat] || 0);
        const chip = document.createElement('span');
        chip.className = 'repeat-cat-chip' + (cnt > 0 ? ' has-wrong' : '');
        chip.textContent = `${cat}: ${cnt} repeat`;
        catRow.appendChild(chip);
      });
      aptGroup.appendChild(catRow);

      container.appendChild(codingGroup);
      container.appendChild(aptGroup);

      requestAnimationFrame(() => {
        fills.forEach((f) => { f.el.style.width = f.width; });
        segOk.style.width = `${correctPct}%`;
        segErr.style.width = `${wrongPct}%`;
      });
    }

    function renderInterviewRadar(interview) {
      const container = $('interviewGraphBody');
      const avgBadge = $('interviewAvgBadge');
      if (!container) return;
      container.innerHTML = '';

      const scores = (interview && interview.categoryScores) || {};
      const dims = [
        { key: 'technical', label: 'Technical', short: 'Tech' },
        { key: 'communication', label: 'Communication', short: 'Comm' },
        { key: 'problemSolving', label: 'Problem Solving', short: 'Logic' },
        { key: 'confidence', label: 'Confidence', short: 'Conf' },
        { key: 'relevance', label: 'Relevance', short: 'Relv' }
      ];

      const completedSessions = interview ? (interview.completedSessions || 0) : 0;
      if (avgBadge) {
        avgBadge.textContent = completedSessions > 0
          ? `${interview.overallScore || 0} / 100 (${completedSessions} session${completedSessions === 1 ? '' : 's'})`
          : 'Not attempted';
      }

      // Build 5-axis SVG Radar
      const SVG_NS = 'http://www.w3.org/2000/svg';
      const size = 184;
      const cx = size / 2;
      const cy = size / 2;
      const radius = 62;
      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
      svg.setAttribute('class', 'radar-svg');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Interview competency radar graph');

      const getPoint = (idx, pct) => {
        const angle = (-Math.PI / 2) + (idx * 2 * Math.PI) / dims.length;
        const r = (pct / 100) * radius;
        return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle), angle };
      };

      [25, 50, 75, 100].forEach((lvl) => {
        const pts = dims.map((_, i) => {
          const p = getPoint(i, lvl);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        }).join(' ');
        const poly = document.createElementNS(SVG_NS, 'polygon');
        poly.setAttribute('points', pts);
        poly.setAttribute('class', 'radar-ring');
        svg.appendChild(poly);
      });

      dims.forEach((d, i) => {
        const outer = getPoint(i, 100);
        const axis = document.createElementNS(SVG_NS, 'line');
        axis.setAttribute('x1', String(cx));
        axis.setAttribute('y1', String(cy));
        axis.setAttribute('x2', outer.x.toFixed(1));
        axis.setAttribute('y2', outer.y.toFixed(1));
        axis.setAttribute('class', 'radar-axis');
        svg.appendChild(axis);

        const lblPos = getPoint(i, 122);
        const lbl = document.createElementNS(SVG_NS, 'text');
        lbl.setAttribute('x', lblPos.x.toFixed(1));
        lbl.setAttribute('y', (lblPos.y + 3).toFixed(1));
        lbl.setAttribute('text-anchor', 'middle');
        lbl.setAttribute('class', 'radar-label');
        lbl.textContent = d.short;
        svg.appendChild(lbl);
      });

      const dataPts = dims.map((d, i) => {
        const v = Math.max(4, Math.min(100, Number(scores[d.key] || 0)));
        const p = getPoint(i, v);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');

      const dataPoly = document.createElementNS(SVG_NS, 'polygon');
      dataPoly.setAttribute('points', dataPts);
      dataPoly.setAttribute('class', 'radar-polygon');
      svg.appendChild(dataPoly);

      // Build horizontal bars next to radar
      const metersCol = document.createElement('div');
      metersCol.className = 'skill-meters-col';
      const barNodes = [];

      dims.forEach((d) => {
        const val = Math.max(0, Math.min(100, Number(scores[d.key] || 0)));
        const row = document.createElement('div');
        row.className = 'skill-meter-row';

        const head = document.createElement('div');
        head.className = 'skill-meter-head';
        const nameSpan = document.createElement('span');
        nameSpan.textContent = d.label;
        const valStrong = document.createElement('strong');
        valStrong.textContent = `${val}%`;
        head.appendChild(nameSpan);
        head.appendChild(valStrong);

        const track = document.createElement('div');
        track.className = 'hbar-track';
        const fill = document.createElement('div');
        fill.className = 'hbar-fill is-primary';
        barNodes.push({ el: fill, width: `${val}%` });
        track.appendChild(fill);

        row.appendChild(head);
        row.appendChild(track);
        metersCol.appendChild(row);
      });

      container.appendChild(svg);
      container.appendChild(metersCol);

      requestAnimationFrame(() => {
        barNodes.forEach((b) => { b.el.style.width = b.width; });
      });
    }

    async function buildFallbackProgress() {
      let codingRows = [];
      try {
        const cRes = await fetch(`${baseUrl}/api/coding/result`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (cRes.ok) {
          const cData = await cRes.json();
          codingRows = Array.isArray(cData.results) ? cData.results : [];
        }
      } catch (e) { /* keep empty fallback */ }

      const solved = { Easy: 0, Medium: 0, Hard: 0 };
      const attempted = { Easy: 0, Medium: 0, Hard: 0 };
      let scoreSum = 0;
      let solvedTotal = 0;

      codingRows.forEach((r) => {
        const diff = (r.questionId && r.questionId.difficulty) || 'Medium';
        const key = ['Easy', 'Medium', 'Hard'].includes(diff) ? diff : 'Medium';
        attempted[key]++;
        scoreSum += Number(r.score || 0);
        if (r.status === 'PASS') {
          solved[key]++;
          solvedTotal++;
        }
      });

      const atsPct = latestAnalysis ? Math.min(100, Number(latestAnalysis.atsScore || latestAnalysis.resumeScore || 0)) : 0;
      const aptPct = latestAptResult ? Math.min(100, Number(latestAptResult.percentage || 0)) : 0;
      const codingAvgPct = codingRows.length > 0 ? Math.min(100, Math.round(scoreSum / codingRows.length)) : 0;
      const interviewPct = latestInterviewReport ? Math.min(100, Number(latestInterviewReport.overallScore || 0)) : 0;

      const stageBars = [
        { key: 'profile', label: 'Profile', value: percent, completed: percent === 100 },
        { key: 'ats', label: 'ATS Match', value: atsPct, completed: Boolean(latestAnalysis) },
        { key: 'aptitude', label: 'Aptitude', value: aptPct, completed: Boolean(latestAptResult) },
        { key: 'coding', label: 'Coding', value: codingAvgPct, completed: codingRows.length > 0 },
        { key: 'interview', label: 'Interview', value: interviewPct, completed: Boolean(latestInterviewReport) }
      ];

      const timeline = [];
      if (latestAnalysis) timeline.push({ label: 'ATS Scan', score: atsPct, type: 'resume' });
      if (latestAptResult) timeline.push({ label: 'Aptitude', score: aptPct, type: 'aptitude' });
      codingRows.slice(0, 8).reverse().forEach((c, idx) => {
        const title = c.questionId && c.questionId.title ? c.questionId.title.slice(0, 16) : `Code #${idx + 1}`;
        timeline.push({ label: title, score: Number(c.score || 0), type: 'coding', status: c.status });
      });
      if (latestInterviewReport) timeline.push({ label: 'AI Interview', score: interviewPct, type: 'interview' });

      return {
        overallReadiness: Math.round(stageBars.reduce((acc, s) => acc + s.value, 0) / stageBars.length),
        stageBars,
        timeline,
        aptitude: {
          attempted: Boolean(latestAptResult),
          percentage: aptPct,
          score: latestAptResult ? Number(latestAptResult.score || 0) : 0,
          totalQuestions: latestAptResult ? Number(latestAptResult.totalQuestions || 15) : 15,
          correctAnswers: latestAptResult ? Number(latestAptResult.correctAnswers || 0) : 0,
          wrongAnswers: latestAptResult ? Number(latestAptResult.wrongAnswers || 0) : 0,
          pendingRepeatCount: latestAptResult ? Number(latestAptResult.wrongAnswers || 0) : 0,
          wrongByCategory: { Quantitative: 0, Logical: 0, Verbal: 0 }
        },
        coding: {
          attemptedTotal: codingRows.length,
          solvedTotal,
          averageScore: codingAvgPct,
          totalsByDifficulty: {
            Easy: Math.max(attempted.Easy, 1),
            Medium: Math.max(attempted.Medium, 1),
            Hard: Math.max(attempted.Hard, 1)
          },
          solvedByDifficulty: solved
        },
        interview: {
          completedSessions: latestInterviewReport ? 1 : 0,
          overallScore: interviewPct,
          categoryScores: (latestInterviewReport && latestInterviewReport.categoryScores) || {
            technical: 0, communication: 0, problemSolving: 0, confidence: 0, relevance: 0
          }
        }
      };
    }

    async function loadProgressPortal() {
      setupPortalFilterTabs();
      let progressPayload = null;
      try {
        const progRes = await fetch(`${baseUrl}/api/user/progress`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (progRes.ok) {
          const progData = await progRes.json();
          if (progData && progData.progress) progressPayload = progData.progress;
        } else {
          console.warn(`/api/user/progress returned ${progRes.status}; using dashboard fallback metrics. Restart backend server (npm start) for full DB totals.`);
        }
      } catch (e) {
        console.error('Progress analytics load error:', e);
      }

      if (!progressPayload) {
        progressPayload = await buildFallbackProgress();
      }

      const readinessEl = $('portalReadinessScore');
      if (readinessEl) readinessEl.textContent = `${progressPayload.overallReadiness || 0}%`;

      renderStageBarChart(progressPayload.stageBars);
      renderScoreTrendChart(progressPayload.timeline);
      renderCodingAptBars(progressPayload.coding, progressPayload.aptitude);
      renderInterviewRadar(progressPayload.interview);
    }

    await loadProgressPortal();

    summarise(stagesDone, nextStage);

    const sBar = $('sidebarProgressBar');
    const sLabel = $('sidebarProgressLabel');
    if (sBar) sBar.style.width = `${Math.round((stagesDone / 5) * 100)}%`;
    if (sLabel) sLabel.textContent = `${stagesDone} / 5`;

  } catch (err) {
    console.error('Dashboard load error:', err);
    notify('Could not load your dashboard. Please refresh.', 'error');
  }
});
