// ECG cases, batch 2: real newborn and infant ECGs (cases 11–19) and one
// adolescent hyperkalaemia ECG (case 20), with teaching
// stories written for this app (20 Dec 2026).
//
// Tracings: ZZU pECG dataset (Tan et al., Sci Data 2025;12:867), recorded in
// hospitalised children at the First Affiliated Hospital of Zhengzhou
// University and shared on figshare under CC BY 4.0. Each 10-second segment
// was redrawn by scripts/ecg/render_ecg.py with a 0.5–40 Hz filter. Children
// under 7 often have 9 leads (V2, V4 and V6 were not recorded), so those pages
// show three columns. Intervals were measured on zoomed tracings and median
// beats. The stories around the tracings are invented, and every caption says
// so.

import type { CaseImage, CaseRecord, Citation } from "../src/lib/types";

const cite = (text: string, checked: Citation["checked"]): Citation => ({ text, checked });

const ZZU_CITE = cite("Tan et al. A pediatric ECG database with disease diagnosis covering 11643 children. Sci Data 2025;12:867 (ZZU pECG dataset)", "full text");
const RIJNBEEK = cite("Rijnbeek et al. New normal limits for the paediatric electrocardiogram. Eur Heart J 2001;22:702–11", "abstract");
const SURAWICZ = cite("Surawicz et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the ECG, part III: intraventricular conduction disturbances. Circulation 2009;119:e235–40 (paediatric pre-excitation criteria)", "full text");
const PALS_TACHY = cite("Pediatric tachycardia with a pulse algorithm, 2025 PALS guidelines (American Red Cross; adenosine and cardioversion doses, SVT versus sinus tachycardia)", "full text");
const PALS_2025 = cite("Lasa et al. Part 8: Pediatric Advanced Life Support. 2025 AHA and AAP Guidelines for CPR and ECC. Circulation 2025;152(suppl 2):S479–S537", "abstract");
const EHRA_AEPC = cite("Brugada et al. Pharmacological and non-pharmacological therapy for arrhythmias in the pediatric population: EHRA and AEPC consensus statement. Europace 2013;15:1337–82", "abstract");
const PACES_CIED = cite("Shah et al. 2021 PACES expert consensus statement on the indications and management of cardiovascular implantable electronic devices in pediatric patients. JACC Clin Electrophysiol 2021;7:1437–72", "abstract");
const TEXTER = cite("Texter et al. Atrial flutter in infants. J Am Coll Cardiol 2006;48:1040–6", "abstract");
const SCHWARTZ = cite("Schwartz et al. Prevalence of the congenital long-QT syndrome. Circulation 2009;120:1761–7 (ECG screening of 44,596 infants; QTc above 470 ms)", "abstract");
const CHENG = cite("Cheng et al. Neonatal hypocalcemia: common, uncommon, and rare etiologies. NeoReviews 2023;24:e217–28", "abstract");
const DALY = cite("Daly and Farrington. Hypokalemia and hyperkalemia in infants and children: pathophysiology and treatment. J Pediatr Health Care 2013;27:486–96", "abstract");
const DEWI = cite("Dewi and Dharmadjati. Short QT syndrome: the current evidences of diagnosis and management. J Arrhythm 2020;36:962–6 (tall, peaked T waves that mimic hyperkalaemia)", "abstract");
const AVSAR = cite("Avşar et al. Maternal-infant vitamin D coupling and neonatal hypocalcemia: a six-year cohort. BMC Pediatr 2026;26:134 (definitions of neonatal hypocalcaemia)", "abstract");

const ZZU_URL = "https://doi.org/10.6084/m9.figshare.27078763";
const ZZU_LICENCE = "ECG: CC BY 4.0. Story and questions: original teaching material.";
const STORY_NOTE = "The ECG is real; the story around it was written for teaching.";

function zzu(record: string, file: string, alt: string, caption: string): CaseImage {
  return {
    src: `/images/ecg/${file}`,
    alt,
    caption: `${caption} ${STORY_NOTE}`,
    source_url: ZZU_URL,
    source_label: "ZZU pECG dataset on figshare",
    credit: `ECG record ${record} from the ZZU pECG dataset (Tan et al., Sci Data 2025), figshare, licensed CC BY 4.0 (creativecommons.org/licenses/by/4.0). A 10-second segment redrawn by this app with a 0.5–40 Hz filter.`,
    licence: "CC BY 4.0",
  };
}

const zzuCredit = (records: string) =>
  `ECG ${records} from the ZZU pECG dataset (Tan et al., Sci Data 2025; figshare), CC BY 4.0, redrawn by this app. Story and questions written for this app.`;

const base = {
  module: "ecg" as const,
  samples: [],
  extra_findings: null,
  reviewed_by: null,
  status: "draft" as const,
};

export const ecgBatch2: CaseRecord[] = [
  {
    ...base,
    slug: "ec11-normal-newborn-2-days",
    sort_order: 11,
    title: "A routine ECG on day 2",
    age_group: "newborn",
    age_label: "2 days",
    teaching_point: "The normal newborn ECG is right dominant: right axis and a tall R wave in V1",
    vignette:
      "A term boy, 2 days old, is feeding well and pink in room air. An ECG was done because his mother's sister had a baby with a heart defect. The machine report says 'right ventricular hypertrophy', and the parents are worried.",
    images: [
      zzu("P07557_E01", "ec11-normal-newborn-2d.png", "9-lead ECG of a 2-day-old boy: sinus rhythm about 110 per minute, right axis and a tall R wave in V1.", "ECG of a 2-day-old boy (9 leads: V2, V4 and V6 were not recorded)."),
    ],
    questions: [
      {
        prompt: "What are the rhythm, rate and intervals?",
        answer:
          "Sinus rhythm: an upright P wave before every QRS in II and aVF with a constant PR interval. The R–R interval is about 0.54 s, so the rate is about 110 per minute, normal for a settled newborn. PR about 0.10 s, QRS about 0.05 s, QT about 0.28 s, giving a QTc (Bazett) of about 0.38 s.",
      },
      {
        prompt: "Work out the QRS axis. Is it abnormal?",
        answer:
          "About +120°. Lead I is net negative (small r, deeper S), while II, III and aVF are clearly positive. In the first weeks of life the axis normally sits between about +60° and +180°, so +120° is normal now, though it would be right axis deviation in an older child.",
      },
      {
        prompt: "V1 shows an R wave of about 2 mV with almost no S wave. Does this baby have right ventricular hypertrophy?",
        answer:
          "Not on this ECG. Before birth the right ventricle does as much work as the left, so a newborn's ECG is right dominant: a tall R in V1 and an RS pattern in V5 are expected. An R wave of about 20 mm in V1 is within the normal range in the first week. Pointers to real RVH in a newborn are an R in V1 above the upper limit for age, a qR pattern in V1, or right axis beyond +180°.",
      },
      {
        prompt: "What do you expect the T wave in V1 to do over the next week, and why does it matter?",
        answer:
          "Here it is low and flat to slightly upright, which is normal in the first few days. After about the first week the T wave in V1 becomes inverted and stays so through childhood. An upright T in V1 after the first week is one of the most useful signs of right ventricular hypertrophy. You can reassure the parents: this is a normal ECG for a 2-day-old, and machine reports often over-call RVH in newborns.",
      },
    ],
    citations: [RIJNBEEK, ZZU_CITE],
    licence: ZZU_LICENCE,
    credit_line: zzuCredit("record P07557_E01"),
    review_notes:
      "The dataset's ECG statement for this record is 'right ventricular hypertrophy' and its diagnosis field gives no heart disease. On the measurements here (axis about +120°, R V1 about 2 mV, RS in V5) the tracing fits a normal newborn, which is the teaching point. The family history is invented.",
  },
  {
    ...base,
    slug: "ec12-svt-infant-6-weeks",
    sort_order: 12,
    title: "A 6-week-old who stopped feeding",
    age_group: "infant",
    age_label: "6 weeks",
    teaching_point: "Infant SVT: a fixed rate above 220 per minute with narrow QRS complexes",
    vignette:
      "A 6-week-old boy has been feeding poorly and breathing fast since the morning. He is pale and sweaty, capillary refill is 3 seconds, and the monitor shows a heart rate that does not change when he cries. The first ECG is below. The second was recorded after treatment, on a later visit.",
    images: [
      zzu("P08034_E05", "ec12-tachycardia.png", "9-lead ECG of a 6-week-old boy: regular narrow-complex tachycardia at about 270 per minute with no visible P waves.", "ECG of a 6-week-old boy during the tachycardia (9 leads)."),
      zzu("P08034_E06", "ec12-sinus.png", "9-lead ECG of the same boy at 9 weeks: sinus rhythm about 125 per minute with a normal PR interval and no delta wave.", "ECG of the same boy at 9 weeks, in sinus rhythm (9 leads)."),
    ],
    questions: [
      {
        prompt: "Describe the first ECG: rate, regularity, QRS width and P waves.",
        answer:
          "A regular tachycardia with an R–R interval of about 0.22 s, a rate of about 270 per minute. The QRS is narrow (about 0.05 s) and looks the same as in sinus rhythm. No P waves are seen before the QRS complexes; a small notch after each QRS in V1 may be a retrograde P wave.",
      },
      {
        prompt: "Why is this supraventricular tachycardia (SVT) and not sinus tachycardia?",
        answer:
          "The rate is above 220 per minute, it is fixed (no beat-to-beat change with crying or settling), and there are no normal upright P waves before each QRS. In infants, a rate of 220 or more with absent or abnormal P waves points to SVT; sinus tachycardia is usually below 220, varies with activity and has normal P waves. The history of poor feeding for hours fits SVT too.",
      },
      {
        prompt: "He has poor perfusion but a pulse. What is your order of treatment?",
        answer:
          "Call for help and attach the defibrillator pads while you work. Try a vagal manoeuvre if it causes no delay: in an infant, a bag of ice water applied to the face. If that fails and IV or IO access is ready, give adenosine 0.1 mg/kg (maximum 6 mg) as a rapid push with an immediate saline flush, then 0.2 mg/kg (maximum 12 mg) if needed. Record a rhythm strip throughout. If he is hypotensive or access is delayed, use synchronised cardioversion at 0.5–1 J/kg, then 2 J/kg. Avoid verapamil in infants: it can cause severe hypotension and collapse.",
      },
      {
        prompt: "Look at the second ECG. What does it show, and what does it tell you about the mechanism?",
        answer:
          "Sinus rhythm at about 125 per minute with a PR of about 0.09 s, a narrow QRS and no delta wave: no pre-excitation. In infants the commonest mechanism of SVT is re-entry using an accessory pathway; when no delta wave is seen in sinus rhythm, the pathway conducts only backwards (a concealed pathway). Many infants are given a preventive drug such as propranolol for the first months, and episodes often stop during the first year, which is a decision for the paediatric cardiologist.",
      },
    ],
    citations: [PALS_TACHY, PALS_2025, EHRA_AEPC, ZZU_CITE],
    licence: ZZU_LICENCE,
    credit_line: zzuCredit("records P08034_E05 and P08034_E06"),
    review_notes:
      "Both tracings are from the same boy in the dataset (age 46 days in SVT, labelled 'supraventricular tachycardia'; age 67 days, labelled 'otherwise normal ECG'). The treatment story and the time between the two ECGs are invented. Adenosine and cardioversion doses are from the 2025 PALS tachycardia algorithm, checked by the earlier ECG batch.",
  },
  {
    ...base,
    slug: "ec13-preexcitation-5-months",
    sort_order: 13,
    title: "A 5-month-old after her second episode of SVT",
    age_group: "infant",
    age_label: "5 months",
    teaching_point: "Pre-excitation in an infant: short PR, delta wave, wide QRS, and drugs to avoid",
    vignette:
      "A 5-month-old girl has had two episodes of SVT, each stopped with adenosine in the emergency department. She is now well and in sinus rhythm. Her ECG before discharge is below; note that it is drawn at half the standard gain because the chest-lead voltages are large.",
    images: [
      zzu("P01029_E01", "ec13-preexcitation-5m.png", "12-lead ECG of a 5-month-old girl at half gain: sinus rhythm with a short PR interval, slurred QRS upstrokes and a deep negative QRS in V1.", "ECG of a 5-month-old girl, drawn at 5 mm/mV."),
    ],
    questions: [
      {
        prompt: "Measure the PR interval and QRS duration. What do you notice about the start of the QRS?",
        answer:
          "The PR interval is short, about 0.08 s, and the QRS is wide for her age, about 0.10 s (normal at 5 months is under about 0.08 s). The QRS starts with a slow, slurred upstroke, a delta wave, best seen in I, II, aVF, V5 and V6.",
      },
      {
        prompt: "What is the diagnosis?",
        answer:
          "Ventricular pre-excitation: part of the ventricle is activated early through an accessory pathway that bypasses the AV node. With her episodes of SVT, this is Wolff–Parkinson–White syndrome. In children the standard criteria are a short PR interval, a delta wave and a QRS wider than normal for age.",
      },
      {
        prompt: "V1 is deeply negative and the delta wave is positive in the left-sided leads. What does that suggest about where the pathway is?",
        answer:
          "A negative QRS in V1 with positive delta waves laterally is the 'type B' pattern, which suggests a right-sided accessory pathway. Exact localisation needs an electrophysiology study; the ECG pattern is only a guide.",
      },
      {
        prompt: "Which drugs should she not be given, and why?",
        answer:
          "Avoid digoxin, and avoid verapamil in any infant. Both can speed conduction through the accessory pathway or slow the AV node, which is dangerous if atrial fibrillation conducts down the pathway, and verapamil can also cause collapse in infants. Propranolol is the usual preventive choice. Most infants are not ablated; this is reserved for older children or episodes that cannot be controlled.",
      },
    ],
    citations: [SURAWICZ, EHRA_AEPC, ZZU_CITE],
    licence: ZZU_LICENCE,
    credit_line: zzuCredit("record P01029_E01"),
    review_notes:
      "The dataset labels this record 'ventricular preexcitation' with no listed heart disease; nothing is known about this girl's arrhythmia history, which is invented. Pathway location from the surface ECG is stated as a guide only.",
  },
  {
    ...base,
    slug: "ec14-congenital-heart-block-7-days",
    sort_order: 14,
    title: "A slow heart rate found before birth",
    age_group: "newborn",
    age_label: "7 days",
    teaching_point: "Complete heart block: P waves and QRS complexes march independently",
    vignette:
      "A 7-day-old girl was noted to have a fetal heart rate of about 70 per minute from 24 weeks of pregnancy. Her mother has had dry eyes and joint pains for some years. The baby is feeding well, has no signs of heart failure and her echo shows a structurally normal heart.",
    images: [
      zzu("P11172_E01", "ec14-heart-block-7d.png", "9-lead ECG of a 7-day-old girl: P waves at about 175 per minute and narrow QRS complexes at about 70 per minute with no fixed relation between them.", "ECG of a 7-day-old girl (9 leads)."),
    ],
    questions: [
      {
        prompt: "Measure the atrial rate and the ventricular rate on the lead II strip.",
        answer:
          "P waves come every 0.34 s or so, an atrial rate of about 175 per minute. QRS complexes come every 0.84–0.88 s, a ventricular rate of about 70 per minute. Some P waves are hidden in QRS complexes or T waves, but they keep their regular spacing.",
      },
      {
        prompt: "Is there any fixed relation between the P waves and the QRS complexes? What is the rhythm?",
        answer:
          "No. The PR interval changes from beat to beat, from about 0.12 s to 0.30 s, with no pattern, and there are many more P waves than QRS complexes. This is complete (third-degree) heart block with AV dissociation. The QRS is narrow (about 0.05 s), so the escape rhythm comes from the AV junction.",
      },
      {
        prompt: "What is the most likely cause, and which test do you send?",
        answer:
          "Congenital heart block in a structurally normal heart is most often caused by maternal anti-Ro (SSA) and anti-La (SSB) antibodies crossing the placenta and damaging the fetal conduction system. The mother's dry eyes and joint pains suggest Sjögren syndrome or lupus. Send the mother's anti-Ro and anti-La antibodies; she needs her own review and close fetal monitoring in future pregnancies.",
      },
      {
        prompt: "Does she need a pacemaker now?",
        answer:
          "Not on these findings, but she needs close follow-up with a paediatric cardiologist. Pacing is indicated in congenital complete heart block if there are symptoms, heart failure or poor ventricular function, a wide-QRS escape rhythm, complex ventricular ectopy, or a very slow average ventricular rate (around 50 per minute or less in an infant). She is well, with a narrow escape at about 70 per minute and a normal heart. Check her QTc too, as a long QTc adds to the risk.",
      },
    ],
    citations: [PACES_CIED, EHRA_AEPC, ZZU_CITE],
    licence: ZZU_LICENCE,
    credit_line: zzuCredit("record P11172_E01"),
    review_notes:
      "Dataset labels: sinus tachycardia, junctional escape, complete AV block; no heart disease listed. The fetal history and the mother's symptoms are invented. The pacing indications summarise the 2021 PACES statement from its abstract and recommendation list as widely quoted; the rate threshold is given as approximate.",
  },
  {
    ...base,
    slug: "ec15-atrial-flutter-1-day",
    sort_order: 15,
    title: "A day-1 baby with a fast, regular heart rate",
    age_group: "newborn",
    age_label: "1 day",
    teaching_point: "Neonatal atrial flutter: sawtooth waves, fixed block, and cardioversion",
    vignette:
      "A term boy was noted to have a fetal tachycardia on the day of delivery. At 1 day old his heart rate is a regular 125 per minute, which seems normal, but the nurse noticed the monitor trace looked 'busy' between beats. He is well perfused.",
    images: [
      zzu("P00917_E01", "ec15-flutter-1d.png", "9-lead ECG of a 1-day-old boy: regular sawtooth flutter waves at about 375 per minute with every third wave conducted.", "ECG of a 1-day-old boy (9 leads)."),
    ],
    questions: [
      {
        prompt: "Look between the QRS complexes in II, III, aVF and V1. What do you see, and at what rate?",
        answer:
          "Regular atrial waves with no flat baseline between them: a sawtooth pattern in II, III and aVF and sharp separate atrial waves in V1. They come every 0.16 s, an atrial rate of about 375 per minute.",
      },
      {
        prompt: "How are the atrial waves related to the QRS complexes?",
        answer:
          "The R–R interval is about 0.48 s, exactly three flutter cycles, so every third flutter wave is conducted: atrial flutter with 3:1 block, giving a ventricular rate of about 125 per minute. A normal-looking heart rate can hide the arrhythmia, which is why you always look at the baseline.",
      },
      {
        prompt: "Would adenosine stop this rhythm?",
        answer:
          "No. Flutter is a re-entry circuit within the atrium, so blocking the AV node does not stop it. Adenosine briefly increases the block and makes the flutter waves easier to see, which can help when the diagnosis is unclear, but it is not a treatment.",
      },
      {
        prompt: "How is neonatal atrial flutter usually treated, and what is the outlook?",
        answer:
          "Most infants with flutter present in the first 48 hours of life, usually with a structurally normal heart. Synchronised DC cardioversion is the most effective way to restore sinus rhythm; transoesophageal overdrive pacing is an alternative. Some babies convert on their own. Once in sinus rhythm, flutter without other arrhythmias rarely recurs, and most infants do not need long-term drugs.",
      },
    ],
    citations: [TEXTER, EHRA_AEPC, ZZU_CITE],
    licence: ZZU_LICENCE,
    credit_line: zzuCredit("record P00917_E01"),
    review_notes:
      "Dataset labels: atrial flutter, AV conduction ratio N:D; diagnosis field lists an atrial septal defect. The flutter rate was measured from the spectrum and on zoomed V1 (about 6.2 Hz). The delivery story is invented. Outcome figures come from the Texter 2006 abstract (50 infants; cardioversion restored sinus rhythm in 20 of 23 attempts).",
  },
  {
    ...base,
    slug: "ec16-long-qt-2to1-block-3-days",
    sort_order: 16,
    title: "A 3-day-old with a heart rate of 90",
    age_group: "newborn",
    age_label: "3 days",
    teaching_point: "2:1 AV block in a newborn is a warning sign of a very long QT",
    vignette:
      "A 3-day-old girl on the postnatal ward has a heart rate of 90 per minute on two checks, while awake. She is feeding and pink. The paediatric resident on call records an ECG.",
    images: [
      zzu("P07550_E01", "ec16-2to1-long-qt-3d.png", "9-lead ECG of a 3-day-old girl: P waves at 180 per minute, every second P wave not conducted, and a long QT interval.", "ECG of a 3-day-old girl (9 leads)."),
    ],
    questions: [
      {
        prompt: "Count the P waves and the QRS complexes. What is the AV relation?",
        answer:
          "P waves come every 0.33 s, an atrial rate of about 180 per minute. QRS complexes come every 0.67 s, a ventricular rate of about 90 per minute. Every other P wave is followed by a QRS with a short, fixed PR of about 0.08 s; the P wave in between is not conducted. This is 2:1 AV block.",
      },
      {
        prompt: "Measure the QT interval and work out the QTc.",
        answer:
          "From the start of the QRS to the end of the T wave is about 0.43–0.44 s. Using the R–R interval of 0.67 s, Bazett's QTc is about 0.43 / √0.67 ≈ 0.53 s. This is very long. In a screening study of over 44,000 infants, a disease-causing long QT gene change was found in about 4 in 10 of those with a QTc above 0.47 s.",
      },
      {
        prompt: "Where does each blocked P wave fall, and why does it not conduct?",
        answer:
          "It lands on the upstroke of the T wave, about 0.26 s after the QRS starts, while the ventricles are still repolarising and cannot respond. The AV node itself conducts well (the conducted PR is short), so the block is functional: it is caused by the very long ventricular refractory period. That is why 2:1 block in a newborn should make you think of long QT.",
      },
      {
        prompt: "What do you do next?",
        answer:
          "Treat it as an emergency until proven otherwise: continuous ECG monitoring, urgent calcium, magnesium and potassium, and avoid QT-prolonging drugs. The long, flat ST segment here suggests hypocalcaemia may be contributing, so correct it and repeat the ECG. Involve a paediatric cardiologist the same day. If the QTc stays long once electrolytes are normal, congenital long QT syndrome is likely: beta-blockers, genetic testing and ECGs for the parents and siblings follow, and some babies with 2:1 block need pacing.",
      },
    ],
    citations: [SCHWARTZ, EHRA_AEPC, ZZU_CITE],
    licence: ZZU_LICENCE,
    credit_line: zzuCredit("record P07550_E01"),
    review_notes:
      "Dataset labels: ectopic atrial tachycardia, 2:1 AV block, ST deviation, prolonged QT, hypocalcaemia. The atrial rhythm at 180 per minute is labelled ectopic atrial tachycardia by the source; the case describes it only as P waves at 180. QT was measured by hand on zoomed I, II and V3 (T end about 0.52 s after a QRS onset at 0.085 s). No calcium value is available. The ward story is invented.",
  },
  {
    ...base,
    slug: "ec17-hypocalcaemia-2-days",
    sort_order: 17,
    title: "A jittery baby of a diabetic mother",
    age_group: "newborn",
    age_label: "2 days",
    teaching_point: "Low calcium lengthens the ST segment, and so the QT",
    vignette:
      "A 2-day-old boy, born at 37 weeks to a mother with poorly controlled diabetes, has been jittery and is feeding less. His blood glucose is normal. An ECG is recorded while the other blood results are awaited.",
    images: [
      zzu("P09966_E01", "ec17-low-calcium-2d.png", "9-lead ECG of a 2-day-old boy: sinus rhythm about 145 per minute with a long, flat ST segment before a normal-width T wave.", "ECG of a 2-day-old boy (9 leads)."),
    ],
    questions: [
      {
        prompt: "What are the rhythm, rate and QRS width?",
        answer:
          "Sinus rhythm at about 145 per minute (R–R about 0.42 s), with upright P waves before each QRS and a narrow QRS of about 0.05 s.",
      },
      {
        prompt: "Measure the QT interval and QTc. Which part of the QT is long?",
        answer:
          "The QT is about 0.31 s; with an R–R of 0.42 s, the QTc is about 0.48 s (0.47–0.50 s depending on the lead). The T wave itself is of normal width; the lengthening is in the ST segment, which runs flat for about 0.10 s before the T wave starts.",
      },
      {
        prompt: "Which electrolyte disturbance causes this pattern, and why is this baby at risk?",
        answer:
          "Hypocalcaemia: low calcium prolongs phase 2 of the action potential, which shows as a long ST segment with a normal T wave. Early hypocalcaemia (in the first 72 hours) is common in infants of diabetic mothers, preterm babies and babies after birth asphyxia, and is often found on routine testing. Jitteriness can be a sign, though many affected babies have no symptoms.",
      },
      {
        prompt: "How would you confirm it and what else do you check?",
        answer:
          "Measure ionised calcium as well as total calcium; a common definition in term newborns is total calcium below 8 mg/dL or ionised calcium below 1.1 mmol/L. Check magnesium too, because low magnesium can cause or maintain low calcium, which then will not stay up until the magnesium is corrected. Symptomatic babies get slow IV calcium gluconate with ECG monitoring, following the unit's neonatal protocol. Repeat the ECG once calcium is normal: the QTc should shorten. If it does not, think of congenital long QT syndrome.",
      },
    ],
    citations: [CHENG, AVSAR, SCHWARTZ, ZZU_CITE],
    licence: ZZU_LICENCE,
    credit_line: zzuCredit("record P09966_E01"),
    review_notes:
      "Dataset labels: ST deviation, prolonged QT, hypocalcaemia; no calcium value is available. QTc measured by hand and on median beats was 0.46–0.50 s depending on the lead, so the case gives 'about 0.48 s' and the range. The diabetic mother and jitteriness are invented. No calcium dose is given on purpose; the answer points to the unit protocol.",
  },
  {
    ...base,
    slug: "ec18-fallot-rvh-6-months",
    sort_order: 18,
    title: "A 6-month-old with a murmur and blue spells",
    age_group: "infant",
    age_label: "6 months",
    teaching_point: "Right ventricular hypertrophy in tetralogy of Fallot: right axis, tall R and upright T in V1",
    vignette:
      "A 6-month-old boy has a loud ejection murmur at the left upper sternal edge and turns blue when he cries hard. His oxygen saturation at rest is 86%. An echo is booked; his ECG is below.",
    images: [
      zzu("P06147_E01", "ec18-fallot-6m.png", "12-lead ECG of a 6-month-old boy: sinus rhythm with right axis deviation and a tall R wave with an upright T wave in V1.", "ECG of a 6-month-old boy."),
    ],
    questions: [
      {
        prompt: "What are the rhythm, rate and axis?",
        answer:
          "Sinus rhythm at about 135 per minute (R–R about 0.45 s), PR about 0.11 s, QRS about 0.06 s. Lead I is net negative and aVF strongly positive, an axis of about +115°, which is rightward for 6 months of age.",
      },
      {
        prompt: "Describe V1. Which feature tells you most clearly that the right ventricle is hypertrophied?",
        answer:
          "V1 shows a tall, pure R wave of about 2.2 mV with no S wave, and an upright T wave. At 6 months the T wave in V1 should be inverted, so an upright T in V1 after the first week of life is a strong sign of right ventricular hypertrophy, even when the R wave is borderline for age. V6 has only a small R wave.",
      },
      {
        prompt: "How does this ECG fit tetralogy of Fallot?",
        answer:
          "In Fallot, the right ventricle pumps against the pulmonary outflow obstruction and the large VSD keeps it at systemic pressure, so right axis deviation and right ventricular hypertrophy are the usual findings. The ECG does not tell you how severe the obstruction is; the echo and the child's saturations do.",
      },
      {
        prompt: "A cyanosed infant whose ECG shows left axis deviation instead: which lesion should you think of?",
        answer:
          "Tricuspid atresia. A cyanosed baby with a superior (left) axis and poor right ventricular forces suggests tricuspid atresia, because the right ventricle is small. Left axis with a superior QRS is also typical of an atrioventricular septal defect, but those babies are usually not cyanosed. Right axis with cyanosis, as here, fits Fallot.",
      },
    ],
    citations: [RIJNBEEK, ZZU_CITE],
    licence: ZZU_LICENCE,
    credit_line: zzuCredit("record P06147_E01"),
    review_notes:
      "Dataset diagnosis: tetralogy of Fallot; ECG statements: right atrial enlargement, right ventricular hypertrophy. P waves measured here are not tall (about 0.15 mV in II), so the case does not mention atrial enlargement. The murmur, spells and saturation are invented.",
  },
  {
    ...base,
    slug: "ec19-wide-complex-tachycardia-1-month",
    sort_order: 19,
    title: "A 1-month-old with a fast, wide-complex rhythm",
    age_group: "infant",
    age_label: "1 month",
    teaching_point: "Wide-complex tachycardia in an infant: treat it as VT, and compare with the baby's own QRS",
    vignette:
      "A 1-month-old boy is brought in pale and irritable after a day of poor feeding. His heart rate is about 195 per minute and his capillary refill is 3 seconds; he has a pulse and his blood pressure is holding. The first ECG was recorded on arrival. The second, from the next day, shows his own QRS once the wide-complex rhythm had stopped.",
    images: [
      zzu("P02388_E03", "ec19-wide-tachycardia.png", "9-lead ECG of a 1-month-old boy: regular tachycardia at about 195 per minute with wide QRS complexes, negative in II, III and aVF and in V1.", "ECG of a 1-month-old boy during the tachycardia (9 leads)."),
      zzu("P02388_E01", "ec19-next-day.png", "9-lead ECG of the same boy the next day: narrow QRS complexes with a tall R wave in V1 and a positive QRS in III and aVF.", "ECG of the same boy the next day (9 leads)."),
    ],
    questions: [
      {
        prompt: "Describe the first ECG: rate, regularity and QRS width.",
        answer:
          "A regular tachycardia with an R–R interval of about 0.30 s, a rate of about 195 per minute. The QRS is wide for a 1-month-old, about 0.10 s (normal at this age is under about 0.07–0.08 s). It is negative in II, III and aVF (a superior axis), a broad positive complex in I and a deep QS in V1.",
      },
      {
        prompt: "Compare it with the second ECG. What has changed, and why does that matter?",
        answer:
          "The next day the QRS is narrow (about 0.05 s) with the normal infant pattern: a tall R in V1, a deep S in I and positive complexes in III and aVF. The QRS during the tachycardia is a completely different shape and axis. A wide QRS that looks nothing like the child's own conducted beats points strongly to a ventricular origin: ventricular tachycardia (VT). The source labels the first tracing VT.",
      },
      {
        prompt: "No clear P waves are seen during the tachycardia. Does that rule out VT?",
        answer:
          "No. AV dissociation, fusion beats and capture beats confirm VT when you see them, but they are often hidden at fast rates in small babies. Their absence does not make the rhythm supraventricular. In infants, VT can also run at rates close to sinus tachycardia, so the rate alone does not separate them. Any regular wide-complex tachycardia in a child should be treated as VT until proven otherwise.",
      },
      {
        prompt: "He has a pulse but poor perfusion. What do you do, and what do you look for next?",
        answer:
          "Get senior and cardiology help early and attach the defibrillator pads. If he becomes hypotensive or his perfusion worsens, give synchronised cardioversion at 0.5–1 J/kg, then 2 J/kg. If he is stable enough to wait, a regular, monomorphic rhythm can be tested with adenosine, and amiodarone or procainamide are options under expert guidance; do not give both together. Then look for a cause: potassium, calcium and magnesium, blood gas, troponin and an echo for myocarditis, cardiomyopathy, a tumour or structural heart disease.",
      },
    ],
    citations: [PALS_TACHY, PALS_2025, EHRA_AEPC, ZZU_CITE],
    licence: ZZU_LICENCE,
    credit_line: zzuCredit("records P02388_E03 and P02388_E01"),
    review_notes:
      "Both tracings are from the same boy in the dataset: age 31 days labelled 'ventricular tachycardia'; age 32 days labelled 'sinus tachycardia', 'right ventricular hypertrophy'. The second tracing's rate is also about 200 per minute; its P waves are not clearly seen, so the case says only that it shows his own narrow QRS. No AV dissociation could be shown on the first tracing, and the case says so. The clinical story is invented. Doses are from the 2025 PALS tachycardia algorithm.",
  },
  {
    ...base,
    slug: "ec20-hyperkalaemia-14-years",
    sort_order: 20,
    title: "Tall T waves in a 14-year-old with kidney failure",
    age_group: "adolescent",
    age_label: "14 years",
    teaching_point: "Hyperkalaemia: tall, narrow, peaked T waves, then loss of P waves, then a wide QRS",
    vignette:
      "A 14-year-old girl with acute kidney injury has passed very little urine for a day and feels weak. Her potassium result is not back yet, but her ECG is below.",
    images: [
      zzu("P02285_E02", "ec20-high-potassium-14y.png", "12-lead ECG of a 14-year-old girl: tall, narrow, peaked T waves in I, II and V2 to V5, no visible P waves and narrow QRS complexes.", "ECG of a 14-year-old girl."),
    ],
    questions: [
      {
        prompt: "Describe the T waves.",
        answer:
          "They are tall, narrow-based, symmetrical and pointed ('tented'), most striking in V2 to V4, where they reach about 1.2–1.4 mV, far taller than the R waves in those leads. In lead I, too, the T wave is taller than the R wave. This is the classic early ECG sign of hyperkalaemia.",
      },
      {
        prompt: "What do you notice before each QRS complex? Measure the rate and QRS width.",
        answer:
          "No P waves can be seen: the baseline is flat between the end of the T wave and the next QRS. The rhythm is regular at about 125 per minute, and the QRS is still narrow (about 0.06 s). As potassium rises, P waves flatten and disappear; a junctional rhythm can look the same. Either way, the missing P waves suggest this is more than the earliest stage.",
      },
      {
        prompt: "In what order do the ECG changes of hyperkalaemia usually appear as potassium rises?",
        answer:
          "Peaked T waves first; then a longer PR interval and flattening and loss of P waves; then a widening QRS; then a sine-wave pattern, and finally ventricular fibrillation or asystole. The sequence is a guide only: the ECG does not track the potassium level closely, and some children arrest with few warning changes. A haemolysed sample can give a falsely high potassium, so a typical ECG helps you believe the result.",
      },
      {
        prompt: "What are the first steps in treatment, and what else can cause tall peaked T waves?",
        answer:
          "Put her on a cardiac monitor and stop all potassium intake. With ECG changes, give IV calcium (gluconate) to stabilise the heart muscle; it does not lower potassium. Then move potassium into cells with IV insulin and glucose and nebulised salbutamol, and remove it from the body with potassium binders, diuretics if she passes urine, or dialysis in kidney failure. Follow your unit protocol for doses and recheck potassium and glucose often. Tall, peaked T waves are also seen in short QT syndrome and sometimes as a normal variant in young people, so always read the ECG with the potassium result.",
      },
    ],
    citations: [DALY, DEWI, ZZU_CITE],
    licence: ZZU_LICENCE,
    credit_line: zzuCredit("record P02285_E02"),
    review_notes:
      "Dataset labels: T-wave abnormality, hyperkalaemia; diagnosis field 'otherwise diseases'. No potassium value is available. The same girl's next recording (P02285_E01, not used) is labelled ectopic atrial tachycardia, junctional tachycardia and AV dissociation, so the missing P waves here may reflect a junctional rhythm; the case gives both explanations. QTc is about 0.39 s, so short QT is mentioned only as a differential. No infant or toddler recording labelled hyperkalaemia was clean enough, so this case uses an adolescent. The kidney story is invented; no doses are given on purpose.",
  },
];
