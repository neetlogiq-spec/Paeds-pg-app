// X-ray cases, batch 1. Copied from the Claude Doc "X-ray cases, batch 1"
// (18 Dec 2026), after a second review on 19 Dec 2026 that compared each case
// with its image.
//
// Every image here is CC BY 4.0 (Cureus), so a copy is served with the site
// (public/images/xray; screenshots of the published figure, margins trimmed).
// On 19 Dec 2026 Kashyap chose free images over Radiopaedia, so cases 4, 5, 6
// and 9 were rebuilt around CC BY films. Later that day Kashyap chose to swap
// the topics of cases 1, 2, 3, 8 and 10, which had no free image, for new
// topics that do (xrayBatch1Swap). The seed loads cases as drafts; they are
// published in Supabase.

import type { CaseRecord, Citation } from "../src/lib/types";

const cite = (text: string, checked: Citation["checked"]): Citation => ({ text, checked });

const SAHU = cite(
  "Sahu et al. Sacrococcygeal teratoma with a unique gastrointestinal presentation of necrotizing enterocolitis. Cureus 2024;16(11):e72904",
  "full text",
);
const WALSH = cite(
  "Walsh and Kliegman. Necrotizing enterocolitis: treatment based on staging criteria (modified Bell staging). Pediatr Clin North Am 1986",
  "abstract",
);

export const xrayBatch1: CaseRecord[] = [
  {
    slug: "xr07-nec-preterm-day4",
    module: "xray",
    sort_order: 7,
    title: "33-week baby with abdominal distension on day 4",
    age_group: "newborn",
    age_label: "Newborn, day 4",
    teaching_point: "Pneumatosis intestinalis means definite NEC (modified Bell stage IIA); look for portal gas and free air next",
    vignette:
      "A girl born at 33 weeks by emergency caesarean (2,120 g) needed brief CPAP after birth and is now on expressed breast milk feeds. On day 4 she has feed intolerance, a distended abdomen and blood-tinged gastric aspirates. Her sepsis screen is negative. She also has a large swelling over the sacral area, present since birth. A frontal film of the chest and abdomen is taken.",
    samples: [],
    images: [
      {
        src: "/images/xray/xr07-nec-sahu-2024-fig2.jpg",
        alt: "Frontal radiograph of a preterm newborn's chest and abdomen. Many gas-filled bowel loops fill the abdomen. White arrows point to bubbly gas in the bowel wall.",
        caption:
          "Frontal chest and abdominal film on day 4. The white arrows were added by the authors and mark the key finding, so try to describe the film before you look at them.",
        source_url: "https://doi.org/10.7759/cureus.72904",
        source_label: "Sahu et al., Cureus 2024, Figure 2",
        credit: "Sahu A, Dalai R, Srivastava S, Chowdhary BK, Kumari M. Cureus 2024;16(11):e72904, Figure 2",
        licence: "CC BY 4.0",
      },
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "Describe the bowel gas pattern and the abnormal lucencies.",
        answer:
          "Many gas-filled, mildly dilated bowel loops fill the abdomen. In several loops there is bubbly and linear gas within the bowel wall (pneumatosis intestinalis), marked by the arrows. There is no gas in the portal veins over the liver and no free air. An orogastric tube is in place.",
      },
      {
        prompt: "What is the diagnosis, and what is its modified Bell stage?",
        answer:
          "Necrotising enterocolitis, modified Bell stage IIA (definite NEC, mildly ill): pneumatosis with an ileus pattern, but no portal venous gas, ascites or perforation.",
      },
      {
        prompt: "Which two signs on the next films would mean the disease is worse, and which view helps you find one of them?",
        answer:
          "Portal venous gas (stage IIB) and pneumoperitoneum (stage IIIB, perforation). A left lateral decubitus film or a cross-table lateral shows free air that a supine film can miss.",
      },
      {
        prompt: "Outline management, and say why this baby's sacral swelling matters.",
        answer:
          "Stop feeds, put the orogastric tube on free drainage, give IV antibiotics (this baby had 10 days of piperacillin–tazobactam and amikacin), start parenteral nutrition, and repeat films every 6 to 12 hours while she is unwell. Involve the surgeons early. NEC is most common below 32 weeks and 1,500 g. In a bigger baby, look for a cause such as heart disease, asphyxia or, as here, a large sacrococcygeal teratoma that may have compressed the bowel. She recovered without surgery for NEC, and the teratoma was removed on day 19.",
      },
    ],
    citations: [SAHU, WALSH],
    licence: "Image: CC BY 4.0. Case text: written for this app.",
    credit_line:
      "Image from Sahu A, Dalai R, Srivastava S, Chowdhary BK, Kumari M. Cureus 2024;16(11):e72904, Figure 2 (CC BY 4.0); black side margins trimmed. Vignette and questions written for this app from the published case.",
    review_notes: null,
    reviewed_by: null,
    status: "draft",
  },
];

const cureusImage = (
  src: string,
  alt: string,
  caption: string,
  doi: string,
  label: string,
  credit: string,
) => ({ src, alt, caption, source_url: `https://doi.org/${doi}`, source_label: label, credit, licence: "CC BY 4.0" });

const ALDHOUYANI = cite("Al Dhouyani and Al-Naimi. Spontaneous pneumothorax in a term neonate. Cureus 2024;16(7):e63999", "full text");
const ZAHID = cite("Zahid et al. Congenital diaphragmatic hernia with kidney and spleen herniation in the United Arab Emirates. Cureus 2022;14(7):e26732", "full text");
const BORA = cite("Bora et al. Imaging the double bubble: a case of duodenal atresia detected in late pregnancy. Cureus 2024;16(9):e68759", "full text");
const KOTHARI = cite("Kothari et al. Coin aspiration presenting as chronic cough and tracheoesophageal fistula. Cureus 2023;15(12):e50283", "full text");

const cc = (credit: string) => ({
  licence: "Image: CC BY 4.0. Case text: written for this app.",
  credit_line: `Image from ${credit} (CC BY 4.0); black margins trimmed. Vignette and questions written for this app from the published case.`,
  review_notes: null,
  reviewed_by: null,
  status: "draft" as const,
  samples: [],
  extra_findings: null,
});

export const xrayBatch1New: CaseRecord[] = [
  {
    ...cc("Al Dhouyani B, Al-Naimi AR. Cureus 2024;16(7):e63999, Figure 1"),
    slug: "xr04-pneumothorax-term-newborn",
    module: "xray",
    sort_order: 4,
    title: "Term baby who turns blue at 10 minutes of life",
    age_group: "newborn",
    age_label: "Newborn, day 1",
    teaching_point: "Air leak in a well term baby: how it looks on a supine film, when it needs a drain, and how to tell it from pneumomediastinum",
    vignette:
      "A term girl (2,730 g) is born by normal vaginal delivery after an uneventful pregnancy, with clear liquor. She cries at once (Apgar 8 and 9) but at 10 minutes becomes cyanosed and starts grunting. Respiratory rate is 60/min and heart rate 160/min, with nasal flaring and mild subcostal recession; breath sounds are reduced on both sides. She is started on CPAP (PEEP 5, FiO2 0.30). Her first venous gas shows pH 7.28, pCO2 53 mmHg, HCO3 16 mmol/L and lactate 6.6 mmol/L. A chest film is taken on day 1.",
    images: [
      cureusImage(
        "/images/xray/xr04-pneumothorax-aldhouyani-2024-fig1.jpg",
        "Frontal chest radiograph of a term newborn. The left side looks darker than the right toward the chest wall, and a gastric tube runs down into the abdomen.",
        "Frontal chest film, day 1.",
        "10.7759/cureus.63999",
        "Al Dhouyani and Al-Naimi, Cureus 2024, Figure 1",
        "Al Dhouyani B, Al-Naimi AR. Cureus 2024;16(7):e63999, Figure 1",
      ),
    ],
    questions: [
      {
        prompt: "Describe the abnormality on this film.",
        answer:
          "The left hemithorax is more lucent than the right, with no lung markings toward the chest wall, and the left lung is collapsed toward the heart: a left pneumothorax. The authors also report a moderate left pleural effusion with complete collapse of the left lung. The right lung is clear. A gastric tube runs into the stomach.",
      },
      {
        prompt: "On a supine newborn film, where does pleural air collect, and which signs should make you look for it?",
        answer:
          "Air rises to the front of the chest, so a lung edge is often not seen. Look for a lucent hemithorax, an unusually sharp heart or diaphragm border, a deep costophrenic sulcus, and lucency at the lung base. A lateral decubitus film with the suspected side up, or a cross-table lateral, confirms it. Transillumination helps at the bedside.",
      },
      {
        prompt: "This baby settled on CPAP and never needed a drain. When would you drain a neonatal pneumothorax?",
        answer:
          "Drain at once (needle, then a chest drain) for a tension pneumothorax: sudden desaturation, bradycardia, hypotension or mediastinal shift. Also drain a large pneumothorax that is causing distress, and usually one in a baby on a ventilator. A small one in a stable, spontaneously breathing term baby can be watched closely. Positive pressure can enlarge an air leak, so a baby on CPAP needs close watching.",
      },
      {
        prompt: "Her film on day 6 showed air outlining the thymus. How does pneumomediastinum differ from pneumothorax?",
        answer:
          "In pneumomediastinum, air lifts the thymus lobes off the heart (the spinnaker sail or angel wing sign) and stays central; it does not move to the top of the chest on a decubitus film. It rarely needs treatment. She was managed without a drain, was well on room air, and went home on day 9.",
      },
    ],
    citations: [ALDHOUYANI],
  },
  {
    ...cc("Zahid A, Nawaz FA, Duvuru R, Alabrach YS, Ahmed A. Cureus 2022;14(7):e26732, Figure 1"),
    slug: "xr05-left-cdh-term-newborn",
    module: "xray",
    sort_order: 5,
    title: "Term baby with severe distress at 11 hours of life",
    age_group: "newborn",
    age_label: "Newborn, 11 hours",
    teaching_point: "Left congenital diaphragmatic hernia: the film, the first-hour management, and what to avoid",
    vignette:
      "A boy is born at 38 weeks by normal vaginal delivery (2,695 g, Apgar 8 and 9). His antenatal scans were reported as normal and he goes to the postnatal ward. At 11 hours he develops severe distress with grunting and recession, and his saturation is 79 to 81%. A capillary gas shows severe acidosis with a pCO2 of 89 mmHg. He is put on high-flow nasal cannula oxygen and a film of the chest and abdomen is taken.",
    images: [
      cureusImage(
        "/images/xray/xr05-cdh-zahid-2022-fig1.jpg",
        "Portable radiograph of a newborn's chest and abdomen taken as a photograph of a screen. Many small air-filled loops fill the left chest and the heart is pushed to the right. Monitoring leads overlie the film.",
        "Chest and abdominal film at 11 hours (a photograph of the screen). The authors' arrows mark the key findings, so try to describe the film before you look at them.",
        "10.7759/cureus.26732",
        "Zahid et al., Cureus 2022, Figure 1",
        "Zahid A, Nawaz FA, Duvuru R, Alabrach YS, Ahmed A. Cureus 2022;14(7):e26732, Figure 1",
      ),
    ],
    questions: [
      {
        prompt: "Describe the chest and the mediastinum.",
        answer:
          "The left hemithorax is filled with many rounded, air-filled loops with walls, which are bowel. There is little aerated lung on the left, and the heart and mediastinum are pushed to the right. Some bowel gas remains in the abdomen. Many monitoring leads overlie the film.",
      },
      {
        prompt: "What is the diagnosis, and which conditions can look similar?",
        answer:
          "Left-sided (Bochdalek) congenital diaphragmatic hernia. A congenital pulmonary airway malformation (CPAM), congenital lobar emphysema and post-infective pneumatoceles can look similar. A gastric tube that curls up into the chest, and few bowel loops below the diaphragm, favour a hernia.",
      },
      {
        prompt: "He was started on high-flow oxygen. What should happen once the film shows a hernia?",
        answer:
          "Intubate and ventilate gently, and pass a wide-bore orogastric tube on free drainage. Avoid bag-and-mask ventilation and nasal pressure support (CPAP or high flow), because they fill the bowel in the chest and squash the lungs further. Accept some hypercapnia rather than use high pressures, and watch pre-ductal saturations. This baby was intubated, had arterial and central lines placed, and was ventilated before surgery.",
      },
      {
        prompt: "When is the hernia repaired, and what decides the outcome?",
        answer:
          "Repair is done after the baby is stable, not as an emergency; he had surgery the next day. At operation his left kidney, spleen, small bowel and colon were in the chest. Outcome depends mainly on how small the lungs are and how severe the pulmonary hypertension is; liver in the chest and associated anomalies make it worse. He recovered well.",
      },
    ],
    citations: [ZAHID],
  },
  {
    ...cc("Bora N, Parihar P, Raj N, Shetty ND. Cureus 2024;16(9):e68759, Figure 5"),
    slug: "xr06-double-bubble-newborn",
    module: "xray",
    sort_order: 6,
    title: "Late preterm baby after an abnormal antenatal scan",
    age_group: "newborn",
    age_label: "Newborn, day 1",
    teaching_point: "Double bubble with no distal gas: duodenal atresia, its associations, and the volvulus you must not miss",
    vignette:
      "A mother has her first scan late in the third trimester. It shows polyhydramnios, a dilated stomach and duodenum, and a single umbilical artery. A girl is born at 36+6 weeks by caesarean section (2.36 kg) and cries at once. She has a small extra thumb. She is admitted to the NICU and kept nil by mouth, and a film of the chest and abdomen is taken.",
    images: [
      cureusImage(
        "/images/xray/xr06-duodenal-atresia-bora-2024-fig5.jpg",
        "Upright radiograph of a newborn's chest and abdomen. Two large gas bubbles with fluid levels sit in the upper abdomen, one on each side of the spine, and there is no gas lower down.",
        "Chest and abdominal film after birth. The authors' arrows mark the key finding, so try to describe the film before you look at them.",
        "10.7759/cureus.68759",
        "Bora et al., Cureus 2024, Figure 5",
        "Bora N, Parihar P, Raj N, Shetty ND. Cureus 2024;16(9):e68759, Figure 5",
      ),
    ],
    questions: [
      {
        prompt: "Describe the gas pattern.",
        answer:
          "Two large gas bubbles with air–fluid levels sit in the upper abdomen: the stomach on the left and the dilated first part of the duodenum on the right. There is no gas anywhere beyond them. The fluid levels show the film was taken with a horizontal beam (upright). The lungs are clear.",
      },
      {
        prompt: "What is the diagnosis, and which antenatal findings pointed to it?",
        answer:
          "Duodenal atresia. Polyhydramnios and a double bubble on the antenatal scan are the classic clues. Most atresias lie below the ampulla of Vater, so vomiting is usually bilious.",
      },
      {
        prompt: "If the same film showed a little gas beyond the duodenum, what would worry you most?",
        answer:
          "Malrotation with midgut volvulus, or a duodenal web or stenosis. Bilious vomiting with any distal gas needs an urgent upper contrast study and a surgeon, because volvulus can kill the gut within hours. A complete double bubble with no distal gas, as here, usually goes to surgery without a contrast study.",
      },
      {
        prompt: "What else will you look for in this baby, and what is the treatment?",
        answer:
          "Down syndrome (about a quarter to a third of babies), congenital heart disease (get an echo), annular pancreas, malrotation and VACTERL anomalies; her extra thumb is a limb anomaly, so look for the others too. Keep her nil by mouth with an orogastric tube on free drainage, give IV fluids and correct electrolytes. She had a duodenoduodenostomy, then a long course with infections, and went home well.",
      },
    ],
    citations: [BORA],
  },
  {
    ...cc("Kothari H, Jawahar AP, Badheka A, Chegondi M. Cureus 2023;15(12):e50283, Figure 1"),
    slug: "xr09-coin-chronic-cough",
    module: "xray",
    sort_order: 9,
    title: "5-year-old with a cough for five months",
    age_group: "child",
    age_label: "Child, 5 years",
    teaching_point: "A coin at the thoracic inlet: why the orientation rule can fail, and the button battery you must not miss",
    vignette:
      "A 5-year-old girl has had a dry cough for five months, worse lying down and in the morning. She has seen doctors three times and was given an antihistamine. There is no story of choking and no wheeze. Today the cough is worse and she breathes faster at school, but in the emergency department she is alert, not distressed, with saturations above 92% in air. Frontal and lateral chest films are taken.",
    images: [
      cureusImage(
        "/images/xray/xr09-coin-kothari-2023-fig1.jpg",
        "Frontal (A) and lateral (B) chest radiographs of a child. A round metal disc sits at the thoracic inlet; it is seen face-on in the frontal view and edge-on in the lateral view.",
        "Frontal (A) and lateral (B) chest films. The red arrows were added by the authors.",
        "10.7759/cureus.50283",
        "Kothari et al., Cureus 2023, Figure 1",
        "Kothari H, Jawahar AP, Badheka A, Chegondi M. Cureus 2023;15(12):e50283, Figure 1",
      ),
    ],
    questions: [
      {
        prompt: "Describe the foreign body on the two views.",
        answer:
          "A round, dense metal disc lies in the midline at the thoracic inlet. On the frontal film it is seen face-on as a full circle (coronal); on the lateral film it is seen edge-on. The lungs are clear.",
      },
      {
        prompt: "By the usual rule, is this coin in the oesophagus or the trachea? Where was it?",
        answer:
          "The usual teaching is that a coin seen face-on on the frontal film is in the oesophagus, and one seen edge-on is in the trachea, because the tracheal rings are open at the back. So the team expected an oesophageal coin, but endoscopy of the oesophagus was normal. Rigid bronchoscopy found the coin in the cervical trachea with a tracheo-oesophageal fistula. The orientation rule helps, but it can fail, especially when a foreign body has been there for a long time.",
      },
      {
        prompt: "Which other round radio-opaque object must you rule out on every film, and how?",
        answer:
          "A button battery. Look for a double ring or halo at the edge on the frontal film and a step-off on the lateral. A button battery in the oesophagus is an emergency: it can burn through the wall within hours, so it needs removal at once.",
      },
      {
        prompt: "What should make you think of a foreign body in a child with chronic cough?",
        answer:
          "Any toddler or young child with a cough that won't settle, especially if it started suddenly, is one-sided or keeps coming back in the same lobe, even when nobody saw a choking episode. Get a chest film, with a lateral view, early. This coin needed a tracheotomy to remove it and a short tracheostomy; the fistula healed and she went home eating normally.",
      },
    ],
    citations: [KOTHARI],
  },
];

// 19 Dec 2026: Kashyap chose to swap the five topics that had no free image
// (RDS, TTN, meconium aspiration, round pneumonia, tetralogy) for topics that
// do. Each film below was viewed and checked against its case.

const SUAREZ = cite(
  "Suarez Mantilla et al. Preservation of the native esophagus in long-gap esophageal atresia: case presentation. Cureus 2026;18(4):e106915",
  "full text",
);
const LONE = cite(
  "Lone et al. Tiny tummies, big challenges: a case series of neonatal gastric perforations. Cureus 2024;16(4):e58149",
  "full text",
);
const GUJAR = cite(
  "Gujar et al. Cavitary lesions and pleural effusion: a case of necrotizing pneumonia in a young child. Cureus 2025;17(3):e80272",
  "full text",
);
const SABER = cite("Saber et al. A case report of rickets due to severe nutritional deficiencies. Cureus 2022;14(10):e30095", "full text");
const MUNNS = cite(
  "Munns et al. Global consensus recommendations on prevention and management of nutritional rickets. J Clin Endocrinol Metab 2016;101:394-415 (abstract and Table 3, treatment doses)",
  "abstract",
);
const PREMKUMAR = cite("Premkumar et al. Severe acute malnutrition presenting with scurvy: a case report. Cureus 2024;16(2):e54506", "full text");

const ccNote = (credit: string, note: string) => ({
  ...cc(credit),
  credit_line: `Image from ${credit} (CC BY 4.0); ${note}. Vignette and questions written for this app from the published case.`,
});

export const xrayBatch1Swap: CaseRecord[] = [
  {
    ...cc("Suarez Mantilla SN, Rodriguez Cardenas E, Lizarazo Castellanos A, Zavaleta Hernandez S, Africano Leon ML. Cureus 2026;18(4):e106915, Figure 1"),
    slug: "xr01-oesophageal-atresia-newborn",
    module: "xray",
    sort_order: 1,
    title: "Term baby who drools and cannot take a feeding tube",
    age_group: "newborn",
    age_label: "Newborn, day 1",
    teaching_point: "Oesophageal atresia: the tube stops in the upper chest, and a gasless abdomen means there is no distal fistula",
    vignette:
      "A boy is born at 37 weeks by caesarean section for severe polyhydramnios (2,585 g). Soon after birth he drools constantly and has respiratory distress that needs ventilation. The nurse cannot pass the orogastric tube beyond a short distance. A film of the chest and abdomen is taken.",
    images: [
      cureusImage(
        "/images/xray/xr01-oesophageal-atresia-suarezmantilla-2026-fig1.jpg",
        "Frontal radiograph of a newborn's chest and abdomen. A tube ends high in the upper chest, marked by a label, and the abdomen shows no gas at all.",
        "Chest and abdominal film after the tube would not pass. The label and arrow were added by the authors.",
        "10.7759/cureus.106915",
        "Suarez Mantilla et al., Cureus 2026, Figure 1",
        "Suarez Mantilla SN, Rodriguez Cardenas E, Lizarazo Castellanos A, Zavaleta Hernandez S, Africano Leon ML. Cureus 2026;18(4):e106915, Figure 1",
      ),
    ],
    questions: [
      {
        prompt: "Describe the tube and the abdomen.",
        answer:
          "The orogastric tube stops high, at about the thoracic inlet, in a blind upper oesophageal pouch; the authors describe it as coiled there. The abdomen is completely gasless: there is no stomach bubble and no bowel gas. The lungs are expanded.",
      },
      {
        prompt: "What does the gasless abdomen tell you about the type of atresia?",
        answer:
          "Air can only reach the stomach through a fistula from the trachea to the lower oesophagus. A gasless abdomen means there is no distal fistula, so this is pure oesophageal atresia (Gross type A) or atresia with an upper pouch fistula only (type B). The common type C, with a distal fistula (about 85%), shows gas in the stomach and bowel. Pure atresia usually has a long gap between the two ends. A bronchoscopy is still needed, because a small upper pouch fistula is easy to miss.",
      },
      {
        prompt: "What do you do in the first hours?",
        answer:
          "Keep him nil by mouth, nurse him head up, and put a double-lumen (Replogle) tube in the upper pouch on continuous low suction so saliva is not aspirated. Give IV fluids and treat any aspiration. Look for VACTERL anomalies: an echo (which also shows the side of the aortic arch before surgery), a renal ultrasound, the spine, the anus and the limbs.",
      },
      {
        prompt: "How is a long gap managed, and how did this baby do?",
        answer:
          "A gastrostomy is made for feeding, the upper pouch is kept on suction, and the gap is measured in vertebral bodies on fluoroscopy. The ends often grow closer over weeks, which allows a delayed primary anastomosis and keeps the baby's own oesophagus. Here the gap was 7 vertebral bodies without tension and 3 under tension on day 3, and 1.5 by day 14. He had a thoracoscopic anastomosis on day 34, then a leak with mediastinitis that needed surgery, and he died of hospital-acquired sepsis at three months.",
      },
    ],
    citations: [SUAREZ],
  },
  {
    ...cc("Lone YA, Singh SK, Naaz A, Chetan C, Kashyap SV. Cureus 2024;16(4):e58149, Figure 2"),
    slug: "xr02-pneumoperitoneum-term-newborn",
    module: "xray",
    sort_order: 2,
    title: "4-day-old with a tense, distended abdomen",
    age_group: "newborn",
    age_label: "Newborn, day 4",
    teaching_point: "Massive pneumoperitoneum in the first week: the signs on the film, and why a term baby makes you think of gastric perforation",
    vignette:
      "A term boy (37 weeks, 2.7 kg) was born at home by normal delivery, cried at once, passed meconium in the first day and fed well for three days. He was given cow's milk once on day 1. On day 4 he is brought in after a day of excessive crying and a rapidly enlarging abdomen. An erect film of the chest and abdomen is taken.",
    images: [
      cureusImage(
        "/images/xray/xr02-pneumoperitoneum-lone-2024-fig2.jpg",
        "Erect frontal radiograph of a newborn's chest and abdomen. A large dark area of free gas lies under both sides of the diaphragm and outlines the liver, and a gastric tube curls in the left upper abdomen.",
        "Erect chest and abdominal film on day 4.",
        "10.7759/cureus.58149",
        "Lone et al., Cureus 2024, Figure 2",
        "Lone YA, Singh SK, Naaz A, Chetan C, Kashyap SV. Cureus 2024;16(4):e58149, Figure 2",
      ),
    ],
    questions: [
      {
        prompt: "Describe the film.",
        answer:
          "There is a large amount of free gas under both domes of the diaphragm, joining across the midline so the whole diaphragm is outlined (the continuous diaphragm sign). The gas separates the liver from the diaphragm, and the bowel is pushed down. A gastric tube lies in the left upper abdomen. The lungs are clear. The authors also point out the falciform ligament sign and the football sign.",
      },
      {
        prompt: "A sick newborn usually has a supine film. Which signs of free air should you look for on it?",
        answer:
          "The football sign (a large oval lucency over the middle of the abdomen), the falciform ligament outlined as a line in that lucency, Rigler's sign (gas on both sides of the bowel wall) and small triangles of gas between loops. If you are unsure, a left lateral decubitus film or a cross-table lateral shows gas over the liver.",
      },
      {
        prompt: "What causes free air in a newborn, and which one fits this baby best?",
        answer:
          "Necrotising enterocolitis, perforation above a distal obstruction (atresia, malrotation, Hirschsprung disease or meconium ileus), injury from a feeding tube or resuscitation, and spontaneous gastric perforation. A massive pneumoperitoneum in a well-grown term baby in the first week, with no pneumatosis and normal meconium, fits a spontaneous gastric perforation.",
      },
      {
        prompt: "What is the management, and what did surgery find?",
        answer:
          "Resuscitate with fluids, stop feeds, put the gastric tube on free drainage, start broad-spectrum antibiotics and call the surgeons for an urgent laparotomy. If the distended abdomen is stopping him breathing, a peritoneal drain relieves it first. He had a 5 by 5 mm perforation of the posterior stomach wall near the greater curve, repaired primarily. His creatinine of 2.18 mg/dL returned to normal with fluids, he was ventilated for 10 days, and he was well at two years. Three of the five babies in this series died.",
      },
    ],
    citations: [LONE],
  },
  {
    ...ccNote("Gujar AA, Patel A, Pierre L. Cureus 2025;17(3):e80272, Figure 1", "black margins trimmed and the text in the top corners masked"),
    slug: "xr03-necrotising-pneumonia-child",
    module: "xray",
    sort_order: 3,
    title: "3-year-old with five days of fever and right-sided crackles",
    age_group: "child",
    age_label: "Child, 3 years",
    teaching_point: "A dense lobar opacity that worsens on antibiotics: separate fluid from lung with ultrasound, and think of necrotising pneumonia",
    vignette:
      "A previously healthy 3-year-old boy has had fever up to 39.6 °C for five days, with vomiting, headache and body aches. In the emergency department his temperature is 39.1 °C, heart rate 105/min, respiratory rate 22/min and saturation 96% in air, with crackles over the right upper chest. His white cell count is 29,000/µL (neutrophils 24,500/µL), sodium 130 mmol/L, bicarbonate 17 mmol/L and CRP 216 mg/L. A respiratory viral panel is negative. A portable chest film is taken and he is started on ceftriaxone.",
    images: [
      cureusImage(
        "/images/xray/xr03-necrotising-pneumonia-gujar-2025-fig1.jpg",
        "Portable frontal chest radiograph of a young child, slightly rotated. A dense white opacity fills the upper and middle right chest, with darker aerated lung only at the right base. The left lung is clear.",
        "Portable chest film on the first day in hospital. The film is rotated, and a mouse pointer from the viewing screen is visible.",
        "10.7759/cureus.80272",
        "Gujar et al., Cureus 2025, Figure 1",
        "Gujar AA, Patel A, Pierre L. Cureus 2025;17(3):e80272, Figure 1",
      ),
    ],
    questions: [
      {
        prompt: "Describe the film and give the possibilities.",
        answer:
          "There is a dense, fairly uniform opacity over the right upper and middle zones, with aerated lung only at the right base, and no clear air bronchograms. The left lung is clear. The film is rotated. This could be right upper lobe consolidation, a loculated effusion, collapse, or a mix of these, which is how the authors read it.",
      },
      {
        prompt: "On day 2 he needs non-invasive support. Which test do you do next, and why?",
        answer:
          "A chest ultrasound at the bedside. It tells fluid from lung, shows septations and loculation, and guides drainage, without radiation. In this child it showed a loculated effusion. A contrast CT is kept for a child who is not improving, when necrosis or an abscess is suspected, or before surgery.",
      },
      {
        prompt: "His CT showed a large thick-walled cavity in the right upper lobe with smaller cavities around it. What is this, and which organisms do you think of?",
        answer:
          "Necrotising pneumonia: liquefied, cavitating lung inside an area of consolidation. A lung abscess is usually a single thick-walled cavity in otherwise normal lung. The usual causes are Streptococcus pneumoniae and Staphylococcus aureus, including MRSA and Panton-Valentine leukocidin strains, with group A streptococcus and Mycoplasma less often. In a high-burden setting, look for tuberculosis too; his Quantiferon was indeterminate and gastric aspirates were negative for TB.",
      },
      {
        prompt: "How was he treated, and what is the usual outcome?",
        answer:
          "Antibiotics were widened to cover S. aureus (vancomycin added, with azithromycin for five days), and the loculated effusion was drained by VATS, converted to a thoracotomy, with a chest drain. The pleural fluid was an exudate and all cultures were negative. He had 10 days of ceftriaxone and 7 of vancomycin, then oral amoxicillin–clavulanate to finish three weeks. Avoid putting a drain or needle into the necrotic lung itself, as it can cause a bronchopleural fistula. Most children recover with near-normal lungs over months; his follow-up film three months later was improving.",
      },
    ],
    citations: [GUJAR],
  },
  {
    ...ccNote("Saber A, Naaman N, Alqurashi R, Albar RF. Cureus 2022;14(10):e30095, Figure 1", "black margins trimmed and the hospital and study labels masked"),
    slug: "xr08-rickets-toddler",
    module: "xray",
    sort_order: 8,
    title: "19-month-old who cannot walk and has wide wrists",
    age_group: "child",
    age_label: "Child, 19 months",
    teaching_point: "Nutritional rickets: cupping, fraying and widening at the wrist, the biochemistry that confirms it, and the treatment doses",
    vignette:
      "A boy born at term (3.23 kg) was exclusively breastfed until nine months with no vitamin D drops. At 17 months he weighed 7.97 kg, was 70 cm long and had a head circumference of 47 cm, all below the 5th centile. He cannot walk without support. He has widened wrists, bowed legs and a Harrison sulcus, but no visible rosary. His alkaline phosphatase is over 2,200 U/L, phosphate 0.64 mmol/L, adjusted calcium 2.19 mmol/L and 25-hydroxyvitamin D 19.3 nmol/L. A wrist film is taken.",
    images: [
      cureusImage(
        "/images/xray/xr08-rickets-saber-2022-fig1.jpg",
        "Frontal radiograph of a toddler's wrist and hand. The ends of the radius and ulna near the wrist are widened, cupped and irregular, and two white arrows point to them.",
        "Wrist film at presentation. The arrows were added by the authors.",
        "10.7759/cureus.30095",
        "Saber et al., Cureus 2022, Figure 1",
        "Saber A, Naaman N, Alqurashi R, Albar RF. Cureus 2022;14(10):e30095, Figure 1",
      ),
    ],
    questions: [
      {
        prompt: "Describe the distal radius and ulna.",
        answer:
          "The metaphyses of the distal radius and ulna are widened, cupped (concave) and frayed, with an irregular, poorly defined edge and a wide gap to the small epiphyses. The bones look under-mineralised, with thin cortices. These are the changes of active rickets.",
      },
      {
        prompt: "What do the blood results show, and how would they differ in hypophosphataemic rickets?",
        answer:
          "Very high alkaline phosphatase, low phosphate, low-normal calcium and a low 25-hydroxyvitamin D (19.3 nmol/L is deficient; the global consensus calls below 30 nmol/L deficiency). His PTH was later 170 pg/mL, a secondary hyperparathyroidism. This fits nutritional vitamin D deficiency rickets. In X-linked hypophosphataemic rickets the calcium, PTH and 25-hydroxyvitamin D are usually normal, the phosphate is low because the kidney wastes it, and vitamin D alone does not heal it.",
      },
      {
        prompt: "Why are the wrists and knees the films to take, and what shows healing?",
        answer:
          "They are the fastest-growing growth plates, so they show the changes first and most clearly. The earliest sign is loss of the sharp, dense line at the end of the metaphysis (the zone of provisional calcification). With treatment a new dense line of calcification appears at the metaphysis within a few weeks, and the cupping fills in over months.",
      },
      {
        prompt: "How do you treat him, and what else needs attention?",
        answer:
          "The 2016 global consensus advises, for a child over 12 months, vitamin D 3,000 to 6,000 IU daily for 12 weeks or a single dose of 150,000 IU, with at least 500 mg of calcium a day, then 600 IU daily to prevent a relapse. Reassess after three months. At 20 months his haemoglobin was 6.7 g/dL from iron deficiency, so check iron, diet and growth too. Prevent it with 400 IU of vitamin D daily for breastfed babies from birth. He was walking and talking by 22 months.",
      },
    ],
    citations: [SABER, MUNNS],
  },
  {
    ...ccNote("Premkumar V, Jadhav R, Malwade S, Kale S. Cureus 2024;16(2):e54506, Figure 1", "only panels B and C (the radiographs) are shown, black margins trimmed"),
    slug: "xr10-scurvy-malnutrition",
    module: "xray",
    sort_order: 10,
    title: "4-year-old with severe wasting who has stopped walking",
    age_group: "child",
    age_label: "Child, 4 years",
    teaching_point: "Scurvy on a leg film: ringed epiphyses and dense metaphyseal lines, and how it differs from rickets",
    vignette:
      "A 4-year-old girl has had difficulty walking and has been unable to sit for 15 days. The trouble began about a week after a fall, with pain and slowly increasing swelling of both legs. She has no fever. She weighs 7.1 kg and is 78.5 cm tall; her weight for height and height for age are both below −3 SD, and she speaks only in two-syllable words. A Doppler scan for deep vein thrombosis and an MRI of the left thigh are arranged, and lateral films of both legs are taken.",
    images: [
      cureusImage(
        "/images/xray/xr10-scurvy-premkumar-2024-fig1bc.jpg",
        "Two lateral radiographs of a young child's legs, right and left, photographed from the film. The bones are thin and pale with very thin cortices. At the knee the epiphyses are outlined by thin white rings, and there are dense white bands at the ends of the femur and tibia.",
        "Lateral films of the right (B) and left (C) legs, photographed from the film.",
        "10.7759/cureus.54506",
        "Premkumar et al., Cureus 2024, Figure 1",
        "Premkumar V, Jadhav R, Malwade S, Kale S. Cureus 2024;16(2):e54506, Figure 1",
      ),
    ],
    questions: [
      {
        prompt: "Describe the bones around the knee.",
        answer:
          "The bones are diffusely osteopenic (a ground-glass look) with pencil-thin cortices. The epiphyses at the knee are outlined by a thin, dense rim with a pale centre (Wimberger ring). There is a dense white band at the end of the distal femoral and proximal tibial metaphyses (the white line of Frankel), with small spurs at its edge. The authors also describe the corner sign.",
      },
      {
        prompt: "What is the diagnosis, and what explains her pain, swelling and refusal to walk?",
        answer:
          "Scurvy (vitamin C deficiency), here with severe acute malnutrition. Without vitamin C, collagen is weak, so vessels bleed under the periosteum and into the bone. Her MRI showed a subperiosteal haemorrhage around the femur and bleeding in the distal femoral metaphysis. The pain makes the child hold the legs still, which looks like weakness (pseudoparalysis).",
      },
      {
        prompt: "How do you tell scurvy from rickets on the film?",
        answer:
          "In scurvy the calcified zone at the end of the metaphysis is dense and sharp (Frankel line), with ringed epiphyses and thin cortices, and the metaphysis is not cupped or widened. In rickets that zone is lost, and the metaphysis is cupped, frayed and widened. A malnourished child can have both.",
      },
      {
        prompt: "What else do you look for, and how is she treated?",
        answer:
          "Look for swollen bleeding gums, perifollicular bleeds and corkscrew hairs, tender swollen limbs, and an angular costochondral rosary; take a careful diet history, and check other deficiencies such as vitamin D, iron and zinc. Vitamin C level confirms it where available. Treat with oral vitamin C; pain usually settles within days and the bones heal over months. She was also managed for severe acute malnutrition with F-75 and then F-100 feeds, and gained weight steadily.",
      },
    ],
    citations: [PREMKUMAR],
  },
];
