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
   Guess Who? — 16 High-Resolution Friendly 64x64 Illustrated Anatomy Portraits
   Crisp vector silhouettes with glowing pain-location markers & clinical cues
   ========================================================================== */
window.PhysioApp.GUESS_WHO_ART = {
  mystery: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#E6F4F1"/>
      <circle cx="32" cy="24" r="12" fill="#0F766E"/>
      <path d="M12 58C13.5 45.5 21.5 39 32 39C42.5 39 50.5 45.5 52 58" fill="#2A9D8F"/>
      <path d="M28.5 20.5C28.5 18.2 30.1 16.8 32.3 16.8C34.4 16.8 35.8 18.1 35.8 19.9C35.8 21.7 33.8 22.4 32.7 23.6C32.2 24.1 32 24.8 32 25.8" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="32" cy="30.2" r="1.8" fill="#F3CC76"/>
    </svg>
  `,
  achilles: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M26 8H40L41.5 35C42 42 44.5 46 43 50C41.5 54 34 55 24 54.5H13C9.5 54.5 9 49.5 13.5 47.5L24.5 42C26 39 26 28 26 8Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M39.5 10C40 24 41 36 42.5 46" stroke="#0F766E" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="40.8" cy="28" r="9" fill="#C86D51" fill-opacity="0.22"/>
      <circle cx="40.8" cy="28" r="4.5" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  insertional_achilles: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M26 8H40L41.5 35C42 42 44.5 46 43 50C41.5 54 34 55 24 54.5H13C9.5 54.5 9 49.5 13.5 47.5L24.5 42C26 39 26 28 26 8Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M39.5 10C40 24 41 36 42.5 46" stroke="#0F766E" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="42.5" cy="46.5" r="9.5" fill="#DC2626" fill-opacity="0.2"/>
      <circle cx="42.5" cy="46.5" r="4.8" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  patellar: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M21 6H43L41 28C42.5 33 42 39 40 45L39 58H25L24 45C22 39 21.5 33 23 28L21 6Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="32" cy="27" rx="8.5" ry="7.5" fill="#FFFFFF" stroke="#7A948A" stroke-width="2"/>
      <path d="M29 35V48M35 35V48" stroke="#0F766E" stroke-width="2.2" stroke-dasharray="3 2"/>
      <circle cx="32" cy="36.5" r="8" fill="#C86D51" fill-opacity="0.25"/>
      <circle cx="32" cy="36.5" r="4.2" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  pfp: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M21 6H43L41 28C42.5 33 42 39 40 45L39 58H25L24 45C22 39 21.5 33 23 28L21 6Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="28" r="14.5" fill="#D99B26" fill-opacity="0.28"/>
      <ellipse cx="32" cy="28" rx="8.5" ry="7.5" fill="#FFFFFF" stroke="#D99B26" stroke-width="2.2"/>
    </svg>
  `,
  tennis_elbow: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M16 8H28L30 29L48 54L35 58L22 36C19.5 31 17.5 22 16 8Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="24" cy="30" r="9" fill="#C86D51" fill-opacity="0.24"/>
      <circle cx="24" cy="30" r="4.5" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  radial_tunnel: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M16 8H28L30 29L48 54L35 58L22 36C19.5 31 17.5 22 16 8Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="36" cy="45" r="9.5" fill="#D99B26" fill-opacity="0.28"/>
      <circle cx="36" cy="45" r="4.5" fill="#D99B26" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  rotator_cuff: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M10 18C18 15 28 15 38 19C46 22.5 50 30 49 41L47.5 58H35V38L13 40L10 18Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="43" cy="36" r="10.5" fill="#C86D51" fill-opacity="0.25"/>
      <circle cx="43" cy="36" r="5" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  frozen_shoulder: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#EFF7FC"/>
      <path d="M10 18C18 15 28 15 38 19C46 22.5 50 30 49 41L47.5 58H35V38L13 40L10 18Z" fill="#D6E6F2" stroke="#5B86A6" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="39" cy="28" r="11" fill="#0284C7" fill-opacity="0.2"/>
      <path d="M39 20V36M31 28H47M33.5 22.5L44.5 33.5M44.5 22.5L33.5 33.5" stroke="#0284C7" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,
  gluteal: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M14 10H50C53 21 54 30 52 39L49 58H36L34 38H30L28 58H15L12 39C10 30 11 21 14 10Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="50" cy="29" r="9.5" fill="#C86D51" fill-opacity="0.25"/>
      <circle cx="50" cy="29" r="4.5" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  hip_oa: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M14 10H50C53 21 54 30 52 39L49 58H36L34 38H30L28 58H15L12 39C10 30 11 21 14 10Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="39" cy="30" r="9.5" fill="#B97A1B" fill-opacity="0.28"/>
      <path d="M43 24C36 24 34 34 42 36" stroke="#B97A1B" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `,
  plantar: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M10 38C10 28 22 25 36 30L54 37C58 39 58 46 52 48L22 49C14 49 10 45 10 38Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M22 46C32 43 42 43 50 45" stroke="#D99B26" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="21" cy="46.5" r="8.5" fill="#C86D51" fill-opacity="0.25"/>
      <circle cx="21" cy="46.5" r="4.2" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  ankle_sprain: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M26 8H40L41.5 35C42 42 44.5 46 43 50C41.5 54 34 55 24 54.5H13C9.5 54.5 9 49.5 13.5 47.5L24.5 42C26 39 26 28 26 8Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="29" cy="41" r="9.5" fill="#DC2626" fill-opacity="0.22"/>
      <circle cx="29" cy="41" r="4.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  high_ankle: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M26 8H40L41.5 35C42 42 44.5 46 43 50C41.5 54 34 55 24 54.5H13C9.5 54.5 9 49.5 13.5 47.5L24.5 42C26 39 26 28 26 8Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="24" y="23" width="18" height="7" rx="3.5" fill="#DC2626" fill-opacity="0.28" stroke="#DC2626" stroke-width="2"/>
    </svg>
  `,
  hamstring: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M21 6H43C44 24 42 42 39 58H25C22 42 20 24 21 6Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="11" fill="#DC2626" fill-opacity="0.18"/>
      <path d="M35 21L27 33H33L29 44L38 31H32L35 21Z" fill="#DC2626"/>
    </svg>
  `,
  acl: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M21 6H43L41 28C42.5 33 42 39 40 45L39 58H25L24 45C22 39 21.5 33 23 28L21 6Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="12" fill="#4338CA" fill-opacity="0.18"/>
      <path d="M26 26L38 38M38 26L26 38" stroke="#4338CA" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `,
  lumbar_disc: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <rect x="21" y="9" width="20" height="8" rx="3" fill="#0F766E"/>
      <rect x="21" y="20" width="20" height="8" rx="3" fill="#2A9D8F"/>
      <rect x="21" y="31" width="20" height="8" rx="3" fill="#C86D51"/>
      <path d="M42 35C46 39 48 44 45 50L48 56" stroke="#DC2626" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="43" cy="35" r="4" fill="#D99B26"/>
    </svg>
  `,
  ac_joint: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M10 18C18 15 28 15 38 19C46 22.5 50 30 49 41L47.5 58H35V38L13 40L10 18Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M14 21L38 19" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="38" cy="18.5" r="9.5" fill="#DC2626" fill-opacity="0.22"/>
      <circle cx="38" cy="18.5" r="4.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  lhb_tendon: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M10 18C18 15 28 15 38 19C46 22.5 50 30 49 41L47.5 58H35V38L13 40L10 18Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 25V46" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="31" r="9" fill="#C86D51" fill-opacity="0.25"/>
      <circle cx="32" cy="31" r="4.5" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  cervical_radic: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F5F3FF"/>
      <rect x="20" y="8" width="16" height="6.5" rx="2.5" fill="#6D28D9"/>
      <rect x="20" y="17" width="16" height="6.5" rx="2.5" fill="#7C3AED"/>
      <rect x="20" y="26" width="16" height="6.5" rx="2.5" fill="#C86D51"/>
      <path d="M36 29C44 33 49 40 48 54" stroke="#DC2626" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/>
      <circle cx="37" cy="29" r="4.5" fill="#D99B26" stroke="#FFFFFF" stroke-width="1.5"/>
    </svg>
  `,
  shoulder_instab: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M10 18C18 15 28 15 38 19C46 22.5 50 30 49 41L47.5 58H35V38L13 40L10 18Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="36" cy="30" r="9" fill="#FFFFFF" stroke="#4338CA" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M32 30H44M40 26L44 30L40 34" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  meniscal_tear: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M21 6H43L41 28C42.5 33 42 39 40 45L39 58H25L24 45C22 39 21.5 33 23 28L21 6Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M23 34H41" stroke="#0F766E" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="24" cy="34" r="8.5" fill="#DC2626" fill-opacity="0.22"/>
      <circle cx="24" cy="34" r="4.2" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  knee_oa: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#FEF9EC"/>
      <path d="M21 6H43L41 28C42.5 33 42 39 40 45L39 58H25L24 45C22 39 21.5 33 23 28L21 6Z" fill="#E8DFCE" stroke="#8C7756" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="33" r="11" fill="#B97A1B" fill-opacity="0.22"/>
      <path d="M24 33H40" stroke="#9C6514" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 3"/>
    </svg>
  `,
  itb_syndrome: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M21 6H43L41 28C42.5 33 42 39 40 45L39 58H25L24 45C22 39 21.5 33 23 28L21 6Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M42 10L41 36" stroke="#0F766E" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="41.5" cy="30" r="8.5" fill="#C86D51" fill-opacity="0.25"/>
      <circle cx="41.5" cy="30" r="4.2" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  shin_splints: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M22 6H42C43 24 41 42 38 58H26C23 42 21 24 22 6Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="23" y="24" width="6" height="24" rx="3" fill="#C86D51" fill-opacity="0.35" stroke="#C86D51" stroke-width="2"/>
    </svg>
  `,
  pad_claudication: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#FFF1F2"/>
      <path d="M22 6H42C43 24 41 42 38 58H26C23 42 21 24 22 6Z" fill="#F3D9DC" stroke="#9F5560" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 10V54" stroke="#BE123C" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="34" r="8.5" fill="#BE123C" fill-opacity="0.22"/>
      <path d="M29 34H35" stroke="#BE123C" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,
  proximal_hamstring: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M21 6H43C44 24 42 42 39 58H25C22 42 20 24 21 6Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="16" r="9.5" fill="#C86D51" fill-opacity="0.26"/>
      <circle cx="32" cy="16" r="4.5" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  femoral_neck_fx: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#FEF2F2"/>
      <path d="M14 10H50C53 21 54 30 52 39L49 58H36L34 38H30L28 58H15L12 39C10 30 11 21 14 10Z" fill="#F3D8D8" stroke="#A65E5E" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M36 22L43 29L38 33L44 39" stroke="#DC2626" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="40" cy="29" r="10" fill="#DC2626" fill-opacity="0.16"/>
    </svg>
  `,
  golfers_elbow: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M16 8H28L30 29L48 54L35 58L22 36C19.5 31 17.5 22 16 8Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="31" cy="29" r="9" fill="#C86D51" fill-opacity="0.24"/>
      <circle cx="31" cy="29" r="4.5" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  de_quervain: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <path d="M22 56V36L16 26C14.5 23.5 18 21 20.5 23L25 28V14C25 11.5 29 11.5 29 14V25V12C29 9.5 33 9.5 33 12V25V13C33 10.5 37 10.5 37 13V26V16C37 13.5 41 13.5 41 16V34C41 42 38 46 37 50V56H22Z" fill="#DCE6E0" stroke="#7A948A" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="22" cy="40" r="9" fill="#C86D51" fill-opacity="0.26"/>
      <circle cx="22" cy="40" r="4.5" fill="#C86D51" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  carpal_tunnel: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F5F3FF"/>
      <path d="M22 56V36L16 26C14.5 23.5 18 21 20.5 23L25 28V14C25 11.5 29 11.5 29 14V25V12C29 9.5 33 9.5 33 12V25V13C33 10.5 37 10.5 37 13V26V16C37 13.5 41 13.5 41 16V34C41 42 38 46 37 50V56H22Z" fill="#E4DCF5" stroke="#7C5FB3" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="30" cy="42" r="8.5" fill="#7C3AED" fill-opacity="0.25"/>
      <circle cx="30" cy="42" r="4.2" fill="#7C3AED" stroke="#FFFFFF" stroke-width="2"/>
      <path d="M27 21V15M31 20V13" stroke="#7C3AED" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  cubital_tunnel: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F5F3FF"/>
      <path d="M16 8H28L30 29L48 54L35 58L22 36C19.5 31 17.5 22 16 8Z" fill="#E4DCF5" stroke="#7C5FB3" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="29" cy="31" r="8.5" fill="#7C3AED" fill-opacity="0.26"/>
      <path d="M29 31L42 53" stroke="#7C3AED" stroke-width="2.6" stroke-dasharray="3 2" stroke-linecap="round"/>
      <circle cx="29" cy="31" r="4" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.8"/>
    </svg>
  `,
  chronic_lbp: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#FEF9EC"/>
      <rect x="22" y="10" width="20" height="8" rx="3" fill="#B97A1B" fill-opacity="0.5"/>
      <rect x="22" y="21" width="20" height="8" rx="3" fill="#B97A1B" fill-opacity="0.75"/>
      <rect x="22" y="32" width="20" height="8" rx="3" fill="#B97A1B"/>
      <circle cx="32" cy="32" r="16" fill="#D99B26" fill-opacity="0.16" stroke="#D99B26" stroke-width="1.8" stroke-dasharray="4 3"/>
    </svg>
  `,
  lumbar_stenosis: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#F4F7F5"/>
      <rect x="22" y="10" width="20" height="8" rx="3" fill="#0F766E"/>
      <rect x="22" y="21" width="20" height="8" rx="3" fill="#2A9D8F"/>
      <rect x="22" y="32" width="20" height="8" rx="3" fill="#0F766E"/>
      <path d="M26 42L21 56M38 42L43 56" stroke="#C86D51" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="28" r="5" fill="#D99B26" stroke="#FFFFFF" stroke-width="1.8"/>
    </svg>
  `,
  axial_spa: `
    <svg class="gw-art-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#FEF2F2"/>
      <rect x="23" y="8" width="18" height="36" rx="6" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="2.2"/>
      <path d="M26 16H38M26 24H38M26 32H38" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="24" cy="46" r="5" fill="#D99B26"/>
      <circle cx="40" cy="46" r="5" fill="#D99B26"/>
    </svg>
  `
};
