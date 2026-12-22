// Blood gas cases, batch 2: ten cases (6 ABG module, 4 VBG module), written
// on 22 Dec 2026. Six are built on the values in an open-access case report
// (CC BY 4.0); the credit line on each case says which values were added or
// recalculated. Four are constructed teaching cases with values checked
// against Henderson–Hasselbalch. Every case was checked against its sources
// before publishing as AI-checked. The seed loads cases as drafts; they are
// published in Supabase.

import type { CaseRecord, Citation } from "../src/lib/types";

const cite = (text: string, checked: Citation["checked"]): Citation => ({ text, checked });

const CVETKOVIC = cite("Cvetkovic et al. Rapid ammonia clearance using intensified continuous kidney replacement therapy in a neonate with type 1 citrullinemia. Cureus 2026;18(10):e117930", "full text");
const HABERLE = cite("Häberle et al. Suggested guidelines for the diagnosis and management of urea cycle disorders (Tables 4 and 5; revised in 2019, revision not read). Orphanet J Rare Dis 2012;7:32", "full text");
const ABDULSALAM = cite("Abdulsalam and Obaisi. A neonatal salt-wasting crisis mimicking congenital adrenal hyperplasia: transient pseudohypoaldosteronism. Cureus 2026;18(4):e107777", "full text");
const MATHEW_PPHN = cite("Mathew and Lakshminrusimha. Persistent pulmonary hypertension in the newborn (Table 1: differential diagnosis of hypoxaemia, hyperoxia test). Children 2017;4(8):63", "full text");
const ALY = cite("Aly et al. Acquired methemoglobinemia in infancy secondary to diarrhea: a case report. Pan Afr Med J 2024;49:17", "full text");
const ABU_SIRHAN = cite("Abu Sirhan et al. Uncommon presentation of cystic fibrosis (hypokalaemic hypochloraemic metabolic alkalosis). Cureus 2023;15(9):e45186", "full text");
const FARRELL = cite("Farrell et al. Diagnosis of cystic fibrosis: consensus guidelines from the Cystic Fibrosis Foundation. J Pediatr 2017", "abstract");
const SINGHANIA = cite("Singhania et al. Distal renal tubular acidosis: a conundrum of short stature, failure to thrive, rickets and nephrocalcinosis. Cureus 2025;17(8):e90337", "full text");
const SANTOSO = cite("Santoso et al. Distal renal tubular acidosis presenting with acute hypokalaemic paralysis. BMC Nephrol 2022;23:248", "full text");
const BAIRD = cite("Baird. Preanalytical considerations in blood gas analysis. Biochem Med (Zagreb) 2013;23(1):19–27", "full text");
const THEKKEVEEDU = cite("Kalikkot Thekkeveedu et al. Hypochloremia secondary to diuretics in preterm infants. Glob Pediatr Health 2021;8", "abstract");
const QURESHI = cite("Qureshi et al. Infantile thiamine deficiency: redefining the clinical patterns (Srinagar). Nutrition 2021;84:111097", "abstract");
const SHENOY = cite("Shenoy et al. Thiamine-responsive pulmonary hypertension in exclusively breastfed infants (Mangaluru). J Trop Pediatr 2024;70(5)", "abstract");
const GHAREEB = cite("Ghareeb et al. Delayed presentation of salt-wasting congenital adrenal hyperplasia due to 3β-hydroxysteroid dehydrogenase deficiency in an infant. Cureus 2026;18(5):e108805", "full text");

const fromReport = (report: string, changes: string) => ({
  images: [],
  licence: "Case report: CC BY 4.0. Case text: written for this app.",
  credit_line: `Built on the values reported by ${report} (CC BY 4.0). ${changes} Story shortened; questions and answers written for this app.`,
  review_notes: null,
  reviewed_by: null,
  status: "draft" as const,
});

const constructed = {
  images: [],
  licence: "Original teaching case written for this app",
  credit_line:
    "Constructed teaching case. Values checked for internal consistency with the Henderson–Hasselbalch equation; facts and thresholds from the cited sources.",
  review_notes: null,
  reviewed_by: null,
  status: "draft" as const,
};

export const bloodGasBatch2: CaseRecord[] = [
  {
    ...fromReport(
      "Cvetkovic et al., Cureus 2026",
      "The report gives no pCO2; 27 mmHg is calculated from its pH and bicarbonate.",
    ),
    slug: "bg11-neonatal-hyperammonaemia",
    module: "vbg",
    sort_order: 11,
    title: "Day-6 baby who stops feeding and starts fitting",
    age_group: "newborn",
    age_label: "Term, day 6",
    teaching_point: "Respiratory alkalosis in an encephalopathic newborn: check ammonia; urea cycle disorder",
    vignette:
      "A term boy (3.3 kg), exclusively breastfed, went home well on day 3. He is readmitted on day 6 with poor feeding and repeated regurgitation. Examination on admission is normal, but within 8 hours he becomes lethargic and has three focal seizures. He breathes fast with clear lungs. There is no fever and his parents are not related. A venous gas with electrolytes is sent:",
    samples: [
      {
        label: "Venous, on admission",
        sample_type: "VBG",
        values: {
          ph: 7.44,
          pco2: 27,
          hco3: 17.7,
          lactate: 5.2,
          na: 141,
          k: 5.6,
          glucose_mgdl: 67,
          ammonia_umol: 478,
          other: [{ label: "Urea nitrogen", value: "below 1.8", unit: "mmol/L" }],
        },
      },
    ],
    extra_findings:
      "AST 38 U/L, ALT 24 U/L, creatinine 40 µmol/L, CRP 11.8 mg/L. Total bilirubin 266 µmol/L, direct 15.6.",
    questions: [
      {
        prompt: "Classify the acid–base disorder.",
        answer:
          "The pH is normal to high (7.44) with a low pCO2 (27) and a low HCO3: a primary respiratory alkalosis. An acute fall of 13 mmHg should lower HCO3 only to about 21; 17.7 is lower, which fits either compensation over a day or an added lactic acidosis (lactate 5.2). A primary metabolic acidosis is unlikely, because that would leave the pH low.",
      },
      {
        prompt: "Why does this pattern make you send an ammonia at once?",
        answer:
          "Ammonia stimulates the respiratory centre, so a newborn with encephalopathy and an unexplained respiratory alkalosis has hyperammonaemia until proven otherwise. A urea cycle disorder classically gives this picture with a low blood urea, as here, and little or no acidosis. An organic acidaemia gives hyperammonaemia with a high anion gap acidosis and ketosis instead. Sepsis is the common look-alike, so send cultures too, but do not wait on them.",
      },
      {
        prompt: "What do you do in the first hour while the diagnosis is being made?",
        answer:
          "Stop all protein (feeds and amino acids) and give high glucose with lipid to stop the body breaking down its own protein, as this team did. Under metabolic team advice, start intravenous ammonia scavengers (this baby had sodium benzoate). The European guideline also starts intravenous L-arginine, with carnitine, vitamin B12 and biotin, while the cause is unknown. Take samples for plasma amino acids and urine orotic acid, but do not delay treatment for them. Repeat ammonia every 3 hours, and prepare for dialysis now: at 250 to 500 µmol/L the guideline starts it if ammonia is not falling fast within 3 to 6 hours.",
      },
      {
        prompt: "His ammonia is still 382 after 13 hours of standard dialysis. What then?",
        answer:
          "The authors note that kidney replacement therapy is indicated when ammonia is 300 to 500 µmol/L with moderate or severe encephalopathy, coma or seizures despite medical treatment. Standard settings cleared ammonia slowly here; an intensified haemodialysis prescription with higher blood and dialysate flows brought it from 382 to 92 within 10 hours, and his seizures stopped. Plasma citrulline was 2,889 µmol/L, and gene testing confirmed type 1 citrullinaemia (ASS1).",
      },
    ],
    citations: [CVETKOVIC, HABERLE],
  },
  {
    ...fromReport(
      "Abdulsalam and Obaisi, Cureus 2026",
      "pCO2 was not reported and is left out.",
    ),
    slug: "bg12-salt-losing-crisis-pha",
    module: "vbg",
    sort_order: 12,
    title: "Four-week-old in shock with a potassium of 9.8",
    age_group: "newborn",
    age_label: "Term, 4 weeks",
    teaching_point: "Salt-losing crisis (low Na, high K, acidosis): CAH or pseudohypoaldosteronism?",
    vignette:
      "A formula-fed term boy is brought in at 4 weeks after 2 days of non-bilious vomiting. He has passed no urine for 24 hours and is very drowsy. He is cold, mottled and poorly perfused, with weak femoral pulses. His genitalia are normal, with no hyperpigmentation. His newborn screen, including 17-hydroxyprogesterone, was negative. A capillary gas and serum chemistry are sent:",
    samples: [
      {
        label: "Capillary, on arrival",
        sample_type: "capillary",
        values: { ph: 7.18, hco3: 13, be: -13.9, na: 119, k: 9.8, cl: 89, lactate: 4.7, glucose_mgdl: 82, urea_mgdl: 134, albumin_gdl: 3.7 },
      },
    ],
    extra_findings:
      "Creatinine 3.16 mg/dL. ECG: wide QRS and QTc 533 ms. Before steroids: cortisol 806 nmol/L (high), 17-hydroxyprogesterone 17 nmol/L (normal), aldosterone above 1,000 ng/dL (very high).",
    questions: [
      {
        prompt: "Describe the acid–base and electrolyte picture.",
        answer:
          "Metabolic acidosis (pH 7.18, HCO3 13, BE −13.9) with severe hyponatraemia and life-threatening hyperkalaemia, plus acute kidney injury. The anion gap is 119 − (89 + 13) = 17, mildly raised by lactate 4.7 and kidney failure. No pCO2 was reported; Winter's formula expects about 1.5 × 13 + 8 = 27.5 (±2) if he is compensating.",
      },
      {
        prompt: "What do you do first?",
        answer:
          "Treat the potassium and the shock together. He had two 20 mL/kg boluses of 0.9% saline, intravenous calcium gluconate to protect the heart, nebulised salbutamol, insulin with dextrose, and sodium bicarbonate 1 mEq/kg. Take blood for cortisol, ACTH, 17-hydroxyprogesterone, renin and aldosterone before the first hydrocortisone dose, then give stress-dose hydrocortisone without waiting for the results, because missed adrenal crisis kills.",
      },
      {
        prompt: "Why is this probably not congenital adrenal hyperplasia?",
        answer:
          "Salt-wasting CAH gives low cortisol with high 17-hydroxyprogesterone (in 21-hydroxylase deficiency) and low aldosterone. Here cortisol was high before steroids, 17-hydroxyprogesterone and the newborn screen were normal, and aldosterone was very high. A high aldosterone with salt wasting means the kidney is not responding to it: pseudohypoaldosteronism.",
      },
      {
        prompt: "What investigation finds the cause, and what does it change?",
        answer:
          "A renal ultrasound. He had bilateral hydronephrosis, and a later micturating cystourethrogram showed posterior urethral valves with grade 5 reflux. Obstruction, urinary infection and severe dehydration can cause transient (secondary) pseudohypoaldosteronism. His electrolytes corrected within 48 hours with fluids, followed by a polyuric phase, so he needed surgery for the valves, not lifelong steroids. In any infant with a salt-losing crisis and a normal cortisol, look at the urinary tract.",
      },
    ],
    citations: [ABDULSALAM],
  },
  {
    ...constructed,
    slug: "bg13-tga-hyperoxia-test",
    module: "abg",
    sort_order: 13,
    title: "Blue newborn who stays blue in 100% oxygen",
    age_group: "newborn",
    age_label: "Term, 6 h",
    teaching_point: "Hyperoxia test: cyanotic heart disease versus lung disease versus PPHN",
    vignette:
      "A term boy (3.2 kg), born after an uncomplicated pregnancy with no antenatal scan after 20 weeks, is noticed to be blue at 2 hours. He breathes a little fast but without effort, and has no murmur. SpO2 is 72% in the right hand and 70% in the foot. Chest X-ray shows clear lungs with a narrow upper mediastinum. A right radial arterial gas is taken in air, and again after 10 minutes in 100% oxygen:",
    samples: [
      { label: "Right radial, in air", sample_type: "ABG", values: { ph: 7.33, pco2: 36, po2: 32, hco3: 18.3, be: -7, lactate: 3.1 } },
      { label: "Right radial, FiO2 1.0", sample_type: "ABG", values: { ph: 7.34, pco2: 35, po2: 38, hco3: 18.2, be: -7 } },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "Interpret the gases.",
        answer:
          "Severe hypoxaemia (pO2 32) with a normal pCO2 and a mild metabolic acidosis (HCO3 18, lactate 3.1) from poor oxygen delivery. In 100% oxygen the pO2 rises by only 6 mmHg, to 38.",
      },
      {
        prompt: "How does the hyperoxia test separate the three main causes of a blue newborn?",
        answer:
          "In lung disease the pO2 usually rises above 150 mmHg in 100% oxygen and the pCO2 is often high. In cyanotic heart disease with mixing or a fixed right-to-left shunt the pO2 usually stays below 100 (often below 50) and the pCO2 is normal or low, as here. In PPHN the pO2 often rises above 100 but swings, and there is often a gap between pre- and post-ductal saturations. Most units now go straight to echo, because the test exposes the baby to high oxygen.",
      },
      {
        prompt: "The pre- and post-ductal saturations are almost the same. What lesion fits best, and why does it matter now?",
        answer:
          "A no-effort cyanosis with clear lungs, a narrow mediastinum (egg on a string) and no murmur fits transposition of the great arteries with an intact septum. The two circulations run in parallel, so survival depends on mixing at the atrial septum and the duct. Hold oxygen to what is needed, because it does not fix the problem.",
      },
      {
        prompt: "What are the next steps?",
        answer:
          "Start a prostaglandin E1 infusion to keep the duct open, watching for apnoea, and get an urgent echo. If the atrial septum is restrictive, a balloon atrial septostomy is the life-saving step before an arterial switch operation, usually within the first weeks of life. Correct the acidosis by improving oxygen delivery, not with bicarbonate alone.",
      },
    ],
    citations: [MATHEW_PPHN],
    review_notes: null,
  },
  {
    ...fromReport(
      "Aly et al., Pan Afr Med J 2024",
      "The first bicarbonate is recalculated (10.7, from the report's pH and pCO2), and the pO2 on oxygen is added for teaching; the report gives neither.",
    ),
    slug: "bg14-methaemoglobinaemia-diarrhoea",
    module: "abg",
    sort_order: 14,
    title: "Six-week-old with diarrhoea whose saturation won't rise",
    age_group: "infant",
    age_label: "6 weeks",
    teaching_point: "Saturation gap: methaemoglobinaemia with gastroenteritis in a young infant",
    vignette:
      "A previously well 6-week-old boy has had fever (up to 38.3 °C), two vomits and five watery stools in a day, and is feeding poorly. He looks dusky. SpO2 is 86% and does not rise on 2 L/min nasal oxygen; he is tachycardic and tachypnoeic with a capillary refill of 2 to 3 seconds. Chest X-ray is normal. A blood gas with co-oximetry is run:",
    samples: [
      {
        label: "Arterial, on 2 L/min oxygen",
        sample_type: "ABG",
        values: { ph: 7.21, pco2: 27.8, po2: 98, hco3: 10.7, lactate: 2.1, other: [{ label: "Methaemoglobin", value: "63.8", unit: "%" }] },
      },
      {
        label: "Capillary, 6 h after methylene blue",
        sample_type: "capillary",
        values: { ph: 7.26, pco2: 27.4, hco3: 11.9, lactate: 2.0, other: [{ label: "Methaemoglobin", value: "2", unit: "%" }] },
      },
    ],
    extra_findings:
      "Hb 9.6 g/dL, WBC 34.9 × 10³/µL, CRP 23.2 mg/L. Stool PCR: enteroaggregative E. coli.",
    questions: [
      {
        prompt: "The pO2 is 98 but the oximeter reads 86%. Explain the gap.",
        answer:
          "Methaemoglobin carries iron in the ferric state, which cannot carry oxygen. The pO2 measures dissolved oxygen and stays normal, and a blood gas machine without co-oximetry calculates a normal saturation from it, so it misleads. Pulse oximeters read methaemoglobin poorly and tend to sit in the mid-80s whatever you do. A saturation that will not rise with oxygen, with a normal pO2 and no lung disease on the film, means measure methaemoglobin by co-oximetry.",
      },
      {
        prompt: "Interpret the acid–base status.",
        answer:
          "Metabolic acidosis (pH 7.21, HCO3 10.7) with a low pCO2. Winter's formula expects 1.5 × 10.7 + 8 = 24 (±2); 27.8 is a little high, so he is tiring or not fully compensating. In an infant with diarrhoea, part of this is bicarbonate lost in stool. After a saline bolus his lactate rose to 8.1, because a methaemoglobin near 64% starves the tissues of oxygen.",
      },
      {
        prompt: "Why do young infants with diarrhoea get methaemoglobinaemia?",
        answer:
          "Gut infection, here enteroaggregative E. coli, increases the conversion of dietary nitrate to nitrite, which oxidises haemoglobin. Young infants are more vulnerable because fetal haemoglobin oxidises more easily. Also ask about well water, oxidising drugs and topical anaesthetics, and think of congenital causes if it recurs.",
      },
      {
        prompt: "How is it treated?",
        answer:
          "Methylene blue 1 to 2 mg/kg intravenously (1% solution) for a symptomatic infant or a high level; he got 2 mg/kg and was at 2% six hours later. Check G6PD status where you can, because methylene blue can cause haemolysis and fails in G6PD deficiency. Treat the trigger too: his methaemoglobin kept fluctuating until a hydrolysed formula stopped the diarrhoea.",
      },
    ],
    citations: [ALY],
  },
  {
    ...fromReport("Abu Sirhan et al., Cureus 2023", "Values as reported."),
    slug: "bg15-cf-pseudo-bartter",
    module: "vbg",
    sort_order: 15,
    title: "Five-month-old who is dry without vomiting or diarrhoea",
    age_group: "infant",
    age_label: "5 months",
    teaching_point: "Hypochloraemic metabolic alkalosis without vomiting: use the urine chloride; cystic fibrosis",
    vignette:
      "A previously healthy 5-month-old girl is brought in during a very hot summer with weight loss and dehydration. There has been no fever, vomiting, diarrhoea or poor feeding, and no cough. Her parents' prenatal carrier screen for common CFTR variants was normal. She has dry mucosa, sunken eyes and reduced urine output; heart rate 145/min, blood pressure 85/62 mmHg (normal), weight 5.2 kg (3rd centile). A venous gas and electrolytes show:",
    samples: [
      { label: "Venous, on admission", sample_type: "VBG", values: { ph: 7.68, pco2: 30, hco3: 35, na: 124, k: 2.6, cl: 73 } },
    ],
    extra_findings: "Urine chloride below 15 mmol/L. Stool chloride 12 mmol/L. Sweat chloride 125 mmol/L (laboratory normal below 29).",
    questions: [
      {
        prompt: "Classify the acid–base disorder.",
        answer:
          "Severe metabolic alkalosis (pH 7.68, HCO3 35) with low chloride, potassium and sodium. Expected pCO2 is 0.7 × 35 + 21 = 45.5 (±2). Her pCO2 of 30 is far lower, so there is also a respiratory alkalosis, which is why the pH is so high. Crying or distress while sampling can do this; recheck before acting on the pCO2 alone.",
      },
      {
        prompt: "Blood pressure is normal. How does the urine chloride narrow the cause?",
        answer:
          "In a normotensive child with hypokalaemic hypochloraemic alkalosis, a low urine chloride (below about 15 to 20) means chloride is being lost outside the kidney: vomiting, chloride-losing diarrhoea, or sweat. A high urine chloride means the kidney is losing it: Bartter or Gitelman syndrome, or diuretics. Hers is below 15, and with no vomiting and a normal stool chloride the remaining route is the skin.",
      },
      {
        prompt: "What test confirms the diagnosis, and does a normal prenatal screen rule it out?",
        answer:
          "A sweat chloride test, which the CF Foundation guideline makes the basis of diagnosis; 125 mmol/L is far into the cystic fibrosis range (60 or more). A normal carrier screen does not exclude CF, because panels test only common variants. She was homozygous for a rarer CFTR variant on sequencing, and her 4-year-old sister with recurrent chest infections had the same variant. Hot weather and breastfeeding (breast milk is low in salt) make this presentation more likely.",
      },
      {
        prompt: "How is she treated?",
        answer:
          "Rehydrate with isotonic saline and replace potassium; the alkalosis corrects as chloride and volume are restored. She went home on sodium chloride supplements alone and was referred to a CF centre.",
      },
    ],
    citations: [ABU_SIRHAN, FARRELL],
  },
  {
    ...fromReport(
      "Singhania et al., Cureus 2025",
      "The report gives pH, bicarbonate, potassium and urine pH; pCO2 (19, calculated from pH and bicarbonate), sodium and chloride are added for teaching.",
    ),
    slug: "bg16-distal-rta-rickets",
    module: "abg",
    sort_order: 16,
    title: "13-year-old with rickets that vitamin D did not fix",
    age_group: "adolescent",
    age_label: "13 years",
    teaching_point: "Normal anion gap acidosis with alkaline urine and hypokalaemia: distal renal tubular acidosis",
    vignette:
      "A 13-year-old girl from West Bengal has had poor growth, bone pain, proximal muscle weakness and passing large amounts of urine for 3 to 4 years. Several courses of vitamin D and calcium did not help. She is 96 cm tall (−7 SD) and weighs 18 kg, with widened wrists, genu valgum, a protuberant abdomen and exaggerated lumbar lordosis. Wrist X-ray shows cupping, fraying and splaying. An arterial gas and electrolytes:",
    samples: [
      { label: "Arterial", sample_type: "ABG", values: { ph: 7.23, pco2: 19, hco3: 7.6, na: 136, k: 1.3, cl: 117 } },
    ],
    extra_findings:
      "Urine pH 6.6. Phosphate 2.34 mg/dL, corrected calcium 8.6 mg/dL, 25-OH vitamin D 27 ng/mL, urine calcium:creatinine 0.3. Ultrasound: medullary nephrocalcinosis.",
    questions: [
      {
        prompt: "Classify the disorder and calculate the anion gap.",
        answer:
          "Severe metabolic acidosis (pH 7.23, HCO3 7.6). Winter's formula expects 1.5 × 7.6 + 8 = 19.4 (±2), and her pCO2 is 19, so compensation is appropriate. Anion gap = 136 − (117 + 7.6) = 11.4: a normal anion gap, hyperchloraemic acidosis.",
      },
      {
        prompt: "What does a urine pH of 6.6 tell you here?",
        answer:
          "With a serum bicarbonate of 7.6, healthy kidneys should make the urine very acid (pH below 5.5). A urine pH of 6.6 means the distal nephron cannot secrete hydrogen ions: distal (type 1) RTA. In proximal (type 2) RTA the urine can still be acidified once the serum bicarbonate falls low. The urine anion gap (Na + K − Cl) is positive in distal RTA, because little ammonium is excreted; it is negative when the kidney responds normally, as in diarrhoea.",
      },
      {
        prompt: "Which other findings point to distal rather than proximal RTA?",
        answer:
          "Hypercalciuria (calcium:creatinine 0.3) and medullary nephrocalcinosis, from bone buffering of acid, alkaline urine and low urine citrate. Severe hypokalaemia (1.3) also fits, and can present as acute hypokalaemic paralysis. Rickets from chronic acidosis does not heal with vitamin D alone.",
      },
      {
        prompt: "How do you start treatment?",
        answer:
          "Correct the potassium first: at 1.3 mmol/L she is at risk of paralysis and arrhythmia, and giving alkali alone drives potassium into cells and makes it worse. Then give alkali with potassium; she had potassium citrate providing 2 mEq/kg/day of alkali and 2 mEq/kg/day of potassium. At 3 months her bicarbonate was 18 and potassium 3.2, the rickets had begun to heal, and she grew 10 cm in 6 months. Look for causes such as autoimmune disease; a genetic cause is common in children.",
      },
    ],
    citations: [SINGHANIA, SANTOSO],
  },
  {
    ...constructed,
    slug: "bg17-air-bubble-sample-error",
    module: "abg",
    sort_order: 17,
    title: "A ventilated baby's gas that looks too good",
    age_group: "newborn",
    age_label: "Term, day 2",
    teaching_point: "Preanalytical error: an air bubble in the syringe; check that the gas fits the baby",
    vignette:
      "A term baby on day 2 is ventilated for pneumonia on SIMV, FiO2 0.40, with SpO2 90 to 91%. A gas is drawn from the umbilical arterial line. The syringe has a visible air bubble that is not expelled, and it waits 20 minutes before it is run. The junior resident plans to cut the ventilator rate. A senior asks for a repeat, drawn carefully and run at once:",
    samples: [
      { label: "Umbilical artery, syringe with air bubble", sample_type: "ABG", values: { ph: 7.48, pco2: 30, po2: 140, hco3: 21.6 } },
      { label: "Umbilical artery, repeat run at once", sample_type: "ABG", values: { ph: 7.34, pco2: 47, po2: 52, hco3: 24.5 } },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "Before reading the numbers, why should the first result have raised doubt?",
        answer:
          "A pO2 of 140 cannot coexist with an SpO2 of 90%. At that pO2 haemoglobin is fully saturated. When a gas does not fit the baby in front of you, suspect the sample before you change the ventilator.",
      },
      {
        prompt: "How does air in the syringe change the result?",
        answer:
          "Room air has a pO2 of about 150 mmHg and almost no CO2. A bubble pulls the sample's pO2 toward 150 (up here, down in a sample with a very high pO2), lowers the pCO2 and raises the pH. Shaking, as in a pneumatic tube, speeds this up. Expel bubbles at once and cap the syringe.",
      },
      {
        prompt: "Name three other preanalytical errors and their effects.",
        answer:
          "Delay: the cells keep metabolising, so pO2 falls (about 2 mmHg per hour at room temperature), pCO2 rises (about 1 per hour) and pH falls (0.02 to 0.03 per hour), faster with a high white count; run samples within 15 minutes if you need the pO2. Excess liquid heparin dilutes the sample and lowers pCO2 and bicarbonate. A line draw contaminated with flush fluid dilutes everything. Haemolysis raises potassium but barely changes the gases.",
      },
      {
        prompt: "Interpret the repeat gas. What should you do with the ventilator?",
        answer:
          "Mild respiratory acidosis (pH 7.34, pCO2 47, HCO3 24.5) with a pO2 of 52, which fits SpO2 90%. Both are acceptable for a ventilated term baby; do not cut the rate. If anything, the oxygenation is at the low end, so look at FiO2 and mean airway pressure.",
      },
    ],
    citations: [BAIRD],
    review_notes: null,
  },
  {
    ...constructed,
    slug: "bg18-bpd-diuretic-alkalosis",
    module: "abg",
    sort_order: 18,
    title: "Ex-preterm baby with lung disease on daily furosemide",
    age_group: "infant",
    age_label: "Ex-26 weeks, 3 months old",
    teaching_point: "Chronic respiratory acidosis with an added diuretic metabolic alkalosis",
    vignette:
      "A baby born at 26 weeks is now 3 months old (about 39 weeks corrected) with bronchopulmonary dysplasia. He is on 1 L/min nasal cannula oxygen and has had oral furosemide daily for 2 weeks. He is gaining weight poorly. A warmed heel capillary gas and electrolytes show:",
    samples: [
      { label: "Capillary (heel, warmed)", sample_type: "capillary", values: { ph: 7.43, pco2: 62, hco3: 40, na: 131, k: 3.0, cl: 86 } },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "What would chronic respiratory acidosis alone do to the bicarbonate?",
        answer:
          "In chronic respiratory acidosis the kidneys add about 3.5 mmol/L of HCO3 for each 10 mmHg rise in pCO2. For a pCO2 of 62 that is about 24 + 3.5 × 2.2 = 31.7. Compensation never fully corrects the pH, so you would expect a pH a little below 7.40.",
      },
      {
        prompt: "His HCO3 is 40 and his pH 7.43. What is the full diagnosis?",
        answer:
          "Chronic respiratory acidosis from BPD plus a metabolic alkalosis. The HCO3 is about 8 above what compensation explains, and the pH is on the alkaline side. The low chloride (86), potassium (3.0) and sodium (131) point to the loop diuretic: chloride and volume loss with potassium wasting.",
      },
      {
        prompt: "Why does this matter for a baby with BPD?",
        answer:
          "Metabolic alkalosis suppresses breathing, which keeps the pCO2 high and can raise the oxygen need. Low chloride is linked with poor growth and nephrocalcinosis, and makes diuretics less effective. Many babies like him are treated for 'worsening CO2' when the real problem is the alkalosis.",
      },
      {
        prompt: "How would you manage it?",
        answer:
          "Ask whether he still needs daily furosemide, and reduce or stop it if you can. Replace chloride, preferably as potassium chloride, which corrects both the chloride and the potassium; sodium supplements alone can increase urinary calcium loss. Recheck electrolytes and a gas after a few days, and track weight gain.",
      },
    ],
    citations: [THEKKEVEEDU],
    review_notes: null,
  },
  {
    ...constructed,
    slug: "bg19-infantile-thiamine-deficiency",
    module: "vbg",
    sort_order: 19,
    title: "Two-month-old breastfed baby with sudden acidotic breathing",
    age_group: "infant",
    age_label: "2 months",
    teaching_point: "Severe lactic acidosis in an exclusively breastfed infant: give thiamine",
    vignette:
      "A 2-month-old exclusively breastfed boy from Kashmir has had reflux and frequent vomits for a few weeks. Today he suddenly became very irritable and started deep, fast breathing; within hours he is mottled with a weak pulse. His mother's diet since delivery has been mostly polished rice. There is no fever and no diarrhoea. Glucose is normal and urine ketones are negative. A venous gas:",
    samples: [
      { label: "Venous, on arrival", sample_type: "VBG", values: { ph: 7.08, pco2: 17, hco3: 4.9, na: 136, k: 4.5, cl: 103, lactate: 14, glucose_mgdl: 95, ammonia_umol: 60 } },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "Classify the disorder and work out the anion gap.",
        answer:
          "Severe metabolic acidosis (pH 7.08, HCO3 4.9). Winter's formula expects 1.5 × 4.9 + 8 = 15.4 (±2), so a pCO2 of 17 is appropriate compensation. Anion gap = 136 − (103 + 4.9) = 28.1. The rise in gap (about 16 above 12) is close to the lactate of 14, so lactate explains almost all of it. The delta ratio is (28.1 − 12) / (24 − 4.9) = 0.84: a pure high anion gap acidosis.",
      },
      {
        prompt: "What causes of lactic acidosis do you consider, and which fits best?",
        answer:
          "Shock from sepsis or dehydration, heart failure, poisoning, and inborn errors such as mitochondrial disease. Here there is no fever or diarrhoea, glucose and ammonia are normal, and the mother eats a thiamine-poor diet. Thiamine is a cofactor for pyruvate dehydrogenase, so without it pyruvate is turned into lactate. In an endemic area, the acidotic form of infantile thiamine deficiency fits best: a young infant with reflux who suddenly becomes irritable with acidotic breathing, then shock and respiratory failure.",
      },
      {
        prompt: "What do you do, and how is the diagnosis made?",
        answer:
          "Resuscitate as for any shocked infant and give intravenous thiamine at once, before any test result, because it is safe and the baby may die without it. In the Srinagar series, the diagnosis was made by the response to a thiamine challenge, and lactic acidosis was present in every infant with the acidotic form. Treat the mother too, and give her dietary advice.",
      },
      {
        prompt: "What other presentations of infantile thiamine deficiency should you know?",
        answer:
          "Pulmonary hypertension with heart failure, often with a hoarse voice, stridor or aphonia, which settles on echo within about 3 days of thiamine; and, in older infants, Wernicke encephalopathy with vomiting, ptosis and bright basal ganglia on head ultrasound. Lactate and an echo help separate thiamine deficiency from a simple chest infection in a breathless breastfed infant.",
      },
    ],
    citations: [QURESHI, SHENOY],
    review_notes: null,
  },
  {
    ...fromReport(
      "Ghareeb et al., Cureus 2026",
      "pCO2 was not reported and is left out.",
    ),
    slug: "bg20-cah-3bhsd-adrenal-crisis",
    module: "abg",
    sort_order: 20,
    title: "Two-month-old who arrests after a week of vomiting",
    age_group: "infant",
    age_label: "2 months",
    teaching_point: "Adrenal crisis from salt-wasting CAH: a normal 17-OHP does not exclude it",
    vignette:
      "A 2-month-old infant, assigned female at birth to first-cousin parents, has vomited for a week and fed poorly for 5 days. During assessment the infant has a cardiorespiratory arrest (heart rate below 60), and circulation returns after five cycles of CPR. On arrival the infant is pale, lethargic and gasping, with weak pulses and blood pressure 62/36 after intubation. The genitalia are ambiguous: clitoromegaly, hyperpigmented labioscrotal folds, a single perineal opening, and gonads palpable in both inguinal canals. Arterial gas and electrolytes:",
    samples: [
      { label: "Arterial, on arrival", sample_type: "ABG", values: { ph: 7.13, hco3: 13.9, na: 108, k: 9.7, glucose_mgdl: 54 } },
    ],
    extra_findings:
      "ACTH 171 pg/mL (high). 17-hydroxyprogesterone 30 ng/dL (low-normal). Androstenedione low-normal. Karyotype 46,XY.",
    questions: [
      {
        prompt: "What is the emergency, and what do you treat first?",
        answer:
          "Adrenal crisis with a salt-losing pattern: metabolic acidosis (pH 7.13, HCO3 13.9), sodium 108, potassium 9.7 and hypoglycaemia, in shock. Treat in parallel: intravenous dextrose, isotonic saline boluses, the hyperkalaemia protocol (calcium, then measures that shift potassium into cells), and intravenous hydrocortisone at once. The infant's circulation and responsiveness improved quickly after the first hydrocortisone dose.",
      },
      {
        prompt: "When should you take blood for cortisol and adrenal steroids?",
        answer:
          "Before the first hydrocortisone dose if it causes no delay: a few mL for cortisol, ACTH, 17-hydroxyprogesterone and renin, plus a spare sample. Here steroids were given first, so the cortisol (1,940 nmol/L) only reflected the treatment. Never hold hydrocortisone to get the sample.",
      },
      {
        prompt: "The 17-hydroxyprogesterone is low-normal. Does that rule out CAH?",
        answer:
          "No. It argues against 21-hydroxylase deficiency, the cause in about 90 to 99% of CAH, where 17-OHP is very high and 46,XX babies are virilised. A high ACTH, salt wasting and ambiguous genitalia in a 46,XY baby (undervirilised) point to 3β-hydroxysteroid dehydrogenase deficiency, which blocks cortisol, aldosterone and testosterone. Gene testing confirmed a homozygous HSD3B2 variant.",
      },
      {
        prompt: "What maintenance treatment did the infant go home on?",
        answer:
          "Oral hydrocortisone 15 mg/m²/day in divided doses, fludrocortisone 100 µg daily and sodium chloride 2 mmol/kg/day, with training for the family in stress doses and the warning signs of adrenal crisis. Salt-losing crises can appear after the newborn period, so think of adrenal insufficiency in any infant with vomiting, shock, low sodium and high potassium.",
      },
    ],
    citations: [GHAREEB],
  },
];
