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
