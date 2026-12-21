/* ============================================================================
   Controlador Principal — Plataforma Web de OVAS | Tecnológica del Oriente
   Control de acceso exclusivo: To_2027* | Reconocimiento por medallas temáticas.
   ============================================================================ */

(function () {
  const ACCESS_KEY = 'To_2027*';
  const SESSION_STORAGE = 'to_ova_session_v2';

  let currentView = 'dashboard';
  let speechSynth = window.speechSynthesis || null;
  let activeModId = null;
  let stopActiveScormVideo = null;
  let pwdVerified = false;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message, type = 'info') {
    let stack = document.getElementById('toToastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toToastStack';
      stack.className = 'to-toast-stack';
      document.body.appendChild(stack);
    }
    const toast = document.createElement('div');
    toast.className = `to-toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : (type === 'warn' ? 'fa-lock' : 'fa-bolt');
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${escapeHtml(message)}</span>`;
    stack.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 320);
    }, 3600);
  }

  function getModules() {
    const arr = Array.isArray(window.TO_OVA_MODULES) ? window.TO_OVA_MODULES.slice() : [];
    arr.sort((a, b) => (a.order || 99) - (b.order || 99));
    return arr;
  }

  function getSession() {
    try {
      // Limpia cualquier sesión heredada de localStorage para exigir siempre la contraseña al abrir
      localStorage.removeItem('to_ova_session_v1');
      const raw = sessionStorage.getItem(SESSION_STORAGE);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveTeacherDirectory(profile) {
    try {
      const dir = JSON.parse(localStorage.getItem('to_ova_teachers_v1') || '{}');
      const docKey = String(profile.teacherDoc || '').replace(/[^a-zA-Z0-9_-]/g, '');
      if (docKey) {
        dir[docKey] = {
          teacherName: profile.teacherName,
          teacherDoc: profile.teacherDoc,
          teacherEmail: profile.teacherEmail,
          lastSeen: new Date().toISOString()
        };
        localStorage.setItem('to_ova_teachers_v1', JSON.stringify(dir));
      }
    } catch (e) { /* ignore */ }
  }

  function lookupTeacherByDoc(docVal) {
    try {
      const dir = JSON.parse(localStorage.getItem('to_ova_teachers_v1') || '{}');
      const docKey = String(docVal || '').replace(/[^a-zA-Z0-9_-]/g, '');
      return docKey && dir[docKey] ? dir[docKey] : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(profile) {
    const obj = {
      authenticated: true,
      teacherName: profile.teacherName || 'Docente TO',
      teacherDoc: profile.teacherDoc || '',
      teacherEmail: profile.teacherEmail || '',
      enteredAt: new Date().toISOString()
    };
    try { sessionStorage.setItem(SESSION_STORAGE, JSON.stringify(obj)); } catch (e) { /* ignore */ }
    saveTeacherDirectory(obj);
    return obj;
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(SESSION_STORAGE);
      localStorage.removeItem('to_ova_session_v1');
    } catch (e) { /* ignore */ }
  }

  function getCurrentTeacher() {
    const sess = getSession();
    return {
      teacherName: (sess && sess.teacherName) || 'Docente TO',
      teacherDoc: (sess && sess.teacherDoc) || '',
      teacherEmail: (sess && sess.teacherEmail) || ''
    };
  }

  function stopSpeech() {
    if (typeof stopActiveScormVideo === 'function') {
      stopActiveScormVideo();
      stopActiveScormVideo = null;
    }
    if (speechSynth && speechSynth.speaking) {
      speechSynth.cancel();
    }
  }

  /* ==================== LOGIN GATE (2 PASOS OBLIGATORIOS) ==================== */
  function initLogin() {
    const gate = document.getElementById('loginGate');
    const shell = document.getElementById('appShell');
    const step1 = document.getElementById('loginStep1');
    const step2 = document.getElementById('loginStep2');
    const form = document.getElementById('loginForm');
    const profileForm = document.getElementById('teacherProfileForm');
    const pwdInput = document.getElementById('loginPassword');
    const errBox = document.getElementById('loginError');
    const regErrBox = document.getElementById('regError');
    const regErrText = document.getElementById('regErrorText');
    const toggleBtn = document.getElementById('togglePwdBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    toggleBtn.addEventListener('click', () => {
      const isPwd = pwdInput.type === 'password';
      pwdInput.type = isPwd ? 'text' : 'password';
      toggleBtn.innerHTML = isPwd ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
    });

    const existing = getSession();
    if (existing && existing.authenticated && existing.teacherName && existing.teacherDoc && existing.teacherEmail) {
      enterPlatform(existing);
    }

    // Paso 1: Validar contraseña exacta To_2027*
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = pwdInput.value;
      if (entered === ACCESS_KEY) {
        errBox.classList.remove('show');
        pwdVerified = true;
        pwdInput.value = '';
        step1.style.display = 'none';
        step2.style.display = 'block';
        const nameField = document.getElementById('regFullName');
        if (nameField) nameField.focus();
      } else {
        errBox.classList.add('show');
        const card = gate.querySelector('.login-form-side');
        card.classList.remove('shake');
        void card.offsetWidth;
        card.classList.add('shake');
        pwdInput.focus();
      }
    });

    // Autocompletar si el docente ya había ingresado antes con ese documento
    const docField = document.getElementById('regDocNumber');
    if (docField) {
      docField.addEventListener('blur', () => {
        const found = lookupTeacherByDoc(docField.value);
        if (found) {
          const nf = document.getElementById('regFullName');
          const ef = document.getElementById('regEmail');
          if (nf && !nf.value.trim()) nf.value = found.teacherName || '';
          if (ef && !ef.value.trim()) ef.value = found.teacherEmail || '';
        }
      });
    }

    // Paso 2: Registro obligatorio (Nombre completo, Documento, Correo institucional)
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!pwdVerified) {
        step2.style.display = 'none';
        step1.style.display = 'block';
        return;
      }
      const teacherName = document.getElementById('regFullName').value.trim();
      const teacherDoc = document.getElementById('regDocNumber').value.trim();
      const teacherEmail = document.getElementById('regEmail').value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(teacherEmail);

      if (teacherName.length < 4 || teacherDoc.length < 5 || !emailValid) {
        regErrText.textContent = !emailValid
          ? 'Ingresa un correo institucional válido para enviarte tus insignias en PDF.'
          : 'Completa tu nombre completo y número de documento de identidad.';
        regErrBox.classList.add('show');
        return;
      }

      regErrBox.classList.remove('show');
      const sess = saveSession({ teacherName, teacherDoc, teacherEmail });
      enterPlatform(sess);
    });

    logoutBtn.addEventListener('click', () => {
      stopSpeech();
      clearSession();
      pwdVerified = false;
      shell.classList.remove('active');
      gate.classList.remove('hidden');
      step2.style.display = 'none';
      step1.style.display = 'block';
      pwdInput.value = '';
      pwdInput.focus();
    });
  }

  function enterPlatform(sess) {
    document.getElementById('loginGate').classList.add('hidden');
    document.getElementById('appShell').classList.add('active');
    const display = sess.teacherName || 'Docente TO';
    const docTag = sess.teacherDoc ? ` · Doc. ${sess.teacherDoc}` : '';
    document.getElementById('teacherNameUI').textContent = display + docTag;
    document.getElementById('teacherInitialUI').textContent = display.charAt(0).toUpperCase();
    buildSidebar();
    refreshProgressUI();
    showDashboard();
  }

  /* ==================== SIDEBAR & NAVIGATION ==================== */
  function buildSidebar() {
    const nav = document.getElementById('sidebarNav');
    const mods = getModules();
    const state = window.TO_BADGES.loadProgress();

    let html = `<div class="nav-section-label">Ruta General</div>
      <button class="sidebar-btn active" data-view="dashboard">
        <span class="nav-ico"><i class="fas fa-compass"></i></span>
        <span class="nav-meta">Panel y Medallas<span class="nav-sub">Mapa de ruta e insignias</span></span>
      </button>
      <div class="nav-section-label">6 Módulos OVA + Eje IA</div>`;

    mods.forEach(m => {
      const earned = state.earnedBadges.includes(m.badgeId);
      html += `
        <button class="sidebar-btn ${earned ? 'earned' : ''}" data-view="${m.id}">
          <span class="nav-ico"><i class="fas ${m.icon || 'fa-book'}"></i></span>
          <span class="nav-meta">${escapeHtml(m.code)}: ${escapeHtml(m.shortTitle)}<span class="nav-sub">${escapeHtml(m.duration || '45 min')}</span></span>
          <span class="nav-done-dot" title="${earned ? 'Medalla desbloqueada' : 'Pendiente'}"></span>
        </button>`;
    });

    nav.innerHTML = html;
    nav.querySelectorAll('.sidebar-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.view;
        document.getElementById('sidebar').classList.remove('open');
        if (v === 'dashboard') {
          showDashboard();
        } else {
          showModule(v);
        }
      });
    });
  }

  function setActiveSidebar(viewId) {
    document.querySelectorAll('.sidebar-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewId);
    });
  }

  function refreshProgressUI() {
    const mods = getModules();
    const state = window.TO_BADGES.loadProgress();
    const earnedCount = window.TO_BADGES.defs.filter(b => state.earnedBadges.includes(b.id)).length;
    const totalBadges = window.TO_BADGES.defs.length;
    const pct = totalBadges ? Math.round((earnedCount / totalBadges) * 100) : 0;

    const lbl = document.getElementById('sidebarProgressLabel');
    const fill = document.getElementById('sidebarProgressFill');
    if (lbl) lbl.textContent = `${earnedCount}/${totalBadges} medallas`;
    if (fill) fill.style.width = `${pct}%`;

    document.querySelectorAll('.sidebar-btn[data-view]').forEach(btn => {
      const m = mods.find(x => x.id === btn.dataset.view);
      if (m) btn.classList.toggle('earned', state.earnedBadges.includes(m.badgeId));
    });

    if (currentView === 'dashboard') {
      renderDashboardContent(document.getElementById('searchInput')?.value || '');
    } else if (activeModId) {
      const m = mods.find(x => x.id === activeModId);
      if (m) {
        const earned = state.earnedBadges.includes(m.badgeId);
        const miniSvg = document.querySelector('.ova-badge-mini .mini-svg');
        const miniSpan = document.querySelector('.ova-badge-mini .mini-txt span');
        if (miniSvg) miniSvg.style = earned ? '' : 'filter:grayscale(1);opacity:0.5;';
        if (miniSpan) miniSpan.textContent = earned ? 'Medalla obtenida' : 'Aprueba MBE ≥ 80%';
        const pendingChip = document.querySelector('.mbe-summary-bar .mbe-chip.gray');
        if (earned && pendingChip) {
          pendingChip.className = 'mbe-chip';
          pendingChip.innerHTML = '<i class="fas fa-medal"></i> Medalla ganada';
        }
      }
    }
  }

  /* ==================== DASHBOARD ==================== */
  function showDashboard() {
    stopSpeech();
    currentView = 'dashboard';
    activeModId = null;
    setActiveSidebar('dashboard');
    document.getElementById('breadcrumb').innerHTML = 'Tecnológica del Oriente · <strong>Panel de Formación Docente</strong>';
    renderDashboardContent('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderDashboardContent(query) {
    const wrap = document.getElementById('contentWrap');
    const mods = getModules();
    const state = window.TO_BADGES.loadProgress();
    const totalBadges = window.TO_BADGES.defs.length;
    const earnedCount = window.TO_BADGES.defs.filter(b => state.earnedBadges.includes(b.id)).length;
    const totalQuestions = mods.reduce((acc, m) => acc + ((m.evaluacion && m.evaluacion.questions) ? m.evaluacion.questions.length : 0), 0);
    const sess = getSession() || { teacherName: 'Docente TO' };
    const totalXp = window.TO_SCORM && typeof window.TO_SCORM.getTotalXp === 'function' ? window.TO_SCORM.getTotalXp() : 0;
    const masteryPct = totalBadges ? Math.round((earnedCount / totalBadges) * 100) : 0;
    const nextMod = mods.find(m => !state.earnedBadges.includes(m.badgeId)) || mods[0];

    const q = (query || '').trim().toLowerCase();
    const filteredMods = q
      ? mods.filter(m =>
          JSON.stringify({
            t: m.title, s: m.shortTitle, h: m.heroSubtitle, src: m.sources,
            ai: m.aiLessonsLinked, marco: m.marco && m.marco.cards
          }).toLowerCase().includes(q)
        )
      : mods;

    let html = `
      <section class="stories-strip" aria-label="Historias de misión OVA">
        <div class="stories-strip-head">
          <span><i class="fas fa-fire" style="color:var(--to-orange);"></i> <strong>Tu ruta inmersiva hoy</strong> · Toca una historia para entrar directo</span>
          <span class="xp-pill"><i class="fas fa-bolt"></i> ${totalXp} XP verificados</span>
        </div>
        <div class="stories-row">
          ${mods.map(m => {
            const earned = state.earnedBadges.includes(m.badgeId);
            const isNext = nextMod && nextMod.id === m.id && !earned;
            const scSum = window.TO_SCORM ? window.TO_SCORM.getModuleScormSummary(m) : null;
            const started = scSum && (scSum.scenesDone > 0 || scSum.visitedHS > 0);
            return `
              <button type="button" class="story-item ${earned ? 'done' : ''} ${isNext ? 'next-up' : ''} ${started ? 'started' : ''}" data-open="${m.id}">
                <span class="story-ring">
                  <img src="${escapeHtml(m.coverImage || 'assets/illustrations/hero_docente_to.jpg')}" alt="${escapeHtml(m.shortTitle)}">
                  ${earned ? '<span class="story-badge-dot done"><i class="fas fa-check"></i></span>' : (isNext ? '<span class="story-badge-dot live">SIGUIENTE</span>' : '')}
                </span>
                <span class="story-label">${escapeHtml(m.shortTitle)}</span>
              </button>`;
          }).join('')}
        </div>
      </section>

      <section class="dash-hero">
        <div>
          <div class="dash-hero-kicker"><i class="fas fa-star"></i> Aprender a convertirse · Ruta Docente Interactiva</div>
          <h1>Hola, ${escapeHtml(sess.teacherName)}</h1>
          <p>Recorre los documentos oficiales de la Tecnológica del Oriente y las 18 lecciones de Agentes de IA aplicados a la docencia. Completa cada recurso audiovisual, supera las pausas de análisis y desbloquea tus 7 insignias digitales en PDF.</p>
          <div class="dash-stats" style="margin-top:18px;">
            <div class="stat-tile"><div class="num">${earnedCount}/${totalBadges}</div><div class="lbl">Medallas ganadas</div></div>
            <div class="stat-tile"><div class="num">${totalXp}</div><div class="lbl">Puntos XP</div></div>
            <div class="stat-tile"><div class="num">${totalQuestions}</div><div class="lbl">Casos de análisis</div></div>
            <div class="stat-tile"><div class="num">${masteryPct}%</div><div class="lbl">Avance global</div></div>
          </div>
          ${nextMod ? `
            <div style="margin-top:16px;">
              <button type="button" class="btn-hero-pulse" data-open="${nextMod.id}">
                <i class="fas fa-play-circle"></i> ${earnedCount === 0 ? 'Iniciar mi primera misión' : 'Continuar'}: ${escapeHtml(nextMod.shortTitle)}
              </button>
            </div>` : ''}
        </div>
        <div class="dash-hero-art">
          <img src="assets/illustrations/hero_docente_to.jpg" alt="Formación docente Tecnológica del Oriente">
        </div>
      </section>

      <div class="search-strip">
        <i class="fas fa-search"></i>
        <input type="search" id="searchInput" value="${escapeHtml(query)}" placeholder="Buscar temas, normas o lecciones (ej. Decreto 1330, SAT, COLLEGIUM, MCP, Estatuto, RA)...">
      </div>

      <div class="section-heading">
        <div>
          <h2>Vitrina de Medallas Temáticas</h2>
          <p>Se desbloquean al superar la evaluación MBE (80% o más) de cada módulo. Haz clic en cualquiera para ir directo.</p>
        </div>
      </div>
      <div class="badge-shelf">
        ${window.TO_BADGES.defs.map(b => {
          const earned = state.earnedBadges.includes(b.id);
          const sc = state.scores[b.moduleId] || 100;
          return `
            <div class="badge-card ${earned ? 'earned' : 'locked'}" data-goto="${b.moduleId}" title="${escapeHtml(b.description)}">
              <div class="badge-svg-wrap">${window.TO_BADGES.getBadgeSvg(b.id)}</div>
              <h4>${escapeHtml(b.title)}</h4>
              <div class="badge-status">${earned ? 'Desbloqueada' : 'Pendiente'}</div>
              ${earned ? `<button type="button" class="btn-badge-resend" data-send-badge="${b.id}" data-score="${sc}"><i class="fas fa-paper-plane"></i> PDF / Correo</button>` : ''}
            </div>`;
        }).join('')}
      </div>

      <div class="section-heading">
        <div>
          <h2>Mapa de Módulos OVA</h2>
          <p>${filteredMods.length} de ${mods.length} rutas mostradas</p>
        </div>
      </div>
      <div class="modules-grid">
        ${filteredMods.map(m => {
          const sc = state.scores[m.id];
          const earned = state.earnedBadges.includes(m.badgeId);
          const isAI = m.id === 'm7-agentes-ia';
          return `
            <article class="mod-card ${isAI ? 'is-ai' : ''}">
              ${m.coverImage ? `<div class="mod-card-cover" data-open="${m.id}"><img src="${escapeHtml(m.coverImage)}" alt="${escapeHtml(m.title)}" loading="lazy"></div>` : ''}
              <div class="mod-card-body">
              <div class="mod-card-top">
                <span class="mod-code">${escapeHtml(m.code)}</span>
                <span class="mod-dur"><i class="far fa-clock"></i> ${escapeHtml(m.duration || '45 min')}</span>
              </div>
              <h3>${escapeHtml(m.title)}</h3>
              <p>${escapeHtml(m.heroSubtitle)}</p>
              <div class="mod-sources-mini"><strong>Fuentes:</strong> ${escapeHtml((m.sources || []).slice(0, 2).join(' · '))}</div>
              <div class="mod-card-foot">
                <span class="mod-score-pill ${earned ? 'passed' : ''}">
                  ${earned ? `<i class="fas fa-medal"></i> Superado (${sc || 80}%)` : (sc !== undefined ? `Último intento: ${sc}%` : 'Sin iniciar')}
                </span>
                <button class="btn-open-mod" data-open="${m.id}">
                  Abrir OVA <i class="fas fa-arrow-right"></i>
                </button>
              </div>
              </div>
            </article>`;
        }).join('')}
      </div>
    `;

    wrap.innerHTML = html;

    const si = document.getElementById('searchInput');
    if (si) {
      si.addEventListener('input', () => {
        const pos = si.selectionStart;
        renderDashboardContent(si.value);
        const si2 = document.getElementById('searchInput');
        if (si2) {
          si2.focus();
          si2.setSelectionRange(pos, pos);
        }
      });
    }

    wrap.querySelectorAll('[data-open]').forEach(btn => {
      btn.addEventListener('click', () => showModule(btn.dataset.open));
    });
    wrap.querySelectorAll('[data-goto]').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-send-badge]')) return;
        showModule(card.dataset.goto);
      });
    });
    wrap.querySelectorAll('[data-send-badge]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.TO_BADGES.showCelebration(btn.dataset.sendBadge, Number(btn.dataset.score || 100));
      });
    });
  }

  /* ==================== OVA MODULE VIEW ==================== */
  function showModule(modId, initialTab = 0) {
    stopSpeech();
    const mods = getModules();
    const mod = mods.find(m => m.id === modId);
    if (!mod) { showDashboard(); return; }

    currentView = mod.id;
    activeModId = mod.id;
    setActiveSidebar(mod.id);
    window.TO_BADGES.markVisited(mod.id);

    const state = window.TO_BADGES.loadProgress();
    const badge = window.TO_BADGES.defs.find(b => b.id === mod.badgeId);
    const hasBadge = state.earnedBadges.includes(mod.badgeId);
    const modIdx = mods.findIndex(m => m.id === mod.id);
    const prevMod = modIdx > 0 ? mods[modIdx - 1] : null;
    const nextMod = modIdx < mods.length - 1 ? mods[modIdx + 1] : null;

    document.getElementById('breadcrumb').innerHTML =
      `<a href="#" id="bcHome" style="text-decoration:none;color:var(--to-muted);">Panel</a> · <strong>${escapeHtml(mod.code)}: ${escapeHtml(mod.title)}</strong>`;
    document.getElementById('bcHome').addEventListener('click', (e) => { e.preventDefault(); showDashboard(); });

    const wrap = document.getElementById('contentWrap');
    const vid = (mod.multimedia && mod.multimedia.video) || null;
    const gallery = (mod.multimedia && mod.multimedia.imageGallery) || [];
    const flipCards = (mod.multimedia && mod.multimedia.flipCards) || [];
    const timeline = (mod.multimedia && mod.multimedia.timeline) || [];

    const scormSum = window.TO_SCORM ? window.TO_SCORM.getModuleScormSummary(mod) : { totalCP: 0, passedCP: 0, totalHS: 0, visitedHS: 0, scenesDone: 0, scenesTotal: 4, hsCheckDone: 0, hsCheckTotal: 2, readyForEval: false };

    wrap.innerHTML = `
      <header class="ova-banner">
        <div>
          <div class="ova-kicker">${escapeHtml(mod.code)} · ${escapeHtml(mod.duration || '45 min')}</div>
          <h1>${escapeHtml(mod.title)}</h1>
          <p>${escapeHtml(mod.heroSubtitle)}</p>
          <div class="scorm-banner-strip" id="scormBannerStrip_${mod.id}">
            <span><i class="fas fa-play-circle"></i> Audiovisual: <strong>${scormSum.scenesDone}/${scormSum.scenesTotal}</strong></span>
            <span><i class="fas fa-pause-circle"></i> Pausas: <strong>${scormSum.passedCP}/${scormSum.totalCP}</strong></span>
            <span><i class="fas fa-hand-pointer"></i> Mapa: <strong>${scormSum.visitedHS}/${scormSum.totalHS}</strong></span>
            <span><i class="fas fa-bolt"></i> Contrastes: <strong>${scormSum.hsCheckDone}/${scormSum.hsCheckTotal}</strong></span>
          </div>
        </div>
        <div class="ova-badge-mini">
          <div class="mini-svg" style="${hasBadge ? '' : 'filter:grayscale(1);opacity:0.5;'}">${badge ? window.TO_BADGES.getBadgeSvg(badge.id) : ''}</div>
          <div class="mini-txt">
            <strong>${badge ? escapeHtml(badge.title) : 'Insignia'}</strong>
            <span>${hasBadge ? 'Insignia obtenida' : (scormSum.readyForEval ? 'Evaluación disponible' : 'Completa el recorrido')}</span>
          </div>
        </div>
      </header>

      <nav class="ova-tabs" role="tablist">
        <button class="ova-tab active" data-tab="0"><i class="fas fa-heart"></i> 1. Apertura</button>
        <button class="ova-tab" data-tab="1"><i class="fas fa-book-open"></i> 2. Marco y Evidencia</button>
        <button class="ova-tab" data-tab="2"><i class="fas fa-play-circle"></i> 3. Mapa y Multimedia</button>
        <button class="ova-tab" data-tab="3"><i class="fas fa-flask"></i> 4. Laboratorio e IA</button>
        <button class="ova-tab" data-tab="4" id="tabEvalBtn_${mod.id}"><i class="fas ${scormSum.readyForEval ? 'fa-clipboard-check' : 'fa-lock'}"></i> 5. Evaluación MBE</button>
      </nav>

      <!-- TAB 0: APERTURA -->
      <section class="ova-panel active" data-panel="0">
        <h2>Sentido docente del módulo</h2>
        <div class="apertura-editorial">
          <div class="story-card" style="margin:0;">
            <h3>${escapeHtml(mod.apertura.storyTitle)}</h3>
            <p>${escapeHtml(mod.apertura.storyText)}</p>
            <p style="font-size:0.9rem;color:var(--to-slate);margin-top:8px;"><strong>Idea clave:</strong> ${escapeHtml(mod.apertura.keyTakeaway)}</p>
          </div>
          ${mod.coverImage ? `
            <figure class="apertura-art">
              <img src="${escapeHtml(mod.coverImage)}" alt="${escapeHtml(mod.title)}" class="zoomable-img">
              <figcaption>${escapeHtml(mod.code)} · ${escapeHtml(mod.shortTitle)} (clic para ampliar)</figcaption>
            </figure>` : ''}
        </div>
        <div class="reflection-box">
          <strong>Pregunta para arrancar con calma</strong>
          ${escapeHtml(mod.apertura.reflectionPrompt)}
        </div>
        <h3>Qué te llevas al terminar</h3>
        <ul class="objectives-list">
          ${(mod.apertura.objectives || []).map(o => `<li><i class="fas fa-check-circle"></i><span>${escapeHtml(o)}</span></li>`).join('')}
        </ul>
        <div class="source-strip">
          <span><strong>Fuentes verificadas:</strong></span>
          ${(mod.sources || []).map(s => `<span class="source-pill">${escapeHtml(s)}</span>`).join('')}
        </div>
      </section>

      <!-- TAB 1: MARCO Y EVIDENCIA -->
      <section class="ova-panel" data-panel="1">
        <h2>Marco institucional y evidencia documental</h2>
        <p style="font-size:0.95rem;color:var(--to-slate);margin-bottom:14px;">${escapeHtml(mod.marco.intro)}</p>
        <div class="grid-cards">
          ${(mod.marco.cards || []).map((c, idx) => `
            <article class="item-card ${idx % 2 === 1 ? 'orange' : ''}">
              <div class="ic-head">
                <i class="fas ${c.icon || 'fa-file-alt'}"></i>
                ${c.tag ? `<span class="ic-tag">${escapeHtml(c.tag)}</span>` : ''}
              </div>
              <h4>${escapeHtml(c.title)}</h4>
              <p>${escapeHtml(c.text)}</p>
              ${c.sourceRef ? `<div class="src-ref">Fuente: ${escapeHtml(c.sourceRef)}</div>` : ''}
            </article>
          `).join('')}
        </div>
        ${(mod.marco.accordions && mod.marco.accordions.length) ? `
          <h3>Profundización por tema (haz clic para desplegar)</h3>
          ${mod.marco.accordions.map(a => `
            <details class="ova-acc">
              <summary>
                <span>${escapeHtml(a.title)}</span>
                <span class="acc-right">${escapeHtml(a.badge || 'Detalle')} <i class="fas fa-chevron-down"></i></span>
              </summary>
              <div class="acc-body">
                ${a.body}
                ${a.sourceRef ? `<p style="margin-top:10px;font-size:0.78rem;color:var(--to-muted);"><em>Soporte: ${escapeHtml(a.sourceRef)}</em></p>` : ''}
              </div>
            </details>
          `).join('')}
        ` : ''}
      </section>

      <!-- TAB 2: MAPA INTERACTIVO Y MULTIMEDIA -->
      <section class="ova-panel" data-panel="2">
        <h2>Recurso audiovisual y mapa interactivo</h2>
        <div id="scormVideoContainer_${mod.id}"></div>
        <div id="scormDiagramContainer_${mod.id}"></div>

        ${timeline.length ? `
          <h3>${escapeHtml(mod.multimedia.timelineTitle || 'Recorrido paso a paso')}</h3>
          <div class="ova-timeline">
            ${timeline.map(t => `
              <div class="tl-item">
                <div class="tl-num">${escapeHtml(t.step)}</div>
                <div>
                  <h4>${escapeHtml(t.title)}</h4>
                  <div class="tl-sub">${escapeHtml(t.subtitle || '')}</div>
                  <p>${escapeHtml(t.detail)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${flipCards.length ? `
          <h3>Tarjetas para repasar (toca o haz clic para girar)</h3>
          <div class="flip-grid">
            ${flipCards.map(fc => `
              <div class="flip-card" tabindex="0" role="button" aria-label="Girar tarjeta ${escapeHtml(fc.frontTitle)}">
                <div class="flip-inner">
                  <div class="flip-face flip-front">
                    <i class="fas ${fc.icon || 'fa-sync-alt'}"></i>
                    <h4>${escapeHtml(fc.frontTitle)}</h4>
                    <span>${escapeHtml(fc.frontHint || 'Clic para voltear')}</span>
                  </div>
                  <div class="flip-face flip-back">
                    <h4>${escapeHtml(fc.backTitle)}</h4>
                    <p>${escapeHtml(fc.backText)}</p>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${gallery.length ? `
          <h3>Infografías institucionales (clic para ampliar)</h3>
          <div class="gallery-grid">
            ${gallery.map(g => `
              <figure class="gallery-fig">
                <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption)}" class="zoomable-img" loading="lazy">
                <figcaption>${escapeHtml(g.caption)}<small>${escapeHtml(g.credit || '')}</small></figcaption>
              </figure>
            `).join('')}
          </div>
        ` : ''}
      </section>

      <!-- TAB 3: LABORATORIO Y AGENTES IA -->
      <section class="ova-panel" data-panel="3">
        <h2>${escapeHtml(mod.laboratorio.title)}</h2>
        <p style="font-size:0.95rem;color:var(--to-slate);margin-bottom:14px;">${escapeHtml(mod.laboratorio.intro)}</p>
        ${(mod.laboratorio.aiConnection && mod.laboratorio.aiConnection.length) ? `
          <h3>Puente con Agentes de IA para Principiantes (en español de Colombia)</h3>
          <table class="ai-table">
            <thead>
              <tr><th>Lección en español</th><th>Concepto agéntico</th><th>Aplicación concreta en la Tecnológica del Oriente</th></tr>
            </thead>
            <tbody>
              ${mod.laboratorio.aiConnection.map(row => `
                <tr>
                  <td><code>${escapeHtml(row.lesson)}</code></td>
                  <td><strong>${escapeHtml(row.concept)}</strong></td>
                  <td>${escapeHtml(row.teacherUse)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : ''}
        <div id="simContainer_${mod.id}"></div>
      </section>

      <!-- TAB 4: EVALUACIÓN MBE -->
      <section class="ova-panel" data-panel="4">
        <div id="mbeContainer_${mod.id}"></div>
      </section>

      <div class="ova-nav-footer">
        <button class="btn-secondary" id="btnPrevMod">
          <i class="fas fa-arrow-left"></i> ${prevMod ? escapeHtml(prevMod.code + ': ' + prevMod.shortTitle) : 'Volver al Panel'}
        </button>
        <button class="btn-orange" id="btnNextStep">
          ${nextMod ? `${escapeHtml(nextMod.code + ': ' + nextMod.shortTitle)} <i class="fas fa-arrow-right"></i>` : 'Ir a la Vitrina de Medallas <i class="fas fa-medal"></i>'}
        </button>
      </div>
    `;

    // Wire sub-tabs
    const tabBtns = wrap.querySelectorAll('.ova-tab');
    const panels = wrap.querySelectorAll('.ova-panel');
    function switchTab(idx) {
      tabBtns.forEach(b => b.classList.toggle('active', Number(b.dataset.tab) === idx));
      panels.forEach(p => p.classList.toggle('active', Number(p.dataset.panel) === idx));
    }
    tabBtns.forEach(b => b.addEventListener('click', () => switchTab(Number(b.dataset.tab))));
    if (initialTab > 0) switchTab(initialTab);

    // Flip cards
    wrap.querySelectorAll('.flip-card').forEach(fc => {
      fc.addEventListener('click', () => fc.classList.toggle('flipped'));
      fc.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fc.classList.toggle('flipped'); }
      });
    });

    // Lightbox images
    wrap.querySelectorAll('.zoomable-img').forEach(img => {
      img.addEventListener('click', () => openLightbox(img.src, img.alt));
    });

    // SCORM Interactive Video & Spanish Hotspot Diagram
    if (window.TO_SCORM) {
      window.TO_SCORM.refreshBanner = (m) => {
        const strip = document.getElementById(`scormBannerStrip_${m.id}`);
        const s = window.TO_SCORM.getModuleScormSummary(m);
        if (strip) {
          strip.innerHTML = `
            <span><i class="fas fa-play-circle"></i> Audiovisual: <strong>${s.scenesDone}/${s.scenesTotal}</strong></span>
            <span><i class="fas fa-pause-circle"></i> Pausas: <strong>${s.passedCP}/${s.totalCP}</strong></span>
            <span><i class="fas fa-hand-pointer"></i> Mapa: <strong>${s.visitedHS}/${s.totalHS}</strong></span>
            <span><i class="fas fa-bolt"></i> Contrastes: <strong>${s.hsCheckDone}/${s.hsCheckTotal}</strong></span>
          `;
        }
        const evalTab = document.getElementById(`tabEvalBtn_${m.id}`);
        if (evalTab) {
          evalTab.innerHTML = `<i class="fas ${s.readyForEval ? 'fa-clipboard-check' : 'fa-lock'}"></i> 5. Evaluación MBE`;
        }
      };
      stopActiveScormVideo = window.TO_SCORM.renderInteractiveVideo(mod, document.getElementById(`scormVideoContainer_${mod.id}`));
      window.TO_SCORM.renderInteractiveDiagram(mod, document.getElementById(`scormDiagramContainer_${mod.id}`));
    }

    // Simulator
    if (mod.laboratorio && mod.laboratorio.simulatorId && window.TO_SIMS) {
      window.TO_SIMS.renderSimulator(mod.laboratorio.simulatorId, document.getElementById(`simContainer_${mod.id}`));
    }

    // MBE Evaluation
    if (window.TO_MBE) {
      window.TO_MBE.renderModuleEvaluation(mod, document.getElementById(`mbeContainer_${mod.id}`));
    }

    // Bottom navigation
    document.getElementById('btnPrevMod').addEventListener('click', () => prevMod ? showModule(prevMod.id) : showDashboard());
    document.getElementById('btnNextStep').addEventListener('click', () => nextMod ? showModule(nextMod.id) : showDashboard());

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== LIGHTBOX & MODALS ==================== */
  function openLightbox(src, alt) {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    img.src = src;
    img.alt = alt || '';
    lb.classList.add('show');
  }

  function initModals() {
    const celModal = document.getElementById('celebrationModal');
    document.getElementById('celebrationClose').addEventListener('click', () => celModal.classList.remove('show'));
    celModal.addEventListener('click', (e) => { if (e.target === celModal) celModal.classList.remove('show'); });

    const lb = document.getElementById('lightbox');
    document.getElementById('lightboxClose').addEventListener('click', () => lb.classList.remove('show'));
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('show'); });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initModals();
    initLogin();
  });

  window.TO_APP = {
    refreshProgressUI,
    showDashboard,
    showModule,
    showToast,
    getCurrentTeacher
  };
})();
