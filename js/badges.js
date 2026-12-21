/* ============================================================================
   Sistema de 7 Medallas Vectoriales SVG — Tecnológica del Oriente
   Reconocimiento exclusivo mediante insignias digitales temáticas.
   ============================================================================ */

(function () {
  const BADGE_DEFS = [
    {
      id: 'medalla-institucional',
      moduleId: 'm1-institucional',
      title: 'Arquitecto Institucional',
      subtitle: 'Módulo 1 · Identidad y Estatuto',
      description: 'Otorgada al comprender el PEI, la Misión, la Visión 2027, los símbolos institucionales y el Estatuto Docente.',
      primary: '#F39200',
      secondary: '#1A1A1B',
      accent: '#006837',
      glyph: '<path d="M12 4L3 9h18l-9-5zm-7 7v7h3v-7H5zm5.5 0v7h3v-7h-3zM16 11v7h3v-7h-3zM3 20h18v2H3v-2z" fill="#FFF"/>'
    },
    {
      id: 'medalla-calidad',
      moduleId: 'm2-calidad',
      title: 'Guardián de la Alta Calidad',
      subtitle: 'Módulo 2 · SIAC y PEP',
      description: 'Otorgada al aplicar el Decreto 1330 de 2019, el Acuerdo 01 de 2025 CESU y la estructura colegiada del PEP.',
      primary: '#006837',
      secondary: '#0A3B22',
      accent: '#F39200',
      glyph: '<path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.2 13.8L7 12l1.4-1.4 2.4 2.4 4.8-4.8L17 9.6l-6.2 6.2z" fill="#FFF"/>'
    },
    {
      id: 'medalla-curricular',
      moduleId: 'm3-curricular',
      title: 'Estratega Curricular',
      subtitle: 'Módulo 3 · Currículo y RA',
      description: 'Otorgada al articular créditos, bloques de 8 semanas, Resultados de Aprendizaje y Experiencias Significativas.',
      primary: '#E65100',
      secondary: '#1A1A1B',
      accent: '#008C44',
      glyph: '<path d="M3 6.5L12 2l9 4.5-9 4.5L3 6.5zm2 4.2v4.8c0 1.4 3.1 3.5 7 3.5s7-2.1 7-3.5v-4.8l-7 3.5-7-3.5zm15.5-1.4V17H22V8.6l-1.5.7z" fill="#FFF"/>'
    },
    {
      id: 'medalla-bienestar',
      moduleId: 'm4-bienestar',
      title: 'Motor de Bienestar',
      subtitle: 'Módulo 4 · Permanencia y SAT',
      description: 'Otorgada al activar rutas de acompañamiento, prevención de deserción y lectura crítica de alertas SAT-V 2026.',
      primary: '#008C44',
      secondary: '#113A24',
      accent: '#F39200',
      glyph: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#FFF"/>'
    },
    {
      id: 'medalla-investigacion',
      moduleId: 'm5-investigacion',
      title: 'Explorador Científico',
      subtitle: 'Módulo 5 · I+D+i y Ética',
      description: 'Otorgada al conectar la docencia con COLLEGIUM, las 3 líneas institucionales y el rigor ético con RAG agéntico.',
      primary: '#1A1A1B',
      secondary: '#006837',
      accent: '#F39200',
      glyph: '<path d="M7 2v2h1v5.6L3.6 17.4A3 3 0 006.2 22h11.6a3 3 0 002.6-4.6L16 9.6V4h1V2H7zm3 2h4v6.2l3.4 6H6.6L10 10.2V4z" fill="#FFF"/>'
    },
    {
      id: 'medalla-extension',
      moduleId: 'm6-extension',
      title: 'Conector Social',
      subtitle: 'Módulo 6 · Proyección y Sector Externo',
      description: 'Otorgada al vincular los 5 ejes de extensión, graduados, educación continua y transferencia tecnológica regional.',
      primary: '#F39200',
      secondary: '#006837',
      accent: '#1A1A1B',
      glyph: '<path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm6.93 9h-3.11a15.3 15.3 0 00-1.36-5.08A8.03 8.03 0 0118.93 11zM12 4.06A13.4 13.4 0 0113.8 11h-3.6A13.4 13.4 0 0112 4.06zM4.26 14A7.9 7.9 0 014 12a7.9 7.9 0 01.26-2h3.48a16.8 16.8 0 000 4H4.26zm.81 2h3.11a15.3 15.3 0 001.36 5.08A8.03 8.03 0 015.07 16zm3.11-8H5.07a8.03 8.03 0 014.47-5.08A15.3 15.3 0 008.18 8zM12 19.94A13.4 13.4 0 0110.2 13h3.6A13.4 13.4 0 0112 19.94zM14.46 21.08A15.3 15.3 0 0015.82 16h3.11a8.03 8.03 0 01-4.47 5.08zM16.26 14a16.8 16.8 0 000-4h3.48a7.9 7.9 0 010 4h-3.48z" fill="#FFF"/>'
    },
    {
      id: 'medalla-agentes-ia',
      moduleId: 'm7-agentes-ia',
      title: 'Pionero en Agentes de IA',
      subtitle: 'Eje Transversal · Agentes de IA',
      description: 'Otorgada al dominar los fundamentos, RAG, memoria, protocolos MCP/A2A y seguridad responsable en agentes docentes.',
      primary: '#006837',
      secondary: '#1A1A1B',
      accent: '#F39200',
      glyph: '<path d="M12 2a2 2 0 012 2c0 .74-.4 1.38-1 1.72V7h4a3 3 0 013 3v2h1a1 1 0 010 2h-1v3a3 3 0 01-3 3H7a3 3 0 01-3-3v-3H3a1 1 0 010-2h1v-2a3 3 0 013-3h4V5.72c-.6-.34-1-.98-1-1.72a2 2 0 012-2zm-3 9a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm6 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm-5 5.5a1 1 0 000 2h4a1 1 0 000-2h-4z" fill="#FFF"/>'
    }
  ];

  function getTeacherProgressKey() {
    let doc = 'anon';
    try {
      const raw = sessionStorage.getItem('to_ova_session_v2');
      if (raw) {
        const s = JSON.parse(raw);
        if (s && s.teacherDoc) doc = String(s.teacherDoc).replace(/[^a-zA-Z0-9_-]/g, '');
      }
    } catch (e) { /* ignore */ }
    return `to_ova_progress_v2_${doc}`;
  }

  function loadProgress() {
    try {
      const key = getTeacherProgressKey();
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          earnedBadges: Array.isArray(parsed.earnedBadges) ? parsed.earnedBadges : [],
          scores: parsed.scores && typeof parsed.scores === 'object' ? parsed.scores : {},
          visitedModules: Array.isArray(parsed.visitedModules) ? parsed.visitedModules : []
        };
      }
      // Migración única si existía progreso previo en to_ova_progress_v1
      const legacy = localStorage.getItem('to_ova_progress_v1');
      if (legacy && key !== 'to_ova_progress_v2_anon') {
        const parsed = JSON.parse(legacy);
        const migrated = {
          earnedBadges: Array.isArray(parsed.earnedBadges) ? parsed.earnedBadges : [],
          scores: parsed.scores && typeof parsed.scores === 'object' ? parsed.scores : {},
          visitedModules: Array.isArray(parsed.visitedModules) ? parsed.visitedModules : []
        };
        localStorage.setItem(key, JSON.stringify(migrated));
        localStorage.removeItem('to_ova_progress_v1');
        return migrated;
      }
    } catch (e) { /* storage disabled fallback */ }
    return { earnedBadges: [], scores: {}, visitedModules: [] };
  }

  function saveProgress(state) {
    try {
      localStorage.setItem(getTeacherProgressKey(), JSON.stringify(state));
    } catch (e) { /* ignore quota errors */ }
  }

  function getBadgeSvg(badgeId) {
    const b = BADGE_DEFS.find(x => x.id === badgeId) || BADGE_DEFS[0];
    return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Medalla ${b.title}">
        <defs>
          <linearGradient id="grad-${b.id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${b.primary}"/>
            <stop offset="100%" stop-color="${b.secondary}"/>
          </linearGradient>
        </defs>
        <!-- Ribbon tails -->
        <polygon points="36,84 48,116 60,104 72,116 84,84" fill="${b.accent}"/>
        <polygon points="44,86 52,109 60,100 68,109 76,86" fill="rgba(255,255,255,0.22)"/>
        <!-- Outer gear/seal ring -->
        <circle cx="60" cy="54" r="44" fill="${b.accent}"/>
        <circle cx="60" cy="54" r="39" fill="#FFFFFF"/>
        <circle cx="60" cy="54" r="35" fill="url(#grad-${b.id})"/>
        <circle cx="60" cy="54" r="29" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" stroke-dasharray="4 3"/>
        <g transform="translate(42,36) scale(1.5)">
          ${b.glyph}
        </g>
        <!-- Small TO star -->
        <circle cx="60" cy="14" r="4.5" fill="${b.primary}" stroke="#FFFFFF" stroke-width="1.5"/>
      </svg>`;
  }

  function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#F39200', '#006837', '#008C44', '#FFFFFF', '#E65100', '#FFD089'];
    const particles = Array.from({ length: 95 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 6,
      vy: 2.5 + Math.random() * 3.8,
      vx: -2 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vr: -0.14 + Math.random() * 0.28,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frames = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frames++;
      if (frames < 130) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    step();
  }

  let lastGeneratedPdf = null;

  async function showCelebration(badgeId, scorePct) {
    const b = BADGE_DEFS.find(x => x.id === badgeId);
    const modal = document.getElementById('celebrationModal');
    if (!b || !modal) return;
    const teacher = (window.TO_APP && typeof window.TO_APP.getCurrentTeacher === 'function')
      ? window.TO_APP.getCurrentTeacher()
      : { teacherName: 'Docente TO', teacherDoc: '', teacherEmail: '' };

    document.getElementById('celebrationSvg').innerHTML = getBadgeSvg(badgeId);
    document.getElementById('celebrationTitle').textContent = `Insignia desbloqueada: ${b.title}`;

    const metaEl = document.getElementById('celebrationTeacherMeta');
    if (metaEl) {
      metaEl.innerHTML = `
        <strong>${teacher.teacherName}</strong><br>
        <span>Doc. ${teacher.teacherDoc || 'No registrado'} · ${teacher.teacherEmail || 'Sin correo'}</span>
      `;
    }

    document.getElementById('celebrationDesc').textContent =
      `Obtuviste ${scorePct}% en la evaluación (${b.subtitle}). ${b.description}`;

    const mailEl = document.getElementById('celebrationMailStatus');
    const dlBtn = document.getElementById('celebrationDownloadPdf');

    modal.classList.add('show');
    launchConfetti();

    if (window.TO_BADGE_PDF) {
      if (mailEl) {
        mailEl.className = 'celebration-mail-status pending';
        mailEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando tu insignia personalizada en PDF...';
      }
      try {
        lastGeneratedPdf = await window.TO_BADGE_PDF.generateBadgePdf(b, teacher, scorePct);
        if (dlBtn) {
          dlBtn.onclick = () => window.TO_BADGE_PDF.triggerDownload(lastGeneratedPdf.pdfBlob, lastGeneratedPdf.fileName);
        }
        const mailRes = await window.TO_BADGE_PDF.sendBadgeEmail(b, teacher, scorePct, lastGeneratedPdf);
        if (mailEl) {
          mailEl.className = `celebration-mail-status ${mailRes.sent ? 'sent' : 'ready'}`;
          mailEl.innerHTML = `<i class="fas ${mailRes.sent ? 'fa-paper-plane' : 'fa-file-pdf'}"></i> ${mailRes.message}`;
        }
      } catch (err) {
        if (mailEl) {
          mailEl.className = 'celebration-mail-status ready';
          mailEl.textContent = 'Tu insignia quedó registrada en la vitrina.';
        }
      }
    }
  }

  function awardBadge(badgeId, moduleId, scorePct, showModal = true) {
    const state = loadProgress();
    state.scores[moduleId] = Math.max(state.scores[moduleId] || 0, scorePct);
    const alreadyHad = state.earnedBadges.includes(badgeId);
    if (!alreadyHad) {
      state.earnedBadges.push(badgeId);
    }
    saveProgress(state);
    if (showModal) {
      showCelebration(badgeId, scorePct);
    }
    if (window.TO_APP && typeof window.TO_APP.refreshProgressUI === 'function') {
      window.TO_APP.refreshProgressUI();
    }
  }

  function recordScore(moduleId, scorePct) {
    const state = loadProgress();
    state.scores[moduleId] = Math.max(state.scores[moduleId] || 0, scorePct);
    saveProgress(state);
    if (window.TO_APP && typeof window.TO_APP.refreshProgressUI === 'function') {
      window.TO_APP.refreshProgressUI();
    }
  }

  function markVisited(moduleId) {
    const state = loadProgress();
    if (!state.visitedModules.includes(moduleId)) {
      state.visitedModules.push(moduleId);
      saveProgress(state);
    }
  }

  window.TO_BADGES = {
    defs: BADGE_DEFS,
    loadProgress,
    saveProgress,
    getBadgeSvg,
    awardBadge,
    recordScore,
    markVisited,
    showCelebration
  };
})();
