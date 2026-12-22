// Blood gas cases, batch 1: ten constructed teaching cases (7 ABG, 3 VBG).
// Copied from the Claude Doc "Blood gas cases, batch 1" (18 Dec 2026).
// Second review on 19 Dec 2026 rechecked every value and checked thresholds
// and doses against the full guideline pages cited; 7 cases were corrected.
// The seed still loads cases as drafts; they are published in Supabase.

import type { CaseRecord, Citation } from "../src/lib/types";

const LICENCE = "Original teaching case written for this app";
const CREDIT =
  "Constructed teaching case. Values checked for internal consistency with the Henderson–Hasselbalch equation; thresholds from the cited guidelines.";

const cite = (text: string, checked: Citation["checked"]): Citation => ({ text, checked });

const NICHD = cite("NICHD systemic hypothermia trial protocol: cord pH and base deficit entry criteria", "full text");
const SHANKARAN = cite("Shankaran et al. Whole-body hypothermia for neonates with hypoxic–ischemic encephalopathy. N Engl J Med 2005", "abstract");
const HELIX = cite("Thayyil et al. Hypothermia for encephalopathy in low- and middle-income countries (HELIX). Lancet Glob Health 2021", "abstract");
const SWEET = cite("European consensus guidelines on the management of respiratory distress syndrome: 2025. Neonatology 2026, doi:10.1159/000551062", "full text");
const NINOS = cite("Neonatal Inhaled Nitric Oxide Study Group (NINOS). N Engl J Med 1997", "abstract");
const NHS_AMMONIA = cite("NHS Scotland neonatal hyperammonaemia guideline (sampling, glucose target, dialysis threshold)", "full text");
const FORNY = cite("Forny et al. Guidelines for methylmalonic and propionic acidaemia, first revision. J Inherit Metab Dis 2021", "full text");
const VDBUNDER = cite("van den Bunder et al. Delphi consensus on preoperative care in pyloric stenosis. Eur J Pediatr Surg 2020", "abstract");
const WHO_PLAN_C = cite("MSF medical guidelines: WHO rehydration plans (Plan C volumes and timing)", "full text");
const WHO_ZINC = cite("WHO eLENA: Zinc in the management of diarrhoea", "full text");
const WEISS = cite("Weiss et al. Surviving Sepsis Campaign international guidelines for children. Pediatr Crit Care Med 2020", "full text");
const SCCM_VASO = cite("SCCM summary of the paediatric vasoactive recommendations (Surviving Sepsis Campaign)", "full text");
const RUMAN = cite("Ruman-Colombier et al. Lactic acidosis in acute childhood asthma. Eur J Pediatr 2021", "abstract");
const RCH_ASTHMA = cite("RCH Melbourne clinical practice guideline: Acute asthma (magnesium, salbutamol toxicity, blood gas use)", "full text");
const COLOMBO = cite("Colombo et al. Lactic acidosis after nebulised salbutamol in a child. J Med Case Rep 2022", "abstract");
const ISPAD = cite("Glaser et al. ISPAD clinical practice consensus guidelines 2022: DKA and HHS. Pediatr Diabetes 2022", "abstract");
const RCH_DKA = cite("RCH Melbourne clinical practice guideline: Diabetic ketoacidosis (criteria, severity, corrected sodium)", "full text");
const WRIGHT = cite("Wright, Body, Lutman. Management of diabetic ketoacidosis in children. BJA Education 2023", "full text");
const YILDIZDAS = cite("Yildizdaş et al. Correlation of simultaneously obtained capillary, venous and arterial blood gases in a PICU. Arch Dis Child 2004", "abstract");
const MSD_SALICYLATE = cite("MSD Manual: Aspirin and other salicylate poisoning", "full text");
const EXTRIP = cite("Juurlink et al. EXTRIP recommendations for extracorporeal treatment in salicylate poisoning. Ann Emerg Med 2015", "abstract");

const base = {
  images: [],
  licence: LICENCE,
  credit_line: CREDIT,
  reviewed_by: null,
  status: "draft" as const,
};

export const bloodGasBatch1: CaseRecord[] = [
  {
    ...base,
    slug: "bg01-cord-gas-birth-asphyxia",
    module: "abg",
    sort_order: 1,
    title: "Cord gas after a difficult delivery",
    age_group: "newborn",
    age_label: "Newborn, 0 min",
    teaching_point: "Mixed acidosis after birth asphyxia; cooling criteria",
    vignette:
      "A term baby (39 weeks, 3.0 kg) is born by emergency caesarean section for prolonged fetal bradycardia. He is limp and apnoeic and needs positive pressure ventilation; heart rate is above 100 by 3 minutes. Apgar scores are 2, 4 and 6 at 1, 5 and 10 minutes. The obstetric team sends paired cord samples. At 1 hour he is lethargic and hypotonic, with a weak suck.",
    samples: [
      { label: "Sample A", sample_type: "cord", values: { ph: 6.9, pco2: 72, po2: 14, hco3: 13.6, be: -17, lactate: 12.0 } },
      { label: "Sample B", sample_type: "cord", values: { ph: 7.05, pco2: 54, po2: 26, hco3: 14.4, be: -14, lactate: 10.5 } },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "Which sample is from the umbilical artery, and how do you know both vessels were sampled?",
        answer:
          "Sample A is arterial: lower pH, higher pCO2 and lower pO2 than B. The artery carries blood from the baby, the vein from the placenta. If both samples were nearly identical, suspect one vessel was sampled twice.",
      },
      {
        prompt: "Classify the acid–base disorder in the arterial sample.",
        answer:
          "Severe acidaemia from a mixed acidosis. pCO2 72 is a respiratory component; BE −17 and lactate 12 are a metabolic (lactic) component. Compensation formulas do not apply to cord blood, because the fetus depended on the placenta for gas exchange.",
      },
      {
        prompt: "Does this gas meet the acid–base entry criterion used in the cooling trials?",
        answer:
          "Yes. The NICHD trial accepted cord or first-hour pH ≤ 7.0 or base deficit ≥ 16, with moderate or severe encephalopathy, at ≥ 36 weeks. This baby meets both gas thresholds.",
      },
      {
        prompt: "What is the next step in an Indian NICU?",
        answer:
          "Give supportive care: ventilate to normal pCO2 (avoid hypocapnia), keep glucose and blood pressure normal, avoid hyperthermia, restrict fluids for oliguria, and monitor for seizures. The HELIX trial in India, Sri Lanka and Bangladesh found that cooling did not reduce death or disability and increased deaths, so it advises against cooling in low- and middle-income settings. Follow your unit protocol.",
      },
    ],
    citations: [NICHD, SHANKARAN, HELIX],
    review_notes: "Follows HELIX and advises against cooling, which may differ from your unit's practice.",
  },
  {
    ...base,
    slug: "bg02-preterm-rds-cpap",
    module: "abg",
    sort_order: 2,
    title: "Preterm baby on CPAP",
    age_group: "newborn",
    age_label: "Preterm, 4 h",
    teaching_point: "Acute respiratory acidosis in RDS; neonatal baseline HCO3",
    vignette:
      "A 30-week baby (1.3 kg), born after no antenatal steroids, has grunting and retractions from birth. At 4 hours she is on CPAP 6 cmH2O with FiO2 0.50; SpO2 is 89%. Chest X-ray shows a ground-glass pattern with air bronchograms. An umbilical arterial sample shows:",
    samples: [
      { label: "Umbilical arterial", sample_type: "ABG", values: { ph: 7.18, pco2: 68, po2: 45, hco3: 24.5, be: -3, lactate: 1.6, glucose_mgdl: 72 } },
    ],
    extra_findings: null,
    questions: [
      { prompt: "What is the primary disorder?", answer: "Acidaemia with a high pCO2: primary respiratory acidosis." },
      {
        prompt: "Is the bicarbonate what you expect? Keep the preterm baseline in mind.",
        answer:
          "In acute respiratory acidosis, HCO3 rises about 1 mmol/L for each 10 mmHg rise in pCO2. Preterm babies start from a lower HCO3 (about 20 to 22), so the expected value is about 22 + 2.8 = 24.8. Her 24.5 fits a pure acute respiratory acidosis; lactate is normal.",
      },
      {
        prompt: "How would you judge her oxygenation?",
        answer:
          "SpO2 89% on FiO2 0.50 is below the 90 to 94% target many units use for preterm babies on oxygen (the 2025 European RDS guideline sets it for babies under 28 weeks), and pO2 45 is low. Even with half her inspired air as oxygen, she is not reaching target.",
      },
      {
        prompt: "What is the next step?",
        answer:
          "This is RDS failing CPAP. In a baby of 28 weeks or more with worsening RDS, the 2025 European guideline advises surfactant when FiO2 is 0.30 or more on CPAP of at least 6 cmH2O. If she is breathing well, the preferred route is a thin catheter while she stays on CPAP (LISA, less invasive surfactant administration). Intubate if pCO2 keeps rising or apnoea follows. Start caffeine, which the guideline advises routinely below 32 weeks.",
      },
    ],
    citations: [SWEET],
    review_notes: null,
  },
  {
    ...base,
    slug: "bg03-pphn-meconium",
    module: "abg",
    sort_order: 3,
    title: "Meconium-stained term baby with a saturation gap",
    age_group: "newborn",
    age_label: "Term, 10 h",
    teaching_point: "PPHN; oxygenation index",
    vignette:
      "A term baby born through thick meconium-stained liquor is intubated at 2 hours. At 10 hours he is on conventional ventilation, mean airway pressure (MAP) 14 cmH2O, FiO2 1.0. Right hand SpO2 is 92% and foot SpO2 is 78%. Simultaneous samples:",
    samples: [
      { label: "Right radial (preductal)", sample_type: "ABG", values: { ph: 7.24, pco2: 52, po2: 62, hco3: 21.5, be: -5, lactate: 4.0 } },
      { label: "Umbilical artery (postductal)", sample_type: "ABG", values: { ph: 7.23, pco2: 53, po2: 38 } },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "What does the pre- and postductal difference tell you?",
        answer:
          "A preductal pO2 well above the postductal value (62 vs 38), with a saturation gap of 14%, shows right-to-left shunting across the ductus arteriosus. With this history it points to persistent pulmonary hypertension of the newborn (PPHN) from meconium aspiration. Confirm with echocardiography and rule out cyanotic heart disease.",
      },
      {
        prompt: "Classify the acid–base disorder.",
        answer:
          "Mixed acidosis. For pCO2 52, acute respiratory acidosis predicts HCO3 about 23 from a newborn baseline of about 22 (25 from the older-child baseline of 24). The measured 21.5, BE −5 and lactate 4.0 add a metabolic (lactic) acidosis from poor oxygen delivery.",
      },
      {
        prompt: "Calculate the oxygenation index (OI) and interpret it.",
        answer:
          "OI = MAP × FiO2 × 100 / PaO2. On the postductal value, 14 × 1.0 × 100 / 38 = 37; on the preductal value it is 23. Say which value you used, because practice varies between units. The NINOS trial of inhaled nitric oxide enrolled infants with OI ≥ 25. OI 40 or more is severe hypoxic respiratory failure.",
      },
      {
        prompt: "What is the next step?",
        answer:
          "Start inhaled nitric oxide at 20 ppm where available; give surfactant for meconium aspiration, treat hypotension, and correct acidosis by improving ventilation and perfusion. Keep the baby calm and handle minimally. Discuss transfer if OI stays at 40 or more despite treatment.",
      },
    ],
    citations: [NINOS],
    review_notes: null,
  },
  {
    ...base,
    slug: "bg04-organic-acidaemia",
    module: "vbg",
    sort_order: 4,
    title: "Day-5 baby, poor feeding and fast breathing",
    age_group: "newborn",
    age_label: "Newborn, day 5",
    teaching_point: "High anion gap acidosis from an organic acidaemia",
    vignette:
      "A term boy, well at birth, stops feeding on day 3. On day 5 he is drowsy and breathing deeply and fast. The parents are first cousins and lost a previous baby in the first week. Capillary refill is 3 seconds; there is no hepatomegaly.",
    samples: [
      {
        label: "Venous",
        sample_type: "VBG",
        values: {
          ph: 7.19, pco2: 19, hco3: 7.0, be: -19, na: 138, k: 5.2, cl: 103, lactate: 3.0, glucose_mgdl: 48, ammonia_umol: 380,
          other: [{ label: "Urine ketones", value: "3+" }],
        },
      },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "What is the primary disorder, and is it compensated?",
        answer:
          "Metabolic acidosis. Winter’s formula predicts pCO2 = 1.5 × 7 + 8 = 18.5 ± 2. Venous pCO2 runs a few mmHg above arterial, so 19 fits full respiratory compensation (Kussmaul breathing).",
      },
      {
        prompt: "Calculate the anion gap and delta ratio.",
        answer:
          "Anion gap = 138 − (103 + 7) = 28 (high). Delta ratio = (28 − 12) / (24 − 7) = 0.94, so this is a pure high anion gap acidosis.",
      },
      {
        prompt: "What is the likely diagnosis, and what does the ammonia add?",
        answer:
          "Lactate 3.0 explains only a small part of the gap. A high gap with ketosis, high ammonia, low glucose, consanguinity and a previous neonatal death point to an organic acidaemia such as methylmalonic or propionic acidaemia. Sepsis must be treated in parallel.",
      },
      {
        prompt: "What are the first steps?",
        answer:
          "Stop protein feeds and stop catabolism with 10% dextrose and adequate calories, aiming for glucose 6 to 10 mmol/L; if glucose rises above 14, add insulin rather than cutting the dextrose. Send blood before treatment for plasma amino acids, acylcarnitines (tandem mass spectrometry), urine organic acids, vitamin B12 and homocysteine. Give levocarnitine with the metabolic team’s advice (100 mg/kg/day in the MMA and PA guideline) and repeat ammonia every 3 to 4 hours. Plan dialysis or haemofiltration if ammonia stays above 400 µmol/L despite treatment, or if encephalopathy develops. Send ammonia as a free-flowing venous or arterial sample, on ice, reaching the lab within 20 minutes; capillary samples are not acceptable.",
      },
    ],
    citations: [FORNY, NHS_AMMONIA],
    review_notes: "Ammonia every 3 to 4 hours rests on standard practice rather than a guideline page.",
  },
  {
    ...base,
    slug: "bg05-pyloric-stenosis",
    module: "vbg",
    sort_order: 5,
    title: "Six-week-old with projectile vomiting",
    age_group: "infant",
    age_label: "Infant, 6 weeks",
    teaching_point: "Hypochloraemic metabolic alkalosis in pyloric stenosis",
    vignette:
      "A first-born boy, 6 weeks old, has had non-bilious projectile vomiting after every feed for a week. He feeds hungrily straight after vomiting and has lost 300 g. He has dry mucosa and few wet nappies. An olive-shaped mass is felt in the epigastrium, and ultrasound shows a pyloric muscle 4.5 mm thick and 18 mm long.",
    samples: [
      {
        label: "Venous",
        sample_type: "VBG",
        values: {
          ph: 7.51, pco2: 47, hco3: 36, be: 12, na: 132, k: 2.9, cl: 84, glucose_mgdl: 70,
          other: [{ label: "Spot urine Cl", value: "< 10", unit: "mmol/L" }],
        },
      },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "What is the primary disorder, and is it compensated?",
        answer:
          "Metabolic alkalosis. Expected pCO2 = 0.7 × 36 + 21 = 46 ± 2, so 47 is appropriate compensation. On a venous sample, judge compensation loosely; pH, HCO3 and electrolytes are what matter here, and a VBG is enough.",
      },
      {
        prompt: "Why are chloride and potassium low, and what does the urine chloride tell you?",
        answer:
          "Vomiting gastric juice loses hydrogen and chloride ions. Volume loss drives aldosterone, which saves sodium at the cost of potassium. Urine chloride under 10 to 20 means a chloride-responsive (saline-responsive) alkalosis.",
      },
      {
        prompt: "Why might his urine become acidic despite the alkalosis?",
        answer:
          "Once potassium and volume are depleted, the kidney reabsorbs sodium in exchange for hydrogen ions: paradoxical aciduria. It means depletion is advanced.",
      },
      {
        prompt: "When is he ready for pyloromyotomy?",
        answer:
          "Pyloric stenosis is not a surgical emergency. Correct dehydration first: a 10 to 20 mL/kg 0.9% saline bolus if shocked, then isotonic fluid with 5% dextrose, adding potassium 10 to 20 mmol/L once he passes urine. Recheck electrolytes every 6 to 12 hours. A 2020 international Delphi panel advised operating when pH ≤ 7.45, HCO3 < 26, Cl ≥ 100, K ≥ 3.5, Na ≥ 132 and glucose ≥ 4.0 mmol/L. Uncorrected alkalosis is linked to apnoea after anaesthesia.",
      },
    ],
    citations: [VDBUNDER],
    review_notes: null,
  },
  {
    ...base,
    slug: "bg06-diarrhoea-nagma",
    module: "abg",
    sort_order: 6,
    title: "Toddler with severe dehydration from diarrhoea",
    age_group: "infant",
    age_label: "Toddler, 18 months",
    teaching_point: "Normal anion gap acidosis in severe dehydration",
    vignette:
      "An 18-month-old girl (9 kg) has had 10 to 12 watery stools a day for 3 days, with vomiting. She is lethargic, with sunken eyes, a very slow skin pinch and a weak, fast pulse. She has passed little urine since morning. An arterial sample is drawn when the IV line goes in.",
    samples: [
      { label: "Arterial", sample_type: "ABG", values: { ph: 7.28, pco2: 24, po2: 96, hco3: 11, be: -14, na: 134, k: 3.1, cl: 113, lactate: 1.8, urea_mgdl: 58 } },
    ],
    extra_findings: "A urine sample taken after rehydration shows Na 20, K 25 and Cl 60 mmol/L.",
    questions: [
      {
        prompt: "What is the primary disorder, and is it compensated?",
        answer: "Metabolic acidosis. Winter’s formula predicts pCO2 = 1.5 × 11 + 8 = 24.5 ± 2, so 24 is appropriate compensation.",
      },
      {
        prompt: "Calculate the anion gap. What type of acidosis is this?",
        answer:
          "Anion gap = 134 − (113 + 11) = 10 (normal). This is a normal anion gap (hyperchloraemic) acidosis from bicarbonate lost in stool. Lactate is near normal, so hypoperfusion is not yet adding much.",
      },
      {
        prompt: "Calculate the urine anion gap and explain it.",
        answer:
          "Urine anion gap = 20 + 25 − 60 = −15. A negative gap means the kidney is excreting ammonium (with chloride), as it should; the loss is from the gut. A positive gap with this blood picture would suggest renal tubular acidosis.",
      },
      {
        prompt: "What is the next step?",
        answer:
          "This is severe dehydration (WHO Plan C). Give Ringer’s lactate 100 mL/kg: for a child of 12 months or more, 30 mL/kg in 30 minutes, then 70 mL/kg over 2½ hours, reassessing as you go. Add potassium once she passes urine, start ORS at about 5 mL/kg/hour as soon as she can drink, and give zinc 20 mg a day for 10 to 14 days. Bicarbonate is not needed; the acidosis corrects as perfusion returns.",
      },
    ],
    citations: [WHO_PLAN_C, WHO_ZINC],
    review_notes: null,
  },
  {
    ...base,
    slug: "bg07-septic-shock-saline",
    module: "abg",
    sort_order: 7,
    title: "Septic shock after three saline boluses",
    age_group: "child",
    age_label: "Child, 4 years",
    teaching_point: "Septic shock; albumin-corrected gap, mixed acidosis",
    vignette:
      "A 4-year-old girl has had fever for 2 days and is now drowsy. Her peripheries are cold, capillary refill is 5 seconds, heart rate 170 and BP 70/40. In the emergency room she has received three boluses of 0.9% saline, 20 mL/kg each. She is still hypotensive. An arterial sample on a 6 L/min face mask shows:",
    samples: [
      { label: "Arterial", sample_type: "ABG", values: { ph: 7.25, pco2: 28, po2: 110, hco3: 12, be: -14, na: 136, k: 4.0, cl: 110, lactate: 5.5, albumin_gdl: 2.4, glucose_mgdl: 160 } },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "What is the primary disorder, and is it compensated?",
        answer:
          "Metabolic acidosis. Winter’s formula predicts 1.5 × 12 + 8 = 26 ± 2, so pCO2 28 is just within range. A pCO2 that climbs on the next gas means she is tiring.",
      },
      {
        prompt: "Calculate the anion gap, then correct it for albumin.",
        answer:
          "Anion gap = 136 − (110 + 12) = 14, only just above the normal 8 to 12 and easy to dismiss. Albumin is an unmeasured anion, so correct for it: 14 + 2.5 × (4.0 − 2.4) = 18 (high).",
      },
      {
        prompt: "Use the delta ratio. How many processes are there?",
        answer:
          "Delta ratio = (18 − 12) / (24 − 12) = 0.5. A ratio below 1 means HCO3 has fallen more than the gap explains: a high anion gap lactic acidosis plus a normal anion gap acidosis, here from 60 mL/kg of chloride-rich saline.",
      },
      {
        prompt: "What is the next step?",
        answer:
          "This is fluid-refractory cold shock. Start a vasoactive infusion and give antibiotics within the first hour if not already given. The Surviving Sepsis Campaign paediatric guideline (2020) suggests adrenaline or noradrenaline over dopamine but names no first choice; adrenaline is a common pick in cold shock, and many units start a dilute infusion through a peripheral vein while central access is arranged. The same guideline suggests balanced crystalloids such as Ringer’s lactate over 0.9% saline. Bicarbonate does not treat hypoperfusion; lactate falls as perfusion returns. Trend lactate and reassess for fluid overload before any further bolus.",
      },
    ],
    citations: [WEISS, SCCM_VASO],
    review_notes: null,
  },
  {
    ...base,
    slug: "bg08-acute-severe-asthma",
    module: "abg",
    sort_order: 8,
    title: "Acute severe asthma that seems to settle",
    age_group: "child",
    age_label: "Child, 8 years",
    teaching_point: "Acute severe asthma; normal-looking pCO2 that is not normal",
    vignette:
      "An 8-year-old boy with known asthma has had 2 days of cough and now cannot finish a sentence. Over the last hour he has had back-to-back salbutamol and ipratropium nebulisations and oral prednisolone. He is now quieter, with a softer wheeze, respiratory rate 40, heart rate 160 and SpO2 91% on an 8 L/min face mask. He looks tired.",
    samples: [
      { label: "Arterial", sample_type: "ABG", values: { ph: 7.24, pco2: 48, po2: 68, hco3: 20, be: -6, na: 138, k: 3.2, cl: 102, lactate: 4.5, glucose_mgdl: 210 } },
    ],
    extra_findings: null,
    questions: [
      { prompt: "What is the primary disorder?", answer: "Acidaemia with a raised pCO2: respiratory acidosis." },
      {
        prompt: "Is the bicarbonate what you expect for an acute respiratory acidosis?",
        answer:
          "Acute respiratory acidosis predicts HCO3 about 24 + (48 − 40) / 10 = 24.8. His 20 is lower, so there is also a metabolic acidosis. Anion gap = 138 − (102 + 20) = 16 (high); delta ratio = (16 − 12) / (24 − 20) = 1.0, a high anion gap acidosis.",
      },
      {
        prompt: "Why is a pCO2 of 48 alarming in this child?",
        answer:
          "A child in acute asthma breathes fast and should have a low pCO2. A normal or rising pCO2, a quieter chest and tiredness mean he is tiring, not improving. This is impending respiratory failure. A blood gas is not routine in acute asthma and can distress the child; it is justified here because he is not improving.",
      },
      {
        prompt: "Where does the lactate come from, and what is the next step?",
        answer:
          "Lactate 4.5 with high glucose and low potassium fits beta-agonist (salbutamol) effect; published paediatric series describe this often in acute asthma. Do not add more salbutamol just to treat fast breathing driven by lactic acidosis. Move him to PICU, give IV magnesium sulphate 50 mg/kg (0.2 mmol/kg, maximum 8 mmol, which is 2 g), follow the unit protocol for IV bronchodilators, replace potassium, and prepare for intubation by the most experienced person if he keeps tiring.",
      },
    ],
    citations: [RCH_ASTHMA, RUMAN, COLOMBO],
    review_notes: null,
  },
  {
    ...base,
    slug: "bg09-dka-0-and-12-hours",
    module: "vbg",
    sort_order: 9,
    title: "Teenager with diabetic ketoacidosis, at 0 and 12 hours",
    age_group: "adolescent",
    age_label: "Teen, 13 years",
    teaching_point: "DKA; venous gas use; hyperchloraemia in recovery",
    vignette:
      "A 13-year-old girl (35 kg) has had 2 weeks of thirst, frequent urination and weight loss, and 1 day of vomiting and abdominal pain. She is breathing deeply, is mildly drowsy (GCS 14) and is moderately dehydrated. Capillary glucose reads 486 mg/dL (27.0 mmol/L).",
    samples: [
      { label: "Arrival", sample_type: "VBG", values: { ph: 7.08, pco2: 21, hco3: 6, be: -22, na: 131, k: 5.6, cl: 97, bhb: 6.2, glucose_mgdl: 486 } },
      { label: "12 hours", sample_type: "VBG", values: { ph: 7.32, pco2: 28, hco3: 14, be: -11, na: 139, k: 3.8, cl: 114, bhb: 0.8, glucose_mgdl: 210 } },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "Does she meet the criteria for DKA, and how severe is it?",
        answer:
          "Yes: glucose above 200 mg/dL (11 mmol/L), venous pH below 7.3 and ketonaemia above 3 mmol/L. Severity goes by the worse of pH or HCO3: pH below 7.1 makes this severe DKA (HCO3 6 alone would be moderate).",
      },
      {
        prompt: "Is a venous gas good enough, and is the respiratory compensation appropriate?",
        answer:
          "Yes. DKA guidelines define and monitor DKA on venous pH and HCO3; a PICU study found venous pH, pCO2 and HCO3 track arterial values well, but venous pO2 does not. Winter’s formula predicts an arterial pCO2 of 1.5 × 6 + 8 = 17 ± 2; venous pCO2 runs a few mmHg higher, so 21 fits.",
      },
      {
        prompt: "Calculate the anion gap, delta ratio and corrected sodium at arrival.",
        answer:
          "Anion gap = 131 − (97 + 6) = 28; delta ratio = (28 − 12) / (24 − 6) = 0.89, a pure ketoacidosis. Corrected sodium = 131 + 0.4 × (27.0 − 5.5) = 140, so she is not truly hyponatraemic. A corrected sodium that falls during treatment is a warning sign for cerebral oedema. K 5.6 hides a large total-body potassium deficit.",
      },
      {
        prompt: "At 12 hours the HCO3 is still 14. Is the ketoacidosis still active?",
        answer:
          "No. At 12 hours the anion gap is 139 − (114 + 14) = 11 (normal) and beta-hydroxybutyrate is 0.8, below 1. The remaining low HCO3 is a hyperchloraemic acidosis from chloride-rich fluids: (Na − Cl) − 32 = −7, which accounts for most of the BE of −11. Do not raise insulin or prolong IV fluids for the bicarbonate alone; plan the move to subcutaneous insulin once she is eating, giving the first dose before the infusion stops.",
      },
    ],
    citations: [ISPAD, RCH_DKA, WRIGHT, YILDIZDAS],
    review_notes: null,
  },
  {
    ...base,
    slug: "bg10-salicylate-poisoning",
    module: "abg",
    sort_order: 10,
    title: "Teenager after an aspirin overdose",
    age_group: "adolescent",
    age_label: "Teen, 15 years",
    teaching_point: "Salicylate poisoning; triple disorder with a normal pH",
    vignette:
      "A 15-year-old girl is brought in 6 hours after taking a large number of aspirin tablets following an argument at home. She has ringing in the ears, has vomited twice and is sweaty. She is alert (GCS 15), with respiratory rate 32, heart rate 120 and temperature 38.0 °C. Plasma salicylate at 6 hours is 72 mg/dL; creatinine is 0.7 mg/dL.",
    samples: [
      { label: "Arterial", sample_type: "ABG", values: { ph: 7.42, pco2: 24, po2: 104, hco3: 15, be: -8, na: 140, k: 3.3, cl: 104, lactate: 2.0, glucose_mgdl: 98 } },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "The pH is normal. Is this a normal gas?",
        answer:
          "No. pCO2 and HCO3 are both well outside their normal ranges; a normal pH with two abnormal values means two disorders cancelling out.",
      },
      {
        prompt: "Identify each disorder present.",
        answer:
          "Anion gap = 140 − (104 + 15) = 21 (high), so there is a high anion gap metabolic acidosis. Winter’s formula predicts pCO2 = 1.5 × 15 + 8 = 30.5 ± 2; her 24 is lower, so there is also a primary respiratory alkalosis, from salicylate stimulating the respiratory centre. Delta ratio = (21 − 12) / (24 − 15) = 1.0, so no third process. This combination is classic for salicylate poisoning.",
      },
      {
        prompt: "What are the treatment priorities?",
        answer:
          "Give activated charcoal if the airway is safe, IV fluids and potassium, then IV sodium bicarbonate to make the urine alkaline (target urine pH 7.5 to 8.5), with potassium in the infusion: alkalinisation fails while she is hypokalaemic. Repeat salicylate levels until they are clearly falling, since a rising level means absorption is continuing, and check glucose. Avoid intubation if possible; if it is needed, match her high breathing rate on the ventilator and plan dialysis with the critical care team. Once medically stable, she needs a mental health assessment and safety plan before discharge.",
      },
      {
        prompt: "When would she need haemodialysis?",
        answer:
          "The EXTRIP workgroup recommends extracorporeal treatment for altered mental status, new hypoxaemia needing oxygen, failure of standard therapy, salicylate above 100 mg/dL (above 90 with impaired kidney function), and suggests it at pH ≤ 7.20. She meets none of these now; recheck as levels may still rise.",
      },
    ],
    citations: [EXTRIP, MSD_SALICYLATE],
    review_notes: null,
  },
];
