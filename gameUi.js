// Canvas presentation only. Menus share their rectangles with the input layer.
const GameUi = (() => {
  const ink = "#0b142b";
  const white = "#fffdf2";
  const gold = "#ffdc51";
  const blue = ["#51e5ff", "#128bfa", "#104abf", "#122b75"];
  const red = ["#ffb476", "#ff6246", "#dd2b37", "#831939"];
  const yellow = ["#fff9ab", "#ffde42", "#ffba1d", "#eb7313"];
  const steel = ["#b4dcf4", "#416587", "#1b3558", "#101e37"];
  const colors = side => side === "left" ? blue : red;
  const pulse = () => (1 + Math.sin(performance.now() / 260)) / 2;
  const jp = 'Meiryo, "Yu Gothic", sans-serif';
  const sport = '"Arial Black", Impact, Arial, sans-serif';

  function gradient(c, y, h, stops) {
    const fill = c.createLinearGradient(0, y, 0, y + h);
    stops.forEach((color, i) => fill.addColorStop(i / (stops.length - 1), color));
    return fill;
  }

  function polygon(c, points, fill, stroke, width = 1) {
    c.beginPath();
    c.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  }

  function plate(c, x, y, w, h, cut, fill, stroke, width) {
    polygon(c, [x+cut,y, x+w,y, x+w,y+h-cut, x+w-cut,y+h, x,y+h, x,y+cut], fill, stroke, width);
  }

  function label(c, text, x, y, size, color, maxWidth, align = "center", font = jp, outline = 0) {
    c.font = "900 " + size + "px " + font;
    c.textAlign = align;
    c.textBaseline = "middle";
    if (outline) {
      c.lineJoin = "round";
      c.strokeStyle = ink;
      c.lineWidth = outline;
      c.strokeText(text, x, y, maxWidth);
    }
    c.fillStyle = color;
    c.fillText(text, x, y, maxWidth);
  }

  function icon(c, name, x, y, size, color, fill = false) {
    c.save();
    c.translate(x - size / 2, y - size / 2);
    c.scale(size / 24, size / 24);
    c.lineJoin = c.lineCap = "round";
    c.lineWidth = 2.4;
    c.strokeStyle = c.fillStyle = color;
    if (fill) c.fill(UiIcons[name]);
    c.stroke(UiIcons[name]);
    c.restore();
  }

  function flare(c, x, y, r) {
    c.save();
    c.translate(x, y);
    c.transform(1, 0, -0.25, 1, 0, 0);
    c.scale(r, r);
    polygon(c, [0,-1, .1,-.13, .85,0, .1,.13, 0,1, -.1,.13, -.85,0, -.1,-.13], "#fffdeb");
    c.restore();
  }

  function wings(c, x, y, width, height, palette) {
    c.save();
    c.translate(x,y);
    c.scale(width / 100, height / 50);
    for (let i = 0; i < 3; i++) {
      const end = 100 - i * 17;
      const top = i * 16;
      polygon(c, [0,top+6, end,top-8+i*3, end-14,top+8+i, 0,top+21],
        gradient(c,top,14,palette), ink, 2);
      polygon(c, [0,top+6, end-3,top-7+i*3, end-10,top-2+i*3], "#fff9c9");
    }
    c.restore();
  }

  // Extrude the whole word before painting the faces, so touching glyphs share a keyline.
  function word(c, text, x, y, size, fill, rim, width, font = jp) {
    c.save();
    c.translate(x, y);
    c.transform(1, 0, -0.14, 1, 0, 0);
    c.font = "900 " + size + "px " + font;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    const scale = Math.min(1, width / c.measureText(text).width);
    c.scale(scale, 1);
    const stroke = (color, weight, dy) => {
      c.strokeStyle = color;
      c.lineWidth = size * weight;
      c.strokeText(text, 0, dy * size);
    };
    const trim = size < 70 && font === jp ? 0.012 : 0.044;
    stroke(ink, 0.28, 0.085);
    stroke(rim, 0.23, 0.065);
    stroke("#6d202b", 0.19, 0.055);
    stroke(ink, 0.17, 0);
    if (size >= 70) stroke("#ffe993", 0.065, -0.009);
    stroke("#a5371a", trim + 0.01, 0.024);
    c.fillStyle = gradient(c, -size * 0.41, size * 0.86, fill);
    stroke(c.fillStyle, trim, 0);
    c.fillText(text, 0, 0);
    c.restore();
  }

  // Cache the multi-pass lettering, but leave moving highlights independent of the artwork.
  let logo;
  function logoArt() {
    if (logo) return logo;
    logo = document.createElement("canvas");
    logo.width = 1000;
    logo.height = 350;
    const c = logo.getContext("2d", GAME_CANVAS_OPTIONS);
    c.translate(500, 160);
    c.rotate(-0.057);
    c.lineJoin = "round";
    for (const d of [-1, 1]) {
      c.save();
      c.scale(d, 1);
      wings(c, 260, -23, 185, 92, yellow);
      polygon(c, [0,10, 358,1, 311,93, 0,130], "#8f1927", ink, 15);
      polygon(c, [0,80, 327,60, 305,93, 0,125], "#eb3a1a", "#ffbf29", 4);
      polygon(c, [0,97, 290,95, 0,119], "#ffeb68");
      c.restore();
    }
    polygon(c, [-230,-93, 232,-99, 175,-10, -179,-10],
      gradient(c,-96,80,red),ink,14);
    polygon(c, [-226,-93, 231,-99, 226,-91, -220,-84], "#ffb92f");
    word(c, "ぶっとび", -29, -63, 75, ["#ffffff","#fffdeb","#b4ebff"], "#ff8135", 317);
    c.save();
    c.translate(173,-66);
    c.rotate(-0.52);
    ShotArt.ball(c,0,0,47,0.14);
    c.restore();
    word(c, "ドッジーズ", -12, 39, 142,
      ["#ffffff", "#fffaaa", "#ffe551", "#ffb317", "#ff7b16"], "#fff8af", 688);
    return logo;
  }

  function brand(c, y, scale) {
    c.save();
    c.translate(720, y);
    c.scale(scale, scale);
    c.drawImage(logoArt(), -500, -160);
    const t = pulse();
    flare(c,-310,1,13+10*t);
    flare(c,294,56,16-10*t);
    flare(c,201,-111,8+11*t);
    c.restore();
  }

  function button(c, rect, palette, active = false, cursorSide = "left") {
    const {x,y,w,h} = rect;
    const cut = Math.min(16,h*0.22);
    c.save();
    c.lineJoin = "round";
    plate(c,x,y+3,w,h,cut,ink,ink,5);
    plate(c,x,y,w,h,cut,gradient(c,y,h,palette),active ? gold : palette[0],active ? 5 : 2);
    plate(c,x+3,y+3,w-6,h-6,cut-2,null,"#ffffff52",1);
    polygon(c,[x+cut,y+3, x+w-4,y+3, x+w-5,y+h*.35, x+4,y+h*.56, x+4,y+cut],"#ffffff13");
    polygon(c,[x+1,y+h-1,x+cut,y+h-6,x+w-cut,y+h-6,x+w-cut,y+h-1],"#0c122b3d");
    if (active) {
      c.save();
      c.translate(cursorSide === "right" ? x+w : x,y+h/2);
      if (cursorSide === "right") c.scale(-1,1);
      const dx = -10 - pulse()*5;
      polygon(c,[dx-14,-12, dx+3,0, dx-14,12],gold,ink,3);
      c.restore();
      flare(c,x+w-9,y,7+8*pulse());
    }
    c.restore();
  }

  function footer(c, help) {
    c.fillStyle = gradient(c,663,57,["#070e2000","#070e20d9","#070e20fa"]);
    c.fillRect(0,663,1440,57);
    label(c,help,720,697,17,white,960,"center",jp,3);
  }

  function title(g) {
    const c = g.context;
    c.save();
    g.drawTitleBackgroundImage();
    const start = g.state === "pressStart";
    const detail = g.modeMenuLevel === "details";
    c.fillStyle = gradient(c,0,720,["#06091930","#100a1e03",start ? "#08051a08" : "#0608203d","#05091fc7"]);
    c.fillRect(0,0,1440,720);
    brand(c, start ? 164 : detail ? 99 : 120, start ? 1 : detail ? .65 : .78);
    if (start) {
      const p = pulse();
      const rect = {x:508,y:580,w:424,h:68};
      wings(c,890,592,137,44,yellow);
      wings(c,550,592,-137,44,yellow);
      button(c,rect,yellow);
      label(c,"PRESS BUTTON",720,614,33,ink,302,"center",sport);
      for (const d of [-1,1]) {
        c.save();
        c.translate(720,614);
        c.scale(d,1);
        icon(c,"ChevronsRight",-186+6*p,0,30,ink);
        c.restore();
      }
      flare(c,919,581,10+p*12);
      flare(c,525,648,16-p*8);
    } else {
      const categories = g.getModeCategories();
      const modes = g.getModeOptions();
      const side = g.modeCategoryIndex;
      const rects = g.getModeSelectHitRects();
      if (detail) {
        const category = categories[side];
        word(c, category.label, category.x, rects[0].y-49, 39,
          [white,side ? "#ffb5a0" : "#90faff"],gold,310);
      }
      for (const rect of rects) {
        const {index:i,x,y,h,w} = rect;
        const item = detail ? modes[i] : categories[i];
        const active = i === (detail ? g.modeIndex : side);
        const palette = (detail ? side : i) ? red : blue;
        button(c,rect,active || !detail ? palette : steel,active);
        if (!detail) {
          const cy = y + h / 2;
          const cx = x + w / 2;
          plate(c,x+17,cy-42,82,84,16,"#0c113962","#fff5bd85",2);
          icon(c,i ? "Swords" : "UsersRound",x+58,cy,53,active ? gold : white);
          label(c,item.label,cx+43,cy-15,42,white,222,"center",i ? sport : jp,6);
          label(c,item.note,cx+43,cy+32,20,active ? gold : white,216,"center",jp,3);
        } else {
          const glyph = item.mode.includes("Tournament") ? "Trophy" : item.mode === "watch" ? "Eye" : i ? "UsersRound" : "UserRound";
          icon(c,glyph,x+33,y+h/2,31,active ? gold : white);
          label(c,item.label,x+63,y+h/2-11,24,white,w-74,"left",jp,3);
          label(c,item.note,x+64,y+h/2+15,16,active ? gold : "#c9edff",w-76,"left");
        }
      }
      const audio = g.audio?.supported ? g.audio.enabled ? "ON" : "OFF" : "未対応";
      plate(c,571,626,298,38,8,"#0b132be6","#ffffff7a");
      icon(c,g.audio?.enabled ? "Volume2" : "VolumeOff",599,645,21,gold);
      label(c,"音声: " + audio + " / ボタン0で切替",734,646,16,white,235);
      footer(c,detail ? "上下でモード選択 / ボタン1で戻る / ボタン2で決定" : "左右で選択 / ボタン2で決定");
      const margin = window.matchMedia("(pointer: coarse)").matches ? 251 : 24;
      label(c,"最終更新: " + LAST_UPDATED_AT,margin,697,13,"#c4d7ea",214,"left");
    }
    c.restore();
  }

  function stadium(g) {
    const c = g.context;
    const art = g.fieldRenderer.panorama;
    c.fillStyle = ink;
    c.fillRect(0,0,1440,720);
    if (art.complete && art.naturalWidth) c.drawImage(art,0,0,1774,440,0,0,1440,320);
    c.fillStyle = gradient(c,0,320,["#09173820","#0917384a","#091738af",ink]);
    c.fillRect(0,0,1440,320);
    for (const d of [-1,1]) {
      const palette = d < 0 ? blue : red;
      c.save();
      c.translate(720,0);
      c.scale(d,1);
      polygon(c,[0,174,720,93,720,720,0,720],
        gradient(c,120,600,[palette[2]+"7a",palette[3],ink]));
      polygon(c,[0,174,720,91,720,115],palette[0]+"a0");
      polygon(c,[0,177,720,117,720,135],palette[1]);
      for (let i=0; i<14; i++) {
        const edge = i*54 + 115;
        polygon(c,[720,edge,720,edge+27,0,410],i%2 ? "#ffffff0b" : "#000c2b18");
      }
      polygon(c,[0,608,720,692,720,720,0,720],ink);
      polygon(c,[0,608,720,682,720,688],palette[1]);
      for (let i=0; i<10; i++) {
        const x = 433 + i*33;
        polygon(c,[x,624+i*3.5,x+22,626+i*3.5,x+4,648+i*3.5,x-18,646+i*3.5],palette[0]+"69");
      }
      c.restore();
    }
  }

  function heading(c, title, size, limit) {
    c.font = "900 " + size + "px " + jp;
    const w = Math.min(c.measureText(title).width,limit);
    wings(c,720-w/2,32,-112,44,blue);
    wings(c,720+w/2,32,112,44,red);
    word(c,title,720,48,size,[white,"#fffbd0",gold],gold,w);
    flare(c,720+w/2,28,7+pulse()*7);
  }

  const badges = {
    "ブルースターズ": ["Star","#116ae2"],
    "レッドファイアーズ": ["Flame","#e02c32"],
    "町内ドッジーズ": ["School","#395a87"],
    "爆走ボーイズ": ["Gauge","#ea870c"],
    "日の丸ボンバーズ": ["Sun","#db214d"],
    "アメリカンビッグボールズ": ["Target","#1c3ca4"],
    "アイアンガーズ": ["Shield","#982747"],
    "くいだおレンジャーズ": ["Zap","#b17609"],
    "ドスコイズ": ["Shell","#90452d"],
    "ギャラクタコーズ": ["Orbit","#008c85"],
    "ゼンマイギアーズ": ["Cog","#376174"],
    "アークマーズ": ["Crown","#7930bb"],
    "ブレーブス": ["Swords","#176ec7"]
  };

  function crest(c, team, x, y, size) {
    const [shape, color] = badges[team?.name] || ["Shield",ink];
    c.save();
    c.translate(x,y);
    c.scale(size/32,size/32);
    polygon(c,[0,-16,16,-12,14,6,0,17,-14,6,-16,-12],color,ink,4);
    polygon(c,[0,-16,16,-12,14,6,0,17,-14,6,-16,-12],null,"#ffe896",1.7);
    polygon(c,[0,-15,15,-11,13,5,0,16],"#11133142");
    icon(c,shape,0,-1,21,white,shape === "Star" || shape === "Zap");
    c.restore();
  }

  function teamPanel(g,side,team,rows) {
    const c = g.context;
    const left = side === "left";
    const rect = g.getTeamChoicePanelRect(side);
    const {x,y,w,h} = rect;
    const options = g.getSelectableTeams();
    const index = g.selectedTeamIndices[side] ?? 0;
    const palette = colors(side);
    const open = rows.length > 0;
    const confirmed = g.teamRosterConfirmed[side];
    const player = g.isWatchMode() ? (left ? "LEFT CPU" : "RIGHT CPU") :
      left ? "1P" : g.isVersusMode() ? "2P" : "CPU";
    const cx = x + w/2;
    plate(c,x+8,y-35,180,36,10,ink,palette[0],2);
    label(c,player + " TEAM",x+98,y-17,20,white,159,"center",sport);
    if (confirmed) {
      plate(c,x+w-118,y-32,111,33,9,"#073242","#65fcdc",2);
      icon(c,"Check",x+w-96,y-16,20,"#65fcdc");
      label(c,"決定",x+w-52,y-15,16,"#baffdf",60);
    }
    button(c,rect,palette,open,side);
    crest(c,team,x+40,y+h/2,41);
    label(c,team?.name || "",cx,y+h/2,29,white,w-150,"center",jp,4);
    icon(c,open ? "ChevronUp" : "ChevronDown",x+w-34,y+30,33,open ? gold : white);

    if (!open) return;
    const last = rows[rows.length-1];
    plate(c,x-4,rows[0].y-6,w+8,last.y+last.h-rows[0].y+12,10,ink,palette[0],2);
    for (const row of rows) {
      const current = row.index === index;
      const item = options[row.index];
      const cy = row.y+row.h/2;
      const color = current ? ink : white;
      plate(c,row.x,row.y,row.w,row.h,6,
        current ? gradient(c,row.y,row.h,yellow) : row.index%2 ? "#192d48" : "#223855",
        current ? "#fffacd" : "#465879");
      // The start button covers the inner corners of the final row on both sides.
      const edge = left ? x : x+w;
      const sign = left ? 1 : -1;
      label(c,String(row.index+1).padStart(2,"0"),edge+sign*35,cy,15,current ? ink : "#a6c5ed",33,"center",sport);
      crest(c,item,edge+sign*85,cy,23);
      label(c,item.name,edge+sign*119,cy,20,color,262,left ? "left" : "right");
      if (current) {
        c.save();
        c.translate(edge+sign*398,cy);
        c.scale(sign,1);
        icon(c,"ChevronsRight",0,0,22,ink);
        c.restore();
      }
    }
  }

  // Extents above and below the preview origin at 0.36 scale, including hats and weapons.
  // These are portrait crops only; player positions and hitboxes are never used for layout.
  const portraitBounds = {
    normal: [62,9], power: [72,11], speed: [74,10], jump: [56,8], mage: [68,10],
    sumo: [77,11], sumoGold: [77,11], robot: [66,8], robotCaptain: [71,9],
    galactako: [86,11], galactakoCaptain: [103,13],
    arkmaLord: [77,40], lavaGolem: [71,12], vampire: [86,26], witch: [82,16],
    shieldDevil: [59,13], miniDevil: [55,11],
    "braves-hero": [72,15], "braves-warrior": [108,23], "braves-paladin": [81,16],
    "braves-cleric": [62,14], "braves-mage": [66,13], "braves-archer": [69,14],
    "braves-martialArtist": [69,14], "braves-bard": [71,14]
  };

  function portrait(g, info, x, bottom, height) {
    const {side,type,previewStyle,model} = info;
    const [above,below] = portraitBounds[previewStyle.uniformEmblem] || portraitBounds[type] || [80,15];
    const scale = height/(above+below);
    const c = g.context;
    c.save();
    c.translate(x,bottom-below*scale);
    c.scale(scale,scale);
    g.drawCharacterPreview(0,0,side,type,previewStyle,.36,model);
    c.restore();
  }

  function card(g, rect, info) {
    const c = g.context;
    const {x,y,w,h} = rect;
    const {side, selected, title, roleLabel, maxHp, stats, shot} = info;
    const palette = selected ? yellow : colors(side);
    const mid = x+w/2;
    c.save();
    c.lineJoin = "round";
    plate(c,x,y+2,w,h,9,ink,ink,5);
    plate(c,x,y,w,h,9,gradient(c,y,h,palette),selected ? gold : palette[0],selected ? 5 : 2);
    plate(c,x+2,y+2,w-4,h-4,8,ink);
    plate(c,x+3,y+3,w-6,21,6,gradient(c,y,24,palette));
    label(c,title,mid,y+14,15,selected ? ink : white,w-13,"center",jp,selected ? 0 : 2);
    label(c,roleLabel,x+8,y+33,12,white,50,"left");
    label(c,"HP " + maxHp,x+w-8,y+33,13,"#fff091",55,"right");
    c.save();
    c.beginPath();
    c.rect(x+3,y+41,w-6,80);
    c.clip();
    c.fillStyle = gradient(c,y+41,80,[palette[0],white,palette[0]]);
    c.fillRect(x+3,y+41,w-6,80);
    for (let d=-2;d<=2;d++) {
      const edge = mid + d*47;
      polygon(c,[mid,y+124,edge-12,y+39,edge+11,y+39],"#ffffff66");
    }
    polygon(c,[x,y+116,x+w,y+93,x+w,y+122,x,y+122],palette[2]+"65");
    c.fillStyle = "#07132e63";
    c.beginPath();
    c.ellipse(mid,y+116,26,4,0,0,Math.PI*2);
    c.fill();
    portrait(g,info,mid,y+118,74);
    c.restore();

    const values = [
      ["P",stats.power],["S",stats.speed],["J",stats.jump],
      ["T",stats.technique],["D",stats.defense ?? 6],["Pa",stats.pass ?? 6]
    ];
    for (const [i,[key,value]] of values.entries()) {
      const sx = x+8+(i%3)*37;
      const sy = y+(i<3 ? 130 : 144);
      label(c,key,sx,sy,12,palette[0],16,"left");
      label(c,value ?? "-",sx+31,sy,13,white,16,"right");
    }
    plate(c,x+3,y+152,w-6,15,5,selected ? "#ffd546" : palette[3]);
    label(c,shot,mid,y+160,12,selected ? ink : white,w-12);
    if (selected) {
      polygon(c,[x+3,y+41,x+37,y+41,x+3,y+75],gold,ink,1.4);
      icon(c,info.picked ? "Check" : "ChevronsRight",x+15,y+53,17,ink);
      flare(c,x+w-5,y+2,9+6*pulse());
    }
    c.restore();
  }

  function spotlight(g, info) {
    const c = g.context;
    const {title,shot,maxHp} = info;
    const cx = 1030;
    c.save();
    c.beginPath();
    c.rect(756,115,550,409);
    c.clip();
    for (let i=-6;i<=6;i++) {
      const x = cx + i*70;
      polygon(c,[cx,516,x-20,110,x+16,110],"#ffdfbb19");
    }
    c.fillStyle = "#08092594";
    c.beginPath();
    c.ellipse(cx,494,157,19,0,0,Math.PI*2);
    c.fill();
    portrait(g,info,cx,494,320);
    c.restore();
    word(c,title,cx,544,38,[white,"#ffdf76"],gold,490);
    label(c,"HP " + maxHp + "   /   " + shot,cx,592,21,white,460,"center",jp,4);
  }

  function rosterMenu(g) {
    const menu = g.rosterChoiceMenu;
    if (!menu) return;
    const rows = g.getRosterChoiceMenuHitRects();
    if (!rows.length) return;
    const c = g.context;
    const team = g.getSelectedTeamForSide(menu.side);
    const options = g.getRosterChoiceOptions(menu.side,menu.slot,team);
    const {x,y,w} = rows[0];
    const last = rows[rows.length-1];
    plate(c,x-8,y-36,w+16,last.y+last.h-y+47,8,ink,gold,3);
    label(c,g.isBravesTeam(team) ? "キャラ選択" : "タイプ選択",x+w/2,y-17,16,gold,w);
    for (const row of rows) {
      const active = menu.index === row.index;
      plate(c,x,row.y,w,row.h,5,active ? gold : "#244260");
      if (active) icon(c,"ChevronsRight",x+13,row.y+13,16,ink);
      label(c,options[row.index].label,x+24,row.y+13,14,active ? ink : white,w-29,"left");
    }
  }

  function teams(g) {
    const c = g.context;
    const solo = g.isOneOnOneTournamentSingleMode();
    c.save();
    stadium(g);
    heading(c,g.isOneOnOneMode() ? "1 on 1 選手選択" : g.isWatchMode() ? "観戦チーム選択" : "チーム編成",48,480);
    if (!solo) word(c,"VS",720,150,33,[white,gold],gold,59,sport);
    for (const side of solo ? ["left"] : ["left","right"]) {
      const team = g.getSelectedTeamForSide(side);
      const rows = g.getTeamChoiceListHitRects(side);
      const editable = Boolean(g.isEditableRosterTeam(team) && g.teamSelectionConfirmed?.[side]);
      const panel = g.getTeamChoicePanelRect(side);
      teamPanel(g,side,team,rows);
      if (!rows.length) {
        const memberTitle = editable ? (g.isBravesTeam(team) ? "職業選択メンバー" : "自由編成メンバー") : "出場メンバー";
        icon(c,"UsersRound",panel.x+14,225,24,white);
        label(c,memberTitle,panel.x+39,226,20,white,300,"left",jp,3);
        polygon(c,[panel.x,246,panel.x+531,246,panel.x+522,249,panel.x,249],colors(side)[0]);
        if (editable) {
          const confirm = g.getTeamRosterConfirmRect(side);
          const active = g.isTeamSelectSlotSelected(side,CUSTOM_TEAM_CONFIRM_SLOT);
          button(c,confirm,active ? yellow : colors(side),active,"right");
          label(c,"決定",confirm.x+confirm.w/2,confirm.y+confirm.h/2,24,active ? ink : white,76);
        }
      }
      g.drawTeamPlayerCards(side,team,editable,rows.length > 0);
    }
    const rect = g.getMatchStartButtonRect();
    const ready = g.canStartSelectedMatch();
    const cursors = ["left","right"].filter(side=>g.isTeamSelectSlotSelected(side,START_SLOT));
    const active = cursors.length > 0;
    button(c,rect,ready ? yellow : steel,active);
    const color = ready ? ink : "#d0deed";
    icon(c,!ready ? "LockKeyhole" : g.isWatchMode() ? "Eye" : "Play",638,642,22,color);
    label(c,g.isWatchMode() ? "観戦開始" : "試合開始",731,643,24,color,176);
    if (g.isVersusMode()) {
      for (const side of cursors) {
        const x = side === "left" ? rect.x + 48 : rect.x+rect.w-48;
        plate(c,x-26,629,52,26,6,colors(side)[2]);
        label(c,side === "left" ? "1P" : "2P",x,642,15,white,42,"center",sport);
      }
    }
    const help = g.isOneOnOneMode()
      ? "チームを選んでから出場選手カードを1枚選択 / ボタン2で決定・開始 / ボタン1で戻る"
      : g.isWatchMode()
      ? "上下でチーム選択 / 左右で選択欄移動 / ボタン2で決定・観戦開始 / ボタン1で戻る"
      : "上下でチーム選択 / ボタン2で決定・タイプ変更・試合開始 / ボタン1で戻る";
    footer(c,help);
    rosterMenu(g);
    c.restore();
  }

  function sideName(g, side) {
    if (g.isCpuControlledSide(side)) return "CPU";
    return side === "left" ? "1P" : "2P";
  }

  function frame(c,x,y,w,h,color) {
    plate(c,x,y+1,w,h,10,ink,ink,5);
    plate(c,x,y,w,h,10,gradient(c,y,h,["#263b57",ink,"#152c41"]),color,2);
    polygon(c,[x+12,y+3,x+w-4,y+3,x+w-4,y+4,x+7,y+8],"#ffffff35");
  }

  function hp(g,left,right,share) {
    const c = g.context;
    const x = 409;
    const w = 622;
    const divider = x+w*share;
    c.save();
    c.lineJoin = "round";
    frame(c,346,6,748,41,"#e0e6ed");
    for (const side of ["left","right"]) {
      const isLeft = side === "left";
      const team = isLeft ? left : right;
      const palette = colors(side);
      const px = isLeft ? 349 : 1036;
      plate(c,px,9,55,35,8,gradient(c,9,35,palette),palette[0]);
      label(c,sideName(g,side),px+27,27,17,white,47,"center",sport,3);
      const tx = isLeft ? x : x+w;
      const align = isLeft ? "left" : "right";
      label(c,"HP",tx,18,14,palette[0],28,align,sport);
      label(c,team.current + " / " + team.max,tx+(isLeft ? 33 : -33),18,17,white,235,align,sport);
    }
    label(c,"VS",720,18,15,gold,38,"center",sport);
    c.fillStyle = gradient(c,29,13,blue);
    c.fillRect(x,29,w,13);
    c.fillStyle = gradient(c,29,13,red);
    c.fillRect(divider,29,x+w-divider,13);
    c.fillStyle = "#ffffff70";
    c.fillRect(x,30,w,1);
    c.fillStyle = "#05152b40";
    for (let i=1;i<20;i++) c.fillRect(x+w*i/20,31,1,10);
    c.fillStyle = "#ffffffae";
    c.fillRect(719,27,2,17);
    polygon(c,[divider-5,27,divider+5,27,divider+2,33,divider+2,43,divider-2,43,divider-2,33],white,ink,1);
    c.restore();
  }

  function spirit(g) {
    if (!g.spiritPoints) return;
    const max = GAME_CONFIG.battle.spiritMax;
    const c = g.context;
    c.save();
    for (const side of ["left","right"]) {
      const value = Math.max(0,Math.min(max,g.spiritPoints[side] || 0));
      const full = value >= max;
      const palette = full ? yellow : colors(side);
      const x = side === "left" ? 18 : 1118;
      const display = Math.floor(value*10)/10;
      frame(c,x,6,304,41,full ? gold : palette[0]);
      plate(c,x+4,10,42,33,8,gradient(c,10,33,palette));
      icon(c,"Zap",x+25,26,25,full ? ink : white,true);
      label(c,sideName(g,side)+" 気合",x+54,18,15,white,110,"left");
      label(c,display.toFixed(Number.isInteger(display) ? 0 : 1)+"/"+max,x+291,18,16,full ? gold : white,108,"right",sport);
      c.fillStyle = "#3b475b";
      c.fillRect(x+53,29,238,13);
      c.fillStyle = gradient(c,29,13,palette);
      c.fillRect(x+53,29,238*value/max,13);
      for (let i=1;i<max;i++) {
        const dx = x+53+i*238/max;
        polygon(c,[dx+1,29,dx+4,29,dx-1,42,dx-4,42],ink);
      }
      if (full) {
        const p = pulse();
        flare(c,x+39,11,7+6*p);
        flare(c,x+270,39,11-6*p);
      }
    }
    c.restore();
  }

  function flags(g) {
    if (!g.isOneOnOneMode() || !g.oneOnOneRoundWins) return;
    const c = g.context;
    const target = g.oneOnOneRoundTarget || 3;
    c.save();
    for (const side of ["left","right"]) {
      const x = side === "left" ? 496 : 806;
      const wins = g.oneOnOneRoundWins[side] || 0;
      const palette = colors(side);
      plate(c,x,52,138,27,7,"#081327ed",palette[0],1.5);
      label(c,sideName(g,side),x+27,66,14,white,38,"center",sport);
      for (let i=0;i<target;i++) {
        const step = 83/target;
        const won = i < wins;
        icon(c,"Flag",x+49+(i+.5)*step,66,Math.min(17,step-1),won ? gold : "#8d9eb4",won);
      }
    }
    c.restore();
  }

  function titleButton(g) {
    const c = g.context;
    const r = g.getMatchTitleButtonRect();
    c.save();
    plate(c,r.x,r.y,r.w,r.h,9,"#0a182be8","#fff9d9",2);
    icon(c,"House",r.x+24,r.y+17,19,gold);
    label(c,"TITLE",r.x+76,r.y+17,16,white,75,"center",sport);
    c.restore();
  }

  function gamepad(g) {
    const c = g.context;
    const status = g.input.getPressedButtonText().replace(/^Pad buttons: /,"");
    const match = ["playing","paused","gameOver"].includes(g.state);
    const y = match ? 72 : 697;
    c.save();
    c.font = "900 14px " + jp;
    const w = Math.min(match ? 335 : 202, Math.max(112,c.measureText(status).width+56));
    const x = 1422-w;
    plate(c,x,y-14,w,28,6,"#081327dc","#c5dcf888");
    icon(c,"Gamepad2",x+23,y,21,g.input.gamepadConnected ? "#88e7ff" : "#bdc7d5");
    label(c,status,x+42,y,14,white,w-52,"left");
    c.restore();
  }

  function countdown(g) {
    if (!(g.openingCountdownTimer > 0 || g.openingGoTimer > 0)) return;
    const c = g.context;
    const number = Math.ceil(g.openingCountdownTimer);
    const go = !(number > 0);
    c.save();
    c.fillStyle = "#040a231f";
    c.fillRect(0,0,1440,720);
    c.translate(720,344);
    const scale = go ? 1 : 1 + 0.07 * Math.sin(performance.now()/100);
    c.scale(scale,scale);
    for (const d of [-1,1]) {
      const start = (go ? 119 : 46)*d;
      wings(c,start,-18,110*d,56,d === -1 ? blue : red);
    }
    word(c,go ? "GO!" : String(number),0,0,133,go ? yellow : [white,white,"#93efff"],gold,320,sport);
    flare(c,go ? 121 : 54,-52,14+pulse()*10);
    c.restore();
  }

  function darken(c) {
    c.fillStyle = gradient(c,0,720,["#080e234a","#080e23c4","#080e23b0","#080e2352"]);
    c.fillRect(0,0,1440,720);
  }

  function overlay(g, title, subtitle, y) {
    const c = g.context;
    c.save();
    darken(c);
    const span = Math.min(408,Math.max(135,title.length * 34));
    for (const d of [-1,1]) wings(c,720+span*d,y-16,d*137,62,d<0 ? blue : red);
    word(c,title,720,y,66,[white,"#fff28a","#ffa321"],gold,span*2);
    if (subtitle) label(c,subtitle,720,y+102,21,white,960,"center",jp,4);
    c.restore();
  }

  function option(c,rect,text,symbol,active) {
    const color = active ? ink : white;
    const {x,y,w,h} = rect;
    button(c,rect,active ? yellow : steel,active);
    icon(c,symbol,x+30,y+h/2,25,color);
    label(c,text,x+w/2+14,y+h/2,25,color,w-77);
  }

  function pause(g) {
    const c = g.context;
    c.save();
    overlay(g,"PAUSE","",205);
    for (const r of g.getPauseMenuHitRects()) {
      option(c,r,r.index ? "タイトルへ戻る" : "再開",r.index ? "House" : "Play",r.index === g.pauseMenuIndex);
    }
    label(c,"上下で選択 / ボタン2で決定 / ボタン9で再開",720,494,18,white,800,"center",jp,4);
    c.restore();
  }

  function gameOver(g) {
    const c = g.context;
    const title = g.message || "GAME SET";
    c.save();
    if (g.isOneOnOneTournamentMode()) {
      g.drawTournamentBracketPanel();
      word(c,title,720,575,34,[white,gold],gold,783);
    } else {
      overlay(g,title,"左右で選択 / ボタン2で決定",272);
    }
    const options = g.getGameOverMenuOptions();
    for (const r of g.getGameOverMenuHitRects()) {
      option(c,r,options[r.index],["RotateCcw","UserRound","House"][r.index],r.index === g.gameOverMenuIndex);
    }
    c.restore();
  }

  function tournament(g) {
    stadium(g);
    heading(g.context,"1 on 1 TOURNAMENT",39,502);
    icon(g.context,"Trophy",720,85,27,gold);
  }

  function entry(g, participant, rect, state) {
    const c = g.context;
    const {x,y,w,h} = rect;
    const {champion,advanced,highlighted} = state;
    const controlled = participant?.controlled;
    const palette = champion ? yellow : controlled ? (participant.controlIndex === 2 ? red : blue) : steel;
    c.save();
    plate(c,x,y,w,h,7,participant ? gradient(c,y,h,palette) : "#101d34",
      champion || advanced || highlighted ? gold : participant ? "#addaf9" : "#66839a",highlighted ? 3 : 1.5);
    if (participant) {
      const offset = controlled ? 36 : 0;
      if (controlled) {
        plate(c,x+4,y+h/2-13,31,26,6,ink);
        label(c,participant.controlIndex+"P",x+19,y+h/2,13,gold,28,"center",sport);
      }
      const tx = x+(w+offset)/2;
      const limit = w-offset-13;
      label(c,participant.teamName || "",tx,y+h*.29,12,champion ? ink : white,limit,"center",jp,champion ? 0 : 2);
      label(c,participant.name || "",tx,y+h*.7,18,champion ? ink : white,limit,"center",jp,champion ? 0 : 3);
    }
    c.restore();
  }

  function bracketFooter(g, tournament) {
    const c = g.context;
    const name = member => ((member.teamName || "")+" "+(member.name || "")).trim();
    const pending = tournament.pendingMatch;
    if (pending && g.state !== "gameOver") {
      const next = "NEXT: " + g.getTournamentMatchLabel(tournament.round) + "  " + name(pending[0]) + " VS " + name(pending[1]);
      label(c,next,720,639,23,white,1220,"center",jp,4);
      footer(c,"Button2 / Tap: START MATCH");
    } else if (tournament.champion) {
      label(c,"CHAMPION: "+name(tournament.champion),720,532,20,gold,603,"center",jp,4);
    }
  }

  return {
    title, teams, card, spotlight, hp, spirit, flags, titleButton, gamepad,
    countdown, overlay, pause, gameOver, tournament, entry, bracketFooter
  };
})();
