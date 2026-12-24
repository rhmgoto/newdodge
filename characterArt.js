// Decorative layers in the existing model's local coordinates. No gameplay state or RNG.
const CharacterArt = (() => {
  const shapes = new Map();
  const colors = new Map();
  const ink = "#202136";
  const gold = "#ffcf52";
  const sides = [-1, 1];

  function tint(color, amount) {
    const key = color + ":" + amount;
    if (colors.has(key)) return colors.get(key);
    const base = parseInt(color.slice(1), 16);
    const blend = (v, shade) => Math.round(v + ((amount > 0 ? 255 : shade) - v) * Math.abs(amount));
    const result = "rgb(" + blend(base >> 16, 19) + "," + blend((base >> 8) & 255, 15) + "," + blend(base & 255, 47) + ")";
    colors.set(key, result);
    return result;
  }

  function ramp(c, x1, y1, x2, y2, ...stops) {
    const g = c.createLinearGradient(x1, y1, x2, y2);
    for (let i = 0; i < stops.length; i++) g.addColorStop(i / (stops.length - 1), stops[i]);
    return g;
  }

  function silk(c, color, radius) {
    return ramp(c, -radius, -radius, radius * 0.7, radius, tint(color, 0.5), color, color, tint(color, -0.52));
  }

  function steel(c, extent) {
    return ramp(c, -extent, -extent, extent, extent, "#8aa6c2", "#f5fffe", "#adc4d7", "#7191af", "#d5e2eb", "#475774");
  }

  // Only fixed path strings go into this cache. Moving joints use the current Canvas path.
  function shape(c, data, fill, stroke, width = 1.8) {
    let path = shapes.get(data);
    if (!path) {
      path = new Path2D(data);
      shapes.set(data, path);
    }
    if (fill) {
      c.fillStyle = fill;
      c.fill(path);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(path);
    }
    return path;
  }

  function oval(c, x, y, w, h, fill, edge, width = 2, angle = 0) {
    c.beginPath();
    c.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (edge) {
      c.lineWidth = width;
      c.strokeStyle = edge;
      c.stroke();
    }
  }

  function jewel(c, x, y, size, color) {
    c.save();
    c.translate(x, y);
    c.scale(size / 10, size / 10);
    shape(c, "M0 -12L9 0 0 12 -9 0Z", color, "#703b30", 3);
    shape(c, "M0 -12L-9 0 -2 1 3 -4Z", "#fff7be");
    shape(c, "M0 12L9 0 3 -4 -2 1Z", "#55144677");
    shape(c, "M0 -12L9 0 0 12 -9 0Z", null, gold, 1.6);
    c.restore();
  }

  function variant(p) {
    let index = 0;
    for (const letter of p.name || "") index = (index * 31 + letter.charCodeAt(0)) & 255;
    return index;
  }

  // Read the live action only. Rendering never starts or extends a timer.
  function mood(p, special) {
    if (p.defeated || p.state === "down" || p.state === "defeated") return "out";
    if (p.state === "damaged") return "hit";
    if (p.catchSuccessTimer > 0 && p.state !== "throwing") return "catch";
    if (p.arcanaAnticipation || p.clockStopAnticipation || p.reflectChantTimer > 0) return "special";
    if (p.state === "throwing") {
      if (p.throwPhase === "windup") return "windup";
      return special ? "special" : "fire";
    }
    if (p.isDashing || p.catchTimer > 0 || p.shieldGuardTimer > 0) return "focus";
    return "idle";
  }

  const expressions = {
    "#0057ff": "hero", "#f01818": "rival", "#f7f7f2": "warm", "#ffd83d": "bold",
    hinomaru: "keen", usaFlag: "strong", usaStripes: "calm", joeBib: "calm", osakaStripes: "joker",
    takoBib: "joker", sumo: "sumo", sumoGold: "sumo",
    "braves-hero": "hero", "braves-warrior": "strong", "braves-paladin": "keen",
    "braves-knight": "calm", "braves-swordwoman": "rival", "braves-mage": "wry",
    "braves-martialArtist": "bold", "braves-archer": "aim",
    "braves-cleric": "gentle", "braves-bard": "joker"
  };

  function expression(c, p, offset, eyes, feeling) {
    const style = expressions[p.uniformEmblem] || expressions[p.uniformColor] || "hero";
    const soft = style === "warm" || style === "gentle";
    const grin = style === "joker" || style === "strong" || style === "bold";
    const stoic = style === "calm" || style === "keen" || style === "aim" || style === "sumo";
    const heavy = style === "sumo" || style === "strong";
    const cocky = style === "rival" || style === "wry";
    const victory = feeling === "catch";
    const charge = feeling === "windup";
    const shout = feeling === "fire" || feeling === "special";
    const focus = feeling === "focus" || charge || shout;
    const seed = variant(p);
    const blink = p.state && feeling === "idle" &&
      (performance.now() + seed * 103) % (3220 + seed * 5) < 95;
    const lid = style === "sumo" ? .64 : stoic || heavy || style === "wry" ? .83 :
      soft ? 1.05 : .91 + seed % 4 * .04;
    c.save();
    c.translate(offset, 0);
    c.lineCap = "round";
    c.lineJoin = "round";
    for (const s of sides) {
      const raised = (cocky || victory || style === "joker") && s < 0 && !focus;
      c.save();
      c.translate(s * (offset ? 7.4 : 9), 3.5);
      c.scale(s * (offset && s > 0 ? .79 : 1), 1);
      if (soft || style === "joker") oval(c, 3.6, 6.4, 4, 1.6, "#e0535642");
      if (feeling === "out") {
        shape(c,"M-4 -4L4 4M4 -4L-4 4",null,ink,2.8);
      } else if (feeling === "hit") {
        shape(c,"M5 -4L-4 0 5 3M2 0H6",null,ink,2.7);
      } else if (blink || (victory && s === -1 && !stoic)) {
        shape(c,"M-5 1Q0 -4 5 0",null,ink,2.7);
      } else {
        const tilt = (soft ? 0 : cocky || style === "bold" || stoic ? .155 : .08) + (focus ? .12 : 0);
        c.save();
        c.transform(1,-tilt,0,lid * (charge || (style === "aim" && s > 0) ? .8 : 1),0,0);
        shape(c,"M-5.6 -3Q-1 -4.6 5.7 -3.5Q5.5 4.6 .3 4.7Q-5.5 4.9 -5.6 -3Z","#fffdf5","#633346",1.5);
        const look = offset ? 1.2 * s : -.45;
        oval(c,look,-.3,2.95,3.95,eyes,ink,1);
        oval(c,look,-.8,1.85,2.85,ink);
        if (style !== "sumo") oval(c,look - s, -1.7,.84,.92,"#fff");
        shape(c,"M-5.8 -2.7Q-1 -4.4 6.1 -3.6",null,ink,2.25);
        c.restore();
        c.translate(0,raised ? -1.6 : 0);
        shape(c, soft && !focus ? "M-5 -6.6Q0 -10 5 -6.8" :
          raised ? "M-5 -5.5Q1 -9 6 -7" :
          focus || style === "sumo" || style === "bold" || style === "keen" ? "M-5.5 -4L4 -9 7 -8" :
          style === "calm" ? "M-5 -6L6 -7" : "M-5 -5.5L4 -8 6 -7.6",
          null, "#372037", style === "sumo" ? 4.9 : heavy || focus ? 3.6 : soft ? 2.2 : 2.9);
      }
      c.restore();
    }

    if (feeling === "out" || shout) {
      const big = feeling === "special" || feeling === "out";
      oval(c,0,14,big ? 7 : 5,big ? 6.6 : 4.8,"#661e39","#45162e",1.6);
      oval(c,0,big ? 17 : 16,big ? 4.6 : 3,1.7,"#ff8484");
      if (big) shape(c,"M-5 12Q0 7 5 12Z","#fffce8");
    } else if (feeling === "hit" || charge) {
      shape(c,"M-7 15Q-5 10 6 12L7 16Q0 15 -6 17Z","#fffbec","#683043",1.9);
    } else if (feeling === "focus" || (stoic && !victory)) {
      shape(c,style === "calm" ? "M-5 14H5" : "M-5 15Q0 12 5 14",null,"#703039",2.3);
    } else if (victory || grin) {
      shape(c, style === "joker" ? "M-8 11Q0 15 8 10Q5 21 -3 19Z" : "M-7 12Q0 14 7 10Q4 19 -4 17Z",
        "#fffdf5","#6e2931",1.9);
    } else {
      shape(c,cocky ? "M-5 14Q2 16 6 11" : soft ? "M-5 13Q0 17 5 13" : "M-6 12Q0 18 6 12",null,"#803138",2.2);
    }
    c.restore();
  }

  const fringes = [
    "M-28 -3L-24 6 -16 -7 -10 -2 -4 -11 4 -4 12 -12 21 -6 25 -11 28 -3",
    "M-28 -3L-22 6Q-17 -4 -7 -5L-11 1Q1 -2 9 -12Q14 -6 26 -5L28 -3",
    "M-28 -3L-19 -7 -14 2 -6 -9 3 -6 14 -12 23 -9 28 -3",
    "M-28 -3Q-19 3 -12 -8L-5 -4 4 -12Q12 -6 22 -8L28 -3"
  ];

  function head(c, p, x, y, direction, body, sumo, feeling = "idle") {
    const hair = p.hairColor || "#f2c14e";
    const face = p.faceColor || "#ffd4a3";
    const normal = p.characterType === "normal";
    const seed = variant(p);
    const front = direction === "down";
    const back = direction === "up";
    c.save();
    c.translate(x, y);
    c.lineJoin = "round";
    c.lineCap = "round";
    if (body.mage) {
      const locks = silk(c, hair, 32);
      oval(c, -11, 10, 13, 34, locks, null, 0, -0.12);
      oval(c, 18, 10, 10, 34, locks, null, 0, 0.12);
      shape(c, "M-21 13L-14 39 -7 28M12 22L20 40 24 15", "#38192e5a");
    }
    const skin = ramp(c, -10, -17, 8, 29, tint(face, 0.1), tint(face, 0.35), face, "#df8361");
    oval(c, 0, 0, 29, 29, "#552835");
    oval(c, 0, 0, 26.8, 26.8, skin);
    c.save();
    c.clip();
    shape(c, "M-29 -13L29 -15 30 -6Q-3 -6 -16 3L-29 9Z", "#92352233");
    if (back) {
      shape(c, "M-28 -8H28V10Q23 21 15 18L6 23 -7 18 -12 23 -28 13Z", silk(c, hair, 26), ink, 2);
    } else {
      expression(c, p, front ? 0 : 9.8, p.eyeColor || ink, feeling);
      if (!front) {
        oval(c, -17, 6, 6, 7, face, "#9e4b44", 1.6);
        shape(c, "M-20 6Q-15 2 -16 8", null, "#b6594b", 2);
      }
    }
    c.restore();

    const streak = seed % 4;
    const glossy = ramp(c, -8, -32, 5, 2, tint(hair, 0.16 + streak * 0.09), hair, tint(hair, -0.4));
    const height = body.mage ? 38 : normal ? 31 : 36;
    const r = body.mage ? 25 : normal ? 28 : 27;
    c.beginPath();
    c.arc(0, r - height, r, Math.PI, 2 * Math.PI);
    if (!normal && !body.mage) {
      c.lineTo(22, -4);
      c.quadraticCurveTo(0, -15, -24, -3);
      c.closePath();
    }
    c.fillStyle = tint(hair, -0.72);
    c.fill();
    c.beginPath();
    c.arc(0, r - height, r - 2.2, Math.PI, 2 * Math.PI);
    c.fillStyle = glossy;
    c.fill();
    c.save();
    c.scale((r - 1.4) / 28, 1);
    if (!back) c.translate(0,-1.6);
    const bangs = sumo ? "M-28 -3L-24 3 -17 -10Q-3 -16 19 -10L27 -5 28 -3" :
      fringes[seed % fringes.length];
    shape(c, bangs + "L23 -17Q0 -25 -23 -17Z", glossy);
    shape(c, bangs, null, tint(hair, -0.78), 2);
    if (!back && seed % 3 === 2 && !sumo && !body.mage) {
      shape(c, "M-23 -10L-16 -5 -21 1 -11 -5 -7 -3 -9 -13Z", glossy);
      shape(c, "M-20 0L-11 -5 -7 -3", null, tint(hair, -0.74), 1.6);
    }
    if (streak === 0 || sumo) {
      shape(c, "M-21 -14Q-17 -25 -1 -26L-8 -22 1 -23 -14 -16 -12 -20Z", "#ffffff60");
      shape(c, "M6 -25Q18 -21 21 -11L13 -16 14 -13Z", "#2a143b40");
    } else if (streak === 1) {
      shape(c, "M-23 -10Q-17 -22 3 -26L-7 -19 3 -20Q-13 -15 -23 -10Z", "#fff9d75c");
      shape(c, "M-20 -5Q-14 -10 0 -13L-16 -4M11 -23L19 -12 16 -13", "#32183752");
    } else if (streak === 2) {
      shape(c, "M-15 -22L-3 -18 -6 -22 17 -15 11 -15 16 -10 1 -16 5 -12Z", "#ffffff5c");
      shape(c, "M-21 -11L-14 -18 -11 -11 -13 -14Z", "#2d173b77");
    } else {
      shape(c, "M-20 -11L-13 -20 -1 -24 -5 -16 1 -21 8 -21 -4 -11 -5 -14 -13 -10 -9 -17Z", "#ffffe652");
      shape(c, "M8 -24L15 -15 21 -11 11 -14Z", "#4a1c4761");
    }
    if (p.isCaptain || (seed % 5 === 0 && !sumo && !body.mage)) {
      shape(c, "M-25 -14Q0 -21 25 -14L27 -9Q0 -15 -27 -8Z", p.isCaptain ? "#ff5151" : "#faf5dc", "#502643", 1.3);
      shape(c, "M-18 -13L-5 -15", null, "#fff", 2);
    }
    c.restore();
    if (sumo) {
      oval(c, 0, -30, 13, 8, glossy, "#00000059");
      oval(c, 0, -39, 8, 8, silk(c, hair, 30), "#00000059");
      shape(c, "M-8 -31H8", null, p.uniformEmblem === "sumoGold" ? gold : "#ae8291", 3);
    }
    c.restore();
  }

  function jersey(c, p, x, y, colors, body, sumo) {
    const shirt = colors.suit;
    const logo = p.uniformEmblem;
    const skin = p.faceColor || "#ffd4a3";
    c.save();
    c.translate(x, y);
    c.scale(body.torsoX, body.torsoY);
    c.lineJoin = "round";
    if (sumo) {
      oval(c, 0, 0, 31, 39, ramp(c, -15, -28, 20, 28, "#c96a50", skin, "#ffe8c9", "#d67c59"));
      c.clip();
      c.strokeStyle = "#73352d";
      c.lineWidth = 5;
      c.stroke();
      shape(c, "M-28 -18Q-11 -2 0 -10Q14 -1 28 -18Q14 1 0 -6Q-16 2 -28 -18", "#8337236b");
      oval(c, -10, 1, 9, 4, "#fff6d559", null, 0, -0.42);
      oval(c, 0, 9, 2.4, 1.8, "#b75941");
      c.restore();
      return;
    }

    const light = shirt === "#f7f7f2";
    const accent = logo === "hinomaru" ? "#d91c34" : light ? "#32618f" : p.trimColor;
    oval(c, 0, 0, 27, 38, shirt);
    c.clip();
    if (logo === "usaFlag") {
      for (let i=0; i<5; i++) {
        c.fillStyle = i % 2 ? "#df2a39" : "#fff";
        c.fillRect(-28, i*8 - 2, 56, 8);
      }
      shape(c, "M-13 -25L-10 -19 -3 -18 -8 -13 -7 -6 -13 -10 -19 -6 -18 -13 -23 -18 -16 -19Z", "#fff");
    } else if (logo === "usaStripes" || logo === "joeBib") {
      c.fillStyle = "#18162a";
      for (let dy = -38; dy < 38; dy += 18) c.fillRect(-27, dy, 54, 9);
    } else if (logo === "osakaStripes" || logo === "takoBib") {
      c.fillStyle = "#151927";
      for (let dx = -28; dx < 27; dx += 18) c.fillRect(dx, -38, 8, 76);
    } else if (logo === "hinomaru") {
      oval(c, 0, -2, 11, 11, "#e71f3a");
    } else if (!logo) {
      if (shirt === "#ffd83d") {
        shape(c, "M0 -17L-15 3 -4 3 -8 17 15 -6 3 -6 10 -17Z", "#212037");
      } else if (light) {
        shape(c, "M-20 -6L0 4 20 -6V1L0 12 -20 1Z", accent);
      } else if (shirt === "#f01818") {
        shape(c, "M-13 2Q-11 -3 -10 -8L-5 -3Q1 -11 -1 -18Q15 -7 12 2Q7 13 0 12Q-15 11 -13 2", "#ffdf76");
        shape(c, "M-5 10Q-8 4 1 0L1 6 5 3Q7 13 -5 10", "#f15d2a");
      } else {
        shape(c, "M0 -17L4 -7 15 -6 7 1 9 12 0 6 -9 12 -7 1 -15 -6 -4 -7Z", "#fff7cd", "#15376a");
      }
    }
    shape(c, "M-24 -29L0 -17 24 -29M-26 19Q-5 29 26 19", null, accent, 4);
    shape(c, "M-28 -15L-18 20 -27 31M28 -15L17 20 27 31", tint(shirt, -0.6));
    shape(c, "M-25 9L-5 17 -23 14M26 2L7 15 24 9", "#211b473f");
    c.fillStyle = ramp(c, -25, 0, 25, 0, "#11093370", "#ffffff35", "#ffffff03", "#22103912", "#0d0e387b");
    c.fillRect(-28,-40,56,80);
    c.fillStyle = ramp(c, 0,-31,0,30,"#32143399","#00000000","#00000000","#2a143759");
    c.fillRect(-28,-40,56,80);
    oval(c, 0, 0, 27, 38, null, ink, 5);

    const bib = p.isCaptain ? "C" : logo === "joeBib" ? "J" : logo === "takoBib" ? "T" : "";
    if (bib) {
      c.save();
      if (p.facing === -1 && p.visualDirection !== "up" && p.visualDirection !== "down") c.scale(-1,1);
      shape(c, "M-13 -16H13V8L0 16 -13 8Z", "#fffdf3", "#29223c", 2.5);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "900 22px Arial, sans-serif";
      c.fillStyle = "#d41e3c";
      c.fillText(bib, 0, -1);
      c.restore();
    }
    c.restore();
  }

  // Use the original limb width as the outline; all other strokes stay inside it.
  function limb(c, points, color, width, sleeve, trim, leg) {
    const [a, b, d] = points;
    c.save();
    c.lineJoin = "round";
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x, b.y);
    c.lineTo(d.x, d.y);
    c.strokeStyle = tint(color, -0.75);
    c.lineWidth = width;
    c.stroke();
    c.strokeStyle = color;
    c.lineWidth = width - 3.2;
    c.stroke();
    c.strokeStyle = "#ffffff60";
    c.lineWidth = Math.max(1, width * 0.22);
    c.stroke();
    if (sleeve) {
      c.strokeStyle = sleeve;
      c.lineWidth = width - 3;
      c.beginPath();
      c.moveTo(a.x,a.y);
      c.lineTo(a.x+(b.x-a.x)*0.48, a.y+(b.y-a.y)*0.48);
      c.stroke();
      c.lineCap = "butt";
      c.strokeStyle = trim;
      c.beginPath();
      c.moveTo(a.x+(b.x-a.x)*0.42, a.y+(b.y-a.y)*0.42);
      c.lineTo(a.x+(b.x-a.x)*0.57, a.y+(b.y-a.y)*0.57);
      c.stroke();
    }
    if (trim) {
      c.lineCap = "butt";
      c.lineWidth = width - 3;
      c.strokeStyle = leg ? "#fffde8" : trim;
      const t = leg ? 0.36 : 0.72;
      c.beginPath();
      c.moveTo(b.x+(d.x-b.x)*t, b.y+(d.y-b.y)*t);
      c.lineTo(b.x+(d.x-b.x)*0.88, b.y+(d.y-b.y)*0.88);
      c.stroke();
    }
    c.restore();
  }

  function foot(c, point, color, bare) {
    c.save();
    c.translate(point.x + 5, point.y + 3);
    if (bare) {
      oval(c, 0, 0, 15, 6, "#ffca96", "#793f34", 2, 0.08);
      shape(c, "M5 -4L4 -1M10 -3L9 0", null, "#ae5b3d", 1.4);
    } else {
      oval(c, 0, 0, 14, 5, ink, null, 0, 0.08);
      oval(c, 0, 0, 12.3, 3.5, ramp(c, 0,-5,0,5,tint(color, 0.2),color,ink), null, 0, 0.08);
      shape(c, "M-6 -2L-1 1 6 -2", null, "#f6fbff", 1.8);
      c.fillStyle = "#fff9ed";
      c.fillRect(-12, 3, 22, 3);
    }
    c.restore();
  }

  function mageHat(c, color) {
    oval(c, 0, -27, 38, 9, silk(c, color, 30), ink, 4);
    shape(c, "M-25 -30L7 -88 31 -29Z", ramp(c,-22,-66,29,-31,tint(color,.6),color,tint(color,-.55)), ink, 4);
    shape(c, "M-19 -40Q4 -34 26 -39M-30 -26Q0 -17 32 -26", null, gold, 3);
    jewel(c, 8,-52,7,"#8afaff");
  }

  function skirt(c, color, y) {
    c.save();
    c.translate(0,y);
    shape(c, "M-24 16H30L42 62H-38Z", silk(c,color,37), ink, 3);
    shape(c, "M-16 18L-27 59H-18L-7 18M13 18L20 60 31 60 19 18", "#1314374d");
    shape(c, "M-35 55H39M-23 22H31", null, gold, 3);
    jewel(c,2,24,7,"#6cdaff");
    c.restore();
  }

  function sumoBelt(context, torsoY, body, p) {
    const gold = p.uniformEmblem === "sumoGold";
    const highlight = gold ? "#fff08a" : "#777a94";
    const beltY = torsoY + 22 * body.torsoY;
    const satin = context.createLinearGradient(-29, beltY, 29, beltY);
    satin.addColorStop(0, gold ? "#96541b" : "#10101e");
    satin.addColorStop(0.35, gold ? "#ffdd56" : "#44465d");
    satin.addColorStop(0.82, gold ? "#b36b10" : "#131425");
    satin.addColorStop(1, highlight);
    context.fillStyle = satin;
    context.strokeStyle = gold ? "#8c6810" : "#08090b";
    context.lineWidth = 3;
    context.beginPath();
    context.ellipse(0, beltY, 29 * body.torsoX, 9, 0, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.beginPath();
    context.moveTo(-11 * body.torsoX, beltY + 1);
    context.lineTo(11 * body.torsoX, beltY + 1);
    context.lineTo(8 * body.torsoX, beltY + 29);
    context.lineTo(-8 * body.torsoX, beltY + 29);
    context.closePath();
    context.fill();
    context.stroke();
    context.strokeStyle = highlight;
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(-7 * body.torsoX, beltY - 3);
    context.lineTo(14 * body.torsoX, beltY - 3);
    context.stroke();
    context.save();
    context.translate(0, beltY + 14);
    const crest = variant(p) % 3;
    const stitch = gold ? "#fff7c2" : ["#d5e3fc","#eb8671","#ffcf54"][crest];
    shape(context, "M-9 -10H9M-7 10H7", null, stitch, 1.8);
    shape(context, crest === 0 ? "M0 -8L6 0 0 8 -6 0Z" : crest === 1 ? "M-6 2L0 -5 6 2 0 6Z" :
      "M-6 -5L0 0 6 -5M-5 1L0 6 5 1", null, stitch, 2);
    context.restore();
  }

  function sportsPreview(c, type, style, body, suit, pants) {
    const p = {
      name:style?.name, hairColor:style?.hairColor, eyeColor:style?.eyeColor,
      faceColor:style?.faceColor, isCaptain:style?.captain, characterType:type, uniformColor:suit,
      uniformEmblem:style?.uniformEmblem, trimColor:style?.trimColor || "#fff7e6"
    };
    const sumo = p.uniformEmblem === "sumo" || p.uniformEmblem === "sumoGold";
    const trim = sumo ? null : p.trimColor;
    const skin = p.faceColor || "#ffd4a3";
    c.lineJoin = "round";
    c.lineCap = "round";
    for (const s of sides) {
      const end = { x: s * 18, y: -8 + 64 * body.legLength };
      limb(c, [{x:s*12,y:-8},{x:s*20,y:-8+36*body.legLength},end],
        sumo ? skin : pants, 11*body.legWidth, null, trim, true);
      foot(c, end, pants, sumo);
      limb(c, [{x:s*20,y:-54},{x:s*34,y:-28},{x:s*38,y:0}],
        skin, 9*body.armWidth, sumo ? null : suit, trim);
    }
    jersey(c, p, 0, -42, {suit}, body, sumo);
    if (sumo) sumoBelt(c, -42, body, p);
    if (body.mage) skirt(c, suit, -38);
    c.save();
    c.translate(0,-100);
    c.scale(body.headScale || 1, body.headScale || 1);
    head(c, p, 0, 0, "down", body, sumo);
    c.restore();
    if (body.mage) {
      c.translate(0,-95);
      c.scale(.8,.8);
      mageHat(c,suit);
    }
  }

  const panelColors = [gold, "#ff6e51", "#79d8ff", "#ffac3f", "#9b8cff", "#ff96c9", "#6ce9b4", "#bbf060"];

  // Clip the enamel to the existing panel perimeter, in both match and roster views.
  function robotPanel(c, y, serial, helmet) {
    c.save();
    c.clip();
    c.translate(0, y);
    c.lineJoin = "round";
    const trim = panelColors[Number(serial)] || "#81c8e4";
    if (helmet) {
      shape(c, "M-36 -5Q-29 -24 -7 -24H14L23 -21Q-6 -20 -20 -11Z", "#fff");
      shape(c, "M-16 -31L-7 -17H7L16 -31Z", "#314763", "#879aad");
      shape(c, "M-9 -28L-5 -21H5L9 -28Z", trim);
      shape(c, "M-36 3L-24 15 0 19 25 15 36 3 36 29 -36 29Z", "#3c577b8f");
      shape(c, "M-22 -13H22Q31 -12 31 -2V4Q31 12 21 13L13 15H-13L-21 13Q-31 12 -31 4V-2Q-31 -12 -22 -13Z", "#28334a", "#d9eef6", 2);
      shape(c, "M-25 -12H23L14 -8H-14Z", "#617690");
      shape(c, "M-13 17H13L7 25H-7Z", "#22344e", "#bdcedc");
      shape(c, "M-6 20H6", null, trim, 2);
      for (const s of sides) {
        c.save();
        c.scale(s,1);
        shape(c, "M19 16L31 11 27 17 17 21Z", trim);
        shape(c, "M28 -17L32 -9", null, "#577298", 2);
        c.restore();
      }
    } else {
      shape(c, "M-32 -26L-23 -12V14L-32 21M32 -26L23 -12V14L32 21", "#354463");
      shape(c, "M-34 -38H34L25 -18 0 -21 -25 -18Z", "#273654aa");
      shape(c, "M-29 23L-18 30H18L29 23 24 39H-24Z", "#293852");
      shape(c, "M-26 -14V15L-19 22H19L26 15V-14L20 -20H-20Z", "#394e68", "#c2d9e9");
      shape(c, "M-14 26H14L9 31H-9Z", trim, "#132430");
      for (const s of sides) {
        oval(c, s*25, 22, 3, 3, "#223047");
        oval(c, s*25, 21, 1.6, 1.6, "#e5fcff");
      }
    }
    c.restore();
  }

  function sensor(c, y, time, feeling, eyeOn, alert) {
    const hot = alert || feeling === "hit" || feeling === "out";
    const flash = feeling === "special" || feeling === "fire" || feeling === "catch";
    const color = hot ? "#ff334d" : flash ? "#94fff0" : "#28f7dc";
    c.save();
    c.translate(0, y);
    shape(c,"M-27 -6L-22 -10H22L27 -6 24 6 19 10H-19L-24 6Z",
      ramp(c,0,-10,0,10,"#050e24","#0c293d","#294865"),"#11172b",2);
    shape(c,"M-23 8L-19 11H19L23 8",null,"#f4ffff",1.8);
    if (eyeOn) {
      c.shadowColor = color;
      c.shadowBlur = flash || alert ? 13 : 7;
      shape(c,feeling === "hit" || feeling === "out" ? "M-19 -4L-7 0 -19 4M19 -4L7 0 19 4" :
        feeling === "focus" || feeling === "windup" ? "M-22 -4L0 0 22 -4 18 2 0 5 -18 2Z" :
        "M-22 -4H22L18 4H-18Z",color,color,1.7);
      c.shadowBlur = 0;
      if (!hot) {
        c.translate(Math.sin(time / (flash ? 65 : 170)) * 14,0);
        shape(c,"M-2 -4H4L1 4H-5Z","#fff");
      }
    }
    c.restore();
  }

  function alien(c, p, captain, eyeY, spread, look, body, shade, feeling) {
    const suit = p.uniformColor || "#1d9ec4";
    const trim = p.trimColor || "#7cffcb";
    const lens = p.eyeColor || "#cafff7";
    const seed = variant(p);
    const rim = "#10375c";
    const hurt = feeling === "out" || feeling === "hit";
    const closed = feeling === "catch" || (feeling === "idle" && (performance.now() + seed * 87) % 3700 < 100);
    const focused = !hurt && !closed && feeling !== "idle";
    c.save();
    c.lineJoin = "round";
    const jelly = c.createRadialGradient(-16, -114, 8, 0, -83, captain ? 82 : 73);
    jelly.addColorStop(0, "#adffed");
    jelly.addColorStop(0.5, body);
    jelly.addColorStop(0.79, shade);
    jelly.addColorStop(1, "#263e8b");
    oval(c, 0, -83, captain ? 63 : 55, captain ? 78 : 70, rim);
    oval(c, 0, -83, captain ? 60 : 52, captain ? 75 : 67, jelly);
    c.save();
    c.clip();
    shape(c, "M-49 -86Q-33 -43 0 -48Q41 -45 51 -94Q50 -44 5 -27Q-46 -38 -49 -86", "#30238e4d");
    oval(c, -21, captain ? -143 : -134, 13, 5, "#ffffffaa", null, 0, -0.5);
    oval(c, -36, captain ? -130 : -123, 4, 3.6, "#ffffffab");
    for (const s of sides) {
      oval(c, 38*s, -84, 5.5, 2.3, "#fc95b654", null, 0, s*0.24);
      oval(c, 44*s, -105, 2.6, 3.7, "#d3fff6ae");
      oval(c, 40*s, -113, 1.6, 2, "#d3fff6ae");
    }
    c.restore();
    oval(c, 0, -35, captain ? 37 : 32, captain ? 28 : 25,
      ramp(c, -24,-55,19,-14,"#9ffaff",suit,"#222d70"));
    c.save();
    c.clip();
    c.lineWidth = 6;
    c.strokeStyle = rim;
    c.stroke();
    shape(c, "M-30 -48Q0 -19 30 -48L32 -42Q0 -9 -32 -42Z", captain ? gold : trim, rim, 2);
    jewel(c, 0,-34,9,captain ? "#ff6346" : ["#92f8ff","#ffa4eb","#89f75b"][seed % 3]);
    c.restore();
    for (const side of sides) {
      c.save();
      c.translate(side * spread, eyeY);
      c.scale(side,1);
      if (feeling === "out") {
        shape(c,"M-9 -9L9 9M-9 9L9 -9",null,rim,5);
      } else if (closed || hurt) {
        shape(c, hurt ? "M6 -9L-7 1 7 8" : "M-11 4Q0 -10 11 4", null, rim, 5);
      } else {
        if (focused) c.transform(1,-.2,0,.78,0,0);
        shape(c,"M-13 -6Q-9 -13 5 -13L14 -10Q15 11 1 13Q-12 14 -13 -6Z","#f5ffff",rim,3.7);
        c.translate((look + 1)*side,0);
        oval(c,0,0,7.9,10.6,ramp(c,0,-10,0,11,"#131637","#0a5c76",lens));
        shape(c,"M-3 -7L3 -7 4 0 0 8 -4 0Z","#142449");
        oval(c,-2*side,-5,1.8,2,"#fff");
      }
      c.restore();
    }
    if (captain) {
      shape(c, "M-27 -129L0 -122 27 -129 15 -119 0 -114 -15 -119Z", gold, "#663a26");
      c.save();
      c.translate(0,eyeY-22);
      shape(c,"M-12 0Q0 -18 12 0Q0 18 -12 0Z","#fff",rim,3);
      if (!hurt) {
        oval(c,0,0,6,7,gold,"#cd6627");
        oval(c,0,0,2.2,5,rim);
      } else {
        shape(c,"M-7 0H7",null,rim,3);
      }
      c.restore();
    } else {
      const markings = ["M0 -144L5 -137 0 -128 -5 -137Z", "M-8 -138L0 -134 8 -138 0 -127Z", "M-4 -141H4V-130H-4Z"];
      shape(c, markings[seed % 3], trim, shade);
    }
    if (hurt || look > 0 || (feeling === "idle" && seed % 3 === 0)) {
      oval(c, 0,-74,8,7,"#681942",rim,2.5);
      oval(c, 0,-71,5,2.5,"#ff859e");
    } else {
      shape(c, "M-7 -77Q0 -67 7 -77", null, rim, 3.8);
    }
    c.restore();
  }

  return {
    shape, oval, ramp, silk, mood, head, jersey, limb, foot, mageHat, skirt, sumoBelt,
    sportsPreview, robotPanel, sensor, alien
  };
})();
