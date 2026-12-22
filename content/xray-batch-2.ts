// X-ray cases, batch 2 (22 Dec 2026). Ten cases, each built on a CC BY 4.0
// Cureus case report whose figure was viewed on the journal's own site. A copy
// of each figure is served with the site (public/images/xray; screenshots of
// the published figure, margins trimmed or one panel cropped, as the credit
// line says). Facts in the vignettes and answers come from the papers; the few
// teaching points added from general knowledge carry no drug doses. Drug doses
// appear only where the paper itself gives them. The seed loads cases as
// drafts; they are published in Supabase.

import type { CaseRecord, Citation } from "../src/lib/types";

const cite = (text: string, checked: Citation["checked"]): Citation => ({ text, checked });

const cureusImage = (
  src: string,
  alt: string,
  caption: string,
  doi: string,
  label: string,
  credit: string,
) => ({ src, alt, caption, source_url: `https://doi.org/${doi}`, source_label: label, credit, licence: "CC BY 4.0" });

const ccNote = (credit: string, note: string) => ({
  licence: "Image: CC BY 4.0. Case text: written for this app.",
  credit_line: `Image from ${credit} (CC BY 4.0); ${note}. Vignette and questions written for this app from the published case.`,
  review_notes: null,
  reviewed_by: null,
  status: "draft" as const,
  samples: [],
});

const MOULTON = cite(
  "Moulton and Fang. A four-week-old infant with respiratory distress: an emergency department case presentation of congenital lobar emphysema. Cureus 2021;13(3):e13814",
  "full text",
);
const ABUSALLOUT = cite(
  "Abusallout et al. A less invasive technique for surfactant administration in a full-term newborn with moderate meconium aspiration syndrome. Cureus 2024;16(3):e57293",
  "full text",
);
const ELAZAR = cite("Elazar et al. An unusual case of situs inversus in a premature neonate. Cureus 2026;18(2):e102830", "full text");
const SUGITA = cite(
  "Sugita et al. Severe parapneumonic effusion in a child with respiratory syncytial virus and Streptococcus pyogenes coinfection. Cureus 2025;17(2):e79080",
  "full text",
);
const SEKIOKA = cite("Sekioka et al. Subtle crucial X-ray findings in pediatric foreign body aspiration. Cureus 2021;13(5):e14898", "full text");
const MOREIRA = cite("Moreira et al. Bacterial tracheitis: a new presentation of a well-known disease. Cureus 2024;16(7):e63697", "full text");
const HASSAN = cite("Hassan and Ferguson. Spontaneous pneumomediastinum in a healthy pediatric patient. Cureus 2021;13(9):e17847", "full text");
const SUNIL = cite(
  "Sunil et al. Beta-thalassemia presenting as moyamoya syndrome with a review of skeletal manifestations. Cureus 2023;15(5):e38372",
  "full text",
);
const TIF = cite(
  "Thalassaemia International Federation. Guidelines for the management of transfusion dependent thalassaemia, 4th edition, 2021 (pre-transfusion haemoglobin target)",
  "not checked",
);
const RAJABALLY = cite(
  "Rajabally et al. A case report of Hirschsprung's disease in a neonate: early detection and review of management. Cureus 2023;15(1):e33680",
  "full text",
);
const KESHRI = cite("Keshri, Goel and Garg. Reversal of acute lead encephalopathy in a child. Cureus 2021;13(5):e15155", "full text");

export const xrayBatch2: CaseRecord[] = [
  {
    ...ccNote("Moulton KL, Fang A. Cureus 2021;13(3):e13814, Figure 1", "the label and time stamp cropped from the top"),
    slug: "xr11-lobar-emphysema-infant",
    module: "xray",
    sort_order: 11,
    title: "4-week-old with breathlessness and a very black right chest",
    age_group: "infant",
    age_label: "Infant, 4 weeks",
    teaching_point: "Lung markings inside a hyperlucent, overexpanded lobe mean lobar emphysema, not pneumothorax: no chest drain, and avoid positive pressure",
    vignette:
      "A boy born at term is brought to the emergency department at 4 weeks of age with fast, laboured breathing. His saturation is 89% in room air and breath sounds are absent over the right chest. He is given blow-by oxygen. A frontal chest film is taken.",
    images: [
      cureusImage(
        "/images/xray/xr11-lobar-emphysema-moulton-2021-fig1.jpg",
        "Frontal chest radiograph of an infant. The right hemithorax is very lucent and overexpanded, with fine lung markings still visible, and it bulges across the midline. The heart and mediastinum are pushed to the left and the left lung looks small and dense. ECG leads are on the chest.",
        "Frontal chest film in the emergency department. Look closely at the lucent area before deciding it is free air.",
        "10.7759/cureus.13814",
        "Moulton and Fang, Cureus 2021, Figure 1",
        "Moulton KL, Fang A. Cureus 2021;13(3):e13814, Figure 1",
      ),
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "Describe the film.",
        answer:
          "The right hemithorax is hyperlucent and overexpanded and herniates across the midline. The mediastinum is pushed to the left and the left lung is compressed. Importantly, thin lung markings can still be traced through the lucent area. ECG leads overlie the chest.",
      },
      {
        prompt: "Pneumothorax or congenital lobar emphysema? Which feature helps most?",
        answer:
          "Lung markings running through the lucency point to an overinflated lobe (congenital lobar emphysema). In a pneumothorax the lucent space has no markings and you can see the edge of the collapsed lung. A CT confirms the diagnosis when the child is stable enough.",
      },
      {
        prompt: "What two things in emergency care can make this baby suddenly worse?",
        answer:
          "A chest drain pushed into the emphysematous lobe, and positive pressure ventilation, which inflates the trapped lobe further and can stop venous return. This baby was kept on blow-by oxygen without a drain. He arrested at the induction of anaesthesia and recovered with two doses of adrenaline.",
      },
      {
        prompt: "What was found at operation, and what is the treatment?",
        answer:
          "At thoracotomy the right upper and middle lobes were hyperinflated, and there was also a pneumothorax. Lobectomy was done. Histology showed congenital lobar emphysema with congenital pulmonary lymphangiectasia. He was extubated 5 hours after surgery and went home on the fourth day after the operation. Symptomatic lobar emphysema is usually treated by removing the lobe; the left upper lobe is the commonest site.",
      },
    ],
    citations: [MOULTON],
  },
  {
    ...ccNote("Abusallout N, Abdulrahman S, Elhadidi A, Ben Ayad A. Cureus 2024;16(3):e57293, Figure 1", "black margins trimmed"),
    slug: "xr12-meconium-aspiration-newborn",
    module: "xray",
    sort_order: 12,
    title: "Post-term baby born through thick meconium",
    age_group: "newborn",
    age_label: "Newborn, first hours",
    teaching_point: "Meconium aspiration gives coarse patchy opacities with overexpanded lungs; watch for air leak and pulmonary hypertension",
    vignette:
      "A girl is born after term by emergency caesarean section. Her mother had pre-eclampsia. The liquor is thick with meconium and the Apgar scores are 4, 7 and 9. She develops respiratory distress and needs non-invasive support, and her oxygen need rises over the first hours. An AP supine film is taken.",
    images: [
      cureusImage(
        "/images/xray/xr12-meconium-aspiration-abusallout-2024-fig1.jpg",
        "AP supine chest radiograph of a newborn. Both lungs are large and show coarse, patchy opacities around the hila and the heart borders. An orogastric tube ends in the stomach. There is a thin lucent band along the left heart border.",
        "AP supine chest film in the first hours of life.",
        "10.7759/cureus.57293",
        "Abusallout et al., Cureus 2024, Figure 1",
        "Abusallout N, Abdulrahman S, Elhadidi A, Ben Ayad A. Cureus 2024;16(3):e57293, Figure 1",
      ),
    ],
    extra_findings:
      "Cord venous gas: pH 7.21, pCO2 47.9 mmHg, HCO3 19 mmol/L, base excess −9.2, lactate 7.5 mmol/L. Capillary gas at 2 hours: pH 7.21, pCO2 38.8 mmHg, HCO3 15 mmol/L, base excess −11.9, lactate 10.8 mmol/L. CRP 55 mg/L, haemoglobin 191 g/L.",
    questions: [
      {
        prompt: "Describe the film.",
        answer:
          "The lungs are hyperexpanded with coarse, patchy, asymmetric opacities mainly around the hila and heart borders. The orogastric tube is in the stomach. There is a thin lucent band along the left heart border, which the authors read as a possible small pneumothorax. This pattern fits meconium aspiration syndrome.",
      },
      {
        prompt: "Interpret the 2-hour capillary gas.",
        answer:
          "Metabolic acidosis with a raised lactate (pH 7.21, HCO3 15, lactate 10.8). The pCO2 of 38.8 is lower than the cord value but still not low enough to compensate fully (Winter's formula expects about 30 ± 2), so ventilation is not keeping up. Poor perfusion after a stressed delivery is the likely cause of the lactate.",
      },
      {
        prompt: "Which two complications should you look for in a baby like this?",
        answer:
          "Air leak (pneumothorax, pneumomediastinum) from air trapping behind plugs of meconium, and persistent pulmonary hypertension of the newborn. This baby had an echocardiogram that showed no pulmonary hypertension. A small pneumomediastinum appeared later.",
      },
      {
        prompt: "What was done about her rising oxygen need?",
        answer:
          "When her FiO2 rose above 45%, she was given poractant alfa 200 mg/kg (2.5 mL/kg) by the less invasive method (LISA, a thin catheter into the trachea while she stayed on non-invasive support) at 15 hours of age. Surfactant helps because meconium inactivates it. She stayed on non-invasive ventilation for 10 days, had 7 days of antibiotics and went home on day 22.",
      },
    ],
    citations: [ABUSALLOUT],
  },
  {
    ...ccNote("Elazar N, Castronovo MG, Spencer-Morales EM. Cureus 2026;18(2):e102830, Figure 2", "black margins trimmed"),
    slug: "xr13-situs-inversus-preterm",
    module: "xray",
    sort_order: 13,
    title: "Preterm baby whose heartbeat is loudest on the right",
    age_group: "newborn",
    age_label: "Newborn, 33 weeks",
    teaching_point: "Check the side marker first: heart, stomach and liver all reversed is situs inversus totalis with dextrocardia",
    vignette:
      "A boy is born vaginally at 33 weeks and 3 days (2.385 kg). The membranes had been ruptured for 22 days. He needs mask ventilation at birth and is admitted to the NICU with respiratory distress. On examination the apex beat is on the right side of the chest. A combined chest and abdominal film is taken.",
    images: [
      cureusImage(
        "/images/xray/xr13-situs-inversus-elazar-2026-fig2.jpg",
        "Frontal radiograph of a preterm newborn's chest and abdomen. The R marker is on the viewer's left. The heart lies mostly in the right chest, the orogastric tube passes into a stomach on the right, and the liver shadow is on the left. Black arrows mark both domes of the diaphragm.",
        "Frontal film of the chest and abdomen in the NICU. The black arrows were added by the authors.",
        "10.7759/cureus.102830",
        "Elazar et al., Cureus 2026, Figure 2",
        "Elazar N, Castronovo MG, Spencer-Morales EM. Cureus 2026;18(2):e102830, Figure 2",
      ),
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "Before reading anything else, what should you check, and why?",
        answer:
          "The side marker. Here the R marker sits on the viewer's left, as it should, so the film is not simply flipped. Only then can you call the anatomy reversed.",
      },
      {
        prompt: "Describe the heart, stomach and liver positions. What is the diagnosis?",
        answer:
          "The heart lies in the right hemithorax, the orogastric tube passes into a right-sided stomach and the liver shadow is on the left. This is situs inversus totalis with dextrocardia (a mirror-image arrangement).",
      },
      {
        prompt: "What do the lungs show, and what explains his breathing?",
        answer:
          "Both lungs are mildly hyperinflated with perihilar streaks and no effusion or pneumothorax. The authors thought this was transient tachypnoea of the newborn. He was in room air by day 5 and went home on day 24.",
      },
      {
        prompt: "Which two associations do you look for next?",
        answer:
          "Heart disease: an echocardiogram showed mirror-image dextrocardia with a right aortic arch and a patent foramen ovale. Primary ciliary dyskinesia (Kartagener syndrome: situs inversus, sinusitis, bronchiectasis): genetic testing found no variant linked to laterality defects, so his situs inversus was thought to be idiopathic. Mild hydronephrosis was also found, for which he had amoxicillin prophylaxis.",
      },
    ],
    citations: [ELAZAR],
  },
  {
    ...ccNote(
      "Sugita H, Miura H, Horiba K, Nakajima Y, Yoshikawa T. Cureus 2025;17(2):e79080, Figure 1A",
      "only panel A (the chest film) is shown, with black margins trimmed",
    ),
    slug: "xr14-empyema-child",
    module: "xray",
    sort_order: 14,
    title: "4-year-old with RSV who gets worse on antibiotics",
    age_group: "child",
    age_label: "Child, 4 years",
    teaching_point: "A white hemithorax pushing the mediastinum away is a large effusion; low glucose and high LDH in the fluid mean it needs drainage",
    vignette:
      "A previously healthy 4-year-old boy has RSV infection. A suspected bacterial infection on top is treated with ampicillin–sulbactam, but he gets worse and is transferred. He has a temperature of 38.7 °C, a respiratory rate of 40 and needs 1 L/min of oxygen. WBC 19,800/µL, CRP 12.17 mg/dL. A rapid strep antigen test is positive. A frontal chest film is taken.",
    images: [
      cureusImage(
        "/images/xray/xr14-empyema-sugita-2025-fig1a.jpg",
        "Frontal chest radiograph of a child. The right hemithorax is almost uniformly white and the heart and trachea are pushed to the left. ECG leads overlie the chest and a red arrow points to the right chest.",
        "Frontal chest film on transfer. The red arrow was added by the authors.",
        "10.7759/cureus.79080",
        "Sugita et al., Cureus 2025, Figure 1A",
        "Sugita H, Miura H, Horiba K, Nakajima Y, Yoshikawa T. Cureus 2025;17(2):e79080, Figure 1A",
      ),
    ],
    extra_findings:
      "Pleural fluid after drain insertion: white cells 16,910/µL (98.6% neutrophils), glucose below 10 mg/dL, protein 4.5 g/dL, LDH 4,789 U/L. Pleural fluid culture negative.",
    questions: [
      {
        prompt: "Describe the film.",
        answer:
          "The right hemithorax is almost completely opaque, with loss of the right heart border and diaphragm. The heart and trachea are shifted to the left, away from the opacity. This is a large right pleural effusion. Collapse would pull the mediastinum towards the white side, not away from it.",
      },
      {
        prompt: "What does the pleural fluid tell you?",
        answer:
          "It is a complicated parapneumonic effusion or empyema: neutrophil-rich fluid with a very low glucose and a very high LDH. Fluid like this rarely clears with antibiotics alone and needs drainage.",
      },
      {
        prompt: "The culture was negative. How was the organism found?",
        answer:
          "Next-generation sequencing of the pleural fluid detected group A streptococcus (Streptococcus pyogenes), and the ASO titre rose from 72 to 386. RSV infection followed by invasive group A streptococcal infection can make a well child deteriorate fast.",
      },
      {
        prompt: "How was he managed?",
        answer:
          "Antibiotics were changed to meropenem. A chest drain removed 180 mL on day 5, and thoracoscopic debridement (VATS) was needed on day 6. He went home on day 30. Drainage options for a loculated empyema are a chest drain with fibrinolytics or VATS.",
      },
    ],
    citations: [SUGITA],
  },
  {
    ...ccNote(
      "Sekioka A, Koyama M, Fukumoto K, Nomura A, Urushihara N. Cureus 2021;13(5):e14898, Figure 1A, 1B and 1E",
      "panels A and B are shown together and panel E separately; the CT panels are not shown",
    ),
    slug: "xr15-inhaled-foreign-body-infant",
    module: "xray",
    sort_order: 15,
    title: "11-month-old who may have swallowed part of a toy",
    age_group: "infant",
    age_label: "Infant, 11 months",
    teaching_point: "A plastic foreign body is invisible; look instead for one lung zone that stays lucent when the child breathes out",
    vignette:
      "An 11-month-old girl may have put part of a plastic toy in her mouth. Nobody saw her choke. The next morning she has a mild wheeze. She looks well and her saturation is 98% in room air. Two frontal films are taken, one in expiration and one in inspiration.",
    images: [
      cureusImage(
        "/images/xray/xr15-foreign-body-sekioka-2021-fig1ab.jpg",
        "Two frontal chest radiographs of an infant side by side, labelled A (expiration) and B (inspiration). White arrowheads mark the right lower zone, which looks more lucent than the left on both films. The mediastinum is central.",
        "Panel A was taken in expiration and panel B in inspiration. The white arrowheads were added by the authors.",
        "10.7759/cureus.14898",
        "Sekioka et al., Cureus 2021, Figure 1A and 1B",
        "Sekioka A, Koyama M, Fukumoto K, Nomura A, Urushihara N. Cureus 2021;13(5):e14898, Figure 1A and 1B",
      ),
      cureusImage(
        "/images/xray/xr15-foreign-body-sekioka-2021-fig1e.jpg",
        "Frontal chest radiograph of the same infant after treatment. Both lungs look equally lucent and a tube is seen in the midline.",
        "The day after treatment (panel E).",
        "10.7759/cureus.14898",
        "Sekioka et al., Cureus 2021, Figure 1E",
        "Sekioka A, Koyama M, Fukumoto K, Nomura A, Urushihara N. Cureus 2021;13(5):e14898, Figure 1E",
      ),
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "Compare the two films. What is abnormal?",
        answer:
          "The right lower zone is more lucent than the rest of the lungs, and it stays lucent on the expiratory film when the other lung should become denser. That is focal air trapping. There is no significant mediastinal shift, and no foreign body is visible.",
      },
      {
        prompt: "Why does a partly blocked bronchus cause air trapping?",
        answer:
          "It acts as a check valve. The bronchus widens on inspiration and lets air past, then narrows around the object on expiration so the air cannot get out. The lobe beyond it stays inflated.",
      },
      {
        prompt: "A toddler cannot breathe out on command. What other film helps?",
        answer:
          "Lateral decubitus films: the dependent lung normally loses volume, but a lung with trapped air stays inflated. A normal film does not rule out a foreign body, so a clear story still needs bronchoscopy or CT.",
      },
      {
        prompt: "What was found and done?",
        answer:
          "CT showed a plastic foreign body in the right lower lobe bronchus. It was removed with forceps through a flexible bronchoscope under general anaesthesia. The next day the film was normal (second image) and she went home.",
      },
    ],
    citations: [SEKIOKA],
  },
  {
    ...ccNote(
      "Moreira M, Ferreira PR, Sarmento A, Cardoso AL. Cureus 2024;16(7):e63697, Figure 1",
      "shown whole and as an enlarged crop of the neck",
    ),
    slug: "xr16-bacterial-tracheitis-child",
    module: "xray",
    sort_order: 16,
    title: "5-year-old with stridor that does not respond to croup treatment",
    age_group: "child",
    age_label: "Child, 5 years",
    teaching_point: "Croup-like stridor that worsens despite steroids and nebulised adrenaline suggests bacterial tracheitis",
    vignette:
      "A 5-year-old boy with epilepsy on sodium valproate, fully vaccinated including Hib, had a week of fever and irritating cough that settled with oral steroid and nebulised adrenaline. Now his cough, stridor and breathlessness have got much worse over two hours. He does not look toxic. RR 29, HR 140, SpO2 98%. He has marked retractions, poor air entry, inspiratory stridor and wheeze. He does not improve with oral prednisolone, nebulised adrenaline and nebulised budesonide, and needs bag-valve-mask oxygen and then non-invasive ventilation. WBC 22,930/µL (neutrophils 17,950/µL), CRP 38.5 mg/L. An AP film is taken.",
    images: [
      cureusImage(
        "/images/xray/xr16-bacterial-tracheitis-moreira-2024-fig1.jpg",
        "Frontal radiograph of a child's neck, chest and upper abdomen with an R marker. An orange arrow points to the subglottic trachea at the root of the neck. The lungs are clear.",
        "AP film. The orange arrow was added by the authors.",
        "10.7759/cureus.63697",
        "Moreira et al., Cureus 2024, Figure 1",
        "Moreira M, Ferreira PR, Sarmento A, Cardoso AL. Cureus 2024;16(7):e63697, Figure 1",
      ),
      cureusImage(
        "/images/xray/xr16-bacterial-tracheitis-moreira-2024-fig1-zoom.jpg",
        "Enlarged view of the neck from the same film. The orange arrow points to the subglottic airway.",
        "Enlarged crop of the neck from the same film, made for this app.",
        "10.7759/cureus.63697",
        "Moreira et al., Cureus 2024, Figure 1 (crop)",
        "Moreira M, Ferreira PR, Sarmento A, Cardoso AL. Cureus 2024;16(7):e63697, Figure 1",
      ),
    ],
    extra_findings: "Blood gas as he tires: pH 7.19, pCO2 76.1 mmHg.",
    questions: [
      {
        prompt: "What does the arrow show, and how reliable is this film for it?",
        answer:
          "The authors read narrowing of the subglottic airway, the steeple sign. On this chest-centred film the tracheal air column is faint, so the sign is hard to see. A dedicated AP neck film shows it better, and a normal film does not rule out airway disease. The lungs are clear.",
      },
      {
        prompt: "Interpret the blood gas. Why was the saturation 98%?",
        answer:
          "Acute respiratory acidosis (pH 7.19, pCO2 76.1) from hypoventilation as he tired. His saturation was 98% on arrival, and by the time of this gas he was on 100% oxygen. Oxygen keeps the saturation up while carbon dioxide climbs, so a normal saturation does not mean he is breathing enough.",
      },
      {
        prompt: "Croup, bacterial tracheitis or epiglottitis? What points to tracheitis?",
        answer:
          "A croup-like illness that suddenly worsens and does not respond to steroids and nebulised adrenaline, with a high neutrophil count, points to bacterial tracheitis. Epiglottitis usually gives drooling, dysphagia and a child who will not lie down, with a thumb sign on the lateral neck film. Many children with tracheitis today do not look toxic or have a high fever.",
      },
      {
        prompt: "How was he managed, and what grew?",
        answer:
          "Ceftriaxone was started, and he was intubated with an anaesthetist present and admitted to intensive care. Streptococcus pyogenes grew from bronchial secretions, with adenovirus and coronavirus in the nasopharynx. Antibiotics were changed to penicillin and clindamycin for 10 days in total. He was extubated on day 5 and recovered fully.",
      },
    ],
    citations: [MOREIRA],
  },
  {
    ...ccNote("Hassan H, Ferguson L. Cureus 2021;13(9):e17847, Figure 1", "black margins and the header text trimmed"),
    slug: "xr17-pneumomediastinum-swimmer",
    module: "xray",
    sort_order: 17,
    title: "8-year-old with chest and throat pain after swimming",
    age_group: "child",
    age_label: "Child, 8 years",
    teaching_point: "Spontaneous pneumomediastinum: air outlining the mediastinum and tracking into the neck; most children need only observation",
    vignette:
      "A healthy 8-year-old girl wakes crying with chest pain and throat pain that started while she was swimming and diving in a public pool. She did not choke or swallow water and was not injured. She has no asthma. She is afebrile with normal vital signs and a saturation of 97–100%. Her voice is hoarse, her tonsils are slightly swollen, her trachea is tender and midline, neck hyperextension hurts, and there is mild crackling under the skin of the neck. A rapid strep test is negative. Frontal and lateral chest films are taken.",
    images: [
      cureusImage(
        "/images/xray/xr17-pneumomediastinum-hassan-2021-fig1.jpg",
        "Frontal (left, labelled PA erect) and lateral (right) chest radiographs of a child. On the frontal film a blue arrow points to the right heart border. On the lateral film a blue arrow points to a dark streak of air behind the sternum in front of the heart.",
        "Frontal (left) and lateral (right) films on arrival. The paper's caption calls the frontal film AP, but it is labelled PA erect. The blue arrows were added by the authors.",
        "10.7759/cureus.17847",
        "Hassan and Ferguson, Cureus 2021, Figure 1",
        "Hassan H, Ferguson L. Cureus 2021;13(9):e17847, Figure 1",
      ),
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "What do the arrows show?",
        answer:
          "Air in the mediastinum: a thin lucent stripe along the right heart border on the frontal film, and air behind the sternum in front of the heart on the lateral film. The authors also saw air in the superior mediastinum tracking into the soft tissues of the neck. There is no pleural effusion and the heart is normal in size.",
      },
      {
        prompt: "How do you tell pneumomediastinum from a pneumothorax?",
        answer:
          "In pneumomediastinum the air outlines mediastinal structures (heart border, aorta, thymus) and can track into the neck and under the skin, and there is no visceral pleural line with absent markings beyond it. The lateral film often shows the air best, as here.",
      },
      {
        prompt: "How does it happen in a healthy child?",
        answer:
          "A sudden rise in alveolar pressure ruptures alveoli, and the air tracks along the bronchovascular sheaths into the mediastinum (here probably during diving). Ask about asthma, vomiting, inhaled drugs, a foreign body and trauma. Vomiting before the pain raises the worry of an oesophageal tear.",
      },
      {
        prompt: "How was she managed, and when are antibiotics needed?",
        answer:
          "Paracetamol, overnight observation and a repeat film the next day, which showed the air slightly smaller. CT showed no blebs. She was pain-free the next day and went home with advice on when to come back. The authors advise antibiotics only when there is fever with a raised white count, or a real risk of infection such as an oesophageal tear.",
      },
    ],
    citations: [HASSAN],
  },
  {
    ...ccNote("Sunil A, Sivarajakumar B, Kumari V. Cureus 2023;15(5):e38372, Figures 4 and 5", "black margins trimmed and shown in greyscale"),
    slug: "xr18-thalassaemia-skeletal-signs",
    module: "xray",
    sort_order: 18,
    title: "5-year-old with a stroke and severe anaemia",
    age_group: "child",
    age_label: "Child, 5 years",
    teaching_point: "Hair-on-end skull, expanded ribs and sausage-shaped hand bones mean marrow expansion, as in undertreated thalassaemia major",
    vignette:
      "A 5-year-old boy suddenly loses consciousness and has weakness of his left arm and leg. He was admitted four months ago with severe anaemia and given several transfusions. He is pale and tachycardic, with left-sided spasticity, brisk reflexes and an extensor plantar. Hb 5.2 g/dL with a microcytic hypochromic smear; sickling test negative. A skeletal survey is done after the brain imaging.",
    images: [
      cureusImage(
        "/images/xray/xr18-thalassaemia-sunil-2023-fig4.jpg",
        "Left: lateral skull radiograph with a widened diploic space and fine vertical striations over the vault, sparing the occipital bone. Right: hand radiograph with widened, rectangular metacarpals and phalanges, thin cortices and a coarse lace-like trabecular pattern.",
        "Lateral skull (a) and hand (b) films.",
        "10.7759/cureus.38372",
        "Sunil et al., Cureus 2023, Figure 4",
        "Sunil A, Sivarajakumar B, Kumari V. Cureus 2023;15(5):e38372, Figure 4",
      ),
      cureusImage(
        "/images/xray/xr18-thalassaemia-sunil-2023-fig5.jpg",
        "Left: magnified view of the ribs from a chest film, with white arrows on widened ribs that have a denser band inside them. Right: knee radiographs with flared, straight-sided distal femoral metaphyses.",
        "Magnified ribs from the chest film (a), with the authors' white arrows, and knees (b).",
        "10.7759/cureus.38372",
        "Sunil et al., Cureus 2023, Figure 5",
        "Sunil A, Sivarajakumar B, Kumari V. Cureus 2023;15(5):e38372, Figure 5",
      ),
    ],
    extra_findings:
      "HPLC: HbF 95%, HbA2 6%. Both parents and siblings have beta-thalassaemia trait. CT brain: right parieto-temporal infarct, thick calvarium, maxillary sinuses not aerated. MR angiography: right internal carotid occluded from the C3 segment, left internal carotid narrowed, collaterals with a 'puff of smoke' appearance and an 'ivy sign'.",
    questions: [
      {
        prompt: "Describe the skull and hand.",
        answer:
          "Skull: the diploic space is widened with fine vertical striations and a thin outer table, the 'hair-on-end' appearance; the occipital bone is spared because it has little red marrow. Hand: osteopenia with widened, sausage-shaped metacarpals and phalanges, thin cortices, medullary expansion and coarse trabeculae.",
      },
      {
        prompt: "What do the ribs and knees show, and what links all these signs?",
        answer:
          "Expanded ribs with a 'rib-within-a-rib' appearance, and flared metaphyses at the knees (Erlenmeyer flask deformity). All come from marrow expanding to make more red cells. Absent sinus aeration on CT is the same process in the facial bones.",
      },
      {
        prompt: "What is the diagnosis, and what other conditions can give a hair-on-end skull?",
        answer:
          "Beta-thalassaemia major (HbF 95%, carrier parents), complicated by moyamoya syndrome and a stroke. A hair-on-end skull can also appear in sickle cell disease, hereditary spherocytosis, severe iron deficiency in infancy and cyanotic heart disease.",
      },
      {
        prompt: "What do these bone changes say about his care?",
        answer:
          "Gross marrow expansion means he was under-transfused; his thalassaemia had not been diagnosed. Regular transfusion that keeps the pre-transfusion haemoglobin at about 9.5 to 10.5 g/dL suppresses the marrow and prevents these changes. In the paper's review, regular transfusion and a haemoglobin of at least 9 g/dL protected against thrombosis.",
      },
    ],
    citations: [SUNIL, TIF],
  },
  {
    ...ccNote(
      "Rajabally F, Alkhaldi R, Huang H, Said M, Elnakoury F, Avanthika C, Abdool F. Cureus 2023;15(1):e33680, Figure 1",
      "black margins trimmed",
    ),
    slug: "xr19-hirschsprung-newborn",
    module: "xray",
    sort_order: 19,
    title: "Day-old baby with bilious vomiting and a swollen tummy",
    age_group: "newborn",
    age_label: "Newborn, day 1",
    teaching_point: "Many dilated loops in a newborn mean distal obstruction; with bloody stools and distension, think of Hirschsprung enterocolitis",
    vignette:
      "A boy born at 40 weeks by emergency caesarean section (3.47 kg) is well at birth. At 24 hours he is feeding poorly, has begun bilious vomiting and his abdomen is distended. He is sluggish but his vital signs are normal. Bloody mucoid stools are seen. The nasogastric tube drains light green fluid. A film is taken.",
    images: [
      cureusImage(
        "/images/xray/xr19-hirschsprung-rajabally-2023-fig1.jpg",
        "Frontal radiograph of a newborn's chest and abdomen with an R marker. The abdomen is filled with many gas-distended bowel loops. A red arrow points to dilated loops on the left side.",
        "Frontal film at about 24 hours. The red arrow was added by the authors. This copy is low resolution, so gas in the rectum cannot be judged.",
        "10.7759/cureus.33680",
        "Rajabally et al., Cureus 2023, Figure 1",
        "Rajabally F, Alkhaldi R, Huang H, Said M, Elnakoury F, Avanthika C, Abdool F. Cureus 2023;15(1):e33680, Figure 1",
      ),
    ],
    extra_findings: null,
    questions: [
      {
        prompt: "Describe the film. Is the obstruction high or low?",
        answer:
          "Many gas-distended bowel loops fill the abdomen. Many dilated loops suggest a low (distal) obstruction; a high one, like duodenal atresia, gives one or two bubbles and little gas beyond. In a newborn it is hard to tell small from large bowel on a plain film, so a contrast enema is the next step.",
      },
      {
        prompt: "Which surgical emergency must you exclude in any newborn with bilious vomiting?",
        answer:
          "Malrotation with volvulus. If the picture does not clearly fit a distal obstruction, an upper GI contrast study is needed urgently.",
      },
      {
        prompt: "List the causes of low obstruction in a newborn.",
        answer:
          "Hirschsprung disease, meconium ileus (think of cystic fibrosis), ileal or colonic atresia, meconium plug or small left colon, and anorectal malformation (always look at the anus).",
      },
      {
        prompt: "Why do the bloody mucoid stools worry you, and how is Hirschsprung disease confirmed and treated?",
        answer:
          "Distension with bloody stools may mean Hirschsprung-associated enterocolitis, the main cause of death in this disease; it needs nil by mouth, a nasogastric tube, IV fluids, IV antibiotics and decompression. Diagnosis is by rectal biopsy showing no ganglion cells; suction biopsy is the usual first test. Here the contrast enema showed a change in calibre, a full-thickness biopsy showed aganglionosis of the rectum and distal sigmoid (short segment), and a Duhamel pull-through removed 15 cm of bowel. He went home on day 7. Check for trisomy 21 and other anomalies.",
      },
    ],
    citations: [RAJABALLY],
  },
  {
    ...ccNote("Keshri S, Goel AK, Garg AK. Cureus 2021;13(5):e15155, Figure 2b", "only panel b is shown; Figure 1 (photographs of the patient and his father) is not used"),
    slug: "xr20-lead-lines-child",
    module: "xray",
    sort_order: 20,
    title: "7-year-old with seizures whose parents work at a battery factory",
    age_group: "child",
    age_label: "Child, 7 years",
    teaching_point: "Dense metaphyseal bands in a child with unexplained encephalopathy and anaemia suggest lead poisoning; ask about where the family works",
    vignette:
      "A previously healthy 7-year-old boy falls unconscious while playing, has five minutes of tonic posturing, then vomits repeatedly and stays drowsy. In the emergency department his GCS is E2V3M3, he has repeated generalised tonic-clonic seizures and signs of raised intracranial pressure, and he is pale. CT brain is normal. Sodium, magnesium, renal and liver tests are normal. On day 2 a repeat history reveals that for four months he spent eight hours a day at a car battery recycling factory where his parents work. Long-bone films are taken.",
    images: [
      cureusImage(
        "/images/xray/xr20-lead-lines-keshri-2021-fig2b.jpg",
        "Radiographs of a child's knees and legs, frontal and lateral. Broad, dense white bands run across the metaphyses of the femurs and tibias next to the growth plates. Red arrows point to the bands.",
        "Knee and leg films. The red arrows were added by the authors.",
        "10.7759/cureus.15155",
        "Keshri et al., Cureus 2021, Figure 2b",
        "Keshri S, Goel AK, Garg AK. Cureus 2021;13(5):e15155, Figure 2b",
      ),
    ],
    extra_findings:
      "Blood lead 139.96 µg/dL. Hb 9.2 g/dL, MCV 75.7 fL, ferritin 7.5 ng/mL, serum iron 11.67 µg/dL. 25-OH vitamin D 10.82 ng/mL, calcium 9.0 mg/dL, phosphate 3.4 mg/dL. Urine protein/creatinine ratio 0.487. Abdominal film: no radio-opaque flecks.",
    questions: [
      {
        prompt: "Describe the films.",
        answer:
          "Broad, dense transverse bands lie across the metaphyses at the knees, in the distal femurs and proximal tibias. These are lead lines: lead disturbs bone remodelling at the growing ends, leaving a band of dense, calcified cartilage.",
      },
      {
        prompt: "What else can cause dense metaphyseal bands, and which bone helps you decide?",
        answer:
          "Normal dense metaphyses in young children, healing rickets, other heavy metals and bisphosphonate treatment. Bands in the proximal fibula or distal ulna favour lead, because normal increased density does not usually affect them, so look there too. The abdominal film looks for swallowed lead flecks, which this boy did not have.",
      },
      {
        prompt: "What do the other results show?",
        answer:
          "Severe lead poisoning (blood lead 139.96 µg/dL; above 70 µg/dL is severe). Microcytic anaemia from iron deficiency and lead's block of haem synthesis (no basophilic stippling here), vitamin D deficiency, and mild tubular proteinuria. Iron and vitamin D deficiency increase lead absorption from the gut.",
      },
      {
        prompt: "How should lead encephalopathy be treated, and what happened here?",
        answer:
          "Control seizures and raised intracranial pressure, and remove the child from the source. With a blood lead above 70 µg/dL and encephalopathy, the paper's reference regimen is two chelators: dimercaprol 300–500 mg/m²/day intramuscularly in 4-hourly doses for 3–5 days, and CaNa2EDTA 1,000–1,500 mg/m²/day as a continuous infusion for 5 days; dimercaprol is started first. Neither was available at first, so he had D-penicillamine 20 mg/kg/day with zinc, vitamin C, calcium and vitamin D. He developed hallucinations and delusions on day 6. On day 12 he received CaNa2EDTA 1,500 mg/m²/day for three days and improved greatly, and a month later he had almost fully recovered. Test the family, as his father had a Burton line on the gums and Mees lines on the nails, and report the case to the authorities.",
      },
    ],
    citations: [KESHRI],
  },
];
