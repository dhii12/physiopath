/* ==========================================================================
   PhysioPath — Pain Location / Referral Pattern Maps & "Guess Who?" Bank
   Helps beginner physios rule out 70%+ of differentials by where patients point
   ========================================================================== */

window.PhysioApp = window.PhysioApp || {};

/**
 * Pain Location & Rule-Out Pattern per pathology
 * Includes exact palpation/pointing spot, referral zone, and nearby differentials
 */
window.PhysioApp.PAIN_MAPS = {
  achilles: {
    regionLabel: 'Posterior Ankle & Heel',
    pointingRule: 'Patients typically pinch or point 2–6 cm ABOVE the heel bone (mid-substance), NOT directly on the heel bone.',
    primaryZone: {
      label: 'Mid-Portion (2–6 cm above calcaneus)',
      detail: 'Classic mid-substance Achilles tendinopathy: localized thickening, tender to pinch, warms up with walking.'
    },
    referralZone: 'Rarely radiates far; occasional diffuse ache into the lower soleus/calf.',
    differentials: [
      {
        spot: 'Directly on the back of the heel bone (Enthesis)',
        likely: 'Insertional Achilles Tendinopathy / Retrocalcaneal Bursitis',
        tip: 'Rehab differs! Avoid dropping heel below horizontal (off a step) because dorsiflexion compresses the enthesis.'
      },
      {
        spot: 'Deep anterior to tendon / medial-lateral malleolus',
        likely: 'Posterior Ankle Impingement (Os Trigonum) or FHL Tendinopathy',
        tip: 'Worse with forced plantarflexion (pointing toes) rather than loading in dorsiflexion.'
      },
      {
        spot: 'Underneath the heel (medial plantar rim)',
        likely: 'Plantar Fasciopathy',
        tip: 'Sharp first-step morning pain under the sole rather than posterior tendon stiffness.'
      }
    ],
    // Interactive diagram hotspots (normalized 0-240 x 0-200 SVG space)
    diagramType: 'ankle',
    hotspots: [
      { id: 'primary', x: 148, y: 88, r: 16, type: 'primary', label: 'Mid-Substance (2–6 cm)', desc: 'Primary site: pinch-tender tendon belly. Tolerates full-range HSR well.' },
      { id: 'enthesis', x: 152, y: 132, r: 13, type: 'diff', label: 'Calcaneal Enthesis', desc: 'Rule-out: Insertional Achilles. Compression-sensitive — avoid heel drops off a step!' },
      { id: 'plantar', x: 120, y: 158, r: 13, type: 'diff', label: 'Inferior Heel', desc: 'Rule-out: Plantar Fasciopathy (first-step pain under the arch/heel).' }
    ]
  },
  patellar: {
    regionLabel: 'Anterior Knee',
    pointingRule: 'Classic "1-Finger Sign" directly on the inferior pole of the patella — NOT a whole-hand rub over the kneecap.',
    primaryZone: {
      label: 'Inferior Pole of Patella (Enthesis)',
      detail: 'Pinpoint pain right where the patellar tendon attaches to the bottom of the kneecap; rarely shifts location.'
    },
    referralZone: 'Stays tightly localized to the inferior pole; may extend slightly down the proximal tendon.',
    differentials: [
      {
        spot: 'Whole palm / diffuse ache around or behind the kneecap',
        likely: 'Patellofemoral Pain (PFP)',
        tip: 'PFP worsens with prolonged sitting ("movie sign") and stairs, and lacks the crisp 1-finger tendon pinpoint.'
      },
      {
        spot: 'Lower down on the bony bump of the shin (Tibial Tuberosity)',
        likely: 'Osgood-Schlatter (adolescents) or Distal Patellar Enthesopathy',
        tip: 'Check age and bony prominence; load management still applies.'
      },
      {
        spot: 'Deep behind the tendon, worse with full knee straightening',
        likely: 'Infrapatellar Fat Pad (Hoffa’s) Irritation',
        tip: 'Puffy either side of the tendon; aggravated by hyperextension rather than energy-storage loading.'
      }
    ],
    diagramType: 'knee',
    hotspots: [
      { id: 'primary', x: 120, y: 108, r: 12, type: 'primary', label: 'Inferior Pole (1-Finger)', desc: 'Primary site: pinpoint enthesis pain on SLDS. Rules out diffuse PFP immediately.' },
      { id: 'pfp', x: 120, y: 74, r: 22, type: 'diff', label: 'Peripatellar / Diffuse', desc: 'Rule-out: Patellofemoral Pain (palm-sized ache around/behind kneecap).' },
      { id: 'fatpad', x: 146, y: 118, r: 11, type: 'diff', label: 'Medial/Lateral Fat Pad', desc: 'Rule-out: Hoffa’s Fat Pad (pinches on full knee extension).' },
      { id: 'tibtub', x: 120, y: 146, r: 12, type: 'diff', label: 'Tibial Tuberosity', desc: 'Rule-out: Osgood-Schlatter / Distal insertion.' }
    ]
  },
  tennis_elbow: {
    regionLabel: 'Lateral Elbow & Forearm',
    pointingRule: 'Enthesis (bony epicondyle) vs. Mid-Substance (2–4 cm distal) vs. Radial Tunnel (4–6 cm distal) narrows diagnosis immediately.',
    primaryZone: {
      label: 'Lateral Epicondyle Enthesis (ECRB Origin)',
      detail: 'Pinpoint tenderness directly on or just anterior-distal to the lateral epicondyle; reproduces with resisted wrist/middle-finger extension.'
    },
    referralZone: 'Frequently refers a dull ache 4–8 cm down the dorsal-radial forearm extensor wad.',
    differentials: [
      {
        spot: '2–3 cm distal in the muscular belly (Mid-Substance / Myotendinous)',
        likely: 'ECRB Mid-Substance Tendinopathy or Extensor Muscle Strain',
        tip: 'Usually recovers slightly faster than bony enthesis involvement and tolerates earlier isotonic loading.'
      },
      {
        spot: '4–6 cm distal over the radial head / supinator arch',
        likely: 'Radial Tunnel Syndrome (PIN Nerve Entrapment)',
        tip: 'Deep aching forearm pain, worse with resisted supination and at night — not directly tender on the bony epicondyle.'
      },
      {
        spot: 'Posterolateral joint line with catching/clunking',
        likely: 'Radiohumeral Joint / Plica or Cervical C6 Referral',
        tip: 'Always screen neck rotation/Spurling’s if lateral elbow pain has tingling or fails local loading.'
      }
    ],
    diagramType: 'elbow',
    hotspots: [
      { id: 'primary', x: 102, y: 82, r: 13, type: 'primary', label: 'Lateral Epicondyle (Enthesis)', desc: 'Primary site: classic bony ECRB origin tenderness. Sharp with palm-down gripping.' },
      { id: 'mid', x: 122, y: 110, r: 14, type: 'referral', label: 'Mid-Substance / Extensor Belly', desc: 'Common referral zone OR mid-substance tendinopathy (distal to bony epicondyle).' },
      { id: 'radial', x: 138, y: 144, r: 13, type: 'diff', label: 'Radial Tunnel (4–6 cm distal)', desc: 'Rule-out: Posterior Interosseous Nerve irritation (deep ache, worse with supination).' }
    ]
  },
  rotator_cuff: {
    regionLabel: 'Lateral Shoulder & Upper Arm',
    pointingRule: 'Patients almost ALWAYS rub the mid-lateral deltoid ("shoulder badge" area) — NOT the top of the shoulder!',
    primaryZone: {
      label: 'Lateral Deltoid / Subacromial Referral Zone',
      detail: 'Classic C5/supraspinatus referral: patients place their hand over the outer upper arm (deltoid insertion), often with a painful arc (60–120°).'
    },
    referralZone: 'Refers down the outer upper arm to the deltoid tuberosity; rarely crosses below the elbow (if it does, think cervical spine!).',
    differentials: [
      {
        spot: '1-finger pinpoint right on top of the shoulder bump',
        likely: 'AC Joint Sprain / Osteoarthritis',
        tip: 'Positive horizontal cross-body adduction test; localized strictly to the AC joint.'
      },
      {
        spot: 'Deep anterior crease of the shoulder',
        likely: 'Long Head of Biceps (LHB) Tendinopathy or Anterior Labrum',
        tip: 'Tender in the bicipital groove; aggravated by eccentric biceps/cocking loads.'
      },
      {
        spot: 'Upper trapezius / medial scapula + pain below elbow',
        likely: 'Cervical Radiculopathy (C5/C6)',
        tip: 'Check neck ROM and neural symptoms — shoulder tests may look falsely positive.'
      }
    ],
    diagramType: 'shoulder',
    hotspots: [
      { id: 'primary', x: 138, y: 106, r: 20, type: 'primary', label: 'Mid-Lateral Deltoid', desc: 'Primary referral site for Rotator Cuff (RCRSP). Painful arc 60–120°.' },
      { id: 'ac', x: 118, y: 54, r: 12, type: 'diff', label: 'AC Joint (Top Bump)', desc: 'Rule-out: AC joint pathology (1-finger sign on top; hurts reaching across chest).' },
      { id: 'biceps', x: 96, y: 92, r: 12, type: 'diff', label: 'Anterior Groove', desc: 'Rule-out: Long Head of Biceps tendinopathy.' },
      { id: 'neck', x: 76, y: 46, r: 14, type: 'diff', label: 'Upper Trap / Cervical', desc: 'Rule-out: Cervical spine referral (especially if pain goes below the elbow).' }
    ]
  },
  gluteal: {
    regionLabel: 'Lateral Hip & Thigh',
    pointingRule: 'Patients point squarely to the bony outer hip (Greater Trochanter) — NOT the front groin crease!',
    primaryZone: {
      label: 'Greater Trochanter (Lateral Hip)',
      detail: 'Directly tender to palpation over the bony outer hip; provoked by lying on that side, crossing legs, or 30s single-leg stance.'
    },
    referralZone: 'Commonly radiates down the outer thigh (ITB line) toward the outer knee, occasionally to the lateral calf.',
    differentials: [
      {
        spot: 'Deep anterior groin crease ("C-Sign" cupping the hip)',
        likely: 'Hip Osteoarthritis or Femoroacetabular Impingement (FAI)',
        tip: 'Groin pain + stiff hip internal rotation strongly rules IN intra-articular hip joint pathology, not GTPS.'
      },
      {
        spot: 'Deep central buttock + shooting below the knee',
        likely: 'Lumbar Radiculopathy (L5/S1) or Deep Gluteal Syndrome',
        tip: 'Check lumbar spine and straight-leg raise; GTPS rarely causes pins/needles.'
      },
      {
        spot: 'Sit-bone (Ischial Tuberosity) worse with hard chairs',
        likely: 'Proximal Hamstring Tendinopathy',
        tip: 'Sitting on hard surfaces is the hallmark trigger, not side-lying.'
      }
    ],
    diagramType: 'hip',
    hotspots: [
      { id: 'primary', x: 152, y: 88, r: 16, type: 'primary', label: 'Greater Trochanter', desc: 'Primary site: outer hip bone. Aggravated by side-lying & leg crossing.' },
      { id: 'referral', x: 156, y: 138, r: 16, type: 'referral', label: 'Lateral Thigh Referral', desc: 'Common referral zone down the outer thigh toward the knee.' },
      { id: 'groin', x: 102, y: 98, r: 15, type: 'diff', label: 'Anterior Groin (C-Sign)', desc: 'Rule-out: Hip OA / FAI / Labral tear (intra-articular joint).' },
      { id: 'ischial', x: 84, y: 132, r: 12, type: 'diff', label: 'Sit-Bone (Ischial)', desc: 'Rule-out: Proximal Hamstring Tendinopathy.' }
    ]
  },
  plantar: {
    regionLabel: 'Plantar Heel & Arch',
    pointingRule: 'Pinpoint tender at the medial-inferior heel tubercle — sharp on the very first step out of bed.',
    primaryZone: {
      label: 'Medial Calcaneal Tubercle (Enthesis)',
      detail: 'Classic insertion site of the plantar aponeurosis on the inner-bottom edge of the heel.'
    },
    referralZone: 'May ache forward along the medial longitudinal arch of the foot.',
    differentials: [
      {
        spot: 'Sides of the heel bone (medial & lateral squeeze hurts)',
        likely: 'Calcaneal Stress Fracture',
        tip: 'Worsens progressively the MORE you walk (doesn’t warm up!) and hurts at rest/night.'
      },
      {
        spot: 'Inner ankle behind medial malleolus + burning into sole',
        likely: 'Tarsal Tunnel Syndrome / Tibial Nerve Irritation',
        tip: 'Burning, tingling, or numbness into the toes points to neural entrapment.'
      },
      {
        spot: 'Central heel pad (deep bruise feeling)',
        likely: 'Heel Fat Pad Syndrome',
        tip: 'Feels like stepping on a stone directly under the center of the heel; tender centrally rather than medially.'
      }
    ],
    diagramType: 'foot',
    hotspots: [
      { id: 'primary', x: 96, y: 132, r: 15, type: 'primary', label: 'Medial Heel Enthesis', desc: 'Primary site: sharp first-step morning pain at the medial calcaneal tubercle.' },
      { id: 'arch', x: 136, y: 118, r: 14, type: 'referral', label: 'Medial Arch', desc: 'Common referral along the plantar fascia band.' },
      { id: 'stress', x: 76, y: 104, r: 13, type: 'diff', label: 'Lateral/Medial Heel Wall', desc: 'Rule-out: Calcaneal Stress Fracture (positive squeeze test, worsens with load).' }
    ]
  },
  ankle_sprain: {
    regionLabel: 'Lateral Ankle Complex',
    pointingRule: 'Anterolateral hollow just in front of the outer ankle bone (ATFL) — check above the joint for high ankle sprain!',
    primaryZone: {
      label: 'ATFL (Anterolateral Joint Line)',
      detail: 'Most commonly injured ligament in inversion sprains; localized swelling and tenderness anterior-inferior to the lateral malleolus.'
    },
    referralZone: 'Bruising often tracks down to the outer edge of the foot via gravity.',
    differentials: [
      {
        spot: 'Higher up between tibia & fibula (above ankle crease)',
        likely: 'High Ankle Sprain (Syndesmosis)',
        tip: 'Crucial catch! Takes 2–3x longer to heal; positive squeeze & external rotation tests.'
      },
      {
        spot: 'Bony bump on the outer midfoot (Base of 5th Metatarsal)',
        likely: '5th Metatarsal Avulsion / Jones Fracture',
        tip: 'Part of Ottawa Ankle Rules — always palpate the base of the 5th MT!'
      }
    ],
    diagramType: 'ankle',
    hotspots: [
      { id: 'primary', x: 114, y: 122, r: 15, type: 'primary', label: 'ATFL (Anterolateral)', desc: 'Primary site: anterior-inferior to outer ankle bone.' },
      { id: 'high', x: 118, y: 74, r: 14, type: 'diff', label: 'Anterior Syndesmosis', desc: 'Rule-out: High Ankle Sprain (pain above joint line; longer rehab!).' },
      { id: 'fifthmt', x: 76, y: 152, r: 12, type: 'diff', label: 'Base of 5th MT', desc: 'Rule-out: Fracture (Ottawa Ankle Rules bony palpation site).' }
    ]
  },
  hamstring: {
    regionLabel: 'Posterior Thigh',
    pointingRule: 'Mid-belly pull (4–8 wks) vs. High sit-bone tendon (10–16+ wks): location changes prognosis dramatically!',
    primaryZone: {
      label: 'Mid-Posterior Thigh (Biceps Femoris Belly)',
      detail: 'Classic sprint-mechanism muscle strain; acute sharp grab in mid-thigh with localized tenderness.'
    },
    referralZone: 'Mild aching along the posterior thigh; no numbness or tingling.',
    differentials: [
      {
        spot: 'Right on the sit-bone (Ischial Tuberosity)',
        likely: 'Proximal Free-Tendon Strain or Proximal Hamstring Tendinopathy',
        tip: 'Much slower recovery! Free-tendon strains often need 10–16+ weeks.'
      },
      {
        spot: 'Diffuse line from buttock past the knee into calf',
        likely: 'Sciatic Nerve / Lumbar Referred Pain',
        tip: 'Gradual onset or back stiffness + positive slump test points to neural referral, not a muscle tear.'
      }
    ],
    diagramType: 'thigh',
    hotspots: [
      { id: 'primary', x: 120, y: 106, r: 18, type: 'primary', label: 'Mid-Belly (Biceps Femoris)', desc: 'Primary site: faster healing muscle belly (~6–9 wks).' },
      { id: 'proximal', x: 118, y: 54, r: 14, type: 'diff', label: 'Proximal Free Tendon', desc: 'Rule-out: Proximal tendon involvement (doubles recovery timeline!).' },
      { id: 'sciatic', x: 144, y: 152, r: 13, type: 'diff', label: 'Posterior Knee -> Calf', desc: 'Rule-out: Sciatic/lumbar referral if pain crosses below the knee.' }
    ]
  },
  acl: {
    regionLabel: 'Deep Intra-Articular Knee',
    pointingRule: 'Deep, diffuse intra-articular knee swelling & instability — patients point "inside the joint" rather than one surface spot.',
    primaryZone: {
      label: 'Deep Central Joint / Effusion',
      detail: 'Post-op joint effusion and anterior graft donor-site soreness (patellar/quad tendon) or posterior medial thigh (hamstring graft).'
    },
    referralZone: 'Mild diffuse stiffness around the joint line and donor harvest site.',
    differentials: [
      {
        spot: 'Sharp localized medial or lateral joint-line catching',
        likely: 'Concomitant Meniscal Repair / Tear',
        tip: 'Meniscal repairs often restrict early weight-bearing or deep flexion > 90° for 4–6 weeks.'
      },
      {
        spot: 'Localized calf tightness, warmth & swelling',
        likely: 'Post-Op DVT (Red Flag)',
        tip: 'Always screen post-surgical patients for calf swelling/erythema.'
      }
    ],
    diagramType: 'knee',
    hotspots: [
      { id: 'primary', x: 120, y: 92, r: 22, type: 'primary', label: 'Deep Central Joint', desc: 'Intra-articular graft remodeling zone & effusion monitoring.' },
      { id: 'meniscus', x: 86, y: 102, r: 12, type: 'diff', label: 'Medial Joint Line', desc: 'Check concomitant meniscal repair restrictions.' }
    ]
  },
  lumbar_disc: {
    regionLabel: 'Lumbar Spine & Dermatomal Leg',
    pointingRule: 'Watch for Centralization: pain retreating UP the leg toward the lower back is your #1 positive sign!',
    primaryZone: {
      label: 'Lower Lumbar -> Buttock -> Posterior/Lateral Leg',
      detail: 'Nerve-root irritation follows a dermatomal band (often L5 lateral leg/dorsum of foot or S1 posterior calf/sole).'
    },
    referralZone: 'Radiates below the knee into calf, shin, or foot (often sharper in the leg than the back!).',
    differentials: [
      {
        spot: 'Belt-line low back ache ONLY (never below knee)',
        likely: 'Non-Specific Mechanical Low Back Pain / Facet Irritation',
        tip: 'No radicular leg referral or neural tension signs.'
      },
      {
        spot: 'Saddle numbness (groin/perineum) + bladder/bowel change',
        likely: 'Cauda Equina Syndrome (EMERGENCY)',
        tip: 'Immediate emergency surgical referral — never miss this screen!'
      }
    ],
    diagramType: 'spine',
    hotspots: [
      { id: 'primary', x: 118, y: 62, r: 16, type: 'primary', label: 'Lumbar Segment (L4–S1)', desc: 'Source level — watch for symptoms centralizing back up here.' },
      { id: 'referral', x: 132, y: 140, r: 18, type: 'referral', label: 'Dermatomal Leg Referral', desc: 'Classic L5/S1 radicular pain radiating below the knee.' },
      { id: 'cauda', x: 106, y: 102, r: 12, type: 'diff', label: 'Saddle Region (Red Flag)', desc: 'EMERGENCY screen: numbness here + bladder/bowel changes = ED immediately.' }
    ]
  }
};

/**
 * "Guess Who?" Clinical Reasoning & Rule-Out Game — 16 Playable Differentials!
 * Includes classic look-alikes (Insertional vs Mid-Portion Achilles, PFP vs Patellar,
 * Frozen Shoulder vs RCRSP, Radial Tunnel vs Tennis Elbow, Hip OA vs Gluteal, High vs Low Ankle)
 */
window.PhysioApp.GUESS_WHO_CASES = [
  {
    id: 'achilles',
    timelineId: 'achilles',
    name: 'Mid-Portion Achilles',
    region: 'Foot & Ankle',
    isTendon: true,
    pinpointOneFinger: true,
    morningStiffness: true,
    warmsUp: true,
    compressionDriven: false,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: false,
    clue: 'A 38yo runner ramped up hill sprints 3 weeks ago and pinches a tender thickened spot 4 cm above the heel bone every morning.'
  },
  {
    id: 'insertional_achilles',
    timelineId: 'achilles',
    name: 'Insertional Achilles',
    region: 'Foot & Ankle',
    isTendon: true,
    pinpointOneFinger: true,
    morningStiffness: true,
    warmsUp: true,
    compressionDriven: true,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: true,
    clue: 'A 46yo walker points directly to the back of the heel bone where shoe counters rub; calf stretches off a step make it sharply worse.'
  },
  {
    id: 'patellar',
    timelineId: 'patellar',
    name: 'Patellar Tendinopathy',
    region: 'Knee',
    isTendon: true,
    pinpointOneFinger: true,
    morningStiffness: true,
    warmsUp: true,
    compressionDriven: false,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: true,
    clue: 'A 24yo volleyball player uses ONE finger to point right at the bottom tip of the kneecap — sharp when landing jumps.'
  },
  {
    id: 'pfp',
    timelineId: 'patellar',
    name: 'Patellofemoral Pain (PFP)',
    region: 'Knee',
    isTendon: false,
    pinpointOneFinger: false,
    morningStiffness: false,
    warmsUp: false,
    compressionDriven: true,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: false,
    clue: 'A 28yo runner rubs their whole palm around and behind the kneecap — aches descending stairs and after sitting in a cinema.'
  },
  {
    id: 'tennis_elbow',
    timelineId: 'tennis_elbow',
    name: 'Tennis Elbow (Enthesis)',
    region: 'Elbow & Forearm',
    isTendon: true,
    pinpointOneFinger: true,
    morningStiffness: true,
    warmsUp: false,
    compressionDriven: false,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: true,
    jointStiffPassive: false,
    enthesisBony: true,
    clue: 'A 45yo carpenter points with 1 finger to the bony outer elbow bump — sharp pain pouring a kettle or lifting palm-down.'
  },
  {
    id: 'radial_tunnel',
    timelineId: 'tennis_elbow',
    name: 'Radial Tunnel Syndrome',
    region: 'Elbow & Forearm',
    isTendon: false,
    pinpointOneFinger: false,
    morningStiffness: false,
    warmsUp: false,
    compressionDriven: true,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: true,
    jointStiffPassive: false,
    enthesisBony: false,
    clue: 'A 42yo mechanic has a deep, aching forearm pain 5 cm BELOW the outer elbow — worse twisting a screwdriver and aching at night.'
  },
  {
    id: 'rotator_cuff',
    timelineId: 'rotator_cuff',
    name: 'Rotator Cuff (RCRSP)',
    region: 'Shoulder',
    isTendon: true,
    pinpointOneFinger: false,
    morningStiffness: false,
    warmsUp: false,
    compressionDriven: true,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: true,
    jointStiffPassive: false,
    enthesisBony: false,
    clue: 'A 52yo painter rubs the mid-outer upper arm with a painful arc reaching overhead, but passive shoulder rotation is full.'
  },
  {
    id: 'frozen_shoulder',
    timelineId: 'rotator_cuff',
    name: 'Frozen Shoulder',
    region: 'Shoulder',
    isTendon: false,
    pinpointOneFinger: false,
    morningStiffness: true,
    warmsUp: false,
    compressionDriven: false,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: true,
    jointStiffPassive: true,
    enthesisBony: false,
    clue: 'A 55yo teacher has severe deep night-time shoulder pain and a hard bony-like block losing >50% of BOTH active and passive external rotation.'
  },
  {
    id: 'gluteal',
    timelineId: 'gluteal',
    name: 'Gluteal Tendinopathy',
    region: 'Hip & Pelvis',
    isTendon: true,
    pinpointOneFinger: true,
    morningStiffness: true,
    warmsUp: false,
    compressionDriven: true,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: true,
    clue: 'A 54yo walker points straight to the bony outer hip — throbs lying on that side in bed and flares after crossing legs.'
  },
  {
    id: 'hip_oa',
    timelineId: 'gluteal',
    name: 'Hip OA / FAI (Joint)',
    region: 'Hip & Pelvis',
    isTendon: false,
    pinpointOneFinger: false,
    morningStiffness: true,
    warmsUp: false,
    compressionDriven: true,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: true,
    enthesisBony: false,
    clue: 'A 61yo cups the front groin crease ("C-Sign"), struggles to put on socks, and has stiff, painful passive hip internal rotation.'
  },
  {
    id: 'plantar',
    timelineId: 'plantar',
    name: 'Plantar Fasciopathy',
    region: 'Foot & Ankle',
    isTendon: true,
    pinpointOneFinger: true,
    morningStiffness: true,
    warmsUp: true,
    compressionDriven: true,
    traumaPop: false,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: true,
    clue: 'A 41yo nurse dreads the very first step out of bed — pinpoint stab under the inner heel bone that eases after 10 minutes.'
  },
  {
    id: 'ankle_sprain',
    timelineId: 'ankle_sprain',
    name: 'Lateral Ankle Sprain',
    region: 'Foot & Ankle',
    isTendon: false,
    pinpointOneFinger: true,
    morningStiffness: false,
    warmsUp: false,
    compressionDriven: false,
    traumaPop: true,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: false,
    clue: 'A 27yo rolled their foot inward landing on another player’s shoe; tender right in front of the outer ankle bone (ATFL).'
  },
  {
    id: 'high_ankle',
    timelineId: 'ankle_sprain',
    name: 'High Ankle (Syndesmosis)',
    region: 'Foot & Ankle',
    isTendon: false,
    pinpointOneFinger: false,
    morningStiffness: false,
    warmsUp: false,
    compressionDriven: false,
    traumaPop: true,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: false,
    clue: 'A 25yo rugby player had their foot twisted outward in a tackle — pain sits ABOVE the ankle crease and hurts on tibia-fibula squeeze.'
  },
  {
    id: 'hamstring',
    timelineId: 'hamstring',
    name: 'Hamstring Strain (Gr II)',
    region: 'Thigh',
    isTendon: false,
    pinpointOneFinger: false,
    morningStiffness: false,
    warmsUp: false,
    compressionDriven: false,
    traumaPop: true,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: false,
    clue: 'A 29yo soccer player felt a sudden sharp grab in the mid-back of the thigh at top sprint speed and pulled up immediately.'
  },
  {
    id: 'acl',
    timelineId: 'acl',
    name: 'ACL Tear / Post-Op',
    region: 'Knee',
    isTendon: false,
    pinpointOneFinger: false,
    morningStiffness: false,
    warmsUp: false,
    compressionDriven: false,
    traumaPop: true,
    radiatesBelowKnee: false,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: false,
    clue: 'A 22yo pivoted on a planted foot, heard a loud "pop" with rapid deep knee swelling, and felt the knee give way.'
  },
  {
    id: 'lumbar_disc',
    timelineId: 'lumbar_disc',
    name: 'Lumbar Disc / Sciatica',
    region: 'Spine',
    isTendon: false,
    pinpointOneFinger: false,
    morningStiffness: true,
    warmsUp: false,
    compressionDriven: false,
    traumaPop: false,
    radiatesBelowKnee: true,
    upperLimb: false,
    jointStiffPassive: false,
    enthesisBony: false,
    clue: 'A 36yo bent to lift a heavy box and now has sharp electric pain shooting down the buttock past the knee into the outer calf.'
  }
];

window.PhysioApp.GUESS_WHO_QUESTIONS = [
  {
    id: 'upper_limb',
    category: 'Body Region',
    text: 'Is the primary problem in the upper limb (shoulder or elbow)?',
    attr: 'upperLimb',
    yesAnswer: 'Yes — symptoms are in the upper limb.',
    noAnswer: 'No — this presentation is in the lower limb or spine.',
    pearl: 'Body region + pain map immediately eliminates 60–75% of conditions on your differential list.'
  },
  {
    id: 'trauma_pop',
    category: 'Mechanism',
    text: 'Was there a sudden acute trauma, sprain, or audible "pop"/pull?',
    attr: 'traumaPop',
    yesAnswer: 'Yes — distinct acute injury moment (roll, tackle twist, sprint grab, or pivot pop).',
    noAnswer: 'No — gradual overload or non-traumatic onset.',
    pearl: 'Separating acute structural trauma from gradual load-intolerance instantly splits your reasoning tree.'
  },
  {
    id: 'is_tendon',
    category: 'Tissue Type',
    text: 'Is it a true load-related tendon/fascia overuse condition?',
    attr: 'isTendon',
    yesAnswer: 'Yes — classic load-dependent tendon/aponeurosis behavior.',
    noAnswer: 'No — joint capsule, ligament, muscle belly, nerve tunnel, or disc.',
    pearl: 'Knowing tendon vs. joint/nerve/muscle completely changes your loading & conservative buffer.'
  },
  {
    id: 'pinpoint',
    category: '1-Finger Sign',
    text: 'Can the patient point to the pain with ONE finger (pinpoint vs. whole palm/diffuse)?',
    attr: 'pinpointOneFinger',
    yesAnswer: 'Yes — crisp 1-finger pinpoint spot (rules out diffuse joint/PFP/radial tunnel!).',
    noAnswer: 'No — pain is palm-sized, deep inside the joint, or radiates along a band.',
    pearl: 'The 1-Finger Sign cleanly separates Patellar Tendinopathy from PFP and Tennis Elbow from Radial Tunnel!'
  },
  {
    id: 'enthesis',
    category: 'Anatomy Site',
    text: 'Does the pain sit directly on a bony attachment (enthesis) rather than mid-substance or soft tissue?',
    attr: 'enthesisBony',
    yesAnswer: 'Yes — directly on the bony enthesis (compression-sensitive!).',
    noAnswer: 'No — mid-substance tendon, muscle belly, joint line, or nerve pathway.',
    pearl: 'Enthesis vs. mid-substance (e.g., Insertional vs. Mid-Portion Achilles) directly dictates whether stretching is safe!'
  },
  {
    id: 'joint_stiff',
    category: 'Passive ROM',
    text: 'Is passive joint range of motion markedly restricted (capsular/bony block)?',
    attr: 'jointStiffPassive',
    yesAnswer: 'Yes — significant loss of passive rotation/ROM (Frozen Shoulder or Hip OA!).',
    noAnswer: 'No — passive joint motion is relatively preserved.',
    pearl: 'Always check passive rotation! It catches Frozen Shoulder vs. RCRSP and Hip OA vs. Gluteal Tendinopathy in 10 seconds.'
  },
  {
    id: 'compression',
    category: 'Aggravators',
    text: 'Is direct compression (lying on that side, crossing legs, shoe counter, or sitting) a major trigger?',
    attr: 'compressionDriven',
    yesAnswer: 'Yes — compressive load or direct pressure strongly provokes it.',
    noAnswer: 'No — primarily tensile/impact or shear driven.',
    pearl: 'Spotting compression-driven pain stops beginner physios from prescribing aggravating stretches!'
  },
  {
    id: 'warms_up',
    category: 'Load Behavior',
    text: 'Does it classically "warm up" during activity, then stiffen later or next morning?',
    attr: 'warmsUp',
    yesAnswer: 'Yes — classic lower-limb tendon warm-up phenomenon.',
    noAnswer: 'No — does not follow the classic warm-up-then-morning-flare pattern.',
    pearl: 'Energy-storage tendons (Achilles, Patellar, Plantar) warm up mid-session, tricking patients into overdoing it.'
  },
  {
    id: 'radiates',
    category: 'Neural Screen',
    text: 'Does sharp electric pain radiate below the knee in a dermatomal nerve pattern?',
    attr: 'radiatesBelowKnee',
    yesAnswer: 'Yes — radicular symptoms shoot past the knee into calf/shin/foot.',
    noAnswer: 'No — stays local or refers only briefly.',
    pearl: 'Pain radiating past the knee immediately flags lumbar radiculopathy over local hip/hamstring injury.'
  }
];


/* ==========================================================================
   Pain Maps for Extended 10 Core Physio Pathologies (20 Total)
   ========================================================================== */
Object.assign(window.PhysioApp.PAIN_MAPS, {
  insertional_achilles: {
    regionLabel: 'Posterior Calcaneus (Heel Bone)',
    pointingRule: 'Patients point DIRECTLY onto the bony back of the heel (< 2 cm from insertion) — NOT higher up in the tendon belly!',
    primaryZone: {
      label: 'Calcaneal Enthesis (Back of Heel Bone)',
      detail: 'Directly tender where the Achilles attaches onto the heel bone; irritated by stiff shoe counters and deep calf stretches.'
    },
    referralZone: 'Tightly localized to the posterior heel; may ache slightly into the distal tendon.',
    differentials: [
      { spot: '2–6 cm higher up in the narrow tendon belly', likely: 'Mid-Portion Achilles Tendinopathy', tip: 'Tolerates full-range heel drops well, unlike Insertional!' },
      { spot: 'Underneath the heel (sole of foot)', likely: 'Plantar Fasciopathy', tip: 'Sharp first-step pain under the arch/heel.' }
    ],
    diagramType: 'ankle',
    hotspots: [
      { id: 'primary', x: 152, y: 134, r: 15, type: 'primary', label: 'Calcaneal Enthesis', desc: 'Primary site: compression-sensitive attachment. Keep heel raises on FLAT ground!' },
      { id: 'mid', x: 148, y: 88, r: 14, type: 'diff', label: 'Mid-Portion (2–6 cm up)', desc: 'Rule-out: Mid-Portion Achilles (different rehab — tolerates step drops).' },
      { id: 'plantar', x: 120, y: 158, r: 12, type: 'diff', label: 'Inferior Heel', desc: 'Rule-out: Plantar Fasciopathy.' }
    ]
  },
  golfers_elbow: {
    regionLabel: 'Medial Elbow & Inner Forearm',
    pointingRule: '1-finger pinpoint on the bony inner elbow bump — always ask if pinky/ring fingers tingle!',
    primaryZone: {
      label: 'Medial Epicondyle (Flexor-Pronator Origin)',
      detail: 'Tender directly on or just distal to the inner elbow bump; hurts with resisted wrist flexion/pronation and heavy pulling.'
    },
    referralZone: 'Often refers a dull ache down the inner forearm flexor muscles.',
    differentials: [
      { spot: 'Behind the inner bump + pinky/ring finger tingling', likely: 'Cubital Tunnel (Ulnar Nerve Irritation)', tip: 'Worse with prolonged elbow bending (phone/sleeping).' },
      { spot: 'Deep joint-line pop in throwing athlete', likely: 'UCL (Medial Ligament) Sprain', tip: 'Valgus stress reproduces instability/pain.' }
    ],
    diagramType: 'elbow',
    hotspots: [
      { id: 'primary', x: 98, y: 82, r: 14, type: 'primary', label: 'Medial Epicondyle', desc: 'Primary site: flexor-pronator origin. Provoked by heavy pulling & golf swings.' },
      { id: 'forearm', x: 124, y: 118, r: 14, type: 'referral', label: 'Inner Forearm Flexors', desc: 'Common referral zone down the flexor wad.' },
      { id: 'ulnar', x: 82, y: 98, r: 12, type: 'diff', label: 'Cubital Tunnel (Behind Bump)', desc: 'Rule-out: Ulnar nerve irritation if 4th/5th fingers tingle!' }
    ]
  },
  proximal_hamstring: {
    regionLabel: 'Deep Buttock / Sit-Bone',
    pointingRule: 'Patients point right under the sit-bone (ischial tuberosity) — sitting on hard chairs is the #1 clue!',
    primaryZone: {
      label: 'Ischial Tuberosity (Sit-Bone Attachment)',
      detail: 'Deep localized buttock/gluteal-fold pain right on the sit-bone; flares with sitting, driving, and toe-touch stretching.'
    },
    referralZone: 'May ache down the upper posterior thigh, rarely past the knee.',
    differentials: [
      { spot: 'Bony outer hip (side-lying hurts)', likely: 'Gluteal Tendinopathy (GTPS)', tip: 'Lateral hip, not deep sit-bone.' },
      { spot: 'Electric pain shooting below the knee into calf', likely: 'Lumbar Radiculopathy / Sciatica', tip: 'Screen lumbar spine and neural tension.' }
    ],
    diagramType: 'thigh',
    hotspots: [
      { id: 'primary', x: 118, y: 50, r: 15, type: 'primary', label: 'Sit-Bone (Ischial Tuberosity)', desc: 'Primary site: compression-sensitive! Stop toe-touch stretches & pad hard chairs.' },
      { id: 'upper', x: 118, y: 98, r: 15, type: 'referral', label: 'Upper Posterior Thigh', desc: 'Common dull ache referral zone.' },
      { id: 'sciatic', x: 144, y: 152, r: 13, type: 'diff', label: 'Below Knee / Calf', desc: 'Rule-out: Sciatic nerve / lumbar referral.' }
    ]
  },
  de_quervain: {
    regionLabel: 'Radial Wrist (Thumb Side)',
    pointingRule: 'Pinpoint over the thumb-side wrist bump (radial styloid) — sharp lifting a mug or baby thumb-up!',
    primaryZone: {
      label: '1st Dorsal Compartment (Radial Styloid)',
      detail: 'Tender directly along the thumb-side wrist bone; positive Finkelstein test.'
    },
    referralZone: 'Can ache up the thumb-side forearm or down toward the base of the thumb.',
    differentials: [
      { spot: 'Lower down at the fleshy base of the thumb palm-side', likely: '1st CMC (Thumb Base) Osteoarthritis', tip: 'Positive axial grind test; very common > 50yo.' },
      { spot: '4–6 cm up the forearm with squeaking/crepitus', likely: 'Intersection Syndrome', tip: 'Higher up the dorsal forearm than De Quervain’s.' }
    ],
    diagramType: 'elbow',
    hotspots: [
      { id: 'primary', x: 134, y: 152, r: 15, type: 'primary', label: 'Radial Styloid (Thumb Side)', desc: 'Primary site: 1st dorsal compartment. Scoop palm-up instead of thumb-up!' },
      { id: 'forearm', x: 116, y: 114, r: 13, type: 'diff', label: 'Mid-Forearm (Intersection)', desc: 'Rule-out: Intersection Syndrome (4–6 cm proximal to wrist).' }
    ]
  },
  pfp: {
    regionLabel: 'Diffuse Anterior Knee',
    pointingRule: 'Patients rub their WHOLE PALM around/behind the kneecap — NOT 1-finger pinpoint on the tendon below!',
    primaryZone: {
      label: 'Peripatellar / Retropatellar Region',
      detail: 'Diffuse ache around or behind the kneecap; flares on stairs, squats, hills, and prolonged sitting ("movie sign").'
    },
    referralZone: 'Stays diffuse around the front of the knee.',
    differentials: [
      { spot: 'Crisp 1-finger pinpoint directly at bottom tip of patella', likely: 'Patellar Tendinopathy', tip: 'Energy-storage tendon pain (jumping), not movie sign.' },
      { spot: 'Inner or outer joint line with locking/catching', likely: 'Meniscal Tear', tip: 'Check twisting mechanism & joint effusion.' }
    ],
    diagramType: 'knee',
    hotspots: [
      { id: 'primary', x: 120, y: 78, r: 22, type: 'primary', label: 'Peripatellar (Whole Palm)', desc: 'Primary zone: diffuse front-knee ache. Responds to hip + quad strengthening.' },
      { id: 'tendon', x: 120, y: 114, r: 11, type: 'diff', label: 'Inferior Pole (1-Finger)', desc: 'Rule-out: Patellar Tendinopathy (crisp pinpoint spot).' },
      { id: 'meniscus', x: 88, y: 102, r: 11, type: 'diff', label: 'Medial Joint Line', desc: 'Rule-out: Meniscal / OA joint-line pain.' }
    ]
  },
  frozen_shoulder: {
    regionLabel: 'Deep Shoulder Capsule',
    pointingRule: 'Deep, diffuse shoulder/outer-arm ache + >50% loss of PASSIVE external rotation = Frozen Shoulder!',
    primaryZone: {
      label: 'Deep Glenohumeral Joint & Lateral Deltoid',
      detail: 'Deep aching around the whole shoulder joint, severe night pain in Freezing phase, and hard capsular block on passive rotation.'
    },
    referralZone: 'Often radiates down the outer upper arm toward the elbow.',
    differentials: [
      { spot: 'Painful arc overhead, but FULL passive rotation', likely: 'Rotator Cuff Tendinopathy (RCRSP)', tip: 'Checking passive ER separates these two in 5 seconds!' },
      { spot: '1-finger pinpoint on top bump of shoulder', likely: 'AC Joint Pathology', tip: 'Localized strictly to the AC joint.' }
    ],
    diagramType: 'shoulder',
    hotspots: [
      { id: 'primary', x: 128, y: 88, r: 22, type: 'primary', label: 'Deep Joint Capsule', desc: 'Primary site: global capsular tightness blocking passive external rotation.' },
      { id: 'referral', x: 138, y: 132, r: 15, type: 'referral', label: 'Outer Arm Referral', desc: 'Common deep aching referral down the upper arm.' },
      { id: 'ac', x: 118, y: 54, r: 11, type: 'diff', label: 'AC Joint (Top)', desc: 'Rule-out: AC joint sprain/OA.' }
    ]
  },
  knee_oa: {
    regionLabel: 'Medial / Deep Knee Joint',
    pointingRule: 'Often felt along the inner (medial) joint line or deep inside the knee with <30 min morning stiffness.',
    primaryZone: {
      label: 'Medial Joint Line / Deep Joint',
      detail: 'Deep aching or stiffness after sitting/first thing in the morning that loosens up with gentle movement ("motion is lotion").'
    },
    referralZone: 'May ache diffusely around the knee joint.',
    differentials: [
      { spot: 'Lower inner knee (3–5 cm below joint line)', likely: 'Pes Anserinus Bursitis / Tendinopathy', tip: 'Tender lower down on the inner shin bone.' },
      { spot: 'Front groin + stiff hip rotation referring to knee', likely: 'Hip Osteoarthritis Referral', tip: 'Always screen the hip joint in knee-pain patients > 50yo!' }
    ],
    diagramType: 'knee',
    hotspots: [
      { id: 'primary', x: 94, y: 102, r: 17, type: 'primary', label: 'Medial Joint Line', desc: 'Primary OA zone: thrives on progressive quad/hip strengthening.' },
      { id: 'deep', x: 120, y: 88, r: 16, type: 'referral', label: 'Deep Joint Ache', desc: 'Diffuse joint stiffness that eases with gentle cycling/walking.' },
      { id: 'pes', x: 96, y: 142, r: 12, type: 'diff', label: 'Pes Anserinus (Below Joint)', desc: 'Rule-out: Pes anserinus tenderness below the joint line.' }
    ]
  },
  calf_strain: {
    regionLabel: 'Posterior Calf (Gastroc / Soleus)',
    pointingRule: 'High inner calf "pop" = Medial Gastroc; Lower deep tight calf = Soleus!',
    primaryZone: {
      label: 'Medial Gastrocnemius / Mid-Lower Soleus',
      detail: 'Acute sharp grab in the upper-inner calf (gastroc) or insidious deep lower-calf tightening (soleus).'
    },
    referralZone: 'Stays within the posterior calf muscle belly.',
    differentials: [
      { spot: 'Narrow cord 2–6 cm above heel bone', likely: 'Achilles Tendinopathy / Rupture', tip: 'Always perform Thompson test if acute pop!' },
      { spot: 'Diffuse warm, swollen, tender calf with NO tear', likely: 'DVT (Red Flag)', tip: 'Urgent medical screen if swollen/warm without sports trauma.' }
    ],
    diagramType: 'thigh',
    hotspots: [
      { id: 'primary', x: 112, y: 78, r: 18, type: 'primary', label: 'Medial Gastroc Belly', desc: 'Classic "tennis leg" sudden sharp pull site.' },
      { id: 'soleus', x: 122, y: 132, r: 16, type: 'referral', label: 'Deep Lower Soleus', desc: 'Common runner’s soleus strain site — train bent-knee!' },
      { id: 'achilles', x: 120, y: 168, r: 12, type: 'diff', label: 'Achilles Tendon', desc: 'Rule-out: Achilles tendinopathy or rupture.' }
    ]
  },
  shin_splints: {
    regionLabel: 'Posteromedial Shin (Tibia)',
    pointingRule: 'Diffuse (>5 cm) inner shin soreness = MTSS; Pinpoint (<2 cm) + hop pain = suspect Stress Fracture!',
    primaryZone: {
      label: 'Distal 2/3 Posteromedial Tibial Border (> 5 cm)',
      detail: 'Broad, diffuse aching along the inner edge of the shin bone that warms up early in a run and aches afterward.'
    },
    referralZone: 'Spreads along the inner lower shin border.',
    differentials: [
      { spot: 'Crisp 1-finger pinpoint (< 2 cm) on bone + night pain', likely: 'Tibial Stress Fracture (Red Flag!)', tip: 'Stop running immediately — needs medical imaging & offloading!' },
      { spot: 'Outer-front fleshy shin muscle bursting tight during run', likely: 'Exertional Compartment Syndrome', tip: 'Tightness & foot numbness that stops 10 mins after stopping run.' }
    ],
    diagramType: 'thigh',
    hotspots: [
      { id: 'primary', x: 102, y: 122, r: 20, type: 'primary', label: 'Diffuse Inner Shin (>5 cm)', desc: 'Classic MTSS zone: deload impact & build soleus strength.' },
      { id: 'stress', x: 108, y: 84, r: 11, type: 'diff', label: 'Pinpoint Bony Spot (<2 cm)', desc: 'Rule-out: Tibial Stress Fracture (especially if hop/night pain!).' }
    ]
  },
  cervical_radic: {
    regionLabel: 'Lower Neck, Shoulder Blade & Arm',
    pointingRule: 'Neck pain often shows up FIRST at the medial shoulder blade before radiating down the arm!',
    primaryZone: {
      label: 'Lower Cervical Spine (C5–C7) -> Medial Scapula',
      detail: 'Irritated cervical nerve root refers sharp or burning pain to the inner shoulder blade and down the arm/hand.'
    },
    referralZone: 'Follows C5 (outer arm), C6 (thumb/index), or C7 (middle finger) dermatomes.',
    differentials: [
      { spot: 'Outer upper arm ONLY (never below elbow) + painful arc', likely: 'Rotator Cuff Tendinopathy', tip: 'Pain traveling below the elbow strongly favors the neck!' },
      { spot: 'Clumsy hands + unsteady walking + bilateral tingling', likely: 'Cervical Myelopathy (URGENT Red Flag)', tip: 'Requires prompt medical/surgical evaluation.' }
    ],
    diagramType: 'spine',
    hotspots: [
      { id: 'primary', x: 118, y: 44, r: 15, type: 'primary', label: 'Lower Cervical (C5–C7)', desc: 'Primary source level — watch for arm pain centralizing back up here!' },
      { id: 'scapula', x: 140, y: 92, r: 16, type: 'referral', label: 'Medial Scapula & Arm', desc: 'Classic cervical nerve referral into shoulder blade and arm.' },
      { id: 'myelo', x: 96, y: 66, r: 12, type: 'diff', label: 'Cord Screen (Myelopathy)', desc: 'Red Flag screen: clumsy hands or balance changes = urgent referral.' }
    ]
  }
});


/* ==========================================================================
   Zebra Diagnoses (Rare Masqueraders — Quarantined Clinician Reference)
   "When you hear hoofbeats, think horses, not zebras — but know the masqueraders!"
   ========================================================================== */
window.PhysioApp.ZEBRA_DIAGNOSES = [
  {
    id: 'femoral_neck_fx',
    name: 'Femoral Neck Stress Fracture',
    masqueradesAs: 'Gluteal Tendinopathy, Hip Flexor Strain, or Groin Pull',
    prevalence: 'Rare (~1–5% of all stress fractures, high consequence!)',
    clinchers: [
      'Endurance runner, military recruit, or athlete with RED-S / sudden mileage spike.',
      'Deep anterior groin or thigh ache that progressively worsens during weight-bearing and aches at night.',
      'Pain on single-leg hop test, painful passive hip internal rotation, or positive Fulcrum test.'
    ],
    action: 'STOP loading immediately! Do not prescribe hip strengthening or stretching — refer urgently for MRI & medical/orthopedic management (tension-side fractures risk complete displacement).'
  },
  {
    id: 'pancoast_tumor',
    name: 'Pancoast Tumor (Apical Lung Tumor)',
    masqueradesAs: 'Stubborn Rotator Cuff Tendinopathy or C8–T1 Cervical Radiculopathy',
    prevalence: 'Rare (Classic non-MSK shoulder masquerader)',
    clinchers: [
      'Age > 50 with smoking history + relentless, deep, non-mechanical shoulder/medial-scapula pain.',
      'Unrelieved by rest, worse at night, fails to respond to standard shoulder/neck loading.',
      'May develop ulnar-sided arm/hand tingling, intrinsic hand wasting, or Horner’s syndrome (droopy eyelid, constricted pupil).'
    ],
    action: 'Urgent GP/medical referral for chest imaging (CXR/CT) — never keep treating a non-mechanical, worsening night-pain shoulder.'
  },
  {
    id: 'axial_spa',
    name: 'Axial Spondyloarthritis (Ankylosing Spondylitis)',
    masqueradesAs: 'Chronic Mechanical Low Back Pain or Bilateral Achilles/Plantar Tendinopathy',
    prevalence: 'Uncommon (~0.5–1% of population, often delayed 5–8 yrs in diagnosis!)',
    clinchers: [
      'Onset < 40 years old, insidious low back/alternating buttock pain lasting > 3 months.',
      'Prolonged morning stiffness (> 45–60 mins) that IMPROVES with exercise and WORSENS with rest.',
      'Often wakes patient in the second half of the night; dramatic relief with NSAIDs; history of uveitis, psoriasis, or IBD.'
    ],
    action: 'Refer to GP/Rheumatologist for inflammatory bloods (CRP/ESR/HLA-B27) and SIJ MRI — early biologic/medical care + movement transforms long-term outcomes.'
  },
  {
    id: 'paes',
    name: 'Popliteal Artery Entrapment Syndrome (PAES)',
    masqueradesAs: 'Recurrent Calf Strain, Achilles Tendinopathy, or Shin Splints',
    prevalence: 'Rare (Vascular claudication in young fit athletes)',
    clinchers: [
      'Young, muscular runner/cyclist with predictable deep calf cramping, heaviness, or cold/pale foot during exertion.',
      'Symptoms vanish rapidly within minutes of stopping exercise, yet return reliably at the same intensity.',
      'Normal strength/palpation at rest; diminished pedal pulse with forced plantarflexion/dorsiflexion.'
    ],
    action: 'Refer for vascular assessment (post-exercise ABI / Doppler ultrasound) rather than endlessly loading a "stubborn calf strain."'
  },
  {
    id: 'parsonage_turner',
    name: 'Parsonage-Turner Syndrome (Neuralgic Amyotrophy)',
    masqueradesAs: 'Acute Rotator Cuff Tear or Cervical Radiculopathy',
    prevalence: 'Rare (~1–3 per 100,000, often post-viral or post-vaccine)',
    clinchers: [
      'Sudden onset of severe, excruciating, non-mechanical shoulder/upper-arm pain lasting days to 2–3 weeks.',
      'Classically: AS the severe pain subsides, profound painless muscle weakness & atrophy appear (often scapular winging via long thoracic nerve!).'
    ],
    action: 'Refer to GP/Neurology (EMG/nerve conduction confirmation); focus on gentle pacing, scapular protection, and gradual strengthening — recovery spans 12–24+ months.'
  },
  {
    id: 'crps',
    name: 'Complex Regional Pain Syndrome (CRPS)',
    masqueradesAs: '“Slow-Healing” Lateral Ankle Sprain or Post-Cast Wrist Stiffness',
    prevalence: 'Uncommon (~5–7% after distal radius fracture or severe sprain)',
    clinchers: [
      'Severe, burning, continuous pain wildly disproportionate to the original minor injury or healing timeline.',
      'Budapest Criteria signs: allodynia (light touch/socks hurt), skin temperature or color asymmetry, abnormal sweating/swelling, shiny skin or altered nail/hair growth.'
    ],
    action: 'Early referral to pain specialist / multidisciplinary team + Graded Motor Imagery (GMI), gentle desensitization, and functional pacing — early recognition hugely improves prognosis.'
  }
];


/* Pain Maps for Neural, Chronic & Vascular Conditions */
Object.assign(window.PhysioApp.PAIN_MAPS, {
  carpal_tunnel: {
    regionLabel: 'Palmar Thumb, Index & Middle Fingers',
    pointingRule: 'Thumb + Index + Middle + half of Ring finger tingling (sparing the pinky!) = classic Median Nerve map.',
    primaryZone: {
      label: 'Volar Wrist Crease -> Palmar Radial 3.5 Digits',
      detail: 'Nocturnal numbness/tingling waking patients to shake their hand ("flick sign"); spares the little finger.'
    },
    referralZone: 'Can occasionally ache proximally up the anterior forearm.',
    differentials: [
      { spot: 'Pinky & half of ring finger tingling', likely: 'Ulnar Nerve (Cubital / Guyon’s Canal)', tip: 'Never median nerve if the pinky is numb!' },
      { spot: 'Thumb-side wrist bone sharp pain (no numbness)', likely: 'De Quervain’s Tenosynovitis', tip: 'Mechanical tendon pain rather than nerve paresthesia.' }
    ],
    diagramType: 'elbow',
    hotspots: [
      { id: 'primary', x: 140, y: 162, r: 16, type: 'primary', label: 'Carpal Tunnel (Volar Wrist)', desc: 'Primary compression site: neutral night splint relieves nocturnal edema.' },
      { id: 'forearm', x: 118, y: 120, r: 13, type: 'referral', label: 'Anterior Forearm Ache', desc: 'Occasional proximal aching referral.' }
    ]
  },
  chronic_lbp: {
    regionLabel: 'Lumbopelvic & Diffuse Back',
    pointingRule: 'Often broader, fluctuating across the lower back/buttocks — focus on movement confidence & pacing rather than chasing 1 anatomical structure!',
    primaryZone: {
      label: 'Diffuse Lower Back / Belt-Line Region',
      detail: 'Fluctuating ache often linked to stress, poor sleep, prolonged static posture, or boom-bust activity cycles.'
    },
    referralZone: 'May ache into the upper buttocks or thighs without true dermatomal numbness/weakness.',
    differentials: [
      { spot: 'Sharp electric shooting below knee + numbness/weakness', likely: 'Lumbar Radiculopathy (Disc/Nerve)', tip: 'Screen myotomes, reflexes, and straight-leg raise.' },
      { spot: 'Age < 40, >45 min morning stiffness improving with exercise', likely: 'Axial Spondyloarthritis (Zebra!)', tip: 'Consider inflammatory back pain screen.' }
    ],
    diagramType: 'spine',
    hotspots: [
      { id: 'primary', x: 118, y: 66, r: 22, type: 'primary', label: 'Diffuse Lower Back', desc: 'Protected & sensitized zone: graded exposure + relaxed movement retrains the alarm.' },
      { id: 'buttock', x: 126, y: 108, r: 15, type: 'referral', label: 'Upper Buttock Ache', desc: 'Common non-radicular somatic referral.' }
    ]
  },
  pad_claudication: {
    regionLabel: 'Posterior Calf (Exertional)',
    pointingRule: 'Cramping calf pain during walking that vanishes within 2–5 mins of STANDING STILL = Vascular Claudication (PAD)!',
    primaryZone: {
      label: 'Posterior Calf Muscle Belly (Exertional Cramp)',
      detail: 'Reproducible cramping/tightness after a predictable walking distance; clears rapidly when stopping.'
    },
    referralZone: 'May also affect buttock/thigh if higher aortoiliac narrowing.',
    differentials: [
      { spot: 'Leg heaviness that ONLY eases when SITTING or leaning forward', likely: 'Lumbar Spinal Stenosis (Neurogenic)', tip: 'Standing still does NOT relieve spinal stenosis; leaning on a shopping cart does!' },
      { spot: 'Sudden sharp pop during sprint/sport', likely: 'Calf Muscle Strain', tip: 'Mechanical tear vs. predictable exertional vascular cramp.' }
    ],
    diagramType: 'thigh',
    hotspots: [
      { id: 'primary', x: 120, y: 112, r: 20, type: 'primary', label: 'Posterior Calf (Claudication)', desc: 'Primary ischemic cramp site: supervised walk-rest intervals grow collateral vessels!' },
      { id: 'foot', x: 120, y: 168, r: 13, type: 'diff', label: 'Foot / Toes (Red Flag Check)', desc: 'Always check for cold/pale skin, pulses, or non-healing ulcers!' }
    ]
  },
  venous_insufficiency: {
    regionLabel: 'Lower Leg & Medial Ankle (Gaiter)',
    pointingRule: 'Heavy, aching, swollen lower legs worsening through the day — check skin above the inner ankle (gaiter zone)!',
    primaryZone: {
      label: 'Distal Lower Leg & Medial Gaiter Area',
      detail: 'Dependent swelling and dull heaviness worse after prolonged standing; improves with elevation, compression, and calf pumping.'
    },
    referralZone: 'Diffuse heaviness throughout the lower calf and ankle.',
    differentials: [
      { spot: 'Sudden NEW one-sided hot, red, swollen calf', likely: 'Acute DVT (URGENT Red Flag)', tip: 'Immediate medical referral before any exercise!' },
      { spot: 'Cramping on walking that clears in 2 mins of standing', likely: 'Arterial PAD (Claudication)', tip: 'Check arterial pulses before recommending compression stockings!' }
    ],
    diagramType: 'ankle',
    hotspots: [
      { id: 'primary', x: 116, y: 116, r: 20, type: 'primary', label: 'Medial Gaiter & Ankle', desc: 'Primary venous stasis zone: calf-pump strength + ankle mobility improve return.' },
      { id: 'calf', x: 126, y: 64, r: 16, type: 'referral', label: 'Calf Muscle Pump', desc: 'Your "second heart" — heel raises & walking squeeze fluid back up!' }
    ]
  }
});
