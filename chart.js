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

  const isPatient = mode === 'patient';
  const sympDisp = isPatient ? Math.round(sympWks) : sympWks;
  const consDisp = isPatient ? Math.round(consWks) : consWks;
  const sympLabel = isPatient ? '1. Pain Calms Down' : 'Phase 1: Symptomatic';
  const consLabel = isPatient ? `2. Stay Steady (+${consDisp}w)` : `Conservative Buffer (+${consWks}w)`;
  const remLabel = isPatient ? '3. Back to 100%' : 'Remodeling / Peak';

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
          <text x="8" y="-1" class="svg-relapse-badge">${isPatient ? '1. TOO MUCH TOO SOON' : '1. BOOM: Activity ~90%'}</text>
          <text x="8" y="11" style="font-size:9.5px; font-weight:600; fill:#991B1B;">${isPatient ? `Over your ~${boomM.capacity}% rebuilt strength!` : `Exceeds ~${boomM.capacity}% tissue capacity!`}</text>
        </g>

        <!-- Callout 2: BUST (Pain Spikes Back Up) -->
        <g transform="translate(${Math.min(W - pad.right - 146, Math.max(pad.left + 8, bustX + 20))}, ${Math.max(boomLoadY + 46, bustY + 8)})">
          <rect x="0" y="-12" width="142" height="28" rx="6" fill="#FFFFFF" fill-opacity="0.95" stroke="#FCA5A5" stroke-width="1.2" />
          <text x="8" y="-1" class="svg-relapse-badge">${isPatient ? '2. FLARE-UP!' : '2. BUST: Flare-Up!'}</text>
          <text x="8" y="11" style="font-size:9.5px; font-weight:600; fill:#7F1D1D;">${isPatient ? 'Soreness jumps back up' : 'Pain rebounds &amp; healing stalls'}</text>
        </g>
      `
          : ''
      }

      <!-- Pain-Free Trap Annotation (Gap between pain relief and true tissue capacity) -->
      <line x1="${xSymp}" y1="${yScale(12)}" x2="${xSymp}" y2="${yScale(capAtPainFree)}" stroke="#B97A1B" stroke-width="2" />
      <circle cx="${xSymp}" cy="${yScale(10)}" r="4.5" fill="#FFFFFF" stroke="#C86D51" stroke-width="2.5" />
      <circle cx="${xSymp}" cy="${yScale(capAtPainFree)}" r="4.5" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5" />
      <g transform="translate(${Math.min(xCons - 12, xSymp + 10)}, ${yScale((10 + capAtPainFree) / 2)})">
        <rect x="0" y="-13" width="132" height="26" rx="6" fill="#FFFFFF" fill-opacity="0.94" stroke="#E0B75D" stroke-width="1.3" />
        <text x="8" y="-1" class="svg-gap-title">${isPatient ? `Pain eases (~Wk ${sympDisp})` : `Pain fades (~Wk ${sympWks})`}</text>
        <text x="8" y="10" class="svg-gap-sub">${isPatient ? `Only ~${capAtPainFree}% rebuilt!` : `Tissue only ~${capAtPainFree}% ready`}</text>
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
      <text x="${pad.left + plotW / 2}" y="${H - 8}" text-anchor="middle" class="svg-axis-caption">${isPatient ? 'Weeks of Recovery — tap or slide below to explore' : 'Recovery Timeline (Weeks) — Click or drag anywhere to inspect'}</text>
      <text x="16" y="${pad.top + plotH / 2}" text-anchor="middle" transform="rotate(-90 16 ${pad.top + plotH / 2})" class="svg-axis-caption">${isPatient ? 'Strength vs. Soreness (%)' : 'Capacity &amp; Pain (%)'}</text>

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
 * Renders an interactive medical-atlas anatomical plate (320x240) with clickable clinical hotspots
 * In Patient View, shows only the primary sore spot with a plain-English label (hiding scary rule-out diffs)
 */
window.PhysioApp.renderPainMapSVG = function (painMap, activeHotspotId, options) {
  const opts = options || {};
  const isPatient = opts.mode === 'patient';

  const plateMap = {
    ankle: 'ankle',
    foot: 'foot',
    knee: 'knee',
    shoulder: 'shoulder',
    hip: 'hip',
    thigh: 'thigh',
    elbow: 'elbow_lateral',
    elbow_lateral: 'elbow_lateral',
    elbow_medial: 'elbow_medial',
    wrist: 'wrist',
    calf: 'calf',
    shin: 'shin',
    spine: 'lumbar',
    lumbar: 'lumbar',
    cervical: 'cervical'
  };

  const plateKey = plateMap[painMap.diagramType] || 'knee';
  const imgHref = `assets/anatomy/${plateKey}.jpg`;

  const colorMap = {
    primary: { fill: '#C85A39', ring: '#F4B8A4', stroke: '#FFFFFF' },
    referral: { fill: '#D99B26', ring: '#F9DFA0', stroke: '#FFFFFF' },
    diff: { fill: '#0D6E66', ring: '#9BD5C9', stroke: '#FFFFFF' }
  };

  // In Patient View, keep it calm and uncluttered: show ONLY the primary sore spot
  const visibleHotspots = isPatient
    ? painMap.hotspots
        .filter((h) => h.type === 'primary')
        .map((h) => ({ ...h, label: opts.patientSpotLabel || h.label }))
    : painMap.hotspots;

  const activeSpot =
    visibleHotspots.find((h) => h.id === activeHotspotId) || visibleHotspots[0];

  // Render non-active hotspots first, then active hotspot on top so its ring/tag is never occluded
  const ordered = [
    ...visibleHotspots.filter((h) => h.id !== (activeSpot && activeSpot.id)),
    ...(activeSpot ? [activeSpot] : [])
  ];

  const hotspotsHTML = ordered
    .map((h) => {
      const isSelected = activeSpot && h.id === activeSpot.id;
      const c = colorMap[h.type] || colorMap.diff;
      const baseR = Math.max(10, Math.min(20, h.r || 14));
      const outerR = isSelected ? baseR + 6 : baseR + 1;
      const dotR = isSelected ? 7.2 : 5.6;

      return `
        <g class="pain-hotspot ${isSelected ? 'is-active' : ''}" data-hotspot-id="${h.id}" ${isPatient ? '' : 'role="button" tabindex="0"'} aria-label="${h.label}" style="cursor:${isPatient ? 'default' : 'pointer'};">
          <title>${h.label}</title>
          <circle class="hotspot-halo" cx="${h.x}" cy="${h.y}" r="${outerR}" fill="${c.ring}" fill-opacity="${isSelected ? '0.42' : '0.32'}" stroke="${c.fill}" stroke-width="${isSelected ? '1.8' : '1.1'}" stroke-opacity="${isSelected ? '0.85' : '0.45'}" />
          <circle cx="${h.x}" cy="${h.y}" r="${dotR}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2.2" filter="url(#pinShadow)" />
          ${isSelected ? `<circle cx="${h.x}" cy="${h.y}" r="2.2" fill="#FFFFFF" />` : ''}
        </g>
      `;
    })
    .join('');

  // Floating crisp anatomical tag anchored cleanly above or below the active hotspot
  let activeTagHTML = '';
  if (activeSpot) {
    const labelText = activeSpot.label || '';
    const boxW = Math.min(220, Math.max(78, labelText.length * 6.1 + 18));
    const boxH = 21;
    const placeBelow = activeSpot.y < 42;
    const boxY = placeBelow ? activeSpot.y + 16 : activeSpot.y - 16 - boxH;
    const boxX = Math.max(6, Math.min(314 - boxW, activeSpot.x - boxW / 2));
    const c = colorMap[activeSpot.type] || colorMap.diff;

    activeTagHTML = `
      <g class="hotspot-tag-pill" style="pointer-events:none;">
        <line x1="${activeSpot.x}" y1="${placeBelow ? activeSpot.y + 8 : activeSpot.y - 8}" x2="${activeSpot.x}" y2="${placeBelow ? boxY : boxY + boxH}" stroke="#0F1F1B" stroke-width="1.3" stroke-opacity="0.7" />
        <rect x="${boxX}" y="${boxY}" width="${boxW}" height="${boxH}" rx="6" fill="#0F1F1B" fill-opacity="0.9" stroke="${c.ring}" stroke-width="1.2" />
        <text x="${boxX + boxW / 2}" y="${boxY + 13.8}" text-anchor="middle" style="font-size:9.8px; font-weight:700; fill:#FFFFFF; font-family:var(--font-sans);">${labelText}</text>
      </g>
    `;
  }

  return `
    <div class="pain-map-plate">
      <svg viewBox="0 0 320 240" class="pain-map-svg" role="img" aria-label="Anatomical pain location diagram for ${painMap.regionLabel}">
        <defs>
          <filter id="pinShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="1.2" stdDeviation="1.4" flood-color="#0F1F1B" flood-opacity="0.32" />
          </filter>
        </defs>
        <rect x="0" y="0" width="320" height="240" fill="#FFFFFF" />
        <image href="${imgHref}" x="0" y="0" width="320" height="240" preserveAspectRatio="xMidYMid meet" />
        ${hotspotsHTML}
        ${activeTagHTML}
      </svg>
    </div>
  `;
};
