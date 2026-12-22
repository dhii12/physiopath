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
    category: 'acute',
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

  // Relapse curve (if patient stops rehab / spikes load right at sympWks + 0.5)
  let relapsePain = pain;
  const spikeStart = sympWks + Math.min(1, traj.consWks * 0.2);
  if (clampedW > spikeStart) {
    const dt = clampedW - spikeStart;
    // Boom-bust double-humped flare-up wave
    const wave1 = 56 * Math.exp(-Math.pow((dt - 2.2) / 2.3, 2));
    const wave2 = 42 * Math.exp(-Math.pow((dt - (traj.consWks * 0.85 + 2.5)) / 2.8, 2));
    relapsePain = Math.min(86, pain + wave1 + wave2);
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
    phaseIndex,
    phaseLabel
  };
};
