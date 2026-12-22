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
