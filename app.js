/* ==========================================================================
   PhysioPath — Main Application Controller
   Dual-Mode (Clinician / Patient), Trajectory Simulator, Pain Maps & Guess Who
   ========================================================================== */

(function () {
  const App = window.PhysioApp;

  const state = {
    view: 'home', // 'home' | 'explorer'
    mode: 'clinician', // 'clinician' | 'patient'
    filter: 'all', // clinician filter: 'all' | 'tendinopathy' | 'acute' | 'neural' | 'chronic' | 'vascular'
    patientBodyGroup: 'all', // patient filter: 'all' | 'foot_leg' | 'knee_hip' | 'arm_shoulder' | 'back_neck'
    searchQuery: '',
    pathologyId: 'achilles',
    stage: 'dysrepair',
    chronicity: 'subacute',
    demand: 'recreational',
    factors: [],
    showRelapse: false,
    selectedWeek: 6,
    activeHotspotId: 'primary',

    // Compare Modal
    compareA: 'achilles',
    compareB: 'hamstring',

    // Diagnostic "Guess Who?" Clinical Reasoning Trainer State
    gw: {
      regionId: 'shoulder',
      secretId: null,
      recallMode: false, // false = Guided (Browse + Type), true = Recall Mode (Type Tests & Dx)
      shelfTab: 'test',  // 'test' | 'question'
      performedIds: [],
      testsUsed: 0,
      questionsUsed: 0,
      ruledOutMap: {},   // diffId -> { byName, resultSymbol }
      log: [],
      showCue: false,
      commandError: null,
      status: 'playing', // 'playing' | 'won'
      wrongGuessMsg: null,
      wrongGuesses: 0
    }
  };

  // Everyday plain-English titles for Patient View (zero medical jargon!)
  const PATIENT_NAMES = {
    achilles: 'Achilles Tendon Pain (Back of Ankle)',
    insertional_achilles: 'Heel-Bone Achilles Pain (Back of Heel)',
    patellar: 'Jumper’s Knee (Front-of-Knee Tendon)',
    pfp: 'Runner’s Knee (Front Kneecap Ache)',
    tennis_elbow: 'Tennis Elbow (Outer Elbow Pain)',
    golfers_elbow: 'Golfer’s Elbow (Inner Elbow Pain)',
    rotator_cuff: 'Rotator Cuff Shoulder Pain',
    frozen_shoulder: 'Frozen Shoulder (Stiff & Sore Shoulder)',
    gluteal: 'Outer Hip Tendon Pain',
    proximal_hamstring: 'Deep Sit-Bone / High Hamstring Pain',
    plantar: 'Heel & Arch Pain (Plantar Fascia)',
    de_quervain: 'Thumb-Side Wrist Pain',
    ankle_sprain: 'Rolled Ankle Sprain',
    hamstring: 'Pulled Hamstring Muscle',
    calf_strain: 'Pulled Calf Muscle',
    shin_splints: 'Shin Splints (Inner Shin Soreness)',
    acl: 'ACL Knee Reconstruction',
    knee_oa: 'Knee Arthritis & Joint Stiffness',
    lumbar_disc: 'Lower Back Disc & Nerve Pain',
    cervical_radic: 'Pinched Neck Nerve & Arm Pain',
    carpal_tunnel: 'Carpal Tunnel (Tingling Hand & Fingers)',
    chronic_lbp: 'Long-Standing Lower Back Pain',
    pad_claudication: 'Walking Calf Cramp (Leg Circulation / PAD)',
    venous_insufficiency: 'Heavy / Swollen Lower Legs (Circulation)'
  };

  function getCategoryBadge(cat) {
    const map = {
      tendinopathy: { cls: 'tendon', label: 'Tendon' },
      acute: { cls: 'acute', label: 'Acute' },
      neural: { cls: 'neural', label: 'Neural' },
      chronic: { cls: 'chronic', label: 'Chronic' },
      vascular: { cls: 'vascular', label: 'Vascular' }
    };
    return map[cat] || { cls: 'acute', label: 'MSK' };
  }

  function getSortedPathologies() {
    return [...App.PATHOLOGIES].sort((a, b) => a.shortName.localeCompare(b.shortName));
  }

  function painWords(vasNum) {
    const v = parseFloat(vasNum);
    if (v <= 1.2) return 'Almost none';
    if (v <= 3.0) return 'Mild';
    if (v <= 5.5) return 'Moderate';
    return 'Sore / Flare';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadDxStats() {
    try {
      const raw = localStorage.getItem('physiopath_dx_stats_v1');
      return raw ? JSON.parse(raw) : { solved: 0, bestByRegion: {} };
    } catch (e) {
      return { solved: 0, bestByRegion: {} };
    }
  }

  function saveDxStats(stats) {
    try {
      localStorage.setItem('physiopath_dx_stats_v1', JSON.stringify(stats));
    } catch (e) {
      // Ignore storage errors (private browsing / file:// restrictions)
    }
  }

  function matchesDiffDiagnosis(input, diff) {
    const clean = (input || '').toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim();
    if (!clean || clean.length < 2) return false;
    const targets = [
      diff.name.toLowerCase().replace(/[^a-z0-9\s-]/g, ''),
      diff.shortName.toLowerCase().replace(/[^a-z0-9\s-]/g, ''),
      ...(diff.aliases || []).map((a) => a.toLowerCase().replace(/[^a-z0-9\s-]/g, ''))
    ];
    return targets.some(
      (a) => clean === a || clean.includes(a) || (clean.length >= 4 && a.includes(clean))
    );
  }

  function hydrateStaticPixelIcons() {
    const brandSlot = document.getElementById('brand-mark-icon');
    if (brandSlot) brandSlot.innerHTML = App.pxIcon('brand');
    document.querySelectorAll('.px-slot[data-px]').forEach((el) => {
      el.innerHTML = App.pxIcon(el.getAttribute('data-px'));
    });
  }

  // ---------- Helpers ----------
  function getPathology(id) {
    return App.PATHOLOGIES.find((p) => p.id === (id || state.pathologyId)) || App.PATHOLOGIES[0];
  }

  function fmtWks(w) {
    return Number.isInteger(w) ? `${w}` : w.toFixed(1);
  }

  function getPatientCopy(p) {
    const pf = (App.PATIENT_FRIENDLY && App.PATIENT_FRIENDLY[p.id]) || null;
    if (pf) return pf;
    return {
      title: PATIENT_NAMES[p.id] || p.name,
      shortName: PATIENT_NAMES[p.id] || p.shortName,
      bodyGroup: 'foot_leg',
      bodyLabel: p.region,
      tagline: p.taglinePatient,
      spotLabel: p.region,
      spotDetail: p.taglinePatient,
      stages: p.phases.map((ph) => ({ do: ph.allowed, avoid: ph.avoid }))
    };
  }

  // ---------- Sidebar Rendering (Plain-English Body Groups in Patient View, A-Z Medical in Clinician View) ----------
  function renderSidebar() {
    const isPatient = state.mode === 'patient';
    const listEl = document.getElementById('pathology-list');
    const titleEl = document.querySelector('.sidebar-title');
    const searchEl = document.getElementById('sidebar-search');
    const tabsEl = document.querySelector('.sidebar .filter-tabs');

    if (titleEl) {
      titleEl.textContent = isPatient ? 'Find Your Injury or Ache' : 'Conditions Library (A–Z)';
    }
    if (searchEl) {
      searchEl.placeholder = isPatient
        ? 'Search (heel, knee, shoulder)...'
        : 'Search (shin, PAD, carpal, hip)...';
    }

    // Swap filter tabs cleanly between Body Areas (Patient View) and Clinical Categories (Clinician View)
    if (tabsEl) {
      if (isPatient) {
        tabsEl.className = 'filter-tabs is-patient-filters';
        const groups = App.PATIENT_BODY_GROUPS || [{ id: 'all', label: 'All' }];
        tabsEl.innerHTML = groups
          .map(
            (g) => `
            <button class="filter-tab ${state.patientBodyGroup === g.id ? 'is-active' : ''}" data-body-group="${g.id}">
              ${g.label}
            </button>
          `
          )
          .join('');
        tabsEl.querySelectorAll('[data-body-group]').forEach((tab) => {
          tab.addEventListener('click', () => {
            state.patientBodyGroup = tab.getAttribute('data-body-group');
            renderSidebar();
          });
        });
      } else {
        tabsEl.className = 'filter-tabs filter-tabs-6';
        const clinTabs = [
          { id: 'all', label: 'All' },
          { id: 'tendinopathy', label: 'Tendon' },
          { id: 'acute', label: 'Acute' },
          { id: 'neural', label: 'Neural' },
          { id: 'chronic', label: 'Chronic' },
          { id: 'vascular', label: 'Vascular' }
        ];
        tabsEl.innerHTML = clinTabs
          .map(
            (t) => `
            <button class="filter-tab ${state.filter === t.id ? 'is-active' : ''}" data-filter="${t.id}">
              ${t.label}
            </button>
          `
          )
          .join('');
        tabsEl.querySelectorAll('[data-filter]').forEach((tab) => {
          tab.addEventListener('click', () => {
            state.filter = tab.getAttribute('data-filter');
            renderSidebar();
          });
        });
      }
    }

    const q = (state.searchQuery || '').toLowerCase().trim();
    const sorted = isPatient
      ? [...App.PATHOLOGIES].sort((a, b) => getPatientCopy(a).shortName.localeCompare(getPatientCopy(b).shortName))
      : getSortedPathologies();

    const items = sorted.filter((p) => {
      const pf = getPatientCopy(p);
      if (isPatient) {
        if (state.patientBodyGroup !== 'all' && pf.bodyGroup !== state.patientBodyGroup) return false;
      } else {
        if (state.filter !== 'all' && p.category !== state.filter) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.shortName} ${p.region} ${p.category} ${pf.title} ${pf.shortName} ${pf.bodyLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (items.length === 0) {
      listEl.innerHTML = `<div style="padding:14px 10px; font-size:12.5px; color:var(--text-muted); text-align:center;">${
        isPatient
          ? 'No matching aches found. Try another body part or tap All.'
          : 'No matching conditions. Try another keyword or switch filter to All.'
      }</div>`;
    } else {
      listEl.innerHTML = items
        .map((p) => {
          const isActive = p.id === state.pathologyId;
          const total = p.baseWeeks.symptomatic + p.baseWeeks.conservative + p.baseWeeks.remodeling;
          const iconKey = App.getRegionIconKey(p.region);
          if (isPatient) {
            const pf = getPatientCopy(p);
            return `
              <button class="path-item ${isActive ? 'is-active' : ''}" data-path-id="${p.id}">
                <div class="path-item-lead">
                  <div class="path-icon-box">${App.pxIcon(iconKey)}</div>
                  <div style="flex:1; min-width:0;">
                    <div class="path-item-top">
                      <span class="path-item-name">${pf.shortName}</span>
                    </div>
                    <div class="path-item-meta">
                      <span>${pf.bodyLabel}</span>
                      <span>•</span>
                      <span>~${total} wks</span>
                    </div>
                  </div>
                </div>
              </button>
            `;
          }
          const catBadge = getCategoryBadge(p.category);
          return `
            <button class="path-item ${isActive ? 'is-active' : ''}" data-path-id="${p.id}">
              <div class="path-item-lead">
                <div class="path-icon-box">${App.pxIcon(iconKey)}</div>
                <div style="flex:1; min-width:0;">
                  <div class="path-item-top">
                    <span class="path-item-name">${p.shortName}</span>
                    <span class="pill-tag ${catBadge.cls}">${catBadge.label}</span>
                  </div>
                  <div class="path-item-meta">
                    <span>${p.region}</span>
                    <span>•</span>
                    <span>~${total} wks full</span>
                  </div>
                </div>
              </div>
            </button>
          `;
        })
        .join('');
    }

    // Hide Zebra Corner button in Patient View so patients aren't alarmed by rare masqueraders
    const zebraBtn = document.getElementById('open-zebras-btn');
    if (zebraBtn) {
      zebraBtn.style.display = isPatient ? 'none' : 'flex';
    }

    listEl.querySelectorAll('.path-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.getAttribute('data-path-id');
        const nextPath = getPathology(nextId);
        state.pathologyId = nextId;
        if (nextPath.supportsContinuum && !state.stage) {
          state.stage = nextPath.defaultStage || 'dysrepair';
        }
        state.activeHotspotId = 'primary';
        const traj = App.calculateTrajectory(nextPath, state);
        state.selectedWeek = isPatient ? Math.round(traj.sympWks) : traj.sympWks;
        renderAll();
      });
    });
  }

  // ---------- Main Clinical Stage Rendering ----------
  function renderMainStage() {
    const p = getPathology();
    const traj = App.calculateTrajectory(p, state);
    if (state.selectedWeek > traj.totalWks) {
      state.selectedWeek = traj.sympWks;
    }

    const isPatient = state.mode === 'patient';
    const curMetrics = App.sampleWeekMetrics(state.selectedWeek, traj);
    const painMap = App.PAIN_MAPS[p.id];
    const activeHotspot =
      (painMap && painMap.hotspots.find((h) => h.id === state.activeHotspotId)) ||
      (painMap && painMap.hotspots[0]);

    const stageEl = document.getElementById('main-stage');

    // Continuum Controls (plain-English in Patient View, Cook & Purdam in Clinician View)
    const continuumControlHTML = p.supportsContinuum
      ? `
        <div class="control-group">
          <label class="ctrl-label">${isPatient ? 'How stubborn or long-standing is it?' : 'Tendon Continuum Stage (Cook &amp; Purdam)'}</label>
          <div class="seg-control">
            ${Object.values(App.CONTINUUM_STAGES)
              .map(
                (st) => `
                <button class="seg-btn ${state.stage === st.id ? 'is-active' : ''}" data-stage="${st.id}">
                  ${
                    isPatient
                      ? st.id === 'reactive'
                        ? 'Fresh Flare'
                        : st.id === 'dysrepair'
                        ? 'Lingering'
                        : 'Long-Standing'
                      : st.shortLabel
                  }
                </button>
              `
              )
              .join('')}
          </div>
        </div>
      `
      : '';

    const continuumBannerHTML =
      p.supportsContinuum && traj.stage
        ? `
        <div class="continuum-banner">
          <div class="continuum-banner-title">
            ${
              isPatient
                ? traj.stage.id === 'reactive'
                  ? 'Fresh Flare-Up — Settles Faster With Smart Rest'
                  : traj.stage.id === 'dysrepair'
                  ? 'Lingering Tendon — Needs Consistent Strengthening'
                  : 'Long-Standing Tendon — “Treat the Donut, Not the Hole”'
                : `${traj.stage.label} Stage · ${traj.stage.badge}`
            }
          </div>
          <p>${isPatient ? traj.stage.patientSummary : traj.stage.clinicianSummary}</p>
          <p style="margin-top:4px; color: var(--teal-800); font-weight:600; font-size:13px;">
            ${isPatient ? 'Your game plan: ' : 'Clinical focus: '}
            ${isPatient ? traj.stage.keyActionPatient : traj.stage.keyActionClinician}
          </p>
        </div>
      `
        : '';

    // Phase week ranges
    const phaseRanges = [
      `Wks 0 – ${fmtWks(traj.sympWks)}`,
      `Wks ${fmtWks(traj.sympWks)} – ${fmtWks(traj.consEndWks)}`,
      `Wks ${fmtWks(traj.consEndWks)} – ${fmtWks(traj.totalWks)}`
    ];

    const displayTitle = isPatient ? getPatientCopy(p).title : p.name;
    const catBadge = getCategoryBadge(p.category);
    const catFullLabel = {
      tendinopathy: 'Tendinopathy',
      acute: 'Acute / Structural',
      neural: 'Neural / Nerve',
      chronic: 'Chronic / Persistent',
      vascular: 'Vascular (Physio Scope)'
    }[p.category] || catBadge.label;

    if (isPatient) {
      const pf = getPatientCopy(p);
      const dispWeek = Math.round(curMetrics.week);
      const pSymp = Math.round(traj.sympWks);
      const pCons = Math.round(traj.consWks);
      const pConsEnd = Math.round(traj.consEndWks);
      const pTotal = Math.round(traj.totalWks);
      const patientPhaseRanges = [
        `Wks 0–${pSymp}`,
        `Wks ${pSymp}–${pConsEnd}`,
        `Wks ${pConsEnd}–${pTotal}`
      ];
      stageEl.innerHTML = `
        <!-- 1. SIMPLE PATIENT OVERVIEW & 3-STEP RECOVERY SUMMARY -->
        <section class="card">
          <div class="hero-header">
            <div>
              <div class="hero-badges">
                <span class="badge-soft teal">${pf.bodyLabel}</span>
                <span class="badge-soft">Everyday Recovery Guide</span>
              </div>
              <h1 class="hero-title">${pf.title}</h1>
              <p class="hero-tagline">${pf.tagline}</p>
            </div>
            <button id="hero-print-sheet-btn" class="btn btn-primary" style="flex-shrink:0;" title="Open printable take-home sheet for ${pf.shortName}">
              ${App.pxIcon('handout')}
              <span>Print / Save My Plan</span>
            </button>
          </div>

          <!-- 3 Big, Simple Journey Cards -->
          <div class="patient-steps-grid">
            <div class="patient-step-card s1">
              <div class="patient-step-kicker">1. Pain Calms Down</div>
              <div class="patient-step-big">First ${pSymp} wks</div>
              <div class="patient-step-desc">Soreness and stiffness gradually settle as you calm things down.</div>
            </div>
            <div class="patient-step-card s2">
              <div class="patient-step-kicker">2. Keep Going Safely</div>
              <div class="patient-step-big">+${pCons} wks</div>
              <div class="patient-step-desc">Pain fades around Week ${pSymp}, but you’re only <strong>~${traj.capAtPainFree}% rebuilt</strong> — keep going to Week ${pConsEnd}!</div>
            </div>
            <div class="patient-step-card s3">
              <div class="patient-step-kicker">3. Back to Full Strength</div>
              <div class="patient-step-big">~${pTotal} wks</div>
              <div class="patient-step-desc">Healed, strong, and ready for full everyday life or sport.</div>
            </div>
          </div>

          <!-- Only 2 Simple Personalization Questions -->
          <div class="patient-controls-grid">
            <div class="control-group">
              <label class="ctrl-label">How long has this bothered you?</label>
              <div class="seg-control">
                <button class="seg-btn ${state.chronicity === 'acute' ? 'is-active' : ''}" data-patient-chron="acute">Just started</button>
                <button class="seg-btn ${state.chronicity === 'subacute' ? 'is-active' : ''}" data-patient-chron="subacute">A few months</button>
                <button class="seg-btn ${state.chronicity === 'chronic' ? 'is-active' : ''}" data-patient-chron="chronic">6+ months</button>
              </div>
            </div>
            <div class="control-group">
              <label class="ctrl-label">What do you want to get back to?</label>
              <div class="seg-control">
                <button class="seg-btn ${state.demand === 'daily' ? 'is-active' : ''}" data-demand="daily">Everyday Life</button>
                <button class="seg-btn ${state.demand === 'recreational' ? 'is-active' : ''}" data-demand="recreational">Gym / Sport</button>
                <button class="seg-btn ${state.demand === 'high' ? 'is-active' : ''}" data-demand="high">High-Impact</button>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. SIMPLE VISUAL RECOVERY GRAPH -->
        <section class="card">
          <div class="chart-header">
            <div>
              <h2 class="section-heading">Why Feeling Better ≠ Fully Healed</h2>
              <div class="chart-legend" style="margin-top:8px;">
                <span class="legend-item"><i class="legend-line cap"></i> How Strong &amp; Healed It Is</span>
                <span class="legend-item"><i class="legend-line pain"></i> How Sore It Feels</span>
                ${
                  state.showRelapse
                    ? `<span class="legend-item"><i class="legend-line relapse"></i> Flare-Up If You Rush Back</span>`
                    : ''
                }
              </div>
            </div>

            <button id="relapse-toggle-btn" class="relapse-toggle-btn ${state.showRelapse ? 'is-active' : ''}">
              <span>${state.showRelapse ? '✓ Showing Flare-Up Example' : 'See What Happens If You Stop Too Early'}</span>
            </button>
          </div>

          <div id="chart-container" class="chart-wrap"></div>

          ${
            state.showRelapse
              ? `
          <div class="boombust-explainer">
            <div class="boombust-title">Why Stopping Too Early Causes Setbacks</div>
            <div class="boombust-steps">
              <div class="bb-step">
                <strong>1. Feeling Better Early (~Wk ${fmtWks(traj.sympWks)})</strong>
                <span>Pain drops almost to zero, so it feels safe to jump straight back to full sport — even though your body is only ~${traj.capAtPainFree}% rebuilt.</span>
              </div>
              <div class="bb-step">
                <strong>2. Sudden Flare-Up (1–3 days later)</strong>
                <span>Doing more than your healing tissue can handle makes soreness jump right back up.</span>
              </div>
              <div class="bb-step">
                <strong>3. Extra Recovery Time</strong>
                <span>Stopping and restarting slows down healing and can easily add <strong>4–8 extra weeks</strong> compared to staying steady!</span>
              </div>
            </div>
          </div>
          `
              : ''
          }

          <!-- Simple Whole-Week Scrubber -->
          <div class="scrubber-bar">
            <div class="scrubber-input-wrap">
              <label for="week-scrubber">
                <span>Check Your Week</span>
                <span id="scrubber-wk-label" style="font-family:var(--font-mono); color:var(--teal-800);">Week ${dispWeek} of ${Math.round(traj.totalWks)}</span>
              </label>
              <input id="week-scrubber" type="range" min="0" max="${Math.round(traj.totalWks)}" step="1" value="${dispWeek}" />
            </div>
            <div class="scrubber-readout">
              <div class="readout-pill">
                <span class="r-lbl">Soreness</span>
                <span id="scrubber-vas-val" class="r-val" style="color:var(--symp-fg);">${painWords(curMetrics.vas)}</span>
              </div>
              <div class="readout-pill">
                <span class="r-lbl">Strength Rebuilt</span>
                <span id="scrubber-cap-val" class="r-val" style="color:var(--teal-700);">${curMetrics.capacity}%</span>
              </div>
              <div id="scrubber-phase-note" class="readout-phase">
                ${
                  curMetrics.phaseIndex === 0
                    ? '<strong style="color:var(--text-primary);">Stage 1:</strong> Focus on calming soreness while keeping gentle movement going.'
                    : curMetrics.phaseIndex === 1
                    ? '<strong style="color:var(--text-primary);">Stage 2:</strong> Pain is low, but your body is still rebuilding — keep your exercises going!'
                    : '<strong style="color:var(--text-primary);">Stage 3:</strong> Gradually return to full speed, strength, and activities you love.'
                }
              </div>
            </div>
          </div>
        </section>

        <!-- 3. SIMPLE 3-STEP DO / AVOID PLAN -->
        <section class="card">
          <div class="section-header-bar">
            <h2 class="section-heading">What To Do At Each Stage</h2>
            <span class="badge-soft teal">Simple 3-Step Plan</span>
          </div>
          <div class="phases-grid">
            ${p.phases
              .map((ph, idx) => {
                const isCurrent = curMetrics.phaseIndex === idx;
                const st = (pf.stages && pf.stages[idx]) || { do: ph.allowed, avoid: ph.avoid };
                return `
                  <div class="phase-card p${idx} ${isCurrent ? 'is-current' : ''}">
                    <div class="phase-card-head">
                      <span class="phase-wk-badge">${patientPhaseRanges[idx]}</span>
                      ${isCurrent ? '<span class="badge-soft teal" style="font-size:10.5px;">Selected Week</span>' : ''}
                    </div>
                    <h3 class="phase-title">Stage ${idx + 1}: ${ph.patientTitle}</h3>
                    <p class="phase-goal">${ph.patientGoal}</p>
                    <div class="phase-meta-block">
                      <div class="phase-meta-row"><span class="phase-meta-tag">Good To Do</span> ${st.do}</div>
                      <div class="phase-meta-row is-avoid"><span class="phase-meta-tag">Hold Off On</span> ${st.avoid}</div>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>

        <!-- 4. WHERE IT HURTS, SIMPLE ANALOGY & 24-HOUR PAIN CHECK -->
        <section class="card">
          <div class="section-header-bar">
            <h2 class="section-heading">Where It Usually Hurts &amp; How To Pace Yourself</h2>
          </div>
          <div class="patient-guide-grid">
            ${
              painMap
                ? `
              <div class="pain-map-visual">
                ${App.renderPainMapSVG(painMap, 'primary', { mode: 'patient', patientSpotLabel: pf.spotLabel })}
                <div class="hotspot-callout">
                  <strong>Usual Sore Spot: ${pf.spotLabel}</strong>
                  <span>${pf.spotDetail}</span>
                </div>
              </div>
            `
                : ''
            }
            <div class="patient-guide-right">
              <div class="insight-box analogy has-head">
                <div class="insight-box-head">
                  ${App.pxIcon('bulb')}
                  <h4>${p.analogyTitle}</h4>
                </div>
                <div class="insight-box-body">
                  <p style="margin:0; font-size:14px; color:var(--text-primary); line-height:1.6;">${p.analogyPatient}</p>
                </div>
              </div>

              <div class="insight-box has-head">
                <div class="insight-box-head">
                  ${App.pxIcon('shield')}
                  <h4>Your 24-Hour Pain Traffic Light</h4>
                </div>
                <div class="insight-box-body">
                  <div class="traffic-lights" style="margin-top:0;">
                    <div class="tl-card green">
                      <strong>Green (0–3/10)</strong>
                      Safe zone! Mild soreness that settles within 24 hours is completely fine.
                    </div>
                    <div class="tl-card amber">
                      <strong>Amber (4–5/10)</strong>
                      Stay steady — don’t add extra weight or distance just yet.
                    </div>
                    <div class="tl-card red">
                      <strong>Red (6+/10 or worse next morning)</strong>
                      Too much too soon — dial activity back 20–30% for a few days.
                    </div>
                  </div>
                </div>
              </div>

              <div class="patient-rules-box">
                <h4>3 Simple Rules to Heal Smoothly</h4>
                <ul class="patient-rules-list">
                  <li><strong>Don’t stop when pain stops:</strong> keep your exercises going for the extra <strong>+${pCons} steady weeks</strong>.</li>
                  <li><strong>Gentle strengthening beats total rest:</strong> guided movement is what actually rebuilds strong tissue.</li>
                  <li><strong>Judge by the next morning:</strong> if you feel normal again 24 hours later, your body handled that activity well!</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      `;
    } else {
      stageEl.innerHTML = `
      <!-- 1. HERO HEADER, KPI STRIP & TRAJECTORY MODIFIERS -->
      <section class="card">
        <div class="hero-header">
          <div>
            <div class="hero-badges">
              <span class="badge-soft teal">${p.region}</span>
              <span class="badge-soft">${catFullLabel}</span>
              <span class="badge-soft amber">Early-Return Relapse Risk: ${p.relapseRiskLevel}</span>
            </div>
            <h1 class="hero-title">${displayTitle}</h1>
            <p class="hero-tagline">${p.taglineClinician}</p>
          </div>
          <button id="hero-print-sheet-btn" class="btn btn-primary" style="flex-shrink:0;" title="Open printable take-home sheet for ${p.shortName}">
            ${App.pxIcon('handout')}
            <span>Print ${p.shortName} Sheet</span>
          </button>
        </div>

        <!-- 4 Timeline KPI Cards -->
        <div class="kpi-grid">
          <div class="kpi-card symp">
            <div class="kpi-head-row">${App.pxIcon('flare')}<div class="kpi-label">${isPatient ? 'Step 1 · Sore & Stiff' : 'Symptomatic Window'}</div></div>
            <div class="kpi-value">0 – ${fmtWks(traj.sympWks)} wks</div>
            <div class="kpi-sub">${isPatient ? 'Pain and stiffness gradually settle down' : 'Primary irritability & load-calming phase'}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-head-row">${App.pxIcon('pin')}<div class="kpi-label">${isPatient ? 'The “False Finish Line”' : 'Feels "Pain-Free" Around'}</div></div>
            <div class="kpi-value">~Wk ${fmtWks(traj.sympWks)}</div>
            <div class="kpi-sub">${isPatient ? `You feel much better — but your body is only ~<strong>${traj.capAtPainFree}%</strong> rebuilt!` : `True tissue capacity is only ~<strong>${traj.capAtPainFree}%</strong> here!`}</div>
          </div>
          <div class="kpi-card cons">
            <div class="kpi-head-row">${App.pxIcon('shield')}<div class="kpi-label">${isPatient ? 'Step 2 · Play It Safe' : 'Stay Conservative After Pain-Free'}</div></div>
            <div class="kpi-value">+${fmtWks(traj.consWks)} wks</div>
            <div class="kpi-sub">${isPatient ? `Keep doing rehab & ease back slowly until Wk ${fmtWks(traj.consEndWks)}` : `Until Wk ${fmtWks(traj.consEndWks)} — asymptomatic collagen remodeling buffer`}</div>
          </div>
          <div class="kpi-card rem">
            <div class="kpi-head-row">${App.pxIcon('sparkle')}<div class="kpi-label">${isPatient ? 'Step 3 · Back to 100%' : 'Actual Full Recovery'}</div></div>
            <div class="kpi-value">${fmtWks(traj.totalWks)} wks</div>
            <div class="kpi-sub">${isPatient ? 'Rebuilt, strong, and ready for full activity' : 'Remodeled tissue & full sport/load readiness'}</div>
          </div>
        </div>

        <!-- Interactive Modifiers -->
        <div class="controls-grid">
          ${continuumControlHTML}

          <div class="control-group">
            <label class="ctrl-label">${isPatient ? 'How long have you had this?' : 'Symptom Duration (Chronicity)'}</label>
            <div class="seg-control">
              ${App.MODIFIERS.chronicity
                .map(
                  (c) => `
                  <button class="seg-btn ${state.chronicity === c.id ? 'is-active' : ''}" data-chron="${c.id}">
                    ${c.label}
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="control-group">
            <label class="ctrl-label">${isPatient ? 'What do you want to get back to?' : 'Target Activity Demand'}</label>
            <div class="seg-control">
              ${App.MODIFIERS.demand
                .map(
                  (d) => `
                  <button class="seg-btn ${state.demand === d.id ? 'is-active' : ''}" data-demand="${d.id}">
                    ${
                      isPatient
                        ? d.id === 'daily'
                          ? 'Everyday Life'
                          : d.id === 'recreational'
                          ? 'Gym / Sport'
                          : 'High-Impact'
                        : d.id === 'daily'
                        ? 'Daily Life'
                        : d.id === 'recreational'
                        ? 'Rec Sport'
                        : 'High-Impact'
                    }
                  </button>
                `
                )
                .join('')}
            </div>
          </div>
        </div>

        ${
          !isPatient
            ? `
        <div class="factors-compartment">
          <label class="ctrl-label">
            Prognosis Modifiers (Tap to see how patient factors shift the conservative timeline)
          </label>
          <div class="chip-row">
            ${App.MODIFIERS.factors
              .map((f) => {
                const active = state.factors.includes(f.id);
                return `
                  <button class="mod-chip ${active ? 'is-active' : ''}" data-factor="${f.id}">
                    ${active ? '✓ ' : '+ '}${f.label}
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
        `
            : ''
        }

        ${continuumBannerHTML}
      </section>

      <!-- 2. HERO TRAJECTORY CHART & BOOM-BUST SIMULATOR -->
      <section class="card">
        <div class="chart-header">
          <div>
            <h2 class="section-heading">
              ${isPatient ? 'Why Feeling Better ≠ Fully Healed' : 'Pain Resolution vs. True Tissue Load Capacity'}
            </h2>
            <div class="chart-legend" style="margin-top:6px;">
              <span class="legend-item"><i class="legend-line cap"></i> True Tissue Capacity</span>
              <span class="legend-item"><i class="legend-line pain"></i> Pain / Symptoms</span>
              ${
                state.showRelapse
                  ? `<span class="legend-item"><i class="legend-line relapse"></i> Relapse Pain Rebound</span>
                     <span class="legend-item"><i class="legend-line cap-stalled"></i> Stalled Tissue Capacity</span>`
                  : ''
              }
            </div>
          </div>

          <button id="relapse-toggle-btn" class="relapse-toggle-btn ${state.showRelapse ? 'is-active' : ''}">
            <span>${state.showRelapse ? '✓ Showing Boom-Bust Relapse' : 'Simulate Stopping Rehab When Pain-Free'}</span>
          </button>
        </div>

        <div id="chart-container" class="chart-wrap"></div>

        ${
          state.showRelapse
            ? `
        <div class="boombust-explainer">
          <div class="boombust-title">What You’re Seeing: The Boom–Bust Relapse Cycle</div>
          <div class="boombust-steps">
            <div class="bb-step">
              <strong>1. The “Boom” (~Wk ${fmtWks(traj.sympWks)})</strong>
              <span>${
                isPatient
                  ? `Pain drops to almost zero, so you jump back to ~90% normal sport/activity — <strong>above</strong> the teal line (your body is only ~${traj.capAtPainFree}% rebuilt!).`
                  : `Pain settles (~1/10) while tissue capacity is only ~${traj.capAtPainFree}%. Returning to ~90% full load shoots demand <strong>above</strong> the teal tissue-capacity ceiling (red overload arrow).`
              }</span>
            </div>
            <div class="bb-step">
              <strong>2. The “Bust” (24–72 hrs later)</strong>
              <span>${
                isPatient
                  ? `Because your activity went over what the tissue could handle, the red dotted pain line spikes right back up — forcing sudden rest.`
                  : `Acute mechanical overload triggers a reactive flare (red dashed pain rebound to ~7/10), forcing sudden offloading.`
              }</span>
            </div>
            <div class="bb-step">
              <strong>3. Stalled Healing (Dashed Teal Line)</strong>
              <span>${
                isPatient
                  ? `Stopping and starting stalls your rebuilding (lower dashed teal line) and easily adds <strong>+4 to +8 extra weeks</strong> compared to staying steady!`
                  : `Forced rest deconditions the tendon (lower dashed teal capacity curve), adding <strong>+4 to +8+ weeks</strong> and repeating the boom–bust loop.`
              }</span>
            </div>
          </div>
        </div>
        `
            : ''
        }

        <!-- Interactive Week Scrubber (60fps zero-rebuild!) -->
        <div class="scrubber-bar">
          <div class="scrubber-input-wrap">
            <label for="week-scrubber">
              <span>Inspect Week</span>
              <span id="scrubber-wk-label" style="font-family:var(--font-mono); color:var(--teal-800);">Week ${fmtWks(curMetrics.week)} / ${fmtWks(traj.totalWks)}</span>
            </label>
            <input id="week-scrubber" type="range" min="0" max="${traj.totalWks}" step="0.1" value="${curMetrics.week}" />
          </div>
          <div class="scrubber-readout">
            <div class="readout-pill">
              <span class="r-lbl">${isPatient ? 'How Sore It Feels' : 'Pain (VAS)'}</span>
              <span id="scrubber-vas-val" class="r-val" style="color:var(--symp-fg);">${isPatient ? `${painWords(curMetrics.vas)} (${curMetrics.vas}/10)` : `${curMetrics.vas} / 10`}</span>
            </div>
            <div class="readout-pill">
              <span class="r-lbl">${isPatient ? 'How Rebuilt It Is' : 'Tissue Capacity'}</span>
              <span id="scrubber-cap-val" class="r-val" style="color:var(--teal-700);">${curMetrics.capacity}%${isPatient ? ' strong' : ''}</span>
            </div>
            <div id="scrubber-phase-note" class="readout-phase">
              <strong style="color:var(--text-primary);">${curMetrics.phaseLabel}:</strong>
              ${
                curMetrics.phaseIndex === 0
                  ? isPatient
                    ? 'Focus on calming symptoms while keeping gentle strength moving.'
                    : 'Modulate irritability; monitor 24h pain response (≤ 3/10).'
                  : curMetrics.phaseIndex === 1
                  ? isPatient
                    ? 'Pain is low, but tissue is still rebuilding — stay conservative and keep loading!'
                    : 'High-risk asymptomatic window! Bridge the capacity gap before returning to peak load.'
                  : isPatient
                  ? 'Gradually return to full speed, power, and sport with maintenance strength.'
                  : 'Reintroduce high-velocity/energy-storage loads and objective RTS criteria.'
              }
            </div>
          </div>
        </div>
      </section>

      <!-- 3. PHASE-BY-PHASE ROADMAP -->
      <section class="card">
        <div class="section-header-bar">
          <div>
            <h2 class="section-heading">
              ${isPatient ? 'Your 3-Stage Recovery Roadmap' : 'Phase-by-Phase Loading & Progression Criteria'}
            </h2>
          </div>
          <span class="badge-soft teal">Active Week: Wk ${fmtWks(curMetrics.week)}</span>
        </div>
        <div class="phases-grid">
          ${p.phases
            .map((ph, idx) => {
              const isCurrent = curMetrics.phaseIndex === idx;
              return `
                <div class="phase-card p${idx} ${isCurrent ? 'is-current' : ''}">
                  <div class="phase-card-head">
                    <span class="phase-wk-badge">${phaseRanges[idx]}</span>
                    ${isCurrent ? '<span class="badge-soft teal" style="font-size:10.5px;">Current Scrubber Week</span>' : ''}
                  </div>
                  <h3 class="phase-title">${isPatient ? ph.patientTitle : ph.clinicianTitle}</h3>
                  <p class="phase-goal">${isPatient ? ph.patientGoal : ph.clinicianGoal}</p>
                  <div class="phase-meta-block">
                    <div class="phase-meta-row"><span class="phase-meta-tag">Allowed</span> ${ph.allowed}</div>
                    <div class="phase-meta-row is-avoid"><span class="phase-meta-tag">Avoid</span> ${ph.avoid}</div>
                    <div class="phase-meta-row is-progress"><span class="phase-meta-tag">Progress When</span> ${ph.criteria}</div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>

      <!-- 4. INTERACTIVE PAIN LOCATION, ENTHESIS VS MIDSUBSTANCE & RULE-OUT MAP -->
      ${
        painMap
          ? `
      <section class="card">
        <div class="section-header-bar">
          <div>
            <h2 class="section-heading">
              ${isPatient ? 'Where You’ll Usually Feel It' : 'Pain Location, Referral Pattern & 70% Rule-Out Map'}
            </h2>
            <p class="hero-tagline" style="margin-top:6px; font-size:13.5px;">
              ${isPatient ? 'Tap the coloured dots on the picture to see the typical sore spot versus nearby areas.' : painMap.pointingRule}
            </p>
          </div>
          <span class="badge-soft teal">${painMap.regionLabel}</span>
        </div>

        <div class="pain-map-grid">
          <div class="pain-map-visual">
            ${App.renderPainMapSVG(painMap, activeHotspot.id)}
            <div class="pain-map-legend">
              <span class="dot-leg"><i style="background:#C86D51;"></i> ${isPatient ? 'Usual Sore Spot' : 'Primary Site'}</span>
              <span class="dot-leg"><i style="background:#D99B26;"></i> ${isPatient ? 'Can Ache Here Too' : 'Referral'}</span>
              <span class="dot-leg"><i style="background:#4A7C6F;"></i> ${isPatient ? 'Different Issue' : 'Rule-Out Diff'}</span>
            </div>
            <div class="hotspot-callout">
              <strong>${activeHotspot.label}</strong>
              <span>${activeHotspot.desc}</span>
            </div>
          </div>

          <div class="diff-list">
            <div class="diff-item primary-box">
              <div class="diff-spot">${isPatient ? 'Most Common Sore Spot:' : 'Classic Site:'} ${painMap.primaryZone.label}</div>
              <p class="diff-tip">${painMap.primaryZone.detail}</p>
              <p class="diff-tip" style="margin-top:4px;"><strong>${isPatient ? 'Can it spread?' : 'Typical Referral:'}</strong> ${painMap.referralZone}</p>
            </div>
            ${
              isPatient
                ? `
              <div class="diff-item" style="background:var(--rem-bg); border-color:var(--rem-border);">
                <div class="diff-spot" style="color:var(--rem-fg);">3 Golden Rules to Heal Without Setbacks</div>
                <ul class="insight-list" style="margin-top:6px; color:var(--text-primary);">
                  <li><strong>Don’t stop when pain stops:</strong> keep your rehab going through the extra <strong>+${fmtWks(traj.consWks)} conservative weeks</strong>.</li>
                  <li><strong>Gentle loading beats total rest:</strong> guided strengthening is what actually rebuilds the tissue.</li>
                  <li><strong>Check the next morning:</strong> mild discomfort during exercise (up to 3/10) is totally safe if it settles within 24 hours.</li>
                </ul>
              </div>
            `
                : painMap.differentials
                    .map(
                      (d) => `
                  <div class="diff-item">
                    <div class="diff-spot">If they point here: ${d.spot}</div>
                    <span class="diff-likely">→ Think: ${d.likely}</span>
                    <p class="diff-tip">${d.tip}</p>
                  </div>
                `
                    )
                    .join('')
            }
          </div>
        </div>
      </section>
      `
          : ''
      }

      <!-- 5. DUAL-MODE CLINICAL PEARLS / PATIENT EDUCATION -->
      <section class="card">
        <div class="section-header-bar">
          <h2 class="section-heading">
            ${isPatient ? 'Understanding Your Recovery & Self-Monitoring' : 'Beginner Physio Clinical Reasoning, Pearls & Red Flags'}
          </h2>
        </div>
        ${
          isPatient
            ? `
          <div class="insights-grid">
            <div class="insight-box analogy has-head">
              <div class="insight-box-head">
                ${App.pxIcon('bulb')}
                <h4>${p.analogyTitle}</h4>
              </div>
              <div class="insight-box-body">
                <p style="margin:0; font-size:14px; color:var(--text-primary); line-height:1.6;">${p.analogyPatient}</p>
              </div>
            </div>
            <div class="insight-box has-head">
              <div class="insight-box-head">
                ${App.pxIcon('shield')}
                <h4>Your 24-Hour Traffic Light Check</h4>
              </div>
              <div class="insight-box-body">
                <div class="traffic-lights" style="margin-top:0;">
                  <div class="tl-card green">
                    <strong>Green (0–3/10)</strong>
                    Safe zone! Mild discomfort that settles within 24 hours is completely fine.
                  </div>
                  <div class="tl-card amber">
                    <strong>Amber (4–5/10)</strong>
                    Caution: Hold load steady — don’t increase weight or mileage yet.
                  </div>
                  <div class="tl-card red">
                    <strong>Red (6+/10 or worse next AM)</strong>
                    Too much too soon! Dial back load 20–30% for a few days.
                  </div>
                </div>
              </div>
            </div>
          </div>
        `
            : `
          <div class="insights-grid">
            <div class="insight-box has-head">
              <div class="insight-box-head">
                ${App.pxIcon('bulb')}
                <h4>Clinical Reasoning &amp; New-Grad Pearls</h4>
              </div>
              <div class="insight-box-body">
                <div class="insight-subpanel">
                  <div class="insight-subpanel-title">Why Stay Conservative After Pain Resolves?</div>
                  <p style="margin:0; font-size:13.3px; color:var(--text-primary); line-height:1.52;">${p.whyConservativeClinician}</p>
                </div>
                <div class="insight-subpanel-title" style="margin-bottom:8px;">Beginner Physio Pearls &amp; Pitfalls</div>
                <ul class="insight-list structured">
                  ${p.clinicianPearls.map((c) => `<li>${c}</li>`).join('')}
                </ul>
              </div>
            </div>
            <div class="insight-box red-flags has-head">
              <div class="insight-box-head">
                ${App.pxIcon('redflag')}
                <h4>Red Flags &amp; When to Refer</h4>
              </div>
              <div class="insight-box-body">
                <ul class="insight-list structured">
                  ${p.redFlags.map((r) => `<li>${r}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        `
        }
      </section>
    `;
    }

    // 60fps in-place update when dragging slider or scrubbing chart (NO DOM rebuild!)
    const updateScrubberLive = (week) => {
      const targetWk = isPatient ? Math.round(week) : week;
      state.selectedWeek = targetWk;
      const m = App.sampleWeekMetrics(targetWk, traj);
      const chartContainer = document.getElementById('chart-container');
      App.updateChartScrubber(chartContainer, targetWk);

      const wkLbl = document.getElementById('scrubber-wk-label');
      const vasEl = document.getElementById('scrubber-vas-val');
      const capEl = document.getElementById('scrubber-cap-val');
      const phaseNote = document.getElementById('scrubber-phase-note');
      const sliderEl = document.getElementById('week-scrubber');

      if (sliderEl && Math.abs(parseFloat(sliderEl.value) - targetWk) > 0.05) {
        sliderEl.value = targetWk;
      }
      if (wkLbl) {
        wkLbl.textContent = isPatient
          ? `Week ${Math.round(m.week)} of ${Math.round(traj.totalWks)}`
          : `Week ${fmtWks(m.week)} / ${fmtWks(traj.totalWks)}`;
      }
      if (vasEl) vasEl.textContent = isPatient ? painWords(m.vas) : `${m.vas} / 10`;
      if (capEl) capEl.textContent = `${m.capacity}%`;
      if (phaseNote) {
        if (isPatient) {
          phaseNote.innerHTML =
            m.phaseIndex === 0
              ? '<strong style="color:var(--text-primary);">Stage 1:</strong> Focus on calming soreness while keeping gentle movement going.'
              : m.phaseIndex === 1
              ? '<strong style="color:var(--text-primary);">Stage 2:</strong> Pain is low, but your body is still rebuilding — keep your exercises going!'
              : '<strong style="color:var(--text-primary);">Stage 3:</strong> Gradually return to full speed, strength, and activities you love.';
        } else {
          const msg =
            m.phaseIndex === 0
              ? 'Modulate irritability; monitor 24h pain response (≤ 3/10).'
              : m.phaseIndex === 1
              ? 'High-risk asymptomatic window! Bridge the capacity gap before returning to peak load.'
              : 'Reintroduce high-velocity/energy-storage loads and objective RTS criteria.';
          phaseNote.innerHTML = `<strong style="color:var(--text-primary);">${m.phaseLabel}:</strong> ${msg}`;
        }
      }

      stageEl.querySelectorAll('.phase-card').forEach((card, idx) => {
        card.classList.toggle('is-current', idx === m.phaseIndex);
      });
    };

    // Render SVG Chart
    App.renderTrajectoryChart(document.getElementById('chart-container'), traj, {
      selectedWeek: state.selectedWeek,
      showRelapse: state.showRelapse,
      mode: state.mode,
      onSelectWeek: (w) => updateScrubberLive(w)
    });

    // Bind Controls
    stageEl.querySelectorAll('[data-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.stage = btn.getAttribute('data-stage');
        const nextTraj = App.calculateTrajectory(p, state);
        state.selectedWeek = nextTraj.sympWks;
        renderMainStage();
      });
    });

    stageEl.querySelectorAll('[data-chron]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.chronicity = btn.getAttribute('data-chron');
        const nextTraj = App.calculateTrajectory(p, state);
        state.selectedWeek = nextTraj.sympWks;
        renderMainStage();
      });
    });

    stageEl.querySelectorAll('[data-patient-chron]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-patient-chron');
        state.chronicity = val;
        if (p.supportsContinuum) {
          state.stage = val === 'acute' ? 'reactive' : val === 'chronic' ? 'degenerative' : 'dysrepair';
        }
        const nextTraj = App.calculateTrajectory(p, state);
        state.selectedWeek = Math.round(nextTraj.sympWks);
        renderMainStage();
      });
    });

    stageEl.querySelectorAll('[data-demand]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.demand = btn.getAttribute('data-demand');
        const nextTraj = App.calculateTrajectory(p, state);
        state.selectedWeek = nextTraj.sympWks;
        renderMainStage();
      });
    });

    stageEl.querySelectorAll('[data-factor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fId = btn.getAttribute('data-factor');
        if (state.factors.includes(fId)) {
          state.factors = state.factors.filter((x) => x !== fId);
        } else {
          state.factors = [...state.factors, fId];
        }
        renderMainStage();
      });
    });

    const heroPrintBtn = document.getElementById('hero-print-sheet-btn');
    if (heroPrintBtn) {
      heroPrintBtn.addEventListener('click', () => {
        openModal('modal-handout');
        renderHandoutModal();
      });
    }

    const relapseBtn = document.getElementById('relapse-toggle-btn');
    if (relapseBtn) {
      relapseBtn.addEventListener('click', () => {
        state.showRelapse = !state.showRelapse;
        renderMainStage();
      });
    }

    const scrubber = document.getElementById('week-scrubber');
    if (scrubber) {
      scrubber.addEventListener('input', (e) => {
        updateScrubberLive(parseFloat(e.target.value));
      });
    }

    if (!isPatient) {
      stageEl.querySelectorAll('.pain-hotspot').forEach((g) => {
        const selectSpot = () => {
          state.activeHotspotId = g.getAttribute('data-hotspot-id');
          renderMainStage();
        };
        g.addEventListener('click', selectSpot);
        g.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            selectSpot();
          }
        });
      });
    }
  }

  // ---------- Compare Conditions Modal ----------
  function renderCompareModal() {
    const body = document.getElementById('compare-body');
    const pA = getPathology(state.compareA);
    const pB = getPathology(state.compareB);
    const tA = App.calculateTrajectory(pA, { ...state, stage: pA.defaultStage || null });
    const tB = App.calculateTrajectory(pB, { ...state, stage: pB.defaultStage || null });
    const maxW = Math.max(tA.totalWks, tB.totalWks);

    // Build shared week ruler ticks
    const tickStep = maxW <= 16 ? 4 : maxW <= 30 ? 5 : 8;
    const ticks = [];
    for (let w = 0; w <= maxW; w += tickStep) {
      ticks.push(w);
    }
    if (ticks[ticks.length - 1] < maxW - tickStep * 0.4) ticks.push(Math.round(maxW));

    const rulerHTML = `
      <div class="gantt-ruler" aria-hidden="true">
        ${ticks
          .map(
            (w) => `
            <span class="gantt-tick" style="left:${(w / maxW) * 100}%;">Wk ${w}</span>
          `
          )
          .join('')}
      </div>
    `;

    const buildRow = (p, t) => {
      const wSymp = (t.sympWks / maxW) * 100;
      const wCons = (t.consWks / maxW) * 100;
      const wRem = (t.remWks / maxW) * 100;
      const iconKey = App.getRegionIconKey(p.region);
      return `
        <div class="gantt-row">
          <div class="gantt-row-head">
            <span style="display:inline-flex; align-items:center; gap:7px;">${App.pxIcon(iconKey)} ${p.name}</span>
            <span style="font-family:var(--font-mono); color:var(--teal-800);">Full Recovery: ${fmtWks(t.totalWks)} wks</span>
          </div>
          <div class="gantt-track">
            <div class="gantt-seg symp" style="width:${wSymp}%;" title="Symptomatic: Wks 0–${fmtWks(t.sympWks)}">
              ${wSymp >= 12 ? `${fmtWks(t.sympWks)}w` : ''}
            </div>
            <div class="gantt-seg cons" style="width:${wCons}%;" title="Stay Conservative: +${fmtWks(t.consWks)} wks (until Wk ${fmtWks(t.consEndWks)})">
              ${wCons >= 12 ? `+${fmtWks(t.consWks)}w` : ''}
            </div>
            <div class="gantt-seg rem" style="width:${wRem}%;" title="Remodeling to Peak Load: +${fmtWks(t.remWks)} wks (until Wk ${fmtWks(t.totalWks)})">
              ${wRem >= 12 ? `+${fmtWks(t.remWks)}w` : ''}
            </div>
          </div>
          <div class="gantt-pills">
            <span class="g-pill symp"><strong>Symptomatic:</strong> Wks 0–${fmtWks(t.sympWks)}</span>
            <span class="g-pill cons"><strong>Stay Conservative:</strong> +${fmtWks(t.consWks)} wks (to Wk ${fmtWks(t.consEndWks)})</span>
            <span class="g-pill rem"><strong>Full Remodeling:</strong> Wk ${fmtWks(t.totalWks)}</span>
          </div>
        </div>
      `;
    };

    const opts = (selectedId) =>
      App.PATHOLOGIES.map(
        (p) => `<option value="${p.id}" ${p.id === selectedId ? 'selected' : ''}>${p.name}</option>`
      ).join('');

    body.innerHTML = `
      <p style="margin:0 0 12px; font-size:14px; color:var(--text-secondary);">
        Both bars share the exact same week scale below — compare how quickly pain settles versus how long you must stay conservative.
      </p>
      <div class="gantt-legend">
        <span class="g-leg"><i style="background:#e89b84;"></i> Symptomatic (Painful)</span>
        <span class="g-leg"><i style="background:#f3cc76;"></i> Pain-Free — Stay Conservative!</span>
        <span class="g-leg"><i style="background:#7ec4a8;"></i> Remodeling &amp; Peak Load</span>
      </div>
      <div class="compare-selectors">
        <div>
          <label class="ctrl-label" style="font-size:12px; font-weight:700; color:var(--text-muted); display:block; margin-bottom:5px;">Condition A</label>
          <select id="cmp-sel-a" class="compare-select">${opts(state.compareA)}</select>
        </div>
        <div>
          <label class="ctrl-label" style="font-size:12px; font-weight:700; color:var(--text-muted); display:block; margin-bottom:5px;">Condition B</label>
          <select id="cmp-sel-b" class="compare-select">${opts(state.compareB)}</select>
        </div>
      </div>
      ${rulerHTML}
      ${buildRow(pA, tA)}
      ${buildRow(pB, tB)}
      <div class="continuum-banner" style="margin-top:10px;">
        <div class="continuum-banner-title">Clinical Takeaway</div>
        <p>Notice how the <strong>amber conservative buffer</strong> stretches dramatically longer for tendons and surgical grafts than for muscle bellies — even when both feel pain-free early!</p>
      </div>
    `;

    document.getElementById('cmp-sel-a').addEventListener('change', (e) => {
      state.compareA = e.target.value;
      renderCompareModal();
    });
    document.getElementById('cmp-sel-b').addEventListener('change', (e) => {
      state.compareB = e.target.value;
      renderCompareModal();
    });
  }

  // ---------- Diagnostic "Guess Who?" Clinical Rule-In / Rule-Out Trainer ----------
  function getDxRegion(regionId) {
    const list = App.DIAGNOSTIC_REGIONS || [];
    return list.find((r) => r.id === (regionId || state.gw.regionId)) || list[0];
  }

  function startGuessWhoGame(opts) {
    const options = opts || {};
    const regions = App.DIAGNOSTIC_REGIONS || [];
    let targetRegionId = options.regionId || state.gw.regionId || 'shoulder';
    if (options.randomRegion && regions.length > 0) {
      targetRegionId = regions[Math.floor(Math.random() * regions.length)].id;
    }
    const region = getDxRegion(targetRegionId);
    const pool = region.differentials;
    // Avoid picking the exact same case twice in a row within the same region
    const prevSecret = state.gw.regionId === region.id ? state.gw.secretId : null;
    const candidates = pool.length > 1 ? pool.filter((d) => d.id !== prevSecret) : pool;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];

    state.gw = {
      regionId: region.id,
      secretId: pick.id,
      recallMode: state.gw.recallMode,
      shelfTab: state.gw.shelfTab || 'test',
      performedIds: [],
      testsUsed: 0,
      questionsUsed: 0,
      ruledOutMap: {},
      log: [],
      showCue: false,
      commandError: null,
      status: 'playing',
      wrongGuessMsg: null,
      wrongGuesses: 0
    };
    renderGuessWhoModal();
  }

  function scoreActionMatch(action, query) {
    const q = (query || '').toLowerCase().trim();
    if (!q) return 0;
    const name = action.name.toLowerCase();
    const shortN = action.shortName.toLowerCase();
    const cat = action.category.toLowerCase();
    const aliases = (action.aliases || []).map((a) => a.toLowerCase());

    if (aliases.some((a) => a === q) || shortN === q) return 100;
    if (aliases.some((a) => a.startsWith(q)) || shortN.startsWith(q)) return 85;
    if (name.startsWith(q)) return 75;
    if (aliases.some((a) => a.includes(q) || (q.length >= 4 && q.includes(a)))) return 65;
    if (shortN.includes(q) || name.includes(q)) return 55;
    if (cat.includes(q)) return 40;
    // Multi-word token overlap
    const words = q.split(/\s+/).filter((w) => w.length >= 2);
    if (words.length > 1) {
      const hay = `${name} ${shortN} ${cat} ${aliases.join(' ')}`;
      const hits = words.filter((w) => hay.includes(w)).length;
      if (hits === words.length) return 60;
      if (hits >= Math.ceil(words.length * 0.6)) return 35;
    }
    return 0;
  }

  function searchRegionActions(region, query) {
    const q = (query || '').trim();
    if (!q) return [];
    return region.actions
      .map((a) => ({ action: a, score: scoreActionMatch(a, q) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.action);
  }

  function getContextualCue(region, ruledInDiffs, performedIds) {
    if (ruledInDiffs.length <= 1) {
      return 'You’ve narrowed your differential down to 1 pathology! Click it in the Ruled-In box (or enter it in Recall Mode) to lock in your diagnosis and read the full clinical debrief.';
    }
    const inIds = ruledInDiffs.map((d) => d.id);
    const matchingRule = (region.cues || []).find((c) =>
      c.whenAllIn.every((id) => inIds.includes(id))
    );
    if (matchingRule) return matchingRule.tip;

    // Fallback: pick the unperformed action with the highest information split across remaining Ruled-In differentials (without spoiling the secret!)
    let bestAction = null;
    let bestBalance = -1;
    region.actions.forEach((a) => {
      if (performedIds.includes(a.id)) return;
      const posCount = ruledInDiffs.filter((d) => !!d.findings[a.id]).length;
      const negCount = ruledInDiffs.length - posCount;
      const minSide = Math.min(posCount, negCount);
      if (minSide > bestBalance) {
        bestBalance = minSide;
        bestAction = a;
      }
    });
    if (bestAction && bestBalance > 0) {
      return `High-yield next step: consider screening via <strong>${bestAction.category}</strong> (e.g., <em>${bestAction.shortName}</em>) — it cleanly splits your ${ruledInDiffs.length} remaining Ruled-In differentials!`;
    }
    return 'Check your Findings Log below and compare which remaining Ruled-In pathology best matches all positive & negative findings so far.';
  }

  function runDiagnosticAction(actionId, focusInputAfter) {
    const gw = state.gw;
    if (gw.status === 'won') return;
    const region = getDxRegion();
    const secret = region.differentials.find((d) => d.id === gw.secretId);
    const action = region.actions.find((a) => a.id === actionId);
    if (!secret || !action) return;

    if (gw.performedIds.includes(action.id)) {
      gw.commandError = `You already performed “${action.shortName}” — see its result in the Clinical Findings Log below!`;
      renderGuessWhoModal();
      return;
    }

    gw.performedIds.push(action.id);
    if (action.kind === 'test') gw.testsUsed++;
    else gw.questionsUsed++;

    gw.commandError = null;
    gw.wrongGuessMsg = null;

    // True-positive / true-negative educational clinical assumption
    const isPositive = !!secret.findings[action.id];
    const resultSymbol = action.kind === 'test' ? (isPositive ? '+' : '−') : isPositive ? 'Yes' : 'No';
    const newlyRuledOutNames = [];

    region.differentials.forEach((d) => {
      if (!gw.ruledOutMap[d.id] && !!d.findings[action.id] !== isPositive) {
        gw.ruledOutMap[d.id] = {
          byName: action.shortName,
          resultSymbol
        };
        newlyRuledOutNames.push(d.shortName);
      }
    });

    const remainingCount = region.differentials.filter((d) => !gw.ruledOutMap[d.id]).length;

    gw.log.unshift({
      stepNum: gw.performedIds.length,
      kind: action.kind,
      name: action.name,
      shortName: action.shortName,
      isPositive,
      resultLabel: action.kind === 'test' ? (isPositive ? 'TRUE POSITIVE (+)' : 'NEGATIVE (−)') : isPositive ? 'YES' : 'NO',
      findingText: isPositive ? action.posText : action.negText,
      newlyRuledOutNames,
      remainingCount,
      pearl: action.pearl,
      howTo: action.howTo
    });

    renderGuessWhoModal();
    if (focusInputAfter) {
      const inp = document.getElementById('dx-test-input');
      if (inp) inp.focus();
    }
  }

  function submitDxDiagnosis(diffIdOrText, isTyped) {
    const gw = state.gw;
    if (gw.status === 'won') return;
    const region = getDxRegion();
    const secret = region.differentials.find((d) => d.id === gw.secretId);
    if (!secret) return;

    let isCorrect = false;
    let guessedDiff = null;

    if (isTyped) {
      isCorrect = matchesDiffDiagnosis(diffIdOrText, secret);
      if (!isCorrect) {
        guessedDiff = region.differentials.find((d) => matchesDiffDiagnosis(diffIdOrText, d));
      }
    } else {
      isCorrect = diffIdOrText === secret.id;
      guessedDiff = region.differentials.find((d) => d.id === diffIdOrText);
    }

    if (isCorrect) {
      gw.status = 'won';
      gw.wrongGuessMsg = null;
      gw.commandError = null;
      region.differentials.forEach((d) => {
        if (d.id !== secret.id && !gw.ruledOutMap[d.id]) {
          gw.ruledOutMap[d.id] = { byName: 'Diagnosis Confirmed', resultSymbol: '✓' };
        }
      });
      // Save record
      const totalSteps = gw.performedIds.length;
      const stats = loadDxStats();
      stats.solved = (stats.solved || 0) + 1;
      const prevBest = stats.bestByRegion[region.id];
      if (prevBest === undefined || totalSteps < prevBest) {
        stats.bestByRegion[region.id] = totalSteps;
      }
      saveDxStats(stats);
    } else {
      gw.wrongGuesses++;
      const label = guessedDiff ? guessedDiff.shortName : `“${escapeHtml(diffIdOrText)}”`;
      if (guessedDiff && !gw.ruledOutMap[guessedDiff.id]) {
        gw.ruledOutMap[guessedDiff.id] = { byName: 'Incorrect Diagnosis', resultSymbol: '✗' };
      }
      gw.wrongGuessMsg = `Not <strong>${label}</strong> — moved to Ruled Out! Run another objective test or subjective question to narrow your remaining differentials.`;
    }
    renderGuessWhoModal();
  }

  function renderGuessWhoModal() {
    const body = document.getElementById('guesswho-body');
    if (!body) return;
    const gw = state.gw;
    if (!gw.secretId) {
      startGuessWhoGame({ regionId: gw.regionId || 'shoulder' });
      return;
    }

    const regions = App.DIAGNOSTIC_REGIONS || [];
    const region = getDxRegion();
    const secret = region.differentials.find((d) => d.id === gw.secretId) || region.differentials[0];
    const stats = loadDxStats();

    const ruledInDiffs = region.differentials.filter((d) => !gw.ruledOutMap[d.id]);
    const ruledOutDiffs = region.differentials.filter((d) => !!gw.ruledOutMap[d.id]);
    const totalSteps = gw.performedIds.length;
    const regionBest = stats.bestByRegion[region.id];

    const mysteryArt =
      gw.status === 'won'
        ? App.GUESS_WHO_ART[secret.artKey] || App.GUESS_WHO_ART.mystery
        : App.GUESS_WHO_ART.mystery;

    // Efficiency label on victory
    let debriefHTML = '';
    if (gw.status === 'won') {
      const targetTimeline = getPathology(secret.timelineId);
      const effLabel =
        totalSteps <= region.parSteps && gw.wrongGuesses === 0
          ? 'Clinical Sharpshooter (Optimal Efficiency!)'
          : totalSteps <= region.parSteps + 2
          ? 'Solid Clinical Reasoning'
          : 'Thorough Diagnostic Workup';

      debriefHTML = `
        <div class="dx-debrief-card">
          <div class="dx-debrief-top">
            <div>
              <span class="badge-soft teal" style="margin-bottom:6px; display:inline-block;">${effLabel}</span>
              <h3 class="dx-debrief-title">Confirmed Diagnosis: ${secret.name}</h3>
            </div>
            <div class="dx-hud-row">
              <span class="dx-stat-pill ruled-in">Total Steps: ${totalSteps} (Par ${region.parSteps})</span>
              <span class="dx-stat-pill">${gw.testsUsed} Test${gw.testsUsed === 1 ? '' : 's'} · ${gw.questionsUsed} Q${gw.questionsUsed === 1 ? '' : 's'}</span>
              ${gw.wrongGuesses > 0 ? `<span class="dx-stat-pill ruled-out">${gw.wrongGuesses} Wrong Guess${gw.wrongGuesses === 1 ? '' : 'es'}</span>` : ''}
            </div>
          </div>
          <p style="margin:0; font-size:13.8px; color:var(--text-primary); line-height:1.5;">
            <strong>Clinical Picture:</strong> ${secret.revealSummary}
          </p>
          <div class="dx-debrief-pearls">
            <strong style="color:var(--teal-800); text-transform:uppercase; font-size:11.5px; letter-spacing:0.04em;">Key Clinical Pearls for ${secret.shortName}</strong>
            <ul>
              ${secret.pearls.map((prl) => `<li>${prl}</li>`).join('')}
            </ul>
          </div>
          <div style="display:flex; gap:9px; flex-wrap:wrap;">
            <button id="dx-jump-timeline" class="btn btn-primary">Open ${targetTimeline.shortName} Recovery Timeline →</button>
            <button id="dx-next-same" class="btn">Another ${region.label} Case</button>
            <button id="dx-next-random" class="btn btn-accent-soft">Random Region Case</button>
          </div>
        </div>
      `;
    }

    const wrongBannerHTML =
      gw.wrongGuessMsg && gw.status !== 'won'
        ? `<div class="gw-banner-result wrong" style="margin-bottom:12px;">${gw.wrongGuessMsg}</div>`
        : '';

    const latestEntry = gw.log[0] || null;
    const latestBannerHTML =
      latestEntry && gw.status !== 'won'
        ? `
        <div class="dx-log-entry ${latestEntry.isPositive ? 'is-positive' : 'is-negative'}" style="margin-top:11px;">
          <div class="dx-log-head">
            <span class="dx-log-name">Latest (Step ${latestEntry.stepNum}): ${latestEntry.shortName}</span>
            <span class="dx-result-badge ${latestEntry.isPositive ? 'pos' : 'neg'}">${latestEntry.resultLabel}</span>
          </div>
          <div class="dx-log-finding">${latestEntry.findingText}</div>
          <div class="dx-log-impact">
            ${
              latestEntry.newlyRuledOutNames.length > 0
                ? `Moved ${latestEntry.newlyRuledOutNames.length} to Ruled Out (${latestEntry.newlyRuledOutNames.join(', ')}) → <strong>${latestEntry.remainingCount} left in Ruled In</strong>`
                : `0 newly ruled out (already narrowed) → <strong>${latestEntry.remainingCount} left in Ruled In</strong>`
            }
          </div>
          <div class="dx-log-pearl"><strong>Clinical Pearl:</strong> ${latestEntry.pearl}</div>
        </div>
      `
        : '';

    const sampleTests = region.actions
      .filter((a) => a.kind === 'test')
      .slice(0, 3)
      .map((a) => a.shortName)
      .join(', ');

    const testsList = region.actions.filter((a) => a.kind === 'test');
    const questionsList = region.actions.filter((a) => a.kind === 'question');
    const activeShelfItems = gw.shelfTab === 'question' ? questionsList : testsList;

    const cueText = gw.showCue ? getContextualCue(region, ruledInDiffs, gw.performedIds) : '';

    body.innerHTML = `
      <!-- 1. Region Selector & Live Efficiency HUD -->
      <div class="dx-region-bar">
        <div class="dx-region-pills" role="group" aria-label="Choose Presenting Region">
          ${regions
            .map(
              (r) => `
              <button class="dx-region-btn ${r.id === region.id ? 'is-active' : ''}" data-dx-region="${r.id}">
                <span>${r.label}</span>
              </button>
            `
            )
            .join('')}
        </div>
        <div class="dx-hud-row">
          <span class="dx-stat-pill ruled-in">Ruled In: ${ruledInDiffs.length}/${region.differentials.length}</span>
          <span class="dx-stat-pill ruled-out">Ruled Out: ${ruledOutDiffs.length}</span>
          <span class="dx-stat-pill">Steps: ${totalSteps} (${gw.testsUsed}T · ${gw.questionsUsed}Q)</span>
          ${regionBest !== undefined ? `<span class="dx-stat-pill" title="Best score in ${region.label}">Best: ${regionBest}</span>` : ''}
          <button id="dx-random-case-btn" class="btn" style="padding:5px 10px; font-size:12px;">Random Case</button>
          <button id="dx-new-case-btn" class="btn btn-accent-soft" style="padding:5px 10px; font-size:12px;">New ${region.label}</button>
        </div>
      </div>

      <!-- 2. Patient Intake Snapshot -->
      <div class="dx-intake-card">
        <div class="gw-mystery-frame" title="${gw.status === 'won' ? secret.name : 'Presenting Client'}">
          ${mysteryArt}
        </div>
        <div style="flex:1; min-width:0;">
          <div class="dx-intake-eyebrow">
            <span>Presenting Complaint: ${region.label}</span>
            <span class="dx-assumption-tag" title="Educational simulation rule: tests performed on their target condition yield a true positive (+) and rule out non-matching differentials.">
              True-Positive Test Mode
            </span>
          </div>
          <div class="dx-intake-text">“${secret.intake}”</div>
          <div style="margin-top:8px; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
            <span style="font-size:12px; color:var(--teal-800); font-weight:600;">
              Goal: Enter objective tests &amp; questions to move differentials into <strong>Ruled Out</strong>, then select your diagnosis in the fewest steps!
            </span>
            <div class="seg-control" style="max-width:300px; background:#ffffff;">
              <button class="seg-btn ${!gw.recallMode ? 'is-active' : ''}" data-dx-mode="guided">Guided (Browse + Type)</button>
              <button class="seg-btn ${gw.recallMode ? 'is-active' : ''}" data-dx-mode="recall">Recall Mode</button>
            </div>
          </div>
        </div>
      </div>

      ${debriefHTML}
      ${wrongBannerHTML}

      <!-- 3. Enter Clinical Test or Question Command Bar -->
      ${
        gw.status !== 'won'
          ? `
      <div class="dx-command-box">
        <div class="dx-command-head">
          <span class="dx-command-title">Enter an Objective Test or Subjective Question to Perform</span>
          <button id="dx-toggle-cue-btn" class="btn" style="padding:5px 11px; font-size:12px; background:${gw.showCue ? 'var(--cons-bg)' : '#fff'}; border-color:${gw.showCue ? 'var(--cons-border)' : 'var(--border-med)'}; color:${gw.showCue ? 'var(--cons-fg)' : 'var(--text-primary)'};">
            ${App.pxIcon('bulb')}
            <span>${gw.showCue ? 'Hide New-Grad Clinical Cue' : 'Need a Clinical Cue?'}</span>
          </button>
        </div>

        <form id="dx-command-form" class="dx-input-row" autocomplete="off">
          <div class="dx-search-wrap">
            <input
              id="dx-test-input"
              class="dx-test-input"
              type="text"
              placeholder="Type a clinical test or question (e.g., ${sampleTests})..."
              aria-label="Enter clinical test or subjective question"
            />
            <div id="dx-autocomplete" class="dx-autocomplete" role="listbox"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="white-space:nowrap;">Run Test / Ask</button>
        </form>

        ${gw.commandError ? `<div class="dx-feedback-toast">${gw.commandError}</div>` : ''}

        ${
          gw.showCue
            ? `
          <div class="dx-cue-box">
            <strong>New-Grad Clinical Cue:</strong> ${cueText}
          </div>
        `
            : ''
        }

        ${latestBannerHTML}
      </div>
      `
          : ''
      }

      <!-- 4. Recall Mode Typed Diagnosis Input -->
      ${
        gw.recallMode && gw.status !== 'won'
          ? `
        <form id="dx-recall-dx-form" class="gw-hard-form">
          <div style="font-size:12.5px; font-weight:800; color:var(--cons-fg);">Recall Mode — Lock In Your Diagnosis:</div>
          <input id="dx-recall-dx-input" class="gw-hard-input" type="text" placeholder="Type your diagnosis for ${region.label}..." autocomplete="off" />
          <button type="submit" class="btn btn-primary">Confirm Diagnosis</button>
        </form>
      `
          : ''
      }

      <!-- 5. Main 2-Column Diagnostic Workspace -->
      <div class="dx-workspace">
        <!-- LEFT COLUMN: RULED IN vs. RULED OUT COMPARTMENTS -->
        <div>
          <div class="dx-compartment is-ruled-in">
            <div class="dx-compartment-head">
              <h3>Ruled In — Active Differentials (${ruledInDiffs.length})</h3>
              <span style="font-size:11.5px; font-weight:700; color:var(--rem-fg);">
                ${gw.status === 'won' ? 'Confirmed!' : gw.recallMode ? 'Type Diagnosis Above' : 'Click Card to Diagnose'}
              </span>
            </div>
            <div class="dx-compartment-body">
              <div class="dx-diff-grid">
                ${ruledInDiffs
                  .map((d) => {
                    const isWin = gw.status === 'won' && d.id === secret.id;
                    const art = App.GUESS_WHO_ART[d.artKey] || App.GUESS_WHO_ART.mystery;
                    return `
                      <button
                        class="dx-diff-card ${isWin ? 'is-winner' : ''}"
                        data-dx-guess="${d.id}"
                        ${gw.status === 'won' || gw.recallMode ? 'disabled' : ''}
                      >
                        <div class="dx-card-art">${art}</div>
                        <div class="dx-card-info">
                          <div class="dx-card-name">${d.shortName}</div>
                          <div class="dx-card-sub">${d.tag}</div>
                          ${!gw.recallMode && gw.status !== 'won' ? '<span class="dx-diagnose-hint">Select Diagnosis →</span>' : ''}
                        </div>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          </div>

          <div class="dx-compartment is-ruled-out">
            <div class="dx-compartment-head">
              <h3>Ruled Out — Eliminated (${ruledOutDiffs.length})</h3>
              <span style="font-size:11.5px; font-weight:700; color:var(--danger-fg);">Auto-updated per step</span>
            </div>
            <div class="dx-compartment-body">
              ${
                ruledOutDiffs.length === 0
                  ? `<div style="font-size:12.8px; color:var(--text-muted); padding:6px 4px; text-align:center;">No pathologies ruled out yet. Perform an objective test or subjective question to start eliminating differentials!</div>`
                  : `
                <div class="dx-diff-grid">
                  ${ruledOutDiffs
                    .map((d) => {
                      const info = gw.ruledOutMap[d.id] || { byName: 'Eliminated', resultSymbol: '✗' };
                      const art = App.GUESS_WHO_ART[d.artKey] || App.GUESS_WHO_ART.mystery;
                      return `
                        <div class="dx-diff-card is-ruled-out-card">
                          <div class="dx-card-art" style="opacity:0.55;">${art}</div>
                          <div class="dx-card-info">
                            <div class="dx-card-name">${d.shortName}</div>
                            <span class="dx-elim-reason">✗ ${info.byName} (${info.resultSymbol})</span>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              `
              }
            </div>
          </div>
        </div>

        <!-- RIGHT COLUMN: BROWSE TESTS/QUESTIONS SHELF + FULL FINDINGS & PEARLS LOG -->
        <div>
          ${
            !gw.recallMode
              ? `
          <div class="dx-compartment">
            <div class="dx-compartment-head">
              <h3>Clinical Tests &amp; Subjective Questions</h3>
              <span style="font-size:11.5px; font-weight:700; color:var(--text-muted);">Click or type above</span>
            </div>
            <div class="dx-shelf-tabs" role="tablist">
              <button class="dx-shelf-tab ${gw.shelfTab === 'test' ? 'is-active' : ''}" data-dx-tab="test">
                Objective Tests (${testsList.length})
              </button>
              <button class="dx-shelf-tab ${gw.shelfTab === 'question' ? 'is-active' : ''}" data-dx-tab="question">
                Subjective Questions (${questionsList.length})
              </button>
            </div>
            <div class="dx-action-list">
              ${activeShelfItems
                .map((a) => {
                  const done = gw.performedIds.includes(a.id);
                  return `
                    <button class="dx-action-btn" data-dx-action="${a.id}" ${done || gw.status === 'won' ? 'disabled' : ''}>
                      <div class="dx-action-top">
                        <span class="dx-action-cat">${a.category}</span>
                        ${done ? '<span class="badge-soft teal" style="font-size:10px; padding:1px 6px;">Done ✓</span>' : ''}
                      </div>
                      <div class="dx-action-title">${a.name}</div>
                      <div class="dx-action-cue">${a.howTo}</div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
          `
              : ''
          }

          <div class="dx-compartment">
            <div class="dx-compartment-head">
              <h3>Clinical Findings &amp; Pearls Log (${gw.log.length})</h3>
              <span style="font-size:11.5px; font-weight:700; color:var(--text-muted);">Newest first</span>
            </div>
            ${
              gw.log.length === 0
                ? `<div style="padding:16px 14px; font-size:12.8px; color:var(--text-muted); text-align:center;">
                    Your performed tests, true-positive/negative findings, and clinical pearls will build up here step-by-step.
                  </div>`
                : `
              <div class="dx-log-list">
                ${gw.log
                  .map(
                    (entry) => `
                    <div class="dx-log-entry ${entry.isPositive ? 'is-positive' : 'is-negative'}">
                      <div class="dx-log-head">
                        <span class="dx-log-name">#${entry.stepNum} · ${entry.shortName}</span>
                        <span class="dx-result-badge ${entry.isPositive ? 'pos' : 'neg'}">${entry.resultLabel}</span>
                      </div>
                      <div class="dx-log-finding">${entry.findingText}</div>
                      <div class="dx-log-impact">
                        ${
                          entry.newlyRuledOutNames.length > 0
                            ? `Ruled out ${entry.newlyRuledOutNames.length}: ${entry.newlyRuledOutNames.join(', ')} · <strong>${entry.remainingCount} left</strong>`
                            : `0 newly ruled out · <strong>${entry.remainingCount} left</strong>`
                        }
                      </div>
                      <div class="dx-log-pearl"><strong>Pearl:</strong> ${entry.pearl}</div>
                    </div>
                  `
                  )
                  .join('')}
              </div>
            `
            }
          </div>
        </div>
      </div>
    `;

    // ---- Bind Events ----
    body.querySelectorAll('[data-dx-region]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startGuessWhoGame({ regionId: btn.getAttribute('data-dx-region') });
      });
    });

    const newCaseBtn = document.getElementById('dx-new-case-btn');
    if (newCaseBtn) newCaseBtn.addEventListener('click', () => startGuessWhoGame({ regionId: region.id }));

    const randomCaseBtn = document.getElementById('dx-random-case-btn');
    if (randomCaseBtn) randomCaseBtn.addEventListener('click', () => startGuessWhoGame({ randomRegion: true }));

    const nextSameBtn = document.getElementById('dx-next-same');
    if (nextSameBtn) nextSameBtn.addEventListener('click', () => startGuessWhoGame({ regionId: region.id }));

    const nextRandomBtn = document.getElementById('dx-next-random');
    if (nextRandomBtn) nextRandomBtn.addEventListener('click', () => startGuessWhoGame({ randomRegion: true }));

    const jumpBtn = document.getElementById('dx-jump-timeline');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        const targetId = secret.timelineId;
        state.pathologyId = targetId;
        state.view = 'explorer';
        const nextP = getPathology(targetId);
        if (nextP.supportsContinuum) state.stage = nextP.defaultStage || 'dysrepair';
        state.selectedWeek = App.calculateTrajectory(nextP, state).sympWks;
        closeAllModals();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    body.querySelectorAll('[data-dx-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gw.recallMode = btn.getAttribute('data-dx-mode') === 'recall';
        gw.wrongGuessMsg = null;
        renderGuessWhoModal();
      });
    });

    body.querySelectorAll('[data-dx-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gw.shelfTab = btn.getAttribute('data-dx-tab');
        renderGuessWhoModal();
      });
    });

    const cueBtn = document.getElementById('dx-toggle-cue-btn');
    if (cueBtn) {
      cueBtn.addEventListener('click', () => {
        gw.showCue = !gw.showCue;
        renderGuessWhoModal();
      });
    }

    // Bind Quick-Pick Shelf Actions
    body.querySelectorAll('[data-dx-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        runDiagnosticAction(btn.getAttribute('data-dx-action'), false);
      });
    });

    // Bind Ruled-In Diagnosis Cards
    body.querySelectorAll('[data-dx-guess]').forEach((btn) => {
      btn.addEventListener('click', () => {
        submitDxDiagnosis(btn.getAttribute('data-dx-guess'), false);
      });
    });

    // Bind Recall Mode Typed Diagnosis Form
    const recallForm = document.getElementById('dx-recall-dx-form');
    if (recallForm) {
      recallForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('dx-recall-dx-input');
        const val = ((inp && inp.value) || '').trim();
        if (!val) return;
        submitDxDiagnosis(val, true);
      });
    }

    // Bind Command Input + Live Autocomplete Dropdown
    const cmdInput = document.getElementById('dx-test-input');
    const acBox = document.getElementById('dx-autocomplete');
    const cmdForm = document.getElementById('dx-command-form');

    if (cmdInput && acBox && cmdForm) {
      let acMatches = [];
      let hiIndex = -1;

      const renderAC = () => {
        const q = cmdInput.value.trim();
        if (!q || (gw.recallMode && q.length < 2)) {
          acBox.classList.remove('is-open');
          acBox.innerHTML = '';
          acMatches = [];
          hiIndex = -1;
          return;
        }
        acMatches = searchRegionActions(region, q).slice(0, 7);
        if (acMatches.length === 0) {
          acBox.classList.remove('is-open');
          acBox.innerHTML = '';
          hiIndex = -1;
          return;
        }
        if (hiIndex >= acMatches.length) hiIndex = 0;
        acBox.innerHTML = acMatches
          .map((a, idx) => {
            const done = gw.performedIds.includes(a.id);
            return `
              <button type="button" class="dx-ac-item ${idx === hiIndex ? 'is-highlighted' : ''}" data-ac-idx="${idx}" ${done ? 'disabled' : ''}>
                <div style="min-width:0;">
                  <div style="font-size:13px; font-weight:700; color:var(--text-primary);">${a.name}</div>
                  <div style="font-size:11px; color:var(--text-muted);">${a.category}${done ? ' · Already performed' : ''}</div>
                </div>
                <span class="dx-ac-kind ${a.kind}">${a.kind === 'test' ? 'Test' : 'Question'}</span>
              </button>
            `;
          })
          .join('');
        acBox.classList.add('is-open');

        acBox.querySelectorAll('.dx-ac-item').forEach((item) => {
          item.addEventListener('mousedown', (ev) => {
            ev.preventDefault();
            const idx = parseInt(item.getAttribute('data-ac-idx'), 10);
            const chosen = acMatches[idx];
            if (chosen) runDiagnosticAction(chosen.id, true);
          });
        });
      };

      cmdInput.addEventListener('input', () => {
        hiIndex = 0;
        renderAC();
      });

      cmdInput.addEventListener('keydown', (e) => {
        if (!acBox.classList.contains('is-open') || acMatches.length === 0) return;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          hiIndex = (hiIndex + 1) % acMatches.length;
          renderAC();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          hiIndex = (hiIndex - 1 + acMatches.length) % acMatches.length;
          renderAC();
        } else if (e.key === 'Escape') {
          acBox.classList.remove('is-open');
        }
      });

      cmdInput.addEventListener('blur', () => {
        setTimeout(() => acBox.classList.remove('is-open'), 120);
      });

      cmdForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const raw = cmdInput.value.trim();
        if (!raw) return;

        // 1. If user highlighted an autocomplete item, run that
        if (hiIndex >= 0 && acMatches[hiIndex]) {
          runDiagnosticAction(acMatches[hiIndex].id, true);
          return;
        }
        // 2. Otherwise search current region
        const matches = searchRegionActions(region, raw);
        if (matches.length > 0) {
          const fresh = matches.find((m) => !gw.performedIds.includes(m.id)) || matches[0];
          runDiagnosticAction(fresh.id, true);
          return;
        }
        // 3. Check if it belongs to another clinical region
        const otherRegion = regions.find(
          (r) => r.id !== region.id && searchRegionActions(r, raw).length > 0
        );
        if (otherRegion) {
          gw.commandError = `“${escapeHtml(raw)}” is a <strong>${otherRegion.label}</strong> test/question — this client is presenting with <strong>${region.label}</strong>! Try e.g. ${sampleTests}.`;
        } else {
          gw.commandError = `Couldn’t match “${escapeHtml(raw)}” for ${region.label}. Try entering a test like <strong>${sampleTests}</strong>${gw.recallMode ? '' : ', or pick from the Tests & Questions shelf below'}.`;
        }
        renderGuessWhoModal();
      });
    }
  }

  // ---------- Printable Patient Take-Home Summary Modal ----------
  function renderHandoutModal() {
    const p = getPathology();
    const pf = getPatientCopy(p);
    const traj = App.calculateTrajectory(p, state);
    const body = document.getElementById('handout-body');
    const friendlyTitle = pf.title;
    const todayStr = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

    body.innerHTML = `
      <div class="no-print handout-toolbar">
        <div style="display:flex; gap:10px; flex-wrap:wrap; flex:1;">
          <input id="handout-patient-name" class="gw-hard-input" style="min-width:170px; padding:7px 10px; font-size:13px;" type="text" placeholder="Your name (optional)" />
          <input id="handout-physio-note" class="gw-hard-input" style="min-width:220px; padding:7px 10px; font-size:13px;" type="text" placeholder="Physio’s home exercise notes (optional)" />
        </div>
        <button id="print-handout-btn" class="btn btn-primary">
          ${App.pxIcon('handout')}
          <span>Print / Save PDF</span>
        </button>
      </div>

      <div class="handout-sheet">
        <div class="handout-sheet-head">
          <div>
            <div style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--teal-700);">
              PhysioPath · Personal Recovery Plan
            </div>
            <h3 style="margin:3px 0 2px; font-family:var(--font-serif); font-size:24px; color:var(--text-primary);">${friendlyTitle}</h3>
            <div style="font-size:12.5px; color:var(--text-muted);">${pf.bodyLabel} · Sometimes called: ${p.name}</div>
          </div>
          <div style="text-align:right; font-size:12.5px; color:var(--text-secondary);">
            <div><strong>Name:</strong> <span id="sheet-patient-name">________________</span></div>
            <div><strong>Date:</strong> ${todayStr}</div>
          </div>
        </div>

        <!-- 3 Plain-English Timeline Numbers -->
        <div class="patient-steps-grid" style="margin-top:0; margin-bottom:14px;">
          <div class="patient-step-card s1" style="padding:11px 13px;">
            <div class="patient-step-kicker">1. Pain Calms Down</div>
            <div class="patient-step-big" style="font-size:19px;">First ${Math.round(traj.sympWks)} wks</div>
            <div class="patient-step-desc" style="font-size:12px;">Soreness slowly settles</div>
          </div>
          <div class="patient-step-card s2" style="padding:11px 13px;">
            <div class="patient-step-kicker">2. Keep Going Safely</div>
            <div class="patient-step-big" style="font-size:19px;">+${Math.round(traj.consWks)} wks</div>
            <div class="patient-step-desc" style="font-size:12px;">Only ~${traj.capAtPainFree}% rebuilt at Wk ${Math.round(traj.sympWks)} — stay steady to Wk ${Math.round(traj.consEndWks)}</div>
          </div>
          <div class="patient-step-card s3" style="padding:11px 13px;">
            <div class="patient-step-kicker">3. Back to Full Strength</div>
            <div class="patient-step-big" style="font-size:19px;">~${Math.round(traj.totalWks)} wks</div>
            <div class="patient-step-desc" style="font-size:12px;">Strong &amp; ready for full activity</div>
          </div>
        </div>

        <!-- Analogy + Typical Sore Spot -->
        <div style="display:grid; grid-template-columns:1.35fr 1fr; gap:12px; margin-bottom:14px;">
          <div class="insight-box analogy" style="padding:13px 15px;">
            <h4 style="margin-bottom:5px;">Why Not Stop When Pain Stops? (${p.analogyTitle})</h4>
            <p style="margin:0; font-size:12.8px; color:var(--text-primary);">${p.analogyPatient}</p>
          </div>
          <div class="insight-box" style="padding:13px 15px;">
            <h4 style="margin-bottom:5px;">24-Hour Pain Traffic Light</h4>
            <div style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
              <div><strong style="color:var(--rem-fg);">● Green (0–3/10):</strong> Safe! Settles within 24 hrs.</div>
              <div><strong style="color:var(--cons-fg);">● Amber (4–5/10):</strong> Stay steady — don’t add extra load yet.</div>
              <div><strong style="color:var(--danger-fg);">● Red (6+/10 or worse next AM):</strong> Dial back 20–30%.</div>
            </div>
            <div style="margin-top:7px; padding-top:6px; border-top:1px dashed var(--border-med); font-size:11.5px; color:var(--text-secondary);"><strong>Usual sore spot:</strong> ${pf.spotLabel}</div>
          </div>
        </div>

        <!-- 3-Stage Plain-English Good To Do / Hold Off On Roadmap -->
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-bottom:14px;">
          ${p.phases
            .map((ph, idx) => {
              const st = (pf.stages && pf.stages[idx]) || { do: ph.allowed, avoid: ph.avoid };
              return `
                <div style="border:1px solid var(--border-light); border-radius:10px; padding:10px 11px; font-size:12px; background:var(--bg-canvas);">
                  <strong style="color:var(--teal-800); display:block; margin-bottom:4px;">Stage ${idx + 1}: ${ph.patientTitle}</strong>
                  <div style="margin-bottom:4px;"><strong>Good To Do:</strong> ${st.do}</div>
                  <div><strong>Hold Off On:</strong> ${st.avoid}</div>
                </div>
              `;
            })
            .join('')}
        </div>

        <!-- Physio Custom Notes Box -->
        <div style="border:1px dashed var(--border-med); border-radius:10px; padding:10px 13px; font-size:12.5px; background:#fff;">
          <strong style="color:var(--teal-800);">My Physio’s Notes &amp; Home Exercises:</strong>
          <div id="sheet-physio-note" style="margin-top:5px; min-height:28px; color:var(--text-primary);">
            Follow your prescribed strengthening plan 3x/week and keep checking next-morning stiffness.
          </div>
        </div>
      </div>
    `;

    const nameInput = document.getElementById('handout-patient-name');
    const noteInput = document.getElementById('handout-physio-note');
    const nameOut = document.getElementById('sheet-patient-name');
    const noteOut = document.getElementById('sheet-physio-note');

    if (nameInput && nameOut) {
      nameInput.addEventListener('input', () => {
        nameOut.textContent = nameInput.value.trim() || '________________';
      });
    }
    if (noteInput && noteOut) {
      noteInput.addEventListener('input', () => {
        noteOut.textContent =
          noteInput.value.trim() ||
          'Follow your prescribed strengthening plan 3x/week and keep checking next-morning stiffness.';
      });
    }

    document.getElementById('print-handout-btn').addEventListener('click', () => window.print());
  }

  // ---------- Modal Helpers ----------
  function openModal(id) {
    closeAllModals();
    const el = document.getElementById(id);
    if (el) el.classList.add('is-open');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.remove('is-open'));
  }

  // ---------- Home Landing Page ----------
  function renderHomeLanding() {
    const homeEl = document.getElementById('home-landing');
    if (!homeEl) return;

    homeEl.innerHTML = `
      <!-- Hero Welcome Banner -->
      <section class="home-hero">
        <div>
          <div class="home-eyebrow">
            ${App.pxIcon('sparkle')}
            <span>Recovery Trajectory &amp; Clinical Reasoning Companion</span>
          </div>
          <h1 class="home-title">Feeling better isn’t the same as being fully healed.</h1>
          <p class="home-sub">
            Built for <strong>new &amp; student physiotherapists</strong> and their <strong>patients</strong> — visualize how long pain lasts, how many extra weeks to stay conservative after becoming pain-free, and how to rule out look-alike conditions.
          </p>
          <div class="home-cta-row">
            <button class="btn btn-primary btn-lg" data-enter-role="clinician">
              ${App.pxIcon('clinician')}
              <span>Enter Clinician View</span>
            </button>
            <button class="btn btn-accent-soft btn-lg" data-enter-role="patient">
              ${App.pxIcon('patient')}
              <span>Enter Patient View</span>
            </button>
            <button class="btn btn-lg" id="home-cta-guesswho">
              ${App.pxIcon('guesswho')}
              <span>Play Guess Who?</span>
            </button>
          </div>
        </div>

        <!-- Mini Visual Preview: Pain vs Tissue Capacity -->
        <div class="home-visual-card">
          <div class="home-visual-title">The #1 Recovery Concept</div>
          <svg viewBox="0 0 320 138" style="width:100%; height:auto; display:block;" role="img" aria-label="Pain drops early while true tissue strength takes longer to rebuild">
            <rect x="8" y="14" width="84" height="104" rx="5" fill="#FDF1EC"/>
            <rect x="92" y="14" width="114" height="104" fill="#FEF8EC"/>
            <rect x="206" y="14" width="106" height="104" rx="5" fill="#ECF7F2"/>
            <!-- Tissue Capacity Curve (Teal) -->
            <path d="M 12 96 C 72 86, 130 62, 206 36 C 245 24, 280 20, 308 18" fill="none" stroke="#0F766E" stroke-width="3.2" stroke-linecap="round"/>
            <!-- Pain Curve (Coral) -->
            <path d="M 12 28 C 46 68, 72 102, 96 108 C 146 112, 220 114, 308 115" fill="none" stroke="#C86D51" stroke-width="2.8" stroke-linecap="round"/>
            <!-- Gap Marker -->
            <line x1="92" y1="68" x2="92" y2="107" stroke="#B97A1B" stroke-width="2" stroke-dasharray="3 3"/>
            <circle cx="92" cy="107" r="4" fill="#C86D51" stroke="#fff" stroke-width="1.8"/>
            <circle cx="92" cy="68" r="4" fill="#0F766E" stroke="#fff" stroke-width="1.8"/>
            <text x="150" y="96" text-anchor="middle" style="font-size:10px; font-weight:700; fill:#9C6514;">Pain fades early —</text>
            <text x="150" y="108" text-anchor="middle" style="font-size:10px; font-weight:700; fill:#9C6514;">stay conservative!</text>
            <text x="255" y="11" text-anchor="middle" style="font-size:9.5px; font-weight:700; fill:#0F766E;">True Tissue Strength</text>
          </svg>
          <div class="home-stage-pills">
            <div class="home-stage-pill s1"><strong>1. Symptomatic</strong>Pain &amp; stiffness calm</div>
            <div class="home-stage-pill s2"><strong>2. Stay Conservative</strong>Pain-free, still rebuilding</div>
            <div class="home-stage-pill s3"><strong>3. Peak Load</strong>Remodeled &amp; resilient</div>
          </div>
        </div>
      </section>

      <!-- Choose Your Experience (2 Role Cards) -->
      <section class="home-roles-grid">
        <button class="role-card" data-enter-role="clinician">
          <div class="role-card-head">
            <div class="role-icon-badge">${App.pxIcon('clinician')}</div>
            <span class="badge-soft teal">For New &amp; Student Physios</span>
          </div>
          <h2>Clinician View</h2>
          <p>
            Explore Cook &amp; Purdam tendon staging, 24-hour load-response rules, pain-location 70% rule-out maps, objective progression criteria, red flags, and 1-click printable patient handouts.
          </p>
          <div class="role-card-link">Open Clinician Workspace →</div>
        </button>

        <button class="role-card" data-enter-role="patient">
          <div class="role-card-head">
            <div class="role-icon-badge" style="background:#FDF1EC; border-color:#F3D3C7;">${App.pxIcon('patient')}</div>
            <span class="badge-soft amber">Zero Medical Jargon</span>
          </div>
          <h2>Patient View</h2>
          <p>
            Easy-to-follow recovery timelines in plain everyday language — see your “False Finish Line,” why gentle loading beats bed rest, and a simple 24-hour Traffic Light self-check.
          </p>
          <div class="role-card-link">Open Patient Guide →</div>
        </button>
      </section>

      <!-- Interactive Tools Hub -->
      <section class="home-features-grid">
        <button class="feature-tile" id="home-tile-guesswho">
          <div class="role-icon-badge" style="width:40px; height:40px;">${App.pxIcon('guesswho')}</div>
          <h3>Diagnostic “Guess Who?” Trainer</h3>
          <p>Start with a presenting region (e.g., Shoulder Pain), enter clinical tests (true-positive mode) &amp; subjective questions, narrow Ruled-In vs. Ruled-Out differentials, and build diagnostic efficiency with clinical pearls.</p>
        </button>

        <button class="feature-tile" id="home-tile-compare">
          <div class="role-icon-badge" style="width:40px; height:40px;">${App.pxIcon('compare')}</div>
          <h3>Compare Timelines Side-by-Side</h3>
          <p>Compare muscle strains, tendinopathies, and surgical grafts on one shared week ruler to see why conservative windows differ so much.</p>
        </button>

        <button class="feature-tile" id="home-tile-relapse">
          <div class="role-icon-badge" style="width:40px; height:40px; background:var(--symp-bg); border-color:var(--symp-border);">${App.pxIcon('flare')}</div>
          <h3>Boom-Bust Relapse Simulator</h3>
          <p>Show patients visually what happens when they stop rehab the week pain disappears — and how staying conservative prevents flare-ups.</p>
        </button>
      </section>

      <!-- Quick-Jump Condition Explorer (A-Z Bounded Vertical Scroll) -->
      <section class="card">
        <div class="section-header-bar" style="margin-bottom:4px;">
          <div>
            <h2 class="section-heading">Or Jump Straight Into a Condition (${App.PATHOLOGIES.length} A–Z)</h2>
            <p class="hero-tagline" style="margin-top:6px; font-size:13.5px;">
              Tendinopathies, acute injuries, neural, chronic, and vascular (physio-scope) conditions — sorted alphabetically.
            </p>
          </div>
          <button id="home-open-zebras" class="btn" style="border-style:dashed; border-color:#b97a1b; color:#7c4e0a; background:#fef8ec;">
            <span>Zebra Corner (6 Rare Masqueraders)</span>
          </button>
        </div>
        <div class="home-cond-scroll">
          <div class="home-cond-grid" style="margin-top:0;">
            ${getSortedPathologies()
              .map((p) => {
                const total = p.baseWeeks.symptomatic + p.baseWeeks.conservative + p.baseWeeks.remodeling;
                const iconKey = App.getRegionIconKey(p.region);
                const catBadge = getCategoryBadge(p.category);
                return `
                  <button class="home-cond-btn" data-jump-path="${p.id}">
                    <div style="display:flex; align-items:center; justify-content:space-between;">
                      <div class="path-icon-box">${App.pxIcon(iconKey)}</div>
                      <span class="pill-tag ${catBadge.cls}">${catBadge.label} · ~${total}w</span>
                    </div>
                    <div class="home-cond-name">${p.shortName}</div>
                    <div class="home-cond-sub">${p.region}</div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>
    `;

    // Bind Home Actions
    homeEl.querySelectorAll('[data-enter-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.getAttribute('data-enter-role');
        state.view = 'explorer';
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    homeEl.querySelectorAll('[data-jump-path]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.getAttribute('data-jump-path');
        const nextPath = getPathology(nextId);
        state.pathologyId = nextId;
        if (nextPath.supportsContinuum) state.stage = nextPath.defaultStage || 'dysrepair';
        state.selectedWeek = App.calculateTrajectory(nextPath, state).sympWks;
        state.view = 'explorer';
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const openGW = () => {
      openModal('modal-guesswho');
      renderGuessWhoModal();
    };
    document.getElementById('home-cta-guesswho').addEventListener('click', openGW);
    document.getElementById('home-tile-guesswho').addEventListener('click', openGW);

    document.getElementById('home-tile-compare').addEventListener('click', () => {
      openModal('modal-compare');
      renderCompareModal();
    });

    document.getElementById('home-tile-relapse').addEventListener('click', () => {
      state.showRelapse = true;
      state.view = 'explorer';
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const homeZebraBtn = document.getElementById('home-open-zebras');
    if (homeZebraBtn) {
      homeZebraBtn.addEventListener('click', () => {
        openModal('modal-zebras');
        renderZebrasModal();
      });
    }
  }

  // ---------- Quarantined Zebra Diagnoses Modal ----------
  function renderZebrasModal() {
    const body = document.getElementById('zebras-body');
    if (!body) return;
    body.innerHTML = `
      <div class="zebra-warning-banner">
        <strong>Clinical Reasoning Rule — “When you hear hoofbeats, think horses, not zebras.”</strong><br />
        These rare masqueraders are kept strictly separate from everyday pathologies so beginner physios don’t routinely chase exotic diagnoses. Use this reference only when a patient <strong>fails expected loading, shows red flags, or doesn’t match the classic mechanical pattern.</strong>
      </div>
      <div class="zebra-grid">
        ${App.ZEBRA_DIAGNOSES.map(
          (z) => `
          <div class="zebra-card">
            <h3>${z.name}</h3>
            <span class="zebra-masq">Masquerades as: ${z.masqueradesAs}</span>
            <div style="font-size:11.5px; color:var(--text-muted); font-weight:600;">${z.prevalence}</div>
            <ul class="insight-list" style="font-size:12.5px; margin-top:2px;">
              ${z.clinchers.map((c) => `<li>${c}</li>`).join('')}
            </ul>
            <div class="zebra-action">Action: ${z.action}</div>
          </div>
        `
        ).join('')}
      </div>
    `;
  }

  // ---------- Master Render ----------
  function renderAll() {
    const isHome = state.view === 'home';
    const isPatientExplorer = !isHome && state.mode === 'patient';
    const homeEl = document.getElementById('home-landing');
    const expEl = document.getElementById('explorer-shell');
    const navHomeBtn = document.getElementById('nav-home-btn');

    if (homeEl) homeEl.style.display = isHome ? 'flex' : 'none';
    if (expEl) expEl.style.display = isHome ? 'none' : 'grid';
    if (navHomeBtn) navHomeBtn.classList.toggle('is-active', isHome);

    // Simplify header tools in Patient View (hide Clinician-only Guess Who & Compare!)
    const gwBtn = document.getElementById('open-guesswho-btn');
    const cmpBtn = document.getElementById('open-compare-btn');
    const handBtn = document.getElementById('open-handout-btn');
    if (gwBtn) gwBtn.style.display = isPatientExplorer ? 'none' : 'inline-flex';
    if (cmpBtn) cmpBtn.style.display = isPatientExplorer ? 'none' : 'inline-flex';
    if (handBtn) {
      const labelSpan = handBtn.querySelector('span:last-child');
      if (labelSpan) labelSpan.textContent = isPatientExplorer ? 'Print / Save Plan' : 'Patient Handout';
    }

    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', !isHome && btn.getAttribute('data-mode') === state.mode);
    });

    if (isHome) {
      renderHomeLanding();
    } else {
      renderSidebar();
      renderMainStage();
    }
  }

  // ---------- Init ----------
  document.addEventListener('DOMContentLoaded', () => {
    hydrateStaticPixelIcons();

    // Home navigation (brand click or Home tab)
    const goHome = () => {
      state.view = 'home';
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    document.getElementById('brand-home-btn').addEventListener('click', goHome);
    document.getElementById('nav-home-btn').addEventListener('click', goHome);

    // Role mode toggle
    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.getAttribute('data-mode');
        state.view = 'explorer';
        renderAll();
      });
    });

    // Sidebar filter tabs
    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.filter = tab.getAttribute('data-filter');
        renderSidebar();
      });
    });

    // Sidebar search (live filter without rebuilding input)
    const searchEl = document.getElementById('sidebar-search');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderSidebar();
      });
    }

    // Zebra Corner button in sidebar
    const openZebrasBtn = document.getElementById('open-zebras-btn');
    if (openZebrasBtn) {
      openZebrasBtn.addEventListener('click', () => {
        openModal('modal-zebras');
        renderZebrasModal();
      });
    }

    // Header actions
    document.getElementById('open-guesswho-btn').addEventListener('click', () => {
      openModal('modal-guesswho');
      renderGuessWhoModal();
    });

    document.getElementById('open-compare-btn').addEventListener('click', () => {
      openModal('modal-compare');
      renderCompareModal();
    });

    document.getElementById('open-handout-btn').addEventListener('click', () => {
      openModal('modal-handout');
      renderHandoutModal();
    });

    // Close modals on X or backdrop click
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) closeAllModals();
      });
    });
    document.querySelectorAll('.icon-close').forEach((btn) => {
      btn.addEventListener('click', closeAllModals);
    });

    renderAll();
  });
})();
