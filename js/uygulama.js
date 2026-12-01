/* ==========================================================================
   UYGULAMA — müdürün odası, giriş akışı, düşünce balonları ve perde
   Tasarım & Kod: Mert Baytoz ✏️
   ========================================================================== */
{
  const $ = (s) => document.querySelector(s);
  const oda = $('#oda');
  const veri = window.CV;
  const IPTAL = { iptal: true };
  const mobilMi = () => matchMedia('(max-width: 760px), (max-aspect-ratio: 1/1)').matches;

  /* ------------------------------------------------------------------
     1) ODAYI ÇİZ  (1600 x 900)
     ------------------------------------------------------------------ */
  const kontur = 'stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round"';
  oda.innerHTML = `
    <defs><clipPath id="portreKes"><rect x="1182" y="132" width="136" height="176" rx="4"/></clipPath></defs>
    <!-- duvar -->
    <rect width="1600" height="690" fill="#F6E7C8"/>
    ${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 80 + 20}" y="0" width="34" height="520" fill="#F0DCB5"/>`).join('')}
    <rect x="0" y="510" width="1600" height="180" fill="#C98F5A" ${kontur}/>
    <rect x="-10" y="500" width="1620" height="20" fill="#A86F3E" ${kontur}/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 200 + 26}" y="544" width="148" height="116" rx="6" fill="none" stroke="#A86F3E" stroke-width="5"/>`).join('')}
    <!-- zemin -->
    <rect x="0" y="690" width="1600" height="210" fill="#B0703C"/>
    ${[730, 780, 840].map((y) => `<path d="M0 ${y} H1600" stroke="#8E5A2E" stroke-width="4"/>`).join('')}
    ${[[180, 690, 730], [620, 730, 780], [1100, 690, 730], [380, 780, 840], [1400, 730, 780], [900, 840, 900]].map(([x, a, b]) => `<path d="M${x} ${a} V${b}" stroke="#8E5A2E" stroke-width="4"/>`).join('')}
    <rect x="-10" y="684" width="1620" height="14" fill="#7A4A26" ${kontur}/>
    <!-- halı -->
    <ellipse cx="820" cy="818" rx="400" ry="58" fill="#3E8E7E" ${kontur}/>
    <ellipse cx="820" cy="818" rx="350" ry="40" fill="none" stroke="#FFD34D" stroke-width="5" stroke-dasharray="14 12"/>

    <!-- kapı -->
    <rect x="86" y="206" width="258" height="484" fill="#7A4A26" ${kontur}/>
    <rect x="106" y="226" width="218" height="458" fill="#3A2A20"/>
    <path d="M106 640 L324 640 L324 684 L106 684 Z" fill="#5A4636"/>
    <g id="kapiDis"><g id="kapiKanat">
      <rect x="106" y="226" width="218" height="458" fill="#B06E35" ${kontur}/>
      <rect x="130" y="250" width="170" height="160" rx="6" fill="none" stroke="#8E5A2E" stroke-width="6"/>
      <rect x="130" y="440" width="170" height="210" rx="6" fill="none" stroke="#8E5A2E" stroke-width="6"/>
      <rect x="160" y="300" width="110" height="40" rx="6" fill="#F2C230" stroke="#1A1A1A" stroke-width="4"/>
      <text x="215" y="330" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="24" fill="#1A1A1A">MÜDÜR</text>
      <circle cx="296" cy="470" r="13" fill="#F2C230" stroke="#1A1A1A" stroke-width="4"/>
    </g></g>

    <!-- portmanto -->
    <g ${kontur}>
      <rect x="420" y="330" width="16" height="356" fill="#7A4A26"/>
      <ellipse cx="428" cy="688" rx="56" ry="12" fill="#7A4A26"/>
      <path d="M428 340 L394 366 M428 340 L462 366" fill="none" stroke-width="8" stroke-linecap="round"/>
      <path d="M446 352 Q500 360 498 470 L470 476 Q470 400 446 380 Z" fill="#B5485B"/>
      <path d="M404 360 Q380 380 386 430 L404 428 Z" fill="#3D5A80"/>
    </g>

    <!-- Atatürk portresi (fotoğrafı assets/ataturk.jpg olarak ekleyin) -->
    <g transform="translate(0,-30)"><g id="portre">
      <rect x="1164" y="114" width="172" height="212" rx="8" fill="#D9A227" ${kontur}/>
      <rect x="1176" y="126" width="148" height="188" rx="4" fill="#B8861B" stroke="#1A1A1A" stroke-width="2.5"/>
      <rect x="1182" y="132" width="136" height="176" rx="4" fill="#EFE6D2"/>
      <g id="portreYer" font-family="Nunito, sans-serif" font-weight="800" text-anchor="middle" fill="#9C8C74">
        <path d="M1250 168 a26 26 0 1 1 -0.1 0 Z M1206 290 Q1210 228 1250 222 Q1290 228 1294 290 Z" fill="#DCD2BC"/>
        <text x="1250" y="300" font-size="12">ataturk.jpg</text>
      </g>
      <image id="portreResim" href="assets/ataturk.jpg" x="1182" y="132" width="136" height="176" preserveAspectRatio="xMidYMid slice" clip-path="url(#portreKes)" style="display:none"/>
      <rect x="1182" y="132" width="136" height="176" rx="4" fill="none" stroke="#1A1A1A" stroke-width="2.5"/>
      <rect x="1188" y="316" width="124" height="24" rx="4" fill="#F2E3B3" stroke="#1A1A1A" stroke-width="3"/>
      <text x="1250" y="334" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="15" fill="#5C3A1E">M. K. ATATÜRK</text>
    </g></g>

    <!-- müdür hanım -->
    <g transform="translate(1250,450) scale(1.1)"><g id="mudurIc">${mudurCiz()}</g></g>

    <!-- masa (ve üstündekiler) -->
    <g transform="translate(0,50)">
    <g ${kontur}>
      <rect x="926" y="590" width="648" height="34" rx="6" fill="#8B5A2B"/>
      <rect x="950" y="624" width="600" height="236" fill="#A0693A"/>
      <rect x="976" y="650" width="250" height="184" rx="6" fill="#B67A45"/>
      <rect x="1274" y="650" width="250" height="184" rx="6" fill="#B67A45"/>
      <circle cx="1101" cy="742" r="9" fill="#F2C230"/><circle cx="1399" cy="742" r="9" fill="#F2C230"/>
    </g>
    <!-- müdürün elleri -->
    <g ${kontur}>
      <path d="M1150 600 Q1180 560 1214 572 L1232 600 Z" fill="#B5485B"/>
      <path d="M1350 600 Q1320 560 1286 572 L1268 600 Z" fill="#B5485B"/>
      <ellipse cx="1232" cy="598" rx="24" ry="14" fill="#F5C6A5"/>
      <ellipse cx="1268" cy="598" rx="24" ry="14" fill="#F5C6A5"/>
    </g>
    <!-- dosya yığını -->
    <g ${kontur}>
      <rect x="958" y="566" width="110" height="24" rx="3" fill="#4FA3E0"/>
      <rect x="966" y="544" width="104" height="22" rx="3" fill="#E63946"/>
      <rect x="954" y="522" width="108" height="22" rx="3" fill="#FFD34D"/>
      <rect x="968" y="504" width="96" height="18" rx="3" fill="#FFFBF1"/>
    </g>
    <!-- isim levhası -->
    <g ${kontur}>
      <path d="M1084 590 L1096 548 L1196 548 L1208 590 Z" fill="#2B2B2B"/>
      <text x="1146" y="579" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="24" fill="#F2C230" stroke="none">MÜDÜR</text>
    </g>
    <!-- kalemlik -->
    <g ${kontur}>
      <path d="M1424 520 L1428 504 M1440 520 L1452 490 M1456 522 L1462 498" stroke-width="7" stroke-linecap="round"/>
      <path d="M1428 504 L1428 498 M1452 490 L1454 484" stroke="#E63946" stroke-width="7" stroke-linecap="round"/>
      <rect x="1412" y="518" width="58" height="72" rx="6" fill="#3E8E7E"/>
    </g>
    <!-- masa bayrağı -->
    <g ${kontur}>
      <ellipse cx="1514" cy="588" rx="24" ry="8" fill="#555"/>
      <path d="M1514 588 V500" stroke-width="6"/>
      <rect x="1516" y="500" width="62" height="42" fill="#E30A17" stroke-width="4"/>
      <circle cx="1538" cy="521" r="12" fill="#fff" stroke="none"/>
      <circle cx="1542" cy="521" r="9.6" fill="#E30A17" stroke="none"/>
      <path d="M1555 521 l-7.6 2.5 l4.7 -6.5 l0 8 l-4.7 -6.5 Z" fill="#fff" stroke="none"/>
    </g>

    </g>

    <!-- Mert'in sandalyesi -->
    <g ${kontur}>
      <rect x="620" y="440" width="18" height="370" fill="#8B5A2B"/>
      <rect x="822" y="440" width="18" height="370" fill="#8B5A2B"/>
      <rect x="610" y="420" width="240" height="34" rx="10" fill="#A0693A"/>
      <rect x="616" y="684" width="228" height="26" rx="6" fill="#A0693A"/>
    </g>
    <!-- gizli sürpriz: sandalyeye kazınmış imza -->
    <g class="mb-izi tiklanir" id="mbIzi" role="button" tabindex="0" aria-label="Gizli imza">
      <rect x="796" y="682" width="50" height="30" fill="transparent"/>
      <text class="mb-yazi" x="821" y="704" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="16" fill="#6B4220">M.B.</text>
    </g>

    <!-- Mert (oturan) -->
    <g transform="translate(730,800) scale(1.15)"><g id="mertOturan" style="opacity:0">${mertOturan({ kiyafet: 'takim' })}</g></g>
    <!-- Mert (yürüyen) -->
    <g id="mertYuruKap" transform="translate(215,672) scale(.95)"><g id="mertYuru" style="opacity:0">${mertAyakta({ kiyafet: 'takim' })}</g></g>
  `;

  /* Atatürk fotoğrafı varsa göster */
  {
    const img = new Image();
    img.onload = () => { $('#portreResim').style.display = ''; $('#portreYer').style.display = 'none'; };
    img.src = 'assets/ataturk.jpg';
  }

  /* Mobilde sahneyi karakterlere odakla */
  function gorunumAyarla() {
    oda.setAttribute('viewBox', mobilMi() ? '540 70 1060 820' : '0 0 1600 900');
  }
  gorunumAyarla();
  addEventListener('resize', gorunumAyarla);

  /* ------------------------------------------------------------------
     2) KONUŞMA BALONLARI & YARDIMCILAR
     ------------------------------------------------------------------ */
  let akis = 0;
  const bekle = (ms, no) => new Promise((ok, red) => setTimeout(() => (no !== akis ? red(IPTAL) : ok()), ms));

  const balonMert = $('#konusmaMert'), balonMudur = $('#konusmaMudur');
  let hizliBitir = false;
  async function konus(balon, metin, no, hiz = 24) {
    const p = balon.querySelector('p');
    balon.classList.remove('bitti');
    balon.classList.add('acik');
    p.textContent = '';
    hizliBitir = false;
    for (let i = 0; i < metin.length; i += 2) {
      if (hizliBitir) { p.textContent = metin; break; }
      p.textContent = metin.slice(0, i + 2);
      await bekle(hiz, no);
    }
    balon.classList.add('bitti');
  }
  const sus = (balon) => balon.classList.remove('acik', 'bitti');
  [balonMert, balonMudur].forEach((b) => b.addEventListener('click', () => { hizliBitir = true; }));

  /* ------------------------------------------------------------------
     3) GİRİŞ AKIŞI: kapı → yürüyüş → tanışma → balonlar
     ------------------------------------------------------------------ */
  const kapi = $('#kapiKanat');
  kapi.style.transformBox = 'fill-box'; kapi.style.transformOrigin = 'left center';
  const kapiAc = () => kapi.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(.18)' }], { duration: 700, fill: 'forwards', easing: 'ease-out' });
  const kapiKapa = () => kapi.animate([{ transform: 'scaleX(.18)' }, { transform: 'scaleX(1)' }], { duration: 600, fill: 'forwards', easing: 'ease-in' });

  const yuruKap = $('#mertYuruKap'), yuru = $('#mertYuru'), oturan = $('#mertOturan');
  function yuru_(no) {
    const bas = { x: 215, y: 672, s: .95 }, son = { x: 730, y: 800, s: 1.15 };
    const sure = 2300, t0 = performance.now();
    let sonAdim = 0;
    return new Promise((ok, red) => {
      function adim(t) {
        if (no !== akis) return red(IPTAL);
        const p = Math.min(1, (t - t0) / sure);
        const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const x = bas.x + (son.x - bas.x) * e;
        const y = bas.y + (son.y - bas.y) * e - Math.abs(Math.sin(p * Math.PI * 7)) * 12;
        const s = bas.s + (son.s - bas.s) * e;
        yuruKap.setAttribute('transform', `translate(${x},${y}) scale(${s})`);
        if (t - sonAdim > 330 && p < 1) { Ses.cal('adim'); sonAdim = t; }
        p < 1 ? requestAnimationFrame(adim) : ok();
      }
      requestAnimationFrame(adim);
    });
  }

  async function giris() {
    const no = ++akis;
    const t = veri.tanitim;
    $('#baslangic').classList.add('gizli');
    $('#atlaDugme').hidden = false;
    $('#bastanDugme').hidden = true;
    try {
      Ses.cal('tik');
      await bekle(600, no);
      konus(balonMudur, t.mudurKapi, no).catch(() => {});
      await bekle(900, no);
      Ses.cal('kapi');
      kapiAc();
      await bekle(500, no);
      yuru.style.opacity = 1;
      await yuru_(no);
      sus(balonMudur);
      yuru.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
      oturan.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill: 'forwards' });
      kapiKapa();
      await bekle(500, no);
      await konus(balonMert, t.mert, no);
      await Promise.race([
        new Promise((ok) => balonMert.querySelector('.devam').addEventListener('click', ok, { once: true })),
        bekle(Math.max(4500, t.mert.length * 45), no)
      ]);
      if (no !== akis) return;
      sus(balonMert);
      await bekle(300, no);
      await konus(balonMudur, t.mudur, no);
      await bekle(1600, no);
      sonDurum(no);
    } catch (e) { if (e !== IPTAL) console.error(e); }
  }

  function sonDurum(no = ++akis) {
    $('#baslangic').classList.add('gizli');
    yuru.getAnimations().forEach((a) => a.cancel()); yuru.style.opacity = 0;
    oturan.getAnimations().forEach((a) => a.cancel()); oturan.style.opacity = 1;
    kapi.getAnimations().forEach((a) => a.cancel());
    sus(balonMert);
    balonMudur.querySelector('p').textContent = veri.tanitim.ipucu;
    balonMudur.classList.add('acik', 'bitti');
    balonlariGoster(no);
    $('#atlaDugme').hidden = true;
    $('#bastanDugme').hidden = false;
  }

  function bastan() {
    akis++;
    perdeKapat();
    document.querySelectorAll('.balon').forEach((b) => b.classList.remove('cikti'));
    sus(balonMert); sus(balonMudur);
    oturan.getAnimations().forEach((a) => a.cancel()); oturan.style.opacity = 0;
    yuru.getAnimations().forEach((a) => a.cancel()); yuru.style.opacity = 0;
    yuruKap.setAttribute('transform', 'translate(215,672) scale(.95)');
    $('#baslangic').classList.remove('gizli');
    $('#bastanDugme').hidden = true;
    $('#atlaDugme').hidden = false;
    $('#kapiCal').focus();
  }

  /* ------------------------------------------------------------------
     4) DÜŞÜNCE BALONLARI
     ------------------------------------------------------------------ */
  /* müdürün başı etrafında yay şeklinde yerler: [x%, y%, kuyruk] */
  const yerler = [[57.5, 31, 'k-sag'], [61, 11, 'k-sag'], [90, 11, 'k-sol'], [93, 31, 'k-sol'], [92, 51, 'k-sol'], [40, 12, 'k-sag'], [24, 12, 'k-sag']];
  const balonKap = $('#balonlar');
  balonKap.innerHTML = veri.basliklar.map((b, i) => {
    const [x, y, k] = yerler[i % yerler.length];
    return `<button type="button" class="balon ${k}" data-id="${b.id}" style="left:${x}%;top:${y}%;--gecikme:${(i * .4).toFixed(1)}s">
      <span class="ikon" aria-hidden="true">${b.ikon || '💭'}</span></button>`;
  }).join('');
  balonKap.querySelectorAll('.balon').forEach((el, i) => el.append(document.createTextNode(veri.basliklar[i].balon)));
  balonKap.addEventListener('click', (e) => {
    const b = e.target.closest('.balon');
    if (b) perdeAc(b.dataset.id);
  });

  async function balonlariGoster(no) {
    const hepsi = [...document.querySelectorAll('.balon')];
    for (const b of hepsi) {
      if (no !== akis) return;
      b.classList.add('cikti');
      Ses.cal('pop');
      await new Promise((r) => setTimeout(r, 180));
    }
  }

  /* ------------------------------------------------------------------
     5) PROJEKSİYON PERDESİ
     ------------------------------------------------------------------ */
  const perde = $('#perde'), perdeSvg = $('#perdeSvg'), sekmeler = $('#sekmeler'), kart = $('#bilgiKart');
  let sonOdak = null;
  const el = (etiket, sinif, metin) => { const e = document.createElement(etiket); if (sinif) e.className = sinif; if (metin != null) e.textContent = metin; return e; };

  function perdeAc(id) {
    const b = veri.basliklar.find((x) => x.id === id);
    if (!b) return;
    sonOdak = document.activeElement;
    $('#perdeBaslik').textContent = `${b.ikon || ''} ${b.balon}`.trim();
    sekmeler.innerHTML = '';
    const alt = b.altDallar || [];
    if (alt.length) {
      const sekmeEkle = (ad, fn, vurgulu) => {
        const s = el('button', 'sekme' + (vurgulu ? ' vurgulu' : ''), ad);
        s.type = 'button'; s.setAttribute('role', 'tab');
        s.addEventListener('click', () => { sekmeleriSec(s); fn(); });
        sekmeler.append(s);
        return s;
      };
      const genel = sekmeEkle('Genel', () => genelGoster(b));
      alt.forEach((a) => { a._sekme = sekmeEkle(a.baslik, () => altGoster(b, a), a.vurgulu); });
      sekmeleriSec(genel);
    }
    genelGoster(b);
    perde.classList.add('acik');
    $('#sahne').classList.add('perde-acik');
    perde.setAttribute('aria-hidden', 'false');
    Ses.cal('perde');
    setTimeout(() => $('#perdeKapat').focus({ preventScroll: true }), 600);
  }

  function sekmeleriSec(s) {
    sekmeler.querySelectorAll('.sekme').forEach((x) => x.setAttribute('aria-selected', String(x === s)));
  }

  function soruBalonu(b) {
    const s = el('p', 'soru');
    s.append(el('b', null, 'Müdür: '), document.createTextNode(`“${b.mudurSorusu || ''}”`));
    return s;
  }

  function genelGoster(b) {
    kart.innerHTML = '';
    kart.scrollTop = 0;
    if (b.mudurSorusu) kart.append(soruBalonu(b));
    if (b.ozet) kart.append(el('p', null, b.ozet));

    if (b.id === 'iletisim' || b.sahne === 'iletisim') {
      const k = veri.kisi;
      const e = el('a', 'iletisim-link'); e.href = `mailto:${k.eposta}`; e.append(el('span', null, '✉️'), el('span', null, k.eposta));
      const t = el('a', 'iletisim-link'); t.href = `tel:${k.telefon.replace(/\s/g, '')}`; t.append(el('span', null, '📞'), el('span', null, k.telefon));
      const c = el('p', 'iletisim-link'); c.append(el('span', null, '📍'), el('span', null, k.sehir));
      kart.append(e, t, c);
    }
    if (b.karne) {
      const ul = el('ul');
      b.karne.forEach((r) => ul.append(el('li', null, `${r.ders} — ${r.not}`)));
      kart.append(ul);
      if (b.ayrinti) kart.append(el('p', 'ek', b.ayrinti));
    }
    const alt = b.altDallar || [];
    if (alt.length) {
      const liste = el('div', 'alt-liste');
      alt.forEach((a) => {
        const d = el('button', null, `${a.vurgulu ? '❤️ ' : '▸ '}${a.baslik}`);
        d.type = 'button';
        d.addEventListener('click', () => { sekmeleriSec(a._sekme); altGoster(b, a); });
        liste.append(d);
      });
      kart.append(el('p', null, 'Ayrıntı için bir başlık seç:'), liste);
    }
    Sahneler.oynat(b.sahne, b, perdeSvg);
  }

  function altGoster(b, a) {
    kart.innerHTML = '';
    kart.scrollTop = 0;
    kart.append(el('h3', null, a.rol || a.baslik));
    if (a.kurum) kart.append(el('p', 'kurum', a.kurum));
    if (a.tarih) kart.append(el('span', 'tarih', a.tarih));
    if (a.aciklama) kart.append(el('p', null, a.aciklama));
    if (a.ekMetin) { const ek = el('p', 'ek'); ek.append(el('b', null, a.ekBaslik || ''), document.createTextNode(a.ekMetin)); kart.append(ek); }
    Sahneler.oynat(a.sahne, a, perdeSvg);
  }

  function perdeKapat() {
    if (!perde.classList.contains('acik')) return;
    perde.classList.remove('acik');
    $('#sahne').classList.remove('perde-acik');
    perde.setAttribute('aria-hidden', 'true');
    Sahneler.durdur();
    Ses.cal('perde');
    if (sonOdak && sonOdak.focus) sonOdak.focus({ preventScroll: true });
  }
  $('#perdeKapat').addEventListener('click', perdeKapat);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') perdeKapat(); });

  /* ------------------------------------------------------------------
     6) DÜĞMELER, SES, GİZLİ SÜRPRİZ
     ------------------------------------------------------------------ */
  $('#unvan').textContent = veri.kisi.unvan;
  $('.baslangic-kart h1').textContent = veri.kisi.ad;
  $('#kapiCal').addEventListener('click', giris);
  $('#atlaDugme').addEventListener('click', () => sonDurum());
  $('#bastanDugme').addEventListener('click', bastan);

  const sesDugme = $('#sesDugme');
  function sesYaz() {
    sesDugme.textContent = Ses.acik ? '🔊 Ses açık' : '🔇 Ses kapalı';
    sesDugme.setAttribute('aria-pressed', String(Ses.acik));
  }
  sesDugme.addEventListener('click', () => { Ses.ayarla(!Ses.acik); sesYaz(); Ses.cal('pop'); });
  sesYaz();

  /* M.B. — sandalyeye kazınmış imzayı bulan kazanır ✏️ */
  const surpriz = $('#surpriz');
  let surprizZaman;
  function surprizGoster() {
    surpriz.classList.add('goster');
    Ses.cal('ding');
    clearTimeout(surprizZaman);
    surprizZaman = setTimeout(() => surpriz.classList.remove('goster'), 3200);
  }
  const mb = $('#mbIzi');
  mb.addEventListener('click', surprizGoster);
  mb.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); surprizGoster(); } });
}
