/* Festival decorations, by themselves on the right days.
   Every festival shows from 3 days before until 3 days after its date (the visitor's own date):
   a small arch of lights with the festival's icons in both bottom corners,
     falling particles, and a greeting sign.
   They stay on the screen while the page is scrolled; below the banner the sign moves to the corner.
   - On the day itself that day's festivals show. Otherwise the coming ones show with a countdown,
     and when none is coming, the one that has just passed. Several at once take turns.
   - The x closes it for this visit.
   PREVIEW: add ?festival=diwali to any address, or ?festival=diwali&days=3 for the countdown.
   MOVING DATES: 2027 from Drik Panchang; 2028-2035 calculated for New Delhi (a day may differ
   from the local calendar). To correct one, change its MMDD below. "+7" = lasts 7 more days. */
(function () {
  'use strict';
  var BEFORE = 3, AFTER = 3;
  var MOVING = {
    2027: '0114lohri 0115sankranti 0115pongal 0115gurugobind 0211vasant 0220ravidas 0306shivratri 0321holikadahan 0322holi+1 0407chaitranavratri+8 0407gudipadwa 0407ugadi 0414baisakhi 0415ramnavami 0419mahavir 0420hanuman 0509akshaya 0520buddha 0705rathyatra 0718gurupurnima 0731sawanshivratri 0804teej 0817rakhi 0825janmashtami 0904ganesh 0912onam 0930sharadnavratri+8 1006durgapuja+3 1009dussehra 1018karwachauth 1027dhanteras 1028chotidiwali 1029diwali 1030govardhan 1031bhaidooj 1104chhath+1 1114gurpurab 1114devdeepawali',
    2028: '0104gurugobind 0114lohri 0115sankranti 0115pongal 0131vasant 0210ravidas 0223shivratri 0310holikadahan 0311holi 0327chaitranavratri+7 0327gudipadwa 0327ugadi 0403ramnavami 0407mahavir 0409hanuman 0413baisakhi 0427akshaya 0508buddha 0624rathyatra 0706gurupurnima 0720sawanshivratri 0724teej 0805rakhi 0813janmashtami 0823ganesh 0901onam 0919sharadnavratri+7 0924durgapuja+3 0927dussehra 1007karwachauth 1015dhanteras 1016chotidiwali 1017diwali 1018govardhan 1019bhaidooj 1023chhath+1 1101devdeepawali 1102gurpurab 1223gurugobind',
    2029: '0113lohri 0114sankranti 0114pongal 0119vasant 0130ravidas 0211shivratri 0228holikadahan 0301holi 0414chaitranavratri+8 0414gudipadwa 0414ugadi 0414baisakhi 0422ramnavami 0426mahavir 0428hanuman 0516akshaya 0527buddha 0713rathyatra 0725gurupurnima 0808sawanshivratri 0812teej 0822onam 0823rakhi 0901janmashtami 0911ganesh 1008sharadnavratri+7 1013durgapuja+3 1016dussehra 1026karwachauth 1103dhanteras 1104chotidiwali 1105diwali 1106govardhan 1107bhaidooj 1111chhath+1 1120devdeepawali 1121gurpurab',
    2030: '0110gurugobind 0113lohri 0114sankranti 0114pongal 0207vasant 0218ravidas 0302shivratri 0319holikadahan 0320holi 0403chaitranavratri+9 0403gudipadwa 0403ugadi 0412ramnavami 0414baisakhi 0416mahavir 0418hanuman 0505akshaya 0517buddha 0702rathyatra 0715gurupurnima 0728sawanshivratri 0802teej 0813rakhi 0821janmashtami 0901ganesh 0909onam 0928sharadnavratri+7 1003durgapuja+3 1006dussehra 1015karwachauth 1024dhanteras 1025chotidiwali 1026diwali 1027govardhan 1028bhaidooj 1031chhath+1 1109devdeepawali 1110gurpurab 1230gurugobind',
    2031: '0114lohri 0115sankranti 0115pongal 0127vasant 0207ravidas 0219shivratri 0308holikadahan 0309holi 0324chaitranavratri+8 0324gudipadwa 0324ugadi 0401ramnavami 0405mahavir 0407hanuman 0414baisakhi 0424akshaya 0507buddha 0622rathyatra 0704gurupurnima 0717sawanshivratri 0722teej 0802rakhi 0810janmashtami 0830onam 0920ganesh 1017sharadnavratri+7 1022durgapuja+3 1025dussehra 1102karwachauth 1112dhanteras 1113chotidiwali 1114diwali 1115govardhan 1116bhaidooj 1119chhath+1 1128gurpurab 1128devdeepawali',
    2032: '0114lohri 0115sankranti 0115pongal 0118gurugobind 0215vasant 0226ravidas 0310shivratri 0326holikadahan 0327holi 0411chaitranavratri+7 0411gudipadwa 0411ugadi 0413baisakhi 0418ramnavami 0423mahavir 0425hanuman 0512akshaya 0525buddha 0709rathyatra 0722gurupurnima 0804sawanshivratri 0809teej 0820rakhi 0820onam 0828janmashtami 0908ganesh 1005sharadnavratri+8 1011durgapuja+3 1014dussehra 1021karwachauth 1031dhanteras 1101chotidiwali 1102diwali 1103govardhan 1104bhaidooj 1108chhath+1 1116devdeepawali 1117gurpurab',
    2033: '0107gurugobind 0113lohri 0114sankranti 0114pongal 0204vasant 0214ravidas 0227shivratri 0315holikadahan 0316holi 0331chaitranavratri+7 0331gudipadwa 0331ugadi 0407ramnavami 0412mahavir 0414hanuman 0414baisakhi 0501akshaya 0514buddha 0628rathyatra 0712gurupurnima 0724sawanshivratri 0729teej 0810rakhi 0817janmashtami 0828ganesh 0907onam 0924sharadnavratri+8 0930durgapuja+3 1003dussehra 1011karwachauth 1020dhanteras 1021chotidiwali 1022diwali 1023govardhan 1025bhaidooj 1029chhath+1 1106gurpurab 1106devdeepawali 1228gurugobind',
    2034: '0113lohri 0114sankranti 0114pongal 0124vasant 0203ravidas 0217shivratri 0304holikadahan 0305holi 0321chaitranavratri+7 0321gudipadwa 0321ugadi 0328ramnavami 0401mahavir 0403hanuman 0414baisakhi 0421akshaya 0503buddha 0717rathyatra 0731gurupurnima 0812sawanshivratri 0817teej 0828onam 0829rakhi 0905janmashtami 0916ganesh 1013sharadnavratri+8 1019durgapuja+3 1022dussehra 1030karwachauth 1108dhanteras 1109chotidiwali 1110diwali 1111govardhan 1112bhaidooj 1117chhath+1 1125gurpurab 1125devdeepawali',
    2035: '0114lohri 0115sankranti 0115pongal 0116gurugobind 0213vasant 0222ravidas 0308shivratri 0323holikadahan 0324holi 0409chaitranavratri+7 0409gudipadwa 0409ugadi 0414baisakhi 0416ramnavami 0420mahavir 0422hanuman 0510akshaya 0522buddha 0707rathyatra 0720gurupurnima 0802sawanshivratri 0806teej 0818rakhi 0818onam 0826janmashtami 0905ganesh 1002sharadnavratri+8 1008durgapuja+3 1011dussehra 1020karwachauth 1028dhanteras 1029chotidiwali 1030diwali 1031govardhan 1101bhaidooj 1105chhath+1 1115gurpurab 1115devdeepawali'  };
  // same date every year
  var FIXED = '0101newyear 0126republic 0308womensday 0414ambedkar 0501labourday 0605environment 0621yoga 0815independence 0915engineers 0917vishwakarma 1002gandhi 1114childrens 1224xmaseve 1225christmas 1231nye';
  // nth Sunday of a month
  var SUNDAYS = [['mothersday', 5, 2], ['fathersday', 6, 3]];

  // look: [sign background, title colour, small text colour, light colours, ornaments, particles, particle colours, extra]
  var GOLDEN = ['#f59e0b', '#fb923c', '#fbbf24'], PETAL = ['#ff9933', '#f5b400', '#e8590c', '#ffc93c'], PARTY = ['#d4a017', '#f5c842', '#e63946', '#2a9d8f', '#457b9d', '#fff'];
  var LOOKS = {
    christmas: ['#7f1d1d,#c8102e,#7f1d1d', '#fff', '#fde68a', ['#e11d48', '#fbbf24', '#16a34a'], ['🎄', '🔔'], 'snow', ['#fff', '#f1f5f9', '#e2e8f0']],
    newyear: ['#0f172a,#312e81,#0f172a', '#fcd34d', '#e0e7ff', ['#fcd34d', '#f472b6', '#60a5fa', '#34d399'], ['⭐', '🎈'], 'paper', PARTY, 'fireworks'],
    diwali: ['#3b0a0a,#7c1d0f,#3b0a0a', '#fbbf24', '#fde68a', 0, ['🏮', '🪔'], 'sparks', ['#ffd166', '#f5c842', '#ffb703'], 'fireworks diyas'],
    holi: ['#be185d,#7c3aed,#0369a1', '#fff', '#fef9c3', ['#ff006e', '#ffbe0b', '#3a86ff', '#06d6a0', '#8338ec'], ['🎨', '🎈'], 'colours', ['#ff006e', '#8338ec', '#3a86ff', '#ffbe0b', '#06d6a0']],
    national: ['tricolour', '#000080', '#334155', ['#ff9933', '#fff', '#138808'], 0, 'paper', ['#ff9933', '#fff', '#138808']],
    puja: ['#7c2d12,#c2410c,#7c2d12', '#fef3c7', '#fed7aa', 0, ['🔔', '🪔'], 'petals', PETAL, 'diyas'],
    harvest: ['#713f12,#a16207,#713f12', '#fef9c3', '#fde68a', ['#f59e0b', '#16a34a', '#dc2626'], ['🌾', '🌻'], 'petals', PETAL],
    kites: ['#0c4a6e,#0369a1,#0c4a6e', '#fff', '#fde68a', ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6'], ['🪁', '🪁'], 'paper', PARTY],
    bonfire: ['#1c0a00,#7c2d12,#1c0a00', '#fdba74', '#fed7aa', ['#fb923c', '#fbbf24'], ['🏮', '🔥'], 'sparks', ['#ffb703', '#fb8500', '#ffd166'], 'glow'],
    sikh: ['#172554,#1e3a8a,#172554', '#fbbf24', '#fde68a', GOLDEN, ['🏮', '🌼'], 'petals', GOLDEN, 'diyas'],
    peace: ['#581c87,#7e22ce,#581c87', '#fff', '#f5d0fe', ['#f0abfc', '#fde68a'], ['🌸', '🪷'], 'petals', ['#f9a8d4', '#f0abfc', '#fbcfe8']],
    industry: ['#1c1917,#57370f,#1c1917', '#f5c842', '#f3e6d6', ['#d4a017', '#f5c842'], ['⚙️', '🔧'], 'sparks', ['#ffb703', '#fb8500', '#ffd166']],
    love: ['#831843,#be185d,#831843', '#fff', '#fbcfe8', ['#f472b6', '#fda4af'], ['💖', '🌷'], 'petals', ['#f472b6', '#fb7185', '#fda4af']],
    father: ['#172554,#1e40af,#172554', '#fff', '#bfdbfe', ['#1e3a8a', '#3b82f6', '#93c5fd'], ['⭐', '👔'], 'paper', ['#1e3a8a', '#3b82f6', '#93c5fd', '#d4a017']],
    green: ['#14532d,#15803d,#14532d', '#fff', '#bbf7d0', ['#16a34a', '#4ade80', '#15803d'], ['🌿', '🍃'], 'petals', ['#16a34a', '#22c55e', '#4ade80']],
    kids: ['#6d28d9,#db2777,#ea580c', '#fff', '#fef9c3', ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'], ['🎈', '🧸'], 'paper', PARTY]
  };
  var RED = '#450a0a,#991b1b,#450a0a', NIGHT = '#0c1445,#1e3a8a,#0c1445';
  // greeting, small line, look, icons, weight (3 = biggest), own sign colour. {Y} = the festival's year, {N} = the next one
  var FEST = {
    newyear: ['Happy New Year {Y}', 'New goals • New growth • New heights', 'newyear', '🎉🎆', 3],
    lohri: ['Happy Lohri', 'Warmth • Joy • Togetherness', 'bonfire', '🔥🌾', 2],
    sankranti: ['Happy Makar Sankranti', 'Rise high • Shine bright', 'kites', '🪁☀️', 2],
    pongal: ['Happy Pongal', 'Harvest • Gratitude • Prosperity', 'harvest', '🌾🐄', 2],
    gurugobind: ['Happy Guru Gobind Singh Jayanti', 'Courage • Faith • Service', 'sikh', '🙏🌼', 2],
    republic: ['Happy Republic Day', 'Proudly building machines in India', 'national', '🎖️🕊️', 3],
    vasant: ['Happy Vasant Panchami', 'Wisdom • Knowledge • New beginnings', 'puja', '🌼📚', 2, '#854d0e,#ca8a04,#854d0e'],
    ravidas: ['Guru Ravidas Jayanti', 'Equality • Devotion • Humanity', 'sikh', '🙏🌼', 2],
    shivratri: ['Happy Maha Shivratri', 'Har Har Mahadev', 'puja', '🔱🕉️', 2, NIGHT],
    holikadahan: ['Holika Dahan', 'May good always win over evil', 'bonfire', '🔥🪔', 2],
    holi: ['Happy Holi', 'Colours • Joy • Togetherness', 'holi', '🎨💦', 3],
    womensday: ["Happy Women's Day", 'Strength • Grace • Leadership', 'love', '💐💜', 1],
    chaitranavratri: ['Happy Chaitra Navratri', 'Nine nights of devotion', 'puja', '🔱🌺', 1, RED],
    gudipadwa: ['Happy Gudi Padwa', 'A new year of success', 'puja', '🎋🌼', 2],
    ugadi: ['Happy Ugadi', 'New year • New hopes', 'puja', '🌿🥭', 2],
    ramnavami: ['Happy Ram Navami', 'Jai Shri Ram', 'puja', '🏹🚩', 2],
    mahavir: ['Happy Mahavir Jayanti', 'Peace • Truth • Non-violence', 'peace', '🙏🌸', 2],
    hanuman: ['Happy Hanuman Jayanti', 'Strength • Devotion • Courage', 'puja', '🚩🙏', 2],
    baisakhi: ['Happy Baisakhi', 'Harvest • Hard work • Prosperity', 'harvest', '🌾🥁', 2],
    ambedkar: ['Ambedkar Jayanti', 'Equality • Justice • Education', 'national', '📘⚖️', 2],
    akshaya: ['Happy Akshaya Tritiya', 'Endless prosperity & success', 'puja', '🪙🌼', 2],
    labourday: ['Happy Labour Day', 'Saluting the hands that build', 'industry', '🛠️⚙️', 1],
    buddha: ['Happy Buddha Purnima', 'Peace • Compassion • Wisdom', 'peace', '☸️🌸', 2],
    mothersday: ["Happy Mother's Day", 'Love • Care • Strength', 'love', '💐❤️', 1],
    environment: ['World Environment Day', 'Greener machines • Greener planet', 'green', '🌳🌍', 1],
    fathersday: ["Happy Father's Day", 'Strength • Guidance • Love', 'father', '👔❤️', 1],
    yoga: ['International Yoga Day', 'Balance • Health • Harmony', 'green', '🧘☀️', 1],
    rathyatra: ['Happy Jagannath Rath Yatra', 'Jai Jagannath', 'puja', '🛕🚩', 2],
    gurupurnima: ['Happy Guru Purnima', 'Gratitude to every teacher', 'puja', '🙏🌕', 2],
    sawanshivratri: ['Happy Sawan Shivratri', 'Har Har Mahadev', 'puja', '🔱🕉️', 2, NIGHT],
    teej: ['Happy Hariyali Teej', 'Greenery • Joy • Togetherness', 'green', '🌿💚', 2],
    independence: ['Happy Independence Day', 'Proudly building machines in India', 'national', '🎖️🕊️', 3],
    rakhi: ['Happy Raksha Bandhan', 'A bond of love & protection', 'puja', '🎀💛', 3, '#831843,#be185d,#831843'],
    janmashtami: ['Happy Krishna Janmashtami', 'Jai Shri Krishna', 'puja', '🪈🦚', 3, '#082f49,#0e7490,#082f49'],
    ganesh: ['Happy Ganesh Chaturthi', 'Ganpati Bappa Morya', 'puja', '🌺🙏', 3],
    onam: ['Happy Onam', 'Prosperity • Harvest • Joy', 'harvest', '🌸🛶', 2],
    engineers: ["Happy Engineers' Day", 'Precision • Innovation • Excellence', 'industry', '⚙️🛠️', 1],
    vishwakarma: ['Happy Vishwakarma Puja', 'Blessings for every machine & maker', 'industry', '⚙️🪔', 2],
    gandhi: ['Gandhi Jayanti', 'Truth • Non-violence • Simplicity', 'national', '🕊️👓', 2],
    sharadnavratri: ['Happy Navratri', 'Nine nights of devotion & dance', 'puja', '🔱🌺', 1, RED],
    durgapuja: ['Happy Durga Puja', 'Jai Maa Durga', 'puja', '🔱🌺', 2, RED],
    dussehra: ['Happy Dussehra', 'May good always win', 'bonfire', '🏹🔥', 3],
    karwachauth: ['Happy Karwa Chauth', 'Love • Faith • Togetherness', 'love', '🌕🪔', 2, RED],
    dhanteras: ['Happy Dhanteras', 'Wealth • Health • Prosperity', 'diwali', '🪙🪔', 2],
    chotidiwali: ['Happy Choti Diwali', 'Light • Joy • Prosperity', 'diwali', '🪔✨', 2],
    diwali: ['Happy Diwali', 'Light • Prosperity • Success', 'diwali', '🪔🎆', 3],
    govardhan: ['Happy Govardhan Puja', 'Gratitude • Devotion • Abundance', 'puja', '⛰️🙏', 2],
    bhaidooj: ['Happy Bhai Dooj', 'A bond of love & care', 'diwali', '🪔💛', 2],
    chhath: ['Happy Chhath Puja', 'Prayers to the rising sun', 'puja', '🌅🪔', 2],
    gurpurab: ['Happy Guru Nanak Jayanti', 'Ik Onkar • Peace • Service', 'sikh', '🙏🪔', 3],
    devdeepawali: ['Happy Dev Deepawali', 'A million lamps of light', 'diwali', '🪔🛕', 2],
    childrens: ["Happy Children's Day", "Tomorrow's engineers start today", 'kids', '🎈🧸', 1],
    xmaseve: ['Happy Christmas Eve', 'Joy • Peace • Prosperity', 'christmas', '🎁🎄', 2],
    christmas: ['Merry Christmas', 'Joy • Peace • Prosperity', 'christmas', '🎁🎄', 3],
    nye: ["Happy New Year's Eve", 'Cheers to a great {N}!', 'newyear', '🥂🎉', 2]
  };

  var DAY = 864e5;
  function days(a, b) { return Math.round((a - b) / DAY); }
  function list(year, text) {
    return text.split(' ').map(function (s) {
      var m = s.match(/^(\d\d)(\d\d)([a-z]+)(?:\+(\d+))?$/), from = new Date(year, m[1] - 1, +m[2]);
      return { id: m[3], from: from, to: new Date(year, m[1] - 1, +m[2] + +(m[4] || 0)) };
    });
  }
  /* which festivals to show on a day: [{id, left}] - left > 0: days to go, 0: today, < 0: passed */
  function pick(today) {
    var all = [], y = today.getFullYear();
    [y - 1, y, y + 1].forEach(function (n) {
      all = all.concat(list(n, FIXED), MOVING[n] ? list(n, MOVING[n]) : []);
      SUNDAYS.forEach(function (r) {
        var d = new Date(n, r[1] - 1, 1); d = new Date(n, r[1] - 1, 1 + (7 - d.getDay()) % 7 + 7 * (r[2] - 1));
        all.push({ id: r[0], from: d, to: d });
      });
    });
    function weight(e) { return FEST[e.id][4]; }
    all.forEach(function (e) { e.left = today < e.from ? days(e.from, today) : today > e.to ? days(e.to, today) : 0; });
    var on = all.filter(function (e) { return e.left === 0; }).sort(function (a, b) { return weight(b) - weight(a); });
    if (on.length) return on;
    var next = all.filter(function (e) { return e.left > 0 && e.left <= BEFORE; }).sort(function (a, b) { return weight(b) - weight(a) || a.left - b.left; });
    if (next.length) return next;
    var past = all.filter(function (e) { return e.left < 0 && e.left >= -AFTER; }).sort(function (a, b) { return weight(b) - weight(a) || b.left - a.left; });
    return past.slice(0, 1);
  }

  function run() {
    if (/^\/thank-you/.test(location.pathname)) return;
    var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var forced = (location.search.match(/[?&]festival=([a-z]+)/) || [])[1], shown;
    if (forced && FEST[forced]) {
      var left = Math.min(BEFORE, +((location.search.match(/[?&]days=(\d+)/) || [])[1] || 0));
      var y = today.getFullYear(), day = pickDate(forced, today) || new Date(y, today.getMonth(), today.getDate() + left);
      shown = [{ id: forced, from: day, left: left }];
    } else shown = pick(today);
    if (!shown.length) return;
    var KEY = 'mmw-fest', name = shown.map(function (e) { return e.id; }).join('+');
    try { if (!forced && sessionStorage.getItem(KEY) === name) return; } catch (e) { /* private mode */ }
    draw(shown, function () { try { sessionStorage.setItem(KEY, name); } catch (e) { /* private mode */ } });
  }
  // preview only: the festival's next real date, so the year in the greeting is right
  function pickDate(id, today) {
    var y = today.getFullYear(), hit = null;
    [y, y + 1].forEach(function (n) { list(n, FIXED + (MOVING[n] ? ' ' + MOVING[n] : '')).forEach(function (e) { if (!hit && e.id === id && e.to >= today) hit = e.from; }); });
    return hit;
  }

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function el(cls, parent, text) { var e = document.createElement('span'); e.className = cls; if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }

  // '🎉🎆' -> ['🎉', '🎆']
  function icons(text) { return window.Intl && Intl.Segmenter ? Array.from(new Intl.Segmenter().segment(text), function (s) { return s.segment; }) : []; }

  function draw(shown, closed) {
    var first = FEST[shown[0].id], look = LOOKS[first[2]], small = innerWidth < 768, i;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hero = document.querySelector('.lam-banner'), header = document.querySelector('.main-header .header-sticky');
    var css = document.createElement('style'); css.textContent = CSS; document.head.appendChild(css);

    var box = document.createElement('div'); box.className = 'lf';
    var deco = el('lf-deco', box); deco.setAttribute('aria-hidden', 'true');
    // everything starts at the header's lower edge, also after the header has shrunk or moved
    function place() {
      var top = header ? Math.max(0, Math.round(header.getBoundingClientRect().bottom)) : 0;
      box.style.top = top + 'px';
      box.style.setProperty('--h', innerHeight - top + 40 + 'px');
      if (corners.length) { // on the right they stand on the banner's buttons
        var button = hero && hero.querySelector('a.btn-default'), at = button ? button.getBoundingClientRect() : 0;
        var up = at && at.top < innerHeight && at.bottom > innerHeight - 90 ? Math.round(innerHeight - at.top + 4) : 0;
        corners[1].style.transform = up ? 'translateY(-' + up + 'px)' : '';
      }
      var corner = !hero || hero.getBoundingClientRect().bottom < top + (small ? 100 : 220);
      sign.style.top = corner ? '' : top + 'px';
      if (corner === sign.classList.contains('lf-corner')) return;
      sign.classList.toggle('lf-corner', corner);
      if (corners[0]) corners[0].style.opacity = corner ? 0 : 1; // the greeting takes this corner; more would cover the text
      clearTimeout(timer);
      sign.classList.remove('lf-away');
      if (corner && small) timer = setTimeout(function () { sign.classList.add('lf-away'); }, 8000); // phones: it would cover the text
    }
    var timer, waiting = false;
    function moved() { if (waiting) return; waiting = true; requestAnimationFrame(function () { waiting = false; place(); }); clearTimeout(moved.end); moved.end = setTimeout(place, 450); }

    // bottom corners: an arch of lights with the festival's icons standing in it, not on phones (the contact bar is there)
    var corners = small ? [] : ['left', 'right'].map(function (side, k) {
      var c = el('lf-corner-set lf-' + side, deco), set = icons(first[3].replace('🎆', '')), colours = look[3] || look[6];
      for (var j = 0; j < 9; j++) {
        var dot = el('lf-dot', c), turn = Math.PI * j / 8, col = colours[j % colours.length];
        dot.style.cssText = 'left:' + (56 - 56 * Math.cos(turn)) + 'px;bottom:' + (4 + 66 * Math.sin(turn)) + 'px;background:' + col + ';box-shadow:0 0 8px ' + col + ';animation-delay:-' + j % 3 * 0.6 + 's';
      }
      [look[4] ? look[4][0] : set[1], set[k] || set[0], look[4] ? look[4][1] : set[0]].forEach(function (t) { el('lf-stand', c, t); });
      return c;
    });
    var extra = look[7] || '';
    if (/glow/.test(extra)) el('lf-glow', deco);
    if (small && /diyas/.test(extra)) { var row = el('lf-diyas', deco); for (i = 0; i < 5; i++) el('', row, '🪔').style.animationDelay = -rnd(0, 1.8) + 's'; }
    if (/fireworks/.test(extra) && !still) for (i = 0; i < (small ? 3 : 6); i++) {
      var f = el('lf-firework', deco), wait = -rnd(0, 2.8), col = ['#facc15', '#f472b6', '#60a5fa', '#34d399', '#fb923c', '#fff'][i];
      f.style.left = (i % 2 ? rnd(66, 92) : rnd(8, 34)) + '%'; f.style.top = rnd(16, 55) + '%';
      for (var r = 0; r < 12; r++) el('', f).style.cssText = '--a:' + r * 30 + 'deg;--c:' + col + ';animation-delay:' + wait + 's';
    }
    // particles
    if (!still) for (i = 0; i < (look[5] === 'colours' ? (small ? 8 : 14) : small ? 14 : 30); i++) {
      var q = el('lf-p lf-' + look[5], deco), size = look[5] === 'colours' ? rnd(50, 120) : look[5] === 'sparks' ? rnd(3, 7) : rnd(6, 12), t = look[5] === 'sparks' || look[5] === 'colours' ? rnd(3, 6) : rnd(6, 11), k = look[6][i % look[6].length];
      q.style.cssText = 'left:' + rnd(0, 98) + '%;width:' + size + 'px;height:' + (look[5] === 'paper' ? size * 0.5 : size) + 'px;background:' + k + ';--dx:' + rnd(-80, 80) + 'px;--r:' + rnd(-500, 500) + 'deg;animation-duration:' + t + 's;animation-delay:-' + rnd(0, t) + 's' +
        (look[5] === 'colours' ? ';top:' + rnd(2, 70) + '%' : '') + (look[5] === 'sparks' ? ';box-shadow:0 0 ' + size * 2 + 'px ' + k : '');
    }

    // greeting
    var sign = document.createElement('div'); sign.className = 'lf-sign'; sign.setAttribute('role', 'status');
    var a = el('lf-icon', sign), text = el('lf-text', sign), title = el('lf-title', text), line = el('lf-line', text), b = el('lf-icon', sign);
    a.setAttribute('aria-hidden', 'true'); b.setAttribute('aria-hidden', 'true');
    var x = document.createElement('button'); x.type = 'button'; x.className = 'lf-x'; x.setAttribute('aria-label', 'Close festival greeting'); x.textContent = '×'; sign.appendChild(x);
    function show(e) {
      var d = FEST[e.id], l = LOOKS[d[2]], year = e.from.getFullYear(), pair = icons(d[3]);
      title.textContent = d[0].replace('{Y}', year);
      line.textContent = e.left > 0 ? (e.left === 1 ? 'Tomorrow' : 'In ' + e.left + ' days') + ' • Advance wishes' : d[1].replace('{N}', year + 1);
      a.textContent = pair[0] || ''; b.textContent = pair[1] || '';
      sign.style.background = l[0] === 'tricolour' ? 'linear-gradient(#ff9933 0 6px,#fff 6px calc(100% - 6px),#138808 calc(100% - 6px))' : 'linear-gradient(90deg,' + (d[5] || l[0]) + ')';
      title.style.color = l[1]; line.style.color = l[2];
      sign.classList.toggle('lf-long', title.textContent.length > 20);
    }
    show(shown[0]);
    if (shown.length > 1) { var at = 0; setInterval(function () { text.classList.add('lf-fade'); setTimeout(function () { at = (at + 1) % shown.length; show(shown[at]); text.classList.remove('lf-fade'); }, 350); }, 5000); }
    document.body.appendChild(box); document.body.appendChild(sign); place();
    addEventListener('scroll', moved, { passive: true }); addEventListener('resize', moved);
    x.addEventListener('click', function () { closed(); box.remove(); sign.remove(); removeEventListener('scroll', moved); removeEventListener('resize', moved); clearTimeout(timer); });
  }

  var CSS = '.lf{position:fixed;left:0;right:0;bottom:0;z-index:20;overflow:hidden;pointer-events:none}' +
    '.lf-deco{position:absolute;inset:0;display:block}.lf-deco span{position:absolute;display:block;font-style:normal}' +
    '@keyframes lfBlink{50%{opacity:.35}}' +
    '.lf-deco .lf-corner-set{bottom:0;display:flex;align-items:flex-end;justify-content:center;gap:2px;width:120px;height:82px;padding-bottom:3px;box-sizing:border-box;transition:transform .35s,opacity .35s}.lf-deco .lf-left{left:14px}.lf-deco .lf-right{right:62px}' +
    '.lf-dot{width:7px;height:7px;border-radius:50%;animation:lfBlink 1.8s ease-in-out infinite}' +
    '.lf-deco .lf-stand{position:relative;font-size:24px;line-height:1.1;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35));transform-origin:50% 100%;animation:lfSway 3s ease-in-out infinite alternate}.lf-deco .lf-stand:nth-last-child(2){font-size:40px;animation-delay:-1.5s}@keyframes lfSway{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}' +
    '.lf-glow{left:0;right:0;bottom:0;height:45%;background:radial-gradient(ellipse at 50% 100%,rgba(255,110,0,.45),transparent 70%);animation:lfBlink 2.4s ease-in-out infinite}' +
    '.lf-diyas{left:0;right:0;bottom:62px;height:24px}.lf-diyas span{font-size:12px;line-height:1.2;animation:lfBlinkSoft 1.8s ease-in-out infinite alternate}@keyframes lfBlinkSoft{from{opacity:.75}to{opacity:1}}' +
    [1, 2, 3, 4, 5].map(function (n) { return '.lf-diyas span:nth-child(' + n + '){left:' + (n * 20 - 12) + '%}'; }).join('') +
    '.lf-firework{width:0;height:0}.lf-firework span{width:3px;height:22px;margin-left:-1px;border-radius:2px;background:linear-gradient(transparent,var(--c));transform-origin:50% 0;opacity:0;animation:lfBoom 2.8s ease-out infinite}' +
    '@keyframes lfBoom{0%{opacity:0;transform:rotate(var(--a)) translateY(0) scaleY(.2)}12%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(36px) scaleY(1)}}' +
    '.lf-p{top:0;animation:lfFall linear infinite}.lf-snow{border-radius:50%;box-shadow:0 0 4px rgba(64,37,21,.35)}.lf-petals{border-radius:60% 0}.lf-paper{box-shadow:0 0 1px rgba(0,0,0,.3)}' +
    '.lf-sparks{border-radius:50%;animation-name:lfRise}.lf-colours{border-radius:50%;filter:blur(8px);animation-name:lfPuff}' +
    '@keyframes lfFall{from{transform:translate3d(0,-30px,0)}to{transform:translate3d(var(--dx),var(--h),0) rotate(var(--r))}}' +
    '@keyframes lfRise{0%{transform:translate3d(0,var(--h),0);opacity:0}15%{opacity:1}100%{transform:translate3d(var(--dx),0,0);opacity:0}}' +
    '@keyframes lfPuff{0%{transform:scale(.2);opacity:0}25%{opacity:.55}100%{transform:scale(1.5);opacity:0}}' +
    '.lf-away{display:none!important}' +
    '.lf-sign{position:fixed;top:0;left:50%;z-index:21;display:flex;align-items:center;gap:14px;box-sizing:border-box;width:max-content;max-width:calc(100% - 24px);padding:20px 40px 12px 22px;pointer-events:auto;transform:translateX(-50%);border:1px solid rgba(232,182,92,.8);border-top:0;border-radius:0 0 18px 18px;box-shadow:0 8px 24px rgba(0,0,0,.35);text-align:center;line-height:1.2}' +
    '.lf-text{display:block;transition:opacity .35s}.lf-fade{opacity:0}.lf-title{display:block;font:italic 700 26px/1.15 Georgia,"Times New Roman",serif;white-space:nowrap}.lf-line{display:block;margin-top:4px;font-size:12px;font-weight:600;letter-spacing:1.4px}' +
    '.lf-icon{font-size:26px;line-height:1}.lf-x{position:absolute;top:50%;right:7px;width:24px;height:24px;margin-top:-10px;padding:0;border:0;border-radius:50%;background:rgba(0,0,0,.35);color:#fff;font-size:17px;line-height:24px;cursor:pointer}' +
    '.lf-corner{top:auto;left:16px;bottom:16px;z-index:90;transform:none;padding:11px 40px 11px 16px;gap:10px;border-top:1px solid rgba(232,182,92,.8);border-radius:14px}.lf-corner .lf-title{font-size:19px}.lf-corner .lf-line{font-size:11px;letter-spacing:.6px}.lf-corner .lf-icon{font-size:21px}.lf-corner .lf-x{margin-top:-12px}' +
    '@media(max-width:767px){.lf-sign{padding:14px 32px 7px 12px;gap:8px;border-radius:0 0 12px 12px}.lf-title{font-size:15px}.lf-line{margin-top:2px;font-size:9.5px;letter-spacing:.4px}.lf-icon{font-size:16px}.lf-x{right:5px;width:22px;height:22px;line-height:22px}' +
    '.lf-corner{left:10px;bottom:calc(64px + env(safe-area-inset-bottom));padding:8px 34px 8px 11px;border-radius:12px}.lf-corner .lf-title{font-size:15px}.lf-corner .lf-line{font-size:9.5px}.lf-corner .lf-icon{font-size:16px}.lf-sign.lf-long .lf-title{font-size:clamp(11px,3.5vw,14px)}.lf-sign.lf-long{gap:6px;padding-left:9px;padding-right:31px}}' +
    '@media print{.lf,.lf-sign{display:none}}@media(prefers-reduced-motion:reduce){.lf-deco *{animation:none!important}}';

  window.lamFestival = { pick: function (d) { return pick(d).map(function (e) { return e.id + ':' + e.left; }); }, all: Object.keys(FEST) };
  // Only after the page has loaded: at the visitor's first move, touch, key or scroll, or 5 seconds later. So loading is never slower.
  var STARTS = ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'scroll'], begun = false, wait;
  function begin() {
    if (begun) return;
    begun = true; clearTimeout(wait);
    STARTS.forEach(function (n) { removeEventListener(n, begin); });
    if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 1000 }); else setTimeout(run, 50);
  }
  function later() { STARTS.forEach(function (n) { addEventListener(n, begin, { passive: true }); }); wait = setTimeout(begin, 5000); }
  if (document.readyState === 'complete') later(); else addEventListener('load', later);
})();
