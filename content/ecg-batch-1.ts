// ECG cases, batch 1: ten real paediatric and adolescent ECGs with teaching
// stories written for this app (19 Dec 2026).
//
// Tracings: PTB-XL v1.0.3 (CC BY 4.0) and the Leipzig Heart Center
// ECG-Database v1.0.0 (ODC-By 1.0), both from PhysioNet. Each 10-second
// recording was redrawn by scripts/ecg/render_ecg.py with a 0.5–40 Hz filter.
// Intervals in the answers were measured on median beats and checked on
// zoomed tracings. The stories around the tracings are invented, and every
// caption says so.

import type { CaseImage, CaseRecord, Citation } from "../src/lib/types";

const cite = (text: string, checked: Citation["checked"]): Citation => ({ text, checked });

const PTBXL_CITE = cite("Wagner et al. PTB-XL, a large publicly available electrocardiography dataset. Sci Data 2020;7:154", "abstract");
const LEIPZIG_CITE = cite("Leipzig Heart Center ECG-Database: Arrhythmias in Children and Patients with Congenital Heart Disease (PhysioNet, v1.0.0): dataset description and subject table", "full text");
const RIJNBEEK = cite("Rijnbeek et al. New normal limits for the paediatric electrocardiogram. Eur Heart J 2001;22:702–11", "abstract");
const SURAWICZ = cite("Surawicz et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the ECG, part III: intraventricular conduction disturbances. Circulation 2009;119:e235–40 (paediatric bundle branch block and pre-excitation criteria)", "full text");
const PALS_TACHY = cite("Pediatric tachycardia with a pulse algorithm, 2025 PALS guidelines (American Red Cross; adenosine and cardioversion doses, SVT versus sinus tachycardia)", "full text");
const PALS_2025 = cite("Lasa et al. Part 8: Pediatric Advanced Life Support. 2025 AHA and AAP Guidelines for CPR and ECC. Circulation 2025;152(suppl 2):S479–S537", "abstract");
const EHRA_AEPC = cite("Brugada et al. Pharmacological and non-pharmacological therapy for arrhythmias in the pediatric population: EHRA and AEPC consensus statement. Europace 2013;15:1337–82", "abstract");
const PACES_WPW = cite("Cohen et al. PACES/HRS expert consensus statement on the asymptomatic young patient with a WPW pattern. Heart Rhythm 2012;9:1006–24", "not checked");
const KANG = cite("Kang et al. Permanent junctional reciprocating tachycardia in children: a multicenter experience. Heart Rhythm 2014;11:1426–32", "abstract");
const GEWITZ = cite("Gewitz et al. Revision of the Jones criteria for the diagnosis of acute rheumatic fever in the era of Doppler echocardiography. Circulation 2015;131:1806–18", "abstract");
const CDC_JONES = cite("CDC: Diagnosing acute rheumatic fever (revised Jones criteria by population risk)", "full text");
const DREZNER = cite("Drezner et al. International criteria for electrocardiographic interpretation in athletes. Br J Sports Med 2017;51:704–31", "abstract");
const ACC_ATHLETE = cite("ACC Expert Analysis: Athlete ECGs, how to interpret and when to investigate further (2019), summarising the international criteria", "full text");
const OMMEN = cite("Ommen et al. 2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy. Circulation 2024;149:e1239–e1311", "abstract");

const PTBXL_URL = "https://physionet.org/content/ptb-xl/1.0.3/";
const LEIPZIG_URL = "https://physionet.org/content/leipzig-heart-center-ecg/1.0.0/";
const PTBXL_LICENCE = "ECG: CC BY 4.0. Story and questions: original teaching material.";
const LEIPZIG_LICENCE = "ECG: ODC Attribution License 1.0. Story and questions: original teaching material.";

const STORY_NOTE = "The ECG is real; the story around it was written for teaching.";

function ptbxl(record: string, file: string, alt: string, caption: string): CaseImage {
  return {
    src: `/images/ecg/${file}`,
    alt,
    caption: `${caption} ${STORY_NOTE}`,
    source_url: PTBXL_URL,
    source_label: "PTB-XL on PhysioNet",
    credit: `ECG record ${record} from PTB-XL v1.0.3 (Wagner et al., Sci Data 2020), PhysioNet, licensed CC BY 4.0 (creativecommons.org/licenses/by/4.0). Redrawn by this app with a 0.5–40 Hz filter.`,
    licence: "CC BY 4.0",
  };
}

function leipzig(record: string, file: string, alt: string, caption: string): CaseImage {
  return {
    src: `/images/ecg/${file}`,
    alt,
    caption: `${caption} ${STORY_NOTE}`,
    source_url: LEIPZIG_URL,
    source_label: "Leipzig Heart Center ECG-Database on PhysioNet",
    credit: `Contains information from the Leipzig Heart Center ECG-Database (PhysioNet, v1.0.0), which is made available under the ODC Attribution License (opendatacommons.org/licenses/by/1-0). Record ${record}, a 10-second segment redrawn by this app with a 0.5–40 Hz filter.`,
    licence: "ODC-By 1.0",
  };
}

const ptbxlCredit = (record: string) =>
  `ECG record ${record} from PTB-XL v1.0.3 (Wagner et al., Sci Data 2020; PhysioNet), CC BY 4.0, redrawn by this app. Story and questions written for this app.`;
const leipzigCredit = (record: string) =>
  `Contains information from the Leipzig Heart Center ECG-Database (PhysioNet, v1.0.0), made available under the ODC Attribution License. Record ${record}, redrawn by this app. Story and questions written for this app.`;

const base = {
  module: "ecg" as const,
  samples: [],
  extra_findings: null,
  reviewed_by: null,
  status: "draft" as const,
};

export const ecgBatch1: CaseRecord[] = [
  {
    ...base,
    slug: "ec01-normal-ecg-3-years",
    sort_order: 1,
    title: "Pre-operative ECG in a 3-year-old",
    age_group: "child",
    age_label: "3 years",
    teaching_point: "Normal ECG for age: faster rate, rightward forces and inverted T waves in V1",
    vignette:
      "A well 3-year-old girl (16 kg, 100 cm) is listed for an inguinal hernia repair. She has no murmur and plays normally. A junior colleague asks you to look at her ECG because the T waves in the right chest leads are upside down.",
    images: [
      ptbxl("09736", "ec01-normal-3y.png", "12-lead ECG of a 3-year-old girl: sinus rhythm about 100 per minute with inverted T waves in V1.", "ECG of a 3-year-old girl."),
    ],
    questions: [
      {
        prompt: "What are the rhythm and rate?",
        answer:
          "Sinus rhythm: an upright P wave comes before every QRS in leads I and II, with a constant PR interval. The R–R interval is about 0.6 s (three large squares), so the rate is about 100 per minute, which is normal at 3 years.",
      },
      {
        prompt: "Measure the PR, QRS and QT intervals and work out the QTc.",
        answer:
          "PR about 0.12 s, QRS about 0.07 s, QT about 0.29 s. With an R–R of 0.6 s, Bazett's QTc = 0.29 / √0.6 ≈ 0.37 s. All are normal for her age.",
      },
      {
        prompt: "What is the QRS axis, and is it normal for her age?",
        answer:
          "About +80 to +90°: lead I has a small net positive QRS and aVF is strongly positive. Young children have more right ventricular forces than adults, so an axis this far right is normal at 3 years. V1 shows an rS complex, also normal.",
      },
      {
        prompt: "Are the inverted T waves in V1 and V2 a concern?",
        answer:
          "No. T waves in V1 (often also V2 and V3) are normally inverted from the end of the first week of life through childhood: the juvenile T-wave pattern. The opposite is the warning sign: an upright T wave in V1 in a child of this age suggests right ventricular hypertrophy. This is a normal ECG for age, and surgery can go ahead.",
      },
    ],
    citations: [RIJNBEEK, ACC_ATHLETE, PTBXL_CITE],
    licence: PTBXL_LICENCE,
    credit_line: ptbxlCredit("09736"),
    review_notes: "The original PTB-XL report reads 'sinus rhythm, normal ECG for age' (cardiologist-validated).",
  },
  {
    ...base,
    slug: "ec02-sinus-arrhythmia-4-years",
    sort_order: 2,
    title: "An irregular pulse in a well 4-year-old",
    age_group: "child",
    age_label: "4 years",
    teaching_point: "Respiratory sinus arrhythmia is normal in children",
    vignette:
      "A 4-year-old girl saw her family doctor for a cold. The doctor noticed that her pulse was irregular and referred her. She is active, has never fainted and has no murmur. Her ECG is below.",
    images: [
      ptbxl("14263", "ec02-sinus-arrhythmia-4y.png", "12-lead ECG of a 4-year-old girl: sinus rhythm with R–R intervals that lengthen and shorten.", "ECG of a 4-year-old girl."),
    ],
    questions: [
      {
        prompt: "Is the rhythm regular? Measure the shortest and longest R–R intervals on the lead II strip.",
        answer:
          "No. The R–R interval varies from about 0.53 s to 0.80 s, a heart rate swinging between about 75 and 113 per minute. The change is gradual: intervals lengthen and shorten in a smooth cycle.",
      },
      {
        prompt: "How do you know every beat still starts in the sinus node?",
        answer:
          "Every QRS has the same upright P wave in front of it in I and II, with the same PR interval (about 0.12 s). There are no early beats, no pauses without a P wave and no P waves without a QRS.",
      },
      {
        prompt: "What is the rhythm, and how could you confirm it at the bedside?",
        answer:
          "Sinus arrhythmia linked to breathing: the rate speeds up as she breathes in and slows as she breathes out. Watching the monitor or feeling the pulse while she breathes slowly shows the link, and the rhythm becomes regular when her heart rate rises, for example after running about.",
      },
      {
        prompt: "What would make you look further instead of reassuring?",
        answer:
          "Pauses with no P wave, P waves that change shape, early (premature) beats, a P wave not followed by a QRS, or symptoms such as fainting or poor exercise tolerance. None is present, so the parents can be reassured and no further tests are needed.",
      },
    ],
    citations: [RIJNBEEK, PTBXL_CITE],
    licence: PTBXL_LICENCE,
    credit_line: ptbxlCredit("14263"),
    review_notes: "The original PTB-XL report reads 'sinus arrhythmia, normal ECG' (cardiologist-validated).",
  },
  {
    ...base,
    slug: "ec03-svt-5-years",
    sort_order: 3,
    title: "Palpitations and tummy ache in a 5-year-old",
    age_group: "child",
    age_label: "5 years",
    teaching_point: "Recognising SVT and the PALS steps for a stable child",
    vignette:
      "A 5-year-old girl comes to the emergency department with 2 hours of a 'fast heart' and abdominal discomfort. She is alert and pink, capillary refill is 2 seconds and her blood pressure is normal for age. The first ECG was taken on arrival; the second after the tachycardia stopped.",
    images: [
      leipzig("x0021", "ec03-tachycardia.png", "12-lead ECG of a 5-year-old girl: regular narrow-complex tachycardia at about 245 per minute.", "ECG 1: during the tachycardia."),
      leipzig("x0021", "ec03-after.png", "12-lead ECG of the same girl in sinus rhythm at about 130 per minute.", "ECG 2: after the tachycardia stopped."),
    ],
    questions: [
      {
        prompt: "Describe ECG 1.",
        answer:
          "A regular narrow-complex tachycardia at about 245 per minute (R–R about 0.24 s, six small squares), with the same interval beat after beat. There are no normal P waves before the QRS complexes. A small extra notch at the end of the QRS in V1 may be a P wave conducted backwards from the ventricles. This is supraventricular tachycardia (SVT).",
      },
      {
        prompt: "How do you tell SVT from sinus tachycardia?",
        answer:
          "In the PALS algorithm, SVT in a child is usually 180 per minute or faster (220 or faster in an infant), with absent or abnormal P waves and almost no beat-to-beat change in rate. Sinus tachycardia is usually slower, has normal P waves before each QRS, and its rate varies with activity, fever or crying. The history helps too: SVT starts and stops suddenly.",
      },
      {
        prompt: "She is stable. What do you do, step by step?",
        answer:
          "Attach a monitor and record a 12-lead ECG. Try vagal manoeuvres first, without delaying treatment: in a 5-year-old, blowing hard through a straw or into a syringe, or ice water to the face. If they fail, give adenosine 0.1 mg/kg (maximum 6 mg) as a rapid IV push followed straight away by a saline flush, through a large vein close to the heart, while recording a rhythm strip. If that fails, give 0.2 mg/kg (maximum 12 mg). If she becomes unstable (poor perfusion, low blood pressure, drowsiness), use synchronised cardioversion at 0.5 to 1 J/kg, then 2 J/kg.",
      },
      {
        prompt: "Look at ECG 2. What do you check for, and what comes next?",
        answer:
          "Sinus rhythm at about 130 per minute with upright P waves in II and aVF and narrow QRS complexes. Always look for pre-excitation (a short PR and a delta wave) after SVT stops; there is none here. A normal sinus ECG does not rule out an accessory pathway that conducts only backwards (a concealed pathway). In this girl, an electrophysiology study showed AV nodal re-entrant tachycardia (AVNRT). Refer her to paediatric cardiology, and teach the family vagal manoeuvres.",
      },
    ],
    citations: [PALS_TACHY, PALS_2025, EHRA_AEPC, LEIPZIG_CITE],
    licence: LEIPZIG_LICENCE,
    credit_line: leipzigCredit("x0021"),
    review_notes:
      "Recorded during an electrophysiology study (the Leipzig set lists her diagnosis as AVNRT, age 5.0 years). The retrograde-P reading in V1 is offered as a possibility only.",
  },
  {
    ...base,
    slug: "ec04-wpw-11-years",
    sort_order: 4,
    title: "Two episodes of fast palpitations at 11",
    age_group: "child",
    age_label: "11 years",
    teaching_point: "Ventricular pre-excitation: short PR, delta wave, wide QRS; avoid AV nodal blockers",
    vignette:
      "An 11-year-old girl has had two episodes of a sudden, very fast heartbeat lasting 10 to 20 minutes, each stopping on its own. She is well today and her examination is normal. This is her resting ECG.",
    images: [
      ptbxl("10822", "ec04-wpw-11y.png", "12-lead ECG of an 11-year-old girl: short PR interval, slurred QRS upstroke and wide QRS.", "ECG of an 11-year-old girl at rest."),
    ],
    questions: [
      {
        prompt: "Measure the PR interval and QRS duration, and describe the start of the QRS.",
        answer:
          "PR about 0.08 s (short) and QRS about 0.11 s (wide). The QRS starts with a slow, slurred upstroke, a delta wave, best seen in I, II, V5 and V6. The ST segments are depressed in the lateral leads; these are secondary changes from the abnormal activation, not ischaemia. The rhythm is sinus at about 70 per minute with some sinus arrhythmia.",
      },
      {
        prompt: "What is the diagnosis?",
        answer:
          "Ventricular pre-excitation through an accessory pathway. In children, the AHA/ACCF/HRS criteria are a PR under 90 ms, a QRS over 90 ms and a delta wave; she meets all three. With episodes of tachycardia, this is Wolff–Parkinson–White (WPW) syndrome rather than an incidental WPW pattern.",
      },
      {
        prompt: "V1 is mainly negative. What does that suggest?",
        answer:
          "A negative QRS in V1 (sometimes called type B pre-excitation) suggests a right-sided pathway; a positive V1 suggests a left-sided one. This is only a first guess: the exact site is found at electrophysiology study.",
      },
      {
        prompt: "Which drugs should she avoid, and what is the definitive treatment?",
        answer:
          "Avoid AV nodal blockers such as digoxin and verapamil in pre-excitation. If she develops atrial fibrillation, they can let more impulses race down the pathway and cause ventricular fibrillation. Her regular SVT episodes can still be treated with vagal manoeuvres or adenosine, with a defibrillator ready. Refer her to paediatric electrophysiology: catheter ablation of the pathway is the usual curative treatment for symptomatic WPW in a school-age child.",
      },
    ],
    citations: [SURAWICZ, EHRA_AEPC, PACES_WPW, PTBXL_CITE],
    licence: PTBXL_LICENCE,
    credit_line: ptbxlCredit("10822"),
    review_notes:
      "The original PTB-XL report reads 'sinus rhythm with sinus arrhythmia, Wolff–Parkinson–White syndrome' (cardiologist-validated). The PACES/HRS statement is about asymptomatic patients and is cited for background only.",
  },
  {
    ...base,
    slug: "ec05-pjrt-14-years",
    sort_order: 5,
    title: "Breathless for three weeks, heart rate always 150",
    age_group: "adolescent",
    age_label: "14 years",
    teaching_point: "Long-RP tachycardia: PJRT and tachycardia-induced cardiomyopathy",
    vignette:
      "A 14-year-old boy has been tired and breathless on stairs for three weeks. At every visit his heart rate has been a regular 150 per minute. He has no fever. An echocardiogram shows a dilated left ventricle with an ejection fraction of 35%. ECG 1 is from admission; ECG 2 is in sinus rhythm.",
    images: [
      leipzig("x007", "ec05-tachycardia.png", "12-lead ECG of a 14-year-old boy: regular narrow-complex tachycardia at 150 per minute with inverted P waves in the inferior leads.", "ECG 1: during the tachycardia."),
      leipzig("x007", "ec05-sinus.png", "12-lead ECG of the same boy in sinus rhythm at about 92 per minute.", "ECG 2: in sinus rhythm."),
    ],
    questions: [
      {
        prompt: "Describe ECG 1. Where are the P waves?",
        answer:
          "A regular narrow-complex tachycardia at 150 per minute. Each QRS has a P wave in front of it, but the P waves are inverted in II, III and aVF and sit just past the middle of the cycle, so the RP interval (about 0.20 s) is a little longer than the PR (about 0.17 s). This is a long-RP tachycardia. The P waves merge into the T waves, so take these intervals as approximate.",
      },
      {
        prompt: "What is the differential diagnosis of a long-RP tachycardia, and which fits best?",
        answer:
          "Sinus tachycardia (ruled out: P waves are inverted inferiorly, unlike ECG 2), ectopic atrial tachycardia from a low atrial focus, atypical AV nodal re-entry, and permanent junctional reciprocating tachycardia (PJRT). An unchanging rate of 150 for weeks, with inverted inferior P waves, fits PJRT best. PJRT uses a slowly conducting accessory pathway, and in this boy the electrophysiology study found it in the right posteroseptal region, its usual site.",
      },
      {
        prompt: "Why is his ventricle dilated, and will it recover?",
        answer:
          "Tachycardia-induced cardiomyopathy: weeks of incessant tachycardia have worn out the left ventricle. Function usually recovers once the rhythm is controlled. In a multicentre series of 194 children with PJRT, the tachycardia was incessant in 47% and cardiomyopathy was found in 18%.",
      },
      {
        prompt: "How is PJRT treated?",
        answer:
          "Adenosine may stop it briefly, but it usually restarts within beats. In the same series, medicines alone controlled it completely in only 23% of children, while catheter ablation succeeded in 90% with no major complications. Refer him for ablation, and treat the heart failure meanwhile.",
      },
    ],
    citations: [KANG, EHRA_AEPC, LEIPZIG_CITE],
    licence: LEIPZIG_LICENCE,
    credit_line: leipzigCredit("x007"),
    review_notes:
      "Recorded during an electrophysiology study (Leipzig set: AVRT-PJRT, right posteroseptal pathway, age 14.3 years). The heart failure and echo findings are invented for teaching.",
  },
  {
    ...base,
    slug: "ec06-sinus-tachycardia-15-years",
    sort_order: 6,
    title: "Is this SVT? A febrile, dehydrated 15-year-old",
    age_group: "adolescent",
    age_label: "15 years",
    teaching_point: "Sinus tachycardia, and why QTc needs a repeat ECG at a normal rate",
    vignette:
      "A 15-year-old girl has had fever, vomiting and diarrhoea for 2 days. Her temperature is 38.9 °C and her mouth is dry. Her mother says her heart is racing and asks whether it is 'SVT'. The ECG is below.",
    images: [
      ptbxl("03818", "ec06-sinus-tachy-15y.png", "12-lead ECG of a 15-year-old girl: sinus tachycardia at about 105 per minute.", "ECG of a 15-year-old girl."),
    ],
    questions: [
      {
        prompt: "What is the rhythm?",
        answer:
          "Sinus tachycardia at about 105 per minute. Each QRS follows an upright P wave in I, II and aVF with a constant PR of about 0.16 s, and the R–R interval varies slightly (0.54 to 0.60 s).",
      },
      {
        prompt: "Which features argue against SVT?",
        answer:
          "Normal P waves before every QRS, a rate well under 180 per minute, and a little beat-to-beat variation. In the PALS algorithm these point to sinus tachycardia; SVT has absent or abnormal P waves and a fixed rate, usually 180 or more in a child.",
      },
      {
        prompt: "The QT is about 0.34 s. What is the QTc, and how far do you trust it?",
        answer:
          "With an R–R of about 0.57 s, Bazett's QTc = 0.34 / √0.57 ≈ 0.45 s, which looks borderline. But Bazett's formula over-corrects at fast heart rates, so the value is unreliable here. Repeat the ECG once she is rehydrated and her heart rate is normal before calling the QT long.",
      },
      {
        prompt: "What do you do next?",
        answer:
          "Treat the cause: rehydrate and treat the fever. Check potassium, magnesium and calcium, because vomiting and diarrhoea can lower them and that can lengthen the QT. Do not give antiarrhythmic drugs. Repeat the ECG when she is well.",
      },
    ],
    citations: [PALS_TACHY, PTBXL_CITE],
    licence: PTBXL_LICENCE,
    credit_line: ptbxlCredit("03818"),
    review_notes:
      "The original PTB-XL report reads 'sinus tachycardia, right axis, otherwise normal' (validated). The QT end was hard to pin down in lead II; 0.33 to 0.35 s.",
  },
  {
    ...base,
    slug: "ec07-first-degree-block-rheumatic-fever",
    sort_order: 7,
    title: "Fever and painful joints at 15",
    age_group: "adolescent",
    age_label: "15 years",
    teaching_point: "First-degree AV block as a minor Jones criterion",
    vignette:
      "A 15-year-old boy from a village near your hospital has had fever of 39 °C for 10 days, with painful swollen knees, then ankles, each settling as the next one flares. He had a sore throat about 3 weeks ago. ESR is 85 mm/h, CRP is raised and the ASO titre is 800 IU/mL. There is no murmur, and his echocardiogram shows normal valves. His ECG is below.",
    images: [
      ptbxl("20415", "ec07-first-degree-15y.png", "12-lead ECG of a 15-year-old boy: sinus rhythm with a PR interval of about 0.30 seconds.", "ECG of a 15-year-old boy."),
    ],
    questions: [
      {
        prompt: "Describe the rhythm and measure the PR interval.",
        answer:
          "Sinus rhythm at about 65 per minute. Every P wave is followed by a QRS, and the PR interval is the same on every beat at about 0.30 s (seven to eight small squares). This is first-degree AV block. A PR above 0.20 s is prolonged even in adults, so 0.30 s is clearly long at 15.",
      },
      {
        prompt: "Apply the revised Jones criteria. Does he have acute rheumatic fever?",
        answer:
          "India counts as a moderate- to high-risk population. Major: migratory polyarthritis. Minor: fever, raised ESR and CRP, and a prolonged PR interval. Preceding streptococcal infection: raised ASO. One major plus two or more minor criteria, with evidence of a recent streptococcal infection, makes a first episode of acute rheumatic fever highly likely.",
      },
      {
        prompt: "Does the long PR mean he has carditis?",
        answer:
          "No. A prolonged PR is a minor criterion and does not count as carditis on its own. Carditis is diagnosed clinically or on Doppler echocardiography, which can show valve involvement that is not audible (subclinical carditis). His echo is normal, so the PR stays a minor criterion. If carditis were present, the PR could not also be counted as a minor criterion.",
      },
      {
        prompt: "What is the plan?",
        answer:
          "Treat the streptococcal infection with penicillin, give aspirin or another NSAID for the arthritis, and start secondary prophylaxis with benzathine penicillin G every 3 to 4 weeks; its duration depends on whether carditis is present, so follow your national or WHO guidance. Repeat the ECG and echo: the PR usually returns to normal as the illness settles.",
      },
    ],
    citations: [GEWITZ, CDC_JONES, PTBXL_CITE],
    licence: PTBXL_LICENCE,
    credit_line: ptbxlCredit("20415"),
    review_notes:
      "The PTB-XL report for this record was machine-generated and never confirmed ('first-degree AV block'); the PR of about 0.30 s was measured here on every beat. Fever thresholds differ between risk groups, so the vignette uses 39 °C, which meets both.",
  },
  {
    ...base,
    slug: "ec08-rsr-right-axis-asd",
    sort_order: 8,
    title: "A murmur and a fixed split second sound at 16",
    age_group: "adolescent",
    age_label: "16 years",
    teaching_point: "rSr′ in V1 with right axis deviation: think of right ventricular volume load (secundum ASD)",
    vignette:
      "At a school health check, a 16-year-old boy is found to have a soft ejection systolic murmur at the upper left sternal border and a widely split second heart sound that does not change with breathing. He says he gets tired a little sooner than his friends at football. This is his ECG.",
    images: [
      ptbxl("09941", "ec08-rsr-rad-16y.png", "12-lead ECG of a 16-year-old boy: sinus rhythm, right axis deviation and an rSr′ pattern in V1.", "ECG of a 16-year-old boy."),
    ],
    questions: [
      {
        prompt: "Describe the ECG.",
        answer:
          "Sinus rhythm at about 55 per minute (slow, but common in a fit teenager). PR about 0.16 s and QRS about 0.09 s. Lead I is mainly negative (rS) and aVF is positive, so the axis is to the right, about +100 to +110°. V1 shows an rSr′ complex.",
      },
      {
        prompt: "What does the rSr′ in V1 mean?",
        answer:
          "It is an incomplete right bundle branch block pattern. In children aged 4 to 16 the AHA/ACCF/HRS criteria for incomplete RBBB use a QRS of 90 to 100 ms; his is about 90 ms. An rSr′ on its own is common in healthy children, so it is not a diagnosis by itself. Together with right axis deviation, an ejection murmur and a fixed split second sound, it points to right ventricular volume overload, most often from an ostium secundum atrial septal defect.",
      },
      {
        prompt: "What test confirms the diagnosis?",
        answer:
          "Transthoracic echocardiography: it shows the type and size of the defect, the direction of the shunt, the right heart size and the pulmonary pressure, and whether the defect can be closed with a device.",
      },
      {
        prompt: "If the axis pointed up and to the left instead, which defect would you suspect?",
        answer:
          "An rSr′ with left axis deviation (a superior axis) suggests an ostium primum ASD, part of the atrioventricular septal defect family, often with a long PR. Right axis deviation, as here, fits a secundum defect.",
      },
    ],
    citations: [SURAWICZ, PTBXL_CITE],
    licence: PTBXL_LICENCE,
    credit_line: ptbxlCredit("09941"),
    review_notes:
      "The original PTB-XL report (validated) reads 'sinus rhythm, right axis, left posterior fascicular block, incomplete RBBB'. Nothing is known about this boy's heart structure; the ASD story is invented. Secundum versus primum axis teaching is textbook teaching and is not from the cited sources.",
  },
  {
    ...base,
    slug: "ec09-lvh-strain-hcm",
    sort_order: 9,
    title: "Collapse while running at 15",
    age_group: "adolescent",
    age_label: "15 years",
    teaching_point: "LVH with repolarisation changes and exertional syncope: suspect hypertrophic cardiomyopathy",
    vignette:
      "A 15-year-old girl collapsed while running at a school sports day and recovered within a minute. Her uncle died suddenly at 32. She has a systolic murmur at the left sternal border. Note that this ECG is drawn at half the standard gain (5 mm/mV).",
    images: [
      ptbxl("11106", "ec09-lvh-strain-15y.png", "12-lead ECG of a 15-year-old girl drawn at half gain: very tall QRS voltages with deep T-wave inversion in the lateral leads.", "ECG of a 15-year-old girl, drawn at half gain (5 mm/mV)."),
    ],
    questions: [
      {
        prompt: "Why does the gain matter, and what are the QRS voltages?",
        answer:
          "At 5 mm/mV every complex is half its true height, so double what you measure. R in V5 is about 5.6 mV (56 mm at standard gain) and S in V1 is about 2.1 mV, so SV1 + RV5 is about 7.7 mV. These are very large voltages: left ventricular hypertrophy.",
      },
      {
        prompt: "Describe the ST segments and T waves.",
        answer:
          "Deep T-wave inversion in I, aVL and V3 to V6, smaller inversion in II, with ST depression in the lateral leads. LVH with these repolarisation changes is often called the 'strain' pattern. The rhythm is sinus bradycardia at about 53 per minute.",
      },
      {
        prompt: "Could this just be an athlete's heart?",
        answer:
          "No. The international criteria for athletes' ECGs call T-wave inversion in the lateral or inferior leads, and any ST depression, abnormal in every athlete; they always need investigation. With exertional syncope and a relative who died suddenly young, hypertrophic cardiomyopathy (HCM) is the leading diagnosis.",
      },
      {
        prompt: "What happens next?",
        answer:
          "No competitive sport or strenuous exercise until a cardiologist has assessed her. Arrange echocardiography (wall thickness as a z-score in children, and outflow obstruction at rest and on provocation), cardiac MRI, ambulatory ECG monitoring and an exercise test. Offer genetic testing and screening of first-degree relatives. Unexplained syncope is a risk factor for sudden death in HCM, so the cardiologist will consider an implantable defibrillator.",
      },
    ],
    citations: [DREZNER, ACC_ATHLETE, OMMEN, PTBXL_CITE],
    licence: PTBXL_LICENCE,
    credit_line: ptbxlCredit("11106"),
    review_notes:
      "The PTB-XL report for this record was machine-generated and unconfirmed ('LVH with strain'); voltages and T waves were measured here. Nothing is known about this girl's diagnosis; the HCM story is invented. The HCM work-up list comes from the guideline's scope, not its full text.",
  },
  {
    ...base,
    slug: "ec10-isolated-voltage-athlete",
    sort_order: 10,
    title: "Pre-participation ECG in a 17-year-old footballer",
    age_group: "adolescent",
    age_label: "17 years",
    teaching_point: "Isolated LVH voltage criteria in an athlete are a training-related finding",
    vignette:
      "A 17-year-old boy (183 cm, 90 kg) plays football at state level and needs a pre-participation check. He has no symptoms and no family history of sudden death, and his examination and blood pressure are normal.",
    images: [
      ptbxl("04663", "ec10-voltage-17y.png", "12-lead ECG of a 17-year-old boy: sinus rhythm with tall QRS voltages and normal ST segments and T waves.", "ECG of a 17-year-old boy."),
    ],
    questions: [
      {
        prompt: "Describe the rhythm and intervals.",
        answer: "Sinus rhythm at about 72 per minute, PR about 0.13 s, QRS about 0.08 s and an axis of about +60°.",
      },
      {
        prompt: "Do the voltages meet a criterion for LVH?",
        answer:
          "Yes. S in V1 is about 1.7 mV and R in V5 about 2.5 mV, so SV1 + RV5 is about 4.2 mV (42 mm), above the Sokolow–Lyon cut-off of 35 mm.",
      },
      {
        prompt: "What do the ST segments and T waves show, and what would have worried you?",
        answer:
          "They are normal: no ST depression, T waves upright in I, II and V4 to V6, and no pathological Q waves. T-wave inversion in the lateral or inferior leads, or any ST depression, would be abnormal in an athlete and would need investigation for hypertrophic cardiomyopathy.",
      },
      {
        prompt: "Does he need further tests before playing?",
        answer:
          "No. Under the international criteria for athletes' ECGs, isolated QRS voltage criteria for LVH are a training-related finding that needs no further tests in an athlete without symptoms, with a normal examination and no family history. Voltage criteria on their own are also unreliable in teenagers. He can play, with the usual advice to report chest pain, fainting or palpitations.",
      },
    ],
    citations: [DREZNER, ACC_ATHLETE, PTBXL_CITE],
    licence: PTBXL_LICENCE,
    credit_line: ptbxlCredit("04663"),
    review_notes:
      "The original PTB-XL report (validated) says the voltages are prominent but 'not definite abnormalities at this age'. The football story is invented; height and weight are from the record.",
  },
];
