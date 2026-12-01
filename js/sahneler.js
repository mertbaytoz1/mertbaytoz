/* ==========================================================================
   PERDE SAHNELERİ — projeksiyon perdesinde oynayan animasyonlar
   Tasarım & kod: Mert Baytoz ✏️
   Her sahne 800x450'lik bir SVG'ye çizilir. Yeni sahne başlayınca eskisi iptal olur.
   ========================================================================== */

const Sahneler = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const IPTAL = { iptal: true };
  let svg = null;
  let sayac = 0;

  /* ---------- yardımcılar ---------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rast = (a, b) => a + Math.random() * (b - a);
  const FONT = 'font-family="Baloo 2, Nunito, sans-serif" font-weight="800"';

  function ekle(markup, ebeveyn = svg) {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = markup;
    ebeveyn.appendChild(g);
    return g;
  }
  function merkez(el, orijin = 'center') { el.style.transformBox = 'fill-box'; el.style.transformOrigin = orijin; return el; }
  function gizle(el) { el.style.opacity = 0; return el; }

  function yeniBaglam() {
    const benim = ++sayac;
    const c = {
      get bitti() { return benim !== sayac; },
      bekle(ms) {
        return new Promise((ok, red) => setTimeout(() => (benim !== sayac ? red(IPTAL) : ok()), ms));
      },
      anim(el, kf, opt = {}) {
        if (benim !== sayac) return Promise.reject(IPTAL);
        const a = el.animate(kf, Object.assign({ duration: 600, easing: 'ease-in-out', fill: 'forwards' }, opt));
        return a.finished.then(() => { if (benim !== sayac) throw IPTAL; });
      },
      belir(el, sure = 500) { return c.anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: sure }); },
      kaybol(el, sure = 400) { return c.anim(el, [{ opacity: 1 }, { opacity: 0 }], { duration: sure }); },
      patla(el, sure = 450) {
        merkez(el);
        return c.anim(el, [
          { opacity: 0, transform: 'scale(0)' },
          { opacity: 1, transform: 'scale(1.18)', offset: .7 },
          { opacity: 1, transform: 'scale(1)' }
        ], { duration: sure, easing: 'ease-out' });
      },
      dus(el, yukseklik = 220, sure = 700) {
        return c.anim(el, [
          { opacity: 0, transform: `translateY(${-yukseklik}px)` },
          { opacity: 1, transform: 'translateY(0px)', offset: .65 },
          { transform: 'translateY(-14px)', offset: .82 },
          { opacity: 1, transform: 'translateY(0px)' }
        ], { duration: sure, easing: 'ease-in' });
      },
      ciz(yol, sure = 1200) {
        const L = yol.getTotalLength();
        yol.style.strokeDasharray = L;
        return c.anim(yol, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: sure });
      },
      /* bir öğeyi bir yol boyunca uçur (uçak, kâğıt uçak…) */
      yoldaGit(el, yol, sure = 2200) {
        const L = yol.getTotalLength();
        let aci = 0;
        const t0 = performance.now();
        return new Promise((ok, red) => {
          function adim(t) {
            if (benim !== sayac) return red(IPTAL);
            const p = Math.min(1, (t - t0) / sure);
            const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
            const a = yol.getPointAtLength(e * L);
            const b = yol.getPointAtLength(Math.min(L, e * L + 2));
            if (Math.hypot(b.x - a.x, b.y - a.y) > .5) aci = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
            el.setAttribute('transform', `translate(${a.x},${a.y}) rotate(${aci})`);
            p < 1 ? requestAnimationFrame(adim) : ok();
          }
          requestAnimationFrame(adim);
        });
      }
    };
    return c;
  }

  function etiket(x, y, metin, { zemin = '#fff', boy = 18, yazi = '#1A1A1A' } = {}) {
    const w = String(metin).length * boy * 0.56 + 26;
    return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="${-boy * 1.05}" width="${w}" height="${boy * 1.75}" rx="${boy * .6}" fill="${zemin}" stroke="#1A1A1A" stroke-width="3"/>
      <text x="0" y="${boy * .3}" text-anchor="middle" ${FONT} font-size="${boy}" fill="${yazi}">${esc(metin)}</text></g>`;
  }
  const yerlestir = (x, y, olcek, icerik) => `<g transform="translate(${x},${y}) scale(${olcek})">${icerik}</g>`;

  /* ---------- ortak arka planlar ---------- */
  const deniz = (renk = '#8FD3E8') => `<rect width="800" height="450" fill="${renk}"/>
    ${[60, 160, 300, 390].map((y, i) => `<path d="M${40 + i * 170} ${y} q12 -8 24 0 t24 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>`).join('')}`;

  const gokyuzu = (renk = '#BFE6F2') => `<rect width="800" height="450" fill="${renk}"/>
    <g fill="#fff" stroke="#1A1A1A" stroke-width="3"><path d="M90 80 q10 -26 36 -18 q14 -20 38 -4 q26 0 22 22 z"/><path d="M560 60 q10 -22 32 -14 q14 -18 34 -2 q22 2 18 18 z"/></g>`;

  const cimen = (y = 360, renk = '#8BC34A') => `<path d="M0 ${y} Q200 ${y - 30} 400 ${y} T800 ${y} V450 H0 Z" fill="${renk}" stroke="#1A1A1A" stroke-width="3.5"/>`;

  /* Türkiye — çizgi film sadeliğinde bir kontur */
  const TR_ANADOLU = 'M160 150 L190 140 L240 128 L300 118 L360 112 L420 118 L470 108 L520 112 L570 120 L620 128 L660 140 L700 150 L730 170 L745 210 L735 240 L750 280 L730 310 L680 320 L620 322 L560 325 L530 330 L515 350 L505 372 L495 345 L480 330 L450 328 L410 340 L380 348 L345 340 L320 350 L290 365 L265 350 L240 355 L210 345 L185 330 L175 310 L180 295 L165 285 L172 270 L158 258 L165 245 L150 232 L158 220 L145 205 L150 190 L165 180 L180 175 L200 170 L190 160 L165 158 Z';
  const TR_TRAKYA = 'M60 170 L75 150 L100 135 L135 130 L150 145 L140 162 L110 172 L85 180 L70 180 Z';

  /* İzmir körfezi yakın plan */
  function izmirYakin() {
    return `<rect width="800" height="450" fill="#F7D488"/>
      <path d="M0 110 L170 104 Q260 146 340 166 Q420 172 470 196 Q520 222 560 206 Q592 226 566 254 Q500 266 440 250 Q380 244 330 260 Q260 282 200 300 Q120 318 60 352 L0 372 Z" fill="#8FD3E8" stroke="#1A1A1A" stroke-width="4"/>
      <path d="M0 0 H800 V40 Q600 70 400 50 Q200 30 0 60 Z" fill="#CFE8B5" opacity=".7"/>
      <g fill="none" stroke="#fff" stroke-width="3" opacity=".7"><path d="M80 200 q12 -8 24 0 t24 0"/><path d="M300 210 q12 -8 24 0 t24 0"/></g>
      <text x="250" y="232" ${FONT} font-size="22" fill="#2B6C8A" font-style="italic">İzmir Körfezi</text>
      <g ${FONT} font-size="16" fill="#7A5A2A" opacity=".85">
        <text x="420" y="130">Karşıyaka</text><text x="700" y="140">Bornova</text>
        <text x="560" y="300">Konak</text><text x="90" y="400">Urla</text>
      </g>`;
  }

  /* ======================================================================
     SAHNELER
     ====================================================================== */
  const S = {};

  /* --- EĞİTİM: Türkiye haritası → İzmir → Ege Üniversitesi -------------- */
  S['egitim-harita'] = async (c) => {
    ekle(deniz());
    const harita = ekle(`
      <path class="kara" d="${TR_TRAKYA}" fill="#F7D488" stroke="#1A1A1A" stroke-width="4" vector-effect="non-scaling-stroke"/>
      <path class="kara" d="${TR_ANADOLU}" fill="#F7D488" stroke="#1A1A1A" stroke-width="4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`);
    harita.style.transformBox = 'view-box'; harita.style.transformOrigin = '0 0';
    const karalar = harita.querySelectorAll('.kara');
    karalar.forEach((k) => { k.style.fillOpacity = 0; });
    await Promise.all([...karalar].map((k) => c.ciz(k, 1600)));
    karalar.forEach((k) => c.anim(k, [{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 500 }));
    const ad = ekle(`<text x="450" y="245" text-anchor="middle" ${FONT} font-size="40" fill="#B5485B" letter-spacing="4">TÜRKİYE</text>`);
    await c.belir(ad);
    const nokta = gizle(ekle(`<circle cx="162" cy="246" r="9" fill="#E63946" stroke="#1A1A1A" stroke-width="3"/>`));
    await c.patla(nokta);
    await c.bekle(500);
    c.kaybol(ad, 300);
    Ses.cal('yay');
    const s = 5;
    await c.anim(harita, [{ transform: 'translate(0px,0px) scale(1)' }, { transform: `translate(${400 - s * 162}px,${225 - s * 246}px) scale(${s})` }], { duration: 1300, easing: 'ease-in-out' });
    const yakin = gizle(ekle(izmirYakin()));
    await c.belir(yakin, 600);
    const kampus = gizle(ekle(`<g transform="translate(650,250)" stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round">
        <rect x="-50" y="-40" width="100" height="56" fill="#FFF4E0"/><path d="M-60 -40 L0 -74 L60 -40 Z" fill="#B5485B"/>
        ${[-36, -12, 12, 36].map((x) => `<rect x="${x - 5}" y="-32" width="10" height="44" fill="#E9D8B8"/>`).join('')}
        <rect x="-60" y="14" width="120" height="8" fill="#C9B89A"/></g>`));
    await c.patla(kampus, 500);
    const igne = gizle(ekle(yerlestir(650, 168, 1.4, igneCiz('#E63946'))));
    Ses.cal('pop');
    await c.dus(igne, 200);
    await c.belir(ekle(etiket(650, 312, 'Ege Üniversitesi · Bornova', { zemin: '#FFD34D' })), 400);
    const mert = gizle(ekle(yerlestir(140, 445, .42, mertAyakta({ kiyafet: 'normal', kol: 'salla' }))));
    await c.belir(mert, 500);
  };

  /* --- LİSANS: kep fırlatma + diploma ---------------------------------- */
  S['lisans'] = async (c, v) => {
    ekle(`<rect width="800" height="450" fill="#FCE9C8"/>
      <rect x="0" y="360" width="800" height="90" fill="#C98F5A" stroke="#1A1A1A" stroke-width="3.5"/>
      <rect x="230" y="30" width="340" height="110" rx="6" fill="#2D4739" stroke="#8B5A2B" stroke-width="10"/>
      <text x="400" y="80" text-anchor="middle" ${FONT} font-size="26" fill="#F4F1E8">Mezuniyet Günü!</text>
      <text x="400" y="116" text-anchor="middle" ${FONT} font-size="18" fill="#F4F1E8" opacity=".8">${esc((v.tarih || '').split('·')[0])}</text>`);
    const mert = gizle(ekle(yerlestir(260, 420, .72, mertAyakta({ kiyafet: 'cubbe', kep: true }))));
    await c.belir(mert, 500);
    const kep = merkez(mert.querySelector('.kep'));
    await c.bekle(300);
    Ses.cal('yay');
    await c.anim(kep, [
      { transform: 'translate(0px,0px) rotate(0deg)' },
      { transform: 'translate(30px,-260px) rotate(540deg)', offset: .5 },
      { transform: 'translate(0px,0px) rotate(1080deg)' }
    ], { duration: 1700, easing: 'ease-in-out' });
    Ses.cal('alkis');
    /* konfeti */
    const renkler = ['#E63946', '#FFD34D', '#3E8E7E', '#4FA3E0', '#B5485B'];
    for (let i = 0; i < 34; i++) {
      const k = ekle(`<rect x="${rast(20, 780)}" y="-20" width="10" height="16" fill="${renkler[i % 5]}" stroke="#1A1A1A" stroke-width="1.5"/>`);
      merkez(k);
      k.animate([{ transform: 'translateY(0) rotate(0deg)' }, { transform: `translateY(${rast(420, 500)}px) rotate(${rast(200, 700)}deg)` }],
        { duration: rast(1800, 3200), delay: rast(0, 600), fill: 'forwards', easing: 'ease-in' });
    }
    /* diploma rulosu açılıyor */
    const diploma = ekle(`<g transform="translate(560,250)" stroke="#1A1A1A" stroke-width="3.5">
      <rect x="-140" y="-82" width="280" height="170" rx="6" fill="#FFFBF1"/>
      <text x="0" y="-40" text-anchor="middle" ${FONT} font-size="24" fill="#B5485B" stroke="none">DİPLOMA</text>
      <text x="0" y="-6" text-anchor="middle" ${FONT} font-size="17" fill="#1A1A1A" stroke="none">${esc(v.baslik || 'Lisans')}</text>
      <text x="0" y="20" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="700" font-size="14" fill="#3D5A80" stroke="none">Sınıf Öğretmenliği</text>
      <text x="0" y="42" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="700" font-size="13" fill="#3D5A80" stroke="none">Ege Üniversitesi</text>
      <circle cx="96" cy="58" r="18" fill="#E63946"/><path d="M88 74 L84 96 L96 88 L108 96 L104 74" fill="#E63946"/>
      <rect x="-152" y="-90" width="16" height="186" rx="8" fill="#E9D8B8"/><rect x="136" y="-90" width="16" height="186" rx="8" fill="#E9D8B8"/>
      </g>`);
    merkez(diploma);
    Ses.cal('kagit');
    await c.anim(diploma, [{ transform: 'scaleX(0.05)', opacity: 0 }, { transform: 'scaleX(1)', opacity: 1 }], { duration: 800, easing: 'cubic-bezier(.3,1.4,.5,1)' });
    Ses.cal('ding');
  };

  /* --- YÜKSEK LİSANS: tez yazımı → akran zorbalığına karşı halka -------- */
  S['yuksek-lisans'] = async (c, v) => {
    /* 1. bölüm: tez */
    const oda = ekle(`<rect width="800" height="450" fill="#E8EEF7"/>
      <rect x="0" y="380" width="800" height="70" fill="#9C7A5B" stroke="#1A1A1A" stroke-width="3.5"/>
      ${[0, 1, 2].map((i) => `<rect x="${560 + i * 50}" y="60" width="40" height="120" fill="${['#B5485B', '#3E8E7E', '#4FA3E0'][i]}" stroke="#1A1A1A" stroke-width="3"/>`).join('')}
      <rect x="540" y="180" width="200" height="12" fill="#8B5A2B" stroke="#1A1A1A" stroke-width="3"/>`);
    const mert = ekle(yerlestir(300, 430, .62, mertOturan()));
    ekle(`<g stroke="#1A1A1A" stroke-width="3.5"><rect x="170" y="300" width="300" height="20" fill="#8B5A2B"/><rect x="190" y="320" width="20" height="110" fill="#8B5A2B"/><rect x="430" y="320" width="20" height="110" fill="#8B5A2B"/>
      <path d="M400 300 L420 236 L454 236" fill="none" stroke-width="5"/><path d="M440 226 L476 226 L468 250 L446 250 Z" fill="#FFD34D"/>
      <rect x="240" y="284" width="90" height="16" fill="#fff"/></g>`);
    const yazi = ekle(etiket(400, 40, 'Tez yazılıyor…', { zemin: '#FFD34D' }));
    Ses.cal('kalem');
    for (let i = 0; i < 7; i++) {
      const k = ekle(`<g transform="translate(285,280)"><rect x="-18" y="-24" width="36" height="46" fill="#fff" stroke="#1A1A1A" stroke-width="2.5"/>
        <path d="M-10 -12 H10 M-10 -2 H10 M-10 8 H6" stroke="#9AA" stroke-width="2"/></g>`);
      merkez(k);
      k.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${rast(-260, 300)}px,${rast(-260, -180)}px) rotate(${rast(-300, 300)}deg)`, opacity: 0 }],
        { duration: 1400, delay: i * 220, fill: 'forwards', easing: 'ease-out' });
    }
    await c.bekle(1700);
    const tez = gizle(ekle(`<g transform="translate(285,262)" stroke="#1A1A1A" stroke-width="3"><rect x="-38" y="-30" width="76" height="52" rx="4" fill="#B5485B"/>
      <text x="0" y="4" text-anchor="middle" ${FONT} font-size="20" fill="#fff" stroke="none">TEZ</text></g>`));
    Ses.cal('ding');
    await c.patla(tez, 500);
    await c.bekle(1100);
    /* 2. bölüm: okul bahçesi */
    const perdeGecis = gizle(ekle(`<rect width="800" height="450" fill="#FFFBF1"/>`));
    await c.belir(perdeGecis, 350);
    oda.remove(); mert.remove(); yazi.remove();
    while (svg.firstChild !== perdeGecis) svg.removeChild(svg.firstChild);
    ekle(gokyuzu() + cimen(330, '#9CCC65'));
    svg.appendChild(perdeGecis);
    ekle(etiket(400, 36, 'Akran zorbalığına karşı: önleyici müdahale', { zemin: '#FFD34D', boy: 17 }));
    const gruplar = [
      { x: 140, s: { ust: '#4FA3E0', kiz: true, sac: '#8A4B2A' } },
      { x: 230, s: { ust: '#E9B44C', ten: '#D9A07C' } },
      { x: 320, s: { ust: '#3E8E7E', kiz: true, sac: '#2B2B2B' } }
    ];
    const cocuklar = gruplar.map((g) => ekle(yerlestir(g.x, 420, .72, cocukCiz(g.s))));
    const yalniz = ekle(yerlestir(690, 420, .72, cocukCiz({ ust: '#B5485B', uzgun: true, sac: '#6B4A3A' })));
    await c.kaybol(perdeGecis, 400);
    await c.bekle(700);
    const mertB = ekle(`<g transform="translate(0,0)"></g>`);
    const mertIc = ekle(mertAyakta({}), mertB.firstChild);
    mertB.firstChild.setAttribute('transform', 'translate(860,430) scale(.5)');
    /* Mert yalnız kalan çocuğun yanına yürüyor */
    const t0 = performance.now();
    await new Promise((ok, red) => {
      function adim(t) {
        if (c.bitti) return red(IPTAL);
        const p = Math.min(1, (t - t0) / 1400);
        const x = 860 - (860 - 560) * p, y = 430 - Math.abs(Math.sin(p * Math.PI * 5)) * 8;
        mertB.firstChild.setAttribute('transform', `translate(${x},${y}) scale(.5)`);
        if (p < 1) requestAnimationFrame(adim); else ok();
      }
      requestAnimationFrame(adim);
    });
    await c.bekle(300);
    /* çocuk gruba katılıyor */
    yalniz.querySelector('.gozyasi')?.remove();
    Ses.cal('yay');
    await c.anim(yalniz, [{ transform: 'translateX(0px)' }, { transform: 'translateX(-280px)' }], { duration: 1000 });
    yalniz.querySelector('.c-agiz').setAttribute('d', 'M-10 14 Q0 24 10 14');
    /* el ele tutuşma */
    const eller = ekle(`<g stroke="#1A1A1A" stroke-width="5" stroke-linecap="round">${[170, 260, 350].map((x) => `<path d="M${x - 2} 374 Q${x + 15} 382 ${x + 32} 374" fill="none"/>`).join('')}</g>`);
    await c.belir(eller, 400);
    cocuklar.concat([yalniz]).forEach((co, i) => co.animate([{ transform: 'translateY(0px)' }, { transform: 'translateY(-14px)' }], { duration: 380, iterations: 6, direction: 'alternate', delay: i * 80, composite: 'add' }));
    Ses.cal('alkis');
    for (let i = 0; i < 6; i++) {
      const k = ekle(yerlestir(rast(140, 460), 250, 1.4, kalpCiz(['#E63946', '#FF8FA0', '#B5485B'][i % 3])));
      k.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-200px)', opacity: 0 }], { duration: 2000, delay: i * 220, fill: 'forwards' });
      Ses.cal('kalp');
      await c.bekle(220);
    }
    void mertIc;
  };

  /* --- ULUSLARARASI: dünya haritası ------------------------------------- */
  const KITALAR = `
    <g fill="#F7D488" stroke="#1A1A1A" stroke-width="4" stroke-linejoin="round">
      <path d="M60 80 Q120 50 220 60 Q300 70 320 110 Q300 150 270 170 Q250 210 220 230 Q200 260 210 290 Q180 280 160 240 Q120 220 100 180 Q70 140 60 80 Z"/>
      <path d="M230 300 Q270 290 300 320 Q310 360 280 400 Q262 440 250 450 L240 450 Q235 400 225 360 Q215 320 230 300 Z"/>
      <path d="M440 90 Q480 60 540 70 Q580 75 600 100 Q590 130 560 140 Q530 150 500 160 Q470 150 455 130 Q440 115 440 90 Z"/>
      <path d="M470 190 Q520 175 570 190 Q600 220 590 270 Q570 330 540 380 Q520 400 510 380 Q490 330 480 290 Q450 250 470 190 Z"/>
      <path d="M600 60 Q680 50 760 70 Q800 90 800 140 L800 200 Q760 210 720 200 Q680 190 650 170 Q620 160 600 140 Q590 110 600 60 Z"/>
    </g>`;
  S['dunya-harita'] = async (c) => {
    ekle(deniz() + KITALAR);
    const vurgular = gizle(ekle(`<g stroke="#1A1A1A" stroke-width="3">
      <path d="M120 150 Q200 140 280 150 Q275 185 240 200 Q180 200 130 190 Z" fill="#FFD34D"/>
      <ellipse cx="530" cy="106" rx="20" ry="13" fill="#FF8FA0"/>
      <path d="M565 145 Q585 135 610 142 Q615 152 600 158 Q580 160 565 155 Z" fill="#E63946"/></g>`));
    await c.belir(vurgular, 500);
    const y1 = ekle(`<path d="M588 148 Q570 100 530 106" fill="none" stroke="#E63946" stroke-width="4" stroke-linecap="round"/>`).firstChild;
    const y2 = ekle(`<path d="M588 148 Q420 10 205 172" fill="none" stroke="#3D5A80" stroke-width="4" stroke-linecap="round"/>`).firstChild;
    const ucak1 = ekle(ucakCiz('#E63946')).firstChild.parentNode;
    const ucak2 = ekle(ucakCiz('#3D5A80')).firstChild.parentNode;
    ucak1.setAttribute('transform', 'translate(588,148)'); ucak2.setAttribute('transform', 'translate(588,148)');
    Ses.cal('ucak');
    await Promise.all([c.ciz(y1, 1400), c.ciz(y2, 2200), c.yoldaGit(ucak1, y1, 1400), c.yoldaGit(ucak2, y2, 2200)]);
    y1.style.strokeDasharray = '10 8'; y2.style.strokeDasharray = '10 8';
    Ses.cal('pop');
    await c.belir(ekle(etiket(530, 66, 'Erasmus+ · Polonya', { zemin: '#FF8FA0', boy: 16 })), 300);
    Ses.cal('pop');
    await c.belir(ekle(etiket(200, 232, 'Work and Travel · ABD', { zemin: '#FFD34D', boy: 16 })), 300);
    await c.belir(ekle(etiket(640, 186, 'İzmir', { boy: 15 })), 300);
  };

  /* --- ERASMUS+: İzmir → Opole, AB yıldızları, kar, takvim -------------- */
  S['erasmus'] = async (c, v) => {
    ekle(`${deniz()}
      <path d="M0 60 L800 40 L800 300 Q740 300 700 320 Q640 330 600 322 Q560 300 520 310 Q480 340 440 330 Q400 290 360 300 Q320 330 280 320 Q240 300 200 330 Q150 360 100 330 Q60 300 0 310 Z" fill="#E7DDB0" stroke="#1A1A1A" stroke-width="4"/>
      <g fill="none" stroke="#1A1A1A" stroke-width="2" stroke-dasharray="6 6" opacity=".35"><path d="M250 60 L270 300"/><path d="M500 50 L470 320"/><path d="M640 45 L620 320"/><path d="M120 200 L780 160"/></g>
      <path d="M330 110 Q380 95 430 105 Q450 140 440 175 Q400 190 360 185 Q330 170 320 140 Z" fill="#FF8FA0" stroke="#1A1A1A" stroke-width="3.5"/>
      <path d="M560 340 Q620 320 700 330 Q760 335 790 360 Q770 390 700 395 Q640 400 600 390 Q570 380 560 340 Z" fill="#E63946" stroke="#1A1A1A" stroke-width="3.5"/>
      <text x="408" y="182" text-anchor="middle" ${FONT} font-size="15" fill="#7A1F2B">POLONYA</text>
      <text x="680" y="372" text-anchor="middle" ${FONT} font-size="17" fill="#fff">TÜRKİYE</text>`);
    const yol = ekle(`<path d="M585 365 Q540 200 368 168" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round"/>`).firstChild;
    const ucak = ekle(ucakCiz('#E63946')).firstChild.parentNode;
    ucak.setAttribute('transform', 'translate(585,365)');
    Ses.cal('ucak');
    await Promise.all([c.ciz(yol, 2000), c.yoldaGit(ucak, yol, 2000)]);
    yol.style.strokeDasharray = '10 8';
    c.kaybol(ucak, 300);
    const igne = gizle(ekle(yerlestir(368, 168, 1.3, igneCiz('#3D5A80'))));
    Ses.cal('pop');
    await c.dus(igne, 160);
    /* AB yıldız çemberi */
    const yildizlar = gizle(ekle(`<g transform="translate(368,140)"><g class="don">${Array.from({ length: 12 }, (_, i) => {
      const a = i * Math.PI / 6, x = Math.cos(a) * 62, y = Math.sin(a) * 62;
      return `<path transform="translate(${x.toFixed(1)},${y.toFixed(1)})" d="M0 -8 L2.4 -2.5 L8 -2.5 L3.5 1.2 L5 7 L0 3.6 L-5 7 L-3.5 1.2 L-8 -2.5 L-2.4 -2.5 Z" fill="#FFD34D" stroke="#1A1A1A" stroke-width="1.5"/>`;
    }).join('')}<circle r="62" fill="none" stroke="none"/></g></g>`));
    Ses.cal('ding');
    await c.patla(yildizlar, 600);
    await c.belir(ekle(etiket(368, 232, 'Opole · Uniwersytet Opolski', { zemin: '#fff', boy: 16 })), 300);
    /* kar */
    const kar = ekle(Array.from({ length: 26 }, () => `<circle class="kar" cx="${rast(0, 800).toFixed(0)}" cy="0" r="${rast(2.5, 5).toFixed(1)}" fill="#fff" stroke="#9BB" stroke-width="1" style="animation-duration:${rast(4, 8).toFixed(1)}s;animation-delay:-${rast(0, 6).toFixed(1)}s"/>`).join(''));
    void kar;
    /* atkılı Mert + bavul */
    const mert = gizle(ekle(`<g transform="translate(130,446) scale(.5)">${mertAyakta({ kiyafet: 'atki', kol: 'salla' })}
      <g stroke="#1A1A1A" stroke-width="5"><rect x="-150" y="-130" width="80" height="110" rx="10" fill="#3E8E7E"/><path d="M-130 -130 V-150 H-90 V-130" fill="none"/><path d="M-150 -80 H-70" stroke="#FFD34D" stroke-width="8"/></g></g>`));
    await c.belir(mert, 500);
    /* takvim yaprakları: 2 dönem */
    const takvim = ekle(`<g transform="translate(700,92)" stroke="#1A1A1A" stroke-width="3">
      <rect x="-64" y="-50" width="128" height="104" rx="8" fill="#fff"/><rect x="-64" y="-50" width="128" height="26" rx="8" fill="#E63946"/>
      <text x="0" y="30" text-anchor="middle" ${FONT} font-size="20" fill="#3E8E7E" stroke="none">Bitti! ✓</text></g>`);
    void takvim;
    const yapraklar = ['1. Dönem', '2. Dönem'].reverse().map((t) => ekle(`<g transform="translate(700,92)" stroke="#1A1A1A" stroke-width="3">
      <rect x="-60" y="-24" width="120" height="74" fill="#FFFBF1"/>
      <text x="0" y="12" text-anchor="middle" ${FONT} font-size="22" fill="#1A1A1A" stroke="none">${t}</text>
      <text x="0" y="36" text-anchor="middle" font-family="Nunito" font-weight="700" font-size="12" fill="#666" stroke="none">Güz · Bahar</text></g>`));
    await c.bekle(900);
    for (const y of yapraklar.reverse()) {
      merkez(y, 'top left');
      Ses.cal('kagit');
      await c.anim(y, [{ transform: 'rotate(0deg) translateY(0)', opacity: 1 }, { transform: 'rotate(35deg) translateY(260px)', opacity: 0 }], { duration: 900, easing: 'ease-in' });
      await c.bekle(300);
    }
    Ses.cal('ding');
  };

  /* --- WORK AND TRAVEL: Atlantik geçişi → yaz sahnesi ------------------- */
  S['work-travel'] = async (c) => {
    const harita = ekle(`${deniz()}
      <path d="M0 40 Q140 30 260 60 Q300 120 260 200 Q220 260 260 330 Q200 400 120 420 L0 430 Z" fill="#F7D488" stroke="#1A1A1A" stroke-width="4"/>
      <path d="M40 150 Q140 130 230 150 Q230 220 200 250 Q120 260 50 240 Z" fill="#FFD34D" stroke="#1A1A1A" stroke-width="3"/>
      <text x="140" y="205" text-anchor="middle" ${FONT} font-size="22" fill="#1A1A1A">ABD</text>
      <path d="M800 60 Q700 80 650 130 Q620 200 680 260 Q700 330 800 360 Z" fill="#E7DDB0" stroke="#1A1A1A" stroke-width="4"/>
      <circle cx="720" cy="270" r="9" fill="#E63946" stroke="#1A1A1A" stroke-width="3"/>
      <text x="420" y="300" text-anchor="middle" ${FONT} font-size="22" fill="#2B6C8A" font-style="italic">Atlas Okyanusu</text>`);
    const yol = ekle(`<path d="M720 270 Q450 20 150 190" fill="none" stroke="#3D5A80" stroke-width="4" stroke-linecap="round"/>`).firstChild;
    const ucak = ekle(ucakCiz('#3D5A80')).firstChild.parentNode;
    ucak.setAttribute('transform', 'translate(720,270)');
    Ses.cal('ucak');
    await Promise.all([c.ciz(yol, 2400), c.yoldaGit(ucak, yol, 2400)]);
    await c.bekle(300);
    /* yaz sahnesi */
    const yaz = gizle(ekle(`<rect width="800" height="450" fill="#9EDBF0"/>
      <g transform="translate(700,80)"><g class="don"><g stroke="#E9A21F" stroke-width="6" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0 -58 V-74"/>`).join('')}</g><circle r="44" fill="#FFD34D" stroke="#1A1A1A" stroke-width="4"/></g></g>
      <rect x="0" y="360" width="800" height="90" fill="#E8C38A" stroke="#1A1A1A" stroke-width="3.5"/>
      <g stroke="#1A1A1A" stroke-width="3.5">
        <rect x="430" y="170" width="300" height="190" fill="#FFFBF1"/>
        ${Array.from({ length: 6 }, (_, i) => `<path d="M${430 + i * 50} 150 h50 v40 q-25 18 -50 0 z" fill="${i % 2 ? '#fff' : '#E63946'}"/>`).join('')}
        <rect x="430" y="290" width="300" height="70" fill="#3E8E7E"/>
        <rect x="470" y="210" width="90" height="60" fill="#9EDBF0"/><rect x="600" y="210" width="90" height="60" fill="#9EDBF0"/>
      </g>
      <text x="580" y="336" text-anchor="middle" ${FONT} font-size="22" fill="#fff">SUMMER CAFÉ</text>`));
    await c.belir(yaz, 600);
    harita.remove(); yol.remove(); ucak.remove();
    const mert = gizle(ekle(`<g transform="translate(260,440) scale(.6)"><g class="zipla">${mertAyakta({ kiyafet: 'onluk', kol: 'tepsi' })}</g></g>`));
    await c.belir(mert, 400);
    const diller = [['Hi!', 120, 120], ['Hola!', 360, 80], ['Merhaba!', 250, 40], ['Bonjour!', 90, 250], ['Ciao!', 380, 200], ['Thank you!', 600, 120]];
    for (const [t, x, y] of diller) {
      const b = gizle(ekle(`<g transform="translate(${x},${y})">${etiket(0, 0, t, { zemin: '#fff', boy: 20 })}</g>`));
      Ses.cal('pop');
      await c.patla(b, 400);
      await c.bekle(200);
    }
  };

  /* --- GÖNÜLLÜLÜK: İzmir haritası ---------------------------------------- */
  S['izmir-harita'] = async (c) => {
    ekle(izmirYakin());
    const kalp = gizle(ekle(`<g transform="translate(140,350) scale(2.6)">${kalpCiz('#E63946')}</g>`));
    Ses.cal('kalp');
    await c.dus(kalp, 160, 800);
    merkez(kalp).animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }], { duration: 500, iterations: Infinity, direction: 'alternate' });
    await c.belir(ekle(etiket(150, 412, 'Koruncukköy · Urla', { zemin: '#FF8FA0' })), 400);
    const igne = gizle(ekle(yerlestir(510, 300, 1.2, igneCiz('#3D5A80'))));
    Ses.cal('pop');
    await c.dus(igne, 160);
    await c.belir(ekle(etiket(560, 340, 'TEGV · Eşrefpaşa', { zemin: '#fff', boy: 16 })), 400);
  };

  /* --- KORUNCUKKÖY: çocuklarla materyal hazırlama ------------------------ */
  S['koruncuk'] = async (c, v) => {
    const harita = ekle(izmirYakin());
    harita.style.transformBox = 'view-box'; harita.style.transformOrigin = '0 0';
    const kalp = gizle(ekle(`<g transform="translate(140,350) scale(2.6)">${kalpCiz('#E63946')}</g>`, harita));
    Ses.cal('kalp');
    await c.dus(kalp, 160, 700);
    await c.bekle(300);
    await c.anim(harita, [{ transform: 'translate(0px,0px) scale(1)' }, { transform: `translate(${400 - 4 * 140}px,${225 - 4 * 340}px) scale(4)` }], { duration: 1000 });
    /* köy sahnesi */
    const koy = gizle(ekle(`${gokyuzu('#CDEFF7')}
      <path d="M0 250 Q160 170 340 230 Q520 160 800 230 V450 H0 Z" fill="#A5D46A" stroke="#1A1A1A" stroke-width="3.5"/>
      ${[[110, 240, '#E9774A'], [250, 222, '#E63946'], [640, 226, '#E9774A']].map(([x, y, r]) => `<g transform="translate(${x},${y})" stroke="#1A1A1A" stroke-width="3.5" stroke-linejoin="round">
        <rect x="-44" y="-40" width="88" height="62" fill="#FFF4E0"/><path d="M-54 -40 L0 -80 L54 -40 Z" fill="${r}"/>
        <rect x="-12" y="-6" width="24" height="28" fill="#8B5A2B"/><rect x="-36" y="-28" width="18" height="16" fill="#9EDBF0"/><rect x="18" y="-28" width="18" height="16" fill="#9EDBF0"/></g>`).join('')}
      <g stroke="#1A1A1A" stroke-width="3.5"><rect x="742" y="150" width="14" height="110" fill="#8B5A2B"/><circle cx="749" cy="140" r="44" fill="#6DBE45"/><circle cx="728" cy="166" r="28" fill="#6DBE45"/></g>
      <path d="M0 345 Q200 320 400 345 T800 345 V450 H0 Z" fill="#8BC34A" stroke="#1A1A1A" stroke-width="3.5"/>
      <ellipse cx="410" cy="410" rx="230" ry="36" fill="#FFD34D" stroke="#1A1A1A" stroke-width="3.5"/>
      <path d="M200 410 H620 M300 380 L320 440 M420 376 L430 446 M520 380 L510 440" stroke="#E9A21F" stroke-width="3" fill="none"/>
      <g transform="translate(70,330)" stroke="#1A1A1A" stroke-width="3.5"><rect x="-4" y="-40" width="8" height="80" fill="#8B5A2B"/><rect x="-62" y="-70" width="124" height="38" rx="6" fill="#FFFBF1"/>
      <text x="0" y="-45" text-anchor="middle" ${FONT} font-size="17" fill="#B5485B" stroke="none">Koruncukköy</text></g>`));
    await c.belir(koy, 700);
    harita.remove();
    ekle(yerlestir(400, 420, .5, mertOturan({ yerde: true })));
    const mert = svg.lastChild;
    const cocuklar = [
      ekle(yerlestir(270, 425, .62, cocukCiz({ ust: '#4FA3E0', kiz: true, sac: '#8A4B2A', kart: '#FF8FA0' }))),
      ekle(yerlestir(530, 425, .62, cocukCiz({ ust: '#E9B44C', ten: '#C98A62' }))),
      ekle(yerlestir(650, 430, .58, cocukCiz({ ust: '#3E8E7E', kiz: true, sac: '#2B2B2B' })))
    ];
    /* renkli kartlar battaniyeye düşüyor */
    const kartRenk = ['#E63946', '#4FA3E0', '#3E8E7E', '#B5485B', '#FFFBF1'];
    for (let i = 0; i < 5; i++) {
      const k = gizle(ekle(`<g transform="translate(${300 + i * 50},${400 + (i % 2) * 14}) rotate(${rast(-20, 20).toFixed(0)})"><rect x="-16" y="-11" width="32" height="22" rx="3" fill="${kartRenk[i]}" stroke="#1A1A1A" stroke-width="2.5"/><path d="M-8 -2 l4 4 l8 -8" stroke="#fff" stroke-width="2.5" fill="none"/></g>`));
      Ses.cal('kalem');
      await c.patla(k, 300);
    }
    /* kartını gösteren çocuk */
    const kol = merkez(cocuklar[0].querySelector('.c-kolB'), '10% 5%');
    Ses.cal('yay');
    await c.anim(kol, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-130deg)' }], { duration: 500 });
    await c.bekle(400);
    /* beşlik! */
    const mKol = merkez(mert.querySelector('.kolB'), '20% 5%');
    const cKol = merkez(cocuklar[1].querySelector('.c-kolA'), '90% 5%');
    await Promise.all([
      c.anim(mKol, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-115deg)' }], { duration: 500 }),
      c.anim(cKol, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(125deg)' }], { duration: 500 })
    ]);
    const bes = gizle(ekle(`<g transform="translate(468,262)"><path d="M0 -26 L7 -8 L26 -8 L11 4 L17 24 L0 12 L-17 24 L-11 4 L-26 -8 L-7 -8 Z" fill="#FFD34D" stroke="#1A1A1A" stroke-width="3"/></g>`));
    Ses.cal('alkis');
    await c.patla(bes, 400);
    for (let i = 0; i < 8; i++) {
      const k = ekle(yerlestir(rast(220, 640), 300, rast(1.1, 1.8), kalpCiz(['#E63946', '#FF8FA0', '#B5485B'][i % 3])));
      k.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-260px)', opacity: 0 }], { duration: 2400, delay: i * 180, fill: 'forwards' });
    }
    Ses.cal('kalp');
    /* haftada 3 saat */
    const saat = gizle(ekle(`<g transform="translate(560,70)" stroke="#1A1A1A" stroke-width="3.5">
      <circle r="34" fill="#fff"/><path d="M0 -24 V0" stroke-width="4"/>
      <g class="don" style="animation-duration:2s"><path d="M0 0 L16 8" stroke="#E63946" stroke-width="4" stroke-linecap="round"/><circle r="34" fill="none" stroke="none"/></g>
      ${etiket(0, 56, v.tarih && v.tarih.includes('saat') ? v.tarih.split('·').pop().trim() : 'Haftada 3 saat', { zemin: '#FFD34D', boy: 15 })}</g>`));
    await c.patla(saat, 500);
  };

  /* --- TEGV: ödev desteği ------------------------------------------------ */
  S['tegv'] = async (c) => {
    ekle(`<rect width="800" height="450" fill="#E8F1FA"/>
      <rect x="40" y="40" width="160" height="120" fill="#9EDBF0" stroke="#8B5A2B" stroke-width="10"/><path d="M120 40 V160 M40 100 H200" stroke="#8B5A2B" stroke-width="6"/>
      <rect x="0" y="380" width="800" height="70" fill="#C7A27C" stroke="#1A1A1A" stroke-width="3.5"/>
      <g transform="translate(140,230)" stroke="#1A1A1A" stroke-width="3"><rect x="-70" y="-22" width="140" height="40" rx="6" fill="#FFFBF1"/>
      <text x="0" y="5" text-anchor="middle" ${FONT} font-size="16" fill="#3D5A80" stroke="none">TEGV Eşrefpaşa</text></g>`);
    ekle(yerlestir(250, 440, .5, mertOturan()));
    ekle(yerlestir(400, 430, .66, cocukCiz({ ust: '#E63946', sac: '#2B2B2B', ten: '#D9A07C' })));
    ekle(`<g stroke="#1A1A1A" stroke-width="3.5"><rect x="160" y="330" width="320" height="18" fill="#8B5A2B"/><rect x="180" y="348" width="18" height="90" fill="#8B5A2B"/><rect x="442" y="348" width="18" height="90" fill="#8B5A2B"/>
      <path d="M280 330 L300 314 H360 L380 330 Z" fill="#fff"/></g>`);
    /* büyütülmüş defter */
    const defter = gizle(ekle(`<g transform="translate(620,200)" stroke="#1A1A1A" stroke-width="3.5">
      <rect x="-140" y="-150" width="280" height="290" rx="10" fill="#fff"/><rect x="-140" y="-150" width="30" height="290" rx="6" fill="#4FA3E0"/>
      ${Array.from({ length: 6 }, (_, i) => `<path d="M-100 ${-100 + i * 40} H124" stroke="#BFD8EA" stroke-width="2"/>`).join('')}
      <text x="8" y="-118" text-anchor="middle" ${FONT} font-size="20" fill="#B5485B" stroke="none">Ödev Defteri</text></g>`));
    await c.patla(defter, 500);
    const satirlar = ['2 + 3 = 5', '7 × 4 = 28', 'Okuma: 10 sayfa', 'Hayat Bilgisi ✓'];
    for (let i = 0; i < satirlar.length; i++) {
      const y = 200 - 108 + i * 40 + 24;
      const t = gizle(ekle(`<text x="520" y="${y}" font-family="Nunito, sans-serif" font-weight="800" font-size="19" fill="#1A1A1A">${esc(satirlar[i])}</text>`));
      Ses.cal('kalem');
      await c.anim(t, [{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'translateX(0)' }], { duration: 450 });
      const y2 = gizle(ekle(`<g transform="translate(722,${y - 7})"><path d="M0 -12 L3.5 -4 L12 -4 L5 1.5 L7.5 10 L0 5 L-7.5 10 L-5 1.5 L-12 -4 L-3.5 -4 Z" fill="#FFD34D" stroke="#1A1A1A" stroke-width="2"/></g>`));
      Ses.cal('damga');
      await c.patla(y2, 300);
    }
  };

  /* --- YETKİNLİKLER: karne ---------------------------------------------- */
  S['karne'] = async (c, v) => {
    const satirlar = (v.karne || []).slice(0, 9);
    const n = Math.max(satirlar.length, 1);
    const ust = 108, alt = 368, h = Math.min(36, (alt - ust) / n);
    ekle(`<rect width="800" height="450" fill="#DCEBDF"/>
      <g stroke="#1A1A1A" stroke-width="4"><rect x="90" y="16" width="620" height="420" rx="10" fill="#FFFBF1"/>
      <rect x="90" y="16" width="620" height="62" rx="10" fill="#3D5A80"/></g>
      <text x="400" y="58" text-anchor="middle" ${FONT} font-size="30" fill="#fff" letter-spacing="6">KARNE</text>
      <text x="110" y="100" ${FONT} font-size="15" fill="#3D5A80">Öğrenci: ${esc(CV.kisi.ad)}</text>
      <text x="690" y="100" text-anchor="end" ${FONT} font-size="15" fill="#3D5A80">Not</text>
      <path d="M110 ${ust} H690" stroke="#1A1A1A" stroke-width="2"/>`);
    for (let i = 0; i < satirlar.length; i++) {
      const y = ust + i * h + h * .68;
      const s = gizle(ekle(`<g><text x="114" y="${y}" font-family="Nunito, sans-serif" font-weight="800" font-size="${Math.min(18, h * .52)}" fill="#1A1A1A">${esc(satirlar[i].ders)}</text>
        <text x="688" y="${y}" text-anchor="end" ${FONT} font-size="${Math.min(20, h * .58)}" fill="#B5485B">${esc(satirlar[i].not)}</text>
        <path d="M110 ${ust + (i + 1) * h} H690" stroke="#D9CFB8" stroke-width="1.5"/></g>`));
      Ses.cal('kalem');
      await c.anim(s, [{ opacity: 0, transform: 'translateX(-14px)' }, { opacity: 1, transform: 'translateX(0)' }], { duration: 380 });
    }
    await c.bekle(300);
    const damga = gizle(ekle(`<g transform="translate(560,402) rotate(-6)"><g stroke="#E63946" stroke-width="4" fill="#FFFBF1">
      <rect x="-100" y="-26" width="200" height="52" rx="10"/><rect x="-92" y="-19" width="184" height="38" rx="7" stroke-width="2"/></g>
      <text x="0" y="10" text-anchor="middle" ${FONT} font-size="28" fill="#E63946" letter-spacing="3">${esc(v.karneDamga || 'TEŞEKKÜR')}</text></g>`));
    merkez(damga);
    Ses.cal('damga');
    await c.anim(damga, [{ opacity: 0, transform: 'scale(2.6)' }, { opacity: .92, transform: 'scale(1)' }], { duration: 380, easing: 'ease-in' });
    Ses.cal('alkis');
  };

  /* --- İLETİŞİM: kâğıt uçak → zarf --------------------------------------- */
  S['iletisim'] = async (c) => {
    ekle(`<rect width="800" height="450" fill="#FFF3C4"/>
      <rect x="0" y="390" width="800" height="60" fill="#E9C38A" stroke="#1A1A1A" stroke-width="3.5"/>`);
    ekle(yerlestir(140, 430, .58, mertAyakta({ kiyafet: 'takim' })));
    const kagit = gizle(ekle(`<g transform="translate(205,300)"><rect x="-22" y="-22" width="44" height="44" fill="#fff" stroke="#1A1A1A" stroke-width="3"/></g>`));
    await c.belir(kagit, 300);
    Ses.cal('kagit');
    merkez(kagit);
    await c.anim(kagit, [{ transform: 'rotate(0) scale(1)' }, { transform: 'rotate(45deg) scale(.6)' }], { duration: 500 });
    kagit.remove();
    const yol = ekle(`<path d="M205 300 C330 120 420 380 560 200" fill="none" stroke="#1A1A1A" stroke-width="2.5" stroke-dasharray="6 8" opacity=".5"/>`).firstChild;
    const ucak = ekle(`<g stroke="#1A1A1A" stroke-width="2.5" stroke-linejoin="round"><path d="M26 0 L-22 -16 L-10 0 Z" fill="#fff"/><path d="M26 0 L-22 16 L-10 0 Z" fill="#E8E8E8"/></g>`).firstChild.parentNode;
    Ses.cal('ucak');
    await c.yoldaGit(ucak, yol, 1800);
    ucak.remove();
    const zarf = gizle(ekle(`<g transform="translate(560,240)" stroke="#1A1A1A" stroke-width="3.5" stroke-linejoin="round">
      <g class="mektup"><rect x="-120" y="-70" width="240" height="140" rx="6" fill="#fff"/>
        <text x="0" y="-26" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="17" fill="#3D5A80" stroke="none">${esc(CV.kisi.eposta)}</text>
        <text x="0" y="6" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="17" fill="#3D5A80" stroke="none">${esc(CV.kisi.telefon)}</text>
        <text x="0" y="36" text-anchor="middle" ${FONT} font-size="15" fill="#B5485B" stroke="none">${esc(CV.kisi.sehir)}</text></g>
      <path d="M-140 -10 L0 70 L140 -10 V100 H-140 Z" fill="#FFD34D"/>
      <path d="M-140 100 L-20 30 M140 100 L20 30" fill="none"/>
      <path class="kapak" d="M-140 -10 L0 70 L140 -10 Z" fill="#F2C230"/></g>`));
    await c.patla(zarf, 500);
    const kapak = merkez(zarf.querySelector('.kapak'), 'top center');
    const mektup = zarf.querySelector('.mektup');
    mektup.style.opacity = 0;
    Ses.cal('kagit');
    await c.anim(kapak, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(-1)' }], { duration: 400 });
    kapak.getAnimations().forEach((a) => a.cancel());
    kapak.style.transform = '';
    kapak.setAttribute('transform', 'translate(0,-20) scale(1,-1)');
    mektup.before(kapak);
    mektup.style.opacity = 1;
    await c.anim(mektup, [{ transform: 'translateY(70px)' }, { transform: 'translateY(-60px)' }], { duration: 700, easing: 'cubic-bezier(.3,1.5,.5,1)' });
    Ses.cal('ding');
  };

  /* --- SADE: bilinmeyen sahneler için defter sayfası --------------------- */
  S['sade'] = async (c, v) => {
    ekle(`<rect width="800" height="450" fill="#E8EEF7"/>
      <g stroke="#1A1A1A" stroke-width="4"><rect x="120" y="30" width="560" height="390" rx="12" fill="#fff"/></g>
      ${Array.from({ length: 8 }, (_, i) => `<path d="M150 ${110 + i * 38} H650" stroke="#BFD8EA" stroke-width="2"/>`).join('')}
      <path d="M170 30 V420" stroke="#F4A0A8" stroke-width="2"/>`);
    const baslik = gizle(ekle(`<text x="400" y="90" text-anchor="middle" ${FONT} font-size="32" fill="#B5485B">${esc(v.baslik || v.balon || '')}</text>`));
    await c.belir(baslik, 500);
    const cizgi = ekle(`<path d="M260 104 Q400 116 540 102" fill="none" stroke="#FFD34D" stroke-width="8" stroke-linecap="round"/>`).firstChild;
    Ses.cal('kalem');
    await c.ciz(cizgi, 700);
    const metin = String(v.rol || v.kurum || v.ozet || '').slice(0, 60);
    if (metin) await c.belir(ekle(`<text x="400" y="200" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="20" fill="#3D5A80">${esc(metin)}</text>`), 500);
    ekle(yerlestir(400, 430, .4, mertAyakta({ kiyafet: 'takim', kol: 'salla' })));
  };

  /* ---------- dışa açık API ---------- */
  return {
    oynat(ad, veri, hedef) {
      svg = hedef;
      const c = yeniBaglam();
      svg.getAnimations?.({ subtree: true }).forEach((a) => a.cancel());
      svg.innerHTML = '';
      const fn = S[ad] || S['sade'];
      fn(c, veri || {}).catch((e) => { if (e !== IPTAL && e?.name !== 'AbortError') console.warn('Sahne hatası:', e); });
    },
    durdur() { sayac++; if (svg) { svg.getAnimations?.({ subtree: true }).forEach((a) => a.cancel()); } }
  };
})();
