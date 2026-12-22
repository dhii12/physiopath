/* ==========================================================================
   PhysioPath — Main Application Controller
   Dual-Mode (Clinician / Patient), Trajectory Simulator, Pain Maps & Guess Who
   ========================================================================== */

(function () {
  const App = window.PhysioApp;

  const state = {
    view: 'home', // 'home' | 'explorer'
    mode: 'clinician', // 'clinician' | 'patient'
    filter: 'all', // 'all' | 'tendinopathy' | 'acute' | 'neural' | 'chronic' | 'vascular'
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

    // Guess Who Game State
    gw: {
      secretId: null,
      hardMode: false,
      askedIds: [],
      eliminatedIds: [],
      log: [],
      status: 'playing', // 'playing' | 'won'
      wrongGuessName: null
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

  // Clinical aliases for Hard Mode typed answers
  const GW_ALIASES = {
    achilles: ['achilles', 'mid portion achilles', 'mid-portion achilles', 'midsubstance achilles', 'achilles tendinopathy', 'achilles tendinitis'],
    insertional_achilles: ['insertional achilles', 'insertional', 'achilles enthesis', 'retrocalcaneal', 'heel enthesis'],
    patellar: ['patellar', 'patellar tendinopathy', 'patellar tendon', 'jumper knee', 'jumpers knee', "jumper's knee"],
    pfp: ['pfp', 'patellofemoral', 'patellofemoral pain', 'runner knee', 'runners knee', "runner's knee"],
    tennis_elbow: ['tennis elbow', 'lateral epicondylalgia', 'lateral epicondylitis', 'ecrb', 'elbow enthesis'],
    radial_tunnel: ['radial tunnel', 'radial tunnel syndrome', 'pin', 'posterior interosseous', 'radial nerve'],
    rotator_cuff: ['rotator cuff', 'rcrsp', 'supraspinatus', 'shoulder tendinopathy', 'subacromial'],
    frozen_shoulder: ['frozen shoulder', 'adhesive capsulitis', 'capsulitis'],
    gluteal: ['gluteal', 'gluteal tendinopathy', 'gtps', 'greater trochanteric', 'glute med', 'trochanteric'],
    hip_oa: ['hip oa', 'hip osteoarthritis', 'osteoarthritis', 'fai', 'hip joint', 'femoroacetabular'],
    plantar: ['plantar', 'plantar fasciopathy', 'plantar fasciitis', 'heel spur'],
    ankle_sprain: ['ankle sprain', 'lateral ankle', 'lateral ankle sprain', 'atfl', 'inversion sprain'],
    high_ankle: ['high ankle', 'high ankle sprain', 'syndesmosis', 'syndesmotic'],
    hamstring: ['hamstring', 'hamstring strain', 'hamstring tear', 'biceps femoris'],
    acl: ['acl', 'acl tear', 'acl reconstruction', 'anterior cruciate'],
    lumbar_disc: ['lumbar disc', 'disc herniation', 'sciatica', 'radiculopathy', 'slipped disc', 'herniated disc', 'lumbar radiculopathy']
  };

  function matchesHardModeGuess(input, secretId) {
    const clean = (input || '').toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim();
    if (!clean || clean.length < 3) return false;
    const aliases = GW_ALIASES[secretId] || [];
    return aliases.some((a) => clean === a || clean.includes(a) || (clean.length >= 5 && a.includes(clean)));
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

  // ---------- Sidebar Rendering (Alphabetical A-Z inside bounded vertical scroll) ----------
  function renderSidebar() {
    const listEl = document.getElementById('pathology-list');
    const q = (state.searchQuery || '').toLowerCase().trim();
    const items = getSortedPathologies().filter((p) => {
      if (state.filter !== 'all' && p.category !== state.filter) return false;
      if (q) {
        const hay = `${p.name} ${p.shortName} ${p.region} ${p.category} ${PATIENT_NAMES[p.id] || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (items.length === 0) {
      listEl.innerHTML = `<div style="padding:14px 10px; font-size:12.5px; color:var(--text-muted); text-align:center;">No matching conditions. Try another keyword or switch filter to All.</div>`;
    } else {
      listEl.innerHTML = items
        .map((p) => {
          const isActive = p.id === state.pathologyId;
          const total = p.baseWeeks.symptomatic + p.baseWeeks.conservative + p.baseWeeks.remodeling;
          const iconKey = App.getRegionIconKey(p.region);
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
      zebraBtn.style.display = state.mode === 'patient' ? 'none' : 'flex';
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
        state.selectedWeek = traj.sympWks; // Land right on the "pain-free trap" milestone!
        renderAll();
      });
    });

    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('data-filter') === state.filter);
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

    const displayTitle = isPatient ? PATIENT_NAMES[p.id] || p.name : p.name;

    stageEl.innerHTML = `
      <!-- 1. HERO HEADER, KPI STRIP & TRAJECTORY MODIFIERS -->
      <section class="card">
        <div class="hero-header">
          <div>
            <div class="hero-badges">
              <span class="badge-soft teal">${p.region}</span>
              ${
                isPatient
                  ? `<span class="badge-soft">Medical name: ${p.name}</span>`
                  : `<span class="badge-soft">${p.category === 'tendinopathy' ? 'Tendinopathy' : 'Acute / Structural'}</span>
                     <span class="badge-soft amber">Early-Return Relapse Risk: ${p.relapseRiskLevel}</span>`
              }
            </div>
            <h1 class="hero-title">${displayTitle}</h1>
            <p class="hero-tagline">${isPatient ? p.taglinePatient : p.taglineClinician}</p>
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
        <div style="margin-top:12px;">
          <label class="ctrl-label" style="display:block; font-size:12px; font-weight:700; color:var(--text-secondary); margin-bottom:7px;">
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
        <h2 class="section-heading">
          ${isPatient ? 'Your 3-Stage Recovery Roadmap' : 'Phase-by-Phase Loading & Progression Criteria'}
        </h2>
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
                    <div><strong>Allowed:</strong> ${ph.allowed}</div>
                    <div style="margin-top:5px;"><strong>Avoid:</strong> ${ph.avoid}</div>
                    <div style="margin-top:5px; color:var(--teal-800);"><strong>Progress when:</strong> ${ph.criteria}</div>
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
        <div class="hero-header" style="margin-bottom:4px;">
          <div>
            <h2 class="section-heading">
              ${isPatient ? 'Where You’ll Usually Feel It' : 'Pain Location, Referral Pattern & 70% Rule-Out Map'}
            </h2>
            <p class="hero-tagline" style="margin-top:4px; font-size:13.5px;">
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
        <h2 class="section-heading" style="margin-bottom:14px;">
          ${isPatient ? 'Understanding Your Recovery & Self-Monitoring' : 'Beginner Physio Clinical Reasoning, Pearls & Red Flags'}
        </h2>
        ${
          isPatient
            ? `
          <div class="insights-grid">
            <div class="insight-box analogy">
              <h4>${p.analogyTitle}</h4>
              <p style="margin:0; font-size:14px; color:var(--text-primary);">${p.analogyPatient}</p>
            </div>
            <div class="insight-box">
              <h4>Your 24-Hour Traffic Light Check</h4>
              <div class="traffic-lights">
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
        `
            : `
          <div class="insights-grid">
            <div class="insight-box">
              <h4>Why Stay Conservative After Pain Resolves?</h4>
              <p style="margin:0 0 12px; font-size:13.5px; color:var(--text-secondary);">${p.whyConservativeClinician}</p>
              <h4 style="margin-top:12px;">Beginner Physio Pearls &amp; Pitfalls</h4>
              <ul class="insight-list">
                ${p.clinicianPearls.map((c) => `<li>${c}</li>`).join('')}
              </ul>
            </div>
            <div class="insight-box red-flags">
              <h4>Red Flags &amp; When to Refer</h4>
              <ul class="insight-list" style="color:var(--danger-fg);">
                ${p.redFlags.map((r) => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          </div>
        `
        }
      </section>
    `;

    // 60fps in-place update when dragging slider or scrubbing chart (NO DOM rebuild!)
    const updateScrubberLive = (week) => {
      state.selectedWeek = week;
      const m = App.sampleWeekMetrics(week, traj);
      const chartContainer = document.getElementById('chart-container');
      App.updateChartScrubber(chartContainer, week);

      const wkLbl = document.getElementById('scrubber-wk-label');
      const vasEl = document.getElementById('scrubber-vas-val');
      const capEl = document.getElementById('scrubber-cap-val');
      const phaseNote = document.getElementById('scrubber-phase-note');
      const sliderEl = document.getElementById('week-scrubber');

      if (sliderEl && Math.abs(parseFloat(sliderEl.value) - week) > 0.05) {
        sliderEl.value = week;
      }
      if (wkLbl) wkLbl.textContent = `Week ${fmtWks(m.week)} / ${fmtWks(traj.totalWks)}`;
      if (vasEl) vasEl.textContent = isPatient ? `${painWords(m.vas)} (${m.vas}/10)` : `${m.vas} / 10`;
      if (capEl) capEl.textContent = `${m.capacity}%${isPatient ? ' strong' : ''}`;
      if (phaseNote) {
        const msg =
          m.phaseIndex === 0
            ? isPatient
              ? 'Focus on calming symptoms while keeping gentle strength moving.'
              : 'Modulate irritability; monitor 24h pain response (≤ 3/10).'
            : m.phaseIndex === 1
            ? isPatient
              ? 'Pain is low, but tissue is still rebuilding — stay conservative and keep loading!'
              : 'High-risk asymptomatic window! Bridge the capacity gap before returning to peak load.'
            : isPatient
            ? 'Gradually return to full speed, power, and sport with maintenance strength.'
            : 'Reintroduce high-velocity/energy-storage loads and objective RTS criteria.';
        phaseNote.innerHTML = `<strong style="color:var(--text-primary);">${m.phaseLabel}:</strong> ${msg}`;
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

    stageEl.querySelectorAll('.pain-hotspot').forEach((g) => {
      g.addEventListener('click', () => {
        state.activeHotspotId = g.getAttribute('data-hotspot-id');
        renderMainStage();
      });
    });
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

  // ---------- "Guess Who?" Pathology Rule-Out Game ----------
  function startGuessWhoGame() {
    const cases = App.GUESS_WHO_CASES;
    const pick = cases[Math.floor(Math.random() * cases.length)];
    state.gw = {
      secretId: pick.id,
      hardMode: state.gw.hardMode,
      askedIds: [],
      eliminatedIds: [],
      log: [],
      status: 'playing',
      wrongGuessName: null
    };
    renderGuessWhoModal();
  }

  function renderGuessWhoModal() {
    const body = document.getElementById('guesswho-body');
    const gw = state.gw;
    if (!gw.secretId) {
      startGuessWhoGame();
      return;
    }

    const secret = App.GUESS_WHO_CASES.find((c) => c.id === gw.secretId);
    const remainingCount = App.GUESS_WHO_CASES.length - gw.eliminatedIds.length;
    const mysteryArt =
      gw.status === 'won'
        ? App.GUESS_WHO_ART[secret.id] || App.GUESS_WHO_ART.mystery
        : App.GUESS_WHO_ART.mystery;

    let resultBanner = '';
    if (gw.status === 'won') {
      const targetTimeline = getPathology(secret.timelineId || secret.id);
      resultBanner = `
        <div class="gw-banner-result win">
          <strong>Spot-on Diagnosis: ${secret.name}!</strong> You nailed it in <strong>${gw.askedIds.length}</strong> question${gw.askedIds.length === 1 ? '' : 's'}${gw.hardMode ? ' (Hard Mode!)' : ''}.
          <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
            <button id="gw-jump-timeline" class="btn btn-primary">Open ${targetTimeline.shortName} Recovery Timeline →</button>
            <button id="gw-new-round" class="btn">Play Another Case</button>
          </div>
        </div>
      `;
    } else if (gw.wrongGuessName) {
      resultBanner = `
        <div class="gw-banner-result wrong">
          Not <strong>${gw.wrongGuessName}</strong>${gw.hardMode ? ' — check the remaining board and ask another high-yield question!' : ' — we’ve flipped it down! Ask another high-yield question.'}
        </div>
      `;
    }

    const hardModeFormHTML =
      gw.hardMode && gw.status !== 'won'
        ? `
        <form id="gw-hard-form" class="gw-hard-form">
          <div style="font-size:12.5px; font-weight:700; color:var(--cons-fg);">Hard Mode — Type Diagnosis:</div>
          <input id="gw-hard-input" class="gw-hard-input" type="text" placeholder="e.g., Insertional Achilles, PFP, Frozen Shoulder, Radial Tunnel..." autocomplete="off" />
          <button type="submit" class="btn btn-primary">Submit Diagnosis</button>
        </form>
      `
        : '';

    body.innerHTML = `
      <div class="gw-mode-bar">
        <div class="seg-control" style="max-width:340px;">
          <button class="seg-btn ${!gw.hardMode ? 'is-active' : ''}" data-gw-mode="normal">Normal (Click Card)</button>
          <button class="seg-btn ${gw.hardMode ? 'is-active' : ''}" data-gw-mode="hard">Hard Mode (Type Answer)</button>
        </div>
        <div class="gw-stats">
          <span class="badge-soft" style="background:var(--bg-subtle);">Remaining: ${remainingCount}/${App.GUESS_WHO_CASES.length}</span>
          <span class="badge-soft" style="background:var(--bg-subtle);">Questions: ${gw.askedIds.length}</span>
          <button id="gw-reset-btn" class="btn" style="padding:5px 10px; font-size:12px;">New Case</button>
        </div>
      </div>

      <div class="gw-top-bar">
        <div class="gw-mystery-frame" title="${gw.status === 'won' ? secret.name : 'Mystery Patient'}">
          ${mysteryArt}
        </div>
        <div class="gw-clue">
          <span style="font-size:11px; text-transform:uppercase; letter-spacing:0.05em; display:block; opacity:0.8;">Mystery Patient Vignette</span>
          “${secret.clue}”
        </div>
      </div>

      ${resultBanner}
      ${hardModeFormHTML}

      <div class="gw-layout">
        <div>
          <h3 style="margin:0 0 10px; font-size:13.5px; font-weight:700; color:var(--text-secondary);">
            1. Differential Board (${App.GUESS_WHO_CASES.length} Pathologies) — ${gw.hardMode ? 'Visual Reference (Type Answer Above)' : 'Click a Card to Diagnose!'}
          </h3>
          <div class="gw-board">
            ${App.GUESS_WHO_CASES.map((c) => {
              const elim = gw.eliminatedIds.includes(c.id);
              const isWin = gw.status === 'won' && c.id === secret.id;
              const art = App.GUESS_WHO_ART[c.id] || App.GUESS_WHO_ART.mystery;
              return `
                <button class="gw-card ${elim ? 'is-eliminated' : ''} ${isWin ? 'is-winner' : ''}" data-gw-guess="${c.id}" ${elim || gw.status === 'won' || gw.hardMode ? 'disabled' : ''}>
                  <div class="gw-card-art">${art}</div>
                  <span class="gw-card-name">${c.name}</span>
                  <span class="pill-tag ${c.isTendon ? 'tendon' : 'acute'}" style="font-size:9.5px;">${c.region}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${
            gw.log.length > 0
              ? `
            <div class="gw-log">
              <div style="font-size:12px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Rule-Out Log</div>
              ${gw.log
                .map(
                  (entry) => `
                  <div class="gw-log-item">
                    <strong>Q: ${entry.qText}</strong><br />
                    <span>${entry.answer}</span> · <strong style="color:var(--teal-800);">Ruled out ${entry.ruledOut}</strong>
                    <div style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">Pearl: ${entry.pearl}</div>
                  </div>
                `
                )
                .join('')}
            </div>
          `
              : ''
          }
        </div>

        <div>
          <h3 style="margin:0 0 10px; font-size:13.5px; font-weight:700; color:var(--text-secondary);">
            2. Ask a High-Yield Rule-Out Question
          </h3>
          <div class="gw-q-list" style="max-height:460px;">
            ${App.GUESS_WHO_QUESTIONS.map((q) => {
              const asked = gw.askedIds.includes(q.id);
              return `
                <button class="gw-q-btn" data-gw-q="${q.id}" ${asked || gw.status === 'won' ? 'disabled' : ''}>
                  <div class="gw-q-cat">${q.category} ${asked ? '· Asked ✓' : ''}</div>
                  <div class="gw-q-text">${q.text}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    // Bind Mode Toggle (Normal vs Hard Mode)
    body.querySelectorAll('[data-gw-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gw.hardMode = btn.getAttribute('data-gw-mode') === 'hard';
        gw.wrongGuessName = null;
        renderGuessWhoModal();
      });
    });

    // Bind Hard Mode typed diagnosis form
    const hardForm = document.getElementById('gw-hard-form');
    if (hardForm) {
      hardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputEl = document.getElementById('gw-hard-input');
        const val = (inputEl && inputEl.value || '').trim();
        if (!val) return;
        if (matchesHardModeGuess(val, secret.id)) {
          gw.status = 'won';
          gw.wrongGuessName = null;
          gw.eliminatedIds = App.GUESS_WHO_CASES.filter((c) => c.id !== secret.id).map((c) => c.id);
        } else {
          gw.wrongGuessName = `“${val}”`;
        }
        renderGuessWhoModal();
      });
    }

    // Bind Guess Who actions
    document.getElementById('gw-reset-btn').addEventListener('click', startGuessWhoGame);

    const newRoundBtn = document.getElementById('gw-new-round');
    if (newRoundBtn) newRoundBtn.addEventListener('click', startGuessWhoGame);

    const jumpBtn = document.getElementById('gw-jump-timeline');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        const targetId = secret.timelineId || secret.id;
        state.pathologyId = targetId;
        const nextP = getPathology(targetId);
        if (nextP.supportsContinuum) state.stage = nextP.defaultStage || 'dysrepair';
        state.selectedWeek = App.calculateTrajectory(nextP, state).sympWks;
        closeAllModals();
        renderAll();
      });
    }

    body.querySelectorAll('[data-gw-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-gw-q');
        const q = App.GUESS_WHO_QUESTIONS.find((x) => x.id === qId);
        if (!q || gw.askedIds.includes(qId)) return;

        gw.askedIds.push(qId);
        gw.wrongGuessName = null;
        const secretVal = !!secret[q.attr];
        let ruledOut = 0;

        App.GUESS_WHO_CASES.forEach((c) => {
          if (!gw.eliminatedIds.includes(c.id) && !!c[q.attr] !== secretVal) {
            gw.eliminatedIds.push(c.id);
            ruledOut++;
          }
        });

        gw.log.unshift({
          qText: q.text,
          answer: secretVal ? q.yesAnswer : q.noAnswer,
          ruledOut,
          pearl: q.pearl
        });
        renderGuessWhoModal();
      });
    });

    body.querySelectorAll('[data-gw-guess]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const guessId = btn.getAttribute('data-gw-guess');
        if (guessId === secret.id) {
          gw.status = 'won';
          gw.wrongGuessName = null;
          // Eliminate all others visually
          gw.eliminatedIds = App.GUESS_WHO_CASES.filter((c) => c.id !== secret.id).map((c) => c.id);
        } else {
          const guessed = App.GUESS_WHO_CASES.find((c) => c.id === guessId);
          gw.wrongGuessName = guessed ? guessed.name : 'that condition';
          if (!gw.eliminatedIds.includes(guessId)) gw.eliminatedIds.push(guessId);
        }
        renderGuessWhoModal();
      });
    });
  }

  // ---------- Printable Patient Take-Home Summary Modal ----------
  function renderHandoutModal() {
    const p = getPathology();
    const traj = App.calculateTrajectory(p, state);
    const body = document.getElementById('handout-body');
    const friendlyTitle = PATIENT_NAMES[p.id] || p.name;
    const todayStr = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    const painMap = App.PAIN_MAPS[p.id];

    body.innerHTML = `
      <div class="no-print handout-toolbar">
        <div style="display:flex; gap:10px; flex-wrap:wrap; flex:1;">
          <input id="handout-patient-name" class="gw-hard-input" style="min-width:170px; padding:7px 10px; font-size:13px;" type="text" placeholder="Patient name (optional)" />
          <input id="handout-physio-note" class="gw-hard-input" style="min-width:220px; padding:7px 10px; font-size:13px;" type="text" placeholder="Custom physio note / exercises (optional)" />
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
              PhysioPath · Patient Take-Home Recovery Sheet
            </div>
            <h3 style="margin:3px 0 2px; font-family:var(--font-serif); font-size:24px; color:var(--text-primary);">${friendlyTitle}</h3>
            <div style="font-size:12.5px; color:var(--text-muted);">Clinical name: ${p.name} · ${p.region}</div>
          </div>
          <div style="text-align:right; font-size:12.5px; color:var(--text-secondary);">
            <div><strong>Patient:</strong> <span id="sheet-patient-name">________________</span></div>
            <div><strong>Date:</strong> ${todayStr}</div>
          </div>
        </div>

        <!-- 4 Plain-English Timeline Numbers -->
        <div class="kpi-grid" style="margin-top:0; margin-bottom:14px;">
          <div class="kpi-card symp">
            <div class="kpi-label">Step 1 · Sore &amp; Stiff</div>
            <div class="kpi-value">Wks 0–${fmtWks(traj.sympWks)}</div>
            <div class="kpi-sub">Pain gradually settles</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">False Finish Line</div>
            <div class="kpi-value">~Wk ${fmtWks(traj.sympWks)}</div>
            <div class="kpi-sub">Only ~${traj.capAtPainFree}% rebuilt!</div>
          </div>
          <div class="kpi-card cons">
            <div class="kpi-label">Step 2 · Play It Safe</div>
            <div class="kpi-value">+${fmtWks(traj.consWks)} wks</div>
            <div class="kpi-sub">Stay steady to Wk ${fmtWks(traj.consEndWks)}</div>
          </div>
          <div class="kpi-card rem">
            <div class="kpi-label">Step 3 · Back to 100%</div>
            <div class="kpi-value">${fmtWks(traj.totalWks)} wks</div>
            <div class="kpi-sub">Full strength &amp; sport</div>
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
              <div><strong style="color:var(--cons-fg);">● Amber (4–5/10):</strong> Hold steady — don’t add load yet.</div>
              <div><strong style="color:var(--danger-fg);">● Red (6+/10 or worse next AM):</strong> Dial back 20–30%.</div>
            </div>
            ${painMap ? `<div style="margin-top:7px; padding-top:6px; border-top:1px dashed var(--border-med); font-size:11.5px; color:var(--text-secondary);"><strong>Typical spot:</strong> ${painMap.primaryZone.label}</div>` : ''}
          </div>
        </div>

        <!-- 3-Stage Do / Avoid Roadmap -->
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-bottom:14px;">
          ${p.phases
            .map(
              (ph, idx) => `
              <div style="border:1px solid var(--border-light); border-radius:10px; padding:10px 11px; font-size:12px; background:var(--bg-canvas);">
                <strong style="color:var(--teal-800); display:block; margin-bottom:4px;">Stage ${idx + 1}: ${ph.patientTitle}</strong>
                <div style="margin-bottom:4px;"><strong>Do:</strong> ${ph.allowed}</div>
                <div><strong>Avoid:</strong> ${ph.avoid}</div>
              </div>
            `
            )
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
          <h3>Pathology “Guess Who?” Game</h3>
          <p>Practice asking high-yield location &amp; behavior questions across 16 clinical differentials — includes Normal &amp; Hard Mode (type your diagnosis).</p>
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
        <div class="hero-header" style="margin-bottom:4px;">
          <div>
            <h2 class="section-heading">Or Jump Straight Into a Condition (${App.PATHOLOGIES.length} A–Z)</h2>
            <p class="hero-tagline" style="margin-top:3px; font-size:13.5px;">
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
    const homeEl = document.getElementById('home-landing');
    const expEl = document.getElementById('explorer-shell');
    const navHomeBtn = document.getElementById('nav-home-btn');

    if (homeEl) homeEl.style.display = isHome ? 'flex' : 'none';
    if (expEl) expEl.style.display = isHome ? 'none' : 'grid';
    if (navHomeBtn) navHomeBtn.classList.toggle('is-active', isHome);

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
