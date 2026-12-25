// Braves share one articulated model in the roster and on court.
// Illustration coordinates: crown near 0, belt at 385, soles at 600.
const BravesArt = (() => {
  const { shape, oval, ramp } = CharacterArt;
  const ink = "#29131e", seam = "#673335", bronze = "#813a11", ivory = "#fff9ec";
  const sides = [-1, 1];
  const hair = {
    hero: ["#ffab51", "#df5620", "#853111", "#40141a"],
    warrior: ["#e9834c", "#93391d", "#532117", "#270f16"],
    paladin: ["#fffaca", "#ffca56", "#d37823", "#84421c"],
    cleric: ["#ffb060", "#c95823", "#8d3017", "#501b1b"],
    mage: ["#c06bad", "#6e346c", "#401d48", "#241129"],
    archer: ["#ff9a4e", "#cf4a1b", "#802118", "#481427"],
    martialArtist: ["#71809c", "#343150", "#211932", "#110e24"],
    bard: ["#ffffc7", "#ffdb68", "#db8124", "#90401d"]
  };
  const eyes = {
    hero: "#4955cf", warrior: "#a14912", paladin: "#3571ce", cleric: "#ba5d1b",
    mage: "#b83ed0", archer: "#73a328", martialArtist: "#393951", bard: "#069d97"
  };
  const cloth = {
    hero: ["#9688ff", "#5143c0", "#34247d", "#201449"],
    warrior: ["#f18a52", "#ae4d2a", "#753124", "#38191e"],
    paladin: ["#fffbff", "#e7d7eb", "#b599bb", "#624b73"],
    cleric: ["#c5f9ff", "#69b8ff", "#4979d0", "#293664"],
    mage: ["#fa6ae2", "#bb21aa", "#80117f", "#360f4e"],
    archer: ["#d7eb57", "#8eae20", "#536c11", "#26350e"],
    martialArtist: ["#ffffff", "#fff6de", "#d1c6c9", "#887483"],
    bard: ["#ff8083", "#ca2450", "#821137", "#460f2b"]
  };
  const lime = ["#efff84", "#a3df28", "#58a332", "#214d24"];
  const forest = ["#80d989", "#238555", "#114531", "#10282a"];

  function part(c, x, y, angle = 0, sx = 1, sy = sx) {
    c.save();
    c.translate(x, y);
    if (angle) c.rotate(angle);
    c.scale(sx, sy);
  }

  function paint(c, d, fill, edge = ink, w = 6) {
    return shape(c, d, fill, edge, w);
  }

  function line(c, d, color = ink, width = 4) {
    shape(c, d, null, color, width);
  }

  function gold(c, y, size) {
    return ramp(c, -size * 0.28, y-size, size * 0.35, y+size, "#fffbc1", "#fff14e", "#ffbd00", "#e67b04", "#ffda32");
  }

  function metal(c, y, size) {
    return ramp(c, -size, y-size, size, y+size, "#a188ab", "#fffbfa", "#f6e7ee", "#ae96b3", "#fff9ff", "#896b99");
  }

  function leather(c, y, size) {
    return ramp(c, -size, y-size, size*0.6, y+size, "#f38e4b", "#ae5026", "#743021", "#43151b");
  }

  function bolt(c, x, y, r, core) {
    oval(c, x, y, r, r, core || gold(c, y, r), bronze, Math.max(2, r*0.18));
    oval(c, x-r*0.29, y-r*0.38, r*0.36, r*0.28, "#fffadd");
  }

  function sun(c, x, y, r, core) {
    part(c, x, y, 0, r/50);
    paint(c, "M0 -50L10 -24 35 -35 24 -10 50 0 24 10 35 35 10 24 0 50 -10 24 -35 35 -24 10 -50 0 -24 -10 -35 -35 -10 -24Z", gold(c, 0, 50), bronze, 4);
    shape(c, "M0 -50V0L-10 -24ZM-50 0H0L-24 10ZM0 50V0L10 24ZM50 0H0L24 -10Z", "#ffef4e");
    line(c, "M-25 -11L-33 -32 -11 -23M-9 -23L0 -46", "#fffec0", 2.8);
    bolt(c, 0, 0, 24, core);
    c.restore();
  }

  function gem(c, x, y, scale = 1, red = true) {
    part(c, x, y, 0, scale);
    paint(c, "M0 -35L31 -3 0 35 -31 -3Z", gold(c, 0, 36), ink, 5);
    paint(c, "M0 -24L20 -3 0 22 -20 -3Z", red ? "#ff2441": "#ffe647", bronze, 3);
    shape(c, "M0 -24L-20 -3H-4Z", "#ffffcc");
    shape(c, "M-4 -3L0 22 20 -3 0 -24 3 -4Z", red ? "#9c003c": "#ee8106");
    c.restore();
  }

  function face(c, a) {
    const {job, mood, happy, big, skin, hairTone} = a;
    const hurt = mood === "hit", out = mood === "out", sad = mood === "defeat";
    const quiet = job === "cleric" || job === "paladin";
    const soft = job === "cleric" || job === "bard";
    const intense = mood === "windup" || mood === "special" || mood === "fire" || mood === "focus";
    const confident = mood === "catch" || job === "hero" || job === "bard";
    const lashes = job === "cleric" || job === "mage";
    part(c, 0, 0, 0, big ? 1.1: 1, 1);
    for (const s of sides) {
      part(c, 0, 0, 0, s, 1);
      paint(c, "M74 184C113 145 128 231 77 224L68 209Z", skin);
      shape(c, "M85 204Q101 216 103 192Q95 178 85 204", "#dc7140");
      c.restore();
    }
    paint(c, big
 ? "M-84 184Q-100 66 0 62Q103 70 82 195L75 229Q45 262 0 262Q-56 258 -79 226Z"
 : "M-85 176C-97 94 -55 67 0 69Q101 66 84 185L74 218Q58 249 5 261Q-47 258 -72 226Q-82 207 -85 176Z", skin);
    shape(c, "M-82 156Q-79 88 0 87Q89 77 83 177L73 205 70 157Q33 130 -12 148Q-54 127 -69 165L-71 190Z", "#a6392e40");
    if (big) {
      shape(c, "M-78 209Q-55 244 1 249Q57 247 78 211L74 228Q29 270 -24 256L-73 229Z", "#97361d59");
      line(c, "M-70 207l-10 10M-63 219l-10 11M-55 230l-9 9M-41 236l-6 11M-27 241l-4 13M-12 243l-2 14M3 244v14M17 242l2 14M34 238l5 13M51 230l6 12M62 219l8 11M70 207l8 9", "#572415", 3.6);
    }
    for (const s of sides) {
      part(c, 0, 0, 0, s, 1);
      if (job === "archer") {
        for (const [x, y] of [[41, 201], [53, 197], [61, 206], [48, 211]]) oval(c, x, y, 2.35, 2.35, "#c3591f");
      }
      if (happy && !quiet && job !== "martialArtist") {
        line(c, "M47 203l5 -6M57 201l5 -6", "#f67a56", 4);
      }
      part(c, 36, 181, big ? -0.03: soft ? 0.03: -0.06, 1, quiet ? 1.01: 1);
      if (out) {
        line(c, "M-15 -12L13 12M-14 12L14 -12", ink, 8);
      } else if (hurt || sad) {
        line(c, hurt ? "M15 -13L-15 0 15 9": "M-19 -1Q-4 10 18 2", ink, 7);
      } else if (happy && (big || (job === "archer" && s === 1))) {
        line(c, "M-19 2Q0 -20 20 4", ink, 7);
      } else {
        part(c, 0, 0, happy ? 0.08: intense ? -0.08: soft ? -0.015: -0.035, 1, happy ? 1.09: intense ? 0.8: 1);
        const white = paint(c, "M-22 -7Q-7 -16 20 -10Q20 18 0 18Q-18 17 -22 -7Z", ramp(c, 0, -11, 0, 15, "#dfb8b6", "#fffaf4", "#fff"), "#8c473a", 1.8);
        c.save();
        c.clip(white);
        const dx = s * (a.portrait ? (job === "mage" ? -6: 0) : 5) - 2;
        oval(c, dx, 1, 11.8, 17.6, ramp(c, 0, -9, 0, 19, "#25122b", eyes[job], eyes[job]), ink, 2.8);
        oval(c, dx, -2, 5.4, 10, ink);
        oval(c, dx-4*s, -5, 3.6, 4.3, "#fff");
        c.restore();
        shape(c, lashes
 ? "M-24 -4Q-5 -24 21 -14L32 -16 21 -4 16 5 16 -6Q-3 -12 -24 -4Z"
 : "M-24 -4Q-14 -19 19 -13L27 -8 18 -1 16 -7Q-4 -12 -24 -4Z", ink);
        c.restore();
      }
      if (!out) {
        part(c, 0, -22, happy ? 0.18: sad ? 0.37: intense ? -0.18: soft ? -0.015: -0.09, 1, big ? 1.65: 1);
        paint(c, happy || sad ? "M-23 1Q-7 -20 19 -3Q3 -9 -23 5Z": "M-24 0Q10 -15 23 0Q9 -5 -23 5Z", hairTone[2], ink, 3);
        c.restore();
      }
      c.restore();
      c.restore();
    }
    if (big) paint(c, "M-12 198Q0 173 12 198Q0 202 -12 198", "#e58a46", "#993b27", 2);
    else line(c, "M5 194L9 199 6 202", "#cc5b32", 2.6);

    part(c, 2, 219, happy ? -0.055: 0.03, big ? 1.43: 1);
    if (out) {
      oval(c, 0, 5, 12, 15, "#8b2634", ink, 4);
      shape(c, "M-9 10Q0 1 10 10Q2 27 -9 10", "#ff8374");
    } else if (hurt || mood === "windup" || (happy && job === "martialArtist")) {
      paint(c, happy ? "M-25 -7Q0 0 24 -9Q5 25 -25 -7Z": "M-20 4L-14 -5Q0 -10 15 -5L21 5Q0 1 -20 4Z", ivory, "#843020", 3.7);
    } else if ((happy && !quiet) || mood === "special") {
      const wide = happy && job !== "mage";
      part(c, 0, -3, 0, wide ? 1: 0.64, happy ? 1: 0.82);
      paint(c, "M-30 -5Q-3 0 30 -7Q23 27 0 28Q-21 28 -30 -5Z", "#74202b", "#5a1c19", 4);
      shape(c, "M-27 -3Q0 1 27 -5L24 2Q0 7 -23 3Z", ivory);
      shape(c, "M-17 17Q0 6 17 17Q0 35 -17 17Z", "#ff8376");
      c.restore();
    } else {
      line(c, happy ? "M-21 -1Q2 13 21 -4": mood === "catch" ? "M-16 0Q7 11 21 -7": sad ? "M-14 5Q1 -7 15 4": confident ? "M-14 2Q5 4 19 -4": "M-12 1Q0 -1 12 1", "#792b20", 3.8);
    }
    c.restore();
    c.restore();
  }

  function locks(c, a, d, y, h) {
    const [shine, mid, base, shade] = a.hairTone;
    paint(c, d, ramp(c, -25, y, 10, y+h, shine, mid, base, shade), ink, 5);
  }

  function hairBack(c, a, behind) {
    const {job, hairTone: [shine, mid]} = a;
    if (behind) {
      // Wave the ends without pulling the fringe off the face.
      part(c, 0, 114);
      c.transform(1, 0, -a.flow*0.18, 1, 0, 0);
      for (const s of sides) {
        part(c, 0, 0, 0, s, 1);
        locks(c, a, "M14 14Q107 -26 112 53C110 109 186 113 160 165C122 222 230 221 169 305Q180 267 142 260C167 303 131 349 73 326Q111 311 91 282C58 262 44 180 3 187Z", 1, 346);
        shape(c, "M72 37C91 136 163 98 126 171C93 232 184 213 133 285Q152 245 97 228C40 194 120 160 96 131Q50 90 72 37Z", mid);
        shape(c, "M108 86Q149 116 132 142Q138 119 108 114ZM135 202Q197 231 155 265Q169 236 135 225Z", shine);
        c.restore();
      }
      c.restore();
    } else if (job === "mage") {
      part(c, 0, 123, 0.15);
      oval(c, 0, 0, 192, 59, ramp(c, 0, -30, 0, 65, "#370d40", "#621055", "#ab1496"), ink, 6);
      c.restore();
    } else if (job === "cleric" || job === "bard") {
      part(c, 0, 0, a.flow*-0.044, 1, job === "bard" ? 0.94: 1);
      locks(c, a, "M-92 255Q-145 246 -117 188C-102 144 -155 142 -103 82Q-26 -24 75 54C128 96 109 149 132 182Q151 221 119 236Q96 282 10 254Z", 24, 251);
      for (const s of sides) {
        part(c, 0, 0, 0, s, 1);
        shape(c, "M98 115C83 174 143 204 113 234Q137 228 125 189Q101 136 98 115M90 198Q105 247 72 248Q88 266 106 240Z", mid);
        c.restore();
      }
      c.restore();
    } else if (job === "paladin") {
      paint(c, "M-87 232Q-152 180 -89 106L80 77Q138 177 89 229Q40 201 -87 232Z", metal(c, 168, 102));
    } else {
      part(c, 0, 165, 0, job === "archer" ? 0.94: 0.96, job === "archer" ? 0.83: 1);
      locks(c, a, "M-100 69L-119 80Q-114 50 -110 40L-145 42 -123 14Q-167 0 -161 -41Q-145 -30 -124 -43Q-147 -62 -135 -85Q-94 -71 -95 -105Q-71 -113 -69 -137Q-35 -113 -7 -135Q40 -139 80 -98Q107 -68 132 -89Q142 -63 128 -45Q143 -48 151 -59Q163 -28 138 -13Q148 -10 158 -22Q150 18 113 13L132 33 105 34Q118 65 99 74L92 54Q92 86 62 102L62 84 32 106 -26 91 -57 105 -60 79 -85 93Z", -136, 240);
      shape(c, "M-157 -35Q-135 -7 -78 -56L-105 -22Q-148 -2 -157 -35M105 -49Q142 -43 151 -56Q138 -23 94 -23Z", mid);
      c.restore();
    }
  }

  function ribbon(c, a) {
    const right = a.portrait && a.job === "hero";
    part(c, right ? 99: -99, 164, Math.sin(a.time/120)*0.06+a.flow*0.24, right ? -0.91: 1, 1);
    paint(c, "M-3 3C-40 11 -68 -9 -109 20L-100 55Q-68 23 0 28Q-55 33 -75 91L-39 76Q-34 47 17 21Z", ramp(c, 0, 0, -68, 68, "#9d1021", "#ff3638", "#ce0825"));
    shape(c, "M-8 16Q-31 28 -75 26L-97 43Q-52 27 -8 16M-51 51L-70 81 -43 63Z", "#74071d");
    c.restore();
  }

  function band(c, y) {
    part(c, 0, y);
    paint(c, "M-107 16Q-107 -66 8 -61Q118 -63 101 10Q17 -32 -107 27Z", ramp(c, -97, -20, 86, -30, "#981027", "#ff4540", "#e2001b", "#850021"), ink, 5);
    shape(c, "M-66 -20Q-14 -48 59 -33Q-17 -42 -66 -13Z", "#ff8560");
    c.restore();
  }

  function spikes(c, a) {
    const {job, hairTone: [shine, mid, base]} = a;
    if (job === "martialArtist") {
      locks(c, a, "M-103 145Q-155 104 -141 51Q-124 76 -99 67Q-120 30 -104 4L-51 39Q-41 -1 -67 -26Q-1 -15 20 23Q40 3 34 -26Q94 12 84 50L117 19Q132 64 110 86L140 69Q138 126 88 152Z", -18, 173);
      shape(c, "M-96 24L-39 84 -88 54ZM-32 -4Q10 20 18 64L-5 36 -24 30ZM58 4L74 40 59 69Z", shine);
      band(c, 137);
      locks(c, a, "M-86 83Q-57 39 -1 81Q41 29 94 72Q116 100 90 163L71 91 56 110 29 90Q4 133 -34 136Q-15 110 -30 92L-70 111 -62 102 -87 183Q-118 136 -86 83Z", 56, 126);
      shape(c, "M-103 126L-91 87 -57 72 -75 91ZM-22 83Q-1 92 -11 129L13 86Z", shine);
      return;
    }
    part(c, 0, 0, 0, a.big ? 0.96: 1, a.big ? 0.97: 1);
    locks(c, a, "M-86 146Q-132 160 -154 120Q-131 122 -115 95Q-146 64 -119 33Q-114 59 -60 44Q-85 22 -71 0Q-37 24 27 19L-1 2C39 -16 102 15 92 59L125 48Q126 67 103 79Q149 77 152 113Q135 99 121 105Q151 141 119 172L108 144 89 164 54 93 -55 87Z", 0, 169);
    shape(c, "M-68 9Q-54 37 -14 39L-51 43Q-21 60 15 37L51 51Q30 17 -10 24Q-51 25 -68 9M22 4Q78 16 75 65Q84 34 70 25ZM-118 49Q-111 66 -45 52L-81 75 -61 74 -96 85Z", mid);
    shape(c, "M-65 11Q-23 27 11 22L21 34 -15 28 -13 31ZM21 7Q79 17 82 46Q63 17 21 7M-119 55Q-110 71 -82 62L-91 70Z", shine);
    line(c, "M-116 49Q-97 92 -47 64M35 12Q67 28 62 71M70 77Q99 74 113 55", base, 4);
    if (!a.big) band(c, 146);
    else {
      locks(c, a, "M-104 135Q-130 104 -123 59Q-104 87 -62 73Q-94 45 -86 18Q-51 44 -31 38Q8 28 53 74Q98 52 93 18Q124 39 119 93L140 81Q142 124 95 147L65 122Q96 169 83 201Q67 95 1 115Q-39 81 -93 168Z", 18, 146);
      shape(c, "M-87 41Q-51 49 -24 46L-13 58Q-52 71 -87 41M46 115Q99 88 105 45Q114 97 46 115Z", mid);
      locks(c, a, "M-76 146Q-106 54 -27 64Q-45 41 -65 40Q2 24 12 100Q38 79 22 29Q64 65 30 109Q62 91 84 58Q81 111 16 121Q-35 75 -76 146Z", 43, 110);
      shape(c, "M-60 99Q-54 58 -16 74Q-43 72 -60 99M-15 72L-5 97Q-27 76 -41 92Z", shine);
      shape(c, "M-100 83Q-69 108 -12 91L-68 104 -73 116Z", mid);
      c.restore();
      return;
    }
    locks(c, a, "M-104 187C-140 113 -87 86 -70 75Q-106 92 -136 92Q-126 129 -74 113Q-91 163 -68 188Q-81 129 -42 100Q-40 140 -8 150Q-17 105 18 84Q38 84 55 136Q62 122 56 96Q98 116 80 183Q142 111 68 76Q42 52 19 69Q-18 26 -104 89Q-89 83 -82 84Q-132 129 -104 187Z", 52, 122);
    shape(c, "M-99 90Q-43 37 -2 60Q-53 55 -68 100L-63 78ZM-52 115Q-43 51 9 70L-16 83 -14 72Q-44 86 -52 115M30 73Q57 58 95 113L57 85 65 99Z", shine);
    shape(c, "M-38 112Q-23 65 13 71Q-17 78 -12 147Q-18 121 -28 106L-30 127ZM92 141Q82 103 54 87L73 108Z", base);
    shape(c, "M-134 96Q-107 100 -68 76Q-105 118 -134 96M-94 93Q-113 126 -88 153Q-104 117 -82 98M89 102L109 147Q118 119 89 102Z", mid);
    line(c, "M-83 176Q-110 102 -47 67M93 88Q112 97 113 124", base, 3);
    c.restore();
  }

  function feather(c, a, x, y, angle, color) {
    part(c, x, y, angle+a.wave*0.065+a.flow*0.3);
    paint(c, "M0 2Q17 -69 118 -38Q101 -25 84 -23L99 -17Q81 -7 66 -7L76 -3Q43 17 0 2Z", ramp(c, 40, -46, 53, 12, ivory, color, "#a86b68"), ink, 5);
    line(c, "M0 2Q52 -30 100 -36", "#b47657", 2.8);
    c.restore();
  }

  function helmet(c, a) {
    part(c, -12, 60, 0.05+a.flow*0.15+a.wave*0.04, 1.04, 1.04);
    paint(c, "M-22 18C-89 -4 -27 -70 5 -53Q44 -68 75 -42C137 -36 110 14 149 -10Q173 18 143 28Q167 58 180 39C189 80 158 89 139 72Q167 110 127 149Q141 98 86 73L22 18Z", ramp(c, 60, -49, 14, 68, "#fffefa", "#f4d6da", "#a36a90"));
    shape(c, "M-18 10Q-30 -35 22 -49Q-7 -30 2 6ZM10 7Q56 -54 98 -14Q56 -28 27 14ZM59 7Q103 -6 138 18Q128 19 105 17L125 34Z", "#fffefa");
    shape(c, "M-14 -5Q-21 -36 11 -53Q-10 -32 -14 -5M16 8Q39 -42 79 -40Q39 -26 16 8M66 26Q140 19 147 84Q120 47 66 26Z", "#b47492");
    c.restore();
    oval(c, -10, 59, 26, 17, gold(c, 55, 18), ink, 5);
    locks(c, a, "M-92 194L-94 166 -122 178Q-98 152 -93 92L0 72Q83 65 117 178L91 168 86 198 66 132 56 154 59 125Q51 146 -7 162Q1 143 2 119Q-9 141 -51 146L-38 128Z", 92, 110);
    shape(c, "M-107 167L-58 114 -69 141ZM0 157L20 118 43 115ZM66 118L86 128 100 156Z", ivory);
    part(c, 0, -8);
    paint(c, "M-112 151Q-108 69 -11 53Q90 67 106 147Q43 106 -7 134Q-50 110 -112 151Z", metal(c, 98, 87));
    paint(c, "M-110 143L-105 111 -99 121Q-60 72 -12 58Q45 69 98 126L91 123 97 112 106 146 101 154Q46 107 -7 143Q-52 110 -108 160ZM-81 122Q-38 99 -7 121Q32 101 73 121Q41 86 -9 68Q-50 81 -81 122Z", gold(c, 110, 59), bronze, 4);
    sun(c, -9, 92, 27);
    c.restore();
  }

  function flowingHair(c, a) {
    const {job, hairTone: [shine, mid, base]} = a;
    if (job === "mage") {
      locks(c, a, "M-60 103Q-92 148 -74 168C-51 222 -133 198 -96 265Q-149 221 -113 191Q-90 179 -115 157Q-135 134 -77 82L46 72Q127 94 102 155Q88 197 119 213Q152 233 102 284Q119 246 88 222Q62 195 79 164Q91 128 26 120L41 153Q9 149 -17 114Q-34 143 -9 162Q-62 150 -60 103Z", 66, 193);
      shape(c, "M-81 96Q-118 134 -86 169Q-139 138 -81 96M-44 105L-36 132 -51 113M90 170Q86 209 112 217Q145 244 116 264Q123 251 111 236Q83 209 90 170Z", shine);
      part(c, 0, 111, 0.16+a.wave*0.015);
      paint(c, "M-142 9Q-98 -73 -4 -117C21 -131 72 -95 103 -71L128 -79Q153 -62 156 -20L128 -45 104 -34 74 -44 132 19Z", ramp(c, -40, -126, 40, 35, "#ff7ee3", "#a9189f", "#4b094c", "#b6149d"));
      shape(c, "M-60 -77Q-2 -124 22 -111Q52 -94 61 -60L28 -91 -1 -97 15 -84 -23 -90ZM96 -61L130 -69 148 -42 129 -54 107 -49Z", "#e340c0");
      line(c, "M-120 -9Q-120 -48 -90 -37Q-74 -67 -44 -48Q-18 -85 0 -46Q19 -80 46 -45Q79 -64 98 -23", gold(c, -29, 62), 8);
      paint(c, "M-191 31C-169 -66 120 -43 192 37Q200 56 182 72Q173 40 76 33Q-161 -19 -191 31Z", ramp(c, -145, -34, 106, 56, "#6a0568", "#e449c3", "#9d159b", "#5a0b65"));
      line(c, "M-190 31Q-154 -16 68 29Q184 40 184 65", gold(c, 30, 40), 8);
      gem(c, -11, -37, 1.09);
      c.restore();
      return;
    }
    locks(c, a, "M-44 80Q-85 171 -50 197Q-68 210 -87 173Q-69 214 -100 233C-90 193 -164 166 -96 83Q-71 44 -12 42Q72 33 98 110Q122 128 99 174Q98 199 114 205Q70 203 78 154Q71 140 37 102L43 131Q27 128 19 99Q1 137 -24 149L-19 130Q-45 149 -66 146Z", 53, 173);
    // Fill each glint separately: the compound path can lose the canvas at small scales.
    shape(c, "M-105 149Q-103 96 -26 73L-48 110 -44 93Q-78 106 -105 149Z", shine);
    shape(c, "M-95 149L-77 112 -80 132 -69 123Z", shine);
    shape(c, "M-26 135L8 73 4 111 -4 108Z", shine);
    shape(c, "M32 88Q75 85 88 134L67 106 63 112Z", shine);
    if (job === "cleric") {
      line(c, "M-55 114Q-31 87 -14 64M13 63Q20 91 45 105M42 76Q70 78 85 116", base, 3);
      for (let i = 0;i < 6;i++) {
        part(c, -93+i*24, 108-i*19+i*i*2.25, i*0.16-0.7);
        paint(c, "M-20 9Q-6 -24 23 -8Q11 12 -20 9Z", ramp(c, 0, -10, 0, 10, shine, mid, base), seam, 3);
        line(c, "M-8 -1Q8 -21 22 -10Q6 -8 -4 1Z", base, 3);
        c.restore();
      }
      const heal = a.player.getGrandHealGemStyle();
      sun(c, -90, 116, 44, a.portrait ? null : heal.core);
      if (heal.glowAlpha) {
        c.save();
        c.globalAlpha = heal.glowAlpha;
        oval(c, -90, 116, 7*heal.starScale, 7*heal.starScale, heal.glow);
        c.restore();
      }
    } else if (job === "archer") {
      locks(c, a, "M-21 80C-80 77 -100 138 -151 98Q-135 143 -91 135Q-116 161 -143 145Q-123 199 -64 157L-80 159Q-50 131 -20 115Q-37 143 8 164Q-6 126 49 87Z", 77, 91);
      shape(c, "M-135 115Q-91 136 -54 94L-71 120Q-101 142 -135 115M-5 106L-22 149 -24 126Z", shine);
      const [light, tone, dark, shadow] = a.tone;
      paint(c, "M-102 99Q-148 66 -47 25Q31 -3 73 31Q115 66 125 112Q120 148 98 122Q45 62 -102 99Z", ramp(c, -26, 22, -4, 126, light, tone, dark, shadow));
      shape(c, "M-105 82Q-63 17 39 21Q-18 27 -28 48L8 40Z", light);
      shape(c, "M-93 96Q-59 38 44 66L87 85 64 78Q44 52 17 43L40 71Q-34 56 -93 96", dark);
      line(c, "M-86 88Q15 43 114 112", a.accent, 8);
      feather(c, a, 61, 76, a.variant === 2 ? -0.64: a.variant === 1 ? -0.06: -0.29, a.variant === 2 ? "#fb8854": a.variant === 1 ? "#faff7e": "#ffe9e5");
      bolt(c, 68, 76, 20);
    } else {
      paint(c, "M-127 101C-167 55 -110 63 -97 18Q-82 -29 -11 23Q118 -14 108 78L144 122Q73 85 -23 99Z", ramp(c, -28, 5, 0, 114, "#ff8489", "#c51d49", "#7a0f36", "#340c27"));
      shape(c, "M-116 71Q-92 56 -86 29Q-71 2 -27 28L-57 26 -47 41Q-84 36 -116 71Z", "#f85b69");
      feather(c, a, -73, 81, -1.79, "#70fff1");
      feather(c, a, -79, 75, -1.24, "#fff6bf");
      paint(c, "M-147 131Q-153 101 -115 81Q27 35 140 103L106 117Q54 81 -59 117Z", ramp(c, 0, 65, 0, 119, "#36c1a0", "#09514f", "#162733"));
      line(c, "M-145 125Q-42 67 108 111", gold(c, 98, 32), 8);
      gem(c, -83, 91, 0.73, false);
    }
  }

  function head(c, a, behind = false) {
    if (a.happy) {
      part(c, 0, 181, a.job === "mage" ? 0.12 : -0.055);
      c.translate(0, -181);
    } else {
      // Keep the chin on the collar. Undo the body's shear before drawing hair, face and headgear.
      const neck = 254;
      const tilt = a.mood === "defeat" ? 0.09 : a.lean * 0.32 + a.stride * 0.012;
      part(c, 0, neck);
      c.transform(1, 0, a.lean * a.squash, 1, 0, 0);
      c.rotate(tilt);
      c.translate(0, -neck);
    }
    hairBack(c, a, behind);
    if (behind) {
      c.restore();
      return;
    }
    if (a.job === "hero" || a.job === "martialArtist") ribbon(c, a);
    face(c, a);
    if (a.job === "paladin") helmet(c, a);
    else if (a.job === "hero" || a.big || a.job === "martialArtist") spikes(c, a);
    else flowingHair(c, a);
    c.restore();
  }

  function cape(c, a) {
    const {job, tone} = a;
    if (a.big || job === "martialArtist") return;
    const color = ({
      hero: ["#ff5850", "#db0d23", "#840820", "#51081a"],
      cleric: ["#fffffd", "#fff3e2", "#f2b89a", "#855169"],
      bard: ["#52d5b0", "#008279", "#12555c", "#092632"]
    })[job] || tone;
    const short = job === "archer" || job === "bard";
    part(c, 0, 264, 0.03+a.flow*0.45, 1, short ? 0.8: 0.99);
    c.transform(1, 0, -0.11-a.wave*0.06, 1, 0, 0);
    paint(c, "M-61 0C-105 88 -199 121 -205 260Q-201 291 -163 283L-155 311Q-76 268 27 304L73 289Q128 312 155 274C132 183 84 86 66 15Z", ramp(c, -27, 71, 48, 296, color[2], color[3], color[2]));
    shape(c, "M-62 6Q-202 175 -202 247Q-185 205 -144 248Q-105 118 -43 51L-85 153Q-147 225 -150 300Q-98 258 -45 287L0 6Z", ramp(c, -128, 26, -76, 290, ...color));
    shape(c, "M-198 227Q-148 114 -89 71L-148 175 -149 211Q-181 200 -198 227", color[0]);
    shape(c, "M41 17Q117 76 150 265L103 243Z", color[1]);
    shape(c, "M-150 259Q-89 215 -46 69Q-55 169 -122 229L-143 282Z", color[1]);
    line(c, "M-62 7C-105 88 -199 121 -205 260Q-201 291 -163 283L-155 311M-176 280L-148 196Q-105 94 -80 78", ink, 5);
    if (job !== "hero") {
      line(c, "M-200 243Q-180 210 -147 245M-155 288Q-129 256 -90 266M105 279Q122 286 149 257", a.accent, 12);
    }
    c.restore();
  }

  function fur(c, x, y, scale) {
    part(c, x, y, 0, scale);
    paint(c, "M-48 10L-30 -13 36 -17 55 12 41 7 41 25 16 14 21 27 -4 18 -19 30 -19 16 -43 25 -37 11Z", ramp(c, -4, -11, 5, 26, "#fff4ce", "#fbbc77", "#ad5227"), ink, 5);
    c.restore();
  }

  function leg(c, a, side) {
    const { job, big, tone, stride, leap, duck } = a;
    const silk = job === "cleric" || job === "mage";
    const boot = big || job === "archer" || job === "bard";
    const white = job === "cleric" || job === "paladin";
    const fighter = job === "martialArtist";
    const advance = side*stride;
    const flex = leap*(side < 0 ? 0.8: 0.47) + (duck ? 0.28: 0) + Math.max(0, -advance)*0.45;
    part(c, side*(big ? 50: 38), 400, -Math.max(-0.20, advance)*0.56-side*(leap*0.16+(duck ? 0.19: 0)), side*(big ? 1.23: 1.04), 1);
    const pants = fighter ? ramp(c, -45, 6, 44, 92, "#fffcf1", "#ccc6e2"): job === "mage" ? "#59234e": job === "bard" ? "#194853": boot ? leather(c, 37, 62): ramp(c, -38, 6, 32, 90, tone[1], tone[2], tone[3]);
    paint(c, fighter
 ? "M-31 -9L31 -6Q96 68 63 107L72 109 57 139 7 146 -6 114 -1 105Q-19 88 -31 -9Z"
 : "M-40 -8L24 -17Q70 62 62 91L52 106 4 106Q-25 78 -40 -8Z", pants);
    shape(c, "M-16 13L28 12Q50 44 44 70L8 82 23 60Z", fighter ? "#fff": "#fff7e42f");
    part(c, 29, 86, side*flex);
    paint(c, "M-25 -5L29 -10 43 78 52 94 -11 95 -12 71Z", boot ? leather(c, 40, 65): white ? metal(c, 38, 50): ramp(c, -36, 0, 39, 70, ...tone));
    shape(c, "M-18 0L8 32 13 67 -6 89 0 45Z", "#39204655");
    if (!fighter) {
      paint(c, "M-34 -5Q-9 -21 35 -20L39 8Q-4 0 -26 24Z", boot ? leather(c, 6, 23): gold(c, 1, 20), ink, 4);
      if (big) fur(c, 1, 16, 0.86);
      if (!silk) {
        paint(c, "M-34 -6Q-11 -43 16 -8L9 12 -17 25 -39 12Z", white ? metal(c, 0, 27): big ? metal(c, -2, 35): gold(c, -1, 24), ink, 5);
        shape(c, "M-34 -5L-15 0 2 -16 -6 15 -20 20Z", "#fffaddaa");
        if (job === "archer" || job === "bard") gem(c, -9, 2, 0.47, false);
      } else if (!white) gem(c, 2, 8, 0.69);
      if (!boot) shape(c, "M-20 22L-1 15 -9 53 -13 56ZM18 16L28 12 34 38Z", "#fff7eb6b");
    }
    const trim = fighter ? "#d91b25": boot ? leather(c, 67, 20): gold(c, 62, 20);
    paint(c, "M-19 59Q7 38 41 49L47 69 -16 77Z", trim, ink, 5);
    paint(c, "M-15 77Q17 56 44 65Q82 77 79 107Q60 115 -18 108Z", boot ? leather(c, 88, 31): fighter ? "#29203a": white ? metal(c, 82, 36): ramp(c, 8, 59, 50, 110, ...tone));
    shape(c, "M12 68Q49 60 66 88Q42 77 25 88Z", boot ? "#f58b4b": fighter ? "#696282": "#ffffff8c");
    paint(c, "M-18 95Q25 103 79 95L81 111Q44 117 -19 111Z", boot ? leather(c, 101, 20): fighter ? ivory: gold(c, 103, 13), ink, 4);
    shape(c, "M-11 99L7 100 2 111 -12 109ZM19 101H28L24 111H16Z", "#fff9d65b");
    if (fighter) line(c, "M17 69L32 89M30 67L45 85", ivory, 6);
    c.restore();
    c.restore();
  }

  function belt(c, a) {
    const big = a.big;
    part(c, 0, 385, 0, big ? 1.31: 1, big ? 1.2: 0.96);
    paint(c, "M-68 -14Q8 -21 66 -14L74 15Q8 11 -75 16Z", leather(c, 0, 27), ink, 5);
    line(c, "M-62 -9L-24 -11", "#ec8746", 3);
    paint(c, "M-18 -21H24Q30 -21 30 -15V16Q30 20 23 20H-19Q-24 20 -24 16V-15Q-24 -21 -18 -21ZM-12 -9V9H18V-9Z", gold(c, 0, 25), ink, 4);
    line(c, "M-13 0H-2", "#ffc319", 5);
    if (big) for (const x of [-46, 48]) bolt(c, x, 0, 6, "#c78e86");
    c.restore();
    if (a.job === "archer") {
      paint(c, "M-98 381L-44 381 -52 425Q-77 432 -109 419Z", leather(c, 408, 28), ink, 5);
      paint(c, "M-100 368Q-75 361 -44 373L-52 393Q-74 402 -106 389Z", leather(c, 383, 22), ink, 4);
      bolt(c, -76, 385, 5);
    }
  }

  function robe(c, a) {
    const light = a.job === "cleric";
    const [shine, mid, dark, low] = a.tone;
    part(c, 0, 378, a.flow*0.11+a.wave*0.025, 1, 1-a.leap*0.13);
    paint(c, "M-46 -1Q-115 46 -130 129Q-84 122 -68 153L-42 123 52 128 66 143Q85 111 141 126Q106 37 49 -4Z", ramp(c, -131, 39, 113, 105, shine, mid, dark, mid, low));
    for (const s of sides){
      part(c, 0, 0, 0, s, 1);
      shape(c, "M46 0Q84 12 131 117Q113 114 93 120L78 62 83 103 44 82Z", light ? "#fff9e9": mid);
      if (!light) {
        line(c, "M62 92Q83 47 93 112Q110 82 122 118", gold(c, 96, 22), 7);
      }
      line(c, "M67 137Q85 110 133 121", gold(c, 123, 33), 10);
      c.restore();
    }
    paint(c, light ? "M-19 0H21L49 142 3 178 -41 155Z": "M-23 -1H24L51 86 -52 89Z", gold(c, 65, 104), ink, 4);
    shape(c, light ? "M-12 4H14L36 136 2 159 -28 142Z": "M-11 7H14L34 74 -35 76Z", light ? metal(c, 76, 100): dark);
    if (light) sun(c, 1, 102, 31);
    c.restore();
  }

  function body(c, a) {
    const { job, big, tone } = a;
    const white = job === "paladin";
    const fighter = job === "martialArtist";
    const mage = job === "mage";
    const healer = job === "cleric";
    const fabric = ramp(c, -58, 268, 52, 440, ...tone);
    const plate = white ? metal(c, 329, 116): fabric;
    part(c, 0, 0, 0, big ? 1.33: 1, 1);
    paint(c, "M-45 259Q-100 266 -73 319L-58 372 -94 435 1 464 94 435 58 372 78 299Q89 254 32 252Z", plate);
    shape(c, "M-71 307Q-54 351 -1 356L-49 362 -59 377 -53 330ZM64 306L39 369 22 438 64 418 53 382 73 317Z", "#2a0a3b66");
    shape(c, "M-58 285L12 300 -27 340 -52 332ZM5 348L39 309 24 348Z", "#ffffff36");
    paint(c, "M-29 242L-29 275 2 304 32 275 30 242Z", a.skin, ink, 4);
    if (big) {
      paint(c, "M-63 246L-20 264 65 362 41 374 -73 268Z", leather(c, 306, 62), ink, 4);
      paint(c, "M-65 356L55 246 70 264 -41 379Z", leather(c, 304, 84), ink, 5);
      for (const [x, y] of [[-19, 283], [22, 289], [-6, 319]]) bolt(c, x, y, 8, metal(c, y, 16));
      for (const s of sides) fur(c, 52*s, 421, 1.04);
      paint(c, "M-23 386H23L30 457 1 483 -27 458Z", leather(c, 420, 55), ink, 5);
      line(c, "M-19 393L-21 454 1 472 23 455 18 394", gold(c, 432, 51), 7);
    } else if (fighter) {
      paint(c, "M-36 250L32 331 60 322 -18 249Z", "#353047", ink, 4);
      paint(c, "M42 249L-53 366 -31 386 68 262Z", "#373147", ink, 5);
      line(c, "M53 255L-44 377", "#ff3939", 8);
      sun(c, 41, 325, 17);
      paint(c, "M-66 363L68 365 75 393 -75 401Z", "#231c33");
      paint(c, "M-21 383Q-76 386 -128 430L-105 438 -114 465Q-76 413 -22 411L-2 451 15 439 -3 390Z", "#392d46");
      line(c, "M-20 389L-86 425M-92 421L-86 438", "#ff5041", 6);
      gem(c, -18, 389, 0.6);
    } else if (mage || healer) {
      robe(c, a);
      paint(c, "M-32 303L-14 386 17 386 32 303Z", healer ? metal(c, 325, 84): tone[2], bronze, 5);
      line(c, "M-34 308L-17 378M36 305L17 378", "#ffca20", 6);
    } else {
      for (const s of sides) {
        part(c, 0, 0, 0, s, 1);
        paint(c, "M13 389L58 387 96 444 34 460Z", plate, ink, 5);
        line(c, "M19 398L38 450 86 440", a.accent, 10);
        shape(c, "M31 401L50 398 64 437 51 440Z", "#ffffff4b");
        c.restore();
      }
      if (white) {
        paint(c, "M-13 375L16 382 31 461 -1 489 -32 462Z", metal(c, 428, 68), gold(c, 451, 74), 10);
        sun(c, 0, 315, 43);
      } else if (job === "hero") {
        paint(c, "M0 299L14 322 40 326 19 344 23 370 0 357 -24 370 -19 344 -40 326 -13 322Z", gold(c, 336, 35), ink, 4);
        shape(c, "M0 302L0 336 -37 326 -11 325ZM0 336L21 365 17 342Z", "#fff476");
      } else if (job === "archer") {
        paint(c, "M-76 369L56 258 75 276 -47 388Z", leather(c, 325, 92), ink, 4);
        gem(c, 29, 314, 0.66, false);
      } else {
        line(c, "M-46 281Q-43 343 0 340Q52 335 42 282", "#ffd74f", 6);
        line(c, "M7 324L8 285 31 292 30 329", gold(c, 301, 23), 8);
        for (const [x, y] of [[-2, 324], [21, 328]]) oval(c, x, y, 10, 8, gold(c, y, 11), bronze, 2);
      }
    }
    c.restore();
    if (!fighter) belt(c, a);
  }

  function collar(c, a) {
    const { job, tone } = a;
    if (a.big || job === "martialArtist" || job === "paladin") return;
    const hero = job === "hero";
    const red = ["#ff6960", "#f21f2a", "#c80822", "#800722"];
    const silk = job === "cleric" ? ["#ffffff", "#fff7e3", "#fededd", "#a27987"] :
      job === "bard" ? ["#4cdab1", "#057067", "#194453", "#12263a"] : hero ? red : tone;
    paint(c, "M-99 294Q-91 237 -36 239L58 239Q111 239 92 292Q44 274 6 307Q-50 275 -99 294Z", ramp(c, -54, 234, 25, 310, ...silk));
    shape(c, "M-86 267Q-71 228 -3 268Q-48 251 -86 277ZM26 266L62 242Q91 249 85 271Q68 255 26 266Z", silk[0]);
    if (job === "cleric") line(c, "M-76 263Q-44 241 -4 269Q32 244 64 262", "#d9a28e", 5);
    line(c, "M-84 283Q-57 271 6 301Q47 275 88 284", hero ? silk[3]: a.accent, 8);
    if (hero || job === "archer") {
      paint(c, "M-67 247Q-11 233 31 255Q78 239 79 259C89 290 31 309 -12 283Q-39 266 -73 266Z", ramp(c, -17, 245, 10, 303, ...silk), ink, 5);
      shape(c, "M-46 251Q-12 255 26 268L60 261Q17 282 -46 251Z", silk[0]);
      if (hero) bolt(c, -19, 280, 15);
    } else if (job === "mage") gem(c, 6, 289, 0.92);
    else bolt(c, 4, 285, 18);
  }

  function shoulder(c, a, s) {
    if (a.big && s < 0) return;
    const {job, tone} = a;
    const armor = a.big || job === "hero" || job === "paladin";
    if (!armor && job !== "archer") return;
    part(c, s*(a.big ? 104: 71), 292, s*0.24, s, 1);
    paint(c, "M-40 9Q-39 -44 6 -44Q43 -44 57 8L-5 25Z", a.big ? gold(c, -10, 40): job === "paladin" ? metal(c, -10, 46): ramp(c, -20, -44, 17, 26, ...tone));
    shape(c, "M-22 -27Q19 -62 45 -6Q10 -30 -3 4Z", "#ffffff59");
    shape(c, "M-26 1Q-15 -30 10 -37L26 -33Q-7 -20 -10 9Z", "#fff9d24d");
    line(c, "M-34 7L-4 18 49 4", a.accent, 9);
    if (a.big) sun(c, 2, -12, 28);
    c.restore();
  }

  function arm(c, a, s, hand) {
    const {job, big, tone} = a;
    const fighter = job === "martialArtist";
    const bare = big || fighter || job === "archer";
    const bell = job === "cleric" || job === "mage";
    const bard = job === "bard";
    const shoulderX = (big ? 99: 66)*s;
    const dx = hand.x-shoulderX, dy = hand.y-296;
    const reach = Math.hypot(dx, dy);
    // Keep the elbow low for bent arms, straighten it as a ball is released.
    const bend = Math.sqrt(Math.max(0, 76*76-reach*reach*0.22));
    const reachOut = Math.max(0, Math.min(1, (dx*s-44)/36));
    const lift = Math.max(0, Math.min(1, (30-dy)/30));
    let elbowX = shoulderX + dx*0.5 + s*bend*(0.8-reachOut*0.94);
    let elbowY = 296 + dy*0.5 + bend*(0.16+Math.max(lift, reachOut)*0.64);
    if (hand.elbow) [elbowX, elbowY] = hand.elbow;
    const thickness = big ? (a.cradle ? 1.35 : 1.56) : fighter ? 1.09 : 1;
    const segment = (x, y, tx, ty, size) => {
      part(c, x, y, Math.atan2(x-tx, ty-y), thickness*size, Math.max(40, Math.hypot(tx-x, ty-y)+2)/85);
    };
    const cloth = () => job === "paladin" ? metal(c, 46, 58): ramp(c, -32, 6, 24, 90, ...tone);
    const bareArm = () => ramp(c, -32, 24, 37, 48, ...a.flesh);
    segment(shoulderX, 296, elbowX, elbowY, big ? 1.03: 1);
    paint(c, bard ? "M-22 -14Q-70 26 -30 84Q-3 106 29 82Q65 11 22 -13Z":
      "M-24 -12C-46 11 -40 56 -27 83Q-11 106 25 86Q42 70 36 27Q34 0 23 -13Z",
      bare ? bareArm(): bard ? metal(c, 37, 55): cloth(), ink, 5);
    shape(c, "M-30 28Q-20 -2 7 6Q-17 21 -14 57L-27 78Z", "#fff4db68");
    if (big || fighter) line(c, "M-29 29Q-14 14 1 15", "#c75b35", 3);
    if (big) shape(c, "M-29 64Q15 85 35 39L27 82 -10 94Z", "#a437285e");
    if (bard) line(c, "M-31 66Q0 80 33 67", "#efa912", 12);
    c.restore();

    segment(elbowX, elbowY, hand.x, hand.y, bell ? 1.02: 1);
    if (bell) {
      paint(c, "M-26 -21Q-10 -35 29 -17L49 83Q6 107 -51 81Z", cloth(), ink, 5);
      shape(c, "M-20 -10L-4 82 -39 83Z", "#44083559");
      oval(c, 0, 85, 48, 18, tone[3], gold(c, 85, 16), 11);
    } else {
      paint(c, "M-30 -11Q0 -32 29 -13Q38 28 24 80Q0 93 -22 82Q-37 44 -30 -11Z",
        fighter || bard ? metal(c, 31, 52): big || job === "archer" ? leather(c, 32, 49): cloth(), ink, 5);
      shape(c, "M-22 -10L-13 -12 -5 73 -17 73Z", "#fff4db52");
      if (fighter) {
        line(c, "M-32 7L30 20M-29 43L30 26M-29 49L27 59", "#998fac", 4);
        line(c, "M-24 67L24 73", "#cb1626", 12);
      } else if (big || job === "archer") {
        line(c, "M-30 5Q0 20 30 6M-26 54Q0 66 28 55", "#54221e", 8);
        bolt(c, 0, 35, big ? 9: 6, metal(c, 32, 22));
      } else {
        line(c, "M-26 38Q0 46 27 38", "#7a391a", 16);
        line(c, "M-26 38Q0 46 27 38", gold(c, 57, 14), 11);
      }
    }
    c.restore();
  }

  function glove(c, a, s, h) {
    const metalGlove = a.job === "paladin" || a.job === "hero";
    const fill = metalGlove ? metal(c, 0, 43) : ramp(c, -16, -26, 13, 40, ...a.flesh);
    part(c, h.x, h.y, h.angle || 0, (h.palm && s === 1 ? 1: -s)*h.size, h.size);
    if (h.palm) {
      paint(c, "M-22 -13Q-14 -24 17 -31Q32 -29 23 -20L14 -11 48 -15Q61 -14 56 -6Q64 0 57 5Q61 12 51 15Q49 25 28 28Q-7 37 -22 15Z", fill, ink, 5);
      line(c, "M25 0L56 -6M31 9L57 5M30 18L51 15", seam, 2.7);
    } else {
      if (h.thumb) {
        paint(c, "M-18 -14Q-19 -64 0 -63Q13 -62 10 -41L7 -12Z", fill, ink, 5);
      }
      paint(c, "M-25 -22Q-12 -35 15 -28Q34 -19 28 2Q27 30 1 30Q-31 26 -28 -6Z", fill, ink, 5);
      shape(c, "M-26 -4Q-16 20 16 19L23 12Q23 29 -2 27L-19 21Z", "#af552e66");
      line(c, "M6 -14Q28 -13 28 -6M8 -2Q21 -2 26 4M7 10Q17 10 21 16", metalGlove ? "#9c7184": "#ae4f2c", 3.3);
      line(c, "M-22 -15Q-1 -20 0 -3Q-2 3 -11 4", metalGlove ? "#b08da2": "#ca693d", 3);
      shape(c, "M-22 -15Q-7 -33 16 -21Q-8 -20 -22 -10", "#fff7d8ad");
    }
    c.restore();
  }

  function magic(c, a, x, y) {
    part(c, x, y-62+a.wave*8, 0.06*a.wave, 1, 1+a.wave*0.09);
    const halo = c.createRadialGradient(0, -8, 7, 0, -8, 66);
    halo.addColorStop(0, "#ff9effd0");
    halo.addColorStop(1, "#c22cff00");
    oval(c, 0, -8, 66, 66, halo);
    paint(c, "M0 25C-45 27 -43 -13 -11 -39Q1 -48 -12 -62C22 -63 2 -24 12 -21Q25 -25 23 -43C58 -12 30 30 0 25Z", ramp(c, 0, -52, 0, 26, "#7613f2", "#dd26fc", "#ff90fc"), "#8c0ad1", 4);
    shape(c, "M0 21C-27 16 -25 -6 -12 -15Q-14 0 -4 -4Q-1 -16 6 -29C2 -9 33 8 0 21Z", "#fff8ff");
    c.restore();
  }

  function shield(c, a, x, y, size) {
    part(c, x, y, -0.12, size*0.78, size);
    oval(c, -7, 0, 92, 100, leather(c, 0, 90), ink, 7);
    oval(c, 0, 0, 89, 99, gold(c, 0, 100), ink, 5);
    oval(c, 0, 0, 73, 84, a.job === "paladin" ? metal(c, 0, 91): ramp(c, -66, -64, 58, 71, "#ff6963", "#de0815", "#8a061b"), bronze, 4);
    shape(c, "M-71 -19Q-55 -91 19 -81L-30 8 -35 -38Z", "#fff8f046");
    line(c, "M-77 -29Q-53 -91 3 -92M17 -91Q25 -91 34 -86", "#fff9a0", 5);
    for (let i = 0;i < 10;i++) {
      const angle = i*Math.PI/5;
      bolt(c, 81*Math.sin(angle), 91*Math.cos(angle), 4);
    }
    sun(c, 0, 0, 69);
    c.restore();
  }

  function shaft(c, height, fill) {
    c.fillStyle = fill;
    c.lineWidth = 6;
    c.strokeStyle = ink;
    c.beginPath();
    c.roundRect(-10, -height, 20, height+64, 7);
    c.fill();
    c.stroke();
  }

  function ring(c, y, size = 1) {
    part(c, 0, y, 0, size);
    paint(c, "M-17 -8Q0 -14 17 -8L17 8Q0 5 -17 8Z", gold(c, -2, 17), ink, 4);
    c.restore();
  }

  function blade(c, job, x, y, angle, scale) {
    const axe = job === "warrior", lance = job === "paladin";
    part(c, x, y, angle, scale);
    if (lance) {
      part(c, 0, 223);
      shaft(c, 348, ramp(c, -12, 0, 12, 0, "#4b2648", "#96738f", "#341832"));
      c.restore();
      ring(c, 164);
      ring(c, 177, 0.79);
    } else {
      c.scale(axe ? 1.28: 1, 1);
      shaft(c, 82, leather(c, 0, 47));
      ring(c, 55);
    }
    if (axe) {
      part(c, 0, -76, -0.12, 0.78, 1);
      const axeHead = paint(c, "M-5 -21Q-83 -38 -115 -109Q-177 6 -45 96Q-86 18 0 12L29 10 26 -24 -5 -21Z", metal(c, 0, 119));
      paint(c, "M-105 -77Q-131 2 -61 51Q-59 0 -7 -1L20 -20Q-46 -14 -105 -77Z", ramp(c, -118, -36, -41, 49, "#a287a2", "#51344d", "#9d7e9a"), "#fff6fa", 4);
      c.save();
      c.clip(axeHead);
      shape(c, "M-130 -12L-115 -24 -114 -8 -126 10ZM-120 26L-108 19 -103 26 -112 38Z", ivory);
      c.restore();
      c.restore();
      ring(c, -72, 1.24);
    } else {
      part(c, 0, lance ? -113: -43, 0, lance ? 1.26: 0.95);
      paint(c, "M-16 0L-31 -91 0 -160 31 -91 15 0Z", metal(c, -48, 91));
      shape(c, "M0 -151L0 -92 -26 -79Z", ivory);
      shape(c, "M0 -89L27 -76 12 -2 0 -2Z", "#896b9d");
      line(c, "M0 -155V-8M-26 -78L0 -92 28 -78", "#fff9fe", 3);
      if (!lance) {
        paint(c, "M-46 -12H46L42 13H-42Z", gold(c, 1, 13), ink, 5);
        bolt(c, 0, 0, 17, "#f21d17");
      } else {
        ring(c, 0, 1.25);
        ring(c, 15);
      }
      c.restore();
    }
    c.restore();
  }

  function staff(c, h) {
    part(c, h.x, h.y, -0.112);
    part(c, 0, 170);
    shaft(c, 322, ramp(c, -10, 0, 11, 0, "#bf590c", "#ffe242", "#ae4508"));
    c.restore();
    ring(c, -84);
    ring(c, 203);
    sun(c, 0, -156, 70);
    oval(c, 0, -156, 36, 36, null, "#fff68a", 5);
    c.restore();
  }

  function bow(c, x, y, angle, size) {
    part(c, x, y, angle, size);
    line(c, "M-8 -173L-8 139", ink, 4);
    const curve = "M2 -191Q-37 -196 -14 -141Q9 -83 -1 -44L-4 54Q-3 87 -22 124Q-40 174 -5 167";
    line(c, curve, ink, 25);
    line(c, curve, leather(c, -8, 177), 15);
    line(c, "M-14 -141Q14 -69 -3 -46", "#ffa752", 4);
    line(c, "M0 -191Q-29 -193 -21 -167M-6 166Q-24 168 -22 148", "#ffd61f", 14);
    ring(c, -50);
    ring(c, 50);
    c.restore();
  }

  function arrows(c) {
    part(c, -93, 320, -0.67);
    for (let i = -1;i <= 1;i++) {
      part(c, i*16, i === 0 ? -15: 0, 0.12*i);
      line(c, "M0 5V-117", ink, 13);
      line(c, "M0 5V-117", "#b85a22", 6);
      paint(c, "M0 -130Q16 -117 8 -75L-2 -66 -10 -79Q-12 -121 0 -130Z", metal(c, -87, 41), ink, 4);
      c.restore();
    }
    paint(c, "M-38 -65H38L26 150 -26 150Z", leather(c, 30, 80));
    ring(c, -55, 2.19);
    c.restore();
  }

  function lute(c, x, y, angle, size) {
    part(c, x, y, angle, size);
    paint(c, "M-78 -12Q-59 -73 24 -52Q73 -50 109 -20L214 -14 214 10 111 13Q83 61 6 74Q-87 84 -78 -12Z", leather(c, 0, 79));
    paint(c, "M-75 -12C-61 -86 71 -66 107 -12Q60 54 -1 60Q-83 66 -75 -12Z", ramp(c, 0, -61, 0, 59, "#fff4a4", "#ffbe4b", "#c35817"), bronze, 5);
    oval(c, 30, -4, 26, 30, "#41152b", bronze, 5);
    oval(c, 30, -4, 17, 20, null, gold(c, 0, 19), 3);
    line(c, "M-32 -22V20", ink, 11);
    for (let i = -1;i <= 1;i++) {
      part(c, 0, i*6);
      line(c, "M-32 -2L211 -3", ivory, 2.5);
      c.restore();
      bolt(c, 202+i*14, i === 0 ? 18: -19, 6);
    }
    gem(c, 213, -3, 0.63, false);
    c.restore();
  }

  function wornGear(c, a) {
    const job = a.job;
    if (job === "archer") arrows(c);
    if (a.portrait) return;
    if (job === "hero") {
      shield(c, a, -88, 340, 0.84);
      blade(c, job, -114, 283, -0.49, 0.84);
    } else if (job === "warrior") blade(c, job, -109, 321, -0.55, 0.86);
    else if (job === "paladin") shield(c, a, -101, 325, 0.96);
    else if (job === "archer") bow(c, -91, 354, -0.15, 0.88);
    else if (job === "bard") lute(c, -94, 401, -1.94, 0.87);
  }

  function displayGear(c, a, left, right) {
    switch (a.job) {
      case "hero": case "paladin":
        blade(c, a.job, left.x, left.y, a.job === "hero" ? -0.20: -0.08, 1);
        shield(c, a, right.x, right.y, 1);
        break;
      case "warrior": blade(c, a.job, left.x, left.y, 0.5, 1); break;
      case "cleric": staff(c, left); break;
      case "archer": bow(c, right.x, right.y, 0.14, 1); break;
      case "bard": lute(c, -62, 386, -0.39, 1); break;
    }
  }

  function smoothStep(t) {
    t = Math.max(0, Math.min(1, t));
    return t*t*(3-2*t);
  }

  // Both palms and the held ball use this point, relative to the player's feet.
  function grip(p) {
    if (p.state === "throwing" && p.throwPhase === "windup") {
      return p.throwKind === "shoot" ? {x: -62, y: -126, wind: true} : {x: -52, y: -92, wind: true};
    }
    if (p.state === "catching" || p.catchSuccessTimer > 0) {
      const tuck = smoothStep(p.catchSuccessTimer / 0.12);
      return {x: 34-24*tuck, y: -48+14*tuck, cradle: true};
    }
    return {x: 34, y: -48};
  }

  function hands(a, ball) {
    const p = a.player;
    const hand = (x, y, angle = 0, size = a.big ? 1.32: 1, elbow) => ({x, y, angle, size, elbow});
    const palm = (x, y, angle = 0, size = 1) => ({...hand(x, y, angle, size), palm: true});
    if (a.portrait) {
      switch (a.job) {
        case "hero": return [hand(-154, 352, -0.2, 1.04, [-119, 353]), hand(110, 383)];
        case "paladin": return [hand(-157, 309, -0.07, 1.06, [-119, 356]), hand(102, 377)];
        case "warrior": return [hand(-188, 269, 0.5, 1.45, [-165, 347]), hand(121, 401, 0.58, 1.3, [174, 355])];
        case "cleric": return [hand(-157, 341, -0.12, 1.12, [-121, 390]), {...palm(139, 376, 0.45), elbow: [103, 330]}];
        case "mage": return [{...palm(-169, 314, -0.14), elbow: [-106, 388]}, hand(98, 332, -0.26, 1, [119, 389])];
        case "archer": return [{...hand(-96, 308, 0.04, 1.14, [-143, 363]), thumb: true}, hand(139, 364, 0.13, 1.06, [100, 347])];
        case "martialArtist": return [hand(-133, 289, -0.3, 1.62, [-99, 360]), hand(97, 322, 0.32, 1.12, [139, 381])];
        case "bard": return [hand(-62, 378+a.wave*8, -0.2, 1, [-126, 347]), hand(104, 315, -0.36, 1, [122, 371])];
      }
    }
    if (a.mood === "out" || a.mood === "hit") return [palm(-177, 229, -1.1), palm(172, 230, 1.05)];
    if (a.release) {
      const reach = a.reach;
      const lift = p.throwKind === "shoot" ? 113 : 78;
      return [
        hand(a.big ? -143 : -113, 388),
        palm(125+108*reach, 354-lift*reach, -0.38*reach, a.big ? 1.3 : 1.1)
      ];
    }
    if (p.hasBall) {
      const {x, y, r} = ball;
      if (a.cradle) return [palm(x-r*0.91, y+r*0.5, -0.15), palm(x+r*0.91, y+r*0.5, -1.85)];
      if (a.wind) return [palm(x-r*0.18, y+r*0.91, 0.1, 1.09), hand(164, 298, -0.12)];
      return [a.mood === "windup" || a.mood === "special" ? palm(x-r*0.9, y+r*0.45): hand(a.big ? -143: -108, 385), palm(x+r*0.16, y+r*0.97, 0.12, 1.15)];
    }
    if (p.catchTimer > 0) return [palm(7, 341, -0.36), palm(188, 232, -0.43)];
    if (a.duck) return [hand(-109, 229, -0.31), hand(106, 225, 0.25)];
    if (a.leap > 0.4) return [hand(-154, 268), hand(146, 214)];
    if (a.moving) {
      return sides.map(s => hand(s*(a.big ? 137: 99)+a.stride*55, 344+a.stride*53*s, 0.42*s));
    }
    if (a.job === "martialArtist") return [hand(-79, 311, -0.5, 1.11), hand(130, 264, 0.34, 1.13)];
    if (a.job === "mage" && a.mood === "idle") return [palm(-139, 354, -0.06), hand(95, 355)];
    return [hand(a.big ? -156: -110, 392+a.wave*4, -0.12), hand(a.big ? 147: 127, a.mood === "victory" ? 182: 354-a.wave*3, 0.25)];
  }

  function guard(c, a) {
    const pulse = Math.min(1, a.player.shieldGuardTimer/0.74);
    part(c, 126, 321);
    c.globalAlpha = 0.38 + pulse*0.34;
    c.strokeStyle = "#fff4a8";
    c.lineWidth = 20;
    c.beginPath();
    c.arc(0, 0, 132+32*pulse, -2.16, 2.16);
    c.stroke();
    for (let i = -3;i <= 3;i++) oval(c, 167*Math.cos(i*0.54), 167*Math.sin(i*0.54), 9, 9, "#fffcdb");
    c.restore();
  }

  function draw(c, player, scale, drawY, time, mood) {
    const id = player.uniformEmblem.slice("braves-".length);
    const job = Object.hasOwn(cloth, id) ? id : "hero";
    const big = job === "warrior";
    const portrait = mood === "select";
    const happy = portrait || mood === "victory";
    const duck = player.dodgeType === "duck" && player.dodgeTimer > 0;
    const hold = player.hasBall ? grip(player) : null;
    const wind = hold?.wind, cradle = hold?.cradle;
    const release = player.state === "throwing" && !player.hasBall;
    const shooting = player.throwKind === "shoot";
    const moving = !happy && mood !== "defeat" && !duck && Math.hypot(player.vx, player.vy) > 15;
    const dash = moving && player.isDashing;
    const stride = moving ? Math.sin(time/(dash ? 72: 116)+player.x*0.018)*(dash ? 1: 0.63) : 0;
    const wave = Math.sin(time/235 + player.x*0.021);
    const leap = Math.min(1, player.jumpZ/24);
    const landing = player.jumpVelocity < 0 ? Math.max(0, 1-player.jumpZ/26) : 0;
    const flow = (dash ? 0.95: moving ? 0.45: leap*0.32);

    // Shift weight before the release, then ease back into the current stride.
    const travel = dash ? 0.09 : moving ? 0.04 : 0;
    const follow = shooting ? 0.108 : 0.076;
    const reach = release ? smoothStep(player.throwTimer / (shooting ? 0.18 : 0.14)) : 0;
    let lean = travel;
    if (mood === "defeat") lean = -0.06;
    else if (wind) {
      const back = shooting ? -0.025 : 0.015;
      const shift = smoothStep(((shooting ? 0.41 : 0.31)-player.throwTimer)/0.12);
      lean = back + (follow-back)*shift;
    } else if (release) {
      lean += (follow-travel)*reach;
    }
    const squash = duck ? 0.72 : mood === "out" ? 0.8 : 1-landing*0.075;
    const variant = job !== "archer" ? 0: player.name === "ルイ" ? 2: player.name === "レイ" ? 1: 0;
    const tone = variant === 2 ? forest: variant === 1 ? lime: cloth[job];
    const flesh = big ? ["#ffcf8b", "#ffa35c", "#d46b37"]: ["#fff1c3", "#ffcd93", "#f7a36b"];
    const a = {
      player, job, big, mood, portrait, happy, time, stride, wave, flow, moving, leap, duck,
      wind, release, cradle, variant, tone, hairTone: hair[job], flesh, skin: ramp(c, -39, 122, 29, 263, ...flesh),
      accent: variant === 2 ? "#df6934": variant === 1 ? "#fff6a2": "#ffcb20",
      lean, squash, reach
    };

    // Fit the original foot anchor and local scale; no changes to player or ball coordinates.
    const unit = job === "mage" ? 0.282: job === "paladin" ? 0.276: 0.258;
    const yScale = unit * squash;
    const foot = 27;
    const rise = 9*Math.abs(stride);
    // Invert the torso transform to keep the hands on the grip during movement.
    const ball = hold ? {
      x: (hold.x+(hold.y-foot)*lean)/unit, y: 600+(hold.y-foot)/yScale+rise,
      r: 24/player.getCharacterVisualScale()/unit
    } : null;
    const [left, right] = hands(a, ball);
    c.save();
    c.lineJoin = c.lineCap = "round";
    c.translate(player.x, drawY);
    c.scale(scale*(portrait ? 1: player.facing), scale);
    if (mood === "out") c.rotate(-0.94);
    else if (mood === "hit") c.rotate(-0.14-Math.min(0.32, Math.abs(player.knockbackX)*0.0004));
    c.translate(0, foot);
    c.transform(unit, 0, -lean*yScale, yScale, 0, 0);
    c.translate(0, -600-rise);
    cape(c, a);
    wornGear(c, a);
    for (const s of sides) leg(c, a, s);
    if (job === "mage") head(c, a, true);
    body(c, a);
    arm(c, a, -1, left);
    if (!cradle) arm(c, a, 1, right);
    for (const s of sides) shoulder(c, a, s);
    collar(c, a);
    head(c, a);
    if (cradle) arm(c, a, 1, right);
    if (portrait) displayGear(c, a, left, right);
    glove(c, a, -1, left);
    if (!(portrait && (job === "hero" || job === "paladin"))) glove(c, a, 1, right);
    if (job === "mage" && left.palm && !player.hasBall && (portrait || mood === "idle") && !moving && !duck && !leap) {
      magic(c, a, left.x+19, left.y);
    }
    if (job === "paladin" && player.shieldGuardTimer > 0) guard(c, a);
    c.restore();
  }

  return { draw, grip };
})();
