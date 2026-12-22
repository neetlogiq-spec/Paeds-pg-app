import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Reading X-rays" };

const LINES: [string, string, string][] = [
  ["Endotracheal tube", "Midway between the thoracic inlet and the carina, about T1 to T2", "Right main bronchus (right lung aerated, left collapsed); above the thoracic inlet; oesophagus"],
  ["Orogastric or nasogastric tube", "In the stomach, below the left hemidiaphragm, side hole past the gastro-oesophageal junction", "Coiled in the upper oesophagus (think oesophageal atresia); distal oesophagus; airway"],
  ["Umbilical venous catheter (UVC)", "Junction of the inferior vena cava and right atrium, about T8 to T9, just above the diaphragm", "Liver or portal vein (below T10, curving right); across the foramen ovale into the left atrium; deep in the right atrium"],
  ["Umbilical arterial catheter (UAC), high", "T6 to T9 in the descending aorta", "T10 to L2, where the coeliac, mesenteric and renal arteries arise"],
  ["Umbilical arterial catheter (UAC), low", "L3 to L4, below the renal arteries and above the bifurcation", "Below L4, or in an iliac or gluteal artery"],
  ["PICC, upper limb", "Superior vena cava, outside the heart shadow", "Inside the right atrium; in the neck or opposite arm"],
  ["PICC, lower limb", "Inferior vena cava above the renal veins and outside the heart, about T9 to T10", "Ascending lumbar vein (runs up beside the spine on the lateral film)"],
  ["Chest drain for air", "Front and top of the pleural space, all side holes inside the chest", "Side hole outside the chest wall; in a fissure; in lung tissue"],
];

export default function XrayGuide() {
  return (
    <div className="page guide">
      <p className="crumb">
        <Link href="/reference">Reference</Link>
      </p>
      <h1>How to read a paediatric X-ray</h1>
      <p className="muted">
        Read every film in the same order, and say &ldquo;normal&rdquo; for each step before moving on. Most
        missed findings are in areas nobody looked at.
      </p>

      <h2>Chest film</h2>
      <ol>
        <li>
          <strong>Check the film:</strong> name, age (gestation and day of life in a newborn), date and time, AP or
          PA, supine or erect. Most NICU and ward films are AP supine, which makes the heart look bigger and hides
          free air and small effusions.
        </li>
        <li>
          <strong>Check quality:</strong> rotation (clavicle ends, or anterior rib ends in a newborn, equal on both
          sides); inspiration (8 to 9 posterior ribs above the right hemidiaphragm; more than 9 means
          hyperinflation); exposure (spine just visible behind the heart).
        </li>
        <li>
          <strong>Tubes and lines first:</strong> see the table below.
        </li>
        <li>
          <strong>Airway:</strong> trachea central or shifted, its calibre, the carina and both main bronchi. Look for
          a radio-opaque foreign body.
        </li>
        <li>
          <strong>Lungs:</strong> compare zone by zone. Note volume, density (ground glass, granular, streaky,
          patchy, consolidation, air bronchograms), asymmetry, and any lucent area without lung markings.
        </li>
        <li>
          <strong>Pleura:</strong> costophrenic angles, fluid, and air. In a supine newborn, a pneumothorax collects
          in front: look for a sharp heart or diaphragm edge, a deep sulcus, or a lucent hemithorax.
        </li>
        <li>
          <strong>Heart and mediastinum:</strong> cardiothoracic ratio (up to 0.6 is normal in a newborn, up to 0.5
          in an older child on a PA film), shape (boot, egg on a string, snowman), the thymus (sail or wave sign is
          normal in infants), arch side, and lung blood flow.
        </li>
        <li>
          <strong>Diaphragm and below:</strong> both domes, the gastric bubble side, bowel gas in the upper
          abdomen, free air.
        </li>
        <li>
          <strong>Bones and soft tissue:</strong> ribs (fractures of different ages), vertebrae, clavicles (birth
          fracture), humeral heads, surgical emphysema.
        </li>
        <li>
          <strong>Review areas:</strong> apices, behind the heart, below the diaphragm, the hila. Then compare with
          the last film.
        </li>
      </ol>

      <h2>Tubes and lines in the NICU</h2>
      <p>
        Check every tip on every film, before you look at the lungs. Use vertebral levels, not distance from the
        diaphragm, because lung volume moves the diaphragm.
      </p>
      <div className="table-wrap">
        <table className="plain">
          <thead>
            <tr>
              <th scope="col">Device</th>
              <th scope="col">Where the tip should be</th>
              <th scope="col">Common wrong places</th>
            </tr>
          </thead>
          <tbody>
            {LINES.map(([d, ok, wrong]) => (
              <tr key={d}>
                <th scope="row">{d}</th>
                <td>{ok}</td>
                <td>{wrong}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        <strong>UVC or UAC?</strong> The UVC runs straight up from the umbilicus, to the right of the spine, through
        the liver. The UAC first dips down into the pelvis, then turns up the aorta just left of the spine.
      </p>
      <p>
        <strong>Head position matters:</strong> flexing the neck moves an endotracheal tube down, and extending it
        moves the tube up.
      </p>

      <h2>Abdominal film</h2>
      <p>An abdominal film answers three questions: is there obstruction, is there free air, and is there gas where it should not be?</p>
      <ol>
        <li>
          <strong>Check the film:</strong> for suspected perforation in a newborn, ask for a left lateral decubitus
          or a cross-table lateral, because supine films hide free air.
        </li>
        <li>
          <strong>Tubes and lines:</strong> orogastric tube, umbilical catheters, drains, clips.
        </li>
        <li>
          <strong>Gas pattern:</strong> gas reaches the stomach within minutes of birth, the small bowel by about 6
          hours and the rectum by about 24 hours. Note where gas stops.
        </li>
        <li>
          <strong>Count the bubbles:</strong> single bubble (gastric outlet), double bubble with no distal gas
          (duodenal atresia), triple bubble (jejunal atresia), many dilated loops (low obstruction).
        </li>
        <li>
          <strong>Bowel wall:</strong> fixed loops on serial films, and bubbly or linear gas in the wall
          (pneumatosis intestinalis).
        </li>
        <li>
          <strong>Free air:</strong> both sides of the bowel wall visible (Rigler sign), a large oval lucency
          (football sign), the falciform ligament outlined, air under the diaphragm on an erect or decubitus film.
        </li>
        <li>
          <strong>Liver:</strong> branching lucencies reaching the edge of the liver mean portal venous gas.
        </li>
        <li>
          <strong>Organs and calcification:</strong> liver and spleen size, ascites (central loops, grey abdomen),
          calcification (meconium peritonitis, adrenal haemorrhage).
        </li>
        <li>
          <strong>Bones and lung bases:</strong> spine and sacrum, ribs, hips, both lung bases.
        </li>
      </ol>
      <p className="small muted">Written by AI (Claude) for this app. If something looks wrong, tell us from any case page.</p>
      <p>
        <Link className="button" href="/cases?m=xray">
          Practise on X-ray cases
        </Link>
      </p>
    </div>
  );
}
