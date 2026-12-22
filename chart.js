/* ==========================================================================
   PhysioPath — Interactive SVG Recovery Trajectory Chart & Pain-Zone Diagrams
   ========================================================================== */

window.PhysioApp = window.PhysioApp || {};

/**
 * Renders the hero Pain vs. True Tissue Capacity trajectory SVG chart
 */
window.PhysioApp.renderTrajectoryChart = function (container, traj, options) {
  const {
    selectedWeek,
    showRelapse,
    mode,
    onSelectWeek
  } = options;

  const W = 780;
  const H = 330;
  const pad = { top: 44, right: 34, bottom: 48, left: 52 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const { sympWks, consWks, consEndWks, totalWks, capAtPainFree } = traj;

  const xScale = (w) => pad.left + (w / totalWks) * plotW;
  const yScale = (val) => pad.top + plotH - (val / 100) * plotH;

  // Build smooth sampled paths
  const steps = 90;
  const painPts = [];
  const capPts = [];
  const relapsePainPts = [];
  const relapseCapPts = [];

  for (let i = 0; i <= steps; i++) {
    const w = (i / steps) * totalWks;
    const m = window.PhysioApp.sampleWeekMetrics(w, traj);
    const x = xScale(w);
    painPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yScale(m.pain).toFixed(1)}`);
    capPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yScale(m.capacity).toFixed(1)}`);
    relapsePainPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yScale(m.relapsePain).toFixed(1)}`);
    relapseCapPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yScale(m.relapseCapacity).toFixed(1)}`);
  }

  // Coordinates for the visual "BOOM! Load Spike > Tissue Capacity" callout arrow
  const boomWk = Math.min(totalWks - 1, sympWks + Math.min(1.4, traj.consWks * 0.25));
  const boomM = window.PhysioApp.sampleWeekMetrics(boomWk, traj);
  const boomX = xScale(boomWk);
  const boomCapY = yScale(boomM.capacity);
  const boomLoadY = yScale(90); // Sudden jump to ~90% full sport/activity load!
  const bustWk = Math.min(totalWks - 1, sympWks + Math.min(3.1, traj.consWks * 0.55));
  const bustM = window.PhysioApp.sampleWeekMetrics(bustWk, traj);
  const bustX = xScale(bustWk);
  const bustY = yScale(bustM.relapsePain);

  const capAreaPath =
    capPts.join(' ') +
    ` L ${xScale(totalWks).toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${pad.left.toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`;

  // X-axis tick interval
  const tickStep = totalWks <= 12 ? 2 : totalWks <= 26 ? 4 : totalWks <= 40 ? 6 : 8;
  const xTicks = [];
  for (let w = 0; w <= totalWks; w += tickStep) {
    xTicks.push(w);
  }
  if (xTicks[xTicks.length - 1] < totalWks - tickStep * 0.4) {
    xTicks.push(Math.round(totalWks));
  }

  // Band coordinates
  const x0 = xScale(0);
  const xSymp = xScale(sympWks);
  const xCons = xScale(consEndWks);
  const xEnd = xScale(totalWks);

  // Selected week marker
  const curW = Math.max(0, Math.min(totalWks, selectedWeek));
  const curM = window.PhysioApp.sampleWeekMetrics(curW, traj);
  const curX = xScale(curW);

  const sympLabel = mode === 'patient' ? 'Symptomatic' : 'Phase 1: Symptomatic';
  const consLabel = mode === 'patient' ? `Stay Conservative (+${consWks}w)` : `Conservative Buffer (+${consWks}w)`;
  const remLabel = mode === 'patient' ? 'Full Recovery' : 'Remodeling / Peak';

  const svgHTML = `
    <svg id="trajectory-svg" viewBox="0 0 ${W} ${H}" class="trajectory-svg" role="img" aria-label="Recovery trajectory showing pain resolution versus true tissue capacity over weeks">
      <defs>
        <linearGradient id="capGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0F766E" stop-opacity="0.18" />
          <stop offset="100%" stop-color="#0F766E" stop-opacity="0.01" />
        </linearGradient>
        <pattern id="diagHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#D99B26" stroke-width="1.2" stroke-opacity="0.18" />
        </pattern>
      </defs>

      <!-- Phase Background Bands -->
      <rect x="${x0}" y="${pad.top}" width="${Math.max(0, xSymp - x0)}" height="${plotH}" fill="#FDF1EC" rx="4" />
      <rect x="${xSymp}" y="${pad.top}" width="${Math.max(0, xCons - xSymp)}" height="${plotH}" fill="#FEF8EC" />
      <rect x="${xSymp}" y="${pad.top}" width="${Math.max(0, xCons - xSymp)}" height="${plotH}" fill="url(#diagHatch)" />
      <rect x="${xCons}" y="${pad.top}" width="${Math.max(0, xEnd - xCons)}" height="${plotH}" fill="#ECF7F2" rx="4" />

      <!-- Phase Top Labels -->
      <text x="${(x0 + xSymp) / 2}" y="${pad.top - 12}" text-anchor="middle" class="svg-phase-label svg-phase-symp">${sympLabel}</text>
      <text x="${(xSymp + xCons) / 2}" y="${pad.top - 12}" text-anchor="middle" class="svg-phase-label svg-phase-cons">${consLabel}</text>
      <text x="${(xCons + xEnd) / 2}" y="${pad.top - 12}" text-anchor="middle" class="svg-phase-label svg-phase-rem">${remLabel}</text>

      <!-- Horizontal Grid Lines -->
      ${[0, 25, 50, 75, 100]
        .map((v) => {
          const y = yScale(v);
          return `
            <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#DCE3DF" stroke-width="1" stroke-dasharray="${v === 0 ? '0' : '3 4'}" />
            <text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" class="svg-axis-text">${v}%</text>
          `;
        })
        .join('')}

      <!-- Phase Divider Dashed Lines -->
      <line x1="${xSymp}" y1="${pad.top}" x2="${xSymp}" y2="${pad.top + plotH}" stroke="#C86D51" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.65" />
      <line x1="${xCons}" y1="${pad.top}" x2="${xCons}" y2="${pad.top + plotH}" stroke="#1F7A5A" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.65" />

      <!-- Tissue Capacity Area + Line -->
      <path d="${capAreaPath}" fill="url(#capGrad)" />
      <path d="${capPts.join(' ')}" fill="none" stroke="#0F766E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Pain / Symptom Line -->
      <path d="${painPts.join(' ')}" fill="none" stroke="#C86D51" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Relapse Overlay (when Boom-Bust Simulator is ON) -->
      ${
        showRelapse
          ? `
        <!-- 1. Stalled / Dipped Tissue Capacity (dashed teal) -->
        <path d="${relapseCapPts.join(' ')}" fill="none" stroke="#0F766E" stroke-width="2" stroke-dasharray="5 5" opacity="0.65" />

        <!-- 2. Red Pain Flare-Up Rebound (dashed crimson) -->
        <path d="${relapsePainPts.join(' ')}" fill="none" stroke="#DC2626" stroke-width="2.8" stroke-dasharray="7 4" stroke-linecap="round" />

        <!-- 3. Visual "BOOM" Overload Spike Shooting ABOVE Tissue Capacity! -->
        <rect x="${boomX - 10}" y="${boomLoadY}" width="20" height="${Math.max(10, boomCapY - boomLoadY)}" rx="4" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="3 2" />
        <line x1="${boomX}" y1="${boomCapY}" x2="${boomX}" y2="${boomLoadY + 6}" stroke="#DC2626" stroke-width="2.4" />
        <polygon points="${boomX},${boomLoadY} ${boomX - 5},${boomLoadY + 9} ${boomX + 5},${boomLoadY + 9}" fill="#DC2626" />

        <!-- Callout 1: BOOM (Load > Capacity) -->
        <g transform="translate(${Math.min(W - pad.right - 165, boomX + 14)}, ${boomLoadY + 12})">
          <rect x="0" y="-12" width="158" height="28" rx="6" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.2" />
          <text x="8" y="-1" class="svg-relapse-badge">1. BOOM: Activity ~90%</text>
          <text x="8" y="11" style="font-size:9.5px; font-weight:600; fill:#991B1B;">Exceeds ~${boomM.capacity}% tissue capacity!</text>
        </g>

        <!-- Callout 2: BUST (Pain Spikes Back Up) -->
        <g transform="translate(${Math.min(W - pad.right - 146, Math.max(pad.left + 8, bustX + 20))}, ${Math.max(boomLoadY + 46, bustY + 8)})">
          <rect x="0" y="-12" width="142" height="28" rx="6" fill="#FFFFFF" fill-opacity="0.95" stroke="#FCA5A5" stroke-width="1.2" />
          <text x="8" y="-1" class="svg-relapse-badge">2. BUST: Flare-Up!</text>
          <text x="8" y="11" style="font-size:9.5px; font-weight:600; fill:#7F1D1D;">Pain rebounds &amp; healing stalls</text>
        </g>
      `
          : ''
      }

      <!-- Pain-Free Trap Annotation (Gap between pain relief and true tissue capacity) -->
      <line x1="${xSymp}" y1="${yScale(12)}" x2="${xSymp}" y2="${yScale(capAtPainFree)}" stroke="#B97A1B" stroke-width="2" />
      <circle cx="${xSymp}" cy="${yScale(10)}" r="4.5" fill="#FFFFFF" stroke="#C86D51" stroke-width="2.5" />
      <circle cx="${xSymp}" cy="${yScale(capAtPainFree)}" r="4.5" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5" />
      <g transform="translate(${Math.min(xCons - 12, xSymp + 10)}, ${yScale((10 + capAtPainFree) / 2)})">
        <rect x="0" y="-13" width="128" height="26" rx="6" fill="#FFFFFF" fill-opacity="0.92" stroke="#F5DFAF" stroke-width="1.2" />
        <text x="8" y="-1" class="svg-gap-title">Pain fades (~Wk ${sympWks})</text>
        <text x="8" y="10" class="svg-gap-sub">Tissue only ~${capAtPainFree}% ready</text>
      </g>

      <!-- X-Axis Ticks & Label -->
      ${xTicks
        .map((w) => {
          const x = xScale(w);
          return `
            <line x1="${x}" y1="${pad.top + plotH}" x2="${x}" y2="${pad.top + plotH + 5}" stroke="#94A39B" stroke-width="1" />
            <text x="${x}" y="${pad.top + plotH + 20}" text-anchor="middle" class="svg-axis-text">Wk ${w}</text>
          `;
        })
        .join('')}
      <text x="${pad.left + plotW / 2}" y="${H - 8}" text-anchor="middle" class="svg-axis-caption">Recovery Timeline (Weeks) — Click or drag anywhere to inspect</text>
      <text x="16" y="${pad.top + plotH / 2}" text-anchor="middle" transform="rotate(-90 16 ${pad.top + plotH / 2})" class="svg-axis-caption">Capacity &amp; Pain (%)</text>

      <!-- Interactive Scrubber Line & Active Dots -->
      <line id="scrubber-line" x1="${curX}" y1="${pad.top}" x2="${curX}" y2="${pad.top + plotH}" stroke="#1E293B" stroke-width="1.6" opacity="0.75" />
      <circle id="scrubber-dot-cap" cx="${curX}" cy="${yScale(curM.capacity)}" r="6" fill="#0F766E" stroke="#FFFFFF" stroke-width="2.5" />
      <circle id="scrubber-dot-pain" cx="${curX}" cy="${yScale(curM.pain)}" r="5.5" fill="#C86D51" stroke="#FFFFFF" stroke-width="2.5" />
      ${
        showRelapse
          ? `<circle id="scrubber-dot-relapse" cx="${curX}" cy="${yScale(curM.relapsePain)}" r="5" fill="#DC2626" stroke="#FFFFFF" stroke-width="2" />`
          : ''
      }

      <!-- Transparent Hit Layer for Click/Drag Scrubbing -->
      <rect id="chart-hit-area" x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}" fill="transparent" style="cursor: crosshair;" />
    </svg>
  `;

  container.innerHTML = svgHTML;

  // Save geometry on container for 60fps zero-rebuild scrubber updates
  container._chartMeta = { W, H, pad, plotW, plotH, totalWks, traj, showRelapse };

  // Bind click & pointer-drag scrubbing
  const svgEl = container.querySelector('#trajectory-svg');
  const hitArea = container.querySelector('#chart-hit-area');
  if (!svgEl || !hitArea || !onSelectWeek) return;

  let dragging = false;
  const pickWeekFromEvent = (evt) => {
    const rect = svgEl.getBoundingClientRect();
    const scaleX = W / rect.width;
    const svgX = (evt.clientX - rect.left) * scaleX;
    const ratio = Math.max(0, Math.min(1, (svgX - pad.left) / plotW));
    const week = Math.round(ratio * totalWks * 2) / 2;
    onSelectWeek(week);
  };

  hitArea.addEventListener('pointerdown', (e) => {
    dragging = true;
    hitArea.setPointerCapture(e.pointerId);
    pickWeekFromEvent(e);
  });
  hitArea.addEventListener('pointermove', (e) => {
    if (dragging) pickWeekFromEvent(e);
  });
  hitArea.addEventListener('pointerup', () => {
    dragging = false;
  });
};

/**
 * 60fps in-place SVG cursor update (no DOM rebuild during slider drag!)
 */
window.PhysioApp.updateChartScrubber = function (container, week) {
  const meta = container && container._chartMeta;
  if (!meta) return;
  const { pad, plotW, plotH, totalWks, traj } = meta;
  const curW = Math.max(0, Math.min(totalWks, week));
  const curM = window.PhysioApp.sampleWeekMetrics(curW, traj);
  const curX = pad.left + (curW / totalWks) * plotW;
  const yScale = (val) => pad.top + plotH - (val / 100) * plotH;

  const line = container.querySelector('#scrubber-line');
  const dotCap = container.querySelector('#scrubber-dot-cap');
  const dotPain = container.querySelector('#scrubber-dot-pain');
  const dotRel = container.querySelector('#scrubber-dot-relapse');

  if (line) {
    line.setAttribute('x1', curX);
    line.setAttribute('x2', curX);
  }
  if (dotCap) {
    dotCap.setAttribute('cx', curX);
    dotCap.setAttribute('cy', yScale(curM.capacity));
  }
  if (dotPain) {
    dotPain.setAttribute('cx', curX);
    dotPain.setAttribute('cy', yScale(curM.pain));
  }
  if (dotRel) {
    dotRel.setAttribute('cx', curX);
    dotRel.setAttribute('cy', yScale(curM.relapsePain));
  }
};

/**
 * Renders an interactive anatomical silhouette SVG with clear landmarks & clickable pain hotspots
 */
window.PhysioApp.renderPainMapSVG = function (painMap, activeHotspotId) {
  const silhouettes = {
    ankle: `
      <path d="M98 18 L142 18 L146 95 C148 118 156 132 152 146 C148 162 124 166 95 164 L54 164 C42 164 40 148 56 142 L92 126 C98 116 98 85 98 18 Z" fill="#EDF2EF" stroke="#A6B8AF" stroke-width="2.2" />
      <!-- Tibia/Fibula + Calcaneus bony landmarks -->
      <path d="M112 22 L112 114" stroke="#C4D3CB" stroke-width="8" stroke-linecap="round" />
      <circle cx="114" cy="116" r="10" fill="#FFFFFF" stroke="#9BB0A6" stroke-width="1.8" />
      <ellipse cx="140" cy="144" rx="14" ry="12" fill="#FFFFFF" stroke="#9BB0A6" stroke-width="1.6" />
      <!-- Achilles tendon band -->
      <path d="M140 24 C142 65 146 105 150 134" fill="none" stroke="#89A398" stroke-width="4.5" stroke-linecap="round" />
      <text x="172" y="88" class="anat-lbl">Achilles</text>
      <text x="166" y="146" class="anat-lbl">Heel Bone</text>
      <text x="42" y="128" class="anat-lbl">Malleolus</text>
    `,
    knee: `
      <path d="M84 16 L156 16 L150 78 C154 94 152 114 146 132 L144 184 L96 184 L94 132 C88 114 86 94 90 78 Z" fill="#EDF2EF" stroke="#A6B8AF" stroke-width="2.2" />
      <!-- Femur & Tibia outlines -->
      <path d="M104 18 L104 64 M136 18 L136 64" stroke="#C4D3CB" stroke-width="2" />
      <path d="M104 136 L104 182 M136 136 L136 182" stroke="#C4D3CB" stroke-width="2" />
      <!-- Patella & Patellar tendon -->
      <ellipse cx="120" cy="80" rx="22" ry="20" fill="#FFFFFF" stroke="#89A398" stroke-width="2" />
      <path d="M112 100 L112 146 M128 100 L128 146" stroke="#89A398" stroke-width="2.4" stroke-dasharray="3 2" />
      <circle cx="120" cy="148" r="7" fill="#FFFFFF" stroke="#9BB0A6" stroke-width="1.6" />
      <text x="160" y="76" class="anat-lbl">Patella</text>
      <text x="156" y="150" class="anat-lbl">Tib. Tub.</text>
    `,
    elbow: `
      <path d="M62 18 L106 18 L114 78 L158 176 L118 186 L82 104 C74 88 68 62 62 18 Z" fill="#EDF2EF" stroke="#A6B8AF" stroke-width="2.2" />
      <!-- Humerus -> Lateral Epicondyle -> Forearm extensors -->
      <path d="M84 22 L96 76" stroke="#C4D3CB" stroke-width="9" stroke-linecap="round" />
      <circle cx="98" cy="82" r="11" fill="#FFFFFF" stroke="#89A398" stroke-width="2" />
      <path d="M104 90 L138 168" stroke="#89A398" stroke-width="3" stroke-dasharray="4 3" />
      <text x="122" y="74" class="anat-lbl">Lat. Epicondyle</text>
      <text x="152" y="114" class="anat-lbl">Extensor Wad</text>
      <text x="156" y="152" class="anat-lbl">Radial Tunnel</text>
    `,
    shoulder: `
      <path d="M44 48 C68 40 96 40 126 52 C150 62 160 84 158 118 L154 184 L114 184 L114 114 L52 122 L44 48 Z" fill="#EDF2EF" stroke="#A6B8AF" stroke-width="2.2" />
      <!-- Clavicle + Acromion + Humeral Head -->
      <path d="M54 56 L118 54" stroke="#89A398" stroke-width="4" stroke-linecap="round" />
      <circle cx="128" cy="84" r="18" fill="#FFFFFF" stroke="#9BB0A6" stroke-width="1.8" />
      <path d="M128 102 L134 176" stroke="#C4D3CB" stroke-width="8" stroke-linecap="round" />
      <text x="136" y="48" class="anat-lbl">AC Joint</text>
      <text x="164" y="110" class="anat-lbl">Lat. Deltoid</text>
      <text x="26" y="40" class="anat-lbl">Cervical</text>
    `,
    hip: `
      <path d="M64 24 L148 24 C160 58 166 84 164 112 L158 184 L112 184 L106 116 L84 132 L64 24 Z" fill="#EDF2EF" stroke="#A6B8AF" stroke-width="2.2" />
      <!-- Pelvis + Hip Joint + Greater Trochanter + ITB line -->
      <circle cx="110" cy="86" r="15" fill="#FFFFFF" stroke="#9BB0A6" stroke-width="1.8" />
      <circle cx="148" cy="88" r="11" fill="#FFFFFF" stroke="#89A398" stroke-width="2" />
      <path d="M150 100 L154 178" stroke="#89A398" stroke-width="3" stroke-dasharray="4 3" />
      <text x="166" y="84" class="anat-lbl">Trochanter</text>
      <text x="34" y="102" class="anat-lbl">Groin</text>
      <text x="166" y="142" class="anat-lbl">ITB Line</text>
    `,
    foot: `
      <path d="M60 118 C60 88 94 82 134 94 L190 112 C204 118 204 138 186 144 L94 148 C70 148 60 136 60 118 Z" fill="#EDF2EF" stroke="#A6B8AF" stroke-width="2.2" />
      <ellipse cx="88" cy="122" rx="18" ry="15" fill="#FFFFFF" stroke="#9BB0A6" stroke-width="1.8" />
      <path d="M88 138 C118 128 148 128 180 134" fill="none" stroke="#89A398" stroke-width="3.2" stroke-dasharray="4 2" />
      <text x="58" y="80" class="anat-lbl">Calcaneus</text>
      <text x="130" y="164" class="anat-lbl">Plantar Fascia</text>
    `,
    thigh: `
      <path d="M84 20 L156 20 C158 76 152 132 144 182 L96 182 C88 132 82 76 84 20 Z" fill="#EDF2EF" stroke="#A6B8AF" stroke-width="2.2" />
      <circle cx="118" cy="48" r="10" fill="#FFFFFF" stroke="#9BB0A6" stroke-width="1.8" />
      <path d="M118 58 L118 172" stroke="#89A398" stroke-width="3.5" stroke-dasharray="4 3" />
      <text x="158" y="54" class="anat-lbl">Sit-Bone</text>
      <text x="158" y="108" class="anat-lbl">Mid-Belly</text>
    `,
    spine: `
      <path d="M98 18 L138 18 L144 96 L156 182 L120 182 L114 112 L106 182 L76 182 L88 96 Z" fill="#EDF2EF" stroke="#A6B8AF" stroke-width="2.2" />
      <!-- Lumbar vertebrae blocks -->
      <rect x="110" y="34" width="16" height="9" rx="2" fill="#FFFFFF" stroke="#89A398" stroke-width="1.5" />
      <rect x="110" y="48" width="16" height="9" rx="2" fill="#FFFFFF" stroke="#89A398" stroke-width="1.5" />
      <rect x="110" y="62" width="16" height="9" rx="2" fill="#FFFFFF" stroke="#89A398" stroke-width="1.5" />
      <path d="M118 72 C122 100 130 132 138 176" fill="none" stroke="#C86D51" stroke-width="2.6" stroke-dasharray="4 3" opacity="0.75" />
      <text x="148" y="56" class="anat-lbl">L4–S1</text>
      <text x="154" y="142" class="anat-lbl">Sciatic Path</text>
    `
  };

  const bg = silhouettes[painMap.diagramType] || silhouettes.knee;

  const hotspotsHTML = painMap.hotspots
    .map((h) => {
      const isSelected = h.id === activeHotspotId;
      const colorMap = {
        primary: { fill: '#C86D51', ring: '#F3D3C7' },
        referral: { fill: '#D99B26', ring: '#FEF3C7' },
        diff: { fill: '#4A7C6F', ring: '#D5E8E2' }
      };
      const c = colorMap[h.type] || colorMap.diff;
      return `
        <g class="pain-hotspot ${isSelected ? 'is-active' : ''}" data-hotspot-id="${h.id}" style="cursor:pointer;">
          <circle cx="${h.x}" cy="${h.y}" r="${h.r + (isSelected ? 6 : 3)}" fill="${c.ring}" opacity="${isSelected ? '0.9' : '0.65'}" />
          <circle cx="${h.x}" cy="${h.y}" r="${h.r * 0.58}" fill="${c.fill}" stroke="#FFFFFF" stroke-width="2.2" />
        </g>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 240 200" class="pain-map-svg" role="img" aria-label="Anatomical pain location diagram for ${painMap.regionLabel}">
      ${bg}
      ${hotspotsHTML}
    </svg>
  `;
};
