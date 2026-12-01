/* ==========================================================================
   SES EFEKTLERİ — hiçbir ses dosyası yok; hepsi tarayıcıda sentezleniyor.
   Kod: Mert Baytoz ✏️   (varsayılan: kapalı)
   ========================================================================== */

const Ses = (() => {
  let ctx = null;
  let acik = false;
  try { acik = localStorage.getItem('mb-ses') === '1'; } catch (e) { /* depolama yoksa sorun değil */ }

  function baglam() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function ton({ tip = 'sine', f1 = 440, f2 = f1, sure = .2, ses = .2, gecikme = 0 }) {
    const c = baglam(); if (!c) return;
    const t = c.currentTime + gecikme;
    const o = c.createOscillator(), g = c.createGain();
    o.type = tip;
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(f2, 1), t + sure);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(ses, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + sure + 0.05);
  }

  function gurultu({ sure = .3, ses = .2, frek = 1200, q = 1, f2 = frek, gecikme = 0 }) {
    const c = baglam(); if (!c) return;
    const t = c.currentTime + gecikme;
    const buf = c.createBuffer(1, Math.ceil(c.sampleRate * sure), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(); s.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q;
    f.frequency.setValueAtTime(frek, t); f.frequency.exponentialRampToValueAtTime(f2, t + sure);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(ses, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    s.connect(f).connect(g).connect(c.destination);
    s.start(t); s.stop(t + sure);
  }

  /* Ses tarifleri — M.B. */
  const tarifler = {
    tik() { gurultu({ sure: .09, ses: .5, frek: 300, q: 2 }); gurultu({ sure: .09, ses: .5, frek: 300, q: 2, gecikme: .22 }); },
    kapi() { /* gıcırtı */
      ton({ tip: 'sawtooth', f1: 380, f2: 620, sure: .45, ses: .05 });
      ton({ tip: 'sawtooth', f1: 620, f2: 300, sure: .5, ses: .045, gecikme: .45 });
    },
    adim() { gurultu({ sure: .06, ses: .18, frek: 180, q: 1 }); },
    pop() { ton({ f1: 900, f2: 300, sure: .12, ses: .25 }); },
    ding() { ton({ f1: 1320, sure: .5, ses: .12 }); ton({ f1: 1760, sure: .6, ses: .08, gecikme: .08 }); },
    ucak() { gurultu({ sure: 1.6, ses: .12, frek: 300, f2: 1400, q: .7 }); },
    perde() { gurultu({ sure: .8, ses: .1, frek: 2500, f2: 600, q: .5 }); },
    damga() { ton({ tip: 'square', f1: 120, f2: 50, sure: .18, ses: .25 }); gurultu({ sure: .12, ses: .3, frek: 400 }); },
    kalem() { gurultu({ sure: .25, ses: .08, frek: 3500, q: 3 }); },
    kalp() { ton({ f1: 660, f2: 990, sure: .18, ses: .12 }); },
    yay() { ton({ tip: 'triangle', f1: 300, f2: 900, sure: .3, ses: .15 }); },
    alkis() { for (let i = 0; i < 8; i++) gurultu({ sure: .05, ses: .25, frek: 1800, q: .8, gecikme: i * .09 + Math.random() * .04 }); }
  };

  return {
    get acik() { return acik; },
    ayarla(v) {
      acik = v;
      try { localStorage.setItem('mb-ses', v ? '1' : '0'); } catch (e) {}
      if (v) baglam();
    },
    cal(ad) {
      if (!acik || !tarifler[ad]) return;
      try { tarifler[ad](); } catch (e) { /* ses çalınamazsa sessizce devam */ }
    }
  };
})();
