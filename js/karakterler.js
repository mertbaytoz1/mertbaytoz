/* ==========================================================================
   KARAKTERLER  —  çizgi film figürlerinin SVG çizimleri
   Tasarım & kod: Mert Baytoz ✏️
   Her fonksiyon bir SVG metni döndürür. Ayaktaki figürlerin (0,0) noktası
   ayak hizasının ortasıdır; böylece sahnede "nerede duruyor" demek kolaylaşır.
   ========================================================================== */

const K = {
  kontur: '#1A1A1A',
  ten: '#F2B48A', tenGolge: '#E9A57A',
  sac: '#3B2418',
  sweat: '#F0DDBF', sweatGolge: '#D9C3A0',
  kot: '#3D5A80', ayakkabi: '#2B2B2B'
};

/* --- Mert'in kafası (merkez = yüzün ortası) ----------------------------- */
function mertKafa() {
  return `
  <ellipse cx="-47" cy="5" rx="9" ry="13" fill="${K.tenGolge}"/>
  <ellipse cx="47" cy="5" rx="9" ry="13" fill="${K.tenGolge}"/>
  <ellipse cx="0" cy="0" rx="47" ry="56" fill="${K.ten}"/>
  <path d="M-45 7 Q-44 59 0 59 Q44 59 45 7 Q40 41 0 45 Q-40 41 -45 7 Z" fill="${K.sac}" opacity="0.55" stroke="none"/>
  <path d="M-17 26 Q0 18 17 26 Q0 23 -17 26 Z" fill="${K.sac}" stroke-width="1.5"/>
  <path d="M-50 -3 Q-62 -57 -22 -67 Q0 -83 26 -69 Q64 -61 52 -3 Q48 -33 30 -39 Q8 -47 -12 -41 Q-36 -35 -50 -3 Z" fill="${K.sac}"/>
  <path d="M-12 -63 Q-2 -85 14 -69" fill="none" stroke="#5C3A28" stroke-width="2.5"/>
  <path d="M-31 -17 Q-18 -27 -5 -20" fill="none" stroke-width="6" stroke-linecap="round"/>
  <path d="M5 -20 Q18 -27 31 -17" fill="none" stroke-width="6" stroke-linecap="round"/>
  <g class="gozler">
    <ellipse cx="-18" cy="-2" rx="7" ry="8" fill="#fff" stroke-width="2.5"/>
    <ellipse cx="18" cy="-2" rx="7" ry="8" fill="#fff" stroke-width="2.5"/>
    <circle cx="-16" cy="-1" r="3.6" fill="${K.kontur}" stroke="none"/>
    <circle cx="20" cy="-1" r="3.6" fill="${K.kontur}" stroke="none"/>
  </g>
  <path d="M-2 3 Q-7 16 3 17" fill="none" stroke-width="2.5" stroke-linecap="round"/>
  <path class="agiz" d="M-13 32 Q0 43 13 32" fill="none" stroke-width="3" stroke-linecap="round"/>`;
}

/* Ek aksesuarlar ------------------------------------------------------- */
const kep = `
  <g class="kep">
    <path d="M-44 -62 L0 -84 L44 -62 L0 -42 Z" fill="#222"/>
    <rect x="-26" y="-60" width="52" height="16" fill="#222"/>
    <path d="M30 -64 L38 -30" stroke="#F2C230" stroke-width="3" fill="none"/>
    <circle cx="38" cy="-28" r="4" fill="#F2C230" stroke-width="1.5"/>
  </g>`;


/* --- Takım elbise üst gövde (iş görüşmesi kıyafeti) — M.B. --------------- */
const TAKIM = { ceket: '#2E3A59', ceketGolge: '#243050', pantolon: '#2E3A59', kravat: '#C0392B' };
function takimGovde(altY = 202) {
  return `<path d="M-70 ${altY} L-62 100 Q-55 74 0 71 Q55 74 62 100 L70 ${altY} Z" fill="${TAKIM.ceket}"/>
    <path d="M-24 74 L0 152 L24 74 Q0 68 -24 74 Z" fill="#fff"/>
    <path d="M-16 74 L-4 86 L-10 96 Z M16 74 L4 86 L10 96 Z" fill="#fff" stroke-width="2"/>
    <path d="M-6 86 L6 86 L9 132 L0 146 L-9 132 Z" fill="${TAKIM.kravat}" stroke-width="2.5"/>
    <path d="M-26 74 L-36 112 L-24 116 L-2 154" fill="none" stroke-width="3"/>
    <path d="M26 74 L36 112 L24 116 L2 154" fill="none" stroke-width="3"/>
    <circle cx="0" cy="170" r="4" fill="#1A1A1A" stroke="none"/><circle cx="0" cy="190" r="4" fill="#1A1A1A" stroke="none"/>
    <path d="M30 128 L50 128 L48 134 L32 134 Z" fill="#FFD34D" stroke-width="1.5"/>
    <path d="M32 128 L36 120 L40 128 L44 121 L48 128" fill="#FFD34D" stroke-width="1.5"/>`;
}
const manset = (x, y) => `<rect x="${x - 10}" y="${y - 16}" width="20" height="8" rx="2" fill="#fff" stroke-width="2"/>`;

/* --- Mert ayakta -------------------------------------------------------
   secenek: { kiyafet: 'normal'|'takim'|'cubbe'|'atki'|'onluk', kol: 'normal'|'salla'|'tepsi'|'kagit', kep:true }
   Sağ kol (izleyiciye göre sağ) ayrı bir grup: .kolB — animasyonla sallanabilir. */
function mertAyakta(s = {}) {
  const kiy = s.kiyafet || 'normal';
  const takim = kiy === 'takim';
  const ust = kiy === 'cubbe' ? '#262338' : takim ? TAKIM.ceket : K.sweat;
  const alt = takim ? TAKIM.pantolon : K.kot;
  let govde = `
    <rect x="-15" y="52" width="30" height="24" fill="${K.ten}"/>
    <path d="M-58 200 L-54 318 L-10 318 L-4 232 L4 232 L10 318 L54 318 L58 200 Z" fill="${alt}"/>
    <ellipse cx="-32" cy="324" rx="26" ry="10" fill="${K.ayakkabi}"/>
    <ellipse cx="32" cy="324" rx="26" ry="10" fill="${K.ayakkabi}"/>
    <g class="kolA"><path d="M-60 96 L-84 192 L-66 197 L-46 112 Z" fill="${ust}"/>${takim ? manset(-75, 200) : ''}<circle cx="-76" cy="201" r="11" fill="${K.ten}"/></g>`;
  if (takim) {
    govde += takimGovde(202);
  } else if (kiy === 'cubbe') {
    govde += `<path d="M-66 100 Q-58 74 0 70 Q58 74 66 100 L82 292 L-82 292 Z" fill="${ust}"/>
      <path d="M-22 74 L0 140 L22 74" fill="#7A1F2B"/>
      <path d="M0 140 L0 290" fill="none" stroke-width="2"/>`;
  } else {
    govde += `<path d="M-70 202 L-62 100 Q-55 74 0 71 Q55 74 62 100 L70 202 Z" fill="${ust}"/>
      <path d="M-20 75 Q0 92 20 75" fill="none"/>
      <text x="0" y="160" text-anchor="middle" font-size="26" font-weight="800" fill="#B39770" stroke="none" font-family="Baloo 2, sans-serif">T S</text>`;
  }
  if (kiy === 'onluk') {
    govde += `<path d="M-40 110 L40 110 L48 250 L-48 250 Z" fill="#3E8E7E"/>
      <path d="M-40 110 L-24 76 M40 110 L24 76" fill="none" stroke-width="3"/>
      <rect x="-20" y="150" width="40" height="28" rx="4" fill="#2F6F62"/>`;
  }
  if (kiy === 'atki') {
    govde += `<path d="M-36 70 Q0 96 36 70 L38 88 Q0 112 -38 88 Z" fill="#D7263D"/>
      <path d="M18 92 L30 168 L12 170 L4 98 Z" fill="#D7263D"/>
      <path d="M14 150 L28 148 M16 160 L29 158" fill="none" stroke="#fff" stroke-width="2.5"/>`;
  }
  /* sağ kol */
  const kol = s.kol || 'normal';
  let kolB;
  if (kol === 'tepsi') {
    kolB = `<path d="M60 96 L96 150 L84 162 L48 112 Z" fill="${ust}"/>
      <circle cx="94" cy="158" r="11" fill="${K.ten}"/>
      <ellipse cx="110" cy="146" rx="46" ry="8" fill="#C9CED6"/>
      <rect x="92" y="114" width="16" height="30" rx="3" fill="#F2F2F2"/>
      <rect x="116" y="120" width="14" height="24" rx="3" fill="#E9B44C"/>`;
  } else {
    kolB = `<path d="M60 96 L84 192 L66 197 L46 112 Z" fill="${ust}"/>${takim ? manset(75, 200) : ''}<circle cx="76" cy="201" r="11" fill="${K.ten}"/>`;
  }
  const sallaSinif = kol === 'salla' ? ' salla' : '';
  return `<g stroke="${K.kontur}" stroke-width="3.5" stroke-linejoin="round">
    <g transform="translate(0,-334)">
      ${govde}
      <g class="kolB${sallaSinif}">${kolB}</g>
      <g transform="translate(0,0)">${mertKafa()}${s.kep ? kep : ''}</g>
    </g></g>`;
}

/* --- Mert oturuyor (sandalyede / yerde) --------------------------------- */
function mertOturan(s = {}) {
  const takim = s.kiyafet === 'takim';
  const ust = takim ? TAKIM.ceket : K.sweat;
  const altR = takim ? TAKIM.pantolon : K.kot;
  const yer = s.yerde; /* bağdaş kurmuş */
  const bacak = yer
    ? `<path d="M-60 200 Q-96 236 -66 262 L66 262 Q96 236 60 200 Z" fill="${altR}"/>
       <path d="M-70 250 Q0 230 70 250" fill="none"/>
       <ellipse cx="-30" cy="262" rx="22" ry="9" fill="${K.ayakkabi}"/><ellipse cx="30" cy="262" rx="22" ry="9" fill="${K.ayakkabi}"/>`
    : `<path d="M-58 200 L-60 252 L-8 252 L-4 226 L4 226 L8 252 L60 252 L58 200 Z" fill="${altR}"/>
       <rect x="-56" y="250" width="44" height="78" fill="${altR}"/>
       <rect x="12" y="250" width="44" height="78" fill="${altR}"/>
       <ellipse cx="-36" cy="332" rx="28" ry="10" fill="${K.ayakkabi}"/><ellipse cx="36" cy="332" rx="28" ry="10" fill="${K.ayakkabi}"/>`;
  const ofset = yer ? -272 : -342;
  return `<g stroke="${K.kontur}" stroke-width="3.5" stroke-linejoin="round">
    <g transform="translate(0,${ofset})">
      <rect x="-15" y="52" width="30" height="24" fill="${K.ten}"/>
      ${bacak}
      ${takim ? takimGovde(210) : `<path d="M-70 210 L-62 100 Q-55 74 0 71 Q55 74 62 100 L70 210 Z" fill="${ust}"/>
      <path d="M-20 75 Q0 92 20 75" fill="none"/>
      <text x="0" y="160" text-anchor="middle" font-size="26" font-weight="800" fill="#B39770" stroke="none" font-family="Baloo 2, sans-serif">T S</text>`}
      <g class="kolA"><path d="M-60 96 L-80 190 L-62 196 L-44 112 Z" fill="${ust}"/>${takim ? manset(-68, 200) : ''}<circle cx="-66" cy="202" r="11" fill="${K.ten}"/></g>
      <g class="kolB"><path d="M60 96 L80 190 L62 196 L44 112 Z" fill="${ust}"/>${takim ? manset(68, 200) : ''}<circle cx="66" cy="202" r="11" fill="${K.ten}"/></g>
      ${mertKafa()}
    </g></g>`;
}

/* --- Müdür hanım (oturan, masa arkasında; merkez = yüz ortası) ---------- */
function mudurCiz() {
  const sac = '#6B5B53', sacAcik = '#9C8C84';
  return `<g stroke="${K.kontur}" stroke-width="4" stroke-linejoin="round">
    <!-- gövde & hırka -->
    <path d="M-124 250 L-116 150 Q-108 112 -40 106 L40 106 Q108 112 116 150 L124 250 Z" fill="#B5485B"/>
    <path d="M-40 112 L0 200 L40 112 Q0 100 -40 112 Z" fill="#FFF4E0"/>
    <path d="M-40 112 L-8 250 M40 112 L8 250" fill="none" stroke-width="3"/>
    <circle cx="-14" cy="170" r="5" fill="#F2C230" stroke-width="2"/><circle cx="-10" cy="210" r="5" fill="#F2C230" stroke-width="2"/>
    <rect x="-16" y="70" width="32" height="40" fill="#F5C6A5"/>
    <!-- topuz -->
    <circle cx="0" cy="-92" r="34" fill="${sac}"/>
    <path d="M-18 -104 Q0 -120 18 -102" fill="none" stroke="${sacAcik}" stroke-width="3"/>
    <!-- kulaklar & küpeler -->
    <ellipse cx="-58" cy="6" rx="10" ry="15" fill="#EDB592"/><ellipse cx="58" cy="6" rx="10" ry="15" fill="#EDB592"/>
    <circle cx="-60" cy="26" r="5" fill="#7FD1E8" stroke-width="2"/><circle cx="60" cy="26" r="5" fill="#7FD1E8" stroke-width="2"/>
    <!-- yüz -->
    <ellipse cx="0" cy="0" rx="57" ry="64" fill="#F5C6A5"/>
    <!-- saç -->
    <path d="M-62 10 Q-70 -66 0 -70 Q70 -66 62 10 Q58 -30 30 -40 Q0 -28 -6 -48 Q-20 -30 -40 -36 Q-60 -26 -62 10 Z" fill="${sac}"/>
    <path d="M24 -56 Q40 -46 48 -26" fill="none" stroke="${sacAcik}" stroke-width="3"/>
    <!-- kaşlar -->
    <path d="M-36 -22 Q-24 -30 -10 -24" fill="none" stroke-width="4" stroke-linecap="round"/>
    <path d="M10 -24 Q24 -30 36 -22" fill="none" stroke-width="4" stroke-linecap="round"/>
    <!-- gözler (gülen) -->
    <g class="m-gozler">
      <path d="M-34 -4 Q-23 -14 -12 -4" fill="none" stroke-width="4" stroke-linecap="round"/>
      <path d="M12 -4 Q23 -14 34 -4" fill="none" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- gözlük (burnun ucunda) -->
    <circle cx="-22" cy="14" r="15" fill="#E8F6FF" fill-opacity="0.35" stroke-width="3"/>
    <circle cx="22" cy="14" r="15" fill="#E8F6FF" fill-opacity="0.35" stroke-width="3"/>
    <path d="M-7 12 Q0 7 7 12" fill="none" stroke-width="3"/>
    <!-- gözlük zinciri -->
    <path d="M-37 16 Q-62 70 -30 110 M37 16 Q62 70 30 110" fill="none" stroke="#D9A227" stroke-width="2.5" stroke-dasharray="3 4"/>
    <!-- burun, yanak, ağız -->
    <path d="M0 18 Q-5 30 4 31" fill="none" stroke-width="3" stroke-linecap="round"/>
    <circle cx="-36" cy="32" r="9" fill="#F08A8A" opacity="0.45" stroke="none"/>
    <circle cx="36" cy="32" r="9" fill="#F08A8A" opacity="0.45" stroke="none"/>
    <path class="m-agiz" d="M-18 40 Q0 56 18 40 Q0 48 -18 40 Z" fill="#B23A48" stroke-width="3"/>
  </g>`;
}

/* --- Çocuk (ayakta, (0,0) = ayaklar) -------------------------------------
   s: { ten, sac, ust, kiz, uzgun, kart(renk) } */
function cocukCiz(s = {}) {
  const ten = s.ten || '#F2C29C', sac = s.sac || '#4A2E1F', ust = s.ust || '#4FA3E0';
  const sacSekli = s.kiz
    ? `<path d="M-40 -6 Q-46 -54 0 -56 Q46 -54 40 -6 Q36 -30 0 -32 Q-36 -30 -40 -6 Z" fill="${sac}"/>
       <circle cx="-42" cy="-30" r="12" fill="${sac}"/><circle cx="42" cy="-30" r="12" fill="${sac}"/>`
    : `<path d="M-38 -10 Q-44 -56 0 -54 Q44 -56 38 -10 Q30 -34 0 -36 Q-30 -34 -38 -10 Z" fill="${sac}"/>`;
  const agiz = s.uzgun ? 'M-9 20 Q0 13 9 20' : 'M-10 14 Q0 24 10 14';
  const kart = s.kart ? `<rect class="kart" x="22" y="-150" width="40" height="32" rx="3" fill="${s.kart}" stroke-width="2.5"/>` : '';
  return `<g stroke="${K.kontur}" stroke-width="3" stroke-linejoin="round">
    <path d="M-26 -60 L-22 0 L-4 0 L-2 -30 L2 -30 L4 0 L22 0 L26 -60 Z" fill="#3B4A6B"/>
    <ellipse cx="-14" cy="2" rx="13" ry="6" fill="#333"/><ellipse cx="14" cy="2" rx="13" ry="6" fill="#333"/>
    <path d="M-34 -58 L-30 -120 Q0 -132 30 -120 L34 -58 Z" fill="${ust}"/>
    <g class="c-kolA"><path d="M-30 -118 L-44 -70 L-34 -66 L-22 -108 Z" fill="${ust}"/><circle cx="-40" cy="-64" r="7" fill="${ten}"/></g>
    <g class="c-kolB"><path d="M30 -118 L44 -70 L34 -66 L22 -108 Z" fill="${ust}"/><circle cx="40" cy="-64" r="7" fill="${ten}"/></g>
    ${kart}
    <g transform="translate(0,-162)">
      <ellipse cx="0" cy="0" rx="36" ry="38" fill="${ten}"/>
      ${sacSekli}
      <circle cx="-13" cy="0" r="4" fill="${K.kontur}" stroke="none"/><circle cx="13" cy="0" r="4" fill="${K.kontur}" stroke="none"/>
      <circle cx="-22" cy="12" r="6" fill="#F08A8A" opacity="0.45" stroke="none"/><circle cx="22" cy="12" r="6" fill="#F08A8A" opacity="0.45" stroke="none"/>
      <path class="c-agiz" d="${agiz}" fill="none" stroke-width="3" stroke-linecap="round"/>
      ${s.uzgun ? '<path class="gozyasi" d="M-14 8 Q-17 16 -14 18 Q-11 16 -14 8 Z" fill="#7FD1E8" stroke-width="1.5"/>' : ''}
    </g>
  </g>`;
}

/* --- Küçük yardımcı çizimler ------------------------------------------ */
function ucakCiz(renk = '#E63946') {
  return `<g stroke="${K.kontur}" stroke-width="2.5" stroke-linejoin="round">
    <path d="M-30 0 Q-28 -8 20 -7 Q34 -6 36 0 Q34 6 20 7 Q-28 8 -30 0 Z" fill="#fff"/>
    <path d="M-4 -6 L-16 -30 L-6 -30 L12 -6 Z" fill="${renk}"/>
    <path d="M-4 6 L-16 30 L-6 30 L12 6 Z" fill="${renk}"/>
    <path d="M-30 0 L-38 -14 L-30 -14 L-22 -4 Z" fill="${renk}"/>
    <circle cx="22" cy="-1" r="2.5" fill="#7FD1E8" stroke-width="1"/>
  </g>`;
}

function kalpCiz(renk = '#E63946', boy = 1) {
  return `<path transform="scale(${boy})" d="M0 10 C-18 -4 -14 -18 -4 -18 C0 -18 0 -14 0 -12 C0 -14 0 -18 4 -18 C14 -18 18 -4 0 10 Z" fill="${renk}" stroke="${K.kontur}" stroke-width="2"/>`;
}

function igneCiz(renk = '#E63946') {
  return `<g stroke="${K.kontur}" stroke-width="2.5"><path d="M0 0 L-9 -24 A12 12 0 1 1 9 -24 Z" fill="${renk}"/><circle cx="0" cy="-30" r="4.5" fill="#fff"/></g>`;
}
