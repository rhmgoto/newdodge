// The six Arkmaz rigs share a 470-unit illustration space. Only the drawing
// transform changes; the actor's world origin, draw scale and collision boxes stay intact.
const ArkmazArt = (() => {
  const { shape: path, oval, ramp } = CharacterArt;
  const ink = "#100b16";
  const pale = "#fff9e7";
  const sides = [-1, 1];

  function gold(c, y, height) {
    return ramp(c, 0, y, 6, y + height, "#fff591", "#ffc12b", "#f39b13", "#a84a16");
  }

  function silver(c, x, y, width, height) {
    return ramp(c, x, y, x + width, y + height,
      "#716586", "#fff8ee", "#c5c1d0", "#89829f", "#5b5475", "#c6c1d4");
  }

  function ruby(c, x, y, size, amber = false) {
    c.save();
    c.translate(x, y);
    c.scale(size/30, size/30);
    path(c, "M0 -38L30 0 0 38 -30 0Z", gold(c,-36,85), ink, 5);
    path(c, "M0 -25L19 0 0 26 -19 0Z", amber ? "#ffd232" : "#e52138", "#aa3e26", 1.6);
    path(c, "M-19 0L0 -25 0 -1Z", amber ? pale : "#ff9d8a");
    path(c, "M0 26L19 0 0 -1 -19 0Z", amber ? "#ff951c" : "#b20a30");
    path(c, "M0 26L19 0 0 -1Z", amber ? "#c55919" : "#690f34");
    path(c, "M-18 -1L0 -25 -6 -6Z", pale);
    path(c, "M-25 -1L1 -35 14 -16 0 -26Z", "#fff7a1");
    c.restore();
  }

  function shadow(c, y, radius, m) {
    if (!m.out && !m.airborne) oval(c,0,y,radius,10,"#230d2728");
  }

  function stroke(c, x, y, mx, my, tx, ty, color, width) {
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(mx, my, tx, ty);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }

  function arm(c, x, y, hand, width, cloth, light) {
    const mx = (x+hand.x)/2 + (x > 0 ? 21 : -21);
    const my = (y+hand.y)/2 + 17;
    stroke(c, x,y,mx,my,hand.x,hand.y,ink,width+13);
    stroke(c, x,y,mx,my,hand.x,hand.y,cloth,width);
    stroke(c, x,y-width*.27,mx,my-width*.28,hand.x,hand.y-width*.25,light,width*.23);
  }

  function glove(c, hand, size, flip, color, edge) {
    c.save();
    c.translate(hand.x,hand.y);
    c.scale(flip*size,size);
    path(c, "M-27 2Q-23 -32 9 -28Q32 -23 29 -1L21 23Q10 32 -10 26L-23 21Z", color,ink,6);
    path(c, "M-19 14Q7 20 26 -6L20 22 9 27 -11 25Z","#1a092f55");
    path(c, "M-16 7Q-1 13 16 9M-14 16Q-5 21 9 19",null,edge,3.4);
    path(c, "M-24 -7Q-18 -23 4 -19L13 -12Q14 -5 5 -5L-7 -6 -14 4",color,ink,4);
    c.restore();
  }

  // Each eye is drawn from the bridge of the nose outwards, then mirrored.
  function glare(c, mood, type, side) {
    const molten = type === "rock" || type === "guard" || type === "imp";
    const subtle = type === "witch" || type === "vampire";
    const astonished = mood === "hit" && type === "lord";
    const raised = type === "witch" && side === -1;
    const focus = mood === "focus" || mood === "windup";
    const flare = mood === "special" || mood === "fire";
    c.save();
    c.scale(side,1);
    if (mood === "out" || astonished) {
      path(c, "M6 0L49 -23 40 9 16 13Z","#150b2380");
      const mark = astonished ? "M8 -8L35 -17 44 -9 38 10 17 11Z" : "M13 -17L39 10M13 10L39 -17";
      if (astonished) {
        path(c,mark,pale,ink,5);
        path(c, "M23 -7L30 -9 32 4 26 6Z","#9a1236");
      } else {
        path(c,mark,null,ink,13);
        path(c,mark,null,molten ? "#ffdf56" : pale,6);
      }
      c.restore();
      return;
    }
    if (mood === "hit") {
      path(c, "M41 -17L10 0 39 7",null,ink,12);
      path(c, "M41 -17L10 0 39 7",null,molten ? "#ffe458" : "#9c5770",5);
      c.restore();
      return;
    }
    if (raised) c.translate(0,-2.5);
    if (type === "witch") c.scale(1,.78);
    if (focus) c.transform(1,-.13,0,.8,0,2);
    if (mood === "catch") c.transform(1,.11,0,.74,0,-2);
    if (type !== "guard") {
      path(c, "M3 -7L53 -32 47 -2Q36 26 5 8Z",subtle ? "#56203850" : "#18091f9e");
    }
    path(c, "M3 0L52 -25Q44 29 3 5Z",ink,ink,3);
    const eye = subtle ? "M9 2L42 -13Q35 16 9 2Z" : "M9 2L43 -15Q35 18 9 2Z";
    const light = molten ? "#ffe844" : subtle ? "#fff1dc" : "#ff383a";
    if (flare) {
      c.shadowColor = molten ? "#ff7e09" : "#ff1432";
      c.shadowBlur = 5;
    }
    const lens = path(c, eye, ramp(c,25,-13,25,11,molten ? "#ff9500" : "#df586a",light,molten ? "#fff784" : subtle ? "#fff8e9" : "#ff8475"));
    c.shadowBlur = 0;
    if (type !== "rock" && type !== "guard") {
      c.save();
      c.clip(lens);
      const x = side === 1 ? 20 : 24;
      oval(c,x,-4,subtle ? 8 : 5.5,10,subtle ? "#dc1136" : molten ? "#d04615" : "#a4092c");
      oval(c,x,-5,2.1,7,"#4b1026");
      c.restore();
    }
    path(c, subtle ? "M2 -4L7 -2 55 -21 44 -12 5 5Z" : "M3 -6L6 -3 50 -25 44 -15 5 5Z", ink);
    if (subtle) {
      path(c,raised ? "M5 -11Q24 -42 44 -32Q26 -44 3 -18Z" :
        "M4 -9Q20 -24 44 -31L37 -31 5 -18Z",type === "witch" ? "#743956" : ink);
    }
    if (flare) {
      path(c,"M6 3L37 -11 66 -18 38 -8Z",molten ? "#ffffac" : "#ff6246");
      if (mood === "special") path(c,"M32 -9L39 -25 41 -11 52 -10 40 -7 37 5 35 -6 26 -6Z",pale);
    }
    c.restore();
  }

  function grin(c, mood, kind) {
    if (mood === "out" || (kind === "lord" && mood === "hit")) {
      path(c,"M-28 34Q-15 12 -3 26Q19 11 29 39L23 50Q0 41 -23 51Z","#390e26",ink,5);
      path(c,"M-19 45Q-6 31 8 39L15 44Z","#ff7893");
      path(c,"M-18 28L-10 36 -5 25 12 25 18 34 21 28",pale);
    } else if (mood === "hit" || mood === "windup") {
      path(c,"M-24 34Q0 20 23 30L27 41Q0 35 -27 43Z",pale,ink,4);
      path(c,"M-19 36L3 32 17 34",null,"#75455e",2);
    } else if (kind === "witch") {
      path(c,"M-21 20Q-5 30 16 24Q-1 37 -21 20Z","#601533");
      path(c,"M-4 31L6 30",null,"#f1989c",2.5);
    } else {
      const wide = mood === "special" || mood === "fire" || mood === "catch";
      c.save();
      if (wide) c.scale(1.06,1.14);
      if (kind === "vampire") {
        path(c,"M-35 18Q-7 33 41 7Q18 30 -8 28Z","#301229",ink,2);
        path(c,"M11 22L25 36 35 12Z",pale,ink,2.5);
      } else {
        path(c,"M-41 17Q-3 36 42 11Q31 49 -6 39Q-27 37 -41 17Z","#26122e",ink,3);
        path(c,"M-32 22L-19 37 -12 26 M10 23L22 40 34 16",pale,ink,1.1);
        path(c,"M-41 17Q-3 36 42 11",null,ink,3.5);
      }
      c.restore();
    }
  }

  function lordHead(c, m) {
    c.save();
    c.translate(m.look*4,110+m.bob);
    c.rotate(m.hit ? .12 : m.wind ? -.07 : -.025);
    c.scale(1.045,1);
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      path(c,"M41 -39Q123 -131 198 -103Q135 -93 55 -11Z",
        ramp(c,96,-107,110,-43,"#4c315a","#301836","#0b0914"),ink,8);
      path(c,"M62 -46Q124 -114 181 -102Q119 -92 77 -41Z","#693f72");
      path(c,"M98 -72Q136 -104 171 -101L135 -91Z","#b383a599");
      path(c,"M87 -60L98 -48 112 -72 104 -67 98 -54Z","#1c1023b0");
      path(c,"M40 6L126 -20 58 39 34 29Z","#462052",ink,6);
      path(c,"M53 13L104 -10 61 31Z","#28112d");
      path(c,"M53 10L119 -17 66 17Z","#b772c0");
      c.restore();
    }
    path(c,"M-61 -40Q0 -83 61 -40L57 11Q55 46 15 52H-17Q-49 48 -55 22Z",
      ramp(c,-44,-42,6,48,"#331c42","#76418b","#522561","#301436"),ink,7);
    path(c,"M-53 -27L1 -16 51 -26 40 -11 5 9 -3 12 -42 0Z","#24123180");
    path(c,"M-53 10L-44 24 -34 29 -43 14Z","#c075c6a1");
    path(c,"M1 -14L3 3 15 12 -2 9 -8 4Z","#2c103b");
    for (const s of sides) glare(c,m.mood,"lord",s);
    grin(c,m.mood,"lord");
    path(c,"M-85 -55L-76 -72 -54 -53 -40 -85 -19 -65 0 -100 21 -65 43 -85 55 -55 77 -72 86 -55 62 -29Q0 -39 -61 -29Z",
      gold(c,-83,63),ink,6);
    path(c,"M-72 -61L-54 -47 -40 -79 -29 -68 -45 -52 -52 -37Z M19 -58L41 -80 49 -53 37 -63Z","#fff190");
    path(c,"M-63 -33Q0 -47 63 -33L54 -45 -2 -50 -52 -45Z","#8b481a");
    path(c,"M-55 -35Q-5 -45 53 -35",null,"#ffdc57",5);
    ruby(c,0,-53,26);
    c.restore();
  }

  function lord(c, p, m) {
    const sway = m.step*15 + Math.sin(m.time/330)*3 - (m.dash ? 20 : 0);
    shadow(c,468,191,m);
    c.save();
    c.transform(1,0,sway/470,1,-sway*.3,0);
    path(c,"M-143 181Q-174 224 -225 436L-174 420 -176 453Q0 481 181 455L176 422 229 438Q178 235 147 177L109 145 -111 146Z",
      ramp(c,0,209,0,463,"#1f1026","#350d2a","#8e112d","#e22a35"),ink,9);
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      path(c,"M24 182L131 161Q176 217 222 430L182 337 190 394 157 331 162 416 121 409Z",
        ramp(c,136,243,214,221,"#251229","#482348","#150c1c"),ink,5);
      path(c,"M135 198Q163 240 204 385L168 299Z","#86458259");
      path(c,"M8 208L122 176Q141 277 186 455L58 465Z",
        ramp(c,10,231,165,391,"#151023","#3c1c40","#201127","#361739"),ink,7);
      path(c,"M103 246Q125 339 164 430L80 359 98 392 50 335 45 286Z","#110a1eb3");
      path(c,"M40 257L43 283 81 394 60 360Z M109 249L143 394 130 302Z","#ab6daf50");
      path(c,"M30 274L103 321 116 394 78 362Z","#94449b1a");
      path(c,"M111 229Q137 378 174 443L95 451 154 435Z","#a4492d");
      path(c,"M11 223L59 464 46 465Z",gold(c,223,365));
      ruby(c,112,432,17);
      c.restore();
    }
    path(c,"M0 231L-46 457Q-4 464 46 457Z",ramp(c,0,258,0,450,"#520c25","#af1335","#ea2d44"));
    path(c,"M0 241L-31 390 3 298 29 357Z","#630f28a3");
    c.restore();
    c.save();
    c.translate(0,m.bob);
    path(c,"M-119 144Q-87 125 0 150Q83 127 119 144L58 198 0 275 -49 193Z","#25111d",ink,8);
    path(c,"M-111 144L-39 157 -7 199Z M111 144L39 157 7 199Z","#9f4328");
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      path(c,"M0 192L105 156 134 198 116 256Q73 286 7 229Z","#28132e",ink,6);
      path(c,"M15 208Q76 254 126 203L115 252Q66 278 16 222Z","#55275b");
      path(c,"M18 209Q82 266 129 201 M20 230Q83 283 117 241",null,gold(c,199,77),8);
      path(c,"M31 191Q85 129 129 155L164 179 158 198Q94 193 50 198Z",gold(c,149,62),ink,8);
      path(c,"M50 186Q103 155 129 161L155 179Q102 166 50 186Z","#fff082");
      path(c,"M52 193Q121 179 158 191L158 196 62 195Z","#c36512");
      ruby(c,79,220,19);
      c.restore();
    }
    path(c,"M-41 202L0 280 39 207 0 173Z","#180d21",ink,5);
    ruby(c,0,211,33);
    c.restore();
    if (m.busy) {
      for (const [s,h] of m.hands) {
        arm(c,s*116,217+m.bob,h,46,"#28102f","#643354");
        glove(c,h,1.08,s,"#532560","#26102b");
      }
    }
    lordHead(c,m);
  }

  function seam(c, d, heat, width = 10) {
    const w = width + heat.stage;
    path(c,d,null,"#32100d",w+6);
    path(c,d,null,heat.palette.lava,w+3);
    path(c,d,null,heat.stage > 1 ? "#ffac1c" : "#ff9413",w);
    if (heat.stage || heat.power) {
      path(c,d,null,heat.palette.core,1+heat.stage*1.3+heat.pulse);
      if (heat.stage >= 3) path(c,d,null,"#fffec5",heat.stage*.8);
    }
  }

  function fist(c, hand, side, heat, lifted) {
    const h = heat.palette;
    c.save();
    c.translate(hand.x,hand.y);
    c.scale(side,1);
    c.rotate(lifted ? .24 : -.03);
    path(c,"M-72 32L-81 -18 -60 -68 -25 -100 10 -108 54 -85 74 -47 81 4 67 49 34 78 -9 79 -49 66Z",
      ramp(c,-30,-89,0,73,h.highlight,h.rock,h.shadow,"#1c0e0e"),ink,10);
    path(c,"M-72 -13L-57 -63 -29 -93 -13 -67 -37 -27Z",h.rock);
    path(c,"M-15 -63L10 -95 49 -77 59 -46 16 -27Z",heat.facet);
    path(c,"M-9 -58L-6 -8 16 -24Z M62 -43L53 -15 72 -4Z","#ffa35b63");
    path(c,"M-81 -9L-44 -19 -19 12 -38 42 -65 41Z",h.shadow);
    path(c,"M-22 -6L11 2 37 52 8 73 -22 57Z",h.foot);
    path(c,"M-23 -1L42 -12 69 32 33 72 -12 75 7 13Z",ramp(c,0,-8,24,66,h.limb,h.shadow,"#160d0f"),"#1c0d0b",5);
    path(c,"M-10 8L-46 0 -56 34 -31 55 -13 49Z",h.rock,"#25100e",5);
    path(c,"M-46 3L-14 10 -15 35 -33 47 -50 30Z",h.highlight);
    seam(c,"M-71 -37L-19 -63 50 -28 69 -7 72 27",heat,10);
    path(c,"M-22 -56L-6 -11 -7 -55Z","#ffb649ad");
    if (heat.stage>1) seam(c,"M-22 -58L-11 -15 -30 -5",heat,4);
    c.restore();
  }

  function golem(c, p, m) {
    const stage = p.getLavaGolemHeatStage();
    const h = p.getLavaGolemHeatPalette();
    const pulse = .6 + .5*Math.sin(m.time/115);
    const heat = { stage, palette:h, pulse, power:p.hasBall || m.wind,
      facet: ["#89513b","#9f5335","#bb4b25","#d74422","#ff6026"][stage] };
    shadow(c,458,195,m);
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      c.translate(m.step*22,-Math.max(0,s*m.step)*14);
      path(c,"M39 383L134 382 159 418Q180 427 185 454L36 454Z",
        ramp(c,85,393,92,454,h.shadow,h.rock,h.shadow),ink,10);
      path(c,"M57 439L91 408 138 426 153 439Z",h.highlight);
      path(c,"M60 414L128 432 76 444 48 440Z",h.rock);
      c.restore();
    }
    c.save();
    c.translate(0,m.bob);
    path(c,"M-188 193L-161 127Q-94 40 0 46Q103 38 175 139L206 230 177 338 132 399Q81 430 0 428Q-114 424 -168 358L-208 283Z",
      ramp(c,0,44,0,423,h.highlight,h.rock,h.rock,h.shadow),ink,11);
    path(c,"M-153 129Q-78 47 25 53L-46 82 -66 138Z",heat.facet);
    path(c,"M-3 53Q78 45 139 114L62 112Z",h.rock);
    path(c,"M-111 111L-13 96 34 112 123 88 89 193 31 248 -49 264 -142 211Z",h.shadow);
    path(c,"M-70 263L-24 223 33 245 74 297 22 330 -49 309Z",h.highlight);
    path(c,"M-79 323L-9 283 67 291 56 341 6 372Z",h.rock);
    path(c,"M-43 347L-124 266 -103 379 -33 415 0 375Z",h.shadow);
    path(c,"M5 374L83 313 124 382 43 415 -1 413Z","#130b0f55");
    path(c,"M-101 249L-130 296 -60 266Z M45 244L70 211 110 209 66 286Z",heat.facet);
    seam(c,"M-183 156L-139 151 -86 211 -42 233 45 243 91 194 128 152 168 154",heat);
    seam(c,"M-28 223L-74 309 9 368 -1 420M45 243L79 292 68 339 108 389",heat);
    seam(c,"M-71 309L-131 341M78 292L147 278",heat,7);
    if (stage >= 2) seam(c,"M-158 128L-121 99 -58 107M17 352L-14 318 0 279 -32 237",heat,4);
    if (stage === 4) seam(c,"M-100 343L-66 380 -94 397M142 119L89 101 68 70",heat,4);

    c.save();
    c.translate(m.look*7,m.catching ? 143 : 162);
    path(c,"M-129 -71L-44 -39 0 1 49 -41 128 -78 106 -18 76 65 0 79 -84 65 -106 -5Z",
      ramp(c,1,-63,0,67,h.foot,"#140c0d","#1a0c09"),"#2b100a",5);
    path(c,"M-121 -73L-36 -51 -2 -10 -11 8 -53 -28Z M14 -7L57 -54 123 -81 46 -31Z",h.shadow);
    path(c,"M-96 -82L-30 -108 18 -62 66 -95 103 -76 1 -15Z",h.rock);
    path(c,"M-32 -80L0 -56 -5 -16 -11 -48Z","#ff911f");
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      path(c,"M13 -86L73 -147 44 -72 28 -68Z",gold(c,-146,85),"#643217",3);
      path(c,"M61 -129L23 -88 39 -76Z","#fff384");
      path(c,"M-1 2L97 -54 72 16 4 27Z","#09070a");
      c.restore();
    }
    c.save();
    c.scale(1.84,1.82);
    for (const s of sides) glare(c,m.mood,"rock",s);
    c.restore();
    const shout = m.mood === "fire" || m.mood === "special" || m.mood === "out";
    c.save();
    c.translate(0,26);
    c.scale(1,shout ? 1.55 : 1);
    path(c,"M-73 31L-55 1Q0 -10 55 1L72 31Q0 17 -73 31Z",shout ? "#961e09" : "#ffac1e","#080506",9);
    path(c,"M-53 4L-32 22 -17 1 3 20 17 0 33 21 50 4 61 23Q-4 12 -61 24Z","#ffeb54");
    path(c,"M-48 3L-32 18 -23 1 M20 1L33 18 44 4",shout ? pale : "#fff09a");
    c.restore();
    c.restore();
    c.restore();

    // Angular shoulder plates keep the molten seams visible above the fists.
    for (const [s,hand] of m.hands) {
      const raised = hand.y < 235 || m.catching || (m.busy && !m.wind && s > 0);
      const joint = {x:hand.x+s*4,y:hand.y+(raised ? 55 : -58)};
      arm(c,s*131,204+m.bob,joint,112,h.rock,h.highlight);
      c.save();
      c.translate(0,m.bob);
      c.scale(s,1);
      path(c,"M100 207L127 119 177 136 216 193 195 242 146 243Z",
        ramp(c,109,146,205,213,h.highlight,h.rock,h.shadow),"#21100b",6);
      path(c,"M135 131L173 144 196 177 151 165 108 196Z",heat.facet);
      seam(c,"M90 193L128 151 177 151",heat,8);
      c.restore();
      c.save();
      c.translate(joint.x,joint.y);
      c.scale(s,1);
      path(c,"M-61 44L-70 -10 -49 -56 -20 -85 36 -69 69 -21 76 35 52 63Z",
        ramp(c,9,-85,12,32,h.highlight,h.rock,h.shadow),ink,9);
      seam(c,"M-62 -25L-15 -59 38 -44 59 -12",heat,9);
      path(c,"M-11 -53L16 -49 -18 -16Z",heat.facet);
      c.restore();
      fist(c,hand,s,heat,raised || m.release);
    }
    if (stage || p.hasBall) {
      c.save();
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = .09*stage + pulse*.08;
      for (let i=0; i<stage*2+2; i++) {
        const phase = (m.time/510+i*.287)%1;
        const x = (i%2 ? -1 : 1)*(130+Math.sin(i*4+phase)*60);
        oval(c,x,270-phase*220,4,6+phase*7,h.core,null,0,.35);
      }
      c.restore();
    }
  }

  function witch(c, p, m) {
    const casting = p.reflectChantTimer > 0 || p.reflectShieldTimer > 0 || (p.arcanaAnticipation && p.hasBall);
    const lockSway = 7*Math.sin(m.time/315) - m.step*11;
    const robe = ramp(c,-100,201,75,458,"#48205f","#8639aa","#522067","#250f3e");
    const hair = ramp(c,-61,95,27,366,"#8d76ad","#efe5f6","#fff9ff","#ae8acb");
    const trim = gold(c,223,291);
    shadow(c,467,152,m);
    c.save();
    c.translate(0,m.bob);
    path(c,"M-69 215Q-125 246 -147 438L-88 433 113 436 152 430Q128 248 70 211Z",
      ramp(c,-92,237,93,433,"#2e153e","#170e22","#3d184e"),ink,8);
    c.save();
    c.transform(1,0,lockSway/260,1,-lockSway*.44,0);
    path(c,"M-68 91C-90 181 -190 291 -128 359L-118 332 -108 356 -69 304 10 251 93 335 103 305 123 352C173 274 108 202 69 112Z",hair,ink,7);
    path(c,"M-116 353Q-108 218 -71 170L-77 286 -107 344 -110 319Z M85 173L117 238 97 213 125 327 95 292Z","#70568680");
    path(c,"M-140 322Q-146 251 -88 183Q-127 236 -140 322 M89 173Q122 243 119 282L127 264Z",pale);
    c.restore();
    path(c,"M-54 182L-95 226 -63 286 -113 457Q-34 478 111 458L57 290 83 228 45 193Z",robe,ink,8);
    path(c,"M-49 208L0 241 42 220 0 289Z","#a757b5");
    path(c,"M-61 258L0 276 49 249 55 297 -63 297Z","#1d0d2f");
    path(c,"M-54 305L-91 437 -63 427 -13 308Z","#ae5ac7");
    path(c,"M13 301L21 392 61 449 89 438 40 304Z","#251336");
    path(c,"M-61 286L-58 302 58 299 55 285Z",trim,ink,3);
    path(c,"M-11 296L-62 440 M12 296L55 440",null,"#e6bdde",8);
    path(c,"M-104 426L23 453 101 428 104 441 23 466 -109 440Z",trim);
    path(c,"M-64 364L-60 380 -50 385 -63 391 -70 403 -73 389 -82 383 -69 380Z","#e8a4e8");
    ruby(c,17,286,26);
    c.restore();

    const [free,wand] = m.hands.map(([,h])=>h);
    arm(c,-65,238+m.bob,free,44,"#5d237d","#a758bc");
    arm(c,58,240+m.bob,wand,46,"#42195a","#8a38ae");
    c.save();
    c.translate(0,171+m.bob);
    c.rotate(m.wind ? -.09 : .065);
    path(c,"M-65 -64L-54 5Q-41 47 0 50Q48 43 56 17L63 -55Z",
      ramp(c,0,-35,-4,49,"#ab7399","#ffe0d6","#fff7ec"),ink,7);
    path(c,"M-49 -51L58 -38 50 -16 10 -23 -39 -7Z","#56235249");
    c.save();
    c.translate(7+m.look*4,0);
    c.scale(1.06,.94);
    for (const s of sides) glare(c,m.mood,"witch",s);
    path(c,"M4 7L1 14 6 13",null,"#da8989",2);
    grin(c,m.mood,"witch");
    c.restore();
    path(c,"M-46 -72C-93 -14 -48 9 -31 66Q-20 108 -38 130C-55 91 -92 86 -82 13L-73 -59Z",hair,ink,5);
    path(c,"M-64 -37Q-80 27 -50 68L-64 57 -45 95Q-82 55 -64 -37Z","#fffdfb");
    path(c,"M58 -52C55 19 109 69 72 114Q87 85 56 50L44 25Z",hair,ink,5);
    path(c,"M59 -7Q78 32 80 78L68 35Z","#c6b0ce");
    // Bent crown, broad brim and brim shadow are separate silhouettes.
    path(c,"M-78 -69Q-48 -176 -13 -161Q21 -154 60 -102L25 -112 44 -56Z",robe,ink,8);
    path(c,"M-70 -81Q-35 -165 -14 -157Q3 -142 19 -119L-5 -126 -39 -80Z","#ac56bb");
    path(c,"M-2 -144L49 -109 21 -115 27 -73Z","#280f3d");
    path(c,"M-75 -80Q-18 -95 35 -72L49 -56 -78 -55Z","#24152f",ink,4);
    path(c,"M-79 -9Q-169 -13 -155 -44Q-106 -113 13 -78L135 -66Q111 -31 58 -20L58 -44 -76 -56Z","#23102b",ink,8);
    path(c,"M-154 -41Q-116 -113 21 -79L135 -66Q79 -18 -14 -42Q-103 -74 -154 -41Z",
      ramp(c,-17,-96,0,-34,"#412153","#8e31a6","#bd64cf","#55266c"),ink,7);
    path(c,"M-132 -60Q-91 -94 -28 -82Q-78 -81 -84 -72Z M-35 -50L57 -43 112 -58Q68 -27 -35 -50Z","#ef92ed77");
    ruby(c,32,-81,24);
    c.restore();

    c.save();
    c.translate(free.x,free.y);
    c.rotate(m.busy ? -.6 : .21);
    path(c,"M5 -21Q-30 -33 -56 -13L-33 69 1 27Z",robe,ink,6);
    path(c,"M-4 -18Q-36 2 -29 49",null,"#ffbe3a",9);
    c.restore();
    glove(c,free,.78,-1,"#ffede1","#925567");
    c.save();
    c.translate(wand.x,wand.y);
    c.rotate(casting ? .26 : m.release ? .58 : .215);
    path(c,"M-8 -78L-7 199Q-2 209 6 200L8 -78Z",
      ramp(c,-8,0,8,0,"#733820","#ffc556","#8b4615"),ink,6);
    oval(c,0,-105,34,33,ramp(c,-15,-137,13,-80,"#ff7228","#ef1827","#87102d","#470d22"),ink,7);
    path(c,"M-27 -100Q-4 -79 20 -119Q17 -89 -3 -86Z","#b31122");
    oval(c,-12,-121,11,7,"#ffe9bb",null,0,-.48);
    path(c,"M-21 -80L-5 -84 21 -80 24 -70 9 -60 -9 -60 -24 -69Z",gold(c,-82,29),ink,5);
    if (casting) {
      c.save();
      c.translate(0,-105);
      c.globalCompositeOperation = "lighter";
      const k = .61+.3*Math.sin(m.time/75);
      oval(c,0,0,43+k*23,43+k*23,null,"#ef99ff",6);
      path(c,"M-81 0L-6 -6 0 -80 5 -7 73 0 5 7 0 73 -6 7Z","#ff96b9");
      c.restore();
    }
    c.restore();
    glove(c,wand,.83,1,"#ffece0","#8e5672");
  }

  function vampire(c, p, m) {
    const red = ramp(c,0,108,14,436,"#ff3c35","#740923","#bc112b");
    const black = ramp(c,-104,172,104,371,"#211628","#472c49","#1b101f","#39213c");
    const stride = m.step*37;
    const sweep = m.step*18 - (m.dash ? 18 : 0);
    shadow(c,464,162,m);
    c.save();
    c.transform(1,0,sweep/440,1,-sweep/3,0);
    path(c,"M-51 169L-194 441Q-126 407 -76 452L-8 438 74 454Q126 414 197 440L52 169Z",red,ink,8);
    path(c,"M-21 220L-136 415 -63 366 -45 436 58 417 74 371 134 406 24 225Z","#510f25");
    c.restore();
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      c.translate(37+stride*.7,-Math.max(0,s*m.step)*12);
      path(c,"M-25 305L17 303 16 431 50 460 -17 462Z",black,ink,8);
      path(c,"M3 336L12 352 8 423 1 433Z","#503448");
      path(c,"M14 439L36 454 9 451Z","#60405d");
      c.restore();
    }
    c.save();
    c.translate(0,m.bob);
    path(c,"M-50 164L0 142 55 166 37 346 10 356 0 325 -11 356 -44 346Z",
      ramp(c,-53,202,31,303,"#301b41","#70375f","#321b3a"),ink,7);
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      path(c,"M19 176Q95 153 109 232Q128 321 195 437Q87 414 48 257Z",black,ink,8);
      path(c,"M30 184L94 218 71 217 119 347 67 269Z","#130d1c");
      path(c,"M37 186Q92 197 102 223L59 210 89 268Z","#68476a8a");
      path(c,"M25 244L31 339 42 348 32 239Z",gold(c,230,140));
      path(c,"M2 198Q88 34 165 130Q108 139 2 198Z",red,ink,8);
      path(c,"M23 179L64 113 109 109 60 129Z","#ff4843");
      path(c,"M24 151L55 126 13 190Z","#4c0c21");
      c.restore();
    }
    for (let i=0;i<3;i++) oval(c,0,267+19*i,5,5,"#ffc053","#642c16",1.3);
    path(c,"M0 166L50 226 25 216 31 241 16 234 0 251 -16 231 -34 239 -28 217 -52 226Z",pale,ink,5);
    path(c,"M-4 196L-13 235 0 245 14 228 6 224 0 199Z","#d2bdba");
    ruby(c,0,184,21);
    c.save();
    c.translate(m.look*5,95);
    c.rotate(m.wind ? -.085 : .02);
    c.scale(1.21,1);
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      path(c,"M38 -1L104 -22Q82 26 48 29Z","#d9daf0",ink,6);
      path(c,"M52 23L89 -11 62 -1Z","#8181a9");
      c.restore();
    }
    path(c,"M-61 -28Q0 -95 60 -31L53 7Q50 52 1 68Q-51 53 -54 12Z",
      ramp(c,-26,-43,15,63,"#bcb7d3","#f6fbff","#b2b8d4","#e1efff"),ink,7);
    path(c,"M-48 -23L0 -7 47 -26 -2 -33Z M-1 5L-8 26 1 31Z","#747396af");
    path(c,"M-61 0Q-101 -25 -107 -63Q-87 -44 -62 -72Q-1 -118 63 -73Q88 -47 108 -64Q94 -17 56 -3L46 -43Q28 -39 0 -18L-41 -49 -54 -16Z",black,ink,8);
    path(c,"M-98 -52Q-68 -38 -36 -75L-49 -56 -22 -78 0 -33 -45 -55 -63 -28Z M4 -28Q32 -77 55 -69L40 -64 71 -51 97 -51 59 -38 43 -51Z","#583454");
    path(c,"M-60 -60Q-21 -101 27 -85L-12 -79 5 -60 -34 -72Z","#a37ca881");
    path(c,"M-49 -54L-90 -31 -69 -31 -54 -6Z M0 -27L15 -62 20 -51 46 -73Z","#100d18");
    c.save();
    c.translate(1,6);
    c.scale(1.05,1);
    for (const s of sides) glare(c,m.mood,"vampire",s);
    c.translate(0,7);
    c.scale(.92,.9);
    grin(c,m.mood,"vampire");
    c.restore();
    c.restore();
    c.restore();
    if (m.busy) {
      for (const [s,h] of m.hands) {
        arm(c,s*74,213+m.bob,h,36,"#25162c","#50334e");
        glove(c,h,.82,s,"#e4e6f3","#84789a");
      }
    }
  }

  function shield(c, guarding) {
    path(c,"M0 -151L122 -90 98 80Q81 116 0 168Q-95 96 -101 74L-124 -91Z",
      silver(c,-89,-134,216,240),ink,10);
    path(c,"M0 -146L113 -89 90 -79 1 -125 -110 -78 -116 -88Z",pale);
    path(c,"M-113 -73L-90 62 -77 77 -93 -77Z M0 156L90 77 109 -66 94 29 78 78Z","#ece4dc");
    path(c,"M0 -121L95 -75 76 64Q61 90 0 136Q-46 105 -74 66L-96 -75Z",
      ramp(c,0,-110,29,94,"#2e1338","#492350","#281431"),ink,6);
    path(c,"M0 -111L87 -69 5 87 -69 52 -90 -68Z","#7f489030");
    path(c,"M-64 -49L-46 -12 -14 -4 0 -34 13 -4 46 -12 61 -48 65 -22 59 6 32 23 0 84 -31 23 -59 8 -65 -20Z",
      ramp(c,-32,-42,41,69,guarding ? "#fff29b" : "#b141b6","#ce65ca","#9c2ca3"));
    path(c,"M-26 17L0 23 26 17 10 45 0 39 -11 45Z","#39103d");
    ruby(c,0,-100,27);
    ruby(c,0,121,16);
  }

  function guardian(c, p, m) {
    const guard = p.shieldGuardTimer > 0 || p.catchTimer > 0;
    const metal = silver(c,-47,60,98,293);
    shadow(c,462,177,m);
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      c.translate(87+m.step*31,-Math.max(0,s*m.step)*13);
      path(c,"M-61 316L45 316 60 393 39 411 86 455 -43 459Z",metal,ink,10);
      path(c,"M-43 390L46 366 53 384 -41 412Z","#332039",ink,6);
      path(c,"M-49 456Q-41 396 7 404Q58 404 80 457Z",silver(c,0,400,26,62),ink,8);
      path(c,"M-9 409L-34 449 -12 452 22 407Z","#fff9f095");
      c.restore();
    }
    c.save();
    c.translate(0,m.bob);
    path(c,"M-109 150L56 146 123 338 0 411 -112 337Z","#311937",ink,9);
    path(c,"M-111 173L107 171 92 270Q-17 306 -106 271Z",metal,ink,9);
    path(c,"M-94 199L-19 270 -82 250Z","#574668");
    path(c,"M-100 308L69 313 61 367 -112 346Z",gold(c,316,49),ink,7);
    path(c,"M-48 313L5 323 -1 367 -50 351Z",metal,ink,5);
    path(c,"M-107 151Q-3 183 98 140L126 181Q34 276 -103 197Z",
      ramp(c,0,146,0,223,"#522059","#963bad","#340d45"),ink,8);
    path(c,"M-91 168Q-34 211 75 180L25 204Q-35 213 -91 168Z","#b45bb6");
    c.save();
    c.translate(m.look*5,128);
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      path(c,"M68 -38L90 -51 59 -124Q129 -81 143 -38Q145 -13 95 7Z",
        ramp(c,82,-119,123,-6,"#c3bdcc","#655b77","#322340"),ink,9);
      path(c,"M70 -112L128 -54 136 -32 97 -54Z","#eeeaff9e");
      path(c,"M88 -43L128 -31 98 -16Z","#867794");
      c.restore();
    }
    path(c,"M-110 43L-83 -47Q-6 -90 82 -47L106 32 51 66 0 72Q-65 68 -110 43Z",
      silver(c,-80,-36,159,69),ink,10);
    path(c,"M-89 27L-77 -21 -3 -4 71 -26 81 11Q19 51 -89 27Z","#09070c",ink,6);
    path(c,"M-78 -43Q-23 -70 37 -55L-36 -46 -82 -28Z M-89 32L-40 37 -74 40Z",pale);
    c.save();
    c.scale(1.32,1.33);
    c.translate(0,9);
    for (const s of sides) glare(c,m.mood,"guard",s);
    c.restore();
    ruby(c,0,-40,31);
    c.restore();
    c.restore();
    const armHand = m.busy && !guard ? m.hands[m.wind || m.catching ? 0 : 1][1] :
      { x:-151-m.step*9, y:319+m.bob };
    arm(c,-87,202+m.bob,armHand,78,"#3a243f","#65496b");
    c.save();
    c.translate(-140,191+m.bob);
    path(c,"M-93 58Q-78 0 -23 -51Q36 -65 56 37Q6 9 -93 58Z",gold(c,-51,108),ink,9);
    path(c,"M-79 32Q-69 -11 -34 -37Q7 -30 26 3Q-21 -9 -79 32Z",silver(c,-26,-36,14,58),ink,4);
    path(c,"M-68 10L-35 -31 -12 -15Z",pale);
    c.restore();
    c.save();
    c.translate(armHand.x,armHand.y);
    c.rotate(m.release ? -.38 : -.21);
    path(c,"M-59 -22Q-29 -71 42 -43L58 8Q39 70 -37 43Z",silver(c,-44,-31,94,60),ink,9);
    path(c,"M-27 42Q-9 8 55 1Q49 42 16 51Z","#61516d",ink,6);
    path(c,"M-44 -23L-5 -44 13 5 -18 21Z","#fffbea73");
    c.restore();
    c.save();
    c.translate(guard ? 89 : m.release ? 69 : 116+m.step*5, (guard ? 252 : 301)+m.bob);
    c.rotate(guard ? -.09 : .025);
    c.scale(guard ? 1.08 : 1,1);
    if (p.shieldGuardTimer > 0) {
      const pulse = Math.min(1,p.shieldGuardTimer/.82);
      c.save();
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = .28+pulse*.48;
      oval(c,0,0,157+30*pulse,192+35*pulse,"#cbefff","#ffffa6",12);
      c.rotate(m.time/430);
      for (let i=0;i<10;i++) {
        c.rotate(Math.PI/5);
        path(c,"M0 83V223",null,"#ab42ff",10);
      }
      c.restore();
    }
    shield(c,guard);
    c.restore();
    if (p.shieldAlertTimer>0) {
      c.save();
      c.globalAlpha *= Math.min(1,p.shieldAlertTimer/.6);
      c.font = "900 92px sans-serif";
      c.textAlign = "center";
      c.fillStyle = "#fff187";
      c.strokeStyle = ink;
      c.lineWidth = 15;
      c.strokeText("!!",0,-18);
      c.fillText("!!",0,-18);
      c.restore();
    }
  }

  function impClaw(c, h, side) {
    c.save();
    c.translate(h.x,h.y);
    c.scale(side,1);
    path(c,"M-48 16Q-43 -40 -6 -38Q43 -34 47 11L36 35 20 9Q21 43 8 40L-8 14 -21 39 -38 36Z",
      ramp(c,3,-33,7,38,"#fff5db","#f5e7eb","#91799b"),ink,9);
    path(c,"M-14 -4Q20 5 11 34L-5 18 -25 17Z","#42273f",ink,6);
    path(c,"M22 -20Q39 -5 32 19 M-31 -16Q-43 1 -37 18",null,pale,6);
    c.restore();
  }

  function imp(c, p, m) {
    const id = p.name === "ペコ" ? 1 : p.name === "ポコ" ? 2 : 0;
    const wing = ["#cf1c3b","#ac1f54","#e0342b"][id];
    const body = ramp(c,-46,102,27,401,"#5c375e","#362039","#452042","#160e1c");
    const flap = Math.sin(m.time/(m.dash ? 49 : 127)+id)*.13;
    const lean = (m.dash ? 20 : 7) + m.look*3;
    shadow(c,452,165,m);
    c.save();
    c.translate(0,m.bob);
    c.rotate(flap*.5);
    const tail = "M10 335Q151 495 191 357";
    path(c,tail,null,ink,23);
    path(c,tail,null,"#5b3054",10);
    path(c,"M164 368L202 317 219 384 194 363Z","#732c50",ink,8);
    c.restore();
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      const stride = m.step*36;
      c.translate(stride,-Math.max(0,s*m.step)*21);
      path(c,"M-43 313Q-12 300 39 307L105 374 91 418Q127 425 134 453L47 448 61 399Q14 368 -33 370Z",body,ink,11);
      path(c,"M58 443Q107 397 125 447Z","#673e60");
      path(c,"M43 321L97 373 67 371Z","#643457");
      c.restore();
    }
    c.save();
    c.translate(lean,m.bob);
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      c.translate(66,251);
      c.rotate(flap - m.step*.05);
      path(c,"M-54 61Q-25 22 30 -112Q128 -84 168 41Q114 -3 81 46Q47 7 -54 61Z",
        ramp(c,28,-87,43,37,"#7f142c",wing,"#8e1131"),ink,10);
      path(c,"M30 -111Q66 -56 81 41L43 -52 20 13Z","#530f28",ink,5);
      path(c,"M46 -98Q134 -50 149 10Q102 -50 46 -98Z","#ff635a");
      c.restore();
    }
    path(c,"M-55 247Q0 203 56 254L55 338 0 378 -65 335Z",body,ink,10);
    path(c,"M-60 279L-3 325 54 287 33 340 -4 359 -53 326Z","#821535");
    ruby(c,1,323,24,true);
    c.save();
    c.translate(0,m.catching ? 209 : 201);
    c.rotate((id-1)*.06 + (m.dash ? .1 : 0));
    path(c,"M-67 -45Q-126 10 -68 66Q0 121 73 62Q119 5 61 -58Q-9 -105 -67 -45Z",
      ramp(c,-49,-74,8,100,"#86527e","#482742","#221029"),ink,10);
    path(c,"M-55 -50Q-41 -72 28 -67Q-25 -60 -48 -39Z","#b57ca880");
    for (const s of sides) {
      c.save();
      c.scale(s,1);
      path(c,"M78 5L153 -28Q113 50 81 44Z","#673961",ink,8);
      path(c,"M88 17L132 -10 94 31Z","#27132f");
      c.rotate((id-1)*.1);
      path(c,"M60 -26Q143 -78 55 -139Q81 -77 31 -55Z",ramp(c,17,-100,89,-54,"#ff342f",wing,"#7d0d27"),ink,9);
      path(c,"M68 -114Q93 -86 67 -68L57 -63Q78 -85 68 -114Z","#ff6c5a");
      c.restore();
    }
    c.save();
    c.translate(5,6);
    c.scale(1.49,1.52);
    for (const s of sides) glare(c,m.mood,"imp",s);
    c.restore();
    if (m.hit || m.out) {
      c.save();c.translate(0,-6);c.scale(1.46,1.34);
      grin(c,m.mood,"imp");
      c.restore();
    } else {
      c.rotate((id-1)*.07);
      path(c,"M-58 28Q7 65 61 24Q48 80 -2 81Q-48 77 -58 28Z","#fff6e6",ink,6);
      path(c,"M-43 54L-34 43 -19 62 -4 48 15 65 23 47 38 56 45 36 40 61 25 54 15 70 -5 58 -18 68 -34 52Z","#ac89a2");
      path(c,"M-60 22L-66 36 M56 17L66 28",null,ink,4);
    }
    c.restore();
    c.restore();
    for (const [s,h] of m.hands) {
      arm(c,lean+s*66,285+m.bob,h,42,"#361c37","#6e4061");
      impClaw(c,h,s);
    }
  }

  // Spell rings are world-model effects, not part of the staff's local coordinates.
  function spells(context, p, time) {
    if (p.witchWarpTimer > 0) {
      const ratio = Math.max(0, Math.min(1, p.witchWarpTimer / 0.55));
      context.save();
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = 0.28 + ratio * 0.52;
      context.strokeStyle = "#d8b6ff";
      context.lineWidth = 6;
      context.beginPath();
      context.ellipse(0, 20, 48 + ratio * 30, 15 + ratio * 9, time / 180, 0, Math.PI * 2);
      context.stroke();
      context.strokeStyle = "#9fdcff";
      context.lineWidth = 4;
      context.beginPath();
      context.ellipse(0, -52, 36 + ratio * 22, 92 + ratio * 22, time / 260, 0, Math.PI * 2);
      context.stroke();
      context.strokeStyle = "#ff6ee7";
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(-42 - ratio * 18, -96);
      context.quadraticCurveTo(0, -132 - ratio * 20, 42 + ratio * 18, -96);
      context.moveTo(-38 - ratio * 18, -10);
      context.quadraticCurveTo(0, 26 + ratio * 12, 38 + ratio * 18, -10);
      context.stroke();
      for (let spark = 0; spark < 18; spark += 1) {
        const angle = spark * Math.PI * 2 / 18 + time / 145;
        const sx = Math.cos(angle) * (26 + ratio * 52);
        const sy = -52 + Math.sin(angle) * (45 + ratio * 35);
        context.fillStyle = spark % 3 === 0 ? "#ffffff" : spark % 3 === 1 ? "#ff6ee7" : "#9fdcff";
        context.beginPath();
        context.arc(sx, sy, 2.5 + (spark % 3), 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    }

    if (p.reflectShieldTimer > 0) {
      const pulse = 1 + Math.sin(time / 85) * 0.06;
      context.save();
      context.translate(76, -72);
      context.scale(pulse, pulse);
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = 0.36;
      context.fillStyle = "#7b2cff";
      context.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const angle = Math.PI / 6 + i * Math.PI / 3;
        const px = Math.cos(angle) * 48;
        const py = Math.sin(angle) * 58;
        if (i === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
      context.fill();
      context.globalAlpha = 0.92;
      context.strokeStyle = "#e1b8ff";
      context.lineWidth = 5;
      context.stroke();
      context.strokeStyle = "#9b2cff";
      context.lineWidth = 3;
      context.beginPath();
      context.arc(0, 0, 31, 0, Math.PI * 2);
      context.stroke();
      for (let i = 0; i < 6; i += 1) {
        const angle = Math.PI / 6 + i * Math.PI / 3;
        context.beginPath();
        context.moveTo(0, 0);
        context.lineTo(Math.cos(angle) * 44, Math.sin(angle) * 52);
        context.stroke();
      }
      context.restore();
    }
  }

  function orb(context, p, time) {
    if (p.arcanaAnticipation && p.hasBall) {
      context.save();
      context.globalCompositeOperation = "lighter";
      context.translate(0, -55);
      context.globalAlpha = 0.5 + Math.sin(time / 70) * 0.15;
      context.strokeStyle = "#d8b6ff";
      context.lineWidth = 3.5;
      context.beginPath();
      context.arc(0, 0, 28, 0, Math.PI * 2);
      context.stroke();
      context.strokeStyle = "#9b2cff";
      context.beginPath();
      for (let i = 0; i < 3; i += 1) {
        const angle = -Math.PI / 2 + i * Math.PI * 2 / 3 + time / 420;
        const px = Math.cos(angle) * 22;
        const py = Math.sin(angle) * 22;
        if (i === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
      context.stroke();
      context.restore();
    }
  }

  // Resting feet are aligned to each original sprite, not a uniform bounding box.
  const rigs = {
    demon:       { paint:lord,     sx:.494, sy:.54,  foot:86, at:466, pace:96,  hand:[155,272] },
    lavaGolem:   { paint:golem,    sx:.382, sy:.407, foot:23, at:455, pace:88,  hand:[177,324] },
    witch:       { paint:witch,    sx:.409, sy:.421, foot:30, at:468, pace:118, hand:[128,276] },
    vampire:     { paint:vampire,  sx:.403, sy:.50,  foot:54, at:462, pace:116, hand:[102,257] },
    shieldDevil: { paint:guardian, sx:.35,  sy:.362, foot:26, at:459, pace:72,  hand:[124,323] },
    miniDevil:   { paint:imp,      sx:.33,  sy:.369, foot:24, at:454, pace:68,  hand:[125,321] }
  };

  function draw(c, p, scale, drawY, time, mood) {
    const rig = rigs[p.uniformEmblem === "arkmaLord" ? "demon" : p.uniformEmblem] || rigs[p.characterType];
    if (!rig) return false;
    const { paint, sx, sy, foot, at, pace, hand } = rig;
    const dash = p.isDashing;
    const airborne = p.jumpZ > 0;
    const moving = Math.hypot(p.vx,p.vy)>15;
    const step = airborne ? .72 : moving ? Math.sin(time/(dash ? pace*.62 : pace) + p.x*.018) : 0;
    const wind = p.state === "throwing" && p.throwPhase === "windup";
    const release = p.state === "throwing" && p.throwPhase === "release";
    const catching = p.catchTimer > 0 || p.catchSuccessTimer > 0;
    const hit = mood === "hit";
    const out = mood === "out";
    const duck = p.dodgeType === "duck" && p.dodgeTimer > 0;
    const look = p.visualDirection === "down" ? 0 : 1;
    const busy = !out && (wind || release || catching || p.hasBall);
    const bob = -Math.abs(step)*8 + Math.sin(time/259)*2;
    const squash = duck ? .7 : 1;
    // Lean past the existing held-ball anchor on success. Invert the lean at
    // the wrists so their targets remain fixed while the torso follows through.
    const won = mood === "catch" && p.hasBall;
    const lean = won ? (paint === imp ? 0 : paint === lord ? .23 : .31) :
      dash ? .115 : release ? .09 : wind ? .055 : 0;
    const local = (x,y) => ({ x:(x+(y-foot)*lean)/sx, y:at+(y-foot)/(sy*squash) });
    const hands = sides.map(s => {
      let h = {x:s*hand[0], y:hand[1]+bob+s*step*14};
      if (paint === witch) {
        if (s<0) h = {x:-67,y:311+bob};
        if (p.reflectChantTimer>0 || p.reflectShieldTimer>0 || p.arcanaAnticipation) {
          h = {x:s>0 ? 151 : -96,y:(s>0 ? 155 : 226)+bob};
        } else if (wind) {
          if (s<0) h = p.throwKind === "shoot" ? local(-55,-108) : local(-49,-78);
        } else if (release) {
          h = s>0 ? local(69,-87) : local(-28,-48);
        } else if (catching || p.hasBall) {
          if (s<0) h = catching ? local(-18,-96) : local(18,-43);
        }
      } else if (wind && s<0) {
        const lift = paint === golem ? 28 : 16;
        h = p.throwKind === "shoot" ? local(-62,-126+lift) : local(-44,-92+lift);
      } else if (release && s>0) {
        h = local(paint === imp ? 59 : paint === guardian ? 91 : 85,-64);
      } else if (catching) {
        if (paint === golem) {
          if (won) h = s<0 ? local(-30,-79) : local(9,-53);
          else h = local(s*60,-66);
        } else if (paint === imp) {
          h = local(s*32,-98);
        } else {
          h = local(s*(paint === lord ? 17 : 22),s<0 ? -99 : -88);
        }
      } else if (p.hasBall && s>0) {
        h = local(38,-39);
      }
      return [s,h];
    });
    c.save();
    c.translate(p.x,drawY);
    c.scale(scale*p.facing,scale);
    c.lineCap = c.lineJoin = "round";
    if (out) {
      c.rotate(paint === witch ? -1.24 : -.82);
      c.scale(1.08,.79);
    } else if (hit) {
      c.rotate(-.12);
    }
    if (paint === witch) spells(c,p,time);
    c.save();
    c.translate(0,foot + (paint === witch ? Math.sin(time/(moving ? 135 : 230)+p.x*.01)*(moving ? 5 : 3) : 0));
    c.transform(sx,0,-lean*sy*squash,sy*squash,0,0);
    c.translate(0,-at);
    paint(c,p,{time,mood,look,step,bob,dash,wind,release,hit,out,busy,hands,catching,airborne});
    c.restore();
    if (paint === witch) orb(c,p,time);
    c.restore();
    return true;
  }

  return { draw };
})();
