/* ============================================================================
   Controlador Principal — Plataforma Web de OVAS | Tecnológica del Oriente
   Control de acceso exclusivo: To_2027* | Reconocimiento por medallas temáticas.
   ============================================================================ */

(function () {
  const ACCESS_KEY = 'To_2027*';
  const SESSION_STORAGE = 'to_ova_session_v1';

  let currentView = 'dashboard';
  let speechSynth = window.speechSynthesis || null;
  let activeModId = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getModules() {
    const arr = Array.isArray(window.TO_OVA_MODULES) ? window.TO_OVA_MODULES.slice() : [];
    arr.sort((a, b) => (a.order || 99) - (b.order || 99));
    return arr;
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(teacherName) {
    const obj = { authenticated: true, teacherName: teacherName || 'Docente TO', enteredAt: new Date().toISOString() };
    try { localStorage.setItem(SESSION_STORAGE, JSON.stringify(obj)); } catch (e) { /* ignore */ }
    return obj;
  }

  function clearSession() {
    try { localStorage.removeItem(SESSION_STORAGE); } catch (e) { /* ignore */ }
  }

  function stopSpeech() {
    if (speechSynth && speechSynth.speaking) {
      speechSynth.cancel();
    }
  }

  /* ==================== LOGIN GATE ==================== */
  function initLogin() {
    const gate = document.getElementById('loginGate');
    const shell = document.getElementById('appShell');
    const form = document.getElementById('loginForm');
    const pwdInput = document.getElementById('loginPassword');
    const nameInput = document.getElementById('loginTeacher');
    const errBox = document.getElementById('loginError');
    const toggleBtn = document.getElementById('togglePwdBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    toggleBtn.addEventListener('click', () => {
      const isPwd = pwdInput.type === 'password';
      pwdInput.type = isPwd ? 'text' : 'password';
      toggleBtn.innerHTML = isPwd ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
    });

    const existing = getSession();
    if (existing && existing.authenticated) {
      enterPlatform(existing);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = pwdInput.value;
      if (entered === ACCESS_KEY) {
        errBox.classList.remove('show');
        const sess = saveSession(nameInput.value.trim() || 'Docente TO');
        pwdInput.value = '';
        enterPlatform(sess);
      } else {
        errBox.classList.add('show');
        const card = gate.querySelector('.login-form-side');
        card.classList.remove('shake');
        void card.offsetWidth;
        card.classList.add('shake');
        pwdInput.focus();
      }
    });

    logoutBtn.addEventListener('click', () => {
      stopSpeech();
      clearSession();
      shell.classList.remove('active');
      gate.classList.remove('hidden');
      pwdInput.value = '';
      pwdInput.focus();
    });
  }

  function enterPlatform(sess) {
    document.getElementById('loginGate').classList.add('hidden');
    document.getElementById('appShell').classList.add('active');
    const display = sess.teacherName || 'Docente TO';
    document.getElementById('teacherNameUI').textContent = display;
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
      <section class="dash-hero">
        <div>
          <div class="dash-hero-kicker"><i class="fas fa-star"></i> Aprender a convertirse · Ruta Docente</div>
          <h1>Hola, ${escapeHtml(sess.teacherName)}</h1>
          <p>Este recorrido reúne los documentos oficiales de la Tecnológica del Oriente y el curso <em>AI Agents for Beginners</em> de Microsoft. El reconocimiento es exclusivo mediante medallas e insignias digitales temáticas por cada módulo aprobado.</p>
          <div class="dash-stats" style="margin-top:18px;">
            <div class="stat-tile"><div class="num">${earnedCount}/${totalBadges}</div><div class="lbl">Medallas ganadas</div></div>
            <div class="stat-tile"><div class="num">${mods.length}</div><div class="lbl">Rutas OVA activas</div></div>
            <div class="stat-tile"><div class="num">${totalQuestions}</div><div class="lbl">Reactivos MBE</div></div>
            <div class="stat-tile"><div class="num">18</div><div class="lbl">Lecciones IA mapeadas</div></div>
          </div>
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
          return `
            <div class="badge-card ${earned ? 'earned' : 'locked'}" data-goto="${b.moduleId}" title="${escapeHtml(b.description)}">
              <div class="badge-svg-wrap">${window.TO_BADGES.getBadgeSvg(b.id)}</div>
              <h4>${escapeHtml(b.title)}</h4>
              <div class="badge-status">${earned ? 'Desbloqueada' : 'Pendiente'}</div>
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
      card.addEventListener('click', () => showModule(card.dataset.goto));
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

    wrap.innerHTML = `
      <header class="ova-banner">
        <div>
          <div class="ova-kicker">${escapeHtml(mod.code)} · ${escapeHtml(mod.duration || '45 min')}</div>
          <h1>${escapeHtml(mod.title)}</h1>
          <p>${escapeHtml(mod.heroSubtitle)}</p>
        </div>
        <div class="ova-badge-mini">
          <div class="mini-svg" style="${hasBadge ? '' : 'filter:grayscale(1);opacity:0.5;'}">${badge ? window.TO_BADGES.getBadgeSvg(badge.id) : ''}</div>
          <div class="mini-txt">
            <strong>${badge ? escapeHtml(badge.title) : 'Insignia'}</strong>
            <span>${hasBadge ? 'Medalla obtenida' : 'Aprueba MBE ≥ 80%'}</span>
          </div>
        </div>
      </header>

      <nav class="ova-tabs" role="tablist">
        <button class="ova-tab active" data-tab="0"><i class="fas fa-heart"></i> 1. Apertura</button>
        <button class="ova-tab" data-tab="1"><i class="fas fa-book-open"></i> 2. Marco y Evidencia</button>
        <button class="ova-tab" data-tab="2"><i class="fas fa-play-circle"></i> 3. Mapa y Multimedia</button>
        <button class="ova-tab" data-tab="3"><i class="fas fa-flask"></i> 4. Laboratorio e IA</button>
        <button class="ova-tab" data-tab="4"><i class="fas fa-clipboard-check"></i> 5. Evaluación MBE</button>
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
        <h2>Mapa visual, tarjetas interactivas y cápsula multimedia</h2>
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
          <h3>Galería visual y diagramas de referencia</h3>
          <div class="gallery-grid">
            ${gallery.map(g => `
              <figure class="gallery-fig">
                <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption)}" class="zoomable-img" loading="lazy">
                <figcaption>${escapeHtml(g.caption)}<small>${escapeHtml(g.credit || '')}</small></figcaption>
              </figure>
            `).join('')}
          </div>
        ` : ''}

        ${vid ? `
          <div class="media-box">
            <div class="media-head">
              <div>
                <h4><i class="fas fa-video" style="color:var(--to-orange);margin-right:8px;"></i>${escapeHtml(vid.title)}</h4>
                <div style="font-size:0.78rem;color:rgba(255,255,255,0.68);">Referencia oficial: ${escapeHtml(vid.lessonRef || '')} · ${escapeHtml(vid.duration || '')}</div>
              </div>
              ${vid.youtubeId ? `<a href="https://youtu.be/${encodeURIComponent(vid.youtubeId)}" target="_blank" rel="noopener" class="btn-media secondary" style="text-decoration:none;"><i class="fab fa-youtube"></i> Abrir en YouTube</a>` : ''}
            </div>
            <div class="media-grid">
              <div class="media-video-wrap">
                ${vid.youtubeId
                  ? `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(vid.youtubeId)}" title="${escapeHtml(vid.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
                  : `<div style="padding:30px;color:#DDD;">Guion interactivo offline disponible en el panel derecho.</div>`}
              </div>
              <div class="media-script-pane">
                <div style="font-size:0.8rem;color:rgba(255,255,255,0.8);">${escapeHtml(vid.description || '')}</div>
                <div class="script-controls">
                  <button class="btn-media" id="btnNarrate_${mod.id}"><i class="fas fa-volume-up"></i> Escuchar guion offline</button>
                  <button class="btn-media secondary" id="btnStopNarrate_${mod.id}"><i class="fas fa-stop"></i> Detener</button>
                </div>
                ${(vid.scriptScenes || []).map((sc, i) => `
                  <div class="scene-card ${i === 0 ? 'active' : ''}" data-scene-idx="${i}">
                    <div class="sc-time">${escapeHtml(sc.time)} · ${escapeHtml(sc.title)}</div>
                    <p>${escapeHtml(sc.narration)}</p>
                    <div style="font-size:0.72rem;color:rgba(255,255,255,0.55);margin-top:4px;">En pantalla: ${escapeHtml(sc.visualNote)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        ` : ''}
      </section>

      <!-- TAB 3: LABORATORIO Y AGENTES IA -->
      <section class="ova-panel" data-panel="3">
        <h2>${escapeHtml(mod.laboratorio.title)}</h2>
        <p style="font-size:0.95rem;color:var(--to-slate);margin-bottom:14px;">${escapeHtml(mod.laboratorio.intro)}</p>
        ${(mod.laboratorio.aiConnection && mod.laboratorio.aiConnection.length) ? `
          <h3>Puente con <em>microsoft/ai-agents-for-beginners</em></h3>
          <table class="ai-table">
            <thead>
              <tr><th>Lección Microsoft</th><th>Concepto agéntico</th><th>Aplicación concreta en la Tecnológica del Oriente</th></tr>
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

    // Narrate storyboard script offline via Web Speech API
    const btnNarrate = document.getElementById(`btnNarrate_${mod.id}`);
    const btnStop = document.getElementById(`btnStopNarrate_${mod.id}`);
    if (btnNarrate && vid && vid.scriptScenes) {
      btnNarrate.addEventListener('click', () => {
        if (!speechSynth) {
          alert('Tu navegador no incluye síntesis de voz; puedes leer el guion escena por escena aquí mismo.');
          return;
        }
        stopSpeech();
        const text = vid.scriptScenes.map(s => `${s.title}. ${s.narration}`).join(' ');
        const utt = new SpeechSynthesisUtterance(text);
        utt.lang = 'es-CO';
        utt.rate = 0.98;
        speechSynth.speak(utt);
      });
      btnStop.addEventListener('click', stopSpeech);
      wrap.querySelectorAll('.scene-card').forEach(sc => {
        sc.addEventListener('click', () => {
          wrap.querySelectorAll('.scene-card').forEach(x => x.classList.remove('active'));
          sc.classList.add('active');
        });
      });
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
    showModule
  };
})();
