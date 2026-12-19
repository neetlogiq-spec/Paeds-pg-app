// X-ray cases, batch 1. Copied from the Claude Doc "X-ray cases, batch 1"
// (18 Dec 2026), after a second review on 19 Dec 2026 that compared each case
// with its image.
//
// Every image here is CC BY 4.0 (Cureus), so a copy is served with the site
// (public/images/xray; screenshots of the published figure, margins trimmed).
// On 19 Dec 2026 Kashyap chose free images over Radiopaedia, so cases 4, 5, 6
// and 9 were rebuilt around CC BY films. Cases 1, 2, 3, 8 and 10 still need a
// free image and are not here yet. The seed loads cases as drafts; they are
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
