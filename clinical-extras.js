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
    // Interactive diagram hotspots (normalized 0-320 x 0-240 anatomical plate space)
    diagramType: 'ankle',
    hotspots: [
      { id: 'primary', x: 242, y: 122, r: 15, type: 'primary', label: 'Mid-Substance (2–6 cm)', desc: 'Primary site: pinch-tender tendon belly. Tolerates full-range HSR well.' },
      { id: 'enthesis', x: 248, y: 168, r: 13, type: 'diff', label: 'Calcaneal Enthesis', desc: 'Rule-out: Insertional Achilles. Compression-sensitive — avoid heel drops off a step!' },
      { id: 'plantar', x: 222, y: 196, r: 13, type: 'diff', label: 'Inferior Heel', desc: 'Rule-out: Plantar Fasciopathy (first-step pain under the arch/heel).' }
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
      { id: 'primary', x: 158, y: 118, r: 12, type: 'primary', label: 'Inferior Pole (1-Finger)', desc: 'Primary site: pinpoint enthesis pain on SLDS. Rules out diffuse PFP immediately.' },
      { id: 'pfp', x: 158, y: 92, r: 18, type: 'diff', label: 'Peripatellar / Diffuse', desc: 'Rule-out: Patellofemoral Pain (palm-sized ache around/behind kneecap).' },
      { id: 'fatpad', x: 178, y: 126, r: 11, type: 'diff', label: 'Medial/Lateral Fat Pad', desc: 'Rule-out: Hoffa’s Fat Pad (pinches on full knee extension).' },
      { id: 'tibtub', x: 158, y: 154, r: 12, type: 'diff', label: 'Tibial Tuberosity', desc: 'Rule-out: Osgood-Schlatter / Distal insertion.' }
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
    diagramType: 'elbow_lateral',
    hotspots: [
      { id: 'primary', x: 92, y: 136, r: 13, type: 'primary', label: 'Lateral Epicondyle (Enthesis)', desc: 'Primary site: classic bony ECRB origin tenderness. Sharp with palm-down gripping.' },
      { id: 'mid', x: 148, y: 136, r: 14, type: 'referral', label: 'Mid-Substance / Extensor Belly', desc: 'Common referral zone OR mid-substance tendinopathy (distal to bony epicondyle).' },
      { id: 'radial', x: 172, y: 156, r: 13, type: 'diff', label: 'Radial Tunnel (4–6 cm distal)', desc: 'Rule-out: Posterior Interosseous Nerve irritation (deep ache, worse with supination).' }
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
      { id: 'primary', x: 230, y: 136, r: 18, type: 'primary', label: 'Mid-Lateral Deltoid', desc: 'Primary referral site for Rotator Cuff (RCRSP). Painful arc 60–120°.' },
      { id: 'ac', x: 198, y: 74, r: 12, type: 'diff', label: 'AC Joint (Top Bump)', desc: 'Rule-out: AC joint pathology (1-finger sign on top; hurts reaching across chest).' },
      { id: 'biceps', x: 224, y: 164, r: 12, type: 'diff', label: 'Anterior Groove (LHB)', desc: 'Rule-out: Long Head of Biceps tendinopathy.' },
      { id: 'neck', x: 100, y: 74, r: 14, type: 'diff', label: 'Cervical Nerve Roots', desc: 'Rule-out: Cervical spine referral (especially if pain goes below the elbow).' }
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
      { id: 'primary', x: 222, y: 142, r: 16, type: 'primary', label: 'Greater Trochanter', desc: 'Primary site: outer hip bone. Aggravated by side-lying & leg crossing.' },
      { id: 'referral', x: 226, y: 192, r: 15, type: 'referral', label: 'Lateral Thigh / ITB Line', desc: 'Common referral zone down the outer thigh toward the knee.' },
      { id: 'groin', x: 178, y: 128, r: 15, type: 'diff', label: 'Anterior Groin (C-Sign)', desc: 'Rule-out: Hip OA / FAI / Labral tear (intra-articular joint).' },
      { id: 'ischial', x: 146, y: 166, r: 12, type: 'diff', label: 'Sit-Bone (Ischial)', desc: 'Rule-out: Proximal Hamstring Tendinopathy.' }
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
      { id: 'primary', x: 64, y: 170, r: 15, type: 'primary', label: 'Medial Heel Enthesis', desc: 'Primary site: sharp first-step morning pain at the medial calcaneal tubercle.' },
      { id: 'arch', x: 146, y: 170, r: 14, type: 'referral', label: 'Medial Arch / Fascia', desc: 'Common referral along the plantar fascia band.' },
      { id: 'stress', x: 56, y: 142, r: 13, type: 'diff', label: 'Calcaneal Heel Wall', desc: 'Rule-out: Calcaneal Stress Fracture (positive squeeze test, worsens with load).' }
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
      { id: 'primary', x: 196, y: 146, r: 15, type: 'primary', label: 'ATFL (Anterolateral)', desc: 'Primary site: anterior-inferior to outer ankle bone.' },
      { id: 'high', x: 198, y: 120, r: 14, type: 'diff', label: 'Anterior Syndesmosis', desc: 'Rule-out: High Ankle Sprain (pain above joint line; longer rehab!).' },
      { id: 'fifthmt', x: 158, y: 174, r: 12, type: 'diff', label: 'Base of 5th MT', desc: 'Rule-out: Fracture (Ottawa Ankle Rules bony palpation site).' }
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
      { id: 'primary', x: 158, y: 134, r: 16, type: 'primary', label: 'Mid-Belly (Biceps Femoris)', desc: 'Primary site: faster healing muscle belly (~6–9 wks).' },
      { id: 'proximal', x: 142, y: 82, r: 14, type: 'diff', label: 'Proximal Free Tendon', desc: 'Rule-out: Proximal tendon involvement (doubles recovery timeline!).' },
      { id: 'sciatic', x: 156, y: 194, r: 13, type: 'diff', label: 'Posterior Knee -> Calf', desc: 'Rule-out: Sciatic/lumbar referral if pain crosses below the knee.' }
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
      { id: 'primary', x: 158, y: 130, r: 18, type: 'primary', label: 'Deep Central Joint (ACL)', desc: 'Intra-articular graft remodeling zone & effusion monitoring.' },
      { id: 'meniscus', x: 184, y: 130, r: 12, type: 'diff', label: 'Medial Joint Line', desc: 'Check concomitant meniscal repair restrictions.' }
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
    diagramType: 'lumbar',
    hotspots: [
      { id: 'primary', x: 156, y: 68, r: 15, type: 'primary', label: 'Lumbar Segment (L4–S1)', desc: 'Source level — watch for symptoms centralizing back up here.' },
      { id: 'referral', x: 188, y: 176, r: 16, type: 'referral', label: 'Dermatomal Leg Referral', desc: 'Classic L5/S1 radicular pain radiating below the knee.' },
      { id: 'cauda', x: 156, y: 112, r: 12, type: 'diff', label: 'Saddle Region (Red Flag)', desc: 'EMERGENCY screen: numbness here + bladder/bowel changes = ED immediately.' }
    ]
  }
};

/* ==========================================================================
   Diagnostic "Guess Who?" — Region-Based Clinical Reasoning Trainer
   6 Clinical Regions · 36 Differentials · Objective Tests (True-Positive Mode)
   + Subjective Questions + Dynamic New-Grad Cues & Pearls
   ========================================================================== */
window.PhysioApp.DIAGNOSTIC_REGIONS = [
  /* -------------------- 1. SHOULDER PAIN -------------------- */
  {
    id: 'shoulder',
    label: 'Shoulder Pain',
    iconKey: 'shoulder',
    parSteps: 3,
    differentials: [
      {
        id: 'rotator_cuff',
        timelineId: 'rotator_cuff',
        artKey: 'rotator_cuff',
        name: 'Rotator Cuff-Related Shoulder Pain (RCRSP)',
        shortName: 'Rotator Cuff (RCRSP)',
        tag: 'Tendon / Subacromial',
        aliases: ['rotator cuff', 'rcrsp', 'supraspinatus', 'subacromial', 'impingement', 'shoulder tendinopathy', 'cuff'],
        intake: 'A 49-year-old painter presents with 7 weeks of right shoulder pain interfering with overhead work and sleep.',
        revealSummary: 'Load-related Rotator Cuff-Related Shoulder Pain (RCRSP): lateral deltoid referral, painful arc 60–120°, positive Empty Can / Resisted ER, and FULL passive external rotation.',
        pearls: [
          'Patients with RCRSP almost always rub the mid-lateral deltoid ("shoulder badge" area) — not the top AC bump.',
          'Always verify FULL passive external rotation to rule out Frozen Shoulder before prescribing cuff loading.',
          'In real clinic, cluster tests (Painful Arc + Hawkins-Kennedy + Resisted ER) plus symptom modification beat any single special test.'
        ],
        findings: {
          sh_passive_er: false,
          sh_arc_jobe: true,
          sh_scarf: false,
          sh_speeds: false,
          sh_spurling: false,
          sh_apprehension: false,
          sh_ant_load: false,
          sh_below_elbow: false,
          sh_global_stiff: false,
          sh_trauma: false,
          sh_overhead: true,
          sh_anterior_top: false,
          sh_slip_clunk: false,
          sh_night_side: true
        }
      },
      {
        id: 'frozen_shoulder',
        timelineId: 'frozen_shoulder',
        artKey: 'frozen_shoulder',
        name: 'Frozen Shoulder (Adhesive Capsulitis)',
        shortName: 'Frozen Shoulder',
        tag: 'Joint Capsule',
        aliases: ['frozen shoulder', 'adhesive capsulitis', 'capsulitis', 'frozen'],
        intake: 'A 55-year-old teacher presents with 10 weeks of deep shoulder aching that has steadily worsened and disrupts sleep.',
        revealSummary: 'Adhesive Capsulitis (Frozen Shoulder): insidious deep pain + >50% restriction in BOTH active and PASSIVE external rotation with a hard capsular end-feel.',
        pearls: [
          'Passive external rotation loss (>50% vs. other side) is the #1 quick-screen distinguishing Frozen Shoulder from RCRSP.',
          'Screen metabolic risk factors (diabetes, thyroid dysfunction) — both raise adhesive capsulitis prevalence substantially.',
          'In the irritable Freezing phase, aggressive forced stretching backfires; match mobility work to irritability.'
        ],
        findings: {
          sh_passive_er: true,
          sh_arc_jobe: false,
          sh_scarf: false,
          sh_speeds: false,
          sh_spurling: false,
          sh_apprehension: false,
          sh_ant_load: false,
          sh_below_elbow: false,
          sh_global_stiff: true,
          sh_trauma: false,
          sh_overhead: true,
          sh_anterior_top: false,
          sh_slip_clunk: false,
          sh_night_side: true
        }
      },
      {
        id: 'ac_joint',
        timelineId: 'rotator_cuff',
        artKey: 'ac_joint',
        name: 'AC Joint Pathology (Sprain / OA)',
        shortName: 'AC Joint (Sprain / OA)',
        tag: 'Acromioclavicular Joint',
        aliases: ['ac joint', 'acromioclavicular', 'ac sprain', 'ac oa', 'ac separation'],
        intake: 'A 39-year-old cyclist & gym-goer presents with localized shoulder pain that flares during bench press and reaching across the body.',
        revealSummary: 'Acromioclavicular (AC) Joint Pathology: crisp 1-finger sign directly on top of the shoulder, positive Cross-Body Adduction (Scarf) test, and high painful arc (150–180°).',
        pearls: [
          'The 1-finger sign on the top bony bump of the shoulder immediately separates AC joint pain from lateral-deltoid cuff pain.',
          'AC joint pain shows a HIGH painful arc (150–180° at end-range elevation) rather than the classic 60–120° subacromial arc.',
          'Modify deep bench press dips and cross-body compression early while maintaining scapular & rotator cuff strength.'
        ],
        findings: {
          sh_passive_er: false,
          sh_arc_jobe: false,
          sh_scarf: true,
          sh_speeds: false,
          sh_spurling: false,
          sh_apprehension: false,
          sh_ant_load: true,
          sh_below_elbow: false,
          sh_global_stiff: false,
          sh_trauma: true,
          sh_overhead: false,
          sh_anterior_top: true,
          sh_slip_clunk: false,
          sh_night_side: true
        }
      },
      {
        id: 'lhb_tendon',
        timelineId: 'rotator_cuff',
        artKey: 'lhb_tendon',
        name: 'Long Head of Biceps (LHB) Tendinopathy',
        shortName: 'Biceps (LHB) Tendon',
        tag: 'Anterior Tendon',
        aliases: ['biceps', 'lhb', 'long head of biceps', 'biceps tendinopathy', 'bicipital'],
        intake: 'A 34-year-old swimmer & lifter presents with nagging front-of-shoulder soreness provoked by pulling and lifting.',
        revealSummary: 'Long Head of Biceps (LHB) Tendinopathy: localized anterior bicipital groove tenderness with positive Speed’s / Yergason’s testing and preserved passive rotation.',
        pearls: [
          'Isolated LHB tendinopathy is less common than combined LHB + rotator cuff overload — always assess cuff capacity too.',
          'Palpate the bicipital groove while internally/externally rotating the humerus to confirm the tender tendon moves under your fingers.',
          'Progress from mid-range isometric/eccentric curls before returning to deep shoulder-extension pulling.'
        ],
        findings: {
          sh_passive_er: false,
          sh_arc_jobe: false,
          sh_scarf: false,
          sh_speeds: true,
          sh_spurling: false,
          sh_apprehension: false,
          sh_ant_load: true,
          sh_below_elbow: false,
          sh_global_stiff: false,
          sh_trauma: false,
          sh_overhead: false,
          sh_anterior_top: true,
          sh_slip_clunk: false,
          sh_night_side: false
        }
      },
      {
        id: 'cervical_radic',
        timelineId: 'cervical_radic',
        artKey: 'cervical_radic',
        name: 'Cervical Radiculopathy (C5/C6 Referral)',
        shortName: 'Cervical Radiculopathy',
        tag: 'Neural / Neck Referral',
        aliases: ['cervical', 'cervical radiculopathy', 'neck', 'pinched nerve', 'c5', 'c6', 'radiculopathy'],
        intake: 'A 44-year-old office worker presents with persistent shoulder and upper-back pain that has crept down the arm over 3 weeks.',
        revealSummary: 'Cervical Radiculopathy (C5/C6): neck-origin shoulder/arm pain radiating below the elbow, reproduced on Spurling’s / ULNT and often relieved by hand-on-head (Bakody’s sign).',
        pearls: [
          'Pain traveling BELOW the elbow or accompanied by pins-and-needles strongly favors the cervical spine over local shoulder structures.',
          'Remember Wainner’s Cluster: Spurling’s + ULNT-A + Cervical Distraction + Ipsilateral rotation <60° yields high diagnostic specificity.',
          'Bakody’s Sign (resting hand on top of the head eases arm pain) is a classic bedside clue for cervical nerve-root tension.'
        ],
        findings: {
          sh_passive_er: false,
          sh_arc_jobe: false,
          sh_scarf: false,
          sh_speeds: false,
          sh_spurling: true,
          sh_apprehension: false,
          sh_ant_load: false,
          sh_below_elbow: true,
          sh_global_stiff: false,
          sh_trauma: false,
          sh_overhead: false,
          sh_anterior_top: false,
          sh_slip_clunk: false,
          sh_night_side: true
        }
      },
      {
        id: 'shoulder_instab',
        timelineId: 'rotator_cuff',
        artKey: 'shoulder_instab',
        name: 'Anterior Shoulder Instability / Labral Tear',
        shortName: 'Instability / Labral',
        tag: 'Labrum / Ligament',
        aliases: ['instability', 'labral', 'labrum', 'bankart', 'slap', 'dislocation', 'subluxation', 'anterior instability'],
        intake: 'A 23-year-old overhead athlete presents with shoulder pain and apprehension following an awkward contact injury.',
        revealSummary: 'Anterior Glenohumeral Instability / Labral Tear: traumatic mechanism, apprehension in 90° abduction/external rotation that eases immediately with posterior relocation pressure.',
        pearls: [
          'True apprehension (fear the joint will slip out) — NOT just vague pain — is what makes the Apprehension-Relocation test highly specific!',
          'Always distinguish traumatic unidirectional instability (TUBS) from atraumatic multidirectional laxity (AMBRI).',
          'Rehab prioritizes dynamic cuff centering, scapular control, and graded return to end-range abduction/ER.'
        ],
        findings: {
          sh_passive_er: false,
          sh_arc_jobe: false,
          sh_scarf: false,
          sh_speeds: false,
          sh_spurling: false,
          sh_apprehension: true,
          sh_ant_load: true,
          sh_below_elbow: false,
          sh_global_stiff: false,
          sh_trauma: true,
          sh_overhead: true,
          sh_anterior_top: false,
          sh_slip_clunk: true,
          sh_night_side: false
        }
      }
    ],
    actions: [
      {
        id: 'sh_passive_er',
        kind: 'test',
        category: 'Passive ROM',
        name: 'Passive External Rotation ROM (Capsular Screen)',
        shortName: 'Passive ER ROM',
        aliases: ['passive er', 'passive external rotation', 'external rotation', 'passive rom', 'capsular', 'prom', 'frozen'],
        howTo: 'Elbow tucked at side (90° flexion); passively externally rotate and compare end-feel side-to-side.',
        posText: 'POSITIVE (+) — >50% loss of passive external rotation with a firm capsular end-feel compared to the other side.',
        negText: 'NEGATIVE (−) — Passive external rotation is full and symmetrical; no global capsular restriction.',
        pearl: 'Fastest screen in shoulder clinic: >50% loss of passive ER cleanly separates Frozen Shoulder from RCRSP in 10 seconds.'
      },
      {
        id: 'sh_arc_jobe',
        kind: 'test',
        category: 'Cuff / Subacromial Cluster',
        name: 'Painful Arc (60–120°) + Empty Can (Jobe’s) / Resisted ER',
        shortName: 'Painful Arc / Jobe’s',
        aliases: ['painful arc', 'empty can', 'jobe', 'jobes', 'full can', 'hawkins', 'hawkins-kennedy', 'neer', 'resisted er', 'supraspinatus', 'impingement', 'rotator cuff'],
        howTo: 'Active abduction 0–180° for mid-arc pain (60–120°), plus resisted ER at side and scapular-plane elevation.',
        posText: 'POSITIVE (+) — Mid-range painful arc (60–120°) and familiar lateral deltoid pain/weakness on Empty Can & resisted ER with full passive ROM.',
        negText: 'NEGATIVE (−) — No isolated 60–120° painful arc or isolated cuff loading reproduction with preserved passive motion.',
        pearl: 'Hawkins-Kennedy alone is sensitive but low-specificity — pairing Painful Arc + Resisted ER + Empty Can greatly improves diagnostic confidence.'
      },
      {
        id: 'sh_scarf',
        kind: 'test',
        category: 'AC Joint Special Test',
        name: 'Cross-Body Adduction (Scarf Test) + AC Palpation',
        shortName: 'Scarf / AC Palpation',
        aliases: ['scarf', 'cross body', 'cross-body', 'horizontal adduction', 'ac joint', 'paxinos', 'ac palpation'],
        howTo: 'Elevate arm to 90° flexion and passively adduct across the chest while palpating the AC joint line.',
        posText: 'POSITIVE (+) — Sharp, localized pain directly over the top AC joint bump on horizontal adduction and direct palpation.',
        negText: 'NEGATIVE (−) — Cross-body adduction does not reproduce sharp superior AC joint pain.',
        pearl: 'Localizing tenderness with one finger right over the AC joint + Scarf test cleanly rules in AC pathology.'
      },
      {
        id: 'sh_speeds',
        kind: 'test',
        category: 'Biceps Tendon Tests',
        name: 'Speed’s Test / Yergason’s + Bicipital Groove Palpation',
        shortName: 'Speed’s / Bicipital Groove',
        aliases: ['speed', 'speeds', 'yergason', 'yergasons', 'biceps', 'bicipital groove', 'lhb'],
        howTo: 'Resist forward shoulder flexion at 60–90° with palm up and elbow straight (Speed’s), and palpate the anterior bicipital groove.',
        posText: 'POSITIVE (+) — Reproduces familiar sharp anterior bicipital groove pain on Speed’s & resisted supination.',
        negText: 'NEGATIVE (−) — No focal anterior bicipital groove pain reproduced with Speed’s or Yergason’s testing.',
        pearl: 'Confirm the tender spot moves medially/laterally as you rotate the arm — proving you are on the LHB tendon, not anterior deltoid!'
      },
      {
        id: 'sh_spurling',
        kind: 'test',
        category: 'Cervical / Neural Screen',
        name: 'Spurling’s Test + Cervical ROM & ULNT',
        shortName: 'Spurling’s / Neck Screen',
        aliases: ['spurling', 'spurlings', 'ulnt', 'cervical', 'neck screen', 'distraction', 'cervical compression', 'bakody'],
        howTo: 'Cervical extension + ipsilateral side-bend/rotation with gentle axial compression; screen arm neural tension (ULNT).',
        posText: 'POSITIVE (+) — Reproduces familiar radiating shoulder/arm symptoms down the limb; cervical distraction eases it.',
        negText: 'NEGATIVE (−) — Full painless cervical ROM; Spurling’s and ULNT do not reproduce shoulder or arm symptoms.',
        pearl: 'Always clear the cervical spine in shoulder pain — roughly 15–25% of "shoulder" presentations have a primary cervical driver!'
      },
      {
        id: 'sh_apprehension',
        kind: 'test',
        category: 'Instability / Labral Tests',
        name: 'Apprehension & Relocation Test',
        shortName: 'Apprehension-Relocation',
        aliases: ['apprehension', 'relocation', 'jobe relocation', 'load and shift', 'sulcus', 'obrien', 'o brien', 'labral', 'instability'],
        howTo: 'Supine at 90° abduction + progressive external rotation (watch for guarding/fear of slipping), then apply gentle posterior glide to humeral head.',
        posText: 'POSITIVE (+) — Distinct feeling of instability/apprehension at 90°/ER that resolves immediately with posterior relocation pressure.',
        negText: 'NEGATIVE (−) — No sensation of slipping or apprehension in the abducted/externally rotated position.',
        pearl: 'Ask "Does it feel like it might pop out, or just ache?" — true apprehension (not mere pain) makes this test highly specific for instability.'
      },
      {
        id: 'sh_ant_load',
        kind: 'test',
        category: 'Broad Functional Load',
        name: 'Anterior Pushing / Horizontal Load Provocation',
        shortName: 'Anterior Load Screen',
        aliases: ['anterior load', 'bench press', 'pushing', 'resisted flexion', 'push up'],
        howTo: 'Screen pain reproduction during anterior shoulder loading (resisted forward flexion / horizontal press).',
        posText: 'POSITIVE (+) — Anterior/superior load markedly reproduces symptoms (narrows toward AC, LHB, or anterior instability).',
        negText: 'NEGATIVE (−) — Straight anterior pushing is not the primary driver (points away from AC/LHB/anterior instability).',
        pearl: 'Broad functional loading screens split your differential board fast before you dive into individual special tests.'
      },
      {
        id: 'sh_overhead',
        kind: 'question',
        category: 'Aggravators',
        name: 'Does reaching overhead (abduction/elevation) primarily provoke symptoms?',
        shortName: 'Overhead Provocation',
        aliases: ['overhead', 'reaching up', 'elevation', 'abduction', 'lifting arm'],
        howTo: 'Ask about hair washing, reaching top shelves, or overhead sport/work.',
        posText: 'YES — Reaching out and overhead is a primary trigger (keeps RCRSP, Frozen Shoulder, and Instability Ruled In).',
        negText: 'NO — Pure overhead elevation is not the primary driver (favors AC cross-body, anterior LHB, or cervical referral).',
        pearl: 'Note: Cervical radiculopathy often IMPROVES when putting the hand on top of the head (Bakody’s sign)!'
      },
      {
        id: 'sh_trauma',
        kind: 'question',
        category: 'Mechanism',
        name: 'Was there a clear acute trauma (fall on shoulder tip, tackle, or dislocation/subluxation)?',
        shortName: 'Traumatic Mechanism',
        aliases: ['trauma', 'fall', 'tackle', 'dislocation', 'acute', 'mechanism', 'injury'],
        howTo: 'Clarify sudden traumatic onset vs. gradual overuse or insidious onset.',
        posText: 'YES — Distinct traumatic injury event preceded symptoms (narrows toward AC Joint or Instability/Labral).',
        negText: 'NO — Gradual, overload-related, or insidious onset without acute trauma.',
        pearl: 'Mechanism of injury immediately separates traumatic joint/labral injuries from gradual tendon or capsular presentations.'
      },
      {
        id: 'sh_anterior_top',
        kind: 'question',
        category: 'Pain Location',
        name: 'Can they point with 1 finger strictly to the top bony bump or front crease (not outer arm)?',
        shortName: 'Top/Front 1-Finger Sign',
        aliases: ['one finger', '1 finger', 'top of shoulder', 'anterior', 'front of shoulder', 'pointing', 'location'],
        howTo: 'Ask the patient to point with ONE finger where it hurts most.',
        posText: 'YES — Focal 1-finger tenderness on top AC bump or anterior groove (narrows to AC Joint or LHB).',
        negText: 'NO — Pain is felt over the outer upper arm, deep inside the joint, or down the limb.',
        pearl: 'Where a patient points rules out 60–70% of shoulder differentials before you even touch the arm!'
      },
      {
        id: 'sh_below_elbow',
        kind: 'question',
        category: 'Neural Screen',
        name: 'Does pain or pins-and-needles travel BELOW the elbow or start near the inner shoulder blade?',
        shortName: 'Below-Elbow / Tingling',
        aliases: ['below elbow', 'tingling', 'numbness', 'pins and needles', 'radiating', 'scapula', 'dermatome'],
        howTo: 'Screen for paresthesia, forearm/hand pain, and medial scapular ache.',
        posText: 'YES — Symptoms radiate past the elbow with tingling/neural quality (strongly implicates Cervical Radiculopathy).',
        negText: 'NO — Symptoms stay above the elbow with no numbness or tingling.',
        pearl: 'Rotator cuff and shoulder joint structures rarely refer below the elbow — below-elbow symptoms scream "screen the neck!"'
      },
      {
        id: 'sh_global_stiff',
        kind: 'question',
        category: 'Behavior & Stiffness',
        name: 'Are they progressively losing global motion (fastening bra/coat, reaching back pocket) due to a hard stiff block?',
        shortName: 'Global Progressive Stiffness',
        aliases: ['stiffness', 'behind back', 'coat', 'bra', 'global stiffness', 'freezing'],
        howTo: 'Distinguish pain-limited hesitation from true progressive mechanical stiffness in all planes.',
        posText: 'YES — Progressive multi-plane stiffness blocking behind-the-back and overhead reach (hallmark of Frozen Shoulder).',
        negText: 'NO — Motion may ache at specific angles, but no progressive global capsular stiffness.',
        pearl: 'Frozen Shoulder patients frequently describe sharp electric "zingers" if they accidentally jerk the arm to catch something.'
      },
      {
        id: 'sh_slip_clunk',
        kind: 'question',
        category: 'Stability Screen',
        name: 'Does the shoulder feel like it "slips", clunks, or goes "dead arm" when throwing/cocked?',
        shortName: 'Slipping / Dead Arm',
        aliases: ['slip', 'slipping', 'clunk', 'dead arm', 'unstable', 'pop out', 'throwing'],
        howTo: 'Ask specifically about instability sensations in abduction + external rotation.',
        posText: 'YES — Subjective slipping, clunking, or "dead arm" apprehension in cocked positions.',
        negText: 'NO — No sensation of slipping, subluxation, or joint instability.',
        pearl: 'A history of even a brief subluxation ("felt it shift and go back") puts labral/capsular instability at the top of your list.'
      },
      {
        id: 'sh_night_side',
        kind: 'question',
        category: '24h Pattern',
        name: 'Is lying directly on the affected shoulder at night a major pain trigger?',
        shortName: 'Side-Lying Night Pain',
        aliases: ['night pain', 'sleep', 'lying on side', 'side lying', 'bed'],
        howTo: 'Ask whether rolling onto that shoulder wakes them from sleep.',
        posText: 'YES — Direct compression/night pain wakes them (common in RCRSP, Frozen Shoulder, AC Joint, and Cervical Radiculopathy).',
        negText: 'NO — Night-time side-lying pain is not a dominant complaint.',
        pearl: 'Night pain is NOT unique to Frozen Shoulder — RCRSP, AC compression, and cervical radiculopathy all disrupt sleep too! Always also screen red flags if pain is unrelenting and non-mechanical.'
      }
    ],
    cues: [
      { whenAllIn: ['rotator_cuff', 'frozen_shoulder'], tip: 'Both RCRSP and Frozen Shoulder cause lateral arm pain & night aching — test Passive External Rotation ROM to separate a stiff capsule from the cuff in 10 seconds!' },
      { whenAllIn: ['ac_joint', 'lhb_tendon'], tip: 'Both AC Joint and LHB present anteriorly/superiorly — check Cross-Body Adduction (Scarf Test) vs. Speed’s Test & bicipital groove palpation.' },
      { whenAllIn: ['cervical_radic'], tip: 'Cervical Radiculopathy is still Ruled In — clear the neck early! Ask if pain travels below the elbow or run Spurling’s Test.' },
      { whenAllIn: ['shoulder_instab', 'ac_joint'], tip: 'Both AC Joint and Instability can follow trauma — ask about 1-finger top-of-shoulder tenderness (Scarf) vs. slipping/apprehension in 90°/ER.' }
    ]
  },

  /* -------------------- 2. KNEE PAIN -------------------- */
  {
    id: 'knee',
    label: 'Knee Pain',
    iconKey: 'knee',
    parSteps: 3,
    differentials: [
      {
        id: 'patellar',
        timelineId: 'patellar',
        artKey: 'patellar',
        name: 'Patellar Tendinopathy (Jumper’s Knee)',
        shortName: 'Patellar Tendinopathy',
        tag: 'Anterior Tendon',
        aliases: ['patellar', 'patellar tendinopathy', 'jumpers knee', 'jumper knee', 'patellar tendon'],
        intake: 'A 24-year-old basketball/volleyball player presents with 5 weeks of front-of-knee pain worsening after training sessions.',
        revealSummary: 'Patellar Tendinopathy: crisp 1-finger sign directly at the inferior pole of the patella, provoked on Single-Leg Decline Squat (SLDS) and energy-storage jumping.',
        pearls: [
          'The 1-finger sign right on the inferior patellar pole instantly differentiates Patellar Tendinopathy from diffuse Patellofemoral Pain (PFP).',
          'Use a daily 1-rep Single-Leg Decline Squat (SLDS) at the same time each morning to track 24h tendon load response.',
          'Never stop loading completely — start with isometric quad holds (Spanish squats) then progress to HSR before jumping.'
        ],
        findings: {
          kn_slds: true, kn_stepdown: false, kn_lachman: false, kn_mcmurray: false, kn_oa_cluster: false, kn_noble: false,
          kn_trauma: false, kn_anterior: true, kn_onefinger: true, kn_movie: false, kn_age_stiff: false, kn_locking: false, kn_giveway: false, kn_run_km: false
        }
      },
      {
        id: 'pfp',
        timelineId: 'pfp',
        artKey: 'pfp',
        name: 'Patellofemoral Pain (Runner’s Knee / PFP)',
        shortName: 'Patellofemoral (PFP)',
        tag: 'Anterior Joint Load',
        aliases: ['pfp', 'patellofemoral', 'patellofemoral pain', 'runners knee', 'runner knee', 'chondromalacia'],
        intake: 'A 28-year-old recreational runner presents with 6 weeks of aching around the front of the knee during hills and daily life.',
        revealSummary: 'Patellofemoral Pain (PFP): whole-palm peripatellar ache provoked by stairs, squats/step-downs, and prolonged sitting ("movie sign"), without bony OA signs or tendon pinpoint.',
        pearls: [
          'PFP is a diagnosis of exclusion + load sensitivity: patients rub their whole palm around/behind the kneecap rather than pointing with 1 finger.',
          'Combined hip + quadriceps strengthening outperforms isolated knee exercises for faster pain reduction.',
          'Small cadence tweaks (+5–10% step rate) reduce patellofemoral joint reaction force in runners immediately.'
        ],
        findings: {
          kn_slds: false, kn_stepdown: true, kn_lachman: false, kn_mcmurray: false, kn_oa_cluster: false, kn_noble: false,
          kn_trauma: false, kn_anterior: true, kn_onefinger: false, kn_movie: true, kn_age_stiff: false, kn_locking: false, kn_giveway: false, kn_run_km: false
        }
      },
      {
        id: 'acl',
        timelineId: 'acl',
        artKey: 'acl',
        name: 'ACL Tear / Ligamentous Instability',
        shortName: 'ACL Tear',
        tag: 'Acute Ligament',
        aliases: ['acl', 'acl tear', 'anterior cruciate', 'cruciate'],
        intake: 'A 22-year-old netball/football player presents 5 days after an awkward non-contact knee injury with joint swelling.',
        revealSummary: 'ACL Rupture: non-contact pivot mechanism with audible "pop", rapid hemarthrosis (<2 hrs), giving-way episodes, and positive Lachman / Pivot Shift test.',
        pearls: [
          'Lachman’s test (at 20–30° flexion) is far more sensitive than the Anterior Drawer, especially in an acutely swollen knee.',
          'Immediate swelling within 1–2 hours of injury signals intra-articular bleeding (hemarthrosis) — high likelihood of ACL tear (~70%+).',
          'Whether opting for surgical reconstruction or structured non-surgical rehab, restoring full knee extension & quiet swelling comes first!'
        ],
        findings: {
          kn_slds: false, kn_stepdown: false, kn_lachman: true, kn_mcmurray: false, kn_oa_cluster: false, kn_noble: false,
          kn_trauma: true, kn_anterior: false, kn_onefinger: false, kn_movie: false, kn_age_stiff: false, kn_locking: false, kn_giveway: true, kn_run_km: false
        }
      },
      {
        id: 'meniscal_tear',
        timelineId: 'knee_oa',
        artKey: 'meniscal_tear',
        name: 'Meniscal Tear (Medial / Lateral)',
        shortName: 'Meniscal Tear',
        tag: 'Joint Line / Cartilage',
        aliases: ['meniscus', 'meniscal', 'meniscal tear', 'medial meniscus', 'lateral meniscus', 'bucket handle'],
        intake: 'A 35-year-old futsal player presents with localized inner-knee pain and intermittent catching after twisting on a flexed knee.',
        revealSummary: 'Meniscal Tear: twisting/loaded-flexion mechanism, focal joint-line tenderness, mechanical catching/locking, and positive Thessaly / McMurray’s test.',
        pearls: [
          'Delayed swelling (12–24 hours post-injury) favors meniscal tear over rapid (<2 hr) ACL hemarthrosis.',
          'Combine Joint-Line Tenderness + Thessaly (at 20° flexion) + McMurray’s — a cluster far outperforms any single test.',
          'True mechanical locking (inability to fully straighten the knee) requires prompt orthopedic review for a bucket-handle tear.'
        ],
        findings: {
          kn_slds: false, kn_stepdown: false, kn_lachman: false, kn_mcmurray: true, kn_oa_cluster: false, kn_noble: false,
          kn_trauma: true, kn_anterior: false, kn_onefinger: false, kn_movie: false, kn_age_stiff: false, kn_locking: true, kn_giveway: false, kn_run_km: false
        }
      },
      {
        id: 'knee_oa',
        timelineId: 'knee_oa',
        artKey: 'knee_oa',
        name: 'Knee Osteoarthritis (OA)',
        shortName: 'Knee Osteoarthritis',
        tag: 'Degenerative Joint',
        aliases: ['knee oa', 'osteoarthritis', 'arthritis', 'oa', 'knee arthritis'],
        intake: 'A 62-year-old presents with gradual aching and stiffness in the knee over the past year, worse getting up from chairs.',
        revealSummary: 'Knee Osteoarthritis: meets Altman ACR clinical criteria (age >50, morning stiffness <30 mins, bony tenderness/crepitus) and responds strongly to progressive quad/hip loading.',
        pearls: [
          'Radiographic severity on X-ray correlates poorly with pain — diagnose clinically via ACR criteria and treat the person, not the scan!',
          'Morning stiffness <30 minutes that loosens with movement ("motion is lotion") helps distinguish OA from inflammatory arthritis (>60 mins).',
          'Always screen the ipsilateral HIP joint in >50yo patients with knee pain — hip OA frequently refers to the anterior/medial knee.'
        ],
        findings: {
          kn_slds: false, kn_stepdown: true, kn_lachman: false, kn_mcmurray: false, kn_oa_cluster: true, kn_noble: false,
          kn_trauma: false, kn_anterior: true, kn_onefinger: false, kn_movie: true, kn_age_stiff: true, kn_locking: false, kn_giveway: false, kn_run_km: false
        }
      },
      {
        id: 'itb_syndrome',
        timelineId: 'pfp',
        artKey: 'itb_syndrome',
        name: 'IT Band Syndrome (Lateral Knee)',
        shortName: 'IT Band Syndrome',
        tag: 'Lateral Compression',
        aliases: ['itb', 'it band', 'iliotibial', 'itbs', 'it band syndrome', 'lateral knee'],
        intake: 'A 31-year-old marathon trainee presents with sharp outer-knee pain that reliably forces them to stop mid-run.',
        revealSummary: 'Iliotibial Band Syndrome (ITBS): compression of highly innervated fat pad over the lateral femoral epicondyle around 30° flexion; positive Noble’s compression test and predictable running onset.',
        pearls: [
          'Modern biomechanics show ITBS is a COMPRESSION syndrome over the lateral epicondyle (not "friction") — aggressive foam rolling directly over the sore spot often irritates it more!',
          'Symptoms are remarkably clockwork: painless walking, then sharp outer-knee stab at the exact same kilometer mark (worse downhill).',
          'Running gait widening (reducing crossover step width) + heavy lateral hip/glute strength are first-line fixes.'
        ],
        findings: {
          kn_slds: false, kn_stepdown: false, kn_lachman: false, kn_mcmurray: false, kn_oa_cluster: false, kn_noble: true,
          kn_trauma: false, kn_anterior: false, kn_onefinger: false, kn_movie: false, kn_age_stiff: false, kn_locking: false, kn_giveway: false, kn_run_km: true
        }
      }
    ],
    actions: [
      {
        id: 'kn_slds',
        kind: 'test',
        category: 'Tendon Load Test',
        name: 'Single-Leg Decline Squat (SLDS) + Inferior Pole Palpation',
        shortName: 'SLDS / Patellar Pole',
        aliases: ['slds', 'decline squat', 'patellar tendon', 'inferior pole', 'royal london knee'],
        howTo: 'Single-leg squat on a 25° decline board; note crisp pain right at the inferior patellar pole.',
        posText: 'POSITIVE (+) — Reproduces crisp, localized inferior-pole patellar tendon pain that increases with deeper decline load.',
        negText: 'NEGATIVE (−) — No pinpoint inferior-pole tendon reproduction on decline squatting.',
        pearl: 'The 25° decline board shifts torque onto the patellar tendon — making SLDS both your top diagnostic provocation and daily 24h monitor!'
      },
      {
        id: 'kn_stepdown',
        kind: 'test',
        category: 'Patellofemoral Load',
        name: 'Step-Down / Squat Provocation (Retropatellar Pain)',
        shortName: 'Step-Down / Squat',
        aliases: ['step down', 'squat', 'clarke', 'patellar grind', 'pfp test', 'retropatellar'],
        howTo: 'Slow eccentric step-down off a 20 cm step assessing diffuse anterior/retropatellar pain and dynamic knee valgus.',
        posText: 'POSITIVE (+) — Reproduces familiar diffuse anterior/retropatellar knee ache during eccentric lowering (PFP or Knee OA).',
        negText: 'NEGATIVE (−) — Eccentric step-down does not provoke diffuse retropatellar ache.',
        pearl: 'Functional eccentric step-down and squatting are far more clinically useful and patient-friendly than Clarke’s patellar grind!'
      },
      {
        id: 'kn_lachman',
        kind: 'test',
        category: 'Ligament Stability',
        name: 'Lachman’s Test / Pivot Shift',
        shortName: 'Lachman’s Test',
        aliases: ['lachman', 'lachmans', 'pivot shift', 'anterior drawer', 'acl test'],
        howTo: 'Knee flexed 20–30°; stabilize distal femur and translate proximal tibia anteriorly, feeling for a soft/absent end-feel.',
        posText: 'POSITIVE (+) — Increased anterior tibial translation with a soft/mushy end-feel compared to the uninjured side.',
        negText: 'NEGATIVE (−) — Firm, crisp anterior end-feel symmetrical with the uninjured knee (ACL intact).',
        pearl: 'Lachman’s is the gold-standard bedside ACL test (~85–95% sensitivity). Relax the patient’s hamstrings first so guarding doesn’t create a false negative!'
      },
      {
        id: 'kn_mcmurray',
        kind: 'test',
        category: 'Meniscal Cluster',
        name: 'Thessaly (20°) / McMurray’s + Joint-Line Palpation',
        shortName: 'Thessaly / McMurray’s',
        aliases: ['mcmurray', 'mcmurrays', 'thessaly', 'apley', 'joint line', 'meniscus test'],
        howTo: 'Palpate medial/lateral joint line; perform weight-bearing 20° knee-flexion internal/external rotation (Thessaly) or supine McMurray’s.',
        posText: 'POSITIVE (+) — Sharp focal joint-line pain and catching/clicking reproduced on loaded rotation.',
        negText: 'NEGATIVE (−) — Joint line is non-tender and Thessaly/McMurray’s are pain-free without catching.',
        pearl: 'Always perform Thessaly on the UNINJURED leg first so the patient learns the balance motion safely!'
      },
      {
        id: 'kn_oa_cluster',
        kind: 'test',
        category: 'ACR Clinical Criteria',
        name: 'Altman Knee OA Cluster (Crepitus, Bony Enlargement & ROM)',
        shortName: 'Knee OA Cluster',
        aliases: ['crepitus', 'oa', 'altman', 'acr', 'bony enlargement', 'passive flexion', 'arthritis test'],
        howTo: 'Assess passive flexion/extension end-feel, palpable crepitus, joint-margin bony tenderness/enlargement, and absence of palpable warmth.',
        posText: 'POSITIVE (+) — Meets ACR clinical criteria: bony margin tenderness, coarse crepitus, and end-range flexion/extension stiffness.',
        negText: 'NEGATIVE (−) — Full smooth joint ROM without bony enlargement or classic osteoarthritic crepitus.',
        pearl: 'You do NOT need an X-ray to diagnose Knee OA in patients >45–50yo meeting clinical criteria — start active strength & education on day 1!'
      },
      {
        id: 'kn_noble',
        kind: 'test',
        category: 'Lateral Knee Test',
        name: 'Noble’s Compression Test (30° Flexion Lateral Epicondyle)',
        shortName: 'Noble’s Compression',
        aliases: ['noble', 'nobles', 'ober', 'itb', 'it band', 'lateral epicondyle'],
        howTo: 'Apply firm thumb pressure over the lateral femoral epicondyle while extending the knee from 90° through 30° flexion.',
        posText: 'POSITIVE (+) — Sharp familiar lateral-knee pain peaks right at ~30° of knee flexion under thumb compression.',
        negText: 'NEGATIVE (−) — No localized lateral femoral epicondyle reproduction at 30° flexion.',
        pearl: '30° of knee flexion is the exact impingement/compression angle during footstrike in running — explaining why downhill running hurts most!'
      },
      {
        id: 'kn_trauma',
        kind: 'question',
        category: 'Mechanism',
        name: 'Was there an acute twist/pivot injury, "pop", or sudden joint swelling?',
        shortName: 'Acute Pivot / Swelling',
        aliases: ['trauma', 'pop', 'twist', 'pivot', 'swelling', 'acute'],
        howTo: 'Screen acute traumatic onset vs. gradual overload/degenerative presentation.',
        posText: 'YES — Clear acute twisting/pivoting sports injury with joint effusion (narrows to ACL or Meniscal Tear).',
        negText: 'NO — Gradual onset with no single acute traumatic event.',
        pearl: 'Swelling within <2 hours = blood (ACL/fracture); swelling next morning (12–24h) = synovial effusion (meniscus/flare).'
      },
      {
        id: 'kn_anterior',
        kind: 'question',
        category: 'Pain Location',
        name: 'Is the pain predominantly at the FRONT of the knee (around or directly beneath the kneecap)?',
        shortName: 'Anterior Knee Location',
        aliases: ['front', 'anterior', 'kneecap', 'patella', 'location'],
        howTo: 'Locate pain zone: anterior vs. medial/lateral joint line vs. outer epicondyle.',
        posText: 'YES — Anterior knee pain (keeps Patellar Tendinopathy, PFP, and Knee OA Ruled In).',
        negText: 'NO — Pain is lateral epicondyle, focal joint-line, or deep intra-articular instability.',
        pearl: 'Anterior knee pain splits cleanly into 3 buckets: 1-finger tendon (Patellar), whole-palm younger load (PFP), or >50yo stiff joint (OA).'
      },
      {
        id: 'kn_onefinger',
        kind: 'question',
        category: '1-Finger Sign',
        name: 'Can they pinpoint pain with ONE finger at the bottom tip of the kneecap (vs. whole palm)?',
        shortName: '1-Finger Inferior Pole',
        aliases: ['one finger', '1 finger', 'pinpoint', 'palm', 'bottom of kneecap'],
        howTo: 'Watch how the patient gestures: 1 index finger vs. rubbing whole palm.',
        posText: 'YES — Crisp 1-finger pinpoint directly on the inferior patellar pole (classic Patellar Tendinopathy!).',
        negText: 'NO — Broad palm-sized, deep, or non-patellar-pole pain.',
        pearl: 'The 1-finger vs. palm gesture is one of the highest-yield visual cues in sports physiotherapy!'
      },
      {
        id: 'kn_movie',
        kind: 'question',
        category: 'Aggravators',
        name: 'Does it ache after prolonged sitting ("movie sign") and walking down stairs?',
        shortName: 'Movie Sign & Stairs',
        aliases: ['sitting', 'movie sign', 'stairs', 'cinema', 'descending'],
        howTo: 'Ask about prolonged bent-knee sitting (car/cinema) and eccentric stair descent.',
        posText: 'YES — Classic "movie sign" sitting ache and stair pain (keeps PFP and Knee OA Ruled In).',
        negText: 'NO — Sitting and stairs are not the primary hallmark triggers.',
        pearl: 'Stair descent loads the patellofemoral joint up to 3–4x bodyweight — a classic pain-multiplier for PFP and OA.'
      },
      {
        id: 'kn_age_stiff',
        kind: 'question',
        category: 'Demographics & Stiffness',
        name: 'Is the patient >50yo with gradual aching and <30 mins of morning stiffness that loosens up?',
        shortName: 'Age >50 & AM Stiffness',
        aliases: ['age', '50', 'morning stiffness', 'arthritis', 'stiffness'],
        howTo: 'Ask age, symptom duration, and morning start-up stiffness duration.',
        posText: 'YES — Classic degenerative joint pattern (>50yo, <30 min morning stiffness easing with movement).',
        negText: 'NO — Younger demographic or lacks typical degenerative start-up stiffness.',
        pearl: 'Morning stiffness <30 mins points toward OA; >45–60 mins flags inflammatory arthritis!'
      },
      {
        id: 'kn_locking',
        kind: 'question',
        category: 'Mechanical Signs',
        name: 'Does the knee mechanically catch or lock (unable to fully straighten/bend on twisting)?',
        shortName: 'Locking / Catching',
        aliases: ['lock', 'locking', 'catching', 'stuck', 'clicking'],
        howTo: 'Distinguish harmless painless clicking from true painful mechanical locking/catching.',
        posText: 'YES — True painful catching/locking episodes on twisting or squatting.',
        negText: 'NO — No mechanical locking or joint-line block.',
        pearl: 'Painless crepitus ("rice krispies") is normal — true mechanical locking blocking full extension suggests a displaced meniscal tear.'
      },
      {
        id: 'kn_giveway',
        kind: 'question',
        category: 'Stability Screen',
        name: 'Does the knee physically buckle or "give way" when pivoting or changing direction?',
        shortName: 'Giving Way / Buckling',
        aliases: ['giving way', 'give way', 'buckle', 'unstable', 'instability'],
        howTo: 'Differentiate pain-inhibited quad buckling from true rotational instability during pivoting.',
        posText: 'YES — True rotational giving way when planting/pivoting (hallmark of ACL insufficiency).',
        negText: 'NO — Knee feels structurally stable during directional changes.',
        pearl: 'Note the nuance: PFP can cause brief quad-inhibition "giving way" on stairs, whereas ACL causes rotational buckling on pivoting!'
      },
      {
        id: 'kn_run_km',
        kind: 'question',
        category: 'Running Pattern',
        name: 'Does sharp outer-knee pain reliably strike at the exact same running distance (worse downhill)?',
        shortName: 'Clockwork Outer-Knee Run Pain',
        aliases: ['outer knee', 'lateral', 'downhill', 'running distance', 'clockwork'],
        howTo: 'Ask if pain is absent at rest/walking then reliably hits at e.g. 3 km into every run.',
        posText: 'YES — Reproducible distance-threshold outer-knee pain, markedly worse downhill (classic ITBS!).',
        negText: 'NO — Does not follow the clockwork lateral-knee running onset pattern.',
        pearl: 'Walking straight-legged hurts less than running because walking skips repetitive loading right at the 30° flexion compression zone!'
      }
    ],
    cues: [
      { whenAllIn: ['patellar', 'pfp'], tip: 'Both Patellar Tendinopathy and PFP cause anterior knee pain — check the 1-Finger Sign (bottom tip of kneecap) + SLDS vs. diffuse palm ache & movie sign!' },
      { whenAllIn: ['acl', 'meniscal_tear'], tip: 'Both ACL and Meniscal tears follow acute twisting trauma — Lachman’s test + rotational giving way separates ACL from joint-line locking & Thessaly.' },
      { whenAllIn: ['pfp', 'knee_oa'], tip: 'Both PFP and Knee OA ache on stairs & sitting — check age >50, morning start-up stiffness (<30m), and the Altman OA cluster!' }
    ]
  },

  /* -------------------- 3. FOOT, ANKLE & LOWER LEG -------------------- */
  {
    id: 'ankle',
    label: 'Foot, Ankle & Shin',
    iconKey: 'foot',
    parSteps: 3,
    differentials: [
      {
        id: 'achilles',
        timelineId: 'achilles',
        artKey: 'achilles',
        name: 'Mid-Portion Achilles Tendinopathy',
        shortName: 'Mid-Portion Achilles',
        tag: 'Mid-Substance Tendon',
        aliases: ['achilles', 'mid portion achilles', 'mid-portion achilles', 'midsubstance achilles', 'achilles tendinopathy'],
        intake: 'A 38-year-old runner presents with 4 weeks of aching in the back of the lower leg/ankle after adding hill repeats.',
        revealSummary: 'Mid-Portion Achilles Tendinopathy: pinch-tender thickened tendon 2–6 cm above the heel bone, morning stiffness that warms up, positive Royal London / Arc Sign.',
        pearls: [
          'Always measure height above the calcaneus: 2–6 cm = Mid-Portion (tolerates step heel drops); <2 cm = Insertional (avoid deep dorsiflexion!).',
          'Train BOTH gastrocnemius (straight-knee) and soleus (bent-knee) — the soleus absorbs up to 6–8x bodyweight running!',
          '24-hour morning stiffness duration is your best guide for progressing load.'
        ],
        findings: {
          an_royal: true, an_insert_comp: false, an_windlass: false, an_atfl: false, an_squeeze: false, an_shin: false, an_abi: false,
          an_trauma: false, an_posterior: true, an_morning_warm: true, an_step_stretch: false, an_sole: false, an_vasc_stop: false
        }
      },
      {
        id: 'insertional_achilles',
        timelineId: 'insertional_achilles',
        artKey: 'insertional_achilles',
        name: 'Insertional Achilles Tendinopathy',
        shortName: 'Insertional Achilles',
        tag: 'Calcaneal Enthesis',
        aliases: ['insertional', 'insertional achilles', 'achilles enthesis', 'retrocalcaneal', 'haglund'],
        intake: 'A 46-year-old walker presents with stubborn posterior heel soreness aggravated by trainers and morning walking.',
        revealSummary: 'Insertional Achilles Tendinopathy: pinpoint tenderness directly on the posterior calcaneal bone (<2 cm), compression-sensitive to calf stretches off a step and firm shoe counters.',
        pearls: [
          'CRITICAL REHAB DIFFERENCE: Do NOT prescribe hanging heel drops off a step — dorsiflexion jams the tendon into the heel bone! Load on FLAT ground.',
          'Temporary small heel lifts (6–10 mm) inside shoes offload calcaneal compression rapidly during irritable phases.',
          'Distinguish from Plantar Fasciopathy: posterior heel bone vs. underneath the sole.'
        ],
        findings: {
          an_royal: false, an_insert_comp: true, an_windlass: false, an_atfl: false, an_squeeze: false, an_shin: false, an_abi: false,
          an_trauma: false, an_posterior: true, an_morning_warm: true, an_step_stretch: true, an_sole: false, an_vasc_stop: false
        }
      },
      {
        id: 'plantar',
        timelineId: 'plantar',
        artKey: 'plantar',
        name: 'Plantar Fasciopathy',
        shortName: 'Plantar Fasciopathy',
        tag: 'Plantar Enthesis',
        aliases: ['plantar', 'plantar fasciopathy', 'plantar fasciitis', 'heel spur', 'arch pain'],
        intake: 'A 41-year-old nurse on their feet all day presents with sharp heel pain that feels worst first thing in the morning.',
        revealSummary: 'Plantar Fasciopathy: sharp first-step morning stab at the medial calcaneal tubercle, warms up after 10 minutes, positive Windlass test & plantar heel palpation.',
        pearls: [
          'First-step pain out of bed that eases after walking 5–10 mins is classic — if heel pain worsens progressively the MORE you walk + positive calcaneal squeeze, suspect a calcaneal stress fracture!',
          'Rathleff high-load strength training (heel raises with a rolled towel under the toes) builds plantar fascia load capacity.',
          'Supportive footwear/gel heel cups act as a bridge while loading capacity rebuilds.'
        ],
        findings: {
          an_royal: false, an_insert_comp: false, an_windlass: true, an_atfl: false, an_squeeze: false, an_shin: false, an_abi: false,
          an_trauma: false, an_posterior: false, an_morning_warm: true, an_step_stretch: false, an_sole: true, an_vasc_stop: false
        }
      },
      {
        id: 'ankle_sprain',
        timelineId: 'ankle_sprain',
        artKey: 'ankle_sprain',
        name: 'Lateral Ankle Sprain (ATFL)',
        shortName: 'Lateral Ankle Sprain',
        tag: 'Acute Ligament',
        aliases: ['ankle sprain', 'lateral ankle', 'atfl', 'rolled ankle', 'inversion sprain'],
        intake: 'A 27-year-old basketball player presents 3 days after landing awkwardly on another player’s foot with outer ankle swelling.',
        revealSummary: 'Lateral Ankle Sprain (ATFL): inversion injury mechanism, focal anterolateral tenderness in front of the lateral malleolus, positive Anterior Drawer, negative Ottawa bony rules & syndesmosis screen.',
        pearls: [
          'ALWAYS clear Ottawa Ankle Rules (posterior malleoli, navicular, base of 5th MT, 4-step weight-bearing) first!',
          'Screen the syndesmosis (squeeze/external rotation) so you never miss a High Ankle Sprain masquerading as a simple lateral sprain.',
          '40% of lateral ankle sprains recur if balance/proprioception and peroneal strength stop the week pain fades!'
        ],
        findings: {
          an_royal: false, an_insert_comp: false, an_windlass: false, an_atfl: true, an_squeeze: false, an_shin: false, an_abi: false,
          an_trauma: true, an_posterior: false, an_morning_warm: false, an_step_stretch: false, an_sole: false, an_vasc_stop: false
        }
      },
      {
        id: 'high_ankle',
        timelineId: 'ankle_sprain',
        artKey: 'high_ankle',
        name: 'High Ankle Sprain (Syndesmosis)',
        shortName: 'High Ankle (Syndesmosis)',
        tag: 'High-Consequence Sprain',
        aliases: ['high ankle', 'high ankle sprain', 'syndesmosis', 'syndesmotic', 'aitfl'],
        intake: 'A 25-year-old rugby player presents after getting their ankle awkwardly trapped and twisted in a tackle.',
        revealSummary: 'High Ankle (Syndesmotic) Sprain: external-rotation/dorsiflexion trauma, pain ABOVE the ankle joint crease, positive Squeeze & Kleiger’s External Rotation tests — requires 2–3x longer recovery!',
        pearls: [
          'Missing a syndesmosis injury is a classic new-grad pitfall — it takes 2–3x longer to heal than an ATFL sprain and unstable tears need orthopedic review!',
          'Positive Squeeze test + External Rotation (Kleiger’s) + tenderness extending proximally up the interosseous membrane clinch it.',
          'Always check the proximal fibular head (Maisonneuve fracture screen) in severe external-rotation ankle trauma!'
        ],
        findings: {
          an_royal: false, an_insert_comp: false, an_windlass: false, an_atfl: false, an_squeeze: true, an_shin: false, an_abi: false,
          an_trauma: true, an_posterior: false, an_morning_warm: false, an_step_stretch: false, an_sole: false, an_vasc_stop: false
        }
      },
      {
        id: 'shin_splints',
        timelineId: 'shin_splints',
        artKey: 'shin_splints',
        name: 'Medial Tibial Stress Syndrome (Shin Splints)',
        shortName: 'Shin Splints (MTSS)',
        tag: 'Bone Stress Continuum',
        aliases: ['shin splints', 'mtss', 'medial tibial stress', 'shin pain'],
        intake: 'A 21-year-old new runner presents with aching along the lower inner shin 3 weeks into ramping up road mileage.',
        revealSummary: 'Medial Tibial Stress Syndrome (MTSS): diffuse (>5 cm) posteromedial tibial border tenderness that warms up early in a run — distinct from focal (<2 cm) tibial stress fracture.',
        pearls: [
          'The 5 cm vs. 2 cm Palpation Rule: diffuse >5 cm tenderness along the inner shin border = MTSS; crisp <2 cm pinpoint bony spot + hop/night pain = suspect Tibial Stress Fracture!',
          'Strengthen the SOLEUS heavily (bent-knee calf raises) — it acts as the main muscular shock absorber shielding the tibia.',
          'Deload impact temporarily (bike/swim) and return via gradual run-walk progression.'
        ],
        findings: {
          an_royal: false, an_insert_comp: false, an_windlass: false, an_atfl: false, an_squeeze: false, an_shin: true, an_abi: false,
          an_trauma: false, an_posterior: false, an_morning_warm: true, an_step_stretch: false, an_sole: false, an_vasc_stop: false
        }
      },
      {
        id: 'pad_claudication',
        timelineId: 'pad_claudication',
        artKey: 'pad_claudication',
        name: 'PAD / Vascular Claudication (Calf)',
        shortName: 'PAD / Claudication',
        tag: 'Vascular Masquerader',
        aliases: ['pad', 'claudication', 'vascular', 'peripheral artery', 'arterial', 'vascular claudication'],
        intake: 'A 64-year-old ex-smoker presents with recurring calf cramping that consistently forces them to pause during walks.',
        revealSummary: 'Peripheral Artery Disease (PAD · Intermittent Claudication): reproducible exertional calf cramp relieved within 2–5 mins of STANDING STILL, reduced pedal pulses / ABI <0.90.',
        pearls: [
          'Gold clinical separator: Vascular Claudication (PAD) vanishes in 2–5 mins of STANDING STILL; Lumbar Spinal Stenosis requires SITTING or leaning forward!',
          'Supervised Exercise Therapy (walk to moderate 3–4/5 cramp -> rest -> repeat) has Grade A evidence for growing collateral vessels.',
          'Always inspect feet/toes for ulcers, pallor, or rest night pain (Critical Limb Ischemia = urgent vascular referral!).'
        ],
        findings: {
          an_royal: false, an_insert_comp: false, an_windlass: false, an_atfl: false, an_squeeze: false, an_shin: false, an_abi: true,
          an_trauma: false, an_posterior: false, an_morning_warm: false, an_step_stretch: false, an_sole: false, an_vasc_stop: true
        }
      }
    ],
    actions: [
      {
        id: 'an_royal',
        kind: 'test',
        category: 'Achilles Mid-Portion Test',
        name: 'Royal London Hospital Test & Mid-Tendon Pinch (2–6 cm)',
        shortName: 'Royal London / Pinch',
        aliases: ['royal london', 'arc sign', 'achilles pinch', 'mid portion', 'thompson', 'heel raise'],
        howTo: 'Pinch tender thickened tendon 2–6 cm above calcaneus in plantarflexion, then check if tenderness decreases in dorsiflexion (Royal London).',
        posText: 'POSITIVE (+) — Tender focal thickening 2–6 cm above heel bone that decreases on dorsiflexion (Royal London +).',
        negText: 'NEGATIVE (−) — Mid-portion Achilles tendon belly (2–6 cm) is non-tender and normal thickness.',
        pearl: 'Always check the Thompson calf-squeeze test if there was any sudden pop to rule out Achilles rupture!'
      },
      {
        id: 'an_insert_comp',
        kind: 'test',
        category: 'Enthesis Compression Test',
        name: 'Calcaneal Enthesis Palpation (<2 cm) & Dorsiflexion Compression',
        shortName: 'Enthesis / DF Compression',
        aliases: ['enthesis', 'insertional', 'calcaneal', 'dorsiflexion compression', 'heel bone'],
        howTo: 'Palpate directly on the posterior heel bone (<2 cm from insertion) and test pain during loaded ankle dorsiflexion.',
        posText: 'POSITIVE (+) — Sharp focal pain directly on the bony calcaneal insertion, sharply aggravated by loaded dorsiflexion.',
        negText: 'NEGATIVE (−) — Posterior calcaneal bony attachment is comfortable on palpation and dorsiflexion.',
        pearl: 'Identifying enthesis compression saves you from prescribing hanging calf drops that flare Insertional Achilles!'
      },
      {
        id: 'an_windlass',
        kind: 'test',
        category: 'Plantar Fascia Test',
        name: 'Windlass Test (Great Toe Extension) + Medial Tubercle Palpation',
        shortName: 'Windlass / Medial Heel',
        aliases: ['windlass', 'plantar', 'great toe', 'medial calcaneal', 'fascia'],
        howTo: 'Weight-bearing passive extension of the 1st MTP joint (big toe) + palpation of the medial calcaneal tubercle.',
        posText: 'POSITIVE (+) — Reproduces sharp familiar plantar heel pain at the medial calcaneal tubercle.',
        negText: 'NEGATIVE (−) — Windlass toe extension and inferior medial heel palpation are pain-free.',
        pearl: 'Weight-bearing Windlass is far more sensitive than non-weight-bearing; also squeeze medial/lateral calcaneal walls to screen stress fracture.'
      },
      {
        id: 'an_atfl',
        kind: 'test',
        category: 'Lateral Ligament Test',
        name: 'Anterior Drawer / Talar Tilt + ATFL Palpation (Ottawa Clear)',
        shortName: 'Anterior Drawer / ATFL',
        aliases: ['anterior drawer', 'talar tilt', 'atfl', 'ottawa', 'lateral ankle'],
        howTo: 'Clear Ottawa Ankle Rules first, then palpate anterolateral ATFL hollow and gently draw talus anteriorly at ~20° plantarflexion.',
        posText: 'POSITIVE (+) — Focal ATFL tenderness and mild anterior drawer laxity/reproduction; Ottawa bony palpation & syndesmosis clear.',
        negText: 'NEGATIVE (−) — Lateral ligament complex (ATFL/CFL) is stable and non-tender.',
        pearl: 'Anterior Drawer sensitivity rises sharply at day 4–5 once initial guarding settles — pair with Ottawa rules on day 1.'
      },
      {
        id: 'an_squeeze',
        kind: 'test',
        category: 'Syndesmosis Screen',
        name: 'Syndesmosis Squeeze & External Rotation (Kleiger’s) Test',
        shortName: 'Squeeze / Kleiger’s',
        aliases: ['squeeze', 'kleiger', 'kleigers', 'external rotation', 'syndesmosis', 'high ankle', 'crossed leg'],
        howTo: 'Compress mid-calf tibia & fibula together (Squeeze) and passively externally rotate the dorsiflexed foot (Kleiger’s).',
        posText: 'POSITIVE (+) — Pain shoots to the anterior distal tibiofibular joint ABOVE the ankle crease.',
        negText: 'NEGATIVE (−) — Distal tibiofibular syndesmosis is comfortable on squeeze and external rotation.',
        pearl: 'Always run Squeeze + Kleiger’s on EVERY acute ankle sprain — missing a High Ankle Sprain leads to chronic instability!'
      },
      {
        id: 'an_shin',
        kind: 'test',
        category: 'Bone Stress Screen',
        name: 'Posteromedial Tibial Border Palpation (>5 cm) & Hop Screen',
        shortName: 'Tibial Palpation (>5 cm)',
        aliases: ['shin', 'tibia', 'tibial', 'mtss', 'hop', 'percussion', 'shin splints'],
        howTo: 'Palpate along the distal 2/3 posteromedial tibial edge measuring tenderness length (>5 cm diffuse vs. <2 cm focal) + pain-free single-leg hop check.',
        posText: 'POSITIVE (+) — Broad, diffuse (>5 cm) tenderness along the distal posteromedial tibial edge; NO focal <2 cm bony hot spot.',
        negText: 'NEGATIVE (−) — Posteromedial tibial shaft is non-tender to palpation.',
        pearl: 'If tenderness is <2 cm pinpoint AND single-leg hop triggers sharp bone pain, STOP running and refer for imaging (Tibial Stress Fracture)!'
      },
      {
        id: 'an_abi',
        kind: 'test',
        category: 'Vascular Screen',
        name: 'Pedal Pulses / ABI Screen & Walk-Stand Recovery Check',
        shortName: 'Pedal Pulses / ABI',
        aliases: ['abi', 'pulse', 'pedal pulse', 'dorsalis pedis', 'vascular', 'buerger', 'claudication', 'walk test'],
        howTo: 'Palpate dorsalis pedis & posterior tibial pulses, inspect foot warmth/color, and check if walking calf cramp resolves within 2–5 mins of standing still.',
        posText: 'POSITIVE (+) — Diminished pedal pulses (ABI <0.90) and reproducible exertional calf cramp clearing rapidly on standing still.',
        negText: 'NEGATIVE (−) — Strong symmetrical pedal pulses, warm feet, and no vascular claudication pattern.',
        pearl: 'Don’t treat intermittent claudication like a "stubborn calf strain" — medical confirmation + Supervised Interval Walking doubles walking distance!'
      },
      {
        id: 'an_trauma',
        kind: 'question',
        category: 'Mechanism',
        name: 'Was there an acute sports trauma (rolled ankle inward or foot twisted in a tackle)?',
        shortName: 'Acute Ankle Trauma',
        aliases: ['trauma', 'rolled', 'inversion', 'tackle', 'sprain', 'acute'],
        howTo: 'Separate acute ligament trauma from gradual overuse or vascular claudication.',
        posText: 'YES — Acute traumatic sprain mechanism (narrows straight to Lateral vs. High Ankle Sprain!).',
        negText: 'NO — Gradual, repetitive, or exertional onset without acute ankle trauma.',
        pearl: 'Always ask HOW the foot moved: inward roll = ATFL; foot trapped & twisted outward = High Ankle (Syndesmosis)!'
      },
      {
        id: 'an_posterior',
        kind: 'question',
        category: 'Pain Location',
        name: 'Is the pain located specifically at the BACK of the ankle or back of the heel bone?',
        shortName: 'Posterior Ankle/Heel',
        aliases: ['back of ankle', 'posterior', 'achilles', 'back of heel'],
        howTo: 'Locate pain: posterior Achilles/heel vs. plantar sole vs. medial shin vs. calf belly.',
        posText: 'YES — Posterior ankle/heel tendon region (narrows to Mid-Portion vs. Insertional Achilles).',
        negText: 'NO — Pain is underneath the heel, outer ankle, medial shin, or deep calf.',
        pearl: 'Posterior heel vs. plantar heel vs. inner shin splits your lower-leg differential list immediately.'
      },
      {
        id: 'an_morning_warm',
        kind: 'question',
        category: 'Load Behavior',
        name: 'Does it cause morning stiffness/first-step pain that classically "warms up" once moving?',
        shortName: 'AM Stiffness / Warms Up',
        aliases: ['morning', 'first step', 'warms up', 'warm up', 'stiffness'],
        howTo: 'Ask about first steps out of bed and how symptoms behave 10 minutes into activity.',
        posText: 'YES — Classic warm-up load behavior (keeps Achilles, Plantar, and MTSS Ruled In).',
        negText: 'NO — Does not warm up with exercise (favors acute ligament or vascular claudication).',
        pearl: 'The "warm-up phenomenon" tricks runners into pushing harder mid-session — only to flare severely the next morning!'
      },
      {
        id: 'an_step_stretch',
        kind: 'question',
        category: 'Compression Trigger',
        name: 'Does dropping the heel off a step (deep calf stretch) or firm shoe backs sharply worsen it?',
        shortName: 'Step Stretch / Shoe Rub',
        aliases: ['step', 'stretch', 'shoe', 'heel counter', 'compression'],
        howTo: 'Screen compression sensitivity at the calcaneal insertion.',
        posText: 'YES — Deep dorsiflexion stretches and firm shoe backs sharply provoke pain (classic Insertional Achilles!).',
        negText: 'NO — Step dorsiflexion/shoe-counter compression is not the hallmark trigger.',
        pearl: 'Compression provocation is your clearest clue to switch from hanging heel drops to flat-ground loading.'
      },
      {
        id: 'an_sole',
        kind: 'question',
        category: 'Pain Location',
        name: 'Is the sharp stab directly UNDERNEATH the sole/inner heel rather than behind the ankle?',
        shortName: 'Underneath Sole / Arch',
        aliases: ['sole', 'under foot', 'arch', 'bottom of heel', 'underneath'],
        howTo: 'Confirm plantar vs. posterior heel location.',
        posText: 'YES — Underneath the inner-bottom heel/arch (strongly points to Plantar Fasciopathy).',
        negText: 'NO — Pain is not under the sole of the foot.',
        pearl: 'Plantar heel pain + morning first-step stab = Plantar Fasciopathy; check tarsal tunnel if burning/tingling into toes!'
      },
      {
        id: 'an_vasc_stop',
        kind: 'question',
        category: 'Vascular Screen',
        name: 'Does predictable calf cramping come on at a set walking distance and clear in 2–5 mins of STANDING STILL?',
        shortName: 'Walk-Distance Cramp -> Stand Relief',
        aliases: ['cramp', 'standing still', 'walking distance', 'claudication', 'vascular'],
        howTo: 'Ask exact recovery time and posture needed to relieve walking calf pain.',
        posText: 'YES — Clockwork exertional cramp clearing within minutes of simply standing still (classic PAD!).',
        negText: 'NO — Does not follow the predictable walking-cramp / standing-relief vascular pattern.',
        pearl: 'Remember: standing still relieves VASCULAR claudication (PAD), whereas lumbar stenosis needs SITTING or leaning forward!'
      }
    ],
    cues: [
      { whenAllIn: ['achilles', 'insertional_achilles'], tip: 'Both Achilles conditions are still Ruled In — ask if deep calf stretches off a step or shoe backs flare it, or palpate 2–6 cm up vs. directly on the heel bone (<2 cm)!' },
      { whenAllIn: ['ankle_sprain', 'high_ankle'], tip: 'Always distinguish Lateral (ATFL) vs. High Ankle (Syndesmosis) — run the Squeeze / Kleiger’s External Rotation test!' },
      { whenAllIn: ['pad_claudication'], tip: 'Don’t forget a vascular masquerader is still Ruled In — ask if calf cramping clears within 2–5 mins of standing still or check Pedal Pulses / ABI!' }
    ]
  },

  /* -------------------- 4. HIP, GROIN & THIGH -------------------- */
  {
    id: 'hip',
    label: 'Hip, Groin & Thigh',
    iconKey: 'hip',
    parSteps: 3,
    differentials: [
      {
        id: 'gluteal',
        timelineId: 'gluteal',
        artKey: 'gluteal',
        name: 'Gluteal Tendinopathy (GTPS)',
        shortName: 'Gluteal Tendinopathy',
        tag: 'Lateral Hip Tendon',
        aliases: ['gluteal', 'gluteal tendinopathy', 'gtps', 'greater trochanteric', 'trochanteric', 'glute med'],
        intake: 'A 54-year-old walker presents with 8 weeks of hip/outer-thigh aching that disrupts sleep and stair climbing.',
        revealSummary: 'Gluteal Tendinopathy (GTPS): bony greater trochanter tenderness, provoked by side-lying, leg crossing, and 30-second Single-Leg Stance — with normal groin/hip joint rotation.',
        pearls: [
          'STOP glute/ITB cross-body stretches! Hip adduction compresses the gluteus medius/minimus tendon against the greater trochanter.',
          'The 30-second Single-Leg Stance test has very high specificity for GTPS when it reproduces lateral hip pain.',
          'Simple posture fixes (no crossing legs, stop hanging on one hip, pillow between knees in bed) often halve night pain within a week!'
        ],
        findings: {
          hp_sls: true, hp_fadir: false, hp_puranen: false, hp_ham_belly: false, hp_slr: false, hp_fulcrum: false,
          hp_groin: false, hp_sidelying: true, hp_hardchair: false, hp_sprint: false, hp_belowknee: false, hp_night_load: false
        }
      },
      {
        id: 'hip_oa',
        timelineId: 'gluteal',
        artKey: 'hip_oa',
        name: 'Hip Osteoarthritis / FAI (Intra-Articular)',
        shortName: 'Hip OA / FAI (Joint)',
        tag: 'Intra-Articular Joint',
        aliases: ['hip oa', 'hip osteoarthritis', 'osteoarthritis', 'fai', 'femoroacetabular', 'hip joint', 'labral hip'],
        intake: 'A 61-year-old presents with progressive hip aching over several months, finding socks, shoes, and getting out of low cars difficult.',
        revealSummary: 'Intra-Articular Hip Joint Pathology (Hip OA / FAI): classic front groin "C-Sign" cupping, restricted painful passive hip internal rotation (<15°), and positive FADIR / Scour test.',
        pearls: [
          'Groin pain + restricted passive hip INTERNAL ROTATION rules IN intra-articular hip pathology far better than lateral tenderness.',
          'Ask the "sock & shoe test" — struggling to tie shoes or trim toenails strongly suggests hip joint stiffness.',
          'Progressive hip strengthening and cycling ("motion is lotion") significantly reduce pain and delay surgery.'
        ],
        findings: {
          hp_sls: false, hp_fadir: true, hp_puranen: false, hp_ham_belly: false, hp_slr: false, hp_fulcrum: false,
          hp_groin: true, hp_sidelying: false, hp_hardchair: false, hp_sprint: false, hp_belowknee: false, hp_night_load: false
        }
      },
      {
        id: 'proximal_hamstring',
        timelineId: 'proximal_hamstring',
        artKey: 'proximal_hamstring',
        name: 'Proximal Hamstring Tendinopathy (PHT)',
        shortName: 'Proximal Hamstring',
        tag: 'Sit-Bone Tendon',
        aliases: ['proximal hamstring', 'pht', 'sit bone', 'ischial', 'high hamstring'],
        intake: 'A 37-year-old distance runner presents with a stubborn deep lower-buttock ache worsening during uphill runs and desk work.',
        revealSummary: 'Proximal Hamstring Tendinopathy (PHT): localized ischial tuberosity (sit-bone) tenderness aggravated by hard chairs, deep hip flexion, and Puranen-Orava / Bent-Knee Stretch load tests.',
        pearls: [
          'Sitting on hard chairs compresses the hamstring tendon directly against the sit-bone — padding chairs and avoiding toe-touch stretches are key early wins!',
          'Start loading in neutral hip angles (supine bridges, prone curls) before progressing to hip-hinged RDLs.',
          'Always clear the lumbar spine & sciatic nerve if buttock pain radiates past the knee.'
        ],
        findings: {
          hp_sls: false, hp_fadir: false, hp_puranen: true, hp_ham_belly: false, hp_slr: false, hp_fulcrum: false,
          hp_groin: false, hp_sidelying: false, hp_hardchair: true, hp_sprint: false, hp_belowknee: false, hp_night_load: false
        }
      },
      {
        id: 'hamstring',
        timelineId: 'hamstring',
        artKey: 'hamstring',
        name: 'Acute Hamstring Muscle Strain (Mid-Belly)',
        shortName: 'Hamstring Strain (Gr II)',
        tag: 'Acute Muscle Tear',
        aliases: ['hamstring', 'hamstring strain', 'hamstring tear', 'pulled hamstring', 'biceps femoris'],
        intake: 'A 29-year-old soccer player presents 2 days after pulling up suddenly during a match with posterior thigh pain.',
        revealSummary: 'Acute Mid-Belly Hamstring Strain (Gr II): sudden sprint-mechanism grab, localized mid-posterior thigh tenderness, pain/weakness on resisted knee flexion, and restricted Active Knee Extension.',
        pearls: [
          'Location changes timeline dramatically: mid-belly muscle tear (~6–9 wks) vs. proximal free-tendon involvement (10–16+ wks!).',
          'Early pain-guided eccentric loading (slider bridges -> RDLs -> Nordics) accelerates return and halves re-injury rates.',
          'NEVER return to match play without progressive high-speed sprinting (>90–95% max velocity) in rehab first!'
        ],
        findings: {
          hp_sls: false, hp_fadir: false, hp_puranen: false, hp_ham_belly: true, hp_slr: false, hp_fulcrum: false,
          hp_groin: false, hp_sidelying: false, hp_hardchair: false, hp_sprint: true, hp_belowknee: false, hp_night_load: false
        }
      },
      {
        id: 'lumbar_disc',
        timelineId: 'lumbar_disc',
        artKey: 'lumbar_disc',
        name: 'Lumbar Radiculopathy (L5/S1 Referred to Hip/Leg)',
        shortName: 'Lumbar Radiculopathy',
        tag: 'Neural / Spine Referral',
        aliases: ['lumbar', 'lumbar disc', 'radiculopathy', 'sciatica', 'l5', 's1', 'nerve root'],
        intake: 'A 41-year-old presents with deep buttock and thigh pain that started gradually after a weekend of heavy gardening.',
        revealSummary: 'Lumbar Radiculopathy (L5/S1): dermatomal electric/shooting pain radiating BELOW the knee into calf/foot, reproduced on Straight Leg Raise / Slump test.',
        pearls: [
          'Always screen the lumbar spine in posterior hip/thigh presentations — pain shooting below the knee is your #1 neural flag!',
          'Perform a full neurological screen (dermatomes, myotomes, reflexes) and ALWAYS ask Cauda Equina red-flag questions.',
          'Watch for Centralization (leg pain retreating up toward the back) — strong positive prognostic indicator.'
        ],
        findings: {
          hp_sls: false, hp_fadir: false, hp_puranen: false, hp_ham_belly: false, hp_slr: true, hp_fulcrum: false,
          hp_groin: false, hp_sidelying: false, hp_hardchair: false, hp_sprint: false, hp_belowknee: true, hp_night_load: false
        }
      },
      {
        id: 'femoral_neck_fx',
        timelineId: 'gluteal',
        artKey: 'femoral_neck_fx',
        name: 'Femoral Neck Stress Fracture (RED FLAG!)',
        shortName: 'Femoral Neck Stress Fx',
        tag: 'Red Flag Masquerader',
        aliases: ['femoral neck', 'stress fracture', 'hip fracture', 'femoral stress fracture', 'red flag'],
        intake: 'A 28-year-old marathon runner presents with 3 weeks of worsening deep hip/groin ache after rapidly doubling weekly mileage.',
        revealSummary: 'RED FLAG — Femoral Neck Stress Fracture! Endurance athlete with progressive weight-bearing groin/thigh pain that WORSENS during runs, aches at rest/night, and provokes on Fulcrum / Hop screen.',
        pearls: [
          'HIGH-CONSEQUENCE CATCH: STOP weight-bearing immediately and refer urgently for MRI! Tension-side femoral neck fractures risk catastrophic displacement.',
          'Unlike tendinopathy, bone stress pain does NOT warm up — it builds progressively during walking/running and often aches at night.',
          'Always screen RED-S (low energy availability, rapid mileage spike, menstrual/bone health history) in endurance runners with groin/hip pain.'
        ],
        findings: {
          hp_sls: false, hp_fadir: false, hp_puranen: false, hp_ham_belly: false, hp_slr: false, hp_fulcrum: true,
          hp_groin: true, hp_sidelying: false, hp_hardchair: false, hp_sprint: false, hp_belowknee: false, hp_night_load: true
        }
      }
    ],
    actions: [
      {
        id: 'hp_sls',
        kind: 'test',
        category: 'Lateral Hip Load',
        name: '30-Second Single-Leg Stance + Greater Trochanter Palpation',
        shortName: '30s SLS / Trochanter',
        aliases: ['sls', 'single leg stance', 'trendelenburg', 'trochanter', 'gtps', 'derotation', 'lateral hip'],
        howTo: 'Stand on affected leg for 30 seconds (fingertip wall balance) and palpate directly over the bony greater trochanter.',
        posText: 'POSITIVE (+) — Familiar lateral hip pain develops within 30s of single-leg stance + pinpoint tenderness directly on the greater trochanter.',
        negText: 'NEGATIVE (−) — 30-second single-leg stance and greater trochanter palpation do not reproduce lateral hip pain.',
        pearl: 'Direct palpation of the greater trochanter is super sensitive (rules OUT GTPS if non-tender!), and 30s SLS is super specific (rules IN GTPS!).'
      },
      {
        id: 'hp_fadir',
        kind: 'test',
        category: 'Intra-Articular Hip Test',
        name: 'FADIR / Scour Test & Passive Hip Internal Rotation (<15°)',
        shortName: 'FADIR / Passive Hip IR',
        aliases: ['fadir', 'faber', 'scour', 'internal rotation', 'hip ir', 'impingement', 'hip oa'],
        howTo: 'Flex hip to 90°, adduct, and passively internally rotate — compare passive IR range and anterior groin pinch side-to-side.',
        posText: 'POSITIVE (+) — Markedly restricted passive hip internal rotation (<15°) with deep anterior groin pinch on FADIR/Scour.',
        negText: 'NEGATIVE (−) — Full, symmetrical passive hip internal rotation without deep groin impingement.',
        pearl: 'Passive hip internal rotation <15° + groin pain strongly rules IN intra-articular hip joint pathology (OA/FAI) over GTPS.'
      },
      {
        id: 'hp_puranen',
        kind: 'test',
        category: 'Proximal Tendon Load',
        name: 'Puranen-Orava / Bent-Knee Stretch & Sit-Bone Palpation',
        shortName: 'Puranen-Orava / Sit-Bone',
        aliases: ['puranen', 'bent knee', 'ischial', 'sit bone', 'pht', 'proximal hamstring'],
        howTo: 'Active hamstring stretch/heel-press in hip flexion + direct palpation of the ischial tuberosity.',
        posText: 'POSITIVE (+) — Reproduces sharp familiar deep sit-bone pain on loaded hip flexion and ischial tuberosity palpation.',
        negText: 'NEGATIVE (−) — Ischial tuberosity and high-flexion hamstring loading are comfortable.',
        pearl: 'Combining bent-knee stretch + direct ischial tuberosity palpation cleanly separates PHT from mid-belly strains and GTPS.'
      },
      {
        id: 'hp_ham_belly',
        kind: 'test',
        category: 'Muscle Belly Test',
        name: 'Resisted Knee Flexion & Mid-Belly Hamstring Palpation / AKE',
        shortName: 'Resisted Knee Flex / Mid-Belly',
        aliases: ['ake', 'active knee extension', 'resisted knee flexion', 'mid belly', 'hamstring strength'],
        howTo: 'Prone resisted knee flexion at 15° and 90° + palpation along the mid-posterior thigh muscle belly.',
        posText: 'POSITIVE (+) — Focal tender defect/soreness in the mid-posterior thigh belly with pain & weakness on resisted knee flexion.',
        negText: 'NEGATIVE (−) — Mid-thigh hamstring belly is non-tender with strong pain-free knee flexion.',
        pearl: 'Measure the distance from the ischial tuberosity to the point of maximal pain — closer to the sit-bone generally means a longer recovery!'
      },
      {
        id: 'hp_slr',
        kind: 'test',
        category: 'Neurodynamic Screen',
        name: 'Straight Leg Raise (SLR) / Slump Test & Neuro Screen',
        shortName: 'SLR / Slump Test',
        aliases: ['slr', 'straight leg raise', 'slump', 'lasegue', 'neuro', 'myotome', 'reflex', 'sciatica'],
        howTo: 'Slump seated flexion -> knee extension -> ankle dorsiflexion (then lift head to check structural differentiation) + supine SLR.',
        posText: 'POSITIVE (+) — Reproduces familiar radiating leg pain that eases immediately when extending the neck (structural differentiation +).',
        negText: 'NEGATIVE (−) — Slump, SLR, myotomes, and dermatomes are completely normal.',
        pearl: 'Always check structural differentiation (releasing neck flexion or ankle DF) — tight hamstrings don’t change when you lift your chin, nerves do!'
      },
      {
        id: 'hp_fulcrum',
        kind: 'test',
        category: 'Bone Stress Red-Flag Screen',
        name: 'Fulcrum Test & Gentle Hop / Percussion Bone-Stress Screen',
        shortName: 'Fulcrum / Bone-Stress Screen',
        aliases: ['fulcrum', 'hop', 'hop test', 'stress fracture', 'percussion', 'patellar pubic'],
        howTo: 'Forearm under mid-thigh with gentle distal femur pressure (Fulcrum) — STOP before hopping if walking/fulcrum already hurts deep in the groin/thigh!',
        posText: 'POSITIVE (+) — Deep aching bone pain in the groin/proximal thigh on Fulcrum / weight-bearing load — RED FLAG for Femoral Neck Stress Fracture!',
        negText: 'NEGATIVE (−) — Pain-free Fulcrum and weight-bearing bone-stress screen.',
        pearl: 'Clinical safety rule: If a runner already limps or has deep night groin pain, do NOT make them hop repeatedly — refer straight for MRI!'
      },
      {
        id: 'hp_groin',
        kind: 'question',
        category: 'Pain Location',
        name: 'Is the pain felt deep in the FRONT groin crease ("C-Sign") rather than outer hip or buttock?',
        shortName: 'Front Groin (C-Sign)',
        aliases: ['groin', 'c-sign', 'c sign', 'front of hip', 'anterior hip'],
        howTo: 'Ask where they point: front groin crease vs. outer trochanter vs. deep sit-bone.',
        posText: 'YES — Deep anterior groin / C-Sign pain (narrows to Hip OA/FAI or Femoral Neck Stress Fracture!).',
        negText: 'NO — Pain is lateral hip, deep buttock, or posterior thigh.',
        pearl: 'True hip joint & femoral neck pathology present in the GROIN — not the outer hip bone!'
      },
      {
        id: 'hp_sidelying',
        kind: 'question',
        category: 'Compression Trigger',
        name: 'Does lying directly on that outer hip in bed or crossing legs sharply flare it?',
        shortName: 'Side-Lying / Leg Crossing',
        aliases: ['side lying', 'lying on side', 'crossing legs', 'outer hip', 'bed'],
        howTo: 'Screen direct trochanteric compression & hip-adduction aggravators.',
        posText: 'YES — Side-lying in bed and crossing legs are classic triggers (hallmark of Gluteal Tendinopathy!).',
        negText: 'NO — Outer-hip compression is not the main aggravator.',
        pearl: 'Even lying on the GOOD side lets the painful top leg fall into adduction — recommend a pillow between the knees!'
      },
      {
        id: 'hp_hardchair',
        kind: 'question',
        category: 'Compression Trigger',
        name: 'Is deep lower-buttock pain classically flared by sitting on hard chairs or long drives?',
        shortName: 'Hard-Chair Sitting Pain',
        aliases: ['sitting', 'hard chair', 'chair', 'driving', 'sit bone'],
        howTo: 'Ask specifically about wooden/firm chairs and car seats.',
        posText: 'YES — Hard chairs and driving directly compress and flare the sore sit-bone (classic PHT!).',
        negText: 'NO — Sitting on hard chairs is not a focal sit-bone trigger.',
        pearl: 'Patients with Proximal Hamstring Tendinopathy often shift onto one buttock cheek during the subjective interview!'
      },
      {
        id: 'hp_sprint',
        kind: 'question',
        category: 'Mechanism',
        name: 'Did a sudden sharp grab occur in the back of the thigh at high sprint speed?',
        shortName: 'Sudden Sprint Grab',
        aliases: ['sprint', 'sudden', 'pop', 'pull', 'acute', 'trauma'],
        howTo: 'Confirm acute high-speed muscle tear mechanism.',
        posText: 'YES — Sudden sharp grab mid-sprint forcing immediate stop (classic Acute Hamstring Strain!).',
        negText: 'NO — Gradual or insidious onset without an acute sprint pull.',
        pearl: 'High-speed sprinting typically injures biceps femoris; slow high-kick/stretching injuries more often involve semimembranosus proximal tendon.'
      },
      {
        id: 'hp_belowknee',
        kind: 'question',
        category: 'Neural Screen',
        name: 'Does sharp electric pain or pins-and-needles shoot BELOW the knee into calf or foot?',
        shortName: 'Electric Pain Below Knee',
        aliases: ['below knee', 'sciatica', 'tingling', 'electric', 'numbness', 'calf'],
        howTo: 'Screen dermatomal leg symptoms and neural descriptors.',
        posText: 'YES — Electric pain/tingling shooting below the knee (classic Lumbar Radiculopathy!).',
        negText: 'NO — Symptoms stay above the knee with no numbness or tingling.',
        pearl: 'Local hip and hamstring injuries rarely produce electric pain or paresthesia past the knee.'
      },
      {
        id: 'hp_night_load',
        kind: 'question',
        category: 'Red-Flag Load Pattern',
        name: 'Is this an endurance runner with a mileage spike whose groin/thigh ache WORSENS the longer they walk and aches at rest/night?',
        shortName: 'Mileage Spike + Rest/Night Bone Ache',
        aliases: ['runner', 'mileage', 'night pain', 'rest pain', 'reds', 'stress', 'progressively worse'],
        howTo: 'Screen bone-stress history: sudden training spike, progressive load worsening (doesn’t warm up), rest/night pain.',
        posText: 'YES — Progressive weight-bearing worsening + rest/night pain after a mileage jump — RED FLAG for Femoral Neck Stress Fracture!',
        negText: 'NO — Does not fit the endurance bone-stress / progressive rest-pain red-flag profile.',
        pearl: 'Always ask endurance athletes with hip/groin pain about recent mileage spikes, nutrition/RED-S, and night rest pain!'
      }
    ],
    cues: [
      { whenAllIn: ['hip_oa', 'femoral_neck_fx'], tip: 'CRITICAL: Both Hip OA and Femoral Neck Stress Fracture cause front groin pain — screen runner mileage spikes, progressive worsening on load/night pain, and Fulcrum vs. passive hip IR!' },
      { whenAllIn: ['gluteal', 'hip_oa'], tip: 'Outer bony hip + side-lying pain (30s SLS) = Gluteal Tendinopathy; Front groin C-Sign + stiff passive Internal Rotation (FADIR) = Hip Joint!' },
      { whenAllIn: ['proximal_hamstring', 'lumbar_disc'], tip: 'Both cause deep buttock pain — check hard-chair sit-bone compression (Puranen-Orava) vs. pain below the knee & Slump test!' }
    ]
  },

  /* -------------------- 5. ELBOW, FOREARM & WRIST -------------------- */
  {
    id: 'elbow',
    label: 'Elbow & Wrist',
    iconKey: 'elbow',
    parSteps: 3,
    differentials: [
      {
        id: 'tennis_elbow',
        timelineId: 'tennis_elbow',
        artKey: 'tennis_elbow',
        name: 'Tennis Elbow (Lateral Epicondylalgia / ECRB)',
        shortName: 'Tennis Elbow',
        tag: 'Lateral Enthesis',
        aliases: ['tennis elbow', 'lateral epicondylalgia', 'lateral epicondylitis', 'ecrb'],
        intake: 'A 45-year-old carpenter presents with 6 weeks of outer elbow/forearm soreness worse pouring kettles and gripping tools.',
        revealSummary: 'Lateral Epicondylalgia (Tennis Elbow): 1-finger tenderness directly on the bony lateral epicondyle, positive Cozen’s & Maudsley’s (resisted middle-finger extension).',
        pearls: [
          'AVOID corticosteroid injections! RCTs show steroid shots give worse 1-year recovery and higher relapse than progressive physio loading.',
          'Always measure Pain-Free Grip Strength (dynamometer) as your #1 objective progress metric.',
          'Screen the neck (C6) and Radial Tunnel (4–6 cm distal) if outer elbow pain feels deep, nocturnal, or fails local loading.'
        ],
        findings: {
          el_cozen: true, el_medial_flex: false, el_supination: false, el_finkelstein: false, el_phalen: false, el_cubital: false,
          el_wrist: false, el_nerve: false, el_outer: true, el_onefinger: true, el_median_digits: false, el_pinky: false
        }
      },
      {
        id: 'golfers_elbow',
        timelineId: 'golfers_elbow',
        artKey: 'golfers_elbow',
        name: 'Golfer’s Elbow (Medial Epicondylalgia)',
        shortName: 'Golfer’s Elbow',
        tag: 'Medial Enthesis',
        aliases: ['golfers elbow', 'golfer elbow', 'medial epicondylalgia', 'medial epicondylitis'],
        intake: 'A 42-year-old climber & gym-goer presents with inner elbow pain aggravated by pull-ups and heavy carrying.',
        revealSummary: 'Medial Epicondylalgia (Golfer’s Elbow): 1-finger tenderness on the bony medial epicondyle, provoked by resisted wrist flexion/pronation, with NO ulnar pinky tingling.',
        pearls: [
          'ALWAYS ask about pinky & ring-finger tingling — ulnar nerve (Cubital Tunnel) irritation commonly coexists with or mimics Golfer’s Elbow!',
          'Train both wrist flexion AND forearm pronation (hammer/dumbbell pronation rotations) progressively.',
          'Switch pull-ups temporarily to neutral-grip or lower-load rows while rebuilding flexor-pronator capacity.'
        ],
        findings: {
          el_cozen: false, el_medial_flex: true, el_supination: false, el_finkelstein: false, el_phalen: false, el_cubital: false,
          el_wrist: false, el_nerve: false, el_outer: false, el_onefinger: true, el_median_digits: false, el_pinky: false
        }
      },
      {
        id: 'radial_tunnel',
        timelineId: 'tennis_elbow',
        artKey: 'radial_tunnel',
        name: 'Radial Tunnel Syndrome (PIN Entrapment)',
        shortName: 'Radial Tunnel Syndrome',
        tag: 'Forearm Nerve',
        aliases: ['radial tunnel', 'radial tunnel syndrome', 'pin', 'posterior interosseous', 'radial nerve'],
        intake: 'A 43-year-old mechanic presents with a stubborn deep outer-forearm ache that hasn’t improved with standard Tennis Elbow exercises.',
        revealSummary: 'Radial Tunnel Syndrome (PIN): deep aching tenderness 4–6 cm DISTAL to the lateral epicondyle over the supinator arch, provoked by resisted forearm supination and aching at night.',
        pearls: [
          'Classic "failed Tennis Elbow" masquerader! Tenderness sits 4–6 cm DISTAL to the bony lateral epicondyle — NOT on the bone itself.',
          'Resisted forearm supination (turning a screwdriver) reproduces deep aching over the radial neck.',
          'Radial nerve sliders + modifying repetitive forceful pronation/supination calm neural mechanosensitivity.'
        ],
        findings: {
          el_cozen: false, el_medial_flex: false, el_supination: true, el_finkelstein: false, el_phalen: false, el_cubital: false,
          el_wrist: false, el_nerve: true, el_outer: true, el_onefinger: false, el_median_digits: false, el_pinky: false
        }
      },
      {
        id: 'de_quervain',
        timelineId: 'de_quervain',
        artKey: 'de_quervain',
        name: 'De Quervain’s Tenosynovitis (Thumb/Wrist)',
        shortName: 'De Quervain’s Wrist',
        tag: 'Radial Wrist Tendon',
        aliases: ['de quervain', 'de quervains', 'quervain', 'radial styloid', 'mommies thumb', 'thumb wrist'],
        intake: 'A 33-year-old new parent presents with sharp thumb-side wrist pain when picking up their baby or lifting mugs.',
        revealSummary: 'De Quervain’s Tenosynovitis: pinpoint radial styloid tenderness (1st dorsal compartment) and sharp reproduction on Finkelstein’s test — without finger numbness.',
        pearls: [
          'Teach the "scoop lift" (palm-up lifting instead of thumb-up L-grip) immediately — huge day-1 pain reliever for new parents!',
          'Rule out 1st CMC (thumb base) OA in patients >50yo (lower at palm base + axial grind) and Intersection Syndrome (4–6 cm up the forearm with creaking).',
          'Start with thumb-spica rest breaks + neutral isometric thumb abduction/extension before ulnar-deviated loading.'
        ],
        findings: {
          el_cozen: false, el_medial_flex: false, el_supination: false, el_finkelstein: true, el_phalen: false, el_cubital: false,
          el_wrist: true, el_nerve: false, el_outer: true, el_onefinger: true, el_median_digits: false, el_pinky: false
        }
      },
      {
        id: 'carpal_tunnel',
        timelineId: 'carpal_tunnel',
        artKey: 'carpal_tunnel',
        name: 'Carpal Tunnel Syndrome (Median Nerve)',
        shortName: 'Carpal Tunnel (Median)',
        tag: 'Wrist Nerve',
        aliases: ['carpal tunnel', 'cts', 'median nerve', 'carpal'],
        intake: 'A 48-year-old typist/hairdresser presents with hand discomfort and disrupted sleep over the past 2 months.',
        revealSummary: 'Carpal Tunnel Syndrome (Median Nerve): nocturnal tingling in thumb, index, middle & radial-half ring finger (sparing pinky), positive "flick sign", and positive Phalen’s / Durkan’s compression.',
        pearls: [
          'The PINKY check: Median nerve NEVER supplies the little finger — if the pinky is numb, look at the ulnar nerve or C8!',
          'Neutral wrist night splinting is Grade A first-line treatment because people curl their wrists in sleep, spiking carpal tunnel pressure.',
          'Always inspect the thenar eminence (thumb muscle pad) for wasting — atrophy or constant numbness warrants surgical/nerve-conduction referral.'
        ],
        findings: {
          el_cozen: false, el_medial_flex: false, el_supination: false, el_finkelstein: false, el_phalen: true, el_cubital: false,
          el_wrist: true, el_nerve: true, el_outer: false, el_onefinger: false, el_median_digits: true, el_pinky: false
        }
      },
      {
        id: 'cubital_tunnel',
        timelineId: 'golfers_elbow',
        artKey: 'cubital_tunnel',
        name: 'Cubital Tunnel Syndrome (Ulnar Nerve)',
        shortName: 'Cubital Tunnel (Ulnar)',
        tag: 'Elbow Nerve',
        aliases: ['cubital tunnel', 'ulnar nerve', 'ulnar', 'funny bone', 'cubital'],
        intake: 'A 39-year-old office worker presents with inner elbow aching and altered hand sensation worse after phone calls or sleeping.',
        revealSummary: 'Cubital Tunnel Syndrome (Ulnar Nerve): tingling into the PINKY and ulnar-half ring finger, aggravated by prolonged elbow bending, positive Elbow Flexion Test & Cubital Tinel’s.',
        pearls: [
          'Keeping the elbow bent >90° stretches and compresses the ulnar nerve behind the medial epicondyle — a rolled towel wrapped loosely around the elbow at night stops flexion while sleeping!',
          'Pinky + ring finger tingling instantly separates Cubital Tunnel from Carpal Tunnel and Golfer’s Elbow.',
          'Screen Froment’s sign (thumb-index pinch weakness) and intrinsic hand wasting for motor nerve compromise.'
        ],
        findings: {
          el_cozen: false, el_medial_flex: false, el_supination: false, el_finkelstein: false, el_phalen: false, el_cubital: true,
          el_wrist: false, el_nerve: true, el_outer: false, el_onefinger: false, el_median_digits: false, el_pinky: true
        }
      }
    ],
    actions: [
      {
        id: 'el_cozen',
        kind: 'test',
        category: 'Lateral Elbow Tests',
        name: 'Cozen’s / Maudsley’s (Resisted Middle Finger) + Epicondyle Palpation',
        shortName: 'Cozen’s / Maudsley’s',
        aliases: ['cozen', 'cozens', 'maudsley', 'mill', 'mills', 'grip', 'wrist extension', 'lateral epicondyle'],
        howTo: 'Resist wrist extension (Cozen’s) and middle-finger extension (Maudsley’s) while palpating directly on the lateral epicondyle.',
        posText: 'POSITIVE (+) — Sharp focal pain directly on the bony lateral epicondyle during resisted wrist/middle-finger extension.',
        negText: 'NEGATIVE (−) — Bony lateral epicondyle is comfortable on palpation and resisted wrist extension.',
        pearl: 'Maudsley’s specifically loads ECRB (which inserts at the 3rd metacarpal base) — great confirmation alongside pain-free grip testing!'
      },
      {
        id: 'el_medial_flex',
        kind: 'test',
        category: 'Medial Elbow Tests',
        name: 'Resisted Wrist Flexion / Pronation + Medial Epicondyle Palpation',
        shortName: 'Resisted Flexion / Pronation',
        aliases: ['wrist flexion', 'pronation', 'golfer', 'medial epicondyle', 'reverse cozen'],
        howTo: 'Palpate just anterior-distal to the medial epicondyle and resist wrist flexion + forearm pronation.',
        posText: 'POSITIVE (+) — Reproduces focal bony medial epicondyle pain on resisted flexion/pronation with normal ulnar sensation.',
        negText: 'NEGATIVE (−) — Medial epicondyle enthesis is non-tender and pain-free on resisted flexion/pronation.',
        pearl: 'Always check ulnar nerve sensation in the 4th/5th fingers alongside medial epicondyle loading!'
      },
      {
        id: 'el_supination',
        kind: 'test',
        category: 'Forearm Nerve Test',
        name: 'Resisted Supination + Distal Radial Tunnel Palpation (4–6 cm)',
        shortName: 'Resisted Supination / PIN',
        aliases: ['supination', 'radial tunnel', 'pin', 'rule of nine', 'supinator'],
        howTo: 'Palpate over the supinator arch 4–6 cm distal to the lateral epicondyle and resist forearm supination with elbow extended.',
        posText: 'POSITIVE (+) — Deep aching reproduced 4–6 cm distal to the lateral epicondyle on palpation and resisted supination.',
        negText: 'NEGATIVE (−) — No deep distal forearm ache over the supinator arch on resisted supination.',
        pearl: 'If a "Tennis Elbow" hurts 5 cm down the forearm and flares with screwdriver twisting, think Radial Tunnel Syndrome!'
      },
      {
        id: 'el_finkelstein',
        kind: 'test',
        category: 'Radial Wrist Test',
        name: 'Finkelstein’s / Eichhoff Test + Radial Styloid Palpation',
        shortName: 'Finkelstein’s Test',
        aliases: ['finkelstein', 'eichhoff', 'radial styloid', 'thumb', 'first dorsal'],
        howTo: 'Palpate the 1st dorsal compartment over the radial styloid and gently ulnar-deviate the wrist with thumb flexed.',
        posText: 'POSITIVE (+) — Sharp localized pain right over the thumb-side wrist bone (radial styloid).',
        negText: 'NEGATIVE (−) — Radial styloid and 1st dorsal compartment are comfortable on Finkelstein’s.',
        pearl: 'Perform gently! Classic Eichhoff (tucking thumb hard in fist) can feel uncomfortable even in normal wrists — compare side-to-side!'
      },
      {
        id: 'el_phalen',
        kind: 'test',
        category: 'Median Nerve Tests',
        name: 'Phalen’s Test, Carpal Compression (Durkan’s) & Wrist Tinel’s',
        shortName: 'Phalen’s / Durkan’s',
        aliases: ['phalen', 'phalens', 'durkan', 'tinel', 'carpal compression', 'median'],
        howTo: 'Hold wrists in gentle full flexion (Phalen’s 60s) or apply steady thumb pressure over the carpal tunnel (Durkan’s 30s).',
        posText: 'POSITIVE (+) — Reproduces tingling/numbness in thumb, index, and middle fingers within 30–60 seconds.',
        negText: 'NEGATIVE (−) — No radial-3.5-digit paresthesia reproduced with wrist flexion or carpal compression.',
        pearl: 'Durkan’s carpal compression test is actually more sensitive and specific than Tinel’s tapping!'
      },
      {
        id: 'el_cubital',
        kind: 'test',
        category: 'Ulnar Nerve Tests',
        name: 'Elbow Flexion Test + Cubital Tunnel Tinel’s (Behind Medial Bump)',
        shortName: 'Elbow Flexion / Cubital Tinel',
        aliases: ['elbow flexion', 'cubital', 'ulnar', 'froment', 'tinel elbow', 'pinky'],
        howTo: 'Hold full elbow flexion + wrist extension for 60s and gently tap behind the medial epicondyle.',
        posText: 'POSITIVE (+) — Reproduces tingling down the inner forearm into the pinky and half of the ring finger.',
        negText: 'NEGATIVE (−) — No ulnar-distribution tingling on sustained elbow flexion or cubital tunnel tapping.',
        pearl: 'Combining full elbow flexion + shoulder depression increases ulnar nerve tension — compare both arms!'
      },
      {
        id: 'el_wrist',
        kind: 'question',
        category: 'Region Split',
        name: 'Are the primary symptoms at the WRIST or HAND (rather than elbow/proximal forearm)?',
        shortName: 'Wrist/Hand Location',
        aliases: ['wrist', 'hand', 'fingers', 'thumb', 'location'],
        howTo: 'Split elbow/proximal forearm differentials from wrist/hand differentials.',
        posText: 'YES — Primary symptoms are at the wrist/hand (narrows to De Quervain’s or Carpal Tunnel!).',
        negText: 'NO — Primary symptoms are around the elbow or upper forearm.',
        pearl: 'Quick anatomical zoning splits your 6 upper-limb differentials cleanly before running special tests.'
      },
      {
        id: 'el_nerve',
        kind: 'question',
        category: 'Symptom Quality',
        name: 'Are there neural symptoms — tingling, numbness, night-time waking, or deep nerve-like aching?',
        shortName: 'Neural / Tingling Quality',
        aliases: ['tingling', 'numbness', 'pins', 'nerve', 'night', 'burning'],
        howTo: 'Separate tendon enthesopathy from nerve tunnel entrapment.',
        posText: 'YES — Neural/entrapment symptom quality (keeps Radial Tunnel, Carpal Tunnel, and Cubital Tunnel Ruled In).',
        negText: 'NO — Crisp mechanical load-related tendon pain with zero numbness or tingling.',
        pearl: 'Tendon vs. Nerve Tunnel is the #1 fork in the road for elbow & wrist pain!'
      },
      {
        id: 'el_outer',
        kind: 'question',
        category: 'Medial vs Lateral',
        name: 'Are symptoms centered on the OUTER (lateral / thumb) side rather than inner (medial / pinky) side?',
        shortName: 'Outer / Thumb Side',
        aliases: ['outer', 'lateral', 'thumb side', 'radial'],
        howTo: 'Check radial/lateral aspect vs. ulnar/medial aspect.',
        posText: 'YES — Outer / lateral / thumb side (keeps Tennis Elbow, Radial Tunnel, and De Quervain’s Ruled In).',
        negText: 'NO — Inner (medial) elbow, volar palm, or pinky side.',
        pearl: 'Lateral vs. medial immediately cuts your upper-limb differential board in half!'
      },
      {
        id: 'el_onefinger',
        kind: 'question',
        category: '1-Finger Sign',
        name: 'Can they pinpoint pain with ONE finger directly onto a bony epicondyle or radial styloid?',
        shortName: 'Bony Enthesis 1-Finger Sign',
        aliases: ['one finger', '1 finger', 'bony', 'enthesis', 'pinpoint'],
        howTo: 'Ask for 1-finger localization on bone vs. deeper/diffuse muscle or hand symptoms.',
        posText: 'YES — Crisp 1-finger bony enthesis spot (keeps Tennis Elbow, Golfer’s Elbow, or De Quervain’s Ruled In).',
        negText: 'NO — Deeper forearm ache or broad hand/finger paresthesia.',
        pearl: '1-finger bony tenderness rules in tendon enthesopathy and rules out deep nerve tunnels!'
      },
      {
        id: 'el_median_digits',
        kind: 'question',
        category: 'Digit Map',
        name: 'Does night tingling affect thumb, index & middle fingers (sparing pinky) and ease by shaking the hand ("flick sign")?',
        shortName: 'Flick Sign (Thumb–Middle)',
        aliases: ['flick', 'thumb index middle', 'sparing pinky', 'median'],
        howTo: 'Map exact fingers involved and ask what they do when woken at night.',
        posText: 'YES — Radial 3.5 digits + positive Flick Sign (classic Carpal Tunnel Syndrome!).',
        negText: 'NO — Does not match the median-nerve 3.5 digit / flick-sign map.',
        pearl: 'The "Flick Sign" (waking up shaking the hand like a thermometer) has remarkably high diagnostic accuracy for CTS!'
      },
      {
        id: 'el_pinky',
        kind: 'question',
        category: 'Digit Map',
        name: 'Does tingling hit the PINKY and ring finger, especially when keeping the elbow bent (phone / sleep)?',
        shortName: 'Pinky Tingling / Bent Elbow',
        aliases: ['pinky', 'little finger', 'ring finger', 'phone', 'bent elbow'],
        howTo: 'Map 4th/5th digits and screen sustained elbow flexion postures.',
        posText: 'YES — Ulnar digit tingling aggravated by prolonged elbow flexion (classic Cubital Tunnel!).',
        negText: 'NO — Pinky/ring finger tingling is absent.',
        pearl: 'Always check whether tingling occurs ONLY in the hand (Guyon’s canal) or also includes the dorsal ulnar hand (Cubital Tunnel at the elbow!).'
      }
    ],
    cues: [
      { whenAllIn: ['tennis_elbow', 'radial_tunnel'], tip: 'Both affect the outer elbow/forearm — check 1-finger bony epicondyle tenderness (Cozen’s) vs. deep ache 4–6 cm distal on Resisted Supination!' },
      { whenAllIn: ['carpal_tunnel', 'cubital_tunnel'], tip: 'Which fingers tingle? Thumb–middle sparing pinky (+ Flick Sign) = Carpal Tunnel; Pinky + ring finger (+ bent elbow) = Cubital Tunnel!' },
      { whenAllIn: ['de_quervain', 'carpal_tunnel'], tip: 'Both affect the wrist — De Quervain’s is sharp mechanical thumb-side tendon pain (Finkelstein’s); Carpal Tunnel causes night finger tingling (Phalen’s)!' }
    ]
  },

  /* -------------------- 6. SPINE & BACK PAIN -------------------- */
  {
    id: 'spine',
    label: 'Spine & Back',
    iconKey: 'spine',
    parSteps: 2,
    differentials: [
      {
        id: 'lumbar_disc',
        timelineId: 'lumbar_disc',
        artKey: 'lumbar_disc',
        name: 'Lumbar Disc Herniation / Radiculopathy',
        shortName: 'Lumbar Disc / Sciatica',
        tag: 'Nerve Root',
        aliases: ['lumbar disc', 'sciatica', 'radiculopathy', 'herniated disc', 'slipped disc', 'disc'],
        intake: 'A 36-year-old presents with sharp back and leg symptoms that began after lifting a heavy box 10 days ago.',
        revealSummary: 'Lumbar Disc Herniation / Radiculopathy: dermatomal electric leg pain below the knee, positive Straight Leg Raise / Slump test, and watch for directional preference / centralization.',
        pearls: [
          'Centralization (leg pain retreating up toward the back during repeated movements) is your #1 positive prognostic indicator!',
          'ALWAYS screen Cauda Equina red flags (saddle numbness, bladder/bowel changes, bilateral leg weakness) on every radiculopathy consult.',
          'Reassure patients: ~70–85% of lumbar disc herniations improve substantially without surgery, and larger extrusions often resorb spontaneously!'
        ],
        findings: {
          sp_slr: true, sp_spurling: false, sp_ext_walk: false, sp_sij_schober: false, sp_nociplastic: false,
          sp_neck: false, sp_leg_radic: true, sp_shopping_cart: false, sp_morning_45: false, sp_fluctuating: false
        }
      },
      {
        id: 'chronic_lbp',
        timelineId: 'chronic_lbp',
        artKey: 'chronic_lbp',
        name: 'Persistent / Chronic Low Back Pain (Nociplastic)',
        shortName: 'Chronic Low Back Pain',
        tag: 'Persistent / Sensitized',
        aliases: ['chronic lbp', 'chronic low back pain', 'persistent back pain', 'nociplastic', 'non specific lbp', 'lbp'],
        intake: 'A 44-year-old presents with 14 months of fluctuating belt-line back pain that flares during stressful weeks and heavy weekends.',
        revealSummary: 'Persistent / Nociplastic Low Back Pain: fluctuating diffuse belt-line back ache (>3 mos) tied to sleep, stress, and boom-bust cycles, with protective movement guarding and a normal neurological exam.',
        pearls: [
          'Stop chasing 1 "out-of-place" structure — explain pain as a sensitive alarm system and rebuild confidence through graded movement exposure!',
          'Identify boom-bust activity spikes, sleep deficits, and fear-avoidance (e.g., bracing rigidly before picking up a pen).',
          'Encourage relaxed breathing and fluid spinal movement rather than rigid core-bracing for everyday tasks.'
        ],
        findings: {
          sp_slr: false, sp_spurling: false, sp_ext_walk: false, sp_sij_schober: false, sp_nociplastic: true,
          sp_neck: false, sp_leg_radic: false, sp_shopping_cart: false, sp_morning_45: false, sp_fluctuating: true
        }
      },
      {
        id: 'lumbar_stenosis',
        timelineId: 'lumbar_disc',
        artKey: 'lumbar_stenosis',
        name: 'Lumbar Spinal Stenosis (Neurogenic Claudication)',
        shortName: 'Lumbar Spinal Stenosis',
        tag: 'Extension-Intolerant',
        aliases: ['stenosis', 'spinal stenosis', 'lumbar stenosis', 'neurogenic claudication'],
        intake: 'A 69-year-old presents with progressive bilateral leg heaviness and back ache that limits how far they can walk around the shops.',
        revealSummary: 'Lumbar Spinal Stenosis (Neurogenic Claudication): standing/walking extension narrows the central canal; leaning forward over a shopping cart or SITTING down relieves bilateral leg heaviness.',
        pearls: [
          'Classic "Shopping Cart Sign": leaning forward flexes the lumbar spine, opening canal space and dramatically extending walking tolerance!',
          'Cycling (flexed spine) is typically pain-free — a huge distinction from Vascular PAD where cycling STILL causes calf cramp!',
          'Flexion-biased mobility, stationary cycling, and hip/leg strength build meaningful daily walking independence.'
        ],
        findings: {
          sp_slr: false, sp_spurling: false, sp_ext_walk: true, sp_sij_schober: false, sp_nociplastic: false,
          sp_neck: false, sp_leg_radic: false, sp_shopping_cart: true, sp_morning_45: false, sp_fluctuating: false
        }
      },
      {
        id: 'axial_spa',
        timelineId: 'chronic_lbp',
        artKey: 'axial_spa',
        name: 'Axial Spondyloarthritis (Inflammatory — ZEBRA!)',
        shortName: 'Axial SpA (Inflammatory)',
        tag: 'Inflammatory Zebra',
        aliases: ['axial spa', 'ankylosing spondylitis', 'spondyloarthritis', 'inflammatory back pain', 'as', 'spa'],
        intake: 'A 29-year-old presents with 6 months of gradual lower back and alternating buttock stiffness that hasn’t settled with rest.',
        revealSummary: 'ZEBRA CATCH — Axial Spondyloarthritis! Age <40, insidious >3 months, >45–60 min morning stiffness that IMPROVES with exercise and WORSENS with rest, second-half-of-night waking.',
        pearls: [
          'Average diagnostic delay for Axial SpA is 5–8 YEARS — physios who recognize inflammatory back pain change patients’ lives!',
          'Key Calin/ASAS inflammatory features: onset <40yo, >45 min morning stiffness, improves with exercise, NO improvement with rest, waking second half of night, dramatic NSAID relief.',
          'Refer to GP/Rheumatologist for inflammatory markers (CRP/ESR/HLA-B27) and SIJ MRI while maintaining daily spinal mobility.'
        ],
        findings: {
          sp_slr: false, sp_spurling: false, sp_ext_walk: false, sp_sij_schober: true, sp_nociplastic: false,
          sp_neck: false, sp_leg_radic: false, sp_shopping_cart: false, sp_morning_45: true, sp_fluctuating: false
        }
      },
      {
        id: 'cervical_radic',
        timelineId: 'cervical_radic',
        artKey: 'cervical_radic',
        name: 'Cervical Radiculopathy (Neck & Arm Nerve)',
        shortName: 'Cervical Radiculopathy',
        tag: 'Cervical Nerve Root',
        aliases: ['cervical', 'cervical radiculopathy', 'neck', 'pinched nerve', 'neck pain'],
        intake: 'A 46-year-old wakes with severe inner shoulder-blade and neck pain that has begun spreading into the arm.',
        revealSummary: 'Cervical Radiculopathy: lower cervical nerve-root irritation referring to the medial scapula and arm/hand; positive Spurling’s, Cervical Distraction relief, and positive ULNT.',
        pearls: [
          'Cervical radiculopathy frequently begins at the MEDIAL SCAPULA before arm tingling ever appears!',
          'Screen Cervical Myelopathy red flags: clumsy hands (dropping mugs/buttons), unsteady gait, or bilateral tingling = urgent referral.',
          'Gentle cervical traction/unloading, thoracic mobility, and nerve glides help calm irritability early.'
        ],
        findings: {
          sp_slr: false, sp_spurling: true, sp_ext_walk: false, sp_sij_schober: false, sp_nociplastic: false,
          sp_neck: true, sp_leg_radic: false, sp_shopping_cart: false, sp_morning_45: false, sp_fluctuating: false
        }
      }
    ],
    actions: [
      {
        id: 'sp_slr',
        kind: 'test',
        category: 'Lumbar Neural Test',
        name: 'Straight Leg Raise (SLR) / Slump Test & Neuro Screen',
        shortName: 'SLR / Slump Test',
        aliases: ['slr', 'straight leg raise', 'slump', 'mckenzie', 'centralization', 'sciatica', 'myotome', 'reflex'],
        howTo: 'Perform Slump / supine SLR with structural differentiation plus L4–S1 dermatomes, myotomes, and ankle/knee reflexes.',
        posText: 'POSITIVE (+) — Reproduces familiar sharp dermatomal leg pain below the knee (eases on releasing neural tension).',
        negText: 'NEGATIVE (−) — Slump, SLR, and lower-limb neurological exam are clear.',
        pearl: 'A crossed SLR (lifting the UNINJURED leg triggers pain in the affected leg) is highly specific for a large disc herniation!'
      },
      {
        id: 'sp_spurling',
        kind: 'test',
        category: 'Cervical Neural Test',
        name: 'Spurling’s Test, Cervical Distraction & ULNT',
        shortName: 'Spurling’s / Distraction',
        aliases: ['spurling', 'spurlings', 'distraction', 'ulnt', 'cervical', 'neck'],
        howTo: 'Spurling’s compression reproduces arm symptoms; gentle manual cervical distraction relieves them.',
        posText: 'POSITIVE (+) — Spurling’s reproduces familiar medial-scapular/arm pain, and manual cervical distraction relieves it.',
        negText: 'NEGATIVE (−) — Cervical spine screening and ULNT do not reproduce symptoms.',
        pearl: 'Always check grip clumsiness and gait balance to rule out Cervical Myelopathy (cord compression)!'
      },
      {
        id: 'sp_ext_walk',
        kind: 'test',
        category: 'Canal Provocation',
        name: 'Sustained Lumbar Extension / Walk-vs-Sit Flexion Relief Test',
        shortName: 'Extension / Flexion-Relief',
        aliases: ['extension', 'shopping cart', 'walking', 'flexion relief', 'bicycle', 'stenosis'],
        howTo: 'Assess symptom provocation with sustained standing extension / walking vs. rapid relief upon sitting/leaning forward.',
        posText: 'POSITIVE (+) — Sustained extension/walking provokes bilateral leg heaviness that eases rapidly on sitting or flexing forward.',
        negText: 'NEGATIVE (−) — No extension-induced neurogenic claudication or flexion-only relief pattern.',
        pearl: 'The Bicycle Test separates Stenosis (pain-free cycling in flexed posture) from Vascular PAD (calf still cramps on the bike!).'
      },
      {
        id: 'sp_sij_schober',
        kind: 'test',
        category: 'Inflammatory / SIJ Screen',
        name: 'Modified Schober’s Lumbar Mobility + SIJ Cluster & ASAS Screen',
        shortName: 'Schober’s / Inflammatory Screen',
        aliases: ['schober', 'sij', 'laslett', 'inflammatory', 'asas', 'crp', 'hla', 'ankylosing'],
        howTo: 'Measure lumbar flexion excursion (Modified Schober’s <5 cm), SIJ provocation, and screen ASAS inflammatory criteria + uveitis/psoriasis/IBD history.',
        posText: 'POSITIVE (+) — Reduced spinal flexion excursion, bilateral/alternating SIJ tenderness, and meets ASAS inflammatory back pain criteria!',
        negText: 'NEGATIVE (−) — No inflammatory back pain cluster or sustained spinal mobility restriction.',
        pearl: 'Ask about extra-articular clues: past eye redness/pain (uveitis), psoriasis, inflammatory bowel disease, or heel enthesitis!'
      },
      {
        id: 'sp_nociplastic',
        kind: 'test',
        category: 'Movement & Psychosocial Screen',
        name: 'Active Movement Observation (Guarding) + Clear Neuro / STarT Back',
        shortName: 'Movement Guarding + Clear Neuro',
        aliases: ['neuro screen', 'guarding', 'movement', 'start back', 'nociplastic', 'fear avoidance', 'palpation'],
        howTo: 'Observe protective bracing/breath-holding on forward bend while confirming normal strength, sensation, reflexes, and no inflammatory/stenotic flags.',
        posText: 'POSITIVE (+) — Protective guarding & widespread belt-line tenderness with completely NORMAL neuro screen and no inflammatory/stenosis pattern.',
        negText: 'NEGATIVE (−) — Presentation is driven by a specific radicular, stenotic, or inflammatory mechanism.',
        pearl: 'Watch how a patient moves BEFORE coaching — then cue relaxed breathing on a repeat bend; immediate ease builds instant trust!'
      },
      {
        id: 'sp_neck',
        kind: 'question',
        category: 'Region Split',
        name: 'Are symptoms coming from the NECK with inner shoulder-blade or arm radiation?',
        shortName: 'Neck / Arm Origin',
        aliases: ['neck', 'arm', 'shoulder blade', 'cervical', 'upper limb'],
        howTo: 'Separate cervical spine from lumbar spine presentations.',
        posText: 'YES — Cervical/scapular/arm distribution (rules IN Cervical Radiculopathy!).',
        negText: 'NO — Symptoms are in the lower back, buttocks, or legs.',
        pearl: 'Medial scapular pain is one of the earliest referred zones for lower cervical (C5–C7) nerve irritation.'
      },
      {
        id: 'sp_leg_radic',
        kind: 'question',
        category: 'Neural Screen',
        name: 'Does sharp electric pain or numbness shoot BELOW the knee in one leg?',
        shortName: 'Unilateral Sciatica (<Knee)',
        aliases: ['below knee', 'electric', 'shooting', 'sciatica', 'dermatome', 'leg pain'],
        howTo: 'Check unilateral radicular leg dominance below the knee.',
        posText: 'YES — Unilateral sharp electric leg pain past the knee (classic Lumbar Disc Radiculopathy!).',
        negText: 'NO — No unilateral dermatomal leg pain below the knee.',
        pearl: 'When leg pain is worse than back pain and follows a crisp band below the knee, nerve-root irritation is highly likely.'
      },
      {
        id: 'sp_shopping_cart',
        kind: 'question',
        category: 'Posture Pattern',
        name: 'Does bilateral leg heaviness worsen standing/walking and ONLY ease when sitting or leaning on a shopping cart?',
        shortName: 'Shopping-Cart Sign',
        aliases: ['shopping cart', 'leaning forward', 'sitting', 'standing', 'older', 'claudication'],
        howTo: 'Ask specifically about walking tolerance, shopping carts, and standing vs. sitting relief.',
        posText: 'YES — Classic Shopping-Cart Sign (strongly rules IN Lumbar Spinal Stenosis!).',
        negText: 'NO — Standing/walking leg heaviness relieved only by flexion is absent.',
        pearl: 'Remember: leaning forward opens the spinal canal by ~15–20% — instant clue for Lumbar Stenosis!'
      },
      {
        id: 'sp_morning_45',
        kind: 'question',
        category: 'Inflammatory Zebra Screen',
        name: 'Is the patient <40yo with >45–60 mins of morning stiffness that IMPROVES with exercise & wakes them late at night?',
        shortName: '<40yo + >45m AM Stiffness',
        aliases: ['45 min', 'morning stiffness', 'improves with exercise', 'under 40', 'second half of night', 'nsaid', 'inflammatory'],
        howTo: 'Screen classic inflammatory back pain criteria.',
        posText: 'YES — Textbook inflammatory back pain (<40yo, >45 min morning stiffness, improves with movement, worsens with rest) — Axial SpA!',
        negText: 'NO — Does not meet inflammatory back pain criteria.',
        pearl: 'Mechanical back pain generally improves with rest; INFLAMMATORY back pain feels WORSE with rest and BETTER with exercise!'
      },
      {
        id: 'sp_fluctuating',
        kind: 'question',
        category: 'Biopsychosocial Pattern',
        name: 'Has belt-line low back ache lasted >3 months, fluctuating closely with stress, poor sleep & boom-bust pacing?',
        shortName: 'Chronic Stress/Sleep/Pacing',
        aliases: ['chronic', 'stress', 'sleep', 'boom bust', 'belt line', 'diffuse', '3 months'],
        howTo: 'Explore psychosocial amplifiers, sleep quality, and activity-pacing cycles.',
        posText: 'YES — Classic persistent/nociplastic pattern driven by load pacing, stress, and sleep — without true nerve compromise.',
        negText: 'NO — Symptoms follow a specific radicular, stenotic, or inflammatory pattern.',
        pearl: 'Asking "How are you sleeping and what stresses have been on your plate?" often unlocks more progress than any manual technique!'
      }
    ],
    cues: [
      { whenAllIn: ['lumbar_disc', 'lumbar_stenosis'], tip: 'Unilateral sharp electric leg pain (SLR +) = Lumbar Disc; Older bilateral leg heaviness eased by leaning on a shopping cart = Spinal Stenosis!' },
      { whenAllIn: ['chronic_lbp', 'axial_spa'], tip: 'ALWAYS screen young (<40yo) chronic back pain for Axial SpA: >45 min morning stiffness that IMPROVES with exercise & worsens with rest!' }
    ]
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
      { id: 'primary', x: 248, y: 168, r: 15, type: 'primary', label: 'Calcaneal Enthesis', desc: 'Primary site: compression-sensitive attachment. Keep heel raises on FLAT ground!' },
      { id: 'mid', x: 242, y: 122, r: 14, type: 'diff', label: 'Mid-Portion (2–6 cm up)', desc: 'Rule-out: Mid-Portion Achilles (different rehab — tolerates step drops).' },
      { id: 'plantar', x: 222, y: 196, r: 12, type: 'diff', label: 'Inferior Heel', desc: 'Rule-out: Plantar Fasciopathy.' }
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
    diagramType: 'elbow_medial',
    hotspots: [
      { id: 'primary', x: 108, y: 118, r: 14, type: 'primary', label: 'Medial Epicondyle', desc: 'Primary site: flexor-pronator origin. Provoked by heavy pulling & golf swings.' },
      { id: 'forearm', x: 176, y: 148, r: 14, type: 'referral', label: 'Inner Forearm Flexors', desc: 'Common referral zone down the flexor wad.' },
      { id: 'ulnar', x: 96, y: 140, r: 12, type: 'diff', label: 'Cubital Tunnel (Ulnar Nerve)', desc: 'Rule-out: Ulnar nerve irritation if 4th/5th fingers tingle!' }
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
      { id: 'primary', x: 142, y: 82, r: 15, type: 'primary', label: 'Sit-Bone (Ischial Tuberosity)', desc: 'Primary site: compression-sensitive! Stop toe-touch stretches & pad hard chairs.' },
      { id: 'upper', x: 154, y: 116, r: 15, type: 'referral', label: 'Upper Posterior Thigh', desc: 'Common dull ache referral zone.' },
      { id: 'sciatic', x: 156, y: 194, r: 13, type: 'diff', label: 'Below Knee / Sciatic', desc: 'Rule-out: Sciatic nerve / lumbar referral.' }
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
    diagramType: 'wrist',
    hotspots: [
      { id: 'primary', x: 132, y: 184, r: 14, type: 'primary', label: 'Radial Styloid (1st Dorsal)', desc: 'Primary site: 1st dorsal compartment. Scoop palm-up instead of thumb-up!' },
      { id: 'forearm', x: 126, y: 214, r: 13, type: 'diff', label: 'Distal Forearm (Intersection)', desc: 'Rule-out: Intersection Syndrome (4–6 cm proximal to wrist).' }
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
      { id: 'primary', x: 158, y: 92, r: 18, type: 'primary', label: 'Peripatellar (Whole Palm)', desc: 'Primary zone: diffuse front-knee ache. Responds to hip + quad strengthening.' },
      { id: 'tendon', x: 158, y: 118, r: 11, type: 'diff', label: 'Inferior Pole (1-Finger)', desc: 'Rule-out: Patellar Tendinopathy (crisp pinpoint spot).' },
      { id: 'meniscus', x: 184, y: 130, r: 11, type: 'diff', label: 'Medial Joint Line', desc: 'Rule-out: Meniscal / OA joint-line pain.' }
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
      { id: 'primary', x: 204, y: 122, r: 18, type: 'primary', label: 'Deep Joint Capsule', desc: 'Primary site: global capsular tightness blocking passive external rotation.' },
      { id: 'referral', x: 236, y: 164, r: 14, type: 'referral', label: 'Outer Arm Referral', desc: 'Common deep aching referral down the upper arm.' },
      { id: 'ac', x: 198, y: 74, r: 11, type: 'diff', label: 'AC Joint (Top)', desc: 'Rule-out: AC joint sprain/OA.' }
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
      { id: 'primary', x: 184, y: 130, r: 15, type: 'primary', label: 'Medial Joint Line', desc: 'Primary OA zone: thrives on progressive quad/hip strengthening.' },
      { id: 'deep', x: 158, y: 118, r: 15, type: 'referral', label: 'Deep Joint Ache', desc: 'Diffuse joint stiffness that eases with gentle cycling/walking.' },
      { id: 'pes', x: 182, y: 168, r: 12, type: 'diff', label: 'Pes Anserinus (Below Joint)', desc: 'Rule-out: Pes anserinus tenderness below the joint line.' }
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
    diagramType: 'calf',
    hotspots: [
      { id: 'primary', x: 144, y: 88, r: 16, type: 'primary', label: 'Medial Gastroc Belly', desc: 'Classic "tennis leg" sudden sharp pull site.' },
      { id: 'soleus', x: 156, y: 134, r: 15, type: 'referral', label: 'Deep Lower Soleus', desc: 'Common runner’s soleus strain site — train bent-knee!' },
      { id: 'achilles', x: 156, y: 178, r: 12, type: 'diff', label: 'Achilles Tendon', desc: 'Rule-out: Achilles tendinopathy or rupture.' }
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
    diagramType: 'shin',
    hotspots: [
      { id: 'primary', x: 166, y: 134, r: 18, type: 'primary', label: 'Diffuse Inner Shin (>5 cm)', desc: 'Classic MTSS zone: deload impact & build soleus strength.' },
      { id: 'stress', x: 162, y: 102, r: 11, type: 'diff', label: 'Pinpoint Bony Spot (<2 cm)', desc: 'Rule-out: Tibial Stress Fracture (especially if hop/night pain!).' }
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
    diagramType: 'cervical',
    hotspots: [
      { id: 'primary', x: 126, y: 92, r: 15, type: 'primary', label: 'Lower Cervical (C5–C7)', desc: 'Primary source level — watch for arm pain centralizing back up here!' },
      { id: 'scapula', x: 184, y: 140, r: 15, type: 'referral', label: 'Medial Scapula & Arm', desc: 'Classic cervical nerve referral into shoulder blade and arm.' },
      { id: 'myelo', x: 122, y: 62, r: 12, type: 'diff', label: 'Cord Screen (Myelopathy)', desc: 'Red Flag screen: clumsy hands or balance changes = urgent referral.' }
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
    diagramType: 'wrist',
    hotspots: [
      { id: 'primary', x: 154, y: 162, r: 15, type: 'primary', label: 'Carpal Tunnel (Volar Wrist)', desc: 'Primary compression site: neutral night splint relieves nocturnal edema.' },
      { id: 'digits', x: 152, y: 102, r: 14, type: 'referral', label: 'Median 3.5 Digits (Spares Pinky)', desc: 'Classic tingling map: thumb, index, middle & radial half of ring finger.' },
      { id: 'forearm', x: 152, y: 204, r: 12, type: 'diff', label: 'Anterior Forearm Ache', desc: 'Occasional proximal aching referral.' }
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
    diagramType: 'lumbar',
    hotspots: [
      { id: 'primary', x: 156, y: 58, r: 18, type: 'primary', label: 'Diffuse Lower Back', desc: 'Protected & sensitized zone: graded exposure + relaxed movement retrains the alarm.' },
      { id: 'buttock', x: 176, y: 92, r: 14, type: 'referral', label: 'Upper Buttock / SIJ Ache', desc: 'Common non-radicular somatic referral.' }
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
    diagramType: 'calf',
    hotspots: [
      { id: 'primary', x: 156, y: 102, r: 18, type: 'primary', label: 'Posterior Calf (Claudication)', desc: 'Primary ischemic cramp site: supervised walk-rest intervals grow collateral vessels!' },
      { id: 'foot', x: 156, y: 212, r: 13, type: 'diff', label: 'Foot / Toes (Red Flag Check)', desc: 'Always check for cold/pale skin, pulses, or non-healing ulcers!' }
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
    diagramType: 'shin',
    hotspots: [
      { id: 'primary', x: 162, y: 172, r: 16, type: 'primary', label: 'Medial Gaiter & Ankle', desc: 'Primary venous stasis zone: calf-pump strength + ankle mobility improve return.' },
      { id: 'calf', x: 186, y: 92, r: 16, type: 'referral', label: 'Calf Muscle Pump', desc: 'Your "second heart" — heel raises & walking squeeze fluid back up!' }
    ]
  }
});

/* ==========================================================================
   Plain-English Patient View Copy (Zero Medical Jargon)
   Common everyday names, simple body-part groups, plain sore-spot notes &
   easy-to-follow "Good To Do" / "Hold Off On" stage tips for all 24 conditions
   ========================================================================== */
window.PhysioApp.PATIENT_BODY_GROUPS = [
  { id: 'all', label: 'All' },
  { id: 'foot_leg', label: 'Foot & Leg' },
  { id: 'knee_hip', label: 'Knee & Hip' },
  { id: 'arm_shoulder', label: 'Arm & Shoulder' },
  { id: 'back_neck', label: 'Back & Neck' }
];

window.PhysioApp.PATIENT_FRIENDLY = {
  achilles: {
    title: 'Achilles Tendon Pain',
    shortName: 'Achilles Tendon Pain',
    bodyGroup: 'foot_leg',
    bodyLabel: 'Back of Ankle',
    tagline: 'Morning stiffness eases first — getting your tendon strong enough for running and jumping takes a few extra months.',
    spotLabel: 'Back of Ankle Tendon',
    spotDetail: 'Usually feels tender or slightly thickened along the cord at the back of your ankle, a little above your heel bone.',
    stages: [
      { do: 'Comfortable daily walking, slow calf raises (seated or standing), cycling, or swimming.', avoid: 'Hill sprints, jumping, hanging deep calf stretches off a step, or complete bed rest.' },
      { do: 'Slow weighted single-leg calf raises, brisk walks, and gentle walk-jog intervals later on.', avoid: 'Running two days in a row, sudden big jumps in distance, or stopping exercises because pain faded.' },
      { do: 'Gradually building running, skipping, and full sport while keeping 2 weekly strength sessions.', avoid: 'Stacking hard speed running and heavy calf workouts on the exact same day.' }
    ]
  },
  insertional_achilles: {
    title: 'Back-of-Heel Tendon Pain',
    shortName: 'Back-of-Heel Pain',
    bodyGroup: 'foot_leg',
    bodyLabel: 'Back of Heel',
    tagline: 'Sore right on the bony back of your heel — heals much better when you avoid hanging your heel off a step.',
    spotLabel: 'Back of Heel Bone',
    spotDetail: 'Felt right where the Achilles attaches to the back of your heel bone — often rubbed by stiff shoe backs.',
    stages: [
      { do: 'Flat-floor calf raises (never dropping your heel below the floor), cycling, small heel lifts in shoes, and soft-backed shoes.', avoid: 'Calf stretching, dropping your heels off a step, hard shoe backs, and uphill running.' },
      { do: 'Weighted single-leg calf raises on flat ground, brisk flat walks, and easy flat walk-jogging later on.', avoid: 'Steep hills, completely flat unsupportive sandals, and deep ankle stretches.' },
      { do: 'Full running, court or field sports, and gradually adding hills back in.', avoid: 'Hard hill sprints on back-to-back days.' }
    ]
  },
  patellar: {
    title: 'Jumper’s Knee',
    shortName: 'Jumper’s Knee',
    bodyGroup: 'knee_hip',
    bodyLabel: 'Front of Knee',
    tagline: 'Often feels stiff at first, warms up while moving, and then aches more the next morning.',
    spotLabel: 'Just Below Kneecap',
    spotDetail: 'A small pinpoint sore spot right at the bottom tip of your kneecap — sharpest when jumping, landing, or taking stairs.',
    stages: [
      { do: 'Gentle wall-sits or held squats, cycling with a higher seat, and strengthening your hips and calves.', avoid: 'Repeated jumping and landing, deep lunges, or sitting with bent knees for hours without moving.' },
      { do: 'Slow, steady leg presses and squats, straight-line jogging later on, and hip/calf strengthening.', avoid: 'Weekend tournaments, jumping on back-to-back days, or testing your max jump height.' },
      { do: 'Gradually returning to basketball, volleyball, or running with rest days between hard jumping days.', avoid: 'Heavy jumping sessions two days in a row — your tendon needs 2–3 days to rebuild after big impact.' }
    ]
  },
  pfp: {
    title: 'Runner’s Knee',
    shortName: 'Runner’s Knee',
    bodyGroup: 'knee_hip',
    bodyLabel: 'Around Kneecap',
    tagline: 'A broad ache around or behind the kneecap on stairs, squats, or after sitting — hip and thigh strength fixes it.',
    spotLabel: 'Around the Kneecap',
    spotDetail: 'A spread-out ache around or behind the front of your kneecap rather than one tiny pinpoint spot.',
    stages: [
      { do: 'Flat walking, cycling with a higher seat, glute bridges, side-lying leg lifts, and shallow mini-squats.', avoid: 'Steep downhill running, deep painful lunges, or sitting cramped in one spot for hours.' },
      { do: 'Stronger squats and step-downs, gym leg strengthening, and easy flat walk-jog intervals.', avoid: 'Jumping straight into steep downhill trails or doubling your weekly running distance.' },
      { do: 'Full running, hiking, squats, and sport.', avoid: 'Stopping your leg and hip exercises completely as soon as the ache disappears.' }
    ]
  },
  tennis_elbow: {
    title: 'Tennis Elbow',
    shortName: 'Tennis Elbow',
    bodyGroup: 'arm_shoulder',
    bodyLabel: 'Outer Elbow',
    tagline: 'Pain with gripping and pouring settles first — full forearm strength for heavy tools or sport takes a few months.',
    spotLabel: 'Outer Elbow Bump',
    spotDetail: 'Sore right on the bony bump on the outside of your elbow, sometimes aching a little way down the back of your forearm.',
    stages: [
      { do: 'Lifting things palm-up instead of palm-down, comfortable desk setup, and gentle wrist strengthening holds.', avoid: 'Wringing out cloths, heavy palm-down lifting, hard forearm stretching, and repetitive hammering.' },
      { do: 'Slow light-dumbbell wrist lifts, gentle resistance-band exercises, and shoulder strengthening.', avoid: 'All-day gardening, heavy pull-ups, or jumping straight into full tennis matches.' },
      { do: 'Gradually returning to gym lifting, tennis or pickleball, and manual trade tasks.', avoid: 'Sudden 3-hour weekend bursts after weeks off.' }
    ]
  },
  golfers_elbow: {
    title: 'Golfer’s Elbow',
    shortName: 'Golfer’s Elbow',
    bodyGroup: 'arm_shoulder',
    bodyLabel: 'Inner Elbow',
    tagline: 'Everyday gripping calms down first — heavy pulling, climbing, and golf swings take extra weeks of strengthening.',
    spotLabel: 'Inner Elbow Bump',
    spotDetail: 'Sore right on the bony bump on the inside of your elbow, sometimes spreading down the inner forearm.',
    stages: [
      { do: 'Carrying bags with thumbs pointing up, gentle wrist strengthening holds, and staying active with lower-body exercise.', avoid: 'Heavy pull-ups, hard climbing grips, full-power golf swings, and aggressive stretching.' },
      { do: 'Slow light-weight wrist curls, controlled rowing exercises, and light chipping or putting.', avoid: 'Hitting 100 range balls in one go or max-effort pull-ups.' },
      { do: 'Full golf, climbing, and gym lifting built up steadily week by week.', avoid: 'Sudden big jumps in driving-range balls or climbing hours.' }
    ]
  },
  rotator_cuff: {
    title: 'Shoulder Tendon Pain',
    shortName: 'Shoulder Tendon Pain',
    bodyGroup: 'arm_shoulder',
    bodyLabel: 'Outer Shoulder',
    tagline: 'Night aching and reaching twinges ease first — overhead strength and endurance build back over a few months.',
    spotLabel: 'Outer Upper Arm',
    spotDetail: 'Even though the tendon sits at the top of the joint, most people feel the ache down the outer side of the upper arm.',
    stages: [
      { do: 'Hugging a pillow to support your arm in bed, gentle band shoulder exercises at your side, and easy upper-back movement.', avoid: 'Sleeping directly on the sore shoulder, repetitive overhead painting/reaching, and heavy bench dips.' },
      { do: 'Light dumbbell or cable shoulder exercises, rowing, and gradually lifting arms higher overhead.', avoid: 'Jumping straight back to heavy overhead pressing, pull-ups, or long swimming sessions.' },
      { do: 'Full gym workouts, swimming, racquet sports, and throwing built up gradually.', avoid: 'Sudden big spikes in overhead work after time off.' }
    ]
  },
  frozen_shoulder: {
    title: 'Frozen Shoulder',
    shortName: 'Frozen Shoulder',
    bodyGroup: 'arm_shoulder',
    bodyLabel: 'Deep Shoulder',
    tagline: 'A slow, temporary stiff-shoulder cycle that genuinely thaws out — gentle daily movement beats forcing painful stretches.',
    spotLabel: 'Deep Shoulder Joint',
    spotDetail: 'Feels like a deep ache inside the shoulder and down the outer upper arm, with noticeable stiffness reaching overhead or behind your back.',
    stages: [
      { do: 'Gentle arm swings, pillow support for better sleep, light comfortable stretches, and walking.', avoid: 'Forcing your arm into harsh stretches that leave it throbbing for hours.' },
      { do: 'Gentle daily stretches (mild pull only, held 20–30 seconds), light band exercises, and using the arm for everyday tasks.', avoid: 'Skipping daily gentle movement or expecting stiffness to vanish overnight.' },
      { do: 'Rebuilding full overhead reach, gym strength, swimming, and sport.', avoid: 'Jumping straight into heavy overhead lifting before your strength catches up.' }
    ]
  },
  gluteal: {
    title: 'Outer Hip Pain',
    shortName: 'Outer Hip Pain',
    bodyGroup: 'knee_hip',
    bodyLabel: 'Outer Hip',
    tagline: 'Pain lying on your side or climbing stairs settles nicely once you stop pinching the outer hip and build hip strength.',
    spotLabel: 'Bony Outer Hip',
    spotDetail: 'Tender right over the bony bump on the side of your hip, and can sometimes ache down the outside of your thigh.',
    stages: [
      { do: 'Short-stride flat walking, sleeping with a pillow between your knees, glute bridges, and gentle hip holds.', avoid: 'Crossing your legs, standing with your weight slumped onto one hip, lying on the sore side, or crossing-leg hip stretches.' },
      { do: 'Side-stepping with a light band, controlled step-ups, split squats, and brisk flat walking.', avoid: 'Going back to deep cross-body hip stretches or sudden steep hill hikes.' },
      { do: 'Full walking, hiking, running, and lower-body gym workouts.', avoid: 'Sudden steep uphill spikes or letting your feet cross over the midline when running.' }
    ]
  },
  proximal_hamstring: {
    title: 'Sit-Bone / High Hamstring Pain',
    shortName: 'Sit-Bone Pain',
    bodyGroup: 'knee_hip',
    bodyLabel: 'Deep Buttock',
    tagline: 'A deep ache under the sit-bone on hard chairs or hills — improves steadily once you stop deep hamstring stretching.',
    spotLabel: 'Under the Sit-Bone',
    spotDetail: 'Felt deep right at the bottom crease of your buttock (your sit-bone), especially on hard chairs or car seats.',
    stages: [
      { do: 'Flat walking, sitting on a cushion or taking standing breaks, lying-down glute bridges, and gentle leg curls.', avoid: 'Toe-touch hamstring stretches, deep lunges, long drives without breaks, and steep uphill running.' },
      { do: 'Stronger single-leg bridges, slow controlled hip-hinge lifts, and easy flat jogging.', avoid: 'Steep hills, all-out sprinting, or bouncy stretching.' },
      { do: 'Full running, hills, yoga, gym, and sport.', avoid: 'Jumping straight back into deep forward-fold stretches before it feels ready.' }
    ]
  },
  plantar: {
    title: 'Heel & Arch Pain (Plantar Fasciitis)',
    shortName: 'Heel & Arch Pain',
    bodyGroup: 'foot_leg',
    bodyLabel: 'Bottom of Heel',
    tagline: 'Sharp first steps out of bed ease first — standing all day and running take a few more weeks of steady arch strengthening.',
    spotLabel: 'Bottom Inner Heel',
    spotDetail: 'Sharp soreness right under the inner edge of your heel bone, sometimes aching forward into your arch.',
    stages: [
      { do: 'Wearing supportive cushioned shoes even indoors, cycling or swimming, and gentle toe/arch stretches before stepping out of bed.', avoid: 'Walking barefoot on hard tiles or wood floors, standing still for hours, and flat thin flip-flops.' },
      { do: 'Slow single-leg heel raises with a rolled towel under your toes (every second day), longer walks, and foot-arch exercises.', avoid: 'Going barefoot all day or jumping straight back into long runs.' },
      { do: 'Gradually building running, full work shifts on your feet, and full sport.', avoid: 'Suddenly switching to very flat or minimalist shoes overnight.' }
    ]
  },
  de_quervain: {
    title: 'Thumb & Wrist Pain',
    shortName: 'Thumb & Wrist Pain',
    bodyGroup: 'arm_shoulder',
    bodyLabel: 'Thumb-Side Wrist',
    tagline: 'Sharp thumb-side wrist pain lifting a baby or mug settles well with simple lifting tweaks and gradual wrist strength.',
    spotLabel: 'Thumb Side of Wrist',
    spotDetail: 'Tender right over the wrist bone on the thumb side — flares when lifting objects thumb-side up.',
    stages: [
      { do: 'Scooping objects up with your palms facing up, gentle pain-free thumb movements, and light thumb holds.', avoid: 'Heavy thumb-up lifting, constant one-handed phone scrolling, and wringing out wet towels.' },
      { do: 'Light band thumb strengthening, slow wrist lifts, and gradually returning to gym or racquet grip.', avoid: 'Abruptly stopping your easy lifting habits for all-day gardening or heavy weights.' },
      { do: 'Full lifting, childcare, gym, and sport.', avoid: 'Long repetitive thumb bursts without short breaks.' }
    ]
  },
  ankle_sprain: {
    title: 'Rolled Ankle Sprain',
    shortName: 'Rolled Ankle Sprain',
    bodyGroup: 'foot_leg',
    bodyLabel: 'Outer Ankle',
    tagline: 'Swelling and walking pain fade in a couple of weeks — balance and ligament strength take 2–3 months so it won’t roll again.',
    spotLabel: 'Front-Outer Ankle',
    spotDetail: 'Sore and swollen just in front of and below the outer ankle bone; bruising can slowly drift down the outer foot.',
    stages: [
      { do: 'Comfortable walking (with light support if needed), gentle ankle circles, knee-to-wall stretches, and stationary cycling.', avoid: 'Keeping the ankle completely stiff for weeks, or yanking it forcefully inward.' },
      { do: 'Single-leg balance drills, light band ankle strengthening, calf raises, and straight-line jogging.', avoid: 'Pickup basketball/soccer or uneven rocky trails without a brace yet.' },
      { do: 'Quick direction changes, hopping, and full sport (often taped or braced at first).', avoid: 'Jumping back into fast cutting sports before your balance feels solid on one leg.' }
    ]
  },
  hamstring: {
    title: 'Pulled Hamstring',
    shortName: 'Pulled Hamstring',
    bodyGroup: 'knee_hip',
    bodyLabel: 'Back of Thigh',
    tagline: 'Everyday walking feels fine fast (2–3 weeks), but full-speed sprinting needs 6–9 weeks so it doesn’t pull again.',
    spotLabel: 'Back of Mid-Thigh',
    spotDetail: 'Felt as a sore spot in the middle of the back of your thigh where the muscle fibers pulled.',
    stages: [
      { do: 'Pain-free walking, gentle glute bridges, light heel digs into the floor, and easy stationary cycling.', avoid: 'Hard toe-touch stretching, sudden sprints, or testing a big kick.' },
      { do: 'Slow controlled hamstring strengthening (like bridges and hip hinges) and gradually faster straight runs.', avoid: 'All-out 100% sprints or explosive kicking before building up your running speed first.' },
      { do: 'Full-speed sprinting, kicking, and full match play.', avoid: 'Skipping weekly hamstring strength and speed maintenance once you are back playing.' }
    ]
  },
  calf_strain: {
    title: 'Pulled Calf Muscle',
    shortName: 'Pulled Calf Muscle',
    bodyGroup: 'foot_leg',
    bodyLabel: 'Back of Lower Leg',
    tagline: 'Walking feels normal quickly (2–3 weeks), but push-off power and sprinting take 6–9 weeks to heal fully.',
    spotLabel: 'Back of Calf',
    spotDetail: 'Sore either in the upper inner calf (a sudden sharp grab) or deeper and lower down in the calf.',
    stages: [
      { do: 'Walking comfortably (a small heel pad helps early on), gentle ankle pumps, light calf holds, and cycling.', avoid: 'Hard calf stretching in week 1, hopping, or testing a quick sprint.' },
      { do: 'Standing and seated single-leg calf raises, brisk walking, and light flat walk-jog intervals.', avoid: 'Explosive court sprints or running two days in a row.' },
      { do: 'Full running, hopping, sprinting, and return to tennis, soccer, or basketball.', avoid: 'Jumping into explosive games before hopping on one leg feels strong and comfortable.' }
    ]
  },
  shin_splints: {
    title: 'Shin Splints',
    shortName: 'Shin Splints',
    bodyGroup: 'foot_leg',
    bodyLabel: 'Inner Shin',
    tagline: 'Inner shin soreness calms down in a few weeks — ease back into running slowly so it doesn’t turn into a stress fracture.',
    spotLabel: 'Inner Edge of Shin',
    spotDetail: 'A broad, spread-out ache along the lower inner edge of your shin bone — usually warms up early in a run and aches afterward.',
    stages: [
      { do: 'Keeping fit with cycling, swimming, or elliptical, plus strong seated and standing calf raises.', avoid: 'Pushing through shin pain while running or doing hard-surface jumping.' },
      { do: 'Every-other-day walk-jog intervals, strong calf and hip exercises, and well-cushioned running shoes.', avoid: 'Running on back-to-back days, jumping weekly mileage fast, or racing too soon.' },
      { do: 'Full running distance, faster paces, and race preparation.', avoid: 'Worn-out shoes, under-eating for your training, or sudden hard track sessions.' }
    ]
  },
  acl: {
    title: 'ACL Knee Surgery Rehab',
    shortName: 'ACL Knee Rehab',
    bodyGroup: 'knee_hip',
    bodyLabel: 'Inside Knee',
    tagline: 'Your knee often feels "normal" around month 3 — but the new ligament is still remodeling for 9–12 months!',
    spotLabel: 'Inside the Knee Joint',
    spotDetail: 'Deep inside the center of the knee joint, often with mild general stiffness around the front of the knee early on.',
    stages: [
      { do: 'Gentle straightening exercises, waking up the thigh muscles, stationary cycling, mini-squats, and walking as guided.', avoid: 'Walking with a bent-knee limp, twisting, jumping, or letting knee swelling flare up.' },
      { do: 'Steady gym leg strengthening (squats, leg press, leg curls), cycling/pool, and straight-line running once cleared.', avoid: 'Early twisting, pivoting, contact sports, or "just shooting around" on a court.' },
      { do: 'Gradual agility drills, non-contact practice, and full sport once strength and timing milestones (9+ months) are met.', avoid: 'Returning to competitive sport based only on the calendar without checking leg strength first.' }
    ]
  },
  knee_oa: {
    title: 'Knee Arthritis & Stiffness',
    shortName: 'Knee Arthritis',
    bodyGroup: 'knee_hip',
    bodyLabel: 'Knee Joint',
    tagline: 'Motion is lotion! Flare-ups settle in weeks — 3 months of steady leg strength makes everyday knees feel much smoother.',
    spotLabel: 'Inner / Deep Knee',
    spotDetail: 'Deep aching or morning stiffness (usually under 30 minutes) around the inner side or center of the knee that loosens as you move.',
    stages: [
      { do: 'Stationary cycling, paced flat walking, chair sit-to-stands, pool exercise, and gentle glute bridges.', avoid: 'Staying in bed resting all day, or tackling a steep hilly hike right in the middle of a flare.' },
      { do: 'Progressive gym or home leg strengthening, longer walks, and gradual stairs or gentle hills.', avoid: 'Quitting your leg exercises the moment the flare calms down.' },
      { do: 'Staying active with walking, cycling, travel, and hobbies using smart pacing.', avoid: 'Long inactive stretches followed by sudden extreme weekend workouts.' }
    ]
  },
  lumbar_disc: {
    title: 'Pinched Back Nerve (Sciatica)',
    shortName: 'Sciatica / Back Nerve',
    bodyGroup: 'back_neck',
    bodyLabel: 'Lower Back & Leg',
    tagline: 'Sharp shooting back and leg pain usually calms down over 6–12 weeks — steady movement helps nerves settle safely.',
    spotLabel: 'Lower Back & Leg Path',
    spotDetail: 'Starts in the lower back and often shoots down through the buttock and past the knee into the calf or foot.',
    stages: [
      { do: 'Short frequent walks, comfortable relief positions, and gentle core and hip activation.', avoid: 'Long slouched sitting, heavy bending first thing in the morning, or staying stuck in bed all day.' },
      { do: 'Gradual gym strengthening, comfortable lifting practice, and building up sitting and driving time.', avoid: 'Jumping straight back to heavy deadlifts or hours of nonstop yard work.' },
      { do: 'Full gym training, running, physical work, and sport.', avoid: 'Doing almost nothing all week and then overdoing it all on Saturday.' }
    ]
  },
  cervical_radic: {
    title: 'Pinched Neck Nerve',
    shortName: 'Pinched Neck Nerve',
    bodyGroup: 'back_neck',
    bodyLabel: 'Neck, Shoulder Blade & Arm',
    tagline: 'Sharp neck, shoulder-blade, or arm pain settles well over 6–12 weeks — upper-back and neck strength keeps it away.',
    spotLabel: 'Lower Neck -> Arm',
    spotDetail: 'Often starts as a sharp ache near the lower neck or inner shoulder blade and can travel down into the arm or fingers.',
    stages: [
      { do: 'Short frequent walks, raising your screen to eye height, gentle chin nods, and easy upper-back movement.', avoid: 'Staring down at your phone or laptop for long stretches, or forcing harsh neck stretches into arm pain.' },
      { do: 'Light band rowing exercises, upper-back strengthening, gentle neck exercises, and gradual gym return.', avoid: 'Jumping straight into heavy shoulder shrugs, overhead lifting, or 8-hour hunched laptop sessions.' },
      { do: 'Full gym, sport, driving, and work.', avoid: 'Sitting frozen in one desk posture for hours without short movement breaks.' }
    ]
  },
  carpal_tunnel: {
    title: 'Carpal Tunnel (Tingling Hand)',
    shortName: 'Carpal Tunnel',
    bodyGroup: 'arm_shoulder',
    bodyLabel: 'Wrist & Hand',
    tagline: 'Night-time tingling in your thumb, index, and middle fingers settles nicely with a wrist splint and simple wrist habits.',
    spotLabel: 'Palm Side of Wrist',
    spotDetail: 'Pressure right at the palm-side wrist crease causes tingling in the thumb, index, and middle fingers (usually sparing the little finger).',
    stages: [
      { do: 'Wearing a straight wrist splint at night, gentle finger stretches, and keeping wrists straight while typing.', avoid: 'Sleeping with curled wrists tucked under your chin, tight gripping, or heavy vibrating power tools.' },
      { do: 'Gradually returning to full desk work, padded cycling gloves, and light gym gripping.', avoid: 'Stopping your night wrist splint the very first week tingling fades.' },
      { do: 'Full work, gym, cycling, and everyday hand hobbies.', avoid: 'Ignoring tingling if it starts waking you up again — restarting your splint early helps fast.' }
    ]
  },
  chronic_lbp: {
    title: 'Long-Term Lower Back Pain',
    shortName: 'Long-Term Back Pain',
    bodyGroup: 'back_neck',
    bodyLabel: 'Lower Back',
    tagline: 'Long-standing pain is like an over-sensitive alarm — steady, relaxed movement retrains your back to feel safe and strong.',
    spotLabel: 'Lower Back Belt-Line',
    spotDetail: 'A broader fluctuating ache across the lower back or upper buttocks that often rises and falls with stress, sleep, or busy days.',
    stages: [
      { do: 'Daily comfortable walking, relaxed breathing, gentle back movement, and enjoyable low-stress activities.', avoid: 'Pushing until exhausted on "good days" and crashing for 3 days afterward.' },
      { do: 'Practicing relaxed bending, light squats, carrying groceries comfortably, swimming, or cycling.', avoid: 'Panicking that a short 1-day flare means new damage — small ups and downs are normal.' },
      { do: 'Enjoying all your normal work, fitness, and life activities with confidence.', avoid: 'Holding your back stiffly or avoiding normal bending out of fear.' }
    ]
  },
  pad_claudication: {
    title: 'Walking Calf Cramp (Leg Circulation)',
    shortName: 'Walking Calf Cramp',
    bodyGroup: 'foot_leg',
    bodyLabel: 'Back of Calf',
    tagline: 'Calf cramping on walks that disappears in 2–5 minutes of standing still — regular walk-rest intervals actually grow new blood vessels!',
    spotLabel: 'Back of Calf Muscle',
    spotDetail: 'A tight cramp in the calf muscle that reliably shows up after walking a set distance and quickly eases once you stop.',
    stages: [
      { do: 'Walk until moderate calf cramping starts, pause 2–5 minutes until it clears completely, then repeat (3x/week), plus daily foot checks.', avoid: 'Walking barefoot (to protect your feet from cuts) and smoking (which slows new circulation).' },
      { do: 'Slightly longer walk-rest sessions, brisker pacing, and simple leg strengthening twice a week.', avoid: 'Stopping your walking routine once errands feel easier — regular walks keep the circulation gains.' },
      { do: 'Longer walks, travel, cycling, and active daily life with 3–4 brisk walks each week.', avoid: 'Ignoring new foot sores, pain in your toes at night, or suddenly cold/pale toes.' }
    ]
  },
  venous_insufficiency: {
    title: 'Heavy or Swollen Lower Legs',
    shortName: 'Heavy / Swollen Legs',
    bodyGroup: 'foot_leg',
    bodyLabel: 'Lower Leg & Ankle',
    tagline: 'Achy, swollen lower legs by evening — your calf muscles act like a "second heart" pumping fluid back up every time you walk!',
    spotLabel: 'Inner Lower Leg & Ankle',
    spotDetail: 'Heaviness and swelling gather around the lower calf and inner ankle by the end of the day, easing when you put your feet up.',
    stages: [
      { do: 'Frequent ankle pumps, short 10–15 minute walks, propping legs up for breaks, and wearing prescribed compression socks.', avoid: 'Standing or sitting completely still for hours without pumping your ankles.' },
      { do: 'Standing and seated heel raises, cycling, swimming (water pressure helps!), and longer brisk walks.', avoid: 'Skipping movement breaks on long flights, drives, or desk days.' },
      { do: 'Regular walking, swimming, and gym exercise with quick ankle pumps on long travel days.', avoid: 'Long stretches of standing motionless without moving your calves.' }
    ]
  }
};
