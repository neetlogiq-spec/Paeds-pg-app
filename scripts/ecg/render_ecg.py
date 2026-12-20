"""Redraws an open PhysioNet ECG as a standard 12-lead page for the app.

Reads from the PhysioNet open-data mirror on AWS (no login needed), applies a
0.5-40 Hz band-pass filter for display, and draws 3 rows of 2.5-second leads
plus a 10-second lead II strip at 25 mm/s.

usage (see README.md in this folder for the exact commands used):
  render_ecg.py lz  <record> <start_seconds> <out.png> [title]   Leipzig set
  render_ecg.py ptb <filename_hr> <out.png> [title]              PTB-XL
  render_ecg.py zzu <local/path/Pxxxxx_Eyy> <start_seconds> <out.png> [title]
                                                                 ZZU pECG (figshare)
environment: DPI (default 130; the app uses 230), GAIN in mm/mV (default 10),
FOOTER (source line printed top right).
needs: numpy, scipy, matplotlib
"""
import sys, os, io, urllib.request, numpy as np
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from scipy.signal import butter, filtfilt
LEADS=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6']
S3='https://physionet-open.s3.amazonaws.com'

def get(url, rng=None):
    req=urllib.request.Request(url)
    if rng: req.add_header('Range', f'bytes={rng[0]}-{rng[1]}')
    return urllib.request.urlopen(req, timeout=120).read()

def lz(rec, start, dur=10.0):
    base=f'{S3}/leipzig-heart-center-ecg/1.0.0/{rec}'
    hea=get(base+'.hea').decode().splitlines()
    nsig, fs = int(hea[0].split()[1]), float(hea[0].split()[2])
    names=[l.split()[-1] for l in hea[1:1+nsig]]
    gains=[float(l.split()[2].split('(')[0].split('/')[0]) for l in hea[1:1+nsig]]
    i0=int(start*fs); n=int(dur*fs)
    bps=3*nsig
    raw=get(base+'.dat',(i0*bps,(i0+n)*bps-1))
    a=np.frombuffer(raw,dtype=np.uint8).reshape(-1,nsig,3).astype(np.int32)
    v=a[...,0]|(a[...,1]<<8)|(a[...,2]<<16)
    v=np.where(v>=1<<23, v-(1<<24), v)
    mv=v/np.array(gains)
    return {nm: mv[:,k] for k,nm in enumerate(names)}, fs

def ptb(fn):
    base=f'{S3}/ptb-xl/1.0.3/{fn}'
    hea=get(base+'.hea').decode().splitlines()
    nsig, fs = int(hea[0].split()[1]), float(hea[0].split()[2])
    names=[l.split()[-1] for l in hea[1:1+nsig]]
    gains=[float(l.split()[2].split('(')[0].split('/')[0]) for l in hea[1:1+nsig]]
    raw=get(base+'.dat')
    v=np.frombuffer(raw,dtype='<i2').reshape(-1,nsig)
    mv=v/np.array(gains)
    names=[{'AVR':'aVR','AVL':'aVL','AVF':'aVF'}.get(x,x) for x in names]
    return {nm: mv[:,k] for k,nm in enumerate(names)}, fs

def zzu(path, start, dur=10.0):
    """Zhengzhou ZZU pECG record (WFDB format 16, 500 Hz), read from a local
    copy of the figshare archive. Under-7s often have 9 leads (no V2/V4/V6)."""
    hea=open(path+'.hea').read().splitlines()
    nsig, fs = int(hea[0].split()[1]), float(hea[0].split()[2])
    names, gains, bases = [], [], []
    for l in hea[1:1+nsig]:
        f=l.split(); g=f[2].split('/')[0]
        names.append({'AVR':'aVR','AVL':'aVL','AVF':'aVF'}.get(f[-1],f[-1]))
        gains.append(float(g.split('(')[0])); bases.append(float(g.split('(')[1].rstrip(')')) if '(' in g else 0.0)
    v=np.fromfile(path+'.dat',dtype='<i2').reshape(-1,nsig).astype(float)
    i0=int(start*fs); v=v[i0:i0+int(dur*fs)]
    mv=(v-np.array(bases))/np.array(gains)
    return {nm: mv[:,k] for k,nm in enumerate(names)}, fs

def clean(x, fs):
    b,a=butter(2,[0.5/(fs/2),40/(fs/2)],btype='band')
    return filtfilt(b,a,x-np.median(x))

def draw(sig, fs, out, title='', rhythm='II', speed=25, gain=10, dpi=130, footer=''):
    sig={k:clean(v,fs) for k,v in sig.items()}
    dur=len(sig['II'])/fs
    col=dur/4
    W=dur*speed; rowh=30  # mm per row
    H=rowh*4+8
    fig=plt.figure(figsize=(W/25.4*0.78, H/25.4*0.78), dpi=dpi)
    ax=fig.add_axes([0,0,1,1]); ax.set_xlim(0,W); ax.set_ylim(0,H); ax.axis('off')
    for x in np.arange(0,W+0.1,1): ax.axvline(x,color='#f6c9c9' if x%5 else '#e88f8f',lw=0.3 if x%5 else 0.7,zorder=0)
    for y in np.arange(0,H+0.1,1): ax.axhline(y,color='#f6c9c9' if y%5 else '#e88f8f',lw=0.3 if y%5 else 0.7,zorder=0)
    t=np.arange(len(sig['II']))/fs
    layout=[['I','aVR','V1','V4'],['II','aVL','V2','V5'],['III','aVF','V3','V6']]
    if 'V2' not in sig:  # 9-lead record: three columns of 3.3 s
        layout=[['I','aVR','V1'],['II','aVL','V3'],['III','aVF','V5']]; col=dur/3
    for r,row in enumerate(layout):
        y0=H-8-rowh*(r+0.5)
        for c,ld in enumerate(row):
            m=(t>=c*col)&(t<(c+1)*col)
            ax.plot(t[m]*speed, y0+sig[ld][m]*gain, color='k', lw=0.6)
            ax.text(c*col*speed+1.5, y0+8, ld, fontsize=8, weight='bold', bbox=dict(fc='white',ec='none',pad=0.5,alpha=0.85), zorder=5)
            if c: ax.plot([c*col*speed]*2,[y0-3,y0+3],color='k',lw=0.8)
    y0=H-8-rowh*3.5
    ax.plot(t*speed, y0+sig[rhythm]*gain, color='k', lw=0.6)
    ax.text(1.5,y0+8,rhythm,fontsize=8,weight='bold', bbox=dict(fc='white',ec='none',pad=0.5,alpha=0.85), zorder=5)
    ax.text(1.5,H-5,f'{title}   25 mm/s  {gain:g} mm/mV  filter 0.5–40 Hz',fontsize=7, bbox=dict(fc='white',ec='none',pad=0.8,alpha=0.9), zorder=5)
    if footer: ax.text(W-1.5,H-5,footer,fontsize=6,ha='right',color='#444', bbox=dict(fc='white',ec='none',pad=0.8,alpha=0.9), zorder=5)
    fig.savefig(out); plt.close(fig)

if __name__=='__main__':
    dpi=int(os.environ.get('DPI','130')); footer=os.environ.get('FOOTER','')
    kind=sys.argv[1]
    if kind=='zzu':
        s,fs=zzu(sys.argv[2], float(sys.argv[3])); out=sys.argv[4]; title=sys.argv[5] if len(sys.argv)>5 else ''
    elif kind=='lz':
        s,fs=lz(sys.argv[2], float(sys.argv[3])); out=sys.argv[4]; title=sys.argv[5] if len(sys.argv)>5 else ''
    else:
        s,fs=ptb(sys.argv[2]); out=sys.argv[3]; title=sys.argv[4] if len(sys.argv)>4 else ''
    draw(s,fs,out,title,dpi=dpi,footer=footer,gain=float(os.environ.get('GAIN','10')))
    print('ok',out)
