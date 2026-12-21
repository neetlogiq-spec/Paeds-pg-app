# ECG images

The ECG pictures in `public/images/ecg/` are redrawn from open PhysioNet data
by `render_ecg.py`. Commands used for batch 1 (19 Dec 2026):

```sh
export DPI=230
P="python3 scripts/ecg/render_ecg.py"
FP="Source: PTB-XL (PhysioNet), CC BY 4.0, record"
FL="Source: Leipzig Heart Center ECG-Database (PhysioNet), ODC-By 1.0, record"
FOOTER="$FP 09736" $P ptb records500/09000/09736_hr public/images/ecg/ec01-normal-3y.png "Girl, 3 years"
FOOTER="$FP 14263" $P ptb records500/14000/14263_hr public/images/ecg/ec02-sinus-arrhythmia-4y.png "Girl, 4 years"
FOOTER="$FL x0021" $P lz x0021 100 public/images/ecg/ec03-tachycardia.png "Girl, 5 years: during the tachycardia"
FOOTER="$FL x0021" $P lz x0021 300 public/images/ecg/ec03-after.png "Girl, 5 years: after the tachycardia stopped"
FOOTER="$FP 10822" $P ptb records500/10000/10822_hr public/images/ecg/ec04-wpw-11y.png "Girl, 11 years"
FOOTER="$FL x007" $P lz x007 115 public/images/ecg/ec05-tachycardia.png "Boy, 14 years: during the tachycardia"
FOOTER="$FL x007" $P lz x007 30 public/images/ecg/ec05-sinus.png "Boy, 14 years: in sinus rhythm"
FOOTER="$FP 03818" $P ptb records500/03000/03818_hr public/images/ecg/ec06-sinus-tachy-15y.png "Girl, 15 years"
FOOTER="$FP 20415" $P ptb records500/20000/20415_hr public/images/ecg/ec07-first-degree-15y.png "Boy, 15 years"
FOOTER="$FP 09941" $P ptb records500/09000/09941_hr public/images/ecg/ec08-rsr-rad-16y.png "Boy, 16 years"
GAIN=5 FOOTER="$FP 11106" $P ptb records500/11000/11106_hr public/images/ecg/ec09-lvh-strain-15y.png "Girl, 15 years (half standard gain)"
FOOTER="$FP 04663" $P ptb records500/04000/04663_hr public/images/ecg/ec10-voltage-17y.png "Boy, 17 years"
```

Licences: PTB-XL v1.0.3 is CC BY 4.0; the Leipzig Heart Center ECG-Database
v1.0.0 is ODC-By 1.0. Each case shows the credit line its licence asks for.

## Batch 2 (20 Dec 2026): newborns and infants

Tracings from the ZZU pECG dataset (Tan et al., Sci Data 2025;12:867), figshare
DOI 10.6084/m9.figshare.27078763, CC BY 4.0. The waveforms are only in the
split archive `Child_ecg.z01` + `Child_ecg.zip` (about 4 GB; md5
4782e8c17b478745853db85210ce46aa and d7bb207d0f559c5f697bd7e442975718), so
download both, join with `zip -s 0 Child_ecg.zip --out full.zip`, and extract
the records needed. Each `.hea` header ends with sex, age in days, diagnosis and
ECG statements. Under-7s often have 9 leads (no V2, V4, V6); the renderer then
draws three columns. Records were accepted only if II = I + III held (lead
check) and no lead was flat.

```sh
export DPI=230
P="python3 scripts/ecg/render_ecg.py"; Z=path/to/Child_ecg
F="Source: ZZU pECG (Tan et al., Sci Data 2025), CC BY 4.0, record"
FOOTER="$F P07557_E01" $P zzu $Z/P07/P07557/P07557_E01 0 public/images/ecg/ec11-normal-newborn-2d.png "Boy, 2 days"
FOOTER="$F P08034_E05" $P zzu $Z/P08/P08034/P08034_E05 2 public/images/ecg/ec12-tachycardia.png "Boy, 6 weeks: during the tachycardia"
FOOTER="$F P08034_E06" $P zzu $Z/P08/P08034/P08034_E06 16 public/images/ecg/ec12-sinus.png "Same boy, 9 weeks: in sinus rhythm"
GAIN=5 FOOTER="$F P01029_E01" $P zzu $Z/P01/P01029/P01029_E01 19 public/images/ecg/ec13-preexcitation-5m.png "Girl, 5 months (half standard gain)"
FOOTER="$F P11172_E01" $P zzu $Z/P11/P11172/P11172_E01 13 public/images/ecg/ec14-heart-block-7d.png "Girl, 7 days"
FOOTER="$F P00917_E01" $P zzu $Z/P00/P00917/P00917_E01 17 public/images/ecg/ec15-flutter-1d.png "Boy, 1 day"
FOOTER="$F P07550_E01" $P zzu $Z/P07/P07550/P07550_E01 2 public/images/ecg/ec16-2to1-long-qt-3d.png "Girl, 3 days"
FOOTER="$F P09966_E01" $P zzu $Z/P09/P09966/P09966_E01 2 public/images/ecg/ec17-low-calcium-2d.png "Boy, 2 days"
FOOTER="$F P06147_E01" $P zzu $Z/P06/P06147/P06147_E01 0 public/images/ecg/ec18-fallot-6m.png "Boy, 6 months"
```

Rejected after checking (noisy, flat leads, failed lead check, or a tracing that
did not clearly show its label): P05603_E01, P07578_E02 (normal newborn),
P00915_E01, P05571_E01 (flutter), P07529_E01 (long QT), hyperkalaemia records
P02395_E01, P06088_E01, P08068_E01, VT records P06125_*, P01002_E01,
P10058_E02 (dextrocardia), P10029_* (AVSD), P01842_E06 (blocked atrial beats).

Added 21 Dec 2026 (infant VT and hyperkalaemia; whole ZZU set screened, 389
hyperkalaemia records ranked by T-wave height and width, VT records under 3 years
checked by eye):

```sh
FOOTER="$F P02388_E03" $P zzu $Z/P02/P02388/P02388_E03 3 public/images/ecg/ec19-wide-tachycardia.png "Boy, 1 month: during the tachycardia"
FOOTER="$F P02388_E01" $P zzu $Z/P02/P02388/P02388_E01 0 public/images/ecg/ec19-next-day.png "Same boy, next day"
FOOTER="$F P02285_E02" $P zzu $Z/P02/P02285/P02285_E02 3 public/images/ecg/ec20-high-potassium-14y.png "Girl, 14 years"
```
