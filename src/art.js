/**
 * Bright Anime Visual Novel Art Renderer (DDLC / Bishoujo Aesthetic)
 * Renders sunlit classroom/clubroom/corridor/sakura backgrounds and cel-shaded
 * multi-pose animated SVG portraits of Thùy Linh.
 */
(function (global) {
  let svgUid = 0;

  function renderBackgroundSVG(bgId, options = {}) {
    const uid = `bg${++svgUid}_`;
    const clockTime = options.clockTime || '17:15';
    const mood = options.mood || 'day'; // 'day' | 'sunset' | 'pale'
    const chalkboardText = options.lang === 'en' ? 'LITERATURE CLUB' : 'CÂU LẠC BỘ VĂN HỌC';

    switch (bgId) {
      case 'clubroom_day':
      case 'clubroom_sunset':
      case 'clubroom_pale': {
        const isSunset = bgId === 'clubroom_sunset' || mood === 'sunset';
        const isPale = bgId === 'clubroom_pale' || mood === 'pale';

        const wallTop = isPale ? '#cfd5e3' : isSunset ? '#f8d3bd' : '#fff6eb';
        const wallBot = isPale ? '#adb5c9' : isSunset ? '#dfae98' : '#f3dfc9';
        const woodWall = isPale ? '#6c7288' : isSunset ? '#9e6b54' : '#c68d65';
        const floorTop = isPale ? '#797f96' : isSunset ? '#b47757' : '#d59d72';
        const floorBot = isPale ? '#4f546b' : isSunset ? '#7f4d38' : '#b27a54';

        const skyTop = isPale ? '#8e9cb8' : isSunset ? '#6a6599' : '#6cb6f5';
        const skyBot = isPale ? '#cbd2df' : isSunset ? '#f7aa87' : '#d8f0ff';
        const sunRayColor = isPale ? '#d8e3ff' : isSunset ? '#ffbf8a' : '#fff5d1';
        const sunRayOpacity = isPale ? '0.16' : isSunset ? '0.32' : '0.28';
        const treeColor = isPale ? '#596778' : isSunset ? '#5e6b58' : '#6eb372';
        const blossomColor = isPale ? '#c2b9cc' : isSunset ? '#ffbed1' : '#ffdbe7';

        return `
<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${uid}cr-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${wallTop}"/>
      <stop offset="100%" stop-color="${wallBot}"/>
    </linearGradient>
    <linearGradient id="${uid}cr-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${floorTop}"/>
      <stop offset="100%" stop-color="${floorBot}"/>
    </linearGradient>
    <linearGradient id="${uid}cr-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${skyTop}"/>
      <stop offset="100%" stop-color="${skyBot}"/>
    </linearGradient>
    <linearGradient id="${uid}cr-ray" x1="0" y1="0" x2="1" y2="0.65">
      <stop offset="0%" stop-color="${sunRayColor}" stop-opacity="${sunRayOpacity}"/>
      <stop offset="100%" stop-color="${sunRayColor}" stop-opacity="0"/>
    </linearGradient>
    <filter id="${uid}cr-soft"><feGaussianBlur stdDeviation="7"/></filter>
  </defs>

  <!-- Back & Side Wall Perspective -->
  <rect width="1600" height="900" fill="url(#${uid}cr-wall)"/>
  <!-- Ceiling & Molding -->
  <polygon points="0,0 1600,0 1380,85 260,85" fill="${isPale ? '#bcc3d4' : '#f7e6d8'}"/>
  <rect x="260" y="85" width="1120" height="10" fill="${woodWall}" opacity="0.65"/>

  <!-- Left Side Angled Window Wall -->
  <polygon points="0,0 260,85 260,640 0,760" fill="${isPale ? '#b6bdd0' : isSunset ? '#e5b69f' : '#f7e3cf'}"/>
  <!-- Tall Bright School Windows -->
  <polygon points="28,70 220,130 220,545 28,600" fill="url(#${uid}cr-sky)"/>
  <!-- Clouds & Trees Outside -->
  <ellipse cx="105" cy="230" rx="68" ry="26" fill="#ffffff" opacity="${isPale ? '0.35' : '0.75'}" filter="url(#${uid}cr-soft)"/>
  <circle cx="90" cy="460" r="88" fill="${treeColor}" opacity="0.9"/>
  <circle cx="170" cy="440" r="76" fill="${blossomColor}" opacity="0.88"/>
  <!-- Window Panes & Frame -->
  <g stroke="#fffaf5" stroke-width="8" fill="none">
    <polygon points="28,70 220,130 220,545 28,600"/>
    <line x1="124" y1="100" x2="124" y2="572"/>
    <line x1="28" y1="335" x2="220" y2="338"/>
  </g>
  <!-- Sheer White Curtains -->
  <path d="M0,45 Q55,240 22,615 L0,615 Z" fill="#ffffff" opacity="${isPale ? '0.6' : '0.84'}"/>
  <path d="M210,122 Q242,320 224,565 L252,565 Q265,330 232,126 Z" fill="#ffffff" opacity="${isPale ? '0.55' : '0.78'}"/>

  <!-- Wainscoting & Floor -->
  <rect x="260" y="510" width="1120" height="130" fill="${woodWall}"/>
  <rect x="260" y="505" width="1120" height="10" fill="${isPale ? '#888fa6' : '#dfa97d'}"/>
  <polygon points="0,760 260,640 1380,640 1600,760 1600,900 0,900" fill="url(#${uid}cr-floor)"/>
  <!-- Floorboard perspective lines -->
  <g stroke="${isPale ? '#44495e' : '#8e5a3d'}" stroke-width="2" opacity="0.28">
    <line x1="260" y1="640" x2="60" y2="900"/><line x1="480" y1="640" x2="340" y2="900"/>
    <line x1="700" y1="640" x2="660" y2="900"/><line x1="920" y1="640" x2="960" y2="900"/>
    <line x1="1140" y1="640" x2="1280" y2="900"/><line x1="1380" y1="640" x2="1550" y2="900"/>
  </g>

  <!-- Back Wall Chalkboard / Club Bulletin Board -->
  <g transform="translate(415, 165)">
    <rect x="0" y="0" width="480" height="230" rx="6" fill="${isPale ? '#2d3b3e' : '#2d5c4e'}" stroke="${isPale ? '#767c92' : '#c98e62'}" stroke-width="10"/>
    <!-- Chalk Notes & Club Banner -->
    <text x="240" y="56" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="#fff7e6" opacity="0.88">${chalkboardText}</text>
    <line x1="95" y1="74" x2="385" y2="74" stroke="#ffd4de" stroke-width="2" opacity="0.7"/>
    <!-- Pinned Paper Sheets -->
    <rect x="44" y="102" width="84" height="102" rx="3" transform="rotate(-3 44 102)" fill="#fff8ee" opacity="0.92"/>
    <rect x="150" y="98" width="90" height="106" rx="3" transform="rotate(2 150 98)" fill="#ffeef3" opacity="0.92"/>
    <rect x="266" y="104" width="88" height="100" rx="3" transform="rotate(-1 266 104)" fill="#f3f8ff" opacity="0.9"/>
    <circle cx="84" cy="108" r="5" fill="#e66488"/><circle cx="195" cy="105" r="5" fill="#6495e6"/><circle cx="310" cy="110" r="5" fill="#e6a864"/>
    <!-- Chalk ledge -->
    <rect x="-6" y="230" width="492" height="12" rx="3" fill="${isPale ? '#6a7085' : '#b87d53'}"/>
  </g>

  <!-- Right Wall Wooden Bookshelf & Door -->
  <g transform="translate(970, 145)">
    <rect x="0" y="0" width="320" height="495" rx="4" fill="${isPale ? '#595e75' : '#a86f49'}" stroke="${isPale ? '#44485c' : '#7d4d30'}" stroke-width="7"/>
    <rect x="14" y="115" width="292" height="12" fill="${isPale ? '#424659' : '#734529'}"/>
    <rect x="14" y="240" width="292" height="12" fill="${isPale ? '#424659' : '#734529'}"/>
    <rect x="14" y="365" width="292" height="12" fill="${isPale ? '#424659' : '#734529'}"/>
    <!-- Books -->
    <g>
      <rect x="26" y="28" width="22" height="87" fill="#df6e85"/><rect x="52" y="36" width="19" height="79" fill="#5e8cc7"/>
      <rect x="75" y="24" width="25" height="91" fill="#e8b268"/><rect x="104" y="40" width="20" height="75" fill="#68a88b"/>
      <rect x="128" y="32" width="22" height="83" fill="#9a75b8"/><rect x="195" y="34" width="24" height="81" fill="#d9876c"/>
      <rect x="223" y="26" width="22" height="89" fill="#587ca6"/><rect x="250" y="38" width="26" height="77" fill="#c76078"/>
      <rect x="30" y="150" width="24" height="90" fill="#648cb5"/><rect x="58" y="158" width="20" height="82" fill="#e09a75"/>
      <rect x="82" y="146" width="25" height="94" fill="#77a37e"/><rect x="112" y="160" width="22" height="80" fill="#c76d89"/>
      <rect x="175" y="152" width="24" height="88" fill="#8b74b0"/><rect x="204" y="148" width="26" height="92" fill="#d9a55b"/>
      <rect x="26" y="276" width="25" height="89" fill="#cf7286"/><rect x="56" y="282" width="22" height="83" fill="#5b88a8"/>
      <rect x="84" y="272" width="26" height="93" fill="#c99563"/><rect x="198" y="278" width="24" height="87" fill="#7c9e76"/>
    </g>
  </g>

  <!-- Classroom Wall Clock -->
  <g transform="translate(885, 118)">
    <circle cx="0" cy="0" r="46" fill="#ffffff" stroke="${isPale ? '#59607a' : '#8f5b3d'}" stroke-width="6"/>
    <circle cx="0" cy="0" r="39" fill="#fffdf9" stroke="#e3d5ca" stroke-width="2"/>
    <g stroke="#5a4548" stroke-width="2">
      <line x1="0" y1="-34" x2="0" y2="-28"/><line x1="0" y1="28" x2="0" y2="34"/>
      <line x1="-34" y1="0" x2="-28" y2="0"/><line x1="28" y1="0" x2="34" y2="0"/>
    </g>
    <!-- Clock Hands -->
    <line x1="0" y1="2" x2="4" y2="20" stroke="#3c2b33" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="0" y1="2" x2="${clockTime === '17:15' ? '26' : '-25'}" y2="${clockTime === '17:15' ? '2' : '-8'}" stroke="#d44d73" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="3" fill="#d44d73"/>
  </g>

  <!-- Classroom Door on Right Side -->
  <polygon points="1380,85 1600,0 1600,760 1380,640" fill="${isPale ? '#9fa6bc' : '#e6c8b3'}"/>
  <polygon points="1430,220 1560,175 1560,720 1430,665" fill="${isPale ? '#656c85' : '#b87f58'}" stroke="${isPale ? '#44495c' : '#805236'}" stroke-width="5"/>
  <polygon points="1455,255 1535,228 1535,420 1455,435" fill="${isPale ? '#8391b0' : '#d5eaf7'}" opacity="0.72"/>

  <!-- Foreground Wooden Desks -->
  <g transform="translate(180, 665)">
    <polygon points="0,42 290,42 325,95 -25,95" fill="${isPale ? '#8990a6' : '#dfa578'}" stroke="${isPale ? '#595f75' : '#9c6642'}" stroke-width="3"/>
    <rect x="-25" y="95" width="350" height="14" fill="${isPale ? '#6a7085' : '#b57b52'}"/>
    <!-- Notebook & Teacups on Desk -->
    <polygon points="65,55 155,55 168,80 56,80" fill="#fffaf3" stroke="#d9c6b8" stroke-width="1.5"/>
    <ellipse cx="228" cy="68" rx="18" ry="6" fill="#ffffff"/>
    <path d="M214,52 Q214,68 228,68 Q242,68 242,52 Z" fill="#fff4f7" stroke="#e3c1cc" stroke-width="1.5"/>
  </g>
  <g transform="translate(1110, 665)">
    <polygon points="0,42 290,42 325,95 -25,95" fill="${isPale ? '#8990a6' : '#dfa578'}" stroke="${isPale ? '#595f75' : '#9c6642'}" stroke-width="3"/>
    <rect x="-25" y="95" width="350" height="14" fill="${isPale ? '#6a7085' : '#b57b52'}"/>
  </g>

  <!-- Soft Sunlight Shafts Across Room -->
  <polygon points="28,120 220,160 1120,900 180,900" fill="url(#${uid}cr-ray)"/>
</svg>`;
      }

      case 'corridor_day':
      case 'corridor_pale': {
        const isPale = bgId === 'corridor_pale' || mood === 'pale';
        return `
<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${uid}cd2-wall" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${isPale ? '#c2c8da' : '#fff3e6'}"/>
      <stop offset="50%" stop-color="${isPale ? '#abb2c7' : '#f2dcc8'}"/>
      <stop offset="100%" stop-color="${isPale ? '#969eb5' : '#e6cbb4'}"/>
    </linearGradient>
    <linearGradient id="${uid}cd2-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${isPale ? '#7988a8' : '#70b7f5'}"/>
      <stop offset="100%" stop-color="${isPale ? '#cfd6e6' : '#dff2ff'}"/>
    </linearGradient>
    <linearGradient id="${uid}cd2-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${isPale ? '#666c82' : '#c68d64'}"/>
      <stop offset="100%" stop-color="${isPale ? '#454a5e' : '#9e6844'}"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#${uid}cd2-wall)"/>
  <polygon points="0,0 1600,0 1040,300 560,300" fill="${isPale ? '#b6bdd1' : '#faece0'}"/>
  <polygon points="0,900 1600,900 1040,600 560,600" fill="url(#${uid}cd2-floor)"/>
  <rect x="560" y="300" width="480" height="300" fill="${isPale ? '#8e96ad' : '#e2c5af'}"/>

  <!-- Sunny Left Hallway Windows -->
  <polygon points="65,90 270,175 270,550 65,640" fill="url(#${uid}cd2-sky)"/>
  <polygon points="315,195 450,252 450,540 315,565" fill="url(#${uid}cd2-sky)"/>
  <g stroke="#ffffff" stroke-width="8" fill="none">
    <polygon points="65,90 270,175 270,550 65,640"/>
    <line x1="168" y1="132" x2="168" y2="595"/>
    <polygon points="315,195 450,252 450,540 315,565"/>
  </g>
  <!-- Sunlight Slashes on Floor -->
  <polygon points="65,640 270,550 860,760 390,900" fill="${isPale ? '#c7d3eb' : '#fff2c9'}" opacity="${isPale ? '0.18' : '0.32'}"/>

  <!-- Right Classroom Doors -->
  <polygon points="1175,235 1420,150 1420,785 1175,675" fill="${isPale ? '#68708a' : '#ba7f58'}" stroke="${isPale ? '#4a5066' : '#855336'}" stroke-width="5"/>
  <polygon points="1070,278 1148,250 1148,655 1070,625" fill="${isPale ? '#5e657d' : '#a8704c'}"/>
  <!-- Distant Staircase Exit Sign & Clock -->
  <circle cx="800" cy="340" r="24" fill="#ffffff" stroke="#6d565c" stroke-width="4"/>
  <line x1="800" y1="340" x2="802" y2="353" stroke="#3c2b33" stroke-width="2.5"/>
  <line x1="800" y1="340" x2="785" y2="334" stroke="#d44d73" stroke-width="2"/>
</svg>`;
      }

      case 'sakura_gate':
        return `
<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${uid}sg-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#69b0f2"/>
      <stop offset="55%" stop-color="#b9e1ff"/>
      <stop offset="100%" stop-color="#ffe5ec"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#${uid}sg-sky)"/>
  <!-- Soft Clouds -->
  <ellipse cx="420" cy="210" rx="180" ry="44" fill="#ffffff" opacity="0.82"/>
  <ellipse cx="1180" cy="180" rx="210" ry="48" fill="#ffffff" opacity="0.78"/>
  <!-- Distant School Roof & Town -->
  <rect x="260" y="420" width="520" height="190" fill="#f2e6dc"/>
  <rect x="240" y="395" width="560" height="32" fill="#8b6b78"/>
  <!-- Street / Paved Walkway -->
  <polygon points="0,600 1600,600 1600,900 0,900" fill="#d8ced6"/>
  <polygon points="460,600 1140,600 1320,900 280,900" fill="#e9e2e6"/>
  <!-- School Gate Pillars -->
  <rect x="330" y="445" width="58" height="205" fill="#e8dcd5" stroke="#b5a29d" stroke-width="4"/>
  <rect x="1210" y="445" width="58" height="205" fill="#e8dcd5" stroke="#b5a29d" stroke-width="4"/>
  <!-- Lush Pink Sakura Trees -->
  <path d="M120,620 Q160,420 220,250 M180,380 Q320,310 430,270" stroke="#63454d" stroke-width="24" fill="none" stroke-linecap="round"/>
  <path d="M1480,620 Q1440,420 1380,250 M1410,370 Q1260,300 1140,260" stroke="#63454d" stroke-width="24" fill="none" stroke-linecap="round"/>
  <g fill="#ffc2d6">
    <circle cx="150" cy="210" r="115"/><circle cx="295" cy="180" r="120"/><circle cx="420" cy="240" r="92"/>
    <circle cx="1450" cy="210" r="118"/><circle cx="1290" cy="185" r="125"/><circle cx="1155" cy="245" r="94"/>
  </g>
  <g fill="#ffe6ef" opacity="0.8">
    <circle cx="230" cy="145" r="72"/><circle cx="365" cy="200" r="64"/>
    <circle cx="1355" cy="145" r="76"/><circle cx="1220" cy="205" r="65"/>
  </g>
</svg>`;

      default:
        return renderBackgroundSVG('clubroom_day', options);
    }
  }

  /**
   * High-Detail Bishoujo / DDLC-Style Anime Sprite of Thùy Linh (700x950)
   * Framed so her face, shoulders, ribbon, cardigan & hands sit above the bottom dialogue box.
   * Expressions: 'smile' | 'shy' | 'thoughtful' | 'intense' | 'hurt'
   * Poses: 'relaxed' | 'hand_chest' | 'notebook'
   */
  function renderLinhSVG(expression = 'smile', pose = 'relaxed') {
    const uid = `ln${++svgUid}_`;
    const isShy = expression === 'shy';
    const isThoughtful = expression === 'thoughtful';
    const isIntense = expression === 'intense';
    const isHurt = expression === 'hurt';

    const skinHi = isIntense ? '#fff2ec' : '#fff3eb';
    const skinShadow = isIntense ? '#e7c4bc' : '#f4cbc0';
    const hairTop = '#472a36';
    const hairMid = '#6b4250';
    const hairDark = '#2d1922';

    const irisTop = isIntense ? '#4d2336' : isHurt ? '#5c3b4c' : '#633346';
    const irisMid = isIntense ? '#9c4c68' : isHurt ? '#9c6e80' : '#be6f84';
    const irisBot = isIntense ? '#e59ab2' : '#f4bfa8';

    // Eyebrows
    const browL = isThoughtful || isHurt
      ? 'M278,179 Q297,171 318,175'
      : isShy
        ? 'M277,176 Q298,167 319,174'
        : 'M277,173 Q298,164 319,172';
    const browR = isThoughtful || isHurt
      ? 'M382,175 Q403,171 422,179'
      : isShy
        ? 'M381,174 Q402,167 423,176'
        : 'M381,172 Q402,164 423,173';

    // Mouth
    let mouth = `<path d="M337,255 Q350,264 363,255" fill="none" stroke="#9e555e" stroke-width="2.4" stroke-linecap="round"/>`;
    if (isShy) {
      mouth = `<path d="M341,256 Q350,261 359,256" fill="none" stroke="#a65a63" stroke-width="2.3" stroke-linecap="round"/>`;
    } else if (isThoughtful) {
      mouth = `<path d="M340,258 Q350,254 360,258" fill="none" stroke="#8f535c" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (isHurt) {
      mouth = `<path d="M339,260 Q350,254 361,260" fill="none" stroke="#8c4e57" stroke-width="2.3" stroke-linecap="round"/>`;
    } else if (isIntense) {
      mouth = `<path d="M334,254 Q350,265 366,254" fill="none" stroke="#8a4452" stroke-width="2.4" stroke-linecap="round"/>`;
    }

    const blushOpacity = isShy ? '0.85' : expression === 'smile' ? '0.42' : isHurt ? '0.35' : '0.12';
    const shyHatch = isShy
      ? `<g stroke="#eb6b82" stroke-width="1.6" stroke-linecap="round" opacity="0.68">
          <line x1="274" y1="228" x2="278" y2="236"/><line x1="283" y1="228" x2="287" y2="236"/><line x1="292" y1="228" x2="296" y2="236"/>
          <line x1="404" y1="228" x2="408" y2="236"/><line x1="413" y1="228" x2="417" y2="236"/><line x1="422" y1="228" x2="426" y2="236"/>
        </g>`
      : '';

    const eyeCatchlights = isIntense
      ? `
        <circle cx="292" cy="197" r="4.2" fill="#ffffff" opacity="0.88"/>
        <circle cx="388" cy="197" r="4.2" fill="#ffffff" opacity="0.88"/>
        <circle cx="300" cy="212" r="1.8" fill="#ffffff" opacity="0.5"/>
        <circle cx="396" cy="212" r="1.8" fill="#ffffff" opacity="0.5"/>
      `
      : `
        <ellipse cx="290" cy="196" rx="6.2" ry="7.4" fill="#ffffff" opacity="0.96"/>
        <circle cx="309" cy="215" r="3" fill="#ffffff" opacity="0.9"/>
        <ellipse cx="386" cy="196" rx="6.2" ry="7.4" fill="#ffffff" opacity="0.96"/>
        <circle cx="405" cy="215" r="3" fill="#ffffff" opacity="0.9"/>
      `;

    const hurtSheen = isHurt
      ? `<ellipse cx="298" cy="221" rx="9" ry="2.6" fill="#dff0ff" opacity="0.85"/>
         <ellipse cx="402" cy="221" rx="9" ry="2.6" fill="#dff0ff" opacity="0.85"/>`
      : '';

    // Subtle upper-brow shadow in intense psychological scenes (no scary face distortion)
    const subtleShadow = isIntense
      ? `<path d="M270,115 L430,115 L430,204 Q350,214 270,204 Z" fill="url(#${uid}ln-psych-shade)" opacity="0.34"/>`
      : '';

    // Arm & Hand Pose Variants (all comfortably above y=660 so visible above dialogue box!)
    let armsMarkup = '';
    if (pose === 'hand_chest') {
      armsMarkup = `
        <!-- Left arm relaxed -->
        <path d="M242,350 Q212,485 224,655 L268,655 Q264,510 278,385 Z" fill="url(#${uid}ln-blazer)" stroke="#4c2c38" stroke-width="2.4"/>
        <!-- Right arm bent gracefully holding hand near collar/ribbon -->
        <path d="M458,350 Q494,480 462,565 Q430,575 390,468 L412,438 Q442,505 446,515 Q456,455 432,375 Z" fill="url(#${uid}ln-blazer)" stroke="#4c2c38" stroke-width="2.4"/>
        <!-- Delicate Hand Near Collarbone -->
        <path d="M366,422 Q358,402 372,394 Q386,392 396,412 Q408,434 396,450 Q380,455 366,422 Z" fill="url(#${uid}ln-skin)" stroke="#b88479" stroke-width="1.8"/>
      `;
    } else if (pose === 'notebook') {
      armsMarkup = `
        <!-- Both arms folded gently holding cream diary notebook -->
        <path d="M242,352 Q204,475 245,565 L288,548 Q265,475 276,385 Z" fill="url(#${uid}ln-blazer)" stroke="#4c2c38" stroke-width="2.4"/>
        <path d="M458,352 Q496,475 455,565 L412,548 Q435,475 424,385 Z" fill="url(#${uid}ln-blazer)" stroke="#4c2c38" stroke-width="2.4"/>
        <!-- Cream Leather Notebook -->
        <g transform="translate(292, 472) rotate(-5)">
          <rect x="0" y="0" width="112" height="138" rx="7" fill="#fff4ea" stroke="#c99582" stroke-width="2.5"/>
          <rect x="0" y="0" width="14" height="138" rx="4" fill="#d9758f"/>
          <line x1="28" y1="32" x2="94" y2="32" stroke="#dfb9ac" stroke-width="2"/>
          <line x1="28" y1="48" x2="84" y2="48" stroke="#dfb9ac" stroke-width="2"/>
        </g>
        <!-- Hands Holding Notebook Sides -->
        <ellipse cx="288" cy="548" rx="16" ry="22" fill="url(#${uid}ln-skin)" stroke="#b88479" stroke-width="1.8"/>
        <ellipse cx="412" cy="542" rx="16" ry="22" fill="url(#${uid}ln-skin)" stroke="#b88479" stroke-width="1.8"/>
      `;
    } else {
      // 'relaxed' — classic DDLC standing posture with hands clasped neatly at waist (y~585)
      armsMarkup = `
        <path d="M240,350 Q206,475 242,578 L315,592 L318,560 Q268,540 274,385 Z" fill="url(#${uid}ln-blazer)" stroke="#4c2c38" stroke-width="2.4"/>
        <path d="M460,350 Q494,475 458,578 L385,592 L382,560 Q432,540 426,385 Z" fill="url(#${uid}ln-blazer)" stroke="#4c2c38" stroke-width="2.4"/>
        <!-- Clasped Hands Clearly Above Dialogue Box -->
        <path d="M312,565 Q350,552 388,565 Q394,592 350,598 Q306,592 312,565 Z" fill="url(#${uid}ln-skin)" stroke="#b88479" stroke-width="1.9"/>
        <path d="M335,574 Q350,582 365,574" fill="none" stroke="#c79388" stroke-width="1.5"/>
      `;
    }

    return `
<svg viewBox="0 0 700 950" xmlns="http://www.w3.org/2000/svg" class="linh-svg${isIntense ? ' no-blink' : ''}">
  <defs>
    <linearGradient id="${uid}ln-skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${skinHi}"/>
      <stop offset="100%" stop-color="${skinShadow}"/>
    </linearGradient>
    <linearGradient id="${uid}ln-hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${hairTop}"/>
      <stop offset="50%" stop-color="${hairMid}"/>
      <stop offset="100%" stop-color="${hairDark}"/>
    </linearGradient>
    <linearGradient id="${uid}ln-iris" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${irisTop}"/>
      <stop offset="58%" stop-color="${irisMid}"/>
      <stop offset="100%" stop-color="${irisBot}"/>
    </linearGradient>
    <linearGradient id="${uid}ln-blazer" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d4b4a8"/>
      <stop offset="55%" stop-color="#be9b8f"/>
      <stop offset="100%" stop-color="#9e7a70"/>
    </linearGradient>
    <linearGradient id="${uid}ln-skirt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#485073"/>
      <stop offset="100%" stop-color="#2c324c"/>
    </linearGradient>
    <radialGradient id="${uid}ln-blush" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f57c91" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#f57c91" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${uid}ln-psych-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1b182e" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#1b182e" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Flowing Back Hair -->
  <path d="M214,155 Q172,330 185,545 Q255,585 350,585 Q445,585 515,545 Q528,330 486,155 Q440,68 350,68 Q260,68 214,155 Z" fill="url(#${uid}ln-hair)" stroke="#29141d" stroke-width="2.5"/>

  <!-- Pleated School Skirt (extends smoothly behind bottom dialogue box) -->
  <path d="M262,625 L438,625 L488,950 L212,950 Z" fill="url(#${uid}ln-skirt)" stroke="#23283d" stroke-width="2.5"/>
  <g stroke="#22273b" stroke-width="2.5" opacity="0.6">
    <line x1="292" y1="628" x2="262" y2="950"/><line x1="322" y1="628" x2="310" y2="950"/>
    <line x1="350" y1="628" x2="350" y2="950"/><line x1="378" y1="628" x2="390" y2="950"/>
    <line x1="408" y1="628" x2="438" y2="950"/>
  </g>

  <!-- Neck & Collarbone -->
  <path d="M324,268 L324,335 Q350,352 376,335 L376,268 Z" fill="url(#${uid}ln-skin)"/>
  <path d="M324,274 Q350,295 376,274 L376,268 L324,268 Z" fill="#d9a598" opacity="0.6"/>
  <path d="M300,342 Q328,354 344,348 M400,342 Q372,354 356,348" fill="none" stroke="#d49e92" stroke-width="1.6" stroke-linecap="round"/>

  <!-- Crisp White School Blouse (inset cleanly inside blazer silhouette) -->
  <path d="M270,348 Q305,322 325,320 L375,320 Q395,322 430,348 L434,634 L266,634 Z" fill="#fffaf7"/>
  <!-- Sweater Vest / Pastel Warm Cardigan-Blazer -->
  <path d="M240,348 Q284,325 314,325 L350,455 L386,325 Q416,325 460,348 L442,638 L258,638 Z" fill="url(#${uid}ln-blazer)" stroke="#4c2c38" stroke-width="2.5"/>
  <!-- Vest V-Neck White Shirt Insert -->
  <polygon points="316,326 384,326 350,452" fill="#fffaf8"/>
  <!-- Crisp Blouse Collars -->
  <polygon points="322,322 288,365 344,380" fill="#ffffff" stroke="#d9c6bf" stroke-width="2"/>
  <polygon points="378,322 412,365 356,380" fill="#ffffff" stroke="#d9c6bf" stroke-width="2"/>
  <!-- DDLC-style Bright Rose-Red Ribbon Bow -->
  <g transform="translate(350, 382)">
    <path d="M-6,-4 L-44,-20 L-36,12 L-6,4 Z" fill="#df4b73" stroke="#8f2443" stroke-width="2"/>
    <path d="M6,-4 L44,-20 L36,12 L6,4 Z" fill="#df4b73" stroke="#8f2443" stroke-width="2"/>
    <path d="M-5,4 L-22,64 L-6,68 L0,8 Z" fill="#c73c63" stroke="#8f2443" stroke-width="1.8"/>
    <path d="M5,4 L22,64 L6,68 L0,8 Z" fill="#c73c63" stroke="#8f2443" stroke-width="1.8"/>
    <rect x="-10" y="-9" width="20" height="17" rx="5" fill="#f2668b" stroke="#8f2443" stroke-width="2"/>
  </g>
  <!-- Blazer Buttons & Seam -->
  <line x1="350" y1="452" x2="350" y2="636" stroke="#7d5852" stroke-width="2" opacity="0.5"/>
  <circle cx="350" cy="495" r="5" fill="#fff3ea" stroke="#78534c" stroke-width="1.6"/>
  <circle cx="350" cy="552" r="5" fill="#fff3ea" stroke="#78534c" stroke-width="1.6"/>

  <!-- Arms & Hands Pose -->
  ${armsMarkup}

  <!-- Ears -->
  <ellipse cx="265" cy="212" rx="10" ry="18" fill="url(#${uid}ln-skin)" stroke="#b88479" stroke-width="1.6"/>
  <ellipse cx="435" cy="212" rx="10" ry="18" fill="url(#${uid}ln-skin)" stroke="#b88479" stroke-width="1.6"/>

  <!-- Face Contour -->
  <path d="M268,162 Q265,232 292,265 Q324,292 350,294 Q376,292 408,265 Q435,232 432,162 Q428,96 350,96 Q272,96 268,162 Z" fill="url(#${uid}ln-skin)" stroke="#9e6d63" stroke-width="2"/>

  <!-- Cheek Blush -->
  <ellipse cx="292" cy="232" rx="25" ry="13" fill="url(#${uid}ln-blush)" opacity="${blushOpacity}"/>
  <ellipse cx="408" cy="232" rx="25" ry="13" fill="url(#${uid}ln-blush)" opacity="${blushOpacity}"/>
  ${shyHatch}

  <!-- Expressive Bishoujo Eyes -->
  <g class="linh-eyes">
    <!-- Left Eye -->
    <path d="M277,204 Q298,181 322,202 Q302,226 277,204 Z" fill="#ffffff"/>
    <ellipse cx="300" cy="204" rx="14.5" ry="17.5" fill="url(#${uid}ln-iris)"/>
    <ellipse cx="300" cy="205" rx="7.2" ry="8.8" fill="#2c131d"/>
    <path d="M273,200 Q299,176 325,199" fill="none" stroke="#361c25" stroke-width="5" stroke-linecap="round"/>
    <path d="M272,198 L266,192" stroke="#361c25" stroke-width="3" stroke-linecap="round"/>
    <path d="M280,183 Q299,172 318,182" fill="none" stroke="#9e6d68" stroke-width="1.6" opacity="0.7"/>
    <path d="M282,218 Q300,224 318,217" fill="none" stroke="#7d5256" stroke-width="1.6" opacity="0.65"/>

    <!-- Right Eye -->
    <path d="M378,202 Q402,181 423,204 Q398,226 378,202 Z" fill="#ffffff"/>
    <ellipse cx="400" cy="204" rx="14.5" ry="17.5" fill="url(#${uid}ln-iris)"/>
    <ellipse cx="400" cy="205" rx="7.2" ry="8.8" fill="#2c131d"/>
    <path d="M375,199 Q401,176 427,200" fill="none" stroke="#361c25" stroke-width="5" stroke-linecap="round"/>
    <path d="M428,198 L434,192" stroke="#361c25" stroke-width="3" stroke-linecap="round"/>
    <path d="M382,182 Q401,172 420,183" fill="none" stroke="#9e6d68" stroke-width="1.6" opacity="0.7"/>
    <path d="M382,217 Q400,224 418,218" fill="none" stroke="#7d5256" stroke-width="1.6" opacity="0.65"/>

    ${eyeCatchlights}
    ${hurtSheen}
  </g>

  <!-- Delicate Nose & Mouth -->
  <path d="M349,226 L347,235 L351,236" fill="none" stroke="#ba8277" stroke-width="1.8" stroke-linecap="round"/>
  ${mouth}

  <!-- Eyebrows -->
  <path d="${browL}" fill="none" stroke="#472833" stroke-width="2.6" stroke-linecap="round"/>
  <path d="${browR}" fill="none" stroke="#472833" stroke-width="2.6" stroke-linecap="round"/>

  ${subtleShadow}

  <!-- Side Locks Framing Jaw & Shoulders -->
  <path d="M236,154 Q232,272 254,422 Q272,360 274,265 Q264,205 272,150 Z" fill="url(#${uid}ln-hair)" stroke="#29141d" stroke-width="2"/>
  <path d="M464,154 Q468,272 446,422 Q428,360 426,265 Q436,205 428,150 Z" fill="url(#${uid}ln-hair)" stroke="#29141d" stroke-width="2"/>

  <!-- Top Crown & Parted Anime Bangs -->
  <path d="M238,148 Q265,68 350,64 Q435,68 462,148 Q452,182 430,192 Q415,142 396,184 Q378,136 356,192 Q338,134 316,186 Q296,138 272,190 Q248,180 238,148 Z" fill="url(#${uid}ln-hair)" stroke="#29141d" stroke-width="2.2"/>
  <!-- Delicate Stray Hair Strand (Ahoge) -->
  <path d="M350,66 Q364,42 384,48 Q368,54 358,68 Z" fill="#472a36"/>
  <!-- Glossy Anime Hair Highlight Bands -->
  <path d="M268,125 Q306,105 346,108 Q388,110 428,128" fill="none" stroke="#a67282" stroke-width="6" stroke-linecap="round" opacity="0.48"/>
  <path d="M282,134 Q310,121 335,124" fill="none" stroke="#ffdbe6" stroke-width="2.5" stroke-linecap="round" opacity="0.42"/>

  <!-- Cute Pastel Hair Ribbon Clip -->
  <g transform="translate(422, 152) rotate(22)">
    <rect x="-15" y="-4" width="30" height="8" rx="4" fill="#ffc4d6" stroke="#b54c6f" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="5" fill="#fff2f6" stroke="#b54c6f" stroke-width="1.4"/>
  </g>
</svg>`;
  }

  global.VNArt = {
    renderBackgroundSVG,
    renderLinhSVG
  };
})(window);
