/* ==========================================================================
   PhysioPath — Clinical Pathology, Tendon Continuum & Prognosis Dataset
   Evidence-informed timelines for beginner physiotherapists & patients
   ========================================================================== */

window.PhysioApp = window.PhysioApp || {};

window.PhysioApp.CONTINUUM_STAGES = {
  reactive: {
    id: 'reactive',
    label: 'Reactive',
    shortLabel: 'Reactive',
    badge: 'Acute Overload',
    symptomaticMult: 0.72,
    conservativeMult: 0.75,
    remodelingMult: 0.72,
    patientSummary:
      'Your tendon has reacted to a sudden spike in load by temporarily swelling and stiffening. With smart load management (not total rest), it can settle back to normal relatively quickly.',
    clinicianSummary:
      'Non-inflammatory proliferative cell response (tenocyte upregulation, large proteoglycans drawing in water) driven by acute tensile/compressive overload. Matrix remains largely intact — reversible if load is moderated promptly.',
    keyActionClinician:
      'Reduce abusive tensile/compressive load immediately; use isometric loading for analgesia if irritable; avoid NSAIDs as a crutch to push through pain; gradually rebuild load once 24h reactivity settles.',
    keyActionPatient:
      'Temporarily dial back the activity that triggered the flare, keep moving gently, and ease back in gradually once morning stiffness calms down.'
  },
  dysrepair: {
    id: 'dysrepair',
    label: 'Tendon Dysrepair',
    shortLabel: 'Dysrepair',
    badge: 'Matrix Disruption',
    symptomaticMult: 1.0,
    conservativeMult: 1.0,
    remodelingMult: 1.0,
    patientSummary:
      'The tendon has been overloaded for a while and its internal fibers are slightly disorganized. Pain often fades before the fibers finish realigning — so staying consistent after pain settles is critical.',
    clinicianSummary:
      'Greater matrix breakdown with collagen separation, increased proteoglycans, and early neovascular/neural ingrowth. Partial reversibility is achievable through progressive heavy slow resistance (HSR) and strict load management.',
    keyActionClinician:
      'Structured progressive loading (isometrics -> HSR -> energy storage). Monitor 24h pain response closely. Educate early that pain resolution precedes collagen remodeling by 6–10+ weeks.',
    keyActionPatient:
      'Expect steady improvement over several weeks. When day-to-day pain fades, keep doing your strengthening program so the tendon actually rebuilds its resilience.'
  },
  degenerative: {
    id: 'degenerative',
    label: 'Degenerative',
    shortLabel: 'Degenerative',
    badge: 'Chronic / Reactive-on-Degenerative',
    symptomaticMult: 1.32,
    conservativeMult: 1.45,
    remodelingMult: 1.4,
    patientSummary:
      'Small areas of the tendon have aged or worn down over time, while plenty of healthy tissue surrounds them. We "treat the donut, not the hole" — strengthening the healthy fibers so you can return to what you love.',
    clinicianSummary:
      'Focal areas of cell death, disorganized collagen, and acellular matrix — often presenting clinically as "reactive-on-degenerative" after a load spike. Capacity is built by loading the surrounding healthy tendon tissue ("treat the donut, not the hole").',
    keyActionClinician:
      'Longer conservative tail and ongoing maintenance loading (1–2x/wk) are essential. Set realistic expectations: pain may fluctuate, imaging does not dictate function, and sudden load spikes easily trigger reactive flares.',
    keyActionPatient:
      'Recovery takes patience, and occasional mild stiffness is normal. Even after you feel 100%, keeping 1–2 weekly strength sessions acts like insurance against future flare-ups.'
  }
};

window.PhysioApp.MODIFIERS = {
  chronicity: [
    { id: 'acute', label: '< 6 weeks', mult: 0.9, note: 'Early intervention generally shortens both symptom and remodeling windows.' },
    { id: 'subacute', label: '6 wks – 3 mos', mult: 1.0, note: 'Typical clinic presentation; standard progressive loading timeline.' },
    { id: 'chronic', label: '> 6 months', mult: 1.25, note: 'Longer symptom duration increases central sensitization & deconditioning, extending recovery ~25%.' }
  ],
  demand: [
    { id: 'daily', label: 'Daily Life / Low', mult: 0.82, note: 'Lower peak tensile/elastic demand allows earlier functional independence.' },
    { id: 'recreational', label: 'Recreational Sport', mult: 1.0, note: 'Requires rebuilt strength plus moderate energy-storage tolerance.' },
    { id: 'high', label: 'High-Impact / Competitive', mult: 1.28, note: 'High plyometric & stretch-shortening loads demand extended conservative conditioning.' }
  ],
  factors: [
    {
      id: 'age_hormonal',
      label: 'Age 50+ / Perimenopause',
      mult: 1.15,
      clinicianNote: 'Reduced estrogen & slower collagen turnover increase tendon stiffness and lengthen tissue remodeling by ~15%.',
      patientNote: 'Natural hormonal and age-related changes mean tendons remodel a little more slowly — giving them extra time pays off.'
    },
    {
      id: 'metabolic',
      label: 'Metabolic / Diabetes / High Cholesterol',
      mult: 1.18,
      clinicianNote: 'Advanced glycation end-products (AGEs) and systemic low-grade inflammation impair tenocyte healing and elevate flare risk.',
      patientNote: 'Metabolic health affects blood flow and tissue repair, so a gentler, slightly longer progression keeps recovery smooth.'
    },
    {
      id: 'lifestyle',
      label: 'Poor Sleep / High Stress / Low Adherence',
      mult: 1.15,
      clinicianNote: 'Sleep deficit (<6.5h) and high psychosocial stress amplify pain sensitivity and blunt anabolic tissue repair.',
      patientNote: 'Sleep and stress directly impact how fast tissues repair and how sensitive nerves feel.'
    }
  ]
};

window.PhysioApp.PATHOLOGIES = [
  {
    id: 'achilles',
    name: 'Mid-Portion Achilles Tendinopathy',
    shortName: 'Achilles Tendinopathy',
    category: 'tendinopathy',
    region: 'Foot & Ankle',
    supportsContinuum: true,
    defaultStage: 'dysrepair',
    // Baseline weeks (for Dysrepair, subacute, recreational sport)
    baseWeeks: {
      symptomatic: 6,      // 0 -> 6 wks: noticeable morning stiffness & loading pain
      conservative: 8,     // +8 wks (Wk 6 -> 14): pain-free in daily life, MUST stay conservative!
      remodeling: 10       // +10 wks (Wk 14 -> 24): full energy-storage & peak sport capacity
    },
    capacityAtPainFree: 54, // % true tissue capacity when patient feels pain-free
    relapseRiskLevel: 'Very High',
    taglinePatient: 'Morning stiffness fades first — full running & spring strength takes months longer.',
    taglineClinician: 'Classic pain-capacity dissociation: energy-storage loads (running/hopping) lag well behind walking comfort.',
    analogyTitle: 'The Wet Concrete Analogy',
    analogyPatient:
      'When your Achilles stops hurting during daily walks around week 6, the concrete looks dry on top — but it is still soft underneath. Jumping straight back into full running before the deeper collagen hardens is the #1 reason Achilles pain boomerangs back.',
    whyConservativeClinician:
      'Collagen cross-linking and tendon stiffness adaptation require 12–24+ weeks of progressive mechanical loading. Pain settles via neural habituation and reduced intratendinous fluid well before the tendon can tolerate 6–8x bodyweight running forces.',
    phases: [
      {
        name: 'Phase 1: Calm & Load-Manage',
        patientTitle: 'Calming the Tendon & Starting Gentle Strength',
        clinicianTitle: 'Load Modification & Analgesic / Base Loading',
        patientGoal: 'Settle morning stiffness and keep the calf strong without aggravating the tendon.',
        clinicianGoal: 'Modulate irritability (24h pain ≤ 3/10), eliminate abusive stretch-shortening spikes, initiate isometric/slow isotonic loading.',
        allowed: 'Daily walking (within comfort), seated/standing heavy slow calf raises, cycling or swimming.',
        avoid: 'Sudden hill sprints, plyometrics, aggressive calf stretching off a step, or complete bed rest.',
        criteria: 'Morning stiffness < 15 mins and pain ≤ 2/10 during 3×12 slow double-leg heel raises.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Pain Is Gone — Now We Build Real Resilience',
        clinicianTitle: 'Asymptomatic Vulnerability Window (HSR Progression)',
        patientGoal: 'Do NOT stop rehab here! Gradually load the tendon with heavier, slower exercises so it thickens and strengthens.',
        clinicianGoal: 'Bridge the capacity gap: progress to heavy slow resistance (HSR) single-leg seated (soleus) & standing (gastroc) calf raises up to 1.2–1.5x BW.',
        allowed: 'Weighted single-leg calf raises (3s up / 3s down), brisk walking, light straight-line jog-walk intervals late in phase.',
        avoid: 'Back-to-back running days, sudden mileage jumps (>10%/wk), skipping strength work because "it feels fine."',
        criteria: '≥ 25 single-leg heel raises (within 90% of uninjured side) + pain-free 20-min walk-jog with zero next-day stiffness spike.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Spring, Speed & Full Sport Return',
        clinicianTitle: 'Energy Storage, Plyometrics & Sport-Specific Return',
        patientGoal: 'Reintroduce springy movements (hopping, running pace, agility) and maintain 1–2 weekly strength sessions.',
        clinicianGoal: 'Restore stretch-shortening cycle (SSC) capacity: pogo hops -> single-leg hops -> tempo runs -> cutting. Keep 48–72h between high-SSC days.',
        allowed: 'Progressive running volume, skipping, plyometrics, return to full sport with 2x/wk maintenance HSR.',
        avoid: 'Stacking high-speed running + heavy calf gym on the same day without recovery.',
        criteria: 'LSI ≥ 90% on single-leg hop tests, full training tolerated with stable 24h morning stiffness.'
      }
    ],
    clinicianPearls: [
      'Never prescribe complete rest — offloading reduces tendon stiffness and lowers the threshold for the next flare.',
      'Train both gastrocnemius (straight-knee) and soleus (bent-knee) — the soleus absorbs up to 6–8x bodyweight during running.',
      'Monitor 24-hour morning stiffness: it is a more reliable barometer of tendon load tolerance than pain during the session itself.'
    ],
    redFlags: [
      'Sudden audible "pop" or feeling of being kicked in the back of the ankle (rule out rupture — Thompson test).',
      'Bilateral acute onset with fluoroquinolone antibiotic exposure or systemic inflammatory signs (enthesitis/spondyloarthropathy).',
      'Marked localized warmth, erythema, or night pain unrelated to loading.'
    ]
  },
  {
    id: 'patellar',
    name: 'Patellar Tendinopathy (Jumper’s Knee)',
    shortName: 'Patellar Tendinopathy',
    category: 'tendinopathy',
    region: 'Knee',
    supportsContinuum: true,
    defaultStage: 'dysrepair',
    baseWeeks: {
      symptomatic: 8,
      conservative: 8,
      remodeling: 10
    },
    capacityAtPainFree: 50,
    relapseRiskLevel: 'Very High',
    taglinePatient: 'The classic "warm-up" trap: feels better once moving, but flares the next morning.',
    taglineClinician: 'Notoriously slow energy-storage tendon; high relapse rate if jumping/deceleration returns prematurely.',
    analogyTitle: 'The Stretched Spring Analogy',
    analogyPatient:
      'Your patellar tendon acts like a heavy-duty coil spring every time you jump, land, or climb stairs. Even when walking and sitting feel completely painless, the spring needs extra weeks of slow, heavy strengthening before it can safely absorb landing forces.',
    whyConservativeClinician:
      'Patellar tendon experiences extreme compressive and tensile loads in deep knee flexion and rapid deceleration. Pain often disappears during submaximal loading while quadriceps-tendon unit capacity remains 40–50% below sport demands.',
    phases: [
      {
        name: 'Phase 1: Calm & Load-Manage',
        patientTitle: 'Settling Knee Front Pain & Waking Up the Quads',
        clinicianTitle: 'Isometric Analgesia & Load Reduction',
        patientGoal: 'Calm sharp pain at the bottom of the kneecap and keep thigh muscles active.',
        clinicianGoal: 'Use 45–60° knee flexion isometric holds (Spanish squats / leg extension, 5×45s) for analgesia and cortical drive; remove high-volume jumping.',
        allowed: 'Spanish squat isometrics, cycling (high seat), upper body & hip/calf strengthening.',
        avoid: 'Repeated deep jumping/landing, aggressive deep lunges, sitting cramped for hours without moving.',
        criteria: 'Single-leg decline squat (SLDS) pain ≤ 3/10 and stable 24h morning test.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Daily Life Feels Great — Time for Heavy Slow Strength',
        clinicianTitle: 'Asymptomatic Buffer: Heavy Slow Resistance (HSR)',
        patientGoal: 'Stairs and daily life are comfortable, but do NOT jump back into full court/field play yet.',
        clinicianGoal: 'Progress to HSR (leg press, hack squat, split squat, knee extension) 3x/wk with 3s eccentric / 3s concentric tempo; build quad & kinetic chain strength.',
        allowed: 'Heavy slow squats/leg press (within 60–90° initially), straight-line jogging late in phase, kinetic chain work (glutes/calves).',
        avoid: 'Tournaments, consecutive jumping sessions, "testing" max vertical jump.',
        criteria: 'Quad strength LSI ≥ 85–90%, pain-free heavy split squats, zero next-day SLDS spike.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Landing, Cutting & Full Court/Field Return',
        clinicianTitle: 'Energy Storage & Sport-Specific Progression',
        patientGoal: 'Rebuild explosive jumping and deceleration on a structured every-3rd-day schedule.',
        clinicianGoal: 'Introduce energy storage (skipping -> drop landings -> box jumps -> split-squat jumps -> agility) every 72 hours, alternating with HSR/isometrics.',
        allowed: 'Graded return to basketball/volleyball/running with high-low-medium load scheduling.',
        avoid: 'High-load jumping on consecutive days (respect the 72h collagen synthesis window).',
        criteria: 'Full practice load tolerated with SLDS ≤ 2/10 next morning; LSI ≥ 90% on hop battery.'
      }
    ],
    clinicianPearls: [
      'Use the daily 1-rep Single-Leg Decline Squat (SLDS) at the same time each morning as your 24-hour load-tolerance test.',
      'Patellar tendinopathy is localized to the inferior pole of the patella (1-finger sign) — diffuse anterior pain suggests patellofemoral pain (PFP) instead.',
      'Never neglect calf and glute strength: poor ankle/hip energy absorption dumps extra load straight onto the patellar tendon.'
    ],
    redFlags: [
      'True mechanical locking, significant joint effusion, or giving way (consider meniscal/ACL/chondral pathology).',
      'Adolescent patient with tibial tuberosity prominence/tenderness (Osgood-Schlatter) or inferior pole apophysitis (Sinding-Larsen-Johansson).',
      'Systemic illness, unexplained swelling, or night pain.'
    ]
  },
  {
    id: 'tennis_elbow',
    name: 'Lateral Epicondylalgia (Tennis Elbow)',
    shortName: 'Tennis Elbow',
    category: 'tendinopathy',
    region: 'Elbow & Forearm',
    supportsContinuum: true,
    defaultStage: 'dysrepair',
    baseWeeks: {
      symptomatic: 8,
      conservative: 8,
      remodeling: 8
    },
    capacityAtPainFree: 56,
    relapseRiskLevel: 'High',
    taglinePatient: 'Grip pain eases within weeks, but forearm tendon resilience takes 4–6 months to lock in.',
    taglineClinician: 'ECRB tendinopathy often involves cervical/radial nerve sensitivity; avoid steroid injections (worse 1-yr outcomes).',
    analogyTitle: 'The Frayed Rope Analogy',
    analogyPatient:
      'Every time you grip a coffee mug, type, or lift a bag palm-down, the outer forearm tendon pulls like a rope. Even when lifting a mug stops hurting, heavy gripping or DIY tools will quickly re-fray the rope unless you finish rebuilding forearm endurance.',
    whyConservativeClinician:
      'Wait-and-see or corticosteroid injections offer short-term pain relief with significantly higher 6–12 month recurrence rates. Progressive wrist extensor and grip loading over 12–24 weeks restores tensile capacity of the ECRB.',
    phases: [
      {
        name: 'Phase 1: Calm & Load-Manage',
        patientTitle: 'Settling Outer Elbow Ache & Modifying Grip',
        clinicianTitle: 'Load Modification & Isometric Grip/Extensor Loading',
        patientGoal: 'Reduce sharp gripping pain by tweaking daily habits (palm-up lifting) and starting gentle isometric holds.',
        clinicianGoal: 'Reduce provocative palm-down gripping; initiate pain-free isometric wrist extension (30–45s holds) + shoulder/scapular endurance.',
        allowed: 'Lifting objects palm-up, ergonomic mouse/keyboard tweaks, gentle wrist extensor isometrics.',
        avoid: 'Wringing cloths, heavy palm-down lifting, aggressive forearm stretching, repetitive DIY/hammering.',
        criteria: 'Pain-free grip strength improving; morning elbow stiffness settling; pain ≤ 3/10 with light isometrics.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Daily Tasks Feel Fine — Build Forearm Capacity',
        clinicianTitle: 'Asymptomatic Buffer: Slow Isotonic & Eccentric-Concentric Loading',
        patientGoal: 'You can pour the kettle pain-free, but keep building wrist and grip strength before returning to heavy weights or racquet sports.',
        clinicianGoal: 'Progress to slow isotonic wrist extension, supination/pronation (hammer turns), and graded grip strengthening (3×10–15) with 24h monitoring.',
        allowed: 'Dumbbell wrist extensions, eccentric FlexBar/band work, shoulder & rotator cuff strengthening.',
        avoid: 'Sudden marathon gardening, heavy barbell curls/pull-ups, or full-intensity tennis matches.',
        criteria: 'Pain-free grip ≥ 85% of opposite hand; handles 2–3 kg slow wrist extensions comfortably.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Heavy Gripping, Gym & Racquet Sport Return',
        clinicianTitle: 'Functional Grip Endurance & Sport-Specific Reintegration',
        patientGoal: 'Gradually reintroduce heavy gym lifts, tools, or racquet swings with planned rest days.',
        clinicianGoal: 'Integrate compound gripping (farmer carries, pull patterns), racquet/work-specific volume grading, and ongoing 1–2x/wk maintenance.',
        allowed: 'Graded return to gym, tennis/pickleball, manual trade tasks.',
        avoid: 'Sudden 3-hour weekend spikes without conditioning.',
        criteria: 'Symmetrical pain-free grip strength; full work/sport volume with zero next-day lateral epicondyle ache.'
      }
    ],
    clinicianPearls: [
      'Educate patients early against corticosteroid injections: RCTs show better short-term pain relief at 6 weeks but significantly worse outcomes and higher recurrence at 6–12 months.',
      'Always screen the cervical spine (C5–C6) and radial nerve mechanosensitivity — persistent non-responders often have a cervical referral component.',
      'Measure Pain-Free Grip (PFG) with a dynamometer: it is the gold-standard objective tracker for progress.'
    ],
    redFlags: [
      'Numbness, tingling, or true motor weakness in wrist/finger drop (posterior interosseous nerve entrapment or cervical radiculopathy).',
      'Joint locking, loss of elbow extension/supination ROM (intra-articular pathology or loose body).',
      'History of trauma or systemic inflammatory arthropathy.'
    ]
  },
  {
    id: 'rotator_cuff',
    name: 'Rotator Cuff Tendinopathy (RCRSP)',
    shortName: 'Rotator Cuff Tendinopathy',
    category: 'tendinopathy',
    region: 'Shoulder',
    supportsContinuum: true,
    defaultStage: 'dysrepair',
    baseWeeks: {
      symptomatic: 7,
      conservative: 7,
      remodeling: 10
    },
    capacityAtPainFree: 58,
    relapseRiskLevel: 'Moderate-High',
    taglinePatient: 'Night ache and overhead twinges settle first — overhead strength endurance takes longer.',
    taglineClinician: 'Rotator cuff-related shoulder pain responds best to progressive loading; imaging "tears" are common in pain-free adults.',
    analogyTitle: 'The Overhead Crane Analogy',
    analogyPatient:
      'Your rotator cuff muscles steer the ball smoothly in the socket like precision guide-cables on a crane. Even after sleeping on your side stops aching, lifting heavy things overhead requires strong, fatigue-resistant cables.',
    whyConservativeClinician:
      'Supraspinatus/infraspinatus tendons have relatively hypovascular critical zones and high shear/compressive exposure overhead. Symptom relief occurs weeks before endurance and overhead load capacity normalize.',
    phases: [
      {
        name: 'Phase 1: Calm & Load-Manage',
        patientTitle: 'Settling Night Pain & Finding Comfortable Movement',
        clinicianTitle: 'Irritability Reduction & Low-Angle Loading',
        patientGoal: 'Calm throbbing night pain and keep the shoulder moving smoothly below shoulder height.',
        clinicianGoal: 'Reduce provocative overhead/cross-body compression; start neutral/low-elevation external rotation & abduction isometrics and scapular support.',
        allowed: 'Supported arm positioning for sleep (pillow hug), low-angle band external rotations, gentle thoracic mobility.',
        avoid: 'Sleeping directly on the sore shoulder, repetitive overhead painting/reaching, heavy bench press/dips.',
        criteria: 'Night pain resolved or minimal; comfortable active elevation with pain ≤ 3/10.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Comfortable Day-to-Day — Building Overhead Strength',
        clinicianTitle: 'Asymptomatic Buffer: Progressive Rotator Cuff & Scapular Loading',
        patientGoal: 'Dressing and sleeping feel normal again — now build the strength needed for reaching, lifting, and gym work.',
        clinicianGoal: 'Progress external rotation, scaption, and horizontal pulling into mid-to-higher elevation angles; load into mild acceptable discomfort (≤ 3/10) settling within 24h.',
        allowed: 'Dumbbell/cable external rotations, landmine presses, rows, graded overhead pressing.',
        avoid: 'Jumping straight back to heavy kipping pull-ups, max-effort overhead press, or high-volume swimming.',
        criteria: 'Full pain-free AROM; external rotation strength ≥ 85–90% of contralateral side.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Full Overhead Power, Throwing & Gym Return',
        clinicianTitle: 'High-Velocity, End-Range & Sport-Specific Conditioning',
        patientGoal: 'Return to overhead sports, swimming, or heavy gym lifts with confident endurance.',
        clinicianGoal: 'Reintroduce end-range overhead stability, plyometric ball drops, throwing/swimming volume ramps, and maintenance posterior cuff work.',
        allowed: 'Full gym training, swimming, racquet/throwing sports on graded volume.',
        avoid: 'Sudden spikes in overhead volume after time off.',
        criteria: 'Symmetrical ER/IR strength ratio & endurance; pain-free sport/work demands with zero night-pain return.'
      }
    ],
    clinicianPearls: [
      'Reassure patients about MRI/ultrasound findings: partial tears and bursal thickening are extremely common in asymptomatic adults over 40 ("wrinkles on the inside").',
      'Avoid using fear-inducing terms like "impingement" or "bone rubbing on tendon" — frame it around load capacity and tissue sensitivity.',
      'Check for true passive external rotation loss (< 50% of other side) to avoid missing early Frozen Shoulder (adhesive capsulitis).'
    ],
    redFlags: [
      'Acute trauma in > 40yo with inability to actively lift arm (acute full-thickness cuff tear — prompt orthopedic review).',
      'Progressive loss of both active AND passive external rotation (Adhesive Capsulitis / Frozen Shoulder).',
      'Unexplained weight loss, history of cancer, fever, or referred pain from cardiac/diaphragmatic sources.'
    ]
  },
  {
    id: 'gluteal',
    name: 'Gluteal Tendinopathy (GTPS)',
    shortName: 'Gluteal Tendinopathy',
    category: 'tendinopathy',
    region: 'Hip & Pelvis',
    supportsContinuum: true,
    defaultStage: 'dysrepair',
    baseWeeks: {
      symptomatic: 8,
      conservative: 8,
      remodeling: 10
    },
    capacityAtPainFree: 55,
    relapseRiskLevel: 'High',
    taglinePatient: 'Side-lying & stair pain settles first — avoiding hip compression + loading builds lasting relief.',
    taglineClinician: 'Compression-driven tendinopathy (ITB over glute med/min): education + progressive loading beats steroid injection (LEAP trial).',
    analogyTitle: 'The Pinched Garden Hose Analogy',
    analogyPatient:
      'Crossing your legs, hanging on one hip while standing, or lying on your side presses the outer thigh band right across your glute tendon like stepping on a garden hose. Even when side-hip pain fades, keeping good habits while strengthening prevents it from flaring back up.',
    whyConservativeClinician:
      'The LEAP trial demonstrated that Education + Progressive Exercise outperforms both wait-and-see and corticosteroid injections at 8 and 52 weeks. Tendon compression in hip adduction must be minimized while gradually loading hip abductors.',
    phases: [
      {
        name: 'Phase 1: Calm & Load-Manage',
        patientTitle: 'Taking the Pinch Off the Outer Hip',
        clinicianTitle: 'De-compression Education & Isometric Abductor Loading',
        patientGoal: 'Eliminate daily pinching positions (leg crossing, hip hanging) and calm night-time outer hip ache.',
        clinicianGoal: 'Educate on avoiding hip adduction compression (sleeping pillow between knees, symmetric stance); start supine/standing isometric hip abduction.',
        allowed: 'Flat walking (short stride), pillow between knees in bed, double-leg bridges, gentle isometric hip abduction.',
        avoid: 'ITB/piriformis stretching across midline, crossing legs, hanging on one hip, lying directly on sore hip.',
        criteria: 'Able to sleep through the night; pain ≤ 3/10 on 30-second single-leg stance test.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Sleeping & Walking Comfortably — Strengthening the Hip',
        clinicianTitle: 'Asymptomatic Buffer: Dynamic Frontal-Plane & Hip Control',
        patientGoal: 'Outer hip pain is mostly gone — now build real glute strength for hills, stairs, and longer walks.',
        clinicianGoal: 'Progress to heavy slow hip abductor/extensor loading: sliding side-steps, offset squats, step-ups, single-leg bridges while maintaining level pelvis.',
        allowed: 'Banded crab walks, controlled step-ups, split squats, brisk flat walking.',
        avoid: 'Returning to aggressive glute/ITB stretches or sudden steep hill hiking.',
        criteria: 'Pain-free single-leg stance (30s) with level pelvis; comfortable 30–45 min brisk walk.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Hills, Running & Long-Term Hip Resilience',
        clinicianTitle: 'High-Load Frontal Plane Control & Impact Return',
        patientGoal: 'Tackle stairs, hills, and running confidently while keeping 2x/wk hip strength.',
        clinicianGoal: 'Introduce higher-load single-leg work, hill walking, and graded running (avoiding narrow crossover gait).',
        allowed: 'Full walking/hiking, running (with slight cadence/width cue), full lower-body gym.',
        avoid: 'Narrow crossover running gait or sudden steep uphill mileage spikes.',
        criteria: 'Symmetrical hip abduction strength; full activity volume with zero next-day lateral trochanteric tenderness.'
      }
    ],
    clinicianPearls: [
      'STOP prescribing piriformis/ITB stretches for GTPS! Adduction stretches compress the gluteus medius/minimus tendons against the greater trochanter and prolong symptoms.',
      'The 30-second Single-Leg Stance test (reproducing lateral hip pain) has high diagnostic utility for gluteal tendinopathy.',
      'Simple posture coaching (stand on both feet evenly, uncross legs, pillow between knees) often reduces pain by 30–40% in the first 2 weeks alone.'
    ],
    redFlags: [
      'Deep groin pain with marked loss of hip internal rotation (screen for hip osteoarthritis or femoroacetabular impingement).',
      'History of trauma, osteoporosis, or inability to weight-bear (rule out femoral neck stress fracture).',
      'Pain radiating below the knee with numbness/weakness (lumbar L5 radiculopathy).'
    ]
  },
  {
    id: 'plantar',
    name: 'Plantar Fasciopathy',
    shortName: 'Plantar Fasciopathy',
    category: 'tendinopathy',
    region: 'Foot & Ankle',
    supportsContinuum: true,
    defaultStage: 'dysrepair',
    baseWeeks: {
      symptomatic: 8,
      conservative: 10,
      remodeling: 10
    },
    capacityAtPainFree: 52,
    relapseRiskLevel: 'High',
    taglinePatient: 'First-step morning heel pain fades first — full standing & running tolerance needs a longer tail.',
    taglineClinician: 'Degenerative collagen thickening of the plantar aponeurosis; high-load windlass strengthening outperforms stretching alone.',
    analogyTitle: 'The Arch Cable Analogy',
    analogyPatient:
      'Your plantar fascia is a thick, tough cable supporting your arch with every step. Even after those sharp "first-step-out-of-bed" pains disappear, the cable is still rebuilding its thickness — going barefoot on hard floors too soon can quickly wake it back up.',
    whyConservativeClinician:
      'Plantar fascia shares tendinopathy-like collagen disorganization and slow remodeling. Rathleff high-load strength training (heel raises with rolled towel under toes to engage the windlass mechanism) drives superior 3-month outcomes, but full load tolerance often spans 4–9 months.',
    phases: [
      {
        name: 'Phase 1: Calm & Load-Manage',
        patientTitle: 'Taming First-Step Heel Pain & Protecting the Arch',
        clinicianTitle: 'Load Offloading & Gentle Windlass Activation',
        patientGoal: 'Reduce sharp morning heel pain by cushioning steps and starting gentle arch/calf loading.',
        clinicianGoal: 'Reduce barefoot impact on hard floors (supportive cushioned footwear/taping), manage standing volume, initiate slow double-leg towel heel raises.',
        allowed: 'Supportive cushioned shoes indoors, low-dye taping, cycling/swimming, gentle plantar fascia-specific stretch pre-first-step.',
        avoid: 'Walking barefoot on tile/hardwood, prolonged static standing, flat unsupportive sandals.',
        criteria: 'First-step morning pain dropping to ≤ 3/10; tolerating double-leg towel heel raises.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Mornings Feel Good — Keep Building Arch Strength',
        clinicianTitle: 'Asymptomatic Buffer: High-Load Windlass Strength Training',
        patientGoal: 'Mornings are finally pain-free — keep wearing supportive shoes for long walks and keep loading the arch!',
        clinicianGoal: 'Progress Rathleff protocol (single-leg heel raise with towel under hallux, 3s up / 2s hold / 3s down, adding backpack load every 2 weeks) + intrinsic foot & calf strength.',
        allowed: 'Weighted single-leg towel heel raises (every 2nd day), progressive walking volume, intrinsic foot strengthening.',
        avoid: 'Ditching supportive shoes for long barefoot days or jumping straight into 10km runs.',
        criteria: 'Zero first-step morning pain for 2+ weeks; strong single-leg weighted towel heel raises.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Long Days on Your Feet & Impact Return',
        clinicianTitle: 'Impact Reintroduction & Long-Term Load Resilience',
        patientGoal: 'Gradually return to running, long shifts, and occasional barefoot time without next-morning heel ache.',
        clinicianGoal: 'Graded walk-run or prolonged-standing ramp, plyometric foot stiffness drills, 1–2x/wk maintenance loading.',
        allowed: 'Progressive running, full work shifts, full sport return.',
        avoid: 'Sudden changes in footwear drop (e.g., switching to minimalist shoes overnight).',
        criteria: 'Full work/sport load tolerated with 0/10 first-step morning pain.'
      }
    ],
    clinicianPearls: [
      'Reassure patients that a "heel spur" on X-ray is rarely the cause of pain — many pain-free adults have heel spurs.',
      'High-load strength training (Rathleff protocol) is performed every SECOND day (not daily) to allow collagen synthesis recovery.',
      'Always evaluate calf endurance and first MTP (big toe) dorsiflexion — stiffness there overloads the plantar fascia.'
    ],
    redFlags: [
      'Pain that worsens with rest/night pain, or positive calcaneal squeeze test (rule out calcaneal stress fracture).',
      'Burning, tingling, or numbness into the sole/toes (tarsal tunnel syndrome or Baxter’s nerve entrapment).',
      'Bilateral heel pain in a young adult with morning low-back stiffness (screen for seronegative spondyloarthropathy).'
    ]
  },
  {
    id: 'ankle_sprain',
    name: 'Lateral Ankle Sprain (Grade II)',
    shortName: 'Ankle Sprain (Gr II)',
    category: 'acute',
    region: 'Foot & Ankle',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: {
      symptomatic: 3,
      conservative: 5,
      remodeling: 4
    },
    capacityAtPainFree: 58,
    relapseRiskLevel: 'Very High',
    taglinePatient: 'Swelling & walking pain fade in 2–3 weeks — but ligament stability & balance take 8–12 weeks.',
    taglineClinician: 'Up to 40% develop Chronic Ankle Instability (CAI) because patients stop rehab as soon as walking feels fine.',
    analogyTitle: 'The Stretched Seatbelt Analogy',
    analogyPatient:
      'A sprained ankle ligament is like a seatbelt that got stretched in a sudden jolt. Even when bruising fades and walking feels normal at week 3, the ligament and your ankle’s balance sensors are still recalibrating — stopping rehab early is why ankles keep re-rolling.',
    whyConservativeClinician:
      'ATFL/CFL mechanical laxity and impaired proprioception/peroneal reaction time persist well beyond symptom resolution. Returning to cutting sports at week 3–4 without neuromuscular & hop clearance drives the ~40% CAI rate.',
    phases: [
      {
        name: 'Phase 1: Protect & Restore Motion',
        patientTitle: 'Calming Swelling & Getting Walking Smooth',
        clinicianTitle: 'PEACE & LOVE: Early Protected Loading & ROM',
        patientGoal: 'Settle swelling, restore ankle bend (dorsiflexion), and walk without a limp.',
        clinicianGoal: 'Early functional weight-bearing (brace/lace-up if needed), restore knee-to-wall dorsiflexion, gentle eversion/inversion & calf activation.',
        allowed: 'Protected walking, ankle pumps/alphabet, knee-to-wall mobility, stationary bike.',
        avoid: 'Prolonged immobilization in a boot (unless Grade III/fracture), aggressive passive inversion stretching.',
        criteria: 'Pain-free normal gait; knee-to-wall dorsiflexion within 2 cm of uninjured side.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Walking Is Pain-Free — Rebuilding Balance & Ligament Strength',
        clinicianTitle: 'Asymptomatic Buffer: Proprioception & Peroneal/Calf Strength',
        patientGoal: 'It feels "healed" for daily life, but your balance reflexes are still slow — don’t skip balance & hopping prep!',
        clinicianGoal: 'Close the proprioceptive gap: single-leg balance (eyes open -> closed -> unstable), heavy peroneal/calf strength, Star Excursion Balance Test.',
        allowed: 'Single-leg balance progressions, banded eversion, heel raises, straight-line jogging.',
        avoid: 'Uncontrolled pickup basketball/soccer, trail running on uneven roots without bracing.',
        criteria: 'Symmetrical dorsiflexion; single-leg balance eyes closed ≥ 20s; pain-free straight-line running.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Cutting, Pivoting & Re-Sprain Prevention',
        clinicianTitle: 'Plyometrics, Reactive Agility & Return-to-Sport Testing',
        patientGoal: 'Train quick side-to-side cuts and landings so your ankle reacts automatically on the field.',
        clinicianGoal: 'Multi-directional hops, reactive cutting, sport-specific drills. Consider prophylactic lace-up brace/taping for first 6 months of high-risk sport.',
        allowed: 'Full agility, jumping, competitive sport (with brace/tape during initial return).',
        avoid: 'Returning to pivoting sport without completing multi-directional hop tests.',
        criteria: 'LSI ≥ 90% on side-hop & figure-8 hop tests; high psychological confidence (ALR-RSI).'
      }
    ],
    clinicianPearls: [
      'Always apply the Ottawa Ankle Rules on initial presentation to rule out malleolar, navicular, or 5th metatarsal base fractures.',
      'Check for high ankle sprain (syndesmosis) if squeeze test or external rotation stress test reproduces anterolateral shin/ankle pain — recovery is 2–3x longer.',
      'Restoring knee-to-wall dorsiflexion early is essential; persistent anterior impingement stiffness is a top cause of ongoing pain.'
    ],
    redFlags: [
      'Positive Ottawa Ankle Rules (bony tenderness over posterior malleoli, navicular, or base of 5th MT; inability to take 4 steps).',
      'Pain above the ankle joint line with external rotation / squeeze test (high ankle / syndesmotic injury).',
      'Persistent deep catching/locking inside the joint after 6 weeks (osteochondral lesion of the talus).'
    ]
  },
  {
    id: 'hamstring',
    name: 'Hamstring Muscle Strain (Grade II)',
    shortName: 'Hamstring Strain (Gr II)',
    category: 'acute',
    region: 'Thigh & Posterior Chain',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: {
      symptomatic: 2.5,
      conservative: 3.5,
      remodeling: 3
    },
    capacityAtPainFree: 60,
    relapseRiskLevel: 'Very High',
    taglinePatient: 'Muscle belly pain fades fast (2–3 wks), but high-speed sprinting pulls require 6–9 weeks.',
    taglineClinician: 'Classic contrast to tendinopathy: faster tissue healing, yet ~30% re-injury rate if eccentric & sprint exposure are skipped.',
    analogyTitle: 'The Repaired Elastic Band Analogy',
    analogyPatient:
      'A pulled muscle heals faster than a tendon, so jogging and walking often feel totally normal within 2–3 weeks. However, the new muscle patch hasn’t been tested at full sprinting stretch yet — sprinting too early is why hamstring pulls famously re-tear in the first 2 weeks back.',
    whyConservativeClinician:
      'Myofibrillar regeneration is rapid, but scar maturation, fascicle length restoration (via eccentric loading), and high-speed terminal-swing tolerance lag behind daily pain resolution by 3–5 weeks. Note: proximal free-tendon involvement doubles this timeline.',
    phases: [
      {
        name: 'Phase 1: Early Loading & Pain-Guided Motion',
        patientTitle: 'Settling the Pull & Starting Gentle Activation',
        clinicianTitle: 'Early Isometric/Isotonic Loading & Lumbopelvic Control',
        patientGoal: 'Walk smoothly without limping and gently wake up the hamstring so it heals strong, not stiff.',
        clinicianGoal: 'Initiate pain-threshold (≤ 3–4/10) bridging, gentle slider/extender exercises, and trunk/hip stability; avoid aggressive passive stretching.',
        allowed: 'Pain-free walking, double-leg bridges, isometric heel digs, stationary cycling.',
        avoid: 'Aggressive toe-touch stretching, sudden sprinting, testing max kick.',
        criteria: 'Pain-free brisk walking; minimal tenderness on palpation; symmetrical knee flexion isometric tolerance.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Jogging Feels Great — Now Build Eccentric & Sprint Strength',
        clinicianTitle: 'Asymptomatic Buffer: Long-Length Eccentrics & Progressive Running',
        patientGoal: 'You feel ready to sprint — hold back just a little longer while we build long-length braking strength!',
        clinicianGoal: 'Build biceps femoris fascicle length via eccentric loading (Nordics, single-leg RDLs, sliders) and progress running speed methodically (50% -> 70% -> 85%).',
        allowed: 'Nordic hamstring lowers, Romanian deadlifts, progressive tempo runs up to 80–85% max speed.',
        avoid: 'Max-effort 100% sprints or explosive kicking before hitting eccentric & 85% run milestones.',
        criteria: 'Full pain-free Askling H-Test; eccentric strength LSI ≥ 85–90%; 85% max speed runs pain-free.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Top-Speed Sprinting & Full Match Return',
        clinicianTitle: 'High-Speed Running (>90% Max V) & Sport Clearance',
        patientGoal: 'Expose the hamstring to 95–100% sprinting in controlled training before returning to match play.',
        clinicianGoal: 'Mandatory high-speed running (>90–95% max velocity) exposure in training before full match clearance; continue 1–2x/wk Nordic maintenance.',
        allowed: 'Full sprinting, kicking, competitive match play.',
        avoid: 'Skipping weekly top-speed sprint exposure or Nordic maintenance during the season.',
        criteria: 'Pain-free 95–100% sprinting, Askling H-Test apprehension-free, strength LSI ≥ 90–95%.'
      }
    ],
    clinicianPearls: [
      'Always differentiate muscle-belly strain (4–8 wks) from proximal free-tendon or intramuscular tendon involvement (often 10–16+ wks!).',
      'Askling’s H-Test (rapid straight-leg kick) assesses both tissue readiness and psychological apprehension — any hesitation warrants more time.',
      'Re-injury risk is highest in the first 2 weeks after return to sport — never clear a runner/field athlete who hasn’t hit >90% max sprint speed in rehab.'
    ],
    redFlags: [
      'Severe bruising into the buttock/thigh with palpable defect or inability to walk (rule out proximal hamstring tendon avulsion — urgent ortho review).',
      'Pain primarily in the buttock with sitting and no acute "pop" (consider proximal hamstring tendinopathy or sciatic nerve referral).',
      'Calf swelling/warmth (screen for DVT if immobilized).'
    ]
  },
  {
    id: 'acl',
    name: 'ACL Reconstruction (Post-Op)',
    shortName: 'ACL Reconstruction',
    category: 'acute',
    region: 'Knee',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: {
      symptomatic: 8,
      conservative: 20,
      remodeling: 16
    },
    capacityAtPainFree: 40,
    relapseRiskLevel: 'Very High',
    taglinePatient: 'The knee feels "normal" around month 3 — but the new graft is actually weakest between months 2–4!',
    taglineClinician: 'Graft ligamentization takes 9–12+ months; returning to pivoting sport before 9 months increases re-tear risk dramatically.',
    analogyTitle: 'The Bridge Reconstruction Analogy',
    analogyPatient:
      'Around week 8–12, your knee swelling is gone and walking feels totally normal — like a new bridge with fresh pavement. Underneath, however, your body is still turning the tendon graft into a living ligament ("ligamentization"). Returning to pivoting sports before 9 months puts massive stress on an unfinished bridge.',
    whyConservativeClinician:
      'Every month return-to-sport is delayed up to 9 months reduces ACL re-injury rate by ~51% (Grindem et al.). Biological graft remodeling (necrosis -> revascularization -> ligamentization) reaches a mechanical nadir around 6–16 weeks — right when the patient feels great!',
    phases: [
      {
        name: 'Phase 1: Quiet Knee & Full Extension',
        patientTitle: 'Settling Swelling, Full Straightening & Quad Wake-Up',
        clinicianTitle: 'Effusion Control, 0° Extension & Quadriceps Reactivation',
        patientGoal: 'Get the knee completely straight, settle swelling, and walk smoothly without crutches.',
        clinicianGoal: 'Prioritize full terminal knee extension (0°), effusion grade 0–trace, strong quad activation (NMES if needed), and progressive closed-chain loading.',
        allowed: 'Heel props, quad sets, stationary bike, mini-squats, progressive weight-bearing per surgeon protocol.',
        avoid: 'Walking with a bent-knee limp, pivoting, uncontrolled impact, letting swelling spike.',
        criteria: 'Full symmetric extension (0°), flexion ≥ 120°, minimal/no effusion, normal gait.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Feels Like a Normal Knee — The Crucial Graft-Remodeling Window',
        clinicianTitle: 'Asymptomatic Vulnerability: Strength Symmetry & Graft Maturation',
        patientGoal: 'Your knee feels great for daily life, but the graft is still remodeling internally — focus on heavy strength, NOT pivoting!',
        clinicianGoal: 'Respect biological ligamentization while building quad & hamstring strength toward LSI ≥ 80–85%; introduce straight-line running only when strength & effusion criteria are met (~12–16+ wks).',
        allowed: 'Heavy gym strength (squats, leg press, leg extensions, RDLs), pool/bike, graded straight-line running once criteria met.',
        avoid: 'Early return to cutting/pivoting/contact sports, "just shooting around" on court.',
        criteria: 'Quad & hamstring LSI ≥ 80–85%, zero effusion after running, controlled single-leg squat.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Agility, Confidence & Criteria-Based Sport Return',
        clinicianTitle: 'Plyometrics, Reactive Agility & 9–12 Month RTS Battery',
        patientGoal: 'Pass objective strength, hop, and confidence tests before returning to competitive pivoting sports (typically 9–12+ months).',
        clinicianGoal: 'Multi-planar plyometrics, reactive agility, gradual return to unrestricted practice, and formal RTS testing battery (strength, hops, ACL-RSI).',
        allowed: 'Structured return to practice -> non-contact -> full competitive sport once criteria & time (≥ 9 mos) met.',
        avoid: 'Time-only clearance without objective strength/hop symmetry testing.',
        criteria: '≥ 9 months post-op + Quad/Hamstring LSI ≥ 90–95% + Hop battery LSI ≥ 90% + ACL-RSI ≥ 65–70.'
      }
    ],
    clinicianPearls: [
      'Criteria-based AND time-based: passing hop tests at 6 months does NOT mean the graft has finished biological ligamentization — wait at least 9 months for pivoting sports.',
      'Effusion is the knee’s "check engine light": if swelling increases 24 hours after a session, load was too high.',
      'Psychological readiness (ACL-RSI) is an independent predictor of re-injury — address kinesiophobia explicitly.'
    ],
    redFlags: [
      'Persistent fever, worsening redness, wound drainage, or severe increasing calf/knee swelling (rule out septic arthritis or DVT immediately).',
      'Failure to achieve full knee extension by 4–6 weeks (risk of arthrofibrosis / cyclops lesion).',
      'New giving-way episode with acute effusion.'
    ]
  },
  {
    id: 'lumbar_disc',
    name: 'Lumbar Disc Herniation / Radiculopathy',
    shortName: 'Lumbar Disc / Sciatica',
    category: 'neural',
    region: 'Lumbar Spine',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: {
      symptomatic: 8,
      conservative: 8,
      remodeling: 8
    },
    capacityAtPainFree: 58,
    relapseRiskLevel: 'Moderate-High',
    taglinePatient: 'Sharp leg/back pain often settles in 6–12 weeks — spine load confidence & endurance rebuild over months.',
    taglineClinician: 'High rate of spontaneous disc resorption (~60–70% over 3–12 mos); pain relief precedes lifting/flexion tolerance.',
    analogyTitle: 'The Bruised Nerve & Cushion Analogy',
    analogyPatient:
      'Think of a disc flare like a bruised cushion irritating a nearby nerve. Good news: your body naturally shrinks and heals most disc bulges over time! Even once the sharp leg pain settles, your back needs steady, gradual rebuilding of bending and lifting strength.',
    whyConservativeClinician:
      'Inflammatory chemical irritation of the nerve root subsides faster than annular healing and trunk/hip load tolerance. Avoid fear-avoidance ("never bend again") — instead use graded exposure to flexion and lifting during the conservative window.',
    phases: [
      {
        name: 'Phase 1: Calm the Nerve & Keep Moving',
        patientTitle: 'Settling Leg/Back Pain & Finding Relief Positions',
        clinicianTitle: 'Directional Preference, Walking & Neural Calming',
        patientGoal: 'Ease sharp leg/back symptoms with frequent gentle walks and relief positions — avoid bed rest.',
        clinicianGoal: 'Identify directional preference (centralization), encourage frequent short walks, gentle nerve glides if tolerated, and reassure on favorable natural history.',
        allowed: 'Short frequent walks, directional relief positions, gentle hip/core activation in neutral.',
        avoid: 'Prolonged slouched sitting, heavy morning bending/lifting right out of bed, prolonged bed rest.',
        criteria: 'Leg symptoms centralized or markedly reduced; sleeping comfortably; walking 20+ mins.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Leg Pain Settled — Rebuilding Bending & Lifting Trust',
        clinicianTitle: 'Asymptomatic Buffer: Graded Flexion & Trunk Endurance',
        patientGoal: 'Sharp pain has faded — now gradually re-train bending, hinging, and carrying so your back becomes resilient again.',
        clinicianGoal: 'Reintroduce graded spinal flexion, hip hinging, anti-rotation/trunk endurance (bird-dog, side plank, suitcase carry), and light deadlift patterns.',
        allowed: 'Graded gym strength, hip hinges, carries, progressive sitting/driving tolerance.',
        avoid: 'Jumping straight back to max deadlifts or 4 hours of nonstop heavy shoveling.',
        criteria: 'Comfortable forward bending without leg referral; strong trunk endurance; daily life unrestricted.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Confident Lifting, Sport & Flare-Up Resilience',
        clinicianTitle: 'Heavy Functional Loading & Self-Management Mastery',
        patientGoal: 'Return to heavy work, gym, or sport with confidence and a clear plan if mild stiffness ever returns.',
        clinicianGoal: 'Progress to sport/work-specific lifting, rotational power, and build an actionable flare-up plan (normalize minor transient stiffness).',
        allowed: 'Full gym training, running, manual work, full sport.',
        avoid: 'All-or-nothing boom-bust cycles (zero activity all week followed by extreme weekend exertion).',
        criteria: 'Full work/sport load tolerated; low fear-avoidance; confident self-management.'
      }
    ],
    clinicianPearls: [
      'Normalize disc healing: larger extrusions actually have HIGHER spontaneous resorption rates than small bulges (~70%+).',
      'Watch for Centralization (pain retreating from the foot/calf up toward the lower back) — it is a strong positive prognostic sign.',
      'Never tell a patient "your disc slipped out" or "never bend your spine again" — catastrophic language directly worsens long-term disability.'
    ],
    redFlags: [
      'Cauda Equina Syndrome (EMERGENCY): saddle anesthesia, new bladder/bowel incontinence or urinary retention, bilateral progressive leg weakness.',
      'Progressive motor deficit (e.g., worsening foot drop / myotomal weakness).',
      'History of malignancy, unexplained weight loss, fever/chills, or severe unremitting night pain.'
    ]
  }
];

/**
 * Compute adjusted recovery weeks based on pathology, continuum stage, and modifiers
 */
window.PhysioApp.calculateTrajectory = function (pathology, state) {
  const stage =
    pathology.supportsContinuum && state.stage && window.PhysioApp.CONTINUUM_STAGES[state.stage]
      ? window.PhysioApp.CONTINUUM_STAGES[state.stage]
      : null;

  const chronObj =
    window.PhysioApp.MODIFIERS.chronicity.find((m) => m.id === state.chronicity) ||
    window.PhysioApp.MODIFIERS.chronicity[1];
  const demandObj =
    window.PhysioApp.MODIFIERS.demand.find((m) => m.id === state.demand) ||
    window.PhysioApp.MODIFIERS.demand[1];

  let factorMult = 1.0;
  (state.factors || []).forEach((fId) => {
    const f = window.PhysioApp.MODIFIERS.factors.find((x) => x.id === fId);
    if (f) factorMult *= f.mult;
  });

  const stageSymp = stage ? stage.symptomaticMult : 1.0;
  const stageCons = stage ? stage.conservativeMult : 1.0;
  const stageRem = stage ? stage.remodelingMult : 1.0;

  // Chronicity affects all phases; demand mostly affects conservative & remodeling
  const sympWks = Math.max(
    1.5,
    Math.round(pathology.baseWeeks.symptomatic * stageSymp * chronObj.mult * Math.pow(factorMult, 0.7) * 2) / 2
  );
  const consWks = Math.max(
    2,
    Math.round(pathology.baseWeeks.conservative * stageCons * chronObj.mult * demandObj.mult * factorMult * 2) / 2
  );
  const remWks = Math.max(
    2,
    Math.round(pathology.baseWeeks.remodeling * stageRem * chronObj.mult * demandObj.mult * factorMult * 2) / 2
  );

  const totalWks = Math.round((sympWks + consWks + remWks) * 2) / 2;
  const consEndWks = Math.round((sympWks + consWks) * 2) / 2;

  // Capacity at pain-free point shifts slightly lower with degenerative/chronic/high demand
  let capAtPainFree = pathology.capacityAtPainFree;
  if (stage && stage.id === 'degenerative') capAtPainFree -= 6;
  if (stage && stage.id === 'reactive') capAtPainFree += 8;
  if (state.demand === 'high') capAtPainFree -= 5;
  capAtPainFree = Math.max(32, Math.min(72, capAtPainFree));

  return {
    sympWks,        // Phase 1 duration: 0 -> sympWks
    consWks,        // Phase 2 duration: sympWks -> consEndWks (asymptomatic but conservative!)
    remWks,         // Phase 3 duration: consEndWks -> totalWks
    consEndWks,
    totalWks,
    capAtPainFree,
    stage,
    chronObj,
    demandObj,
    factorMult
  };
};

/**
 * Sample Pain (0-100) and Tissue Capacity (0-100) at any week w
 */
window.PhysioApp.sampleWeekMetrics = function (w, traj) {
  const { sympWks, consEndWks, totalWks, capAtPainFree } = traj;
  const clampedW = Math.max(0, Math.min(totalWks, w));

  // Pain curve: starts ~78-85%, drops smoothly to ~10% by sympWks, then tapers to ~2-4%
  let pain;
  if (clampedW <= sympWks) {
    const t = clampedW / sympWks;
    // Smooth ease-out drop
    pain = 82 * Math.pow(1 - t, 1.65) + 10 * t;
  } else {
    const t = (clampedW - sympWks) / Math.max(1, totalWks - sympWks);
    pain = 10 * Math.pow(1 - t, 1.8) + 2;
  }

  // Tissue Capacity curve: starts ~25%, reaches capAtPainFree at sympWks, ~82% at consEndWks, 98% at totalWks
  let capacity;
  if (clampedW <= sympWks) {
    const t = clampedW / sympWks;
    capacity = 26 + (capAtPainFree - 26) * Math.pow(t, 0.95);
  } else if (clampedW <= consEndWks) {
    const t = (clampedW - sympWks) / Math.max(1, consEndWks - sympWks);
    capacity = capAtPainFree + (84 - capAtPainFree) * Math.pow(t, 0.9);
  } else {
    const t = (clampedW - consEndWks) / Math.max(1, totalWks - consEndWks);
    capacity = 84 + 14 * (1 - Math.pow(1 - t, 1.6));
  }

  // Boom-Bust Relapse model (if patient stops rehab & spikes load to ~88% right when pain fades!)
  let relapsePain = pain;
  let relapseCapacity = capacity;
  let boomLoad = null; // Applied activity load that shoots ABOVE tissue capacity!
  const spikeStart = sympWks + Math.min(0.8, traj.consWks * 0.15);
  if (clampedW > spikeStart) {
    const dt = clampedW - spikeStart;
    // Two classic Boom-Bust cycles:
    // Boom 1: patient jumps to ~88% activity load when tissue capacity is only ~54% -> sharp overload!
    const boom1 = 38 * Math.exp(-Math.pow((dt - 1.1) / 1.0, 2));
    // Bust 1: pain flares back up to ~68-78%, forcing rest -> tissue capacity dips/stalls
    const flare1 = 64 * Math.exp(-Math.pow((dt - 2.3) / 1.9, 2));
    // Boom 2 & Bust 2: feels okay again later, spikes again
    const boom2Center = Math.max(5.5, traj.consWks * 0.8 + 1.8);
    const flare2 = 46 * Math.exp(-Math.pow((dt - (boom2Center + 1.2)) / 2.2, 2));

    relapsePain = Math.min(86, pain + flare1 + flare2);
    // Tissue capacity dips during forced rest & stalls ~18-24% behind the guided conservative curve!
    const capPenalty = 18 * (1 - Math.exp(-dt / 2.0)) + 10 * Math.exp(-Math.pow((dt - 3.0) / 2.5, 2));
    relapseCapacity = Math.max(28, capacity - capPenalty);

    // Applied activity load spike (visibly crosses ABOVE the teal tissue capacity curve!)
    boomLoad = Math.min(94, Math.max(capAtPainFree + 2, capAtPainFree + boom1 * 0.95));
  }

  let phaseIndex = 0;
  let phaseLabel = 'Symptomatic Phase';
  if (clampedW > consEndWks) {
    phaseIndex = 2;
    phaseLabel = 'Remodeling & Peak Load';
  } else if (clampedW > sympWks) {
    phaseIndex = 1;
    phaseLabel = 'Asymptomatic — Stay Conservative!';
  }

  return {
    week: clampedW,
    pain: Math.round(pain),
    vas: (pain / 10).toFixed(1),
    capacity: Math.round(capacity),
    relapsePain: Math.round(relapsePain),
    relapseCapacity: Math.round(relapseCapacity),
    boomLoad: boomLoad !== null ? Math.round(boomLoad) : null,
    phaseIndex,
    phaseLabel
  };
};


/* ==========================================================================
   Extended Core Physio Library (+10 Everyday Clinic Pathologies = 20 Total)
   ========================================================================== */
window.PhysioApp.PATHOLOGIES.push(
  {
    id: 'insertional_achilles',
    name: 'Insertional Achilles Tendinopathy',
    shortName: 'Insertional Achilles',
    category: 'tendinopathy',
    region: 'Foot & Ankle',
    supportsContinuum: true,
    defaultStage: 'dysrepair',
    baseWeeks: { symptomatic: 8, conservative: 10, remodeling: 10 },
    capacityAtPainFree: 50,
    relapseRiskLevel: 'Very High',
    taglinePatient: 'Sore right on the back of the heel bone — heals well when you AVOID dropping the heel off a step!',
    taglineClinician: 'Compression-sensitive enthesopathy at the calcaneus: flat-ground HSR outperforms eccentric heel drops (avoid dorsiflexion compression).',
    analogyTitle: 'The Pinched Heel Cable Analogy',
    analogyPatient:
      'Where your Achilles attaches directly onto the heel bone, bending the ankle deeply pinches the tendon against the bone. Keeping exercises on flat ground (not off a step) lets the attachment heal cleanly.',
    whyConservativeClinician:
      'Insertional fibers experience combined tensile + compressive stress against the superior calcaneal tuberosity in dorsiflexion. Remodeling is slower than mid-portion Achilles; premature hills, stretching, or deep dorsiflexion triggers quick flares.',
    phases: [
      {
        name: 'Phase 1: De-compress & Calm',
        patientTitle: 'Taking Pressure Off the Heel Bone',
        clinicianTitle: 'Compression Reduction (Heel Lift) & Flat Isometrics',
        patientGoal: 'Ease heel-bone rubbing and morning pain using a small heel lift and flat-floor calf holds.',
        clinicianGoal: 'Insert 10–15 mm heel lift initially; remove calf stretching and step-drop eccentrics; start flat-floor isometric heel raises.',
        allowed: 'Flat-floor calf raises (never below neutral), cycling, heel lifts in shoes, soft-backed footwear.',
        avoid: 'Calf stretches, eccentric drops off a step, stiff shoe heel counters, uphill running.',
        criteria: 'Morning heel-bone stiffness < 15 mins; pain ≤ 2/10 during flat double-leg heel raises.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Walking Feels Fine — Build Flat-Ground Strength',
        clinicianTitle: 'Asymptomatic Buffer: Heavy Slow Resistance on Flat Ground',
        patientGoal: 'Daily walking feels good, but keep doing weighted flat-floor calf raises before adding hills or running.',
        clinicianGoal: 'Progress weighted single-leg flat-floor HSR (gastroc + soleus) up to 1.2x BW; gradually wean heel lift as dorsiflexion tolerance returns.',
        allowed: 'Weighted flat-floor single-leg heel raises, brisk flat walking, light flat walk-jog late in phase.',
        avoid: 'Sudden steep hills, barefoot flat sandals, aggressive ankle-dorsiflexion stretches.',
        criteria: '≥ 20–25 flat single-leg heel raises symmetrically; pain-free 20-min flat walk-jog.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Speed, Hills & Full Sport Return',
        clinicianTitle: 'Graded Dorsiflexion, Plyometrics & Hill Reintroduction',
        patientGoal: 'Gradually reintroduce springy running, hills, and sport while maintaining 2x/wk calf strength.',
        clinicianGoal: 'Progress pogo hops -> single-leg hops -> tempo runs -> gradual hills with 48–72h recovery spacing.',
        allowed: 'Full running, court/field sports, gradual hill exposure.',
        avoid: 'Back-to-back hill sprint sessions.',
        criteria: 'Symmetrical hop endurance; zero next-morning heel-bone flare.'
      }
    ],
    clinicianPearls: [
      'Classic beginner mistake: prescribing Alfredson eccentric heel drops off a step — that works for MID-PORTION Achilles, NOT Insertional!',
      'A temporary 10–15 mm silicone heel lift in both shoes instantly reduces calcaneal compression during Phase 1.',
      'Palpate carefully: tenderness right on the posterior calcaneus (< 2 cm from insertion) = Insertional.'
    ],
    redFlags: [
      'Bilateral enthesitis in a young adult with morning low-back stiffness or psoriasis (screen for spondyloarthropathy).',
      'Marked localized warmth, erythema, or fluctuant swelling (retrocalcaneal bursitis / infection).',
      'Sudden pop with loss of plantarflexion power (rupture).'
    ]
  },
  {
    id: 'golfers_elbow',
    name: 'Medial Epicondylalgia (Golfer’s Elbow)',
    shortName: 'Golfer’s Elbow',
    category: 'tendinopathy',
    region: 'Elbow & Forearm',
    supportsContinuum: true,
    defaultStage: 'dysrepair',
    baseWeeks: { symptomatic: 8, conservative: 8, remodeling: 8 },
    capacityAtPainFree: 55,
    relapseRiskLevel: 'High',
    taglinePatient: 'Inner elbow grip ache settles first — heavy pulling, climbing, and golf swings take months to rebuild.',
    taglineClinician: 'Flexor-pronator origin tendinopathy; always screen the ulnar nerve (cubital tunnel) alongside progressive wrist-flexion loading.',
    analogyTitle: 'The Climbing Cable Analogy',
    analogyPatient:
      'Your inner forearm tendon acts like a heavy cable whenever you pull, carry, or swing a club. Even once opening doors stops hurting, heavy pulling or golf requires extra weeks of slow strengthening.',
    whyConservativeClinician:
      'Common flexor origin shares slow collagen turnover with lateral epicondylalgia. Premature return to heavy pull-ups, climbing, or high-volume golf swings causes rapid relapse.',
    phases: [
      {
        name: 'Phase 1: Calm & Load-Manage',
        patientTitle: 'Settling Inner Elbow Ache & Tweaking Grip',
        clinicianTitle: 'Load Modification & Isometric Wrist Flexion/Pronation',
        patientGoal: 'Calm inner elbow sharp twinges by easing heavy pulling and starting gentle forearm holds.',
        clinicianGoal: 'Reduce provocative heavy finger flexion/pronation; initiate pain-free isometric wrist flexion & pronation + shoulder/scapular work.',
        allowed: 'Neutral-grip carrying, gentle isometric wrist flexions, lower-body & core training.',
        avoid: 'Heavy pull-ups/chin-ups, rock climbing crimps, full-power golf swings, aggressive stretching.',
        criteria: 'Pain-free daily gripping; pain ≤ 3/10 on light wrist flexion isometrics.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Daily Life Feels Good — Rebuilding Pull Strength',
        clinicianTitle: 'Asymptomatic Buffer: Slow Isotonic Flexor-Pronator HSR',
        patientGoal: 'Everyday carrying feels fine, but keep building forearm endurance before returning to heavy gym pulls or 18 holes.',
        clinicianGoal: 'Progress slow dumbbell wrist curls, pronation/supination hammer turns, and graded finger-flexor/grip loading.',
        allowed: 'Slow weighted wrist flexion, controlled cable rows, light chipping/putting.',
        avoid: 'Sudden 100-ball driving range sessions or max-effort pull-ups.',
        criteria: 'Pain-free grip ≥ 85–90% of opposite side; handles progressive slow wrist curls comfortably.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Full Golf, Climbing & Heavy Gym Return',
        clinicianTitle: 'High-Load Pulling & Sport-Specific Reintegration',
        patientGoal: 'Gradually build back to full rounds of golf, climbing, or heavy pulling with 1–2x/wk forearm maintenance.',
        clinicianGoal: 'Integrate compound pulling, graded swing/throw volume, and ongoing flexor-pronator maintenance.',
        allowed: 'Full sport & gym training on structured volume ramp.',
        avoid: 'Sudden spikes in driving range or climbing volume.',
        criteria: 'Symmetrical pain-free grip; zero next-day medial epicondyle ache.'
      }
    ],
    clinicianPearls: [
      'Always ask about pinky/ring finger tingling — up to 20–40% of medial elbow cases have co-existing ulnar nerve irritation.',
      'Train pronation (hammer turns) as well as wrist flexion — pronator teres is heavily involved.',
      'Avoid steroid injections near the medial epicondyle due to proximity to the ulnar nerve and poor 1-year outcomes.'
    ],
    redFlags: [
      'Numbness/tingling in the 4th and 5th fingers or intrinsic hand weakness (cubital tunnel / ulnar neuropathy).',
      'Acute pop during throwing with medial instability (UCL tear).',
      'Locked elbow or loss of passive extension.'
    ]
  },
  {
    id: 'proximal_hamstring',
    name: 'Proximal Hamstring Tendinopathy (PHT)',
    shortName: 'Proximal Hamstring',
    category: 'tendinopathy',
    region: 'Hip & Pelvis',
    supportsContinuum: true,
    defaultStage: 'dysrepair',
    baseWeeks: { symptomatic: 10, conservative: 10, remodeling: 12 },
    capacityAtPainFree: 50,
    relapseRiskLevel: 'Very High',
    taglinePatient: 'Deep sit-bone ache on hard chairs & hills — heals steadily once you stop deep hamstring stretching!',
    taglineClinician: 'Classic compression-driven high-hamstring tendinopathy at the ischial tuberosity; avoid deep hip flexion early and load in neutral.',
    analogyTitle: 'The Bent Corner Rope Analogy',
    analogyPatient:
      'Every time you sit on a hard chair or bend deeply to touch your toes, your upper hamstring tendon bends tightly around your sit-bone like a rope over a sharp ledge. Strengthening in straighter hip angles lets it rebuild smoothly.',
    whyConservativeClinician:
      'High hip flexion (>70–90°) compresses the proximal hamstring tendon against the ischial tuberosity. PHT is notoriously slow to remodel (4–9+ months); early stretching or hill sprinting causes immediate flares.',
    phases: [
      {
        name: 'Phase 1: De-compress & Load in Neutral',
        patientTitle: 'Calming Sit-Bone Ache & Straight-Hip Strength',
        clinicianTitle: 'Sitting Modification & Low-Flexion Isometric Loading',
        patientGoal: 'Ease buttock ache while sitting/driving and wake up the hamstring without deep bending.',
        clinicianGoal: 'Use cushioned/tilted seating, stop passive hamstring stretching & yoga forward folds; start supine bridges and prone isometric leg curls.',
        allowed: 'Flat walking, cushioned/standing desk breaks, supine bridges, prone hamstring curls.',
        avoid: 'Toe-touch hamstring stretches, deep lunges, long drives without breaks, uphill running.',
        criteria: 'Sitting 30+ mins comfortably; pain ≤ 3/10 on double-leg bridge.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Sitting Feels Better — Gradual Hip-Hinge Strengthening',
        clinicianTitle: 'Asymptomatic Buffer: Heavy Slow Bridges -> Graded Hip Flexion',
        patientGoal: 'Sitting and flat walking feel fine, but slowly build hip-hinge strength before sprinting or hills.',
        clinicianGoal: 'Progress single-leg bridges, Nordic lowers, and gradually deeper Romanian deadlifts (RDLs) as 24h tolerance allows.',
        allowed: 'Weighted single-leg bridges, partial-range -> full RDLs, easy flat jogging.',
        avoid: 'Sudden steep hills, max-speed sprinting, deep ballistic stretching.',
        criteria: 'Strong symmetrical single-leg bridge & RDL; zero next-day sit-bone flare after flat runs.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Hills, Speed & Full Sport Return',
        clinicianTitle: 'High-Speed Running, Deep Flexion & Energy Storage',
        patientGoal: 'Reintroduce faster running, hills, and full gym deadlifts/lunges with maintenance strength.',
        clinicianGoal: 'Graded sprint & hill ramp every 72h, full-depth lunges/RDLs, ongoing 2x/wk posterior-chain HSR.',
        allowed: 'Full running, hills, yoga/gym, competitive sport.',
        avoid: 'Jumping back to intense yoga forward-folds without progressive tolerance.',
        criteria: 'Full training & sitting tolerance with zero next-morning ischial stiffness.'
      }
    ],
    clinicianPearls: [
      'Biggest clinical win: tell the patient to STOP stretching their tight-feeling hamstring! That "tightness" is tendon irritability, and stretching compresses it.',
      'PHT sits right on the ischial tuberosity — distinguish it from gluteal tendinopathy (lateral trochanter) and sciatic nerve referral (radiates below knee).',
      'Expect a longer timeline than mid-belly hamstring strains: PHT commonly takes 4–8+ months for full hill/sprint capacity.'
    ],
    redFlags: [
      'Acute trauma with severe bruising and palpable defect (proximal avulsion — urgent ortho review).',
      'Pins/needles, numbness, or weakness radiating below the knee (lumbar/sciatic radiculopathy).',
      'Unexplained night pain or history of malignancy.'
    ]
  },
  {
    id: 'de_quervain',
    name: 'De Quervain’s Tenosynovitis (Thumb/Wrist)',
    shortName: 'De Quervain’s Wrist',
    category: 'tendinopathy',
    region: 'Wrist & Hand',
    supportsContinuum: true,
    defaultStage: 'reactive',
    baseWeeks: { symptomatic: 5, conservative: 6, remodeling: 6 },
    capacityAtPainFree: 58,
    relapseRiskLevel: 'High',
    taglinePatient: 'Sharp thumb-side wrist pain when lifting a baby or mug — settles nicely with smart thumb tweaks & gradual loading.',
    taglineClinician: '1st dorsal compartment (APL/EPB) tenosynovitis; short-term thumb spica splint + ergonomic scooping + graded loading beats rest alone.',
    analogyTitle: 'The Tight Tunnel Analogy',
    analogyPatient:
      'Your thumb tendons glide through a snug little tunnel on the side of your wrist. When irritated, the tunnel swells slightly — keeping your wrist straight while lifting lets the swelling calm down before we strengthen it.',
    whyConservativeClinician:
      'Friction and compressive shear inside the 1st extensor retinaculum drive reactive tenosynovitis. Once sharp Finkelstein pain settles, progressive radial-deviation and thumb-abduction loading prevents relapse when resuming lifting.',
    phases: [
      {
        name: 'Phase 1: Calm the Tunnel & Modify Lifting',
        patientTitle: 'Soothing Thumb-Side Wrist Pain',
        clinicianTitle: 'Relative Offloading (Thumb Spica) & Lifting Ergonomics',
        patientGoal: 'Take sharp friction off the thumb tendons by lifting with palms up/scooped rather than thumb-up.',
        clinicianGoal: 'Educate on neutral wrist lifting ("scooping" babies/objects), consider removable thumb spica splint for high-flare tasks, gentle pain-free glides.',
        allowed: 'Neutral-wrist scooping, gentle pain-free thumb glides, light isometric thumb holds.',
        avoid: 'Repetitive thumb texting/scrolling, wringing cloths, lifting heavy objects thumb-side up.',
        criteria: 'Night/rest ache resolved; Finkelstein irritability markedly reduced.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Daily Tasks Feel Fine — Rebuilding Wrist & Thumb Strength',
        clinicianTitle: 'Asymptomatic Buffer: Graded Radial Deviation & Thumb Loading',
        patientGoal: 'Lifting feels comfortable again — keep building wrist and thumb endurance for a few more weeks so it stays gone.',
        clinicianGoal: 'Wean splint; progress light dumbbell radial deviation, banded thumb extension/abduction, and graded gripping.',
        allowed: 'Light band thumb work, slow wrist hammer-curls, gradual return to gym/racquet grip.',
        avoid: 'Abruptly ditching ergonomic habits for marathon gardening or heavy kettlebells.',
        criteria: 'Pain-free lifting & pouring; symmetrical thumb/wrist endurance.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Full Lifting, Childcare & Sport Return',
        clinicianTitle: 'Full Functional & Sport Grip Resilience',
        patientGoal: 'Return to unrestricted gym, racquet sports, or work tasks with confident wrist stability.',
        clinicianGoal: 'Integrate compound gripping, sport-specific wrist loading, and simple load-management awareness.',
        allowed: 'Full gym, sport, work, and childcare demands.',
        avoid: 'Sudden repetitive thumb-overuse spikes without breaks.',
        criteria: 'Negative Finkelstein test; zero next-day radial styloid tenderness.'
      }
    ],
    clinicianPearls: [
      'New parents ("mommy thumb") improve dramatically just by switching from L-shaped thumb lifting to palm-up "scooping" under the baby’s bottom.',
      'Differentiate from CMC (thumb base) osteoarthritis: CMC OA sits more palmar/distal at the base of the thumb (positive grind test), whereas De Quervain’s sits over the radial styloid.',
      'Finkelstein/Eichhoff tests are sensitive — always compare gently to the uninjured wrist!'
    ],
    redFlags: [
      'Numbness/tingling over the back of the thumb/index webspace (Wartenberg’s / superficial radial nerve entrapment).',
      'History of fall onto outstretched hand with snuffbox tenderness (rule out scaphoid fracture!).',
      'Hot, red, swollen wrist with fever (septic tenosynovitis).'
    ]
  },
  {
    id: 'pfp',
    name: 'Patellofemoral Pain (Runner’s Knee)',
    shortName: 'Patellofemoral (PFP)',
    category: 'acute',
    region: 'Knee',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: { symptomatic: 6, conservative: 6, remodeling: 8 },
    capacityAtPainFree: 60,
    relapseRiskLevel: 'High',
    taglinePatient: 'Achy front knee on stairs, squats, or sitting — hip & thigh strengthening builds lasting knee resilience.',
    taglineClinician: 'Load-tolerance syndrome of the patellofemoral joint: combined hip + quadriceps strengthening is Grade A evidence; avoid "bone-on-bone" fear language.',
    analogyTitle: 'The Envelope of Function Analogy',
    analogyPatient:
      'Think of your kneecap joint like a budget: stairs, hills, and running spend from it, while thigh and hip strengthening grow your budget bigger. Even when stairs stop aching, keep growing that budget for 6 more weeks!',
    whyConservativeClinician:
      'PFP flares when patellofemoral joint reaction forces exceed current tissue envelope of function. Combined hip abductor/extensor + quadriceps strengthening reduces pain in 6 weeks, but expanding running/stair capacity takes 12–20 weeks.',
    phases: [
      {
        name: 'Phase 1: Calm the Joint & Build Base Strength',
        patientTitle: 'Settling Front-Knee Ache & Waking Up Hips/Quads',
        clinicianTitle: 'Load Management & Combined Hip + Low-Load Quad Activation',
        patientGoal: 'Ease stair and sitting ache while starting comfortable hip and thigh strengthening.',
        clinicianGoal: 'Temporarily trim provocative downhill/deep-squat volume; initiate hip abduction/external rotation + pain-guided quad loading (≤ 3/10); consider short-term taping/orthoses for analgesia.',
        allowed: 'Flat walking, cycling (higher seat), glute bridges, clamshells, shallow mini-squats.',
        avoid: 'Steep downhill running, deep weighted lunges if painful > 3/10, prolonged cramped sitting.',
        criteria: 'Stairs and sitting comfortable; tolerating shallow squats with pain ≤ 2/10.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Stairs Feel Great — Expanding Your Knee’s Capacity',
        clinicianTitle: 'Asymptomatic Buffer: Progressive Quad & Kinetic-Chain Loading',
        patientGoal: 'Daily stairs are comfortable now — keep building heavier leg strength so running and hills stay pain-free.',
        clinicianGoal: 'Progress split squats, step-downs, leg press, and knee extensions through deeper flexion angles + gradual cadence-cued running (+5–10% cadence reduces PFJ load!).',
        allowed: 'Progressive squats/step-downs, heavier gym strength, flat run-walk intervals.',
        avoid: 'Jumping straight back to steep trail descents or doubling weekly mileage.',
        criteria: 'Controlled pain-free single-leg step-down; symmetrical quad & hip strength.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Hills, Longer Runs & Full Sport Return',
        clinicianTitle: 'Impact, Downhill Exposure & Maintenance Strength',
        patientGoal: 'Return to full running mileage, hiking descents, and gym workouts with 2x/wk leg strength.',
        clinicianGoal: 'Graded downhill & plyometric exposure, full sport volume, ongoing hip/quad maintenance.',
        allowed: 'Full running, hiking, squats, and sport.',
        avoid: 'Stopping strength work completely once symptoms disappear.',
        criteria: 'Full training & stairs tolerated with zero next-day anterior knee ache.'
      }
    ],
    clinicianPearls: [
      'A simple +5% to +10% running cadence cue (shorter, lighter steps) immediately reduces patellofemoral joint stress by ~15–20%!',
      'Distinguish from Patellar Tendinopathy: PFP is diffuse/palm-sized around the patella and hates sitting ("movie sign"); Patellar Tendinopathy is 1-finger pinpoint at the inferior pole.',
      'Reassure patients that painless knee clicking/crepitus ("rice krispies") is normal and NOT a sign of damage.'
    ],
    redFlags: [
      'True mechanical locking or large acute joint effusion (meniscal/loose body).',
      'Giving way after a twisting trauma (ACL/patellar dislocation).',
      'Referred hip pain in adolescents (always screen hip ROM for SCFE!).'
    ]
  },
  {
    id: 'frozen_shoulder',
    name: 'Frozen Shoulder (Adhesive Capsulitis)',
    shortName: 'Frozen Shoulder',
    category: 'chronic',
    region: 'Shoulder',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: { symptomatic: 18, conservative: 24, remodeling: 20 },
    capacityAtPainFree: 45,
    relapseRiskLevel: 'Moderate',
    taglinePatient: 'A slow, self-limiting 12–18+ month journey (Freezing → Frozen → Thawing) — gentle pacing beats aggressive forcing!',
    taglineClinician: 'Capsular fibrosis causing severe loss of BOTH active & passive external rotation; respect irritability in Freezing phase, stretch gently once Frozen/Thawing.',
    analogyTitle: 'The Shrunk Sleeve Analogy',
    analogyPatient:
      'Imagine your shoulder joint is wrapped in a fabric sleeve that temporarily inflames and shrinks tight. Trying to rip it open while it is angry only makes it hurt more — soothing it first, then gently stretching once pain calms, brings your movement back.',
    whyConservativeClinician:
      'Natural history spans 12–24 months across Freezing (pain-dominant), Frozen (stiffness-dominant), and Thawing (gradual ROM recovery). Aggressive passive stretching during the high-irritability Freezing phase worsens pain without speeding ROM.',
    phases: [
      {
        name: 'Phase 1: Freezing (Pain-Dominant)',
        patientTitle: 'Calming Deep Ache & Protecting Sleep',
        clinicianTitle: 'Pain Modulation, Education & Irritability-Guided Motion',
        patientGoal: 'Settle sharp, deep night-time shoulder pain and keep gentle, comfortable movement going.',
        clinicianGoal: 'Educate on natural history; coordinate with GP on analgesia/intra-articular corticosteroid option if night pain is severe; gentle pendulums & pain-free assisted ROM only.',
        allowed: 'Gentle pendulums, pillow support for sleep, comfortable assisted stretches within tolerance, walking/cardio.',
        avoid: 'Aggressive forced stretching that triggers sharp hours-long throbbing.',
        criteria: 'Night pain and sharp end-range zingers calming down (transition into Frozen stage).'
      },
      {
        name: 'Phase 2: Frozen (Stiff — Stay Patient!)',
        patientTitle: 'Pain Is Calmer — Gently Regaining Reach',
        clinicianTitle: 'Capsular Mobility & Progressive Cuff/Scapular Strengthening',
        patientGoal: 'Deep pain has eased, leaving stiffness — steady, gentle daily stretching and light strengthening unlock the joint.',
        clinicianGoal: 'Introduce longer-duration gentle stretching (wand ER, towel behind back, wall slides) + isometric/band rotator cuff strength as irritability permits.',
        allowed: 'Daily gentle stretching (hold 20–30s, mild stretch only), light band strengthening, daily arm use.',
        avoid: 'Skipping consistency or expecting overnight ROM jumps.',
        criteria: 'Measurable steady gains in external rotation & elevation; pain minimal.'
      },
      {
        name: 'Phase 3: Thawing (Full Return)',
        patientTitle: 'Reclaiming Overhead Reach & Strength',
        clinicianTitle: 'End-Range Mobility & Full Overhead Conditioning',
        patientGoal: 'Gradually regain full overhead reach, behind-the-back dressing, and confident lifting strength.',
        clinicianGoal: 'Progress end-range stretching, overhead dumbbell/cable loading, and sport/work conditioning.',
        allowed: 'Full gym, swimming, overhead work, and sport.',
        avoid: 'Sudden heavy overhead spikes before full strength returns.',
        criteria: 'Functional/symmetrical ROM and comfortable overhead strength.'
      }
    ],
    clinicianPearls: [
      'Diagnostic hallmark: >50% loss of PASSIVE external rotation with the elbow at the side (rules out Rotator Cuff Tendinopathy in 5 seconds!).',
      'Strong association with diabetes and thyroid conditions — recovery may take slightly longer in diabetic patients.',
      'Reassurance is huge medicine here: tell patients clearly that Frozen Shoulder DOES thaw and recover — knowing the timeline relieves massive anxiety.'
    ],
    redFlags: [
      'History of major trauma/dislocation or seizure (rule out locked posterior shoulder dislocation with X-ray!).',
      'X-ray needed if > 50yo with severe passive loss to rule out advanced glenohumeral OA or avascular necrosis.',
      'Unexplained weight loss, fever, or history of cancer.'
    ]
  },
  {
    id: 'knee_oa',
    name: 'Knee Osteoarthritis (Flare & Load Rehab)',
    shortName: 'Knee Osteoarthritis',
    category: 'chronic',
    region: 'Knee',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: { symptomatic: 5, conservative: 7, remodeling: 12 },
    capacityAtPainFree: 62,
    relapseRiskLevel: 'Moderate',
    taglinePatient: 'Motion is lotion! Flares settle in weeks — 12+ weeks of leg strength makes knees feel dramatically better.',
    taglineClinician: 'Cartilage loves cyclical loading (GLA:D framework): structured neuromuscular & strength exercise outperforms rest and matches/beats many passive interventions.',
    analogyTitle: 'The Sponge & Lotion Analogy',
    analogyPatient:
      'Joint cartilage acts like a sponge — gentle, regular movement squeezes fresh nutrients in and flushes stiffness out! Even after a sore flare settles, keeping your leg muscles strong acts like built-in shock absorbers for your knee.',
    whyConservativeClinician:
      'OA symptoms fluctuate in flares (2–6 wks) rather than following a linear decline. X-ray grade correlates poorly with pain; 12–24 weeks of progressive quad/hip neuromuscular loading (2–3x/wk) builds durable joint load tolerance.',
    phases: [
      {
        name: 'Phase 1: Settle Flare & Keep Moving',
        patientTitle: 'Calming Stiffness & Gentle Daily Motion',
        clinicianTitle: 'Flare Calming, Cycling & Low-Irritability Quad/Hip Activation',
        patientGoal: 'Calm joint swelling/ache and keep the knee moving smoothly without aggravating it.',
        clinicianGoal: 'Reassure against "wear and tear" myths; use stationary cycling, pool walking, sit-to-stands, and gentle quad/glute strengthening (24h pain ≤ 4/10).',
        allowed: 'Stationary cycling, flat walking (paced), sit-to-stands, pool exercise, glute bridges.',
        avoid: 'Complete bed rest, sudden long hilly hikes during an active flare.',
        criteria: 'Morning stiffness < 30 mins; flare swelling settled; comfortable daily walking.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Knee Feels Calmer — Building Your Shock Absorbers',
        clinicianTitle: 'Asymptomatic Buffer: GLA:D Neuromuscular & Strength Block',
        patientGoal: 'The flare has calmed down — now complete a solid 6–8 week strengthening block so flares happen far less often.',
        clinicianGoal: 'Progress leg press, step-ups, terminal knee extensions, hip abductors, and balance 2–3x/wk for ≥ 12 weeks total.',
        allowed: 'Gym leg strengthening, progressive walking distance, gentle stairs/hills.',
        avoid: 'Quitting exercises the moment the flare settles.',
        criteria: 'Improved 30-second chair stand test; confident stairs & 30–45 min walks.'
      },
      {
        name: 'Phase 3: Long-Term Resilience',
        patientTitle: 'Active Lifestyle & Flare-Up Mastery',
        clinicianTitle: 'Ongoing Maintenance Strength & Self-Management',
        patientGoal: 'Enjoy hiking, cycling, travel, or golf while keeping 2 weekly strength sessions as knee insurance.',
        clinicianGoal: 'Transition to sustainable 2x/wk strength + aerobic habit with an empowering flare-up action plan.',
        allowed: 'Full desired lifestyle activities with smart pacing.',
        avoid: 'Long stretches of total inactivity followed by sudden extreme exertion.',
        criteria: 'High confidence, strong leg endurance, independent flare management.'
      }
    ],
    clinicianPearls: [
      'Avoid saying "bone on bone" or "worn out" — evidence shows catastrophic imaging language increases pain and drives unnecessary fear of movement.',
      'Reassure patients that mild discomfort during exercise (up to 4–5/10) that settles within 24 hours does NOT damage cartilage.',
      'Track objective function with the 30-Second Chair Stand Test and 40m Fast-Paced Walk Test.'
    ],
    redFlags: [
      'Hot, acutely swollen, red knee with fever (rule out septic arthritis / gout immediately).',
      'True mechanical locking (inability to straighten knee).',
      'Severe unremitting night pain or calf swelling/warmth (DVT).'
    ]
  },
  {
    id: 'calf_strain',
    name: 'Calf Muscle Strain (Gastroc / Soleus Gr II)',
    shortName: 'Calf Strain (Gr II)',
    category: 'acute',
    region: 'Foot & Ankle',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: { symptomatic: 2.5, conservative: 3.5, remodeling: 3 },
    capacityAtPainFree: 58,
    relapseRiskLevel: 'Very High',
    taglinePatient: 'Walking feels normal fast (2–3 wks), but sprinting & push-off power need 6–9 weeks to avoid re-tearing.',
    taglineClinician: 'Differentiate sudden medial gastroc ("tennis leg") vs insidious soleus strain; bent-knee soleus loading is essential before running.',
    analogyTitle: 'The Car Tire Patch Analogy',
    analogyPatient:
      'A patched calf muscle handles slow cruising (walking) within 2 weeks, but highway speeds (running and pushing off hard) put 6–8x your bodyweight through it — rushing back too soon causes instant re-pulls.',
    whyConservativeClinician:
      'Calf re-injury rates are high (~20–30%), especially in athletes > 35yo or when soleus endurance is neglected. Both straight-knee (gastroc) and bent-knee (soleus) strength plus plyometrics must be cleared.',
    phases: [
      {
        name: 'Phase 1: Protect & Restore Smooth Gait',
        patientTitle: 'Settling the Pull & Walking Without a Limp',
        clinicianTitle: 'Early Protected Loading, Heel Lift & Isometric Activation',
        patientGoal: 'Walk smoothly without limping and start gentle calf contractions to align healing muscle fibers.',
        clinicianGoal: 'Temporary heel lift if limping; early pain-guided isometric plantarflexion (straight & bent knee), gentle ankle ROM, stationary bike.',
        allowed: 'Heel-lifted walking, gentle ankle pumps, light isometric calf holds, cycling.',
        avoid: 'Aggressive calf stretching in week 1, hopping, testing a sprint.',
        criteria: 'Pain-free normal walking without heel lift; comfortable double-leg heel raises.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Walking Feels 100% — Building Push-Off Strength',
        clinicianTitle: 'Asymptomatic Buffer: Straight & Bent-Knee Heavy Calf Loading',
        patientGoal: 'You feel totally fine walking around — hold off on full running while we rebuild single-leg calf power!',
        clinicianGoal: 'Build single-leg standing (gastroc) & seated (soleus) calf strength + endurance; initiate straight-line walk-jog late in phase.',
        allowed: 'Single-leg standing & seated calf raises, brisk walking, light straight-line jog-walk.',
        avoid: 'Explosive court sprints, back-to-back running days.',
        criteria: '≥ 25 single-leg heel raises (LSI ≥ 90%) + strong seated soleus strength + pain-free 15-min jog.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Sprinting, Hopping & Full Sport Return',
        clinicianTitle: 'Plyometrics, Acceleration & Sport Clearance',
        patientGoal: 'Reintroduce springy hopping, fast push-offs, and full court/field speed safely.',
        clinicianGoal: 'Pogo hops -> single-leg hops -> progressive acceleration sprints -> full sport; keep 2x/wk calf strength.',
        allowed: 'Full running, tennis/soccer/basketball, sprinting.',
        avoid: 'Returning to explosive match play without clearing single-leg hopping.',
        criteria: 'LSI ≥ 90% on single-leg hop tests; pain-free 95% sprint accelerations.'
      }
    ],
    clinicianPearls: [
      'Sudden sharp "kicked in the calf" feeling = usually Medial Gastrocnemius; gradual deep lower-calf tightness that keeps tightening = usually Soleus!',
      'NEVER forget seated (bent-knee) calf strengthening: the soleus is the #1 workhorse of distance running.',
      'Always screen for DVT (calf warmth, diffuse swelling, recent travel/immobility) if mechanism of injury is vague.'
    ],
    redFlags: [
      'Unexplained calf swelling, warmth, redness, or pitting edema without clear sports tear (RULE OUT DVT immediately!).',
      'Positive Thompson squeeze test or palpable gap above heel (Achilles rupture).',
      'Severe tightness with numbness/tingling in foot (compartment syndrome).'
    ]
  },
  {
    id: 'shin_splints',
    name: 'Medial Tibial Stress Syndrome (Shin Splints)',
    shortName: 'Shin Splints (MTSS)',
    category: 'acute',
    region: 'Foot & Ankle',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: { symptomatic: 4, conservative: 6, remodeling: 6 },
    capacityAtPainFree: 52,
    relapseRiskLevel: 'Very High',
    taglinePatient: 'Shin ache settles in a few weeks — stay conservative so it doesn’t turn into a bone stress fracture!',
    taglineClinician: 'Bone-stress continuum (MTSS -> tibial stress fracture): diffuse >5 cm posteromedial border tenderness; bone remodeling lags weeks behind pain relief.',
    analogyTitle: 'The Bone Scaffolding Analogy',
    analogyPatient:
      'When your shin bone gets overloaded from a jump in running, it enters a temporary "remodeling" phase where it clears old bone before laying down stronger new bone. Rushing back to high mileage the week pain fades risks turning a mild shin ache into a full stress fracture.',
    whyConservativeClinician:
      'Bone resorption precedes new osteoblastic formation by 3–6+ weeks. Jumping back to full running volume as soon as walking/hopping feels comfortable is the classic pathway from MTSS to a tibial stress fracture.',
    phases: [
      {
        name: 'Phase 1: Calm Bone Stress & Cross-Train',
        patientTitle: 'Letting the Shin Calm Down While Staying Fit',
        clinicianTitle: 'Impact Deloading, Cross-Training & Calf/Soleus Base',
        patientGoal: 'Ease inner-shin tenderness by pausing impact running while keeping fitness high on bike/pool.',
        clinicianGoal: 'Deload running impact until pain-free daily walking & hop test; maintain cardio (cycling/swimming/elliptical) and start soleus/gastroc + hip strengthening.',
        allowed: 'Cycling, swimming, elliptical, upper-body/core gym, seated & standing calf raises.',
        avoid: 'Pushing through shin pain while running, hard-surface plyometrics.',
        criteria: 'Zero pain with daily walking and 10 pain-free single-leg hops on the spot.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Walking & Hopping Feel Fine — Gradual Return to Run',
        clinicianTitle: 'Asymptomatic Buffer: Walk-Jog Progression & Bone Loading',
        patientGoal: 'Your shin feels fine now — ease back with alternate-day walk-jog intervals so the bone hardens properly.',
        clinicianGoal: 'Start every-second-day walk-jog progression (respecting 48h bone adaptation window); consider +5–10% cadence cue and heavy soleus strengthening.',
        allowed: 'Alternate-day walk-jog intervals, heavy calf/hip strength, cushioned running shoes.',
        avoid: 'Back-to-back running days, sudden weekly mileage spikes (>10%), racing too early.',
        criteria: '20–30 min continuous pain-free run on alternate days with zero next-morning shin tenderness.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Full Mileage, Speed & Race Prep',
        clinicianTitle: 'Full Volume Build & Stress-Fracture Prevention',
        patientGoal: 'Build smoothly back to full running mileage and speed while fueling well and keeping calf strength.',
        clinicianGoal: 'Gradual volume/intensity build (never increase both in same week), screen RED-S/energy availability, maintain 2x/wk calf/soleus strength.',
        allowed: 'Full running volume, tempo runs, full sport.',
        avoid: 'Under-fueling, worn-out shoes, or sudden track-spike workouts.',
        criteria: 'Full target mileage tolerated with zero posteromedial tibial tenderness.'
      }
    ],
    clinicianPearls: [
      'Palpation rule: Diffuse tenderness > 5 cm along the posteromedial tibial border = MTSS; Focal pinpoint tenderness (< 2–3 cm) + pain on single-leg hop + night ache = suspect Tibial Stress Fracture!',
      'Always screen for RED-S (Relative Energy Deficiency in Sport — low energy intake, menstrual changes, poor sleep) in recurrent bone stress injuries.',
      'Heavy soleus strengthening acts as a key shock absorber that reduces tibial bending forces during running.'
    ],
    redFlags: [
      'Focal pinpoint bony tenderness (< 2–3 cm), pain with normal walking, or night pain (rule out Tibial Stress Fracture — MRI/medical review).',
      'Anterior tibial cortex pain ("dreaded black line" — high-risk stress fracture!).',
      'Tight bursting shin pressure with foot numbness during running (chronic exertional compartment syndrome).'
    ]
  },
  {
    id: 'cervical_radic',
    name: 'Cervical Radiculopathy / Acute Neck Flare',
    shortName: 'Neck / Cervical Nerve',
    category: 'neural',
    region: 'Cervical Spine',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: { symptomatic: 6, conservative: 6, remodeling: 8 },
    capacityAtPainFree: 58,
    relapseRiskLevel: 'Moderate',
    taglinePatient: 'Sharp neck/shoulder-blade/arm pain usually settles well in 6–12 weeks — neck & upper-back strength keeps it away.',
    taglineClinician: 'Favorable natural history (~80–90% improve conservatively); prioritize arm-symptom centralization, thoracic mobility, and deep neck flexor/scapular endurance.',
    analogyTitle: 'The Irritated Phone Cable Analogy',
    analogyPatient:
      'A pinched neck nerve is like a temporarily irritated phone cable sending tingles or aches down toward your shoulder blade or arm. Good news: most settle naturally without surgery — gentle movement and upper-back strength give the nerve space and long-term support.',
    whyConservativeClinician:
      'Acute chemical inflammation around the cervical nerve root (C5–C7 most common) resolves faster than deep neck flexor endurance and sustained desk/overhead load tolerance. Monitor neurological signs (myotomes/reflexes) closely.',
    phases: [
      {
        name: 'Phase 1: Calm the Nerve & Ease Arm Symptoms',
        patientTitle: 'Settling Neck & Arm Pain',
        clinicianTitle: 'Neural Calming, Unloading Positions & Gentle Mobility',
        patientGoal: 'Ease sharp shoulder-blade/arm zingers with relief positions, supportive pillow setup, and gentle motion.',
        clinicianGoal: 'Find unloading positions (resting hand on head / Bakody sign, gentle cervical retraction), thoracic extension, gentle nerve sliders (not tensioners!), and reassurance.',
        allowed: 'Short frequent walks, ergonomic screen height, gentle chin-tucks, gentle thoracic mobility.',
        avoid: 'Prolonged looking down at phone/laptop, aggressive neck cracking/stretching into arm pain.',
        criteria: 'Arm symptoms centralizing up toward neck/shoulder blade; sleeping comfortably.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Arm Pain Settled — Rebuilding Neck & Upper-Back Strength',
        clinicianTitle: 'Asymptomatic Buffer: Deep Neck Flexor & Scapular Endurance',
        patientGoal: 'Sharp pain has calmed down — now build deep neck and shoulder-blade strength so long workdays stay comfortable.',
        clinicianGoal: 'Progress deep neck flexor endurance, scapular retraction/upward rotation, rows, and graded desk/driving tolerance.',
        allowed: 'Banded rows, face pulls, deep neck flexor holds, progressive gym training.',
        avoid: 'Jumping straight back to heavy shrugs, overhead presses, or 8-hour hunched laptop marathons.',
        criteria: 'Full comfortable cervical rotation; strong scapular & neck endurance.'
      },
      {
        name: 'Phase 3: Remodeling & Return to Peak Load',
        patientTitle: 'Confident Gym, Desk & Sport Return',
        clinicianTitle: 'Full Functional Loading & Posture-Variety Habits',
        patientGoal: 'Return to full gym lifting, swimming, or workdays with simple movement-break habits.',
        clinicianGoal: 'Integrate overhead & compound gym loading, sport-specific neck control, and empowering flare-up self-care.',
        allowed: 'Full gym, sport, driving, and work.',
        avoid: 'Static unchanging postures for hours without movement breaks.',
        criteria: 'Full work/sport load tolerated with zero radicular return.'
      }
    ],
    clinicianPearls: [
      'Wainner’s Clinical Prediction Rule for Cervical Radiculopathy: Spurling’s test, ULNT1, Cervical Distraction (relief!), and < 60° ipsilateral cervical rotation.',
      'Always test myotomes (C5 deltoid, C6 biceps/wrist ext, C7 triceps) and reflexes at baseline so you can track whether strength is improving or worsening.',
      'Thoracic spine mobility + scapular strengthening often relieve massive load from an irritable lower cervical spine.'
    ],
    redFlags: [
      'Cervical Myelopathy signs (URGENT): clumsy hands (dropping mugs/buttons), gait unsteadiness, bilateral hand numbness, or hyperreflexia/Babinski.',
      'Progressive worsening arm/hand motor weakness.',
      '5Ds & 3Ns (dizziness, diplopia, dysarthria, dysphagia, drop attacks, nausea, nystagmus, facial numbness) or major trauma.'
    ]
  }
);


/* ==========================================================================
   Neural, Chronic & Vascular (Physio Scope of Practice) — 24 Total Pathologies
   ========================================================================== */
window.PhysioApp.PATHOLOGIES.push(
  {
    id: 'carpal_tunnel',
    name: 'Carpal Tunnel Syndrome (Median Nerve)',
    shortName: 'Carpal Tunnel (Neural)',
    category: 'neural',
    region: 'Wrist & Hand',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: { symptomatic: 6, conservative: 6, remodeling: 8 },
    capacityAtPainFree: 60,
    relapseRiskLevel: 'Moderate-High',
    taglinePatient: 'Night-time thumb/index/middle finger tingling settles first — wrist nerve resilience takes a few more weeks.',
    taglineClinician: 'Median nerve compression in the carpal tunnel: neutral night splinting + tendon/nerve glides + ergonomic load modification are first-line for mild-moderate CTS.',
    analogyTitle: 'The Crowded Subway Tunnel Analogy',
    analogyPatient:
      'Your median nerve shares a narrow wrist tunnel with nine finger tendons. Sleeping with your wrist curled bends the tunnel and squeezes the nerve — keeping your wrist straight at night gives the nerve breathing room to calm down.',
    whyConservativeClinician:
      'Nocturnal neutral wrist splinting relieves intraneural edema and paresthesia within 4–6 weeks, but returning immediately to prolonged vibrating tools or sustained wrist flexion without ergonomic & tendon-gliding habits invites relapse.',
    phases: [
      {
        name: 'Phase 1: Unload the Tunnel & Calm Night Tingling',
        patientTitle: 'Stopping Night-Time Hand Numbness',
        clinicianTitle: 'Neutral Night Splinting & Gentle Tendon/Nerve Glides',
        patientGoal: 'Keep your wrist straight overnight so you sleep through without waking to shake out your hand.',
        clinicianGoal: 'Fit neutral (0°) nocturnal wrist splint; educate on avoiding sustained wrist flexion/gripping; start gentle pain-free median nerve sliders & tendon glides.',
        allowed: 'Neutral night splint, gentle finger tendon glides, ergonomic keyboard/mouse setup.',
        avoid: 'Sleeping with wrists curled under chin, prolonged tight gripping or vibrating power tools.',
        criteria: 'Sleeping through the night without waking to shake hand; daytime tingling markedly reduced.'
      },
      {
        name: 'Phase 2: Asymptomatic — Stay Conservative!',
        patientTitle: 'Hands Feel Clear — Keep Good Wrist Habits',
        clinicianTitle: 'Asymptomatic Buffer: Ergonomic Endurance & Graded Gripping',
        patientGoal: 'Tingling has settled — keep wearing your night splint a few more weeks while gradually building typing and gripping stamina.',
        clinicianGoal: 'Continue night splinting 4–6 more weeks; progress gentle forearm/grip endurance and structured micro-breaks during repetitive hand work.',
        allowed: 'Graded return to desk work, cycling (padded gloves), light gym gripping.',
        avoid: 'Abruptly stopping night splinting the very first week symptoms vanish.',
        criteria: 'Negative/minimal Phalen’s provocation; full workday tolerated with zero numbness.'
      },
      {
        name: 'Phase 3: Long-Term Nerve Resilience',
        patientTitle: 'Full Work, Gym & Everyday Confidence',
        clinicianTitle: 'Sustained Load Tolerance & Flare Prevention',
        patientGoal: 'Return to unrestricted work and hobbies while keeping neutral wrist habits.',
        clinicianGoal: 'Wean splint gradually; maintain ergonomic pacing and monitor for any sensory/thenar changes.',
        allowed: 'Full work, gym, cycling, and hobbies.',
        avoid: 'Ignoring returning night numbness (early splinting stops progression).',
        criteria: 'Sustained symptom-free function and intact thumb/grip strength.'
      }
    ],
    clinicianPearls: [
      'Classic sensory map: palmar thumb, index, middle, and radial half of ring finger (spares the pinky — pinky tingling = Ulnar Nerve!).',
      'Always check thenar eminence (base of thumb) bulk and thumb abduction strength — constant numbness or thenar wasting warrants prompt surgical/nerve-conduction referral.',
      'Use gentle nerve SLIDERS, never aggressive nerve tensioners, in irritable carpal tunnel.'
    ],
    redFlags: [
      'Visible wasting (atrophy) of the thumb pad (thenar eminence) or progressive thumb weakness (prompt surgical review).',
      'Constant unremitting numbness (loss of 2-point discrimination).',
      'Bilateral hand clumsiness + gait unsteadiness (screen cervical myelopathy!).'
    ]
  },
  {
    id: 'chronic_lbp',
    name: 'Persistent / Chronic Low Back Pain (Nociplastic)',
    shortName: 'Chronic Low Back Pain',
    category: 'chronic',
    region: 'Lumbar Spine',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: { symptomatic: 8, conservative: 10, remodeling: 12 },
    capacityAtPainFree: 64,
    relapseRiskLevel: 'Moderate',
    taglinePatient: 'Persistent pain is like an over-protective alarm system — steady, graded movement retrains your back to feel safe and strong.',
    taglineClinician: 'Biopsychosocial / nociplastic persistent pain: pain ≠ tissue damage. Graded exposure, Cognitive Functional Therapy (CFT) principles, sleep/stress pacing, and strength rebuild confidence.',
    analogyTitle: 'The Sensitive Car Alarm Analogy',
    analogyPatient:
      'When back pain sticks around for months, your body’s protective alarm system turns up its sensitivity — like a car alarm going off when a leaf lands on the hood. Safe, gradual movement and strengthening gently turn that alarm volume back down.',
    whyConservativeClinician:
      'In persistent LBP (> 3–6 mos), central sensitization and fear-avoidance dominate over structural pathology. Pacing (avoiding boom-bust cycles) and graded exposure to feared movements (bending, lifting) over 12–24+ weeks drive durable functional gains.',
    phases: [
      {
        name: 'Phase 1: Turn Down the Alarm & Pace',
        patientTitle: 'Understanding Pain & Finding Your Safe Baseline',
        clinicianTitle: 'Pain Neuroscience Education, Pacing & Feared-Movement Baseline',
        patientGoal: 'Break the boom-bust cycle by doing small, enjoyable daily movement that feels safe and repeatable.',
        clinicianGoal: 'Validate pain experience; de-threaten MRI findings ("age-normal changes"); establish a flare-safe daily walking/movement baseline and address sleep/stress.',
        allowed: 'Daily paced walking, gentle relaxed breathing + pelvic/lumbar mobility, enjoyable low-stress activity.',
        avoid: 'Pushing until exhausted on "good days" then crashing for 3 days (boom-bust trap).',
        criteria: 'Consistent daily movement routine; reduced fear of gentle bending; steadier weekly flare pattern.'
      },
      {
        name: 'Phase 2: Rebuilding Trust — Stay Steady!',
        patientTitle: 'Moving Easier — Gradually Re-Training Bending & Lifting',
        clinicianTitle: 'Graded Exposure & Progressive Trunk/Lower-Body Strength',
        patientGoal: 'Daily life feels steadier — now gently practice bending, carrying, and strengthening without bracing stiffly.',
        clinicianGoal: 'Graded exposure to relaxed flexion, hip hinging, carrying, and progressive gym strength (2–3x/wk) while keeping a calm, relaxed breathing pattern.',
        allowed: 'Relaxed bending practice, goblet squats, light deadlifts, suitcase carries, swimming/cycling.',
        avoid: 'Treating a brief 24-hour flare as "re-injury" (normalize minor fluctuations).',
        criteria: 'Comfortable relaxed forward bending; measurable strength & walking gains; lower fear-avoidance.'
      },
      {
        name: 'Phase 3: Long-Term Confidence & Autonomy',
        patientTitle: 'Living Fully Without Back Fear',
        clinicianTitle: 'Full Functional Participation & Self-Management Mastery',
        patientGoal: 'Return to work, travel, gardening, and gym with full trust in your spine and a calm flare-up toolkit.',
        clinicianGoal: 'Support patient autonomy, meaningful life goals, ongoing enjoyable exercise, and resilient flare-up planning.',
        allowed: 'All valued life, work, and sport activities.',
        avoid: 'Returning to rigid bracing or avoiding normal spinal movement.',
        criteria: 'High self-efficacy and independent management of occasional transient stiffness.'
      }
    ],
    clinicianPearls: [
      'Normalize MRI findings: disc bulges and degeneration appear in >50% of pain-free 40-year-olds and >80% of pain-free 60-year-olds!',
      'Watch for "protective guarding" (holding breath, rigid trunk bracing during simple bending) — coaching relaxed breathing + relaxed movement often cuts pain immediately.',
      'Focus goals on valued FUNCTION (playing with kids, walking 45 mins, sleeping well) rather than chasing a 0/10 pain score.'
    ],
    redFlags: [
      'Cauda Equina signs (saddle numbness, bladder/bowel changes, bilateral leg weakness) — EMERGENCY.',
      'History of cancer, unexplained weight loss, fever/night sweats, or major trauma/osteoporosis.',
      'Progressive neurological deficit (worsening foot drop or myotomal weakness).'
    ]
  },
  {
    id: 'pad_claudication',
    name: 'Peripheral Artery Disease (PAD · Claudication)',
    shortName: 'PAD / Claudication (Vasc)',
    category: 'vascular',
    region: 'Foot & Ankle',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: { symptomatic: 8, conservative: 8, remodeling: 12 },
    capacityAtPainFree: 65,
    relapseRiskLevel: 'Moderate',
    taglinePatient: 'Calf cramping on walks that eases in 2–5 mins of rest — supervised walking literally grows new blood vessels!',
    taglineClinician: 'Grade A physio scope: Supervised Exercise Therapy (SET) walking to moderate claudication pain (3–4/5) + rest intervals builds collateral vessels & doubles walking distance over 12–24 wks.',
    analogyTitle: 'The Side-Street Bypass Analogy',
    analogyPatient:
      'When a main leg artery narrows, walking makes your calf muscles crave extra oxygen. Regular interval walking sends a signal to your body to open up tiny natural "side-street" bypass vessels — doubling how far you can walk without surgery!',
    whyConservativeClinician:
      'Supervised interval walking (30–45 mins, 3x/wk for ≥ 12 weeks) stimulates arteriogenesis, endothelial function, and muscle oxidative capacity. Unlike tendon rehab, walking INTO moderate claudication discomfort (then resting until it clears) is the exact stimulus needed.',
    phases: [
      {
        name: 'Phase 1: Baseline & Supervised Interval Walking',
        patientTitle: 'Starting Walk-Rest Intervals Safely',
        clinicianTitle: 'Medical Clearance, Foot Check & Walk-to-Moderate-Claudication Intervals',
        patientGoal: 'Walk until calf cramping reaches moderate discomfort, pause 2–5 mins until it completely clears, then repeat!',
        clinicianGoal: 'Confirm GP/vascular diagnosis (ABI < 0.90) & skin/foot check; start 3x/wk interval walking (30 mins total including rest breaks) + gentle calf/leg strength.',
        allowed: 'Interval walking (walk to 3–4/5 cramp -> rest until 0/5 -> repeat), cycling, foot hygiene checks.',
        avoid: 'Walking barefoot (risk of foot ulcers), smoking (dramatically blocks collateral vessel growth).',
        criteria: 'Completing 30 mins of interval walking 3x/wk safely with intact foot skin.'
      },
      {
        name: 'Phase 2: Building Collateral Circulation (Wks 8–16)',
        patientTitle: 'Walking Further Before Cramping Starts',
        clinicianTitle: 'Progressive Volume & Grade (45–50 min SET Block)',
        patientGoal: 'Notice you can walk further before cramping kicks in — keep your 3x/wk walking routine steady to lock in new circulation!',
        clinicianGoal: 'Progress session duration toward 45–50 mins and gently increase walking speed/incline so moderate claudication still occurs around 5–8 mins.',
        allowed: 'Longer interval walks, brisk pacing, progressive lower-body resistance training 2x/wk.',
        avoid: 'Stopping walking once daily errands feel easier — collateral gains fade if you stop!',
        criteria: '50–100%+ increase in pain-free & maximal walking distance (6-Minute Walk Test).'
      },
      {
        name: 'Phase 3: Long-Term Vascular Fitness',
        patientTitle: 'Active Daily Walking & Lifelong Circulation',
        clinicianTitle: 'Home Maintenance Walking & Cardiovascular Risk Support',
        patientGoal: 'Enjoy longer walks, travel, and active daily life by keeping 3–4 weekly brisk walks as your permanent habit.',
        clinicianGoal: 'Transition to sustainable independent walking + strength program with periodic GP/podiatry foot checks.',
        allowed: 'Brisk walking, cycling, hiking, gym strength.',
        avoid: 'Ignoring new foot sores, rest pain at night, or sudden cold/pale toes.',
        criteria: 'Sustained functional walking independence and healthy foot skin.'
      }
    ],
    clinicianPearls: [
      'Key clinical distinction: Vascular Claudication (PAD) eases within 2–5 minutes of simply STANDING STILL; Neurogenic Claudication (Lumbar Spinal Stenosis) requires SITTING or leaning forward (shopping-cart sign) to ease!',
      'Always inspect the feet & shoes in PAD patients (especially if diabetic) — small blisters can turn into non-healing arterial ulcers.',
      'Supervised walking therapy has Grade A evidence matching or rivaling endovascular stenting for intermittent claudication — huge physio win!'
    ],
    redFlags: [
      'Critical Limb Ischemia (URGENT VASCULAR REFERRAL): rest pain in the foot/toes at night (relieved only by dangling leg over bed), non-healing foot ulcers, or gangrene.',
      'Acute Limb Ischemia (EMERGENCY — 6 Ps): sudden severe Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Poikilothermia (cold limb).',
      'Chest pain, severe shortness of breath, or dizziness during walking (cardiac screen).'
    ]
  },
  {
    id: 'venous_insufficiency',
    name: 'Chronic Venous Insufficiency / Post-DVT Rehab',
    shortName: 'Venous / Calf-Pump (Vasc)',
    category: 'vascular',
    region: 'Foot & Ankle',
    supportsContinuum: false,
    defaultStage: null,
    baseWeeks: { symptomatic: 4, conservative: 8, remodeling: 8 },
    capacityAtPainFree: 65,
    relapseRiskLevel: 'Moderate',
    taglinePatient: 'Heavy, aching, swollen lower legs by evening — your calf muscle is your "second heart" that pumps fluid back up!',
    taglineClinician: 'Physio scope (post-medical clearance): structured calf-muscle pump strengthening, ankle ROM, walking, and compression-guided pacing reduce edema & prevent Post-Thrombotic Syndrome.',
    analogyTitle: 'The Second Heart Analogy',
    analogyPatient:
      'Your calf muscles act like a "second heart" — every time you walk or lift your heels, they squeeze leg veins and pump pooled fluid back up toward your chest. Building calf endurance + ankle mobility keeps heaviness and swelling away.',
    whyConservativeClinician:
      'Impaired calf-muscle pump function and stiff ankle dorsiflexion worsen venous stasis and post-thrombotic symptoms. Once acute DVT is medically anticoagulated/cleared, graduated walking and calf-pump resistance over 12–20 weeks significantly improve venous ejection fraction.',
    phases: [
      {
        name: 'Phase 1: Activate the Calf Pump & Control Swelling',
        patientTitle: 'Easing Leg Heaviness & Getting Fluid Moving',
        clinicianTitle: 'Medical Clearance, Ankle Mobility & Calf-Pump Activation',
        patientGoal: 'Ease evening ankle swelling and heavy legs with frequent ankle pumps, short walks, and leg elevation breaks.',
        clinicianGoal: 'Confirm anticoagulation/medical clearance (if post-DVT) & compression stocking fit; start frequent ankle pumps, seated heel raises, diaphragmatic breathing, and short flat walks.',
        allowed: 'Frequent ankle pumps, short walks (10–15 mins), leg elevation breaks, prescribed compression stockings.',
        avoid: 'Standing or sitting motionless for hours without pumping ankles; vigorous deep-tissue calf massage over a recent DVT.',
        criteria: 'Reduced evening heaviness/edema; tolerating 20-min comfortable walking.'
      },
      {
        name: 'Phase 2: Strengthen the Calf Pump (Wks 4–12)',
        patientTitle: 'Legs Feel Lighter — Building Calf Endurance',
        clinicianTitle: 'Progressive Calf-Muscle Pump & Aerobic Conditioning',
        patientGoal: 'Legs feel noticeably lighter — keep building standing/seated calf strength and brisk walking so swelling stays controlled.',
        clinicianGoal: 'Progress standing & seated heel raises (3×15–20), ankle dorsiflexion mobility, stationary cycling, and 30–40 min brisk walks.',
        allowed: 'Heel raises, cycling, swimming (water pressure naturally helps!), brisk walking.',
        avoid: 'Skipping movement breaks on long flights or desk days.',
        criteria: 'Strong symmetrical calf endurance; minimal evening swelling; full daily activity.'
      },
      {
        name: 'Phase 3: Long-Term Venous Health',
        patientTitle: 'Active Legs & Swelling Prevention',
        clinicianTitle: 'Sustainable Calf-Pump & Active Lifestyle Habit',
        patientGoal: 'Stay active with walking, swimming, or gym strength while keeping simple ankle-pump habits on long travel/work days.',
        clinicianGoal: 'Maintain regular aerobic + calf-pump resistance training and monitor skin integrity around the medial gaiter area.',
        allowed: 'Full walking, swimming, cycling, and gym exercise.',
        avoid: 'Prolonged motionless standing/sitting without breaks.',
        criteria: 'Sustained symptom control and healthy lower-leg skin.'
      }
    ],
    clinicianPearls: [
      'After an acute DVT, early ambulation (once therapeutically anticoagulated!) is SAFE and reduces Post-Thrombotic Syndrome — bed rest is outdated!',
      'Ankle dorsiflexion stiffness directly impairs the calf-muscle pump — restoring knee-to-wall mobility boosts venous return.',
      'Check the medial gaiter area (above inner ankle) for brownish hemosiderin staining or fragile skin before applying any tape or manual therapy.'
    ],
    redFlags: [
      'Sudden NEW unilateral calf swelling, warmth, redness, or tenderness (suspect acute DVT — urgent medical workup!).',
      'Sudden shortness of breath, sharp pleuritic chest pain, racing heart, or coughing blood (SUSPECT PULMONARY EMBOLISM — CALL EMERGENCY SERVICES IMMEDIATELY!).',
      'Weeping skin breakdown, spreading redness/warmth (cellulitis), or open venous ulcer.'
    ]
  }
);
