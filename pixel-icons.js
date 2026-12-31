/* ==========================================================================
   PhysioPath — High-Resolution Friendly Duotone Clinical SVG Icon Pack
   Crisp smooth vectors (32x32 UI icons & 64x64 Guess Who? anatomy portraits)
   ========================================================================== */

window.PhysioApp = window.PhysioApp || {};

window.PhysioApp.PIXEL_ICONS = {
  // Brand: Smooth friendly heart + clinical recovery pulse
  brand: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 27.5C16 27.5 4.5 20.6 4.5 12.2C4.5 8.1 7.6 5 11.4 5C13.7 5 15.2 6.2 16 7.5C16.8 6.2 18.3 5 20.6 5C24.4 5 27.5 8.1 27.5 12.2C27.5 20.6 16 27.5 16 27.5Z" fill="#FFFFFF" fill-opacity="0.95"/>
      <path d="M8.5 15.5H12.2L14.3 11.2L17.2 19.2L19.4 14.5H23.5" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,

  // Clinician: Clean friendly medical clipboard with checkmarks
  clinician: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="20" height="23" rx="4" fill="#E6F4F1" stroke="#0F766E" stroke-width="2"/>
      <rect x="11" y="3" width="10" height="5" rx="2.5" fill="#0F766E"/>
      <path d="M11 14H21M11 19H18M11 24H16" stroke="#0F766E" stroke-width="2" stroke-linecap="round"/>
      <circle cx="21" cy="22" r="2.2" fill="#C86D51"/>
    </svg>
  `,

  // Patient: Friendly warm smiling person
  patient: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="11.5" r="6" fill="#FCE7D6" stroke="#4A5E57" stroke-width="1.8"/>
      <circle cx="14" cy="10.8" r="1" fill="#1A2824"/>
      <circle cx="18" cy="10.8" r="1" fill="#1A2824"/>
      <path d="M13.8 13.8C14.5 14.8 17.5 14.8 18.2 13.8" stroke="#C86D51" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M6.5 27C7.3 21.8 11.1 19 16 19C20.9 19 24.7 21.8 25.5 27" fill="#E6F4F1" stroke="#0F766E" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  // Guess Who?: Friendly detective magnifying glass with sparkle
  guesswho: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="8.5" fill="#E6F4F1" stroke="#0F766E" stroke-width="2.2"/>
      <path d="M20.5 20.5L27 27" stroke="#B97A1B" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M12.2 11.5C12.2 10.2 13.1 9.4 14.3 9.4C15.5 9.4 16.3 10.2 16.3 11.2C16.3 12.3 15.1 12.7 14.4 13.4C14.1 13.7 14 14.1 14 14.7" stroke="#C86D51" stroke-width="2" stroke-linecap="round"/>
      <circle cx="14" cy="17.6" r="1.2" fill="#C86D51"/>
    </svg>
  `,

  // Compare: Crisp duotone horizontal Gantt comparison bars
  compare: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="4" y="7" width="24" height="6" rx="3" fill="#E3E9E5"/>
      <rect x="4" y="7" width="8" height="6" rx="3" fill="#E07A5F"/>
      <rect x="11" y="7" width="10" height="6" fill="#F2B84B"/>
      <rect x="20" y="7" width="8" height="6" rx="3" fill="#2A9D8F"/>
      <rect x="4" y="18" width="24" height="6" rx="3" fill="#E3E9E5"/>
      <rect x="4" y="18" width="6" height="6" rx="3" fill="#E07A5F"/>
      <rect x="9" y="18" width="6" height="6" fill="#F2B84B"/>
      <rect x="14" y="18" width="5" height="6" rx="3" fill="#2A9D8F"/>
    </svg>
  `,

  // Handout / Print: Clean document with ribbon
  handout: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M8 5H19L25 11V26C25 27.1 24.1 28 23 28H8C6.9 28 6 27.1 6 26V7C6 5.9 6.9 5 8 5Z" fill="#FFFFFF" fill-opacity="0.95"/>
      <path d="M19 5V11H25" fill="#C5E6DF"/>
      <path d="M10.5 15.5H20.5M10.5 19.5H18.5M10.5 23.5H15.5" stroke="#0F766E" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  // KPI & Phase icons
  flare: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#FDF1EC"/>
      <path d="M17.5 6.5L9.5 17.5H15.8L14.5 25.5L22.5 14.5H16.2L17.5 6.5Z" fill="#E07A5F" stroke="#B65336" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>
  `,

  shield: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 4L26 8V15.5C26 21.8 21.7 26.5 16 28.5C10.3 26.5 6 21.8 6 15.5V8L16 4Z" fill="#FEF3C7" stroke="#B97A1B" stroke-width="2" stroke-linejoin="round"/>
      <path d="M16 11V20M11.5 15.5H20.5" stroke="#B97A1B" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,

  sparkle: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#ECF7F2"/>
      <path d="M16 6.5L18.4 13.6L25.5 16L18.4 18.4L16 25.5L13.6 18.4L6.5 16L13.6 13.6L16 6.5Z" fill="#2A9D8F" stroke="#0F766E" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>
  `,

  pin: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 5C11 5 7 9 7 14C7 20.5 16 28 16 28C16 28 25 20.5 25 14C25 9 21 5 16 5Z" fill="#FDF1EC" stroke="#C86D51" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="16" cy="14" r="3.5" fill="#C86D51"/>
    </svg>
  `,

  bulb: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 5C11.3 5 7.5 8.8 7.5 13.5C7.5 16.6 9.2 19.3 11.7 20.8V23H20.3V20.8C22.8 19.3 24.5 16.6 24.5 13.5C24.5 8.8 20.7 5 16 5Z" fill="#FEF3C7" stroke="#B97A1B" stroke-width="2"/>
      <path d="M12.5 26.5H19.5" stroke="#4A5E57" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,

  redflag: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M8 5V27" stroke="#4A5E57" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M8 6.5H23.5L20.5 12L23.5 17.5H8V6.5Z" fill="#FEE2E2" stroke="#DC2626" stroke-width="2" stroke-linejoin="round"/>
    </svg>
  `,

  // Smooth High-Res Region Icons (Sidebar)
  foot: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M13 5H20V17.5C20 20 21.5 21.5 21 23.5C20.5 25.5 17.5 26 12 26H7C5.5 26 5 23.5 7 22.5L12.5 19.5V5Z" fill="#E6F4F1" stroke="#0F766E" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="20" cy="14" r="2.8" fill="#C86D51"/>
    </svg>
  `,
  knee: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M11 4H21L20 14.5C20.5 16.5 20.5 18.5 19.5 20.5L19 28H13L12.5 20.5C11.5 18.5 11.5 16.5 12 14.5L11 4Z" fill="#E6F4F1" stroke="#0F766E" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="16" cy="15.5" rx="3.8" ry="3.2" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.6"/>
      <circle cx="16" cy="19.5" r="2.2" fill="#C86D51"/>
    </svg>
  `,
  elbow: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M8 5H14.5L15.5 16L25 23.5L21 27.5L11 19.5C9.5 18 8.5 16 8 5Z" fill="#E6F4F1" stroke="#0F766E" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="12.5" cy="17.5" r="2.8" fill="#C86D51"/>
    </svg>
  `,
  shoulder: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 10C10 8.5 16 8.5 21.5 11C25 12.8 26.5 16.5 26 22L25.5 27.5H19V18.5L6.5 19.5L5 10Z" fill="#E6F4F1" stroke="#0F766E" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="22.5" cy="17.5" r="3" fill="#C86D51"/>
    </svg>
  `,
  hip: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M7 6H25C26.5 11.5 27 16 26 21L24.5 27.5H18.5L17.5 18H14.5L13.5 27.5H7.5L6 21C5 16 5.5 11.5 7 6Z" fill="#E6F4F1" stroke="#0F766E" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="25.2" cy="14.5" r="2.8" fill="#C86D51"/>
    </svg>
  `,
  thigh: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M10.5 5H21.5C22 13 21 20.5 19.5 27.5H12.5C11 20.5 10 13 10.5 5Z" fill="#E6F4F1" stroke="#0F766E" stroke-width="2" stroke-linejoin="round"/>
      <path d="M17.5 11L14 16.5H17L15 21.5" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  spine: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="11" y="5" width="10" height="4.5" rx="2" fill="#E6F4F1" stroke="#0F766E" stroke-width="1.8"/>
      <rect x="11" y="11.5" width="10" height="4.5" rx="2" fill="#E6F4F1" stroke="#0F766E" stroke-width="1.8"/>
      <rect x="11" y="18" width="10" height="4.5" rx="2" fill="#FDF1EC" stroke="#C86D51" stroke-width="1.8"/>
      <path d="M21.5 20.5C24 22.5 24.5 25 23.5 28" stroke="#D99B26" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,
  wrist: `
    <svg class="px-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M10 27V17L8 12.5C7.4 11.2 8.8 10 10 11L12 13.5V7.5C12 6.5 13.5 6.5 13.5 7.5V12.5V6.5C13.5 5.5 15.2 5.5 15.2 6.5V12.5V7C15.2 6 17 6 17 7V12.5V8.5C17 7.5 18.8 7.5 18.8 8.5V16.5C18.8 20 17.5 22 17 24V27H10Z" fill="#E6F4F1" stroke="#0F766E" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="11.5" cy="21" r="2.6" fill="#C86D51"/>
    </svg>
  `
};

window.PhysioApp.getRegionIconKey = function (regionOrId) {
  const s = (regionOrId || '').toLowerCase();
  if (s.includes('wrist') || s.includes('hand') || s.includes('carpal') || s.includes('quervain')) return 'wrist';
  if (s.includes('elbow') || s.includes('forearm') || s.includes('radial') || s.includes('cubital')) return 'elbow';
  if (s.includes('shoulder') || s.includes('cuff') || s.includes('frozen') || s.includes('ac joint') || s.includes('biceps')) return 'shoulder';
  if (s.includes('knee') || s.includes('patell') || s.includes('acl') || s.includes('pfp') || s.includes('menisc') || s.includes('itb')) return 'knee';
  if (s.includes('hip') || s.includes('glute') || s.includes('pelvis') || s.includes('groin') || s.includes('femoral')) return 'hip';
  if (s.includes('thigh') || s.includes('hamstring')) return 'thigh';
  if (s.includes('spine') || s.includes('lumbar') || s.includes('disc') || s.includes('cervical') || s.includes('neck') || s.includes('back') || s.includes('stenosis') || s.includes('spa')) return 'spine';
  return 'foot';
};

window.PhysioApp.pxIcon = function (name, extraClass) {
  const svg = window.PhysioApp.PIXEL_ICONS[name] || window.PhysioApp.PIXEL_ICONS.sparkle;
  if (!extraClass) return svg;
  return svg.replace('class="px-icon"', `class="px-icon ${extraClass}"`);
};

/* ==========================================================================
   Diagnostic "Guess Who?" — Medical-Atlas Zoomed Anatomical Portraits
   Uses crisp cropped views of our real anatomical plates + target landmark dot
   ========================================================================== */
function makeAnatPortrait(plate, vx, vy, size, px, py, color) {
  const ringR = Math.round(size * 0.14);
  const dotR = Math.round(size * 0.068);
  const strokeW = Math.max(2, Math.round(size * 0.025));
  return `
    <svg class="gw-art-svg" viewBox="${vx} ${vy} ${size} ${size}" fill="none" aria-hidden="true">
      <rect x="${vx}" y="${vy}" width="${size}" height="${size}" fill="#FFFFFF"/>
      <image href="assets/anatomy/${plate}.jpg" x="0" y="0" width="320" height="240" preserveAspectRatio="xMidYMid meet"/>
      <circle cx="${px}" cy="${py}" r="${ringR}" fill="${color}" fill-opacity="0.24" stroke="${color}" stroke-width="${strokeW * 0.7}" stroke-opacity="0.7"/>
      <circle cx="${px}" cy="${py}" r="${dotR}" fill="${color}" stroke="#FFFFFF" stroke-width="${strokeW}"/>
    </svg>
  `;
}

window.PhysioApp.GUESS_WHO_ART = {
  mystery: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#E2F2EE"/>
      <circle cx="32" cy="24" r="12" fill="#0D6E66"/>
      <path d="M12 58C13.5 45.5 21.5 39 32 39C42.5 39 50.5 45.5 52 58" fill="#2A9D8F"/>
      <path d="M28.5 20.5C28.5 18.2 30.1 16.8 32.3 16.8C34.4 16.8 35.8 18.1 35.8 19.9C35.8 21.7 33.8 22.4 32.7 23.6C32.2 24.1 32 24.8 32 25.8" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="32" cy="30.2" r="1.8" fill="#F3CC76"/>
    </svg>
  `,
  // Ankle & Foot
  achilles: makeAnatPortrait('ankle', 162, 62, 128, 242, 122, '#C85A39'),
  insertional_achilles: makeAnatPortrait('ankle', 166, 98, 124, 248, 168, '#DC2626'),
  plantar: makeAnatPortrait('foot', 18, 92, 140, 64, 170, '#C85A39'),
  ankle_sprain: makeAnatPortrait('ankle', 132, 84, 126, 196, 146, '#DC2626'),
  high_ankle: makeAnatPortrait('ankle', 132, 60, 126, 198, 120, '#DC2626'),
  shin_splints: makeAnatPortrait('shin', 100, 68, 134, 166, 134, '#C85A39'),
  pad_claudication: makeAnatPortrait('calf', 92, 42, 128, 156, 102, '#BE123C'),

  // Knee
  patellar: makeAnatPortrait('knee', 95, 56, 126, 158, 118, '#C85A39'),
  pfp: makeAnatPortrait('knee', 95, 38, 126, 158, 92, '#D99B26'),
  acl: makeAnatPortrait('knee', 95, 66, 126, 158, 130, '#4338CA'),
  meniscal_tear: makeAnatPortrait('knee', 104, 66, 124, 184, 130, '#DC2626'),
  knee_oa: makeAnatPortrait('knee', 96, 66, 126, 184, 130, '#B97A1B'),
  itb_syndrome: makeAnatPortrait('knee', 74, 54, 126, 124, 116, '#C85A39'),

  // Shoulder
  rotator_cuff: makeAnatPortrait('shoulder', 150, 64, 132, 230, 136, '#C85A39'),
  frozen_shoulder: makeAnatPortrait('shoulder', 142, 60, 128, 204, 122, '#0284C7'),
  ac_joint: makeAnatPortrait('shoulder', 134, 24, 128, 198, 74, '#DC2626'),
  lhb_tendon: makeAnatPortrait('shoulder', 154, 96, 126, 224, 164, '#C85A39'),
  shoulder_instab: makeAnatPortrait('shoulder', 142, 60, 128, 204, 122, '#4338CA'),

  // Hip & Thigh
  gluteal: makeAnatPortrait('hip', 146, 76, 134, 222, 142, '#C85A39'),
  hip_oa: makeAnatPortrait('hip', 114, 64, 134, 178, 128, '#B97A1B'),
  femoral_neck_fx: makeAnatPortrait('hip', 128, 72, 132, 194, 138, '#DC2626'),
  proximal_hamstring: makeAnatPortrait('thigh', 86, 30, 128, 142, 82, '#C85A39'),
  hamstring: makeAnatPortrait('thigh', 94, 70, 128, 158, 134, '#DC2626'),

  // Elbow & Wrist
  tennis_elbow: makeAnatPortrait('elbow_lateral', 42, 72, 136, 92, 136, '#C85A39'),
  radial_tunnel: makeAnatPortrait('elbow_lateral', 102, 86, 136, 172, 156, '#D99B26'),
  golfers_elbow: makeAnatPortrait('elbow_medial', 54, 60, 136, 108, 118, '#C85A39'),
  cubital_tunnel: makeAnatPortrait('elbow_medial', 46, 76, 134, 96, 140, '#7C3AED'),
  de_quervain: makeAnatPortrait('wrist', 80, 108, 132, 132, 184, '#C85A39'),
  carpal_tunnel: makeAnatPortrait('wrist', 90, 90, 132, 154, 162, '#7C3AED'),

  // Spine
  lumbar_disc: makeAnatPortrait('lumbar', 92, 20, 136, 156, 68, '#DC2626'),
  chronic_lbp: makeAnatPortrait('lumbar', 90, 10, 136, 156, 58, '#B97A1B'),
  lumbar_stenosis: makeAnatPortrait('lumbar', 92, 28, 136, 156, 78, '#0D6E66'),
  axial_spa: makeAnatPortrait('lumbar', 96, 32, 136, 176, 92, '#DC2626'),
  cervical_radic: makeAnatPortrait('cervical', 78, 42, 140, 126, 92, '#7C3AED')
};
