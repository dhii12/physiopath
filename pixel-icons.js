/* ==========================================================================
   PhysioPath — Friendly 16x16 Pixel-Art SVG Icon Pack
   Warm clinical palette (teal, sage, coral, amber, slate) with crispEdges
   ========================================================================== */

window.PhysioApp = window.PhysioApp || {};

window.PhysioApp.PIXEL_ICONS = {
  // Brand: Friendly pixel heart + pulse wave
  brand: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="2" width="3" height="1" fill="#FFFFFF"/>
      <rect x="10" y="2" width="3" height="1" fill="#FFFFFF"/>
      <rect x="2" y="3" width="5" height="2" fill="#FFFFFF"/>
      <rect x="9" y="3" width="5" height="2" fill="#FFFFFF"/>
      <rect x="1" y="5" width="14" height="3" fill="#FFFFFF"/>
      <rect x="2" y="8" width="12" height="2" fill="#E6F4F1"/>
      <rect x="4" y="10" width="8" height="2" fill="#E6F4F1"/>
      <rect x="6" y="12" width="4" height="1" fill="#C5E6DF"/>
      <rect x="7" y="13" width="2" height="1" fill="#C5E6DF"/>
      <!-- Little teal pulse line -->
      <rect x="3" y="7" width="3" height="1" fill="#0F766E"/>
      <rect x="6" y="5" width="1" height="3" fill="#0F766E"/>
      <rect x="7" y="4" width="1" height="5" fill="#0F766E"/>
      <rect x="8" y="7" width="1" height="3" fill="#0F766E"/>
      <rect x="9" y="7" width="4" height="1" fill="#0F766E"/>
    </svg>
  `,

  // Clinician: Friendly pixel clipboard / stethoscope
  clinician: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="1" width="6" height="2" fill="#0F766E"/>
      <rect x="3" y="2" width="10" height="13" fill="#115E59"/>
      <rect x="4" y="3" width="8" height="11" fill="#FFFFFF"/>
      <rect x="6" y="2" width="4" height="2" fill="#2A9D8F"/>
      <rect x="5" y="6" width="6" height="1" fill="#0F766E"/>
      <rect x="5" y="8" width="4" height="1" fill="#4A7C6F"/>
      <rect x="5" y="10" width="6" height="1" fill="#4A7C6F"/>
      <rect x="10" y="8" width="1" height="1" fill="#C86D51"/>
    </svg>
  `,

  // Patient: Friendly smiling pixel avatar
  patient: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="2" width="6" height="1" fill="#4A5E57"/>
      <rect x="4" y="3" width="8" height="5" fill="#F6D5B8"/>
      <rect x="5" y="3" width="6" height="1" fill="#4A5E57"/>
      <rect x="6" y="5" width="1" height="1" fill="#1A2824"/>
      <rect x="9" y="5" width="1" height="1" fill="#1A2824"/>
      <rect x="7" y="7" width="2" height="1" fill="#C86D51"/>
      <rect x="3" y="9" width="10" height="5" fill="#2A9D8F"/>
      <rect x="4" y="9" width="8" height="1" fill="#0F766E"/>
      <rect x="7" y="10" width="2" height="2" fill="#E6F4F1"/>
    </svg>
  `,

  // Guess Who?: Pixel magnifying glass + question mark
  guesswho: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="4" y="2" width="5" height="1" fill="#0F766E"/>
      <rect x="3" y="3" width="7" height="1" fill="#0F766E"/>
      <rect x="2" y="4" width="2" height="5" fill="#0F766E"/>
      <rect x="9" y="4" width="2" height="5" fill="#0F766E"/>
      <rect x="4" y="4" width="5" height="5" fill="#E6F4F1"/>
      <rect x="3" y="9" width="7" height="1" fill="#0F766E"/>
      <rect x="4" y="10" width="5" height="1" fill="#0F766E"/>
      <rect x="5" y="5" width="3" height="1" fill="#C86D51"/>
      <rect x="7" y="6" width="1" height="1" fill="#C86D51"/>
      <rect x="6" y="7" width="1" height="1" fill="#C86D51"/>
      <rect x="10" y="10" width="2" height="2" fill="#B97A1B"/>
      <rect x="12" y="12" width="2" height="2" fill="#9C6514"/>
    </svg>
  `,

  // Compare: Pixel twin bar chart
  compare: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="3" width="12" height="3" fill="#E3E9E5"/>
      <rect x="2" y="3" width="4" height="3" fill="#C86D51"/>
      <rect x="6" y="3" width="5" height="3" fill="#D99B26"/>
      <rect x="11" y="3" width="3" height="3" fill="#1F7A5A"/>
      <rect x="2" y="9" width="12" height="3" fill="#E3E9E5"/>
      <rect x="2" y="9" width="3" height="3" fill="#C86D51"/>
      <rect x="5" y="9" width="3" height="3" fill="#D99B26"/>
      <rect x="8" y="9" width="2" height="3" fill="#1F7A5A"/>
      <rect x="1" y="13" width="14" height="1" fill="#70847D"/>
    </svg>
  `,

  // Handout / Print: Pixel document
  handout: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="2" width="8" height="12" fill="#FFFFFF"/>
      <rect x="11" y="4" width="2" height="10" fill="#E6F4F1"/>
      <rect x="11" y="2" width="1" height="2" fill="#C5E6DF"/>
      <rect x="5" y="5" width="6" height="1" fill="#0F766E"/>
      <rect x="5" y="7" width="5" height="1" fill="#4A7C6F"/>
      <rect x="5" y="9" width="6" height="1" fill="#4A7C6F"/>
      <rect x="5" y="11" width="4" height="1" fill="#D99B26"/>
    </svg>
  `,

  // KPI & Phase icons
  flare: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="8" y="1" width="3" height="2" fill="#C86D51"/>
      <rect x="6" y="3" width="4" height="2" fill="#C86D51"/>
      <rect x="4" y="5" width="7" height="2" fill="#E07A5F"/>
      <rect x="7" y="7" width="5" height="2" fill="#C86D51"/>
      <rect x="6" y="9" width="4" height="2" fill="#C86D51"/>
      <rect x="5" y="11" width="3" height="2" fill="#B65336"/>
      <rect x="4" y="13" width="2" height="2" fill="#B65336"/>
    </svg>
  `,

  shield: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="2" width="10" height="2" fill="#B97A1B"/>
      <rect x="2" y="4" width="12" height="5" fill="#D99B26"/>
      <rect x="3" y="9" width="10" height="2" fill="#D99B26"/>
      <rect x="5" y="11" width="6" height="2" fill="#B97A1B"/>
      <rect x="7" y="13" width="2" height="2" fill="#9C6514"/>
      <rect x="7" y="5" width="2" height="4" fill="#FFFFFF"/>
      <rect x="6" y="6" width="4" height="2" fill="#FFFFFF"/>
    </svg>
  `,

  sparkle: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="7" y="1" width="2" height="4" fill="#1F7A5A"/>
      <rect x="7" y="11" width="2" height="4" fill="#1F7A5A"/>
      <rect x="1" y="7" width="4" height="2" fill="#1F7A5A"/>
      <rect x="11" y="7" width="4" height="2" fill="#1F7A5A"/>
      <rect x="5" y="5" width="6" height="6" fill="#2A9D8F"/>
      <rect x="7" y="7" width="2" height="2" fill="#FFFFFF"/>
    </svg>
  `,

  pin: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="2" width="6" height="1" fill="#C86D51"/>
      <rect x="4" y="3" width="8" height="5" fill="#C86D51"/>
      <rect x="6" y="4" width="4" height="3" fill="#FFFFFF"/>
      <rect x="5" y="8" width="6" height="2" fill="#B65336"/>
      <rect x="6" y="10" width="4" height="2" fill="#B65336"/>
      <rect x="7" y="12" width="2" height="3" fill="#9A3F25"/>
    </svg>
  `,

  bulb: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="2" width="6" height="1" fill="#D99B26"/>
      <rect x="4" y="3" width="8" height="5" fill="#F3CC76"/>
      <rect x="6" y="4" width="2" height="2" fill="#FFFFFF"/>
      <rect x="5" y="8" width="6" height="2" fill="#D99B26"/>
      <rect x="6" y="10" width="4" height="2" fill="#70847D"/>
      <rect x="6" y="13" width="4" height="1" fill="#4A5E57"/>
    </svg>
  `,

  redflag: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="2" width="2" height="13" fill="#70847D"/>
      <rect x="5" y="2" width="8" height="2" fill="#DC2626"/>
      <rect x="5" y="4" width="7" height="2" fill="#EF4444"/>
      <rect x="5" y="6" width="8" height="2" fill="#DC2626"/>
      <rect x="7" y="4" width="2" height="2" fill="#FFFFFF"/>
    </svg>
  `,

  // Region Pixel Icons (for Sidebar & Guess Who Cards)
  foot: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="7" y="2" width="4" height="7" fill="#0F766E"/>
      <rect x="5" y="9" width="7" height="3" fill="#2A9D8F"/>
      <rect x="2" y="11" width="10" height="3" fill="#0F766E"/>
      <rect x="10" y="5" width="1" height="4" fill="#C86D51"/>
    </svg>
  `,
  knee: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="1" width="6" height="5" fill="#2A9D8F"/>
      <rect x="4" y="6" width="8" height="4" fill="#0F766E"/>
      <rect x="6" y="7" width="4" height="2" fill="#F3CC76"/>
      <rect x="5" y="10" width="6" height="5" fill="#2A9D8F"/>
    </svg>
  `,
  elbow: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="2" width="4" height="6" fill="#2A9D8F"/>
      <rect x="4" y="7" width="5" height="4" fill="#0F766E"/>
      <rect x="8" y="8" width="5" height="4" fill="#2A9D8F"/>
      <rect x="5" y="8" width="2" height="2" fill="#C86D51"/>
    </svg>
  `,
  shoulder: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="4" width="7" height="3" fill="#0F766E"/>
      <rect x="8" y="4" width="5" height="5" fill="#2A9D8F"/>
      <rect x="9" y="9" width="4" height="5" fill="#0F766E"/>
      <rect x="10" y="6" width="2" height="2" fill="#F3CC76"/>
    </svg>
  `,
  hip: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="3" width="10" height="4" fill="#0F766E"/>
      <rect x="4" y="7" width="4" height="7" fill="#2A9D8F"/>
      <rect x="9" y="7" width="4" height="7" fill="#2A9D8F"/>
      <rect x="11" y="6" width="2" height="2" fill="#C86D51"/>
    </svg>
  `,
  thigh: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="2" width="6" height="12" fill="#2A9D8F"/>
      <rect x="6" y="5" width="4" height="5" fill="#0F766E"/>
      <rect x="7" y="6" width="2" height="3" fill="#C86D51"/>
    </svg>
  `,
  spine: `
    <svg class="px-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="6" y="2" width="4" height="2" fill="#0F766E"/>
      <rect x="6" y="5" width="4" height="2" fill="#2A9D8F"/>
      <rect x="6" y="8" width="4" height="2" fill="#C86D51"/>
      <rect x="6" y="11" width="4" height="2" fill="#0F766E"/>
      <rect x="10" y="9" width="3" height="1" fill="#D99B26"/>
      <rect x="12" y="10" width="1" height="4" fill="#D99B26"/>
    </svg>
  `
};

window.PhysioApp.getRegionIconKey = function (regionOrId) {
  const s = (regionOrId || '').toLowerCase();
  if (s.includes('elbow') || s.includes('forearm') || s.includes('radial')) return 'elbow';
  if (s.includes('shoulder') || s.includes('cuff') || s.includes('frozen')) return 'shoulder';
  if (s.includes('knee') || s.includes('patell') || s.includes('acl') || s.includes('pfp')) return 'knee';
  if (s.includes('hip') || s.includes('glute') || s.includes('pelvis')) return 'hip';
  if (s.includes('thigh') || s.includes('hamstring')) return 'thigh';
  if (s.includes('spine') || s.includes('lumbar') || s.includes('disc')) return 'spine';
  return 'foot';
};

window.PhysioApp.pxIcon = function (name, extraClass) {
  const svg = window.PhysioApp.PIXEL_ICONS[name] || window.PhysioApp.PIXEL_ICONS.sparkle;
  if (!extraClass) return svg;
  return svg.replace('class="px-icon"', `class="px-icon ${extraClass}"`);
};


/* ==========================================================================
   Guess Who? — 16 Bespoke Friendly 24x24 Pixel-Art Pathology Card Portraits
   Each card visually cues the exact anatomical site & mechanism!
   ========================================================================== */
window.PhysioApp.GUESS_WHO_ART = {
  mystery: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#E6F4F1"/>
      <rect x="7" y="4" width="10" height="2" fill="#0F766E"/>
      <rect x="6" y="6" width="12" height="7" fill="#115E59"/>
      <rect x="8" y="13" width="8" height="2" fill="#0F766E"/>
      <rect x="4" y="16" width="16" height="8" fill="#2A9D8F"/>
      <!-- Question Mark -->
      <rect x="10" y="7" width="4" height="1" fill="#FFFFFF"/>
      <rect x="13" y="8" width="1" height="2" fill="#FFFFFF"/>
      <rect x="11" y="10" width="2" height="1" fill="#FFFFFF"/>
      <rect x="11" y="12" width="2" height="1" fill="#F3CC76"/>
    </svg>
  `,
  achilles: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="10" y="3" width="6" height="11" fill="#9BB0A6"/>
      <rect x="15" y="4" width="2" height="12" fill="#0F766E"/>
      <rect x="5" y="14" width="12" height="5" fill="#9BB0A6"/>
      <rect x="3" y="16" width="5" height="3" fill="#70847D"/>
      <!-- Mid-substance glowing coral dot (2-6cm above heel) -->
      <rect x="14" y="8" width="4" height="4" fill="#F3D3C7"/>
      <rect x="15" y="9" width="2" height="2" fill="#C86D51"/>
    </svg>
  `,
  insertional_achilles: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="10" y="3" width="6" height="11" fill="#9BB0A6"/>
      <rect x="15" y="4" width="2" height="12" fill="#0F766E"/>
      <rect x="5" y="14" width="12" height="5" fill="#9BB0A6"/>
      <rect x="14" y="14" width="3" height="4" fill="#FFFFFF"/>
      <!-- Enthesis dot right ON heel bone -->
      <rect x="15" y="14" width="4" height="4" fill="#F3D3C7"/>
      <rect x="16" y="15" width="2" height="2" fill="#DC2626"/>
    </svg>
  `,
  patellar: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="8" y="2" width="8" height="20" fill="#9BB0A6"/>
      <rect x="9" y="7" width="6" height="5" fill="#FFFFFF"/>
      <rect x="10" y="12" width="4" height="5" fill="#0F766E"/>
      <!-- 1-Finger inferior pole pinpoint -->
      <rect x="10" y="11" width="4" height="3" fill="#F3D3C7"/>
      <rect x="11" y="12" width="2" height="2" fill="#C86D51"/>
    </svg>
  `,
  pfp: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="8" y="2" width="8" height="20" fill="#9BB0A6"/>
      <!-- Diffuse peripatellar warm glow -->
      <rect x="7" y="6" width="10" height="8" fill="#FEF3C7"/>
      <rect x="9" y="7" width="6" height="6" fill="#F3CC76"/>
      <rect x="10" y="8" width="4" height="4" fill="#FFFFFF"/>
    </svg>
  `,
  tennis_elbow: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="5" y="3" width="5" height="9" fill="#9BB0A6"/>
      <rect x="7" y="10" width="11" height="5" fill="#9BB0A6"/>
      <rect x="6" y="10" width="4" height="4" fill="#FFFFFF"/>
      <!-- Bony epicondyle pinpoint -->
      <rect x="5" y="10" width="4" height="4" fill="#F3D3C7"/>
      <rect x="6" y="11" width="2" height="2" fill="#C86D51"/>
    </svg>
  `,
  radial_tunnel: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="5" y="3" width="5" height="9" fill="#9BB0A6"/>
      <rect x="7" y="10" width="12" height="5" fill="#9BB0A6"/>
      <!-- Distal forearm nerve glow (4-6cm below elbow) -->
      <rect x="12" y="10" width="5" height="4" fill="#FEF3C7"/>
      <rect x="13" y="11" width="3" height="2" fill="#D99B26"/>
    </svg>
  `,
  rotator_cuff: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="4" y="6" width="11" height="5" fill="#9BB0A6"/>
      <rect x="12" y="7" width="6" height="14" fill="#9BB0A6"/>
      <!-- Lateral deltoid referral patch -->
      <rect x="13" y="11" width="5" height="5" fill="#F3D3C7"/>
      <rect x="14" y="12" width="3" height="3" fill="#C86D51"/>
    </svg>
  `,
  frozen_shoulder: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#EEF6FA"/>
      <rect x="4" y="6" width="11" height="5" fill="#8FA8B8"/>
      <rect x="12" y="7" width="6" height="14" fill="#8FA8B8"/>
      <!-- Ice-blue capsular lock crystal -->
      <rect x="11" y="7" width="6" height="6" fill="#BAE6FD"/>
      <rect x="13" y="8" width="2" height="4" fill="#0284C7"/>
      <rect x="12" y="9" width="4" height="2" fill="#0284C7"/>
    </svg>
  `,
  gluteal: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="5" y="4" width="14" height="6" fill="#9BB0A6"/>
      <rect x="6" y="10" width="5" height="11" fill="#9BB0A6"/>
      <rect x="13" y="10" width="5" height="11" fill="#9BB0A6"/>
      <!-- Outer greater trochanter pinpoint -->
      <rect x="16" y="8" width="4" height="4" fill="#F3D3C7"/>
      <rect x="17" y="9" width="2" height="2" fill="#C86D51"/>
    </svg>
  `,
  hip_oa: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="5" y="4" width="14" height="6" fill="#9BB0A6"/>
      <rect x="6" y="10" width="5" height="11" fill="#9BB0A6"/>
      <rect x="13" y="10" width="5" height="11" fill="#9BB0A6"/>
      <!-- Deep anterior groin C-sign glow -->
      <rect x="11" y="9" width="5" height="4" fill="#FEF3C7"/>
      <rect x="12" y="10" width="3" height="2" fill="#B97A1B"/>
    </svg>
  `,
  plantar: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="4" y="11" width="16" height="6" fill="#9BB0A6"/>
      <rect x="5" y="9" width="6" height="3" fill="#9BB0A6"/>
      <!-- Inferior medial heel stab -->
      <rect x="6" y="15" width="4" height="4" fill="#F3D3C7"/>
      <rect x="7" y="16" width="2" height="2" fill="#C86D51"/>
      <rect x="10" y="16" width="6" height="1" fill="#D99B26"/>
    </svg>
  `,
  ankle_sprain: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="9" y="3" width="6" height="11" fill="#9BB0A6"/>
      <rect x="5" y="14" width="12" height="5" fill="#9BB0A6"/>
      <!-- Anterolateral ATFL sprain glow -->
      <rect x="8" y="12" width="4" height="4" fill="#FEE2E2"/>
      <rect x="9" y="13" width="2" height="2" fill="#DC2626"/>
    </svg>
  `,
  high_ankle: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="9" y="3" width="6" height="11" fill="#9BB0A6"/>
      <rect x="5" y="14" width="12" height="5" fill="#9BB0A6"/>
      <!-- Higher syndesmosis band ABOVE joint -->
      <rect x="9" y="8" width="6" height="3" fill="#FEE2E2"/>
      <rect x="10" y="9" width="4" height="1" fill="#DC2626"/>
    </svg>
  `,
  hamstring: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="8" y="2" width="8" height="20" fill="#9BB0A6"/>
      <!-- Sprint lightning tear in mid-belly -->
      <rect x="10" y="8" width="4" height="6" fill="#FEE2E2"/>
      <rect x="12" y="8" width="2" height="2" fill="#DC2626"/>
      <rect x="10" y="10" width="3" height="2" fill="#DC2626"/>
      <rect x="11" y="12" width="2" height="2" fill="#DC2626"/>
    </svg>
  `,
  acl: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="8" y="2" width="8" height="20" fill="#9BB0A6"/>
      <!-- Deep intra-articular cross ligament -->
      <rect x="8" y="8" width="8" height="8" fill="#E0E7FF"/>
      <rect x="10" y="10" width="2" height="2" fill="#4338CA"/>
      <rect x="12" y="12" width="2" height="2" fill="#4338CA"/>
      <rect x="13" y="9" width="2" height="2" fill="#DC2626"/>
    </svg>
  `,
  lumbar_disc: `
    <svg class="gw-art-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill="#F3F7F5"/>
      <rect x="9" y="3" width="6" height="3" fill="#0F766E"/>
      <rect x="9" y="7" width="6" height="3" fill="#2A9D8F"/>
      <rect x="9" y="11" width="6" height="3" fill="#C86D51"/>
      <!-- Sciatic lightning shooting down leg -->
      <rect x="15" y="12" width="2" height="2" fill="#D99B26"/>
      <rect x="16" y="14" width="2" height="3" fill="#DC2626"/>
      <rect x="15" y="17" width="2" height="4" fill="#DC2626"/>
    </svg>
  `
};
