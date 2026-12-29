(function () {
  const svg = (body, vb = "0 0 1600 900") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="xMidYMax slice">${body}</svg>`;

  const sky = (top, bot, id) =>
    `<defs>
      <linearGradient id="${id || "sky"}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a3a4c"/><stop offset="1" stop-color="#071018"/></linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2e22"/><stop offset="1" stop-color="#1a140e"/></linearGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="8"/></filter>
    </defs>
    <rect width="1600" height="900" fill="url(#${id || "sky"})"/>`;

  const stars = () =>
    [[120,90],[260,140],[410,70],[640,120],[880,60],[1040,150],[1290,80],[1480,130],[200,200],[760,180]]
      .map(([x,y],i) => `<circle cx="${x}" cy="${y}" r="${i%3===0?1.8:1.1}" fill="#f4efe4" opacity="${0.45+(i%4)*0.12}"/>`).join("");

  const pier = (y = 560) =>
    `<rect x="0" y="${y}" width="1600" height="${900 - y}" fill="url(#sea)"/>
     <path d="M0 ${y + 40} Q 200 ${y + 28} 400 ${y + 46} T 800 ${y + 38} T 1200 ${y + 50} T 1600 ${y + 36}" fill="none" stroke="#8eb4c8" stroke-width="2" opacity=".18"/>
     <rect x="0" y="${y - 22}" width="1600" height="34" fill="url(#wood)"/>
     <rect x="0" y="${y - 26}" width="1600" height="6" fill="#5a4632" opacity=".7"/>
     ${[70, 250, 460, 700, 980, 1240, 1460].map((x, i) => `<rect x="${x}" y="${y + 12}" width="16" height="${180 + (i % 3) * 30}" fill="#14110e"/><rect x="${x - 8}" y="${y + 8}" width="32" height="10" fill="#2a2218"/>`).join("")}
     <rect x="0" y="${y - 70}" width="1600" height="8" fill="#2c241c" opacity=".0"/>`;

  const lamp = (x, y) =>
    `<rect x="${x}" y="${y}" width="5" height="92" fill="#2c2822"/>
     <rect x="${x - 10}" y="${y - 8}" width="26" height="16" fill="#3a3328"/>
     <circle cx="${x + 2}" cy="${y}" r="14" fill="#f0c878" opacity=".9"/>
     <circle cx="${x + 2}" cy="${y + 8}" r="54" fill="#e0b15a" opacity=".10"/>`;

  const rope = (y) =>
    `<path d="M40 ${y} Q 400 ${y + 28} 800 ${y} T 1560 ${y + 8}" fill="none" stroke="#d7c7a4" stroke-width="3" opacity=".55"/>`;

  window.ART = {
    title: svg(`${sky("#1d3d52", "#0c1c28")}${stars()}
      <circle cx="1040" cy="168" r="58" fill="#efe2c0" opacity=".92"/>
      <circle cx="1040" cy="168" r="100" fill="#efe2c0" opacity=".12"/>
      ${pier(620)}
      <path d="M520 620 L680 430 L1120 430 L1240 620 Z" fill="#1c2c36"/>
      <path d="M680 430 L740 382 L1060 382 L1120 430 Z" fill="#2a404c"/>
      <rect x="740" y="468" width="250" height="78" fill="#142430"/>
      <rect x="768" y="490" width="42" height="32" fill="#e0b15a" opacity=".75"/>
      <rect x="830" y="490" width="42" height="32" fill="#e0b15a" opacity=".55"/>
      <rect x="892" y="490" width="42" height="32" fill="#e0b15a" opacity=".4"/>
      <rect x="700" y="400" width="8" height="130" fill="#3a3228"/>
      ${lamp(430, 500)}${lamp(700, 500)}${lamp(1080, 500)}
      <text x="470" y="150" fill="#e0b15a" font-size="22" font-family="serif" letter-spacing="7">SAILING 1147</text>`),
    black: svg(`<rect width="1600" height="900" fill="#05080c"/>
      <rect x="0" y="0" width="1600" height="900" fill="#05080c"/>`),
    office: svg(`${sky("#152433", "#0c1820")}
      <rect x="0" y="640" width="1600" height="260" fill="#1c1612"/>
      <rect x="0" y="620" width="1600" height="24" fill="#2a2218"/>
      <rect x="140" y="120" width="620" height="420" fill="#0e1a24" stroke="#4a5c6a" stroke-width="8"/>
      <rect x="170" y="150" width="560" height="360" fill="#132433"/>
      <path d="M170 360 L730 300" stroke="#8eb4c8" stroke-width="1" opacity=".25"/>
      <rect x="210" y="200" width="160" height="12" fill="#e0b15a" opacity=".4"/>
      <rect x="210" y="232" width="280" height="8" fill="#8aa0b0" opacity=".28"/>
      <rect x="860" y="430" width="520" height="210" fill="#2a2018"/>
      <rect x="900" y="390" width="180" height="40" fill="#3a2c20"/>
      <rect x="1120" y="250" width="90" height="140" fill="#243038"/>
      <rect x="1140" y="270" width="50" height="8" fill="#e0b15a" opacity=".5"/>
      <rect x="980" y="470" width="220" height="12" fill="#d7c7a4" opacity=".25"/>
      ${lamp(1420, 210)}`),
    bakery: svg(`${sky("#2a2218", "#120e0b")}
      <rect width="1600" height="900" fill="#1a140f"/>
      <rect x="0" y="0" width="1600" height="560" fill="#261c14"/>
      <rect x="80" y="70" width="760" height="390" fill="#0e1a22" stroke="#3a3028" stroke-width="10"/>
      <rect x="120" y="120" width="220" height="280" fill="#1a3344"/>
      <rect x="370" y="120" width="200" height="280" fill="#173040"/>
      <rect x="600" y="120" width="190" height="280" fill="#1a3344"/>
      <rect x="900" y="300" width="560" height="280" fill="#3a2a1c"/>
      <rect x="940" y="250" width="200" height="70" fill="#c4a066"/>
      <ellipse cx="1280" cy="250" rx="70" ry="28" fill="#e0b15a" opacity=".8"/>
      <rect x="1180" y="360" width="220" height="18" fill="#e8d7b0" opacity=".35"/>
      <rect x="0" y="700" width="1600" height="200" fill="#120e0b"/>
      <rect x="80" y="640" width="520" height="18" fill="#5a4030"/>`),
    dispatch: svg(`${sky("#101820", "#0a1016")}
      <rect y="660" width="1600" height="240" fill="#16120e"/>
      <rect x="160" y="120" width="1280" height="500" fill="#0d151c" stroke="#31404c" stroke-width="8"/>
      <rect x="210" y="170" width="300" height="200" fill="#13202a"/>
      <rect x="540" y="170" width="300" height="200" fill="#13202a"/>
      <rect x="870" y="170" width="500" height="200" fill="#101c26"/>
      <rect x="900" y="200" width="180" height="10" fill="#e0b15a" opacity=".35"/>
      <rect x="900" y="230" width="260" height="8" fill="#8aa0b0" opacity=".25"/>
      <rect x="250" y="430" width="980" height="16" fill="#e0b15a" opacity=".22"/>
      <circle cx="1288" cy="470" r="34" fill="#1a2420" stroke="#7dcea0" stroke-width="3"/>
      <line x1="1288" y1="470" x2="1288" y2="446" stroke="#d7efe4" stroke-width="2"/>
      <rect x="300" y="500" width="160" height="90" fill="#241c16"/>
      <rect x="500" y="520" width="420" height="10" fill="#cfc6b4" opacity=".3"/>`),
    booth: svg(`${sky("#121018", "#09080c")}
      <rect width="1600" height="900" fill="#100e14"/>
      <rect x="180" y="60" width="1240" height="680" fill="#1a1620" stroke="#3a3344" stroke-width="8"/>
      <rect x="240" y="120" width="460" height="280" fill="#0c1420"/>
      <rect x="270" y="150" width="180" height="100" fill="#163044" opacity=".8"/>
      <rect x="780" y="140" width="540" height="70" fill="#241c28"/>
      <rect x="800" y="160" width="120" height="12" fill="#e07a6a" opacity=".7"/>
      <rect x="940" y="160" width="80" height="12" fill="#e0b15a" opacity=".45"/>
      <circle cx="860" cy="430" r="58" fill="#2a2430" stroke="#6a6070" stroke-width="4"/>
      <rect x="980" y="400" width="220" height="18" fill="#e0b15a" opacity=".45"/>
      <rect x="980" y="440" width="160" height="12" fill="#8aa0b0" opacity=".3"/>
      <rect x="700" y="540" width="240" height="100" fill="#2a241c"/>
      <rect x="740" y="560" width="160" height="14" fill="#d7c7a4" opacity=".3"/>`),
    pier_dusk: svg(`${sky("#3a4a5c", "#c48a62")}${pier(590)}${lamp(280, 480)}${lamp(860, 480)}${rope(500)}
      <rect x="1080" y="430" width="300" height="160" fill="#1a2228"/>
      <rect x="1148" y="478" width="54" height="112" fill="#0c1014"/>
      <rect x="1220" y="500" width="28" height="18" fill="#e0b15a" opacity=".3"/>
      <circle cx="1320" cy="210" r="36" fill="#f0c090" opacity=".55"/>`),
    pier_night: svg(`${sky("#0b1824", "#071018")}${stars()}${pier(590)}${lamp(260, 480)}${lamp(820, 480)}${lamp(1240, 480)}${rope(500)}
      <rect x="1060" y="424" width="310" height="166" fill="#12181e"/>
      <rect x="1136" y="476" width="56" height="114" fill="#0a0e12"/>
      <circle cx="1164" cy="530" r="5" fill="#8a8070"/>
      <path d="M200 590 Q 500 560 820 600 T 1500 575" fill="none" stroke="#9ec0d0" stroke-width="2" opacity=".12"/>`),
    window: svg(`${sky("#14202a", "#0c141a")}
      <rect y="690" width="1600" height="210" fill="#1a1612"/>
      <rect x="420" y="150" width="760" height="540" fill="#1c1814" stroke="#5a4632" stroke-width="10"/>
      <rect x="480" y="200" width="640" height="250" fill="#0e1c28"/>
      <rect x="520" y="230" width="160" height="180" fill="#163044" opacity=".55"/>
      <rect x="700" y="500" width="220" height="22" fill="#e0b15a" opacity=".4"/>
      <rect x="560" y="545" width="90" height="70" fill="#2a3034"/>
      <circle cx="605" cy="575" r="8" fill="#8a8070"/>
      <text x="545" y="340" fill="#d7c7a4" font-size="42" font-family="serif">TICKETS</text>
      <rect x="980" y="250" width="90" height="120" fill="#d7c7a4" opacity=".15"/>`),
    library: svg(`${sky("#1a1814", "#100e0c")}
      <rect width="1600" height="900" fill="#16130f"/>
      ${[70, 190, 310, 430].map((x) => `<rect x="${x}" y="70" width="86" height="760" fill="#2a2218"/><rect x="${x + 8}" y="110" width="70" height="18" fill="#6a5438"/><rect x="${x + 8}" y="180" width="70" height="18" fill="#5a4630"/><rect x="${x + 8}" y="250" width="70" height="18" fill="#6a5438"/>`).join("")}
      <rect x="1080" y="160" width="400" height="560" fill="#0e1a22"/>
      <rect x="1120" y="210" width="140" height="200" fill="#1a3344" opacity=".7"/>
      <rect x="680" y="560" width="320" height="170" fill="#3a2c20"/>
      <rect x="720" y="590" width="160" height="10" fill="#d7c7a4" opacity=".3"/>`),
    ferry: svg(`${sky("#102030", "#0a141c")}${stars()}${pier(710)}
      <path d="M240 710 L400 400 L1200 400 L1360 710 Z" fill="#1c2830"/>
      <path d="M400 400 L500 340 L1100 340 L1200 400 Z" fill="#24343c"/>
      <rect x="470" y="455" width="560" height="100" fill="#0e1820"/>
      <rect x="530" y="485" width="64" height="40" fill="#e0b15a" opacity=".4"/>
      <rect x="640" y="485" width="64" height="40" fill="#e0b15a" opacity=".28"/>
      <rect x="750" y="485" width="64" height="40" fill="#e0b15a" opacity=".18"/>
      <rect x="860" y="485" width="64" height="40" fill="#e0b15a" opacity=".12"/>
      <rect x="980" y="300" width="10" height="100" fill="#2a241c"/>
      <rect x="300" y="690" width="1000" height="10" fill="#3a2e22"/>`),
    store: svg(`${sky("#0b1824", "#071018")}${stars()}${pier(620)}
      <rect x="1048" y="318" width="268" height="302" fill="#161c20" stroke="#3a444c" stroke-width="6"/>
      <rect x="1088" y="390" width="188" height="230" fill="#10161a"/>
      <circle cx="1248" cy="510" r="8" fill="#8a8070"/>
      <rect x="1218" y="468" width="28" height="40" fill="none" stroke="#b0a48a" stroke-width="4"/>
      <text x="1096" y="368" fill="#8aa0b0" font-size="22" font-family="serif" letter-spacing="3">COLD STORE</text>
      ${lamp(980, 500)}
      <rect x="1120" y="470" width="28" height="48" fill="#2a3338"/>`),
    store_in: svg(`<rect width="1600" height="900" fill="#0b0d10"/>
      <rect x="180" y="40" width="1240" height="820" fill="#14181c"/>
      <rect x="220" y="80" width="1160" height="740" fill="#171c20"/>
      <rect x="0" y="760" width="1600" height="140" fill="#090b0d"/>
      <path d="M260 140 L260 760" stroke="#2a3338" stroke-width="2"/>
      <path d="M1320 140 L1320 760" stroke="#2a3338" stroke-width="2"/>
      <rect x="250" y="120" width="18" height="640" fill="#1a2228"/>
      <rect x="700" y="200" width="200" height="560" fill="#10161a" stroke="#3a444c" stroke-width="5"/>
      <circle cx="870" cy="470" r="8" fill="#8a8070"/>
      <text x="640" y="430" fill="#cfc6b4" font-size="34" font-family="serif" opacity=".18">23:41</text>
      <ellipse cx="800" cy="780" rx="220" ry="18" fill="#000" opacity=".35"/>`),
    memorial: svg(`${sky("#0a1420", "#071018")}${stars()}${pier(650)}${rope(540)}
      <rect x="748" y="250" width="28" height="400" fill="#2a241c"/>
      <circle cx="762" cy="236" r="52" fill="none" stroke="#e0b15a" stroke-width="8"/>
      <circle cx="762" cy="236" r="16" fill="#e0b15a"/>
      <path d="M762 288 Q 790 360 770 430" fill="none" stroke="#d7c7a4" stroke-width="3"/>
      ${lamp(400, 510)}${lamp(1120, 510)}
      <rect x="200" y="700" width="80" height="18" fill="#d7c7a4" opacity=".2"/>
      <rect x="300" y="700" width="80" height="18" fill="#d7c7a4" opacity=".16"/>`),
    under: svg(`${sky("#081018", "#05080c")}
      <rect y="0" width="1600" height="300" fill="#1a1612"/>
      <rect y="40" width="1600" height="18" fill="#2a2218"/>
      <rect y="300" width="1600" height="600" fill="#071018"/>
      <rect x="180" y="300" width="28" height="420" fill="#12100c"/>
      <rect x="760" y="300" width="28" height="480" fill="#12100c"/>
      <rect x="1280" y="300" width="28" height="400" fill="#12100c"/>
      <path d="M0 620 Q 400 590 800 640 T 1600 610" fill="none" stroke="#8eb4c8" stroke-width="2" opacity=".2"/>
      <rect x="980" y="520" width="70" height="160" fill="#1a1612" opacity=".8"/>`),
    clinic: svg(`${sky("#1a2228", "#10161a")}
      <rect y="640" width="1600" height="260" fill="#d8d2c6"/>
      <rect x="200" y="160" width="1200" height="480" fill="#e7e1d6"/>
      <rect x="280" y="240" width="300" height="200" fill="#9bb0bc"/>
      <rect x="980" y="300" width="280" height="340" fill="#cfc6b8"/>`),
    cg_stub: svg(`${sky("#1a140f", "#100c0a")}
      <rect x="500" y="180" width="600" height="500" fill="#e7d7b4"/>
      <rect x="500" y="180" width="600" height="54" fill="#c45a42"/>
      <text x="528" y="216" fill="#f4efe4" font-size="22" font-family="serif" letter-spacing="3">PIKE LINE</text>
      <text x="540" y="340" fill="#2a2118" font-size="72" font-family="serif">1147</text>
      <text x="540" y="400" fill="#2a2118" font-size="26" font-family="serif">MARROW STAR · 11:47</text>
      <rect x="900" y="300" width="140" height="140" fill="none" stroke="#8a7058" stroke-width="3" stroke-dasharray="8 8"/>
      <text x="540" y="500" fill="#6a5844" font-size="26" font-family="serif">UNPUNCHED</text>`),
    cg_log: svg(`${sky("#12180f", "#0c100c")}
      <rect x="500" y="80" width="600" height="700" fill="#efe6d2"/>
      <rect x="500" y="80" width="22" height="700" fill="#e2d3b4"/>
      <text x="548" y="160" fill="#2a241c" font-size="26" font-family="serif">DISPATCH LOG · 14 NOV</text>
      <line x1="548" y1="188" x2="1040" y2="188" stroke="#c8b89a"/>
      <text x="548" y="270" fill="#2a241c" font-size="28" font-family="serif">23:47  SAILED  1147</text>
      <text x="548" y="350" fill="#8a3a32" font-size="28" font-family="serif">23:41</text>
      <text x="548" y="440" fill="#2a241c" font-size="26" font-family="serif">WARD, ELI  ABOARD</text>
      <text x="548" y="520" fill="#6a5844" font-size="22" font-family="serif">ink over pencil</text>`),
    cg_scratch: svg(`<rect width="1600" height="900" fill="#14181c"/>
      <rect x="520" y="70" width="560" height="720" fill="#1c2228"/>
      <path d="M580 180 H1000" stroke="#2a3338"/>
      <text x="600" y="420" fill="#d8d0c0" font-size="92" font-family="serif">23:41</text>
      <path d="M620 460 Q 720 482 900 458" fill="none" stroke="#8a8478" stroke-width="2" opacity=".5"/>`),
    cg_bell: svg(`${sky("#0a1420", "#071018")}${pier(690)}
      <circle cx="800" cy="270" r="96" fill="none" stroke="#e0b15a" stroke-width="10"/>
      <circle cx="800" cy="270" r="30" fill="#e0b15a"/>
      <path d="M800 366 Q 830 450 808 530" fill="none" stroke="#d7c7a4" stroke-width="4"/>
      <text x="700" y="500" fill="#e7e1d6" font-size="40" font-family="serif">11:47</text>`),
    cg_bell_true: svg(`${sky("#0a1420", "#071018")}${pier(690)}
      <circle cx="800" cy="270" r="96" fill="none" stroke="#e0b15a" stroke-width="10"/>
      <circle cx="800" cy="270" r="30" fill="#e0b15a"/>
      <path d="M800 366 Q 830 450 808 530" fill="none" stroke="#d7c7a4" stroke-width="4"/>
      <text x="690" y="500" fill="#e7e1d6" font-size="40" font-family="serif">23:41</text>`)
  };

  function bust(opt) {
    const skin = opt.skin, hair = opt.hair, coat = opt.coat, accent = opt.accent;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 420">
      <ellipse cx="140" cy="404" rx="96" ry="14" fill="#000" opacity=".32"/>
      <path d="M54 268 Q140 214 226 268 L248 420 L32 420 Z" fill="${coat}"/>
      <path d="M78 278 Q140 236 202 278 L214 420 L66 420 Z" fill="${opt.shirt || coat}" opacity=".55"/>
      <path d="M108 250 L140 292 L172 250 L164 250 L140 276 L116 250 Z" fill="${accent}" opacity=".8"/>
      <rect x="118" y="208" width="44" height="46" rx="8" fill="${skin}"/>
      <ellipse cx="140" cy="150" rx="58" ry="70" fill="${skin}"/>
      <ellipse cx="84" cy="156" rx="10" ry="16" fill="${skin}"/>
      <ellipse cx="196" cy="156" rx="10" ry="16" fill="${skin}"/>
      ${opt.hairBack || ""}
      <path d="${opt.hairPath || "M78 148 Q88 62 140 52 Q200 62 206 150 Q176 96 140 92 Q102 98 78 148"}" fill="${hair}"/>
      <path d="M112 146 Q118 142 126 146" fill="none" stroke="#3a2a22" stroke-width="2"/>
      <path d="M154 146 Q162 142 170 146" fill="none" stroke="#3a2a22" stroke-width="2"/>
      <ellipse cx="118" cy="156" rx="5.5" ry="6.5" fill="#1a1410"/>
      <ellipse cx="164" cy="156" rx="5.5" ry="6.5" fill="#1a1410"/>
      <circle cx="120" cy="154" r="1.4" fill="#f4efe4"/>
      <circle cx="166" cy="154" r="1.4" fill="#f4efe4"/>
      <path d="M140 164 Q136 176 142 178" fill="none" stroke="#b08978" stroke-width="1.6"/>
      <path d="M126 190 Q140 198 156 190" fill="none" stroke="#7a4a42" stroke-width="2"/>
      <ellipse cx="112" cy="176" rx="8" ry="4" fill="#c48678" opacity=".25"/>
      <ellipse cx="170" cy="176" rx="8" ry="4" fill="#c48678" opacity=".25"/>
      ${opt.extra || ""}
    </svg>`;
  }

  window.CHARA = {
    rowan: bust({ skin: "#c9a48a", hair: "#2a241c", coat: "#243140", shirt: "#1a2430", accent: "#e0b15a", extra: `<rect x="96" y="286" width="18" height="28" fill="#1a2430"/><rect x="166" y="300" width="30" height="40" rx="2" fill="#1a2430"/><path d="M92 268 H188" stroke="#8eb4c8" stroke-width="2" opacity=".35"/>` }),
    nell: bust({ skin: "#e0c2ae", hair: "#3a2a22", coat: "#5a3a32", shirt: "#6a4a40", accent: "#d7c7a4", hairBack: `<path d="M78 150 Q62 230 96 268" fill="#3a2a22"/><path d="M202 150 Q222 230 184 268" fill="#3a2a22"/>`, extra: `<rect x="74" y="304" width="132" height="52" fill="#d7c7a4" opacity=".28"/><circle cx="118" cy="168" r="2" fill="#3a2a22" opacity=".0"/>` }),
    mara: bust({ skin: "#d2b49a", hair: "#8a8478", coat: "#2c3338", shirt: "#243038", accent: "#8aa0b0", hairPath: "M80 150 Q90 70 140 62 Q198 72 204 152 Q170 108 140 104 Q108 110 80 150", extra: `<path d="M96 124 Q140 96 186 126" fill="none" stroke="#b0aaa0" stroke-width="5"/><circle cx="140" cy="258" r="7" fill="#8aa0b0"/><rect x="124" y="268" width="32" height="4" fill="#8aa0b0" opacity=".5"/>` }),
    cass: bust({ skin: "#c8a890", hair: "#1c1814", coat: "#3a2430", shirt: "#2a1c24", accent: "#e07a6a", hairBack: `<path d="M196 150 Q228 210 198 268" fill="#1c1814"/>`, extra: `<rect x="168" y="292" width="16" height="30" rx="3" fill="#e07a6a"/><circle cx="176" cy="288" r="5" fill="#d7c7a4"/>` }),
    ned: bust({ skin: "#c4a088", hair: "#4a3828", coat: "#2a3034", shirt: "#243038", accent: "#7a8890", extra: `<path d="M116 198 Q140 210 166 196" fill="none" stroke="#6a4038" stroke-width="2"/><rect x="108" y="300" width="64" height="8" fill="#7a8890" opacity=".4"/>` }),
    pike: bust({ skin: "#cbb49a", hair: "#8a8478", coat: "#2a241c", shirt: "#1c1814", accent: "#e0b15a", hairPath: "M82 146 Q96 68 140 60 Q190 70 202 148 Q168 104 140 100 Q108 106 82 146", extra: `<rect x="108" y="252" width="64" height="7" fill="#e0b15a" opacity=".75"/><path d="M118 188 Q140 184 164 188" fill="none" stroke="#6a4038" stroke-width="1.6"/>` }),
    ivy: bust({ skin: "#d8b8a4", hair: "#5a4030", coat: "#3a4a38", shirt: "#2e3c2e", accent: "#e0b15a", extra: `<rect x="78" y="300" width="124" height="54" fill="#d7c7a4" opacity=".32"/><circle cx="140" cy="318" r="4" fill="#e0b15a" opacity=".5"/>` }),
    tom: bust({ skin: "#c2a48c", hair: "#3a342c", coat: "#1c2830", shirt: "#162028", accent: "#8eb4c8", extra: `<rect x="96" y="250" width="88" height="16" fill="#8eb4c8" opacity=".4"/><path d="M108 196 Q140 206 172 196" fill="none" stroke="#6a4038" stroke-width="2"/>` })
  };
})();
