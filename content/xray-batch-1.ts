// X-ray cases, batch 1. Copied from the Claude Doc "X-ray cases, batch 1"
// (18 Dec 2026), after a second review on 19 Dec 2026 that compared each case
// with its image.
//
// Only case 7 is here so far. Its image is CC BY 4.0, so a copy is served
// with the site (public/images/xray). Cases 1-6 and 8-10 use Radiopaedia
// images; they are added once the reuse question for those images is settled.
// The seed loads cases as drafts; they are published in Supabase.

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
