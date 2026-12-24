// Presentation only. All positions, radii, phases and trail samples come from the match.
const ShotArt = (() => {
  const TAU = Math.PI * 2;
  const paths = new Map();
  function path(d) {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    return paths.get(d);
  }

  function paint(c, shape, fill, ink, width = 1) {
    if (fill) {
      c.fillStyle = fill;
      c.fill(shape);
    }
    if (ink) {
      c.strokeStyle = ink;
      c.lineWidth = width;
      c.stroke(shape);
    }
  }

  function disk(c, x, y, r, fill, ink, width) {
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (ink) {
      c.strokeStyle = ink;
      c.lineWidth = width;
      c.stroke();
    }
  }

  function arc(c, r, start, stop, color, width) {
    c.beginPath();
    c.arc(0, 0, r, start, stop);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }

  function ramp(gradient, ...colors) {
    colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
    return gradient;
  }

  function glow(c, r, color, opacity) {
    c.save();
    c.globalAlpha *= opacity;
    const light = c.createRadialGradient(0, 0, r * 0.25, 0, 0, r);
    light.addColorStop(0, color);
    light.addColorStop(1, color + "00");
    disk(c, 0, 0, r, light);
    c.restore();
  }

  function glint(c, x, y, size, color, angle = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(size, size);
    paint(c, path("M0 -1 Q.09 -.12 .76 0 Q.09 .12 0 1 Q-.09 .12 -.76 0 Q-.09 -.12 0 -1"), color);
    c.restore();
  }

  function palette(ink, body, edge, light) {
    return { ink, body, edge, light };
  }

  const styles = {
    normal: palette("#431829", "#ed421b", "#ff9323", "#ffefad"),
    triple: palette("#511d33", "#e22f23", "#ff9328", "#fff2b8"),
    cyan: palette("#133657", "#0084c5", "#34ebff", "#ecffff"),
    gold: palette("#653116", "#ee8d04", "#ffd740", "#fffed0"),
    kiai: palette("#80192c", "#ec4506", "#ffb20a", "#fff6a0"),
    braveSlash: palette("#14256a", "#006be0", "#51e7ff", "#fff6a2"),
    gigaBreak: palette("#281422", "#9e141d", "#ff4821", "#ffcf70"),
    fireball: palette("#72091c", "#f4220a", "#ff9a00", "#fff788"),
    holyLance: palette("#5c3974", "#daa038", "#fff093", "#ffffff"),
    shiningArrow: palette("#734006", "#ff9508", "#ffde33", "#fffecd"),
    hundredRush: palette("#192256", "#4663e0", "#7ae4ff", "#f3fcff"),
    lunaticMirage: palette("#211042", "#5324b0", "#b078ff", "#e2fbff"),
    boost: palette("#60111c", "#f33110", "#ff941b", "#fffaa3"),
    lightning: palette("#0b2451", "#1861bc", "#26ebff", "#fff275"),
    iron: palette("#15152c", "#3d4764", "#a6b7cf", "#fff4dc"),
    boomerang: palette("#572417", "#f58b16", "#ffdc31", "#fffede"),
    devilShield: palette("#140d27", "#4a197c", "#b455ff", "#ffe7ff"),
    devilClaw: palette("#230828", "#77085e", "#ff3296", "#ffd8ff"),
    soul: palette("#93164f", "#ff4192", "#ffa1da", "#fff3fa"),
    slap: palette("#77202b", "#dc3417", "#ffab50", "#fffac2"),
    tsutenkaku: palette("#823b11", "#fc7a09", "#ffdd30", "#ffffdc"),
    meteorCrash: palette("#160e21", "#9f1529", "#ff5023", "#ffe34f"),
    clockStop: palette("#122039", "#057b85", "#5bffe1", "#fff495"),
    lockRocket: palette("#101a36", "#375a8d", "#28d5ff", "#ffffff"),
    ufoSpin: palette("#05394c", "#008389", "#3cffc2", "#f4fff9"),
    hellfire: palette("#15071e", "#590a65", "#ff1748", "#ff97ac"),
    bloodDrain: palette("#240420", "#830623", "#ff244f", "#ffc3c5"),
    arcanaSphere: palette("#170b37", "#5c18a8", "#d259ff", "#bdffff"),
    counter: palette("#0b225f", "#095dd3", "#26dcff", "#fff788"),
    gale: palette("#0b4658", "#008679", "#4ff9ab", "#ebfff0"),
    pass: palette("#15627c", "#31bad1", "#92f3ff", "#ffffff"),
    demon: palette("#170c20", "#54072d", "#d82359", "#ffae7e"),
    mini: palette("#210b36", "#560f7e", "#b653ff", "#ffd0f4")
  };

  const marks = {
    kiai: "M-7 -59 L7 -21 45 -39 22 -5 61 6 18 14 26 51 0 25 -31 53 -20 13 -58 2 -24 -10 -39 -42 -9 -21Z",
    braveSlash: "M51 -56 L46 -27 -4 16 12 34 -2 43 -16 26 -39 53 -54 38 -27 15 -43 -2 -31 -12 -14 5 28 -46Z",
    gigaBreak: "M0 -56 L51 0 0 56 -51 0Z M0 -24 L-22 0 0 24 22 0Z",
    fireball: "M-31 40 Q-59 15 -31 -19 Q-33 2 -19 3 Q5 -13 -7 -63 Q28 -40 22 -5 Q38 -10 37 -25 Q65 33 18 50 Q32 32 5 11 Q9 28 -8 30 Q-18 33 -12 52Z",
    holyLance: "M0 -64 L16 -19 51 -21 60 -7 14 5 0 64 -14 5 -60 -7 -51 -21 -16 -19Z",
    shiningArrow: "M-51 -8 L0 -58 51 -8 15 -19 15 31 0 54 -15 31 -15 -19Z",
    hundredRush: "M-54 -12 L-38 -35 -17 -38 -9 -22 -6 -44 13 -43 20 -25 24 -36 42 -30 53 -4 32 34 2 46 -30 28 -28 10 5 4 -5 -5 -28 -3 -41 5Z",
    lunaticMirage: "M20 -56 C-66 -28 -12 65 53 12 C24 85 -70 48 -53 -18 Q-40 -60 20 -56Z",
    boost: "M-53 -46 L-24 -46 9 0 -24 46 -53 46 -22 0Z M-4 -46 L26 -46 57 0 26 46 -4 46 27 0Z",
    lightning: "M-3 -65 L41 -65 13 -14 48 -14 -24 68 -10 14 -43 14Z",
    devilClaw: "M-62 29 Q-42 -34 -12 -56 L-36 24Z M-34 50 Q-10 -33 25 -62 L-6 39Z M5 52 Q30 -16 60 -35 L37 38Z",
    soul: "M0 54 C-18 33 -75 2 -50 -34 Q-27 -61 0 -34 Q30 -62 52 -33 C72 3 21 33 0 54Z",
    tsutenkaku: "M-10 -61 H10 L20 -4 48 -19 0 59 -48 -19 -20 -4Z",
    hellfire: "M-68 -27 Q-22 -18 0 3 Q22 -18 68 -27 L35 14 7 20 0 9 -7 20 -35 14Z M-16 32 L0 40 16 32 0 55Z",
    bloodDrain: "M0 -60 Q9 -36 33 -7 C65 68 -65 68 -33 -7 Q-11 -38 0 -60Z",
    arcanaSphere: "M0 -65 L20 -17 58 -31 31 0 58 31 17 21 0 65 -17 21 -58 31 -31 0 -58 -31 -20 -17Z M0 -22 L-14 0 0 22 14 0Z",
    counter: "M-56 -3 L-7 -48 -7 -20 H17 Q61 -22 45 49 Q34 13 10 13 H-7 V40Z",
    gale: "M-47 7 C-22 -70 62 -53 51 1 Q31 -41 -47 7Z M-45 40 Q2 -8 37 1 C2 6 -2 81 -45 40Z",
    demon: "M-64 -36 L-19 -14 0 -50 19 -14 64 -36 40 29 0 48 -40 29Z",
    mini: "M-57 -44 L-21 -19 Q0 -29 21 -19 L57 -44 46 12 0 41 -46 12Z"
  };

  // All surface artwork is clipped to the caller's original circle. Spin rotates the
  // seams, while the reflection and the crest stay readable in court lighting.
  function ball(c, x, y, radius, spin, type = "normal") {
    const p = styles[type] || styles.normal;
    c.save();
    c.translate(x, y);
    c.scale(radius / 100, radius / 100);
    c.lineJoin = "round";
    disk(c, 0, 0, 100, p.ink);
    disk(c, 0, 0, 92, ramp(c.createRadialGradient(-39, -49, 4, -12, -14, 115),
      p.light, p.edge, p.body, p.body, p.ink));
    c.clip();
    if (type === "meteorCrash") {
      disk(c, 0, 0, 92, "#24101d");
      paint(c, path("M-81 -45 L-19 -8 8 -45 42 -18 76 -48 M-19 -8 L-38 25 -9 62 M43 -18 L25 20 90 59"), null, "#ff9424", 12);
    } else if (marks[type]) {
      c.save();
      c.rotate(spin);
      for (let i = 0; i < 3; i++) {
        c.rotate(TAU / 3);
        paint(c, path("M-86 -68 Q4 -103 86 -21 Q-6 -84 -73 -43Z"), p.ink);
        arc(c, 83, -2.68, -1.32, p.light, 5);
      }
      c.restore();
      disk(c, 0, 0, 65, "rgba(26,11,54,.29)");
      paint(c, path(marks[type]), p.ink, p.ink, 12);
      paint(c, path(marks[type]), ramp(c.createLinearGradient(-8, -48, 14, 60), "#ffffff", p.light, p.edge));
      if (type === "lunaticMirage") glint(c, 23, -17, 29, "#fff7b5");
      if (type === "hellfire") {
        paint(c, path("M-25 -59 L-15 -25 4 -43 23 -25 28 -61 0 -78Z"), "#f73965");
        paint(c, path("M-49 -14 L-20 6 -35 5Z M49 -14 L20 6 35 5Z"), "#fff8a0");
      }
    } else {
      c.save();
      c.rotate(spin - 0.28);
      for (let i = 0; i < 2; i++) {
        c.rotate(Math.PI);
        paint(c, path("M-95 -45 C-36 -98 42 -46 97 -15 L98 12 C25 -14 -15 -75 -95 -18Z"),
          type === "triple" ? (i ? "#ffed67" : "#5fefff") : "#fff4bd", p.ink, 6);
        paint(c, path("M-95 -58 Q-4 -148 96 -18 Q-9 -119 -95 -58Z"), p.ink);
      }
      paint(c, path("M-100 -6 C-10 -42 8 42 100 6"), null, p.ink, 6);
      c.restore();
    }
    const shade = c.createRadialGradient(-21, -35, 25, 0, 0, 93);
    shade.addColorStop(0, "rgba(255,251,198,0)");
    shade.addColorStop(0.57, "rgba(32,6,27,0)");
    shade.addColorStop(0.93, "rgba(32,6,27,.38)");
    shade.addColorStop(1, p.edge);
    disk(c, 0, 0, 93, shade);
    paint(c, path("M-76 -30 Q-60 -84 -3 -80 Q-51 -64 -76 -30Z"), "#ffffffdb");
    disk(c, -65, -48, 6, "#fff");
    arc(c, 82, 0.13, 1.29, "#fffad485", 4);
    c.restore();
  }

  // Model the wake in local flight coordinates: the ball is at (0,0), moving right.
  function wake(c, length, width, p, phase, fiery) {
    c.save();
    c.scale(length, width);
    const gradient = ramp(c.createLinearGradient(-1, 0, 0, 0), p.body + "00", p.body, p.edge, p.light);
    paint(c, path("M0 -1 Q-.24 -.75 -1 0 Q-.24 .75 0 1Z"), gradient);
    for (let i = 0; i < 2; i++) {
      c.scale(1, -1);
      const flick = Math.sin(phase + i * 4);
      c.save();
      c.scale(.93 + .1 * flick, .88 + .16 * flick);
      if (fiery) {
        paint(c, path("M0 .3 Q-.3 .92 -.71 .4 L-.53 .71 Q-.79 .64 -.96 .06 Q-.77 .35 -.56 .37 L-.7 .08 Q-.29 .81 -.16 -.12Z"), p.body);
        paint(c, path("M0 .16 Q-.26 .87 -.59 .42 L-.45 .45 Q-.55 .12 -.9 .09 Q-.61 -.1 -.41 .16 Q-.22 .34 -.27 .06Z"), p.edge);
      } else {
        paint(c, path("M-.03 .93 Q-.39 .42 -.86 .42 Q-.44 .28 -.03 .56Z"), gradient);
      }
      c.restore();
    }
    paint(c, path("M0 -.32 Q-.28 -.1 -.97 0 Q-.28 .1 0 .32Z"), p.light);
    c.restore();
    for (let i = 0; i < 10; i++) {
      const t = (phase * .08 + i * .618) % 1;
      const side = i % 2 ? 1 : -1;
      c.save();
      c.translate(-length * (.16 + t * .9), side * width * (.55 + Math.sin(phase * .46 + i * 47) * .42 + .39 * t));
      c.globalAlpha *= Math.min(1, (1 - t) * 3);
      c.scale((1 - t) * (fiery ? 25 : 48) + 7, 2 + i % 4);
      paint(c, path("M-1 0 L-.04 -1 .3 0 -.04 1Z"), i % 3 === 0 ? p.light : i % 3 === 1 ? p.edge : p.body);
      c.restore();
    }
  }

  // Sampled paths already contain either projected Y or world Y + height.
  function ribbon(c, points, width, outer, middle, core) {
    if (points.length < 2) return;
    // Join each edge once, so translucent segments don't overlap at every sample.
    const edge = points.map((point, i) => {
      const a = points[Math.max(i - 1, 0)], b = points[Math.min(i + 1, points.length - 1)];
      const dx = b.x - a.x;
      const dy = b.y - (b.z || 0) - a.y + (a.z || 0);
      const normal = width * .5 * i / (points.length - 1) / (Math.hypot(dx, dy) || 1);
      return { x: point.x, y: point.y - (point.z || 0), nx: -dy * normal, ny: dx * normal };
    });
    c.save();
    for (let layer = 0; layer < 3; layer++) {
      const thickness = layer === 0 ? 1 : layer === 1 ? .61 : .18;
      c.fillStyle = layer === 0 ? outer : layer === 1 ? middle : core;
      c.globalAlpha = layer === 0 ? .55 : .94;
      c.beginPath();
      for (const p of edge) c.lineTo(p.x + p.nx * thickness, p.y + p.ny * thickness);
      for (let i = edge.length - 1; i >= 0; i--) {
        const p = edge[i];
        c.lineTo(p.x - p.nx * thickness, p.y - p.ny * thickness);
      }
      c.closePath();
      c.fill();
    }
    c.restore();
  }

  function wing(c, type, p) {
    const arrow = type === "shiningArrow";
    const lance = type === "holyLance";
    const tip = arrow ? 2.45 : lance ? 2.1 : 2.25;
    c.save();
    c.scale(tip, 1);
    paint(c, path("M1 0 L.27 -.46 -.92 0 .27 .46Z"), p.light, p.ink, .07);
    paint(c, path("M1 0 H-.92 L.27 .41Z"), p.edge);
    c.restore();
    for (let i = 0; i < 2; i++) {
      c.scale(1, -1);
      if (lance) {
        paint(c, path("M-.6 .35 Q-1.7 .45 -2.8 1.8 Q-2 1.79 -1.54 1.32 L-1.92 1.52 Q-1.34 1.5 -1.03 1.14 L-1.24 1.4 Q-.65 1.35 -.4 .84Z"),
          "#fffce2", "#a36527", .08);
        paint(c, path("M-.64 .68 Q-1.34 .78 -2.48 1.62 L-1.07 .94Z"), "#f7bc36");
      } else if (arrow) {
        paint(c, path("M-3.34 .06 L-4.18 .74 -5.87 .74 -5.18 .06Z"), "#fffde9", "#be680d", .08);
        paint(c, path("M-3.46 .14 L-4.18 .64 -4.57 .64 -3.97 .14Z M-4.33 .14 L-4.94 .64 -5.43 .64 -4.88 .14Z"), p.edge);
      } else {
        paint(c, path("M-.84 .42 L-1.96 1.62 Q-.44 1.12 .14 .63Z"), "#f8d44c", p.ink, .07);
        paint(c, path("M-.9 .56 L-1.68 1.38 -.49 .78Z"), "#fffce8");
      }
    }
    glint(c, tip, 0, .49, "#fffce1");
  }

  function rush(c, phase) {
    for (let i = 0; i < 6; i++) {
      const t = (i * .34 + phase * .09) % 1;
      c.save();
      c.translate(-.64 - t * 4.45, (i % 2 ? 1 : -1) * (.68 + .48 * t + .25 * Math.sin(i + phase)));
      c.scale(.5, i % 2 ? .5 : -.5);
      c.globalAlpha = 1 - t * .7;
      paint(c, path("M-2.8 0 L-.48 -.62 .66 -.62 .94 -.36 .98 .2 .67 .66 -.23 .66Z"), "#acdcff", "#384192", .13);
      paint(c, path("M-.6 -.36 L.19 -.9 .58 -.72 .32 -.12 -.16 -.07 M.46 -.3 H.88 M.46 .12 H.9 M.46 .49 H.73"), "#efffff", "#3571bb", .11);
      c.restore();
    }
  }

  function flight(c, b, drawY, strength = 1) {
    const type = b.counterShot ? (b.galeCounter ? "gale" : "counter")
      : b.specialShotType || (b.demonShot ? "demon" : b.kind === "pass" ? "pass" : "normal");
    const p = styles[type] || styles.normal;
    const phase = performance.now() / 54;
    const r = b.radius;
    const fire = type === "hellfire" || type === "fireball" || type === "boost";
    const falling = type === "tsutenkaku" && b.tsutenkakuPhase === "dive";
    const surge = type === "braveSlash" && (b.braveSlashSurged || b.braveSlashSurgeTimer > 0);
    const gear = type === "boost" ? (b.boostElapsed >= 1.18 ? 4 : b.boostElapsed >= .9 ? 3
      : b.boostElapsed >= .55 ? 2 : b.boostElapsed >= .25 ? 1 : 0) : 0;
    const length = type === "boost" ? 90 + gear * 42 + Math.sin(phase * 2) * 18
      : type === "normal" ? 82 + strength * 72 : type === "pass" ? 116
      : type === "hellfire" ? 270 + strength * 168 : falling ? 320
      : type === "shiningArrow" || type === "slap" || surge ? 276 : 210;
    const width = type === "shiningArrow" ? .33 : type === "pass" ? .28 : type === "normal" ? .48
      : type === "boost" ? .45 + gear * .13 : fire ? 1.23 : .82;
    c.save();
    c.translate(b.x, drawY);
    const elevation = type === "tsutenkaku" || type === "pass" ? b.vz : 0;
    c.rotate(Math.atan2(b.vy - elevation, b.vx));
    c.globalAlpha *= .58 + .42 * strength;
    glow(c, r * (fire ? 2.3 : 1.85), p.edge, .58);
    wake(c, length, width * r, p, phase, fire);
    c.scale(r, r);
    if (type === "braveSlash" || type === "holyLance" || type === "shiningArrow") {
      wing(c, type, p);
    } else if (type === "hundredRush") {
      rush(c, phase);
    } else if (type === "boost" || falling) {
      for (let i = 0; i < (falling ? 3 : gear + 1); i++) {
        c.save();
        c.translate(-1.24 - (i + phase * .14 % 1) * 1.08, 0);
        c.globalAlpha *= 1 - i * .13;
        paint(c, path("M-.65 -1 L.15 0 -.65 1 -.28 0Z"), "#fff6a1", "#f56802", .065);
        c.restore();
      }
    } else if (type === "devilClaw") {
      for (let i = -1; i <= 1; i++) {
        c.save();
        c.translate(0, i * .55);
        c.rotate(-i * .1);
        paint(c, path("M0 0 Q-1.9 -1.05 -4.6 .08 Q-1.8 -.43 0 .33Z"), "#ff93df", p.ink, .08);
        c.restore();
      }
    } else if (type === "kiai" || fire) {
      for (let i = 0; i < 8; i++) {
        c.save();
        c.rotate(i * TAU / 8 + b.spin * .32);
        c.scale(1 + .14 * Math.sin(phase + i * 1.2), 1);
        paint(c, path("M.68 -.6 L1.65 -.24 1.22 -.15 1.81 .45 .77 .18Z"), p.body);
        paint(c, path("M.8 -.41 L1.45 -.24 1.09 -.16 1.52 .27 .82 .14Z"), p.edge);
        c.restore();
      }
    } else if (type === "soul") {
      for (let i = 0; i < 3; i++) {
        c.save();
        c.translate(-1.17 - i * .68, Math.sin(phase * .32 + i * 2) * .54);
        c.scale(.005 - i * .0007, .005 - i * .0007);
        paint(c, path(marks.soul), p.light, p.body, 10);
        c.restore();
      }
    }
    if (type !== "slap") {
      c.rotate(b.spin * .41);
      for (let i = 0; i < 2; i++) {
        c.rotate(Math.PI);
        arc(c, 1.24, -.7, .76, p.body, .085);
        arc(c, 1.25, -.62, .55, p.light, .05);
        glint(c, 1.06, -.65, .26, "#fff");
      }
    }
    c.restore();
  }

  function iron(c, r, spikes) {
    c.save();
    c.scale(r, r);
    for (let i = 0; i < spikes; i++) {
      c.rotate(TAU / spikes);
      paint(c, path("M1.24 0 L.94 -.21 .82 0Z"), "#dbefff");
      paint(c, path("M1.24 0 L.94 .21 .82 0Z"), "#34405c");
    }
    const steel = ramp(c.createLinearGradient(-.36, -.93, .34, .96), "#e4fbff", "#6a7e9a", "#26374b", "#76839d", "#26334b");
    disk(c, 0, 0, .93, steel, "#151629", .05);
    disk(c, 0, 0, .67, "#26354a", "#aab7cc", .04);
    disk(c, 0, 0, .53, steel, "#111c32", .05);
    for (let i = 0; i < 8; i++) {
      c.rotate(TAU / 8);
      disk(c, .79, 0, .069, "#172033");
      disk(c, .78, -.01, .044, "#d8e7fa");
    }
    paint(c, path("M-.44 -.27 L0 -.52 .44 -.27 .44 .27 0 .52 -.44 .27Z"), steel, "#152034", .05);
    disk(c, 0, 0, .23, "#19233d", "#96a5b1", .04);
    disk(c, 0, 0, .15, "#ff6821");
    glint(c, -.58, -.66, .28, "#ffffff");
    c.restore();
  }

  function shield(c, r) {
    c.save();
    c.scale(r, r);
    const metal = ramp(c.createLinearGradient(-.32, -1, .45, 1.2), "#fffaff", "#a989ce", "#4e207c", "#dabbff");
    paint(c, path("M0 -1.38 Q1.18 -.92 1.07 .12 Q.77 1.04 0 1.51 Q-.77 1.04 -1.07 .12 Q-1.18 -.92 0 -1.38Z"), metal, "#2d1044", .055);
    paint(c, path("M0 -1.18 Q1.02 -.81 .9 .12 Q.65 .91 0 1.28 Q-.65 .91 -.9 .12 Q-1.02 -.81 0 -1.18Z"), "#300e53", "#fce3ff", .04);
    paint(c, path("M0 -1.24 L.2 -.24 .87 -.47 .53 -.01 .19 .12 0 1.28 -.19 .12 -.53 -.01 -.87 -.47 -.2 -.24Z"), metal);
    paint(c, path("M0 -.52 L.32 -.08 0 .42 -.32 -.08Z"), "#eb075a", "#ffbbdf", .055);
    paint(c, path("M0 -.5 L.23 -.12 0 .04 -.24 -.1Z"), "#ff6a92");
    glint(c, -.08, -.23, .25, "#ffffff");
    c.restore();
  }

  function banana(c, r) {
    c.save();
    c.clip();
    c.scale(r, r);
    arc(c, 1.36, .19, 4.3, "#dd7b14", .13);
    arc(c, 1.21, .28, 4.2, "#ffd63c", .18);
    arc(c, 1.08, .54, 3.95, "#fffed3", .085);
    for (const a of [.27, 4.14]) {
      c.save();
      c.rotate(a);
      paint(c, path("M.65 -.09 H1.54 V.09 H.65Z"), "#74371a");
      c.restore();
    }
    disk(c, -.65, 1.04, .075, "#a05820");
    disk(c, -.4, 1.2, .043, "#a05820");
    glint(c, -1.13, -.08, .28, "#ffffff");
    c.restore();
  }

  function machine(c, r, clock, angle, terminal = false) {
    c.save();
    c.scale(r, r);
    disk(c, 0, 0, .91, "#13243a", "#eef9ff", .043);
    disk(c, 0, 0, .78, ramp(c.createLinearGradient(0, -.8, .4, .69), "#25829c", "#0c203b", "#0f495a"));
    if (clock) {
      for (let i = 0; i < 12; i++) {
        c.rotate(TAU / 12);
        arc(c, .7, -.048, .048, i % 3 ? "#a1fdee" : "#ffe661", i % 3 ? .11 : .22);
      }
      c.lineCap = "round";
      paint(c, path("M-.28 -.28 L0 0 .44 -.3"), null, "#fff7ba", .11);
      c.rotate(angle);
      paint(c, path("M0 .18 V-.57"), null, "#4dfffc", .065);
      disk(c, 0, 0, .11, "#ffd03d");
    } else {
      const light = terminal ? "#ff3728" : "#3dffec";
      paint(c, path("M-.89 -.5 L-.42 -.28 -.43 .3 -.89 .53Z"), "#8c9ba9", "#122039", .05);
      arc(c, .65, -1.24, 1.24, light, .1);
      disk(c, .12, 0, .4, "#09162d", "#56708b", .04);
      disk(c, .12, 0, .29, ramp(c.createRadialGradient(.18, -.05, 0, .12, 0, .3), "#ffffff", light, "#0a1930"));
      glint(c, .18, -.11, .28, "#fff");
    }
    c.restore();
  }

  function saucer(c, r, angle) {
    c.save();
    c.rotate(angle * .08);
    c.scale(r, r);
    const steel = ramp(c.createLinearGradient(0, -.4, 0, .51), "#ffffff", "#83c2d8", "#263354", "#80e6ef");
    paint(c, path("M-1.55 0 Q-1.42 -.24 -.89 -.27 Q0 .16 .89 -.27 Q1.42 -.24 1.55 0 Q1.28 .39 0 .39 Q-1.28 .39 -1.55 0Z"), steel, "#0e2945", .07);
    for (let i = 0; i < 5; i++) {
      const t = ((angle * .36 + i * .4) % 2 + 2) % 2 - 1;
      disk(c, t * 1.29, .2 - .14 * t * t, .092, "#79ffca", "#013848", .036);
    }
    c.restore();
  }

  function meteor(c, b, y, p, pulse) {
    c.save();
    c.translate(b.x, y);
    c.rotate(Math.atan2(b.vy - b.vz, b.vx));
    const fire = palette(p.rock2, p.crack, p.glow, p.hot);
    glow(c, b.radius * 1.76, p.crack, .82);
    wake(c, b.radius * 3.1, b.radius * 1.31, fire, performance.now() / 54, true);
    c.rotate(b.spin * .55);
    c.scale(b.radius, b.radius);
    disk(c, 0, 0, 1, p.rock2, "#130918", 5 / b.radius);
    c.clip();
    const lava = path("M-.12 -1 L.08 -.34 -.13 -.04 .19 .2 .05 .63 .47 1 M-.96 -.39 L-.48 -.28 -.13 -.04 -.38 .42 .05 .63 M-.38 .42 L-.75 .4 -.88 .65 M.08 -.34 L.4 -.49 .57 -.29 .36 .1 .19 .2 M.4 -.49 L.55 -.96 M.36 .1 L.8 .34 1 .2 M-.48 -.28 L-.42 -.61 -.66 -.89");
    c.lineJoin = "round";
    for (let i = 0; i < 12; i++) {
      c.save();
      c.rotate(i * TAU / 12);
      const tint = i % 3 === 0 ? p.rock1 : p.rock0;
      paint(c, path("M.1 0 L.74 -.28 1.04 -.27 .98 .29 .64 .16Z"), ramp(c.createLinearGradient(.12, -.14, .97, .18), p.rock1, tint, p.rock2));
      paint(c, path("M.51 -.15 L.94 -.23 .79 -.04Z"), i % 3 ? "#ffc9971f" : "#fc6e432f");
      c.restore();
    }
    c.globalAlpha = .35 + pulse * .19;
    paint(c, lava, null, p.crack, .125);
    c.globalAlpha = 1;
    paint(c, lava, null, p.glow, .06);
    paint(c, lava, null, p.hot, .023);
    arc(c, .96, .65, 4.1, p.glow, .052);
    for (let i = 0; i < 7; i++) {
      c.rotate(2.4);
      disk(c, .7, -.1, .038 + .015 * (i % 3), p.rock2, "#ffd8a138", .017);
    }
    c.restore();
  }

  function wrap(c) {
    const tape = ramp(c.createLinearGradient(0, -32, 4, 28), "#fadba7", "#fff7df", "#cba784");
    paint(c, path("M-58 -21 L-19 -29 -20 27 -55 25Z"), tape);
    paint(c, path("M-58 -17 L-24 -24 M-57 18 L-23 23 M-56 5 L-35 -14"), null, "#99594c", 1.8);
    paint(c, path("M-52 -22 L-47 26 -37 26 -42 -24Z"), "#d32332", "#832632", 1.4);
    paint(c, path("M-49 -17 L-48 -7"), null, "#ffb88a", 2);
  }

  function hand(c, fingers) {
    c.lineCap = "round";
    for (const {x, y, length} of fingers) {
      const d = new Path2D();
      d.moveTo(x - 16, y);
      d.lineTo(length, y);
      paint(c, d, null, "#722333", 18);
      paint(c, d, null, ramp(c.createLinearGradient(0, y - 7, 0, y + 7), "#fff3bf", "#ffbb82", "#e3835c"), 14);
    }
    const palm = c.createRadialGradient(7, -14, 8, 9, -3, 47);
    palm.addColorStop(0, "#ffeaca");
    palm.addColorStop(.72, "#ffcd9f");
    palm.addColorStop(1, "#ffb48100");
    paint(c, path("M-25 -6 Q-20 -40 15 -42 Q39 -44 43 -26 L48 12 Q46 42 9 44 Q-22 41 -25 -6Z"), palm);
    paint(c, path("M31 -27 Q39 -29 46 -26 M35 -9 Q41 -11 51 -9 M35 10 Q42 8 52 10 M30 25 Q38 27 44 26"), null, "#b85e3d", 1.65);
    paint(c, path("M17 -21 Q42 -2 15 23 M-10 -9 Q5 -24 17 -21 M-6 8 Q2 25 15 23"), null, "#a84633", 3);
    paint(c, path("M-20 -11 Q-16 -32 4 -37 M-14 27 Q-3 39 13 39"), null, "#fff3c2", 3);
  }

  function bolt(c, b, drawY) {
    const p = styles.lightning;
    c.save();
    c.translate(b.x, drawY);
    glow(c, b.radius * 2.5, p.edge, .8);
    c.scale(b.radius, b.radius);
    c.rotate(b.spin);
    for (let i = 0; i < 5; i++) {
      c.rotate(TAU / 5);
      c.save();
      c.scale(.95 + .18 * Math.sin(b.spin * 1.7 + i), 1);
      const zap = path("M.88 -.14 L1.48 .13 1.34 -.43 2.32 .16 1.61 -.06 1.81 .55 .92 .11Z");
      paint(c, zap, i % 2 ? "#51fcff" : "#ffef32", "#15489a", .066);
      paint(c, path("M.98 0 L1.66 .32 1.48 -.27 2.12 .05"), null, "#fff", .07);
      c.restore();
    }
    c.restore();
    c.save();
    disk(c, b.x, drawY, b.radius * 1.05, null, "#ffd400", 8);
    ball(c, b.x, drawY, b.radius * 1.05, b.spin, "lightning");
    c.restore();
  }

  function catchFlash(c, e, t) {
    const counter = e.type === "counterCatch";
    const strong = counter || e.type === "catchStrong";
    const size = counter ? 70 + 8 * (e.intensity || 1) : strong ? 56 : 40;
    const r = size * (.52 + t * (1.38 - .55 * t));
    const p = strong ? styles.counter : styles.cyan;
    c.save();
    c.translate(e.x, e.y);
    c.globalAlpha *= 1 - t * t;
    c.scale(r, r);
    glow(c, 1.55, p.edge, .3);
    c.lineCap = "round";
    for (let i = 0; i < 2; i++) {
      c.rotate(Math.PI);
      const a = -.91 + t * .48;
      arc(c, 1, a, 1.04 + t * .28, p.ink, .18 - t * .1);
      arc(c, 1, a, 1.04 + t * .28, p.edge, .128 - t * .09);
      arc(c, .97, a + .07, .74 + t * .28, "#fff", .061 - t * .04);
      if (strong) {
        arc(c, 1.22, -.67 + t, .61 + t, "#fff9ad", .047);
        glint(c, .8, -.83, .38, "#ffd522", -.08);
        glint(c, .8, -.83, .24, "#fff");
      }
      c.save();
      c.translate(.32 + (1 - t) ** 3 * 1.28, 0);
      paint(c, path("M.5 -.39 L.12 0 .5 .39 .36 0Z"), p.light, p.body, .053);
      c.restore();
    }
    for (let i = 0; i < (strong ? 10 : 6); i++) {
      const a = i * TAU / (strong ? 10 : 6) + t * .5;
      const d = 1.23 + (i % 3) * .24 + t * .22;
      glint(c, Math.cos(a) * d, Math.sin(a) * d, .12 + (i % 3) * .1, i % 2 ? "#fff" : "#ffec54", a);
    }
    c.restore();
  }

  // Eject fragments, then let the central flash clear before the outer sparks.
  function burst(c, r, t, p, count) {
    c.save();
    c.scale(r, r);
    glow(c, 1.38, p.edge, .36);
    for (let i = 0; i < count; i++) {
      const k = (i * 13 % 7) / 7;
      c.save();
      c.rotate(i * TAU / count + .13 * k + t * .16);
      c.translate(.26 + t * (.9 + k * .22), 0);
      c.scale((.55 + k * .87) * (1 - t * .78), .49 + k);
      paint(c, path("M0 0 L.25 -.094 1 0 .24 .082Z"), i % 2 ? p.body : p.ink);
      paint(c, path("M.05 0 L.27 -.051 .82 0 .27 .05Z"), i % 3 ? p.light : p.edge);
      if (i % 2) {
        paint(c, path("M1.06 .04 L1.19 -.03 1.32 .04 1.16 .09Z"), p.body);
      }
      c.restore();
    }
    const hot = Math.max(0, 1 - t * 1.8);
    if (hot > 0) {
      c.scale(hot, hot);
      const star = path("M-1.26 -.66 L-.39 -.5 -.45 -1.1 -.06 -.69 .48 -1.54 .53 -.49 1.33 -.29 .78 .16 1.13 .8 .27 .53 -.15 1.3 -.36 .52 -1.33 .87 -.76 .03Z");
      paint(c, star, p.edge, p.body, .12);
      c.scale(.68, .68);
      paint(c, star, "#fffce3");
    }
    c.restore();
  }

  function gear(c, r, teeth, rotation, color, width) {
    c.save();
    c.rotate(rotation);
    c.scale(r, r);
    const rim = new Path2D();
    for (let i = 0; i < teeth * 4; i++) {
      const a = i * TAU / (teeth * 4);
      const d = i % 4 < 2 ? 1.16 : .93;
      rim.lineTo(Math.cos(a) * d, Math.sin(a) * d);
    }
    rim.closePath();
    c.lineJoin = "round";
    paint(c, rim, null, "#0f384c", width * 1.56 / r);
    paint(c, rim, null, color, width / r);
    arc(c, .79, 0, TAU, color, width / r * .64);
    c.restore();
  }

  const hits = {
    counterImpact: "counter", galeCounterImpact: "gale", kiaiImpact: "kiai",
    braveSlashImpact: "braveSlash", gigaBreakImpact: "gigaBreak", fireballImpact: "fireball",
    holyLanceImpact: "holyLance", shiningArrowImpact: "shiningArrow", hundredRushImpact: "hundredRush",
    lunaticMirageImpact: "lunaticMirage", tripleImpact: "triple", bananaImpact: "boomerang",
    shieldImpact: "devilShield", lockRocketImpact: "lockRocket", clockImpact: "clockStop",
    ufoSpinImpact: "ufoSpin", maouImpact: "demon", qigongShotImpact: "hundredRush",
    heroStraightImpact: "braveSlash", witchSparkImpact: "arcanaSphere"
  };

  function impact(c, e, t) {
    const type = hits[e.type];
    const p = styles[type];
    const power = Math.min(2.5, e.intensity || 1);
    const small = e.type === "qigongShotImpact" || e.type === "heroStraightImpact" || e.type === "witchSparkImpact";
    const size = small ? .59 : type === "devilShield" || type === "hundredRush" ? 1.2 : 1;
    const r = (31 + 144 * (1 - (1 - t) ** 1.65)) * size * (.83 + .17 * power);
    c.save();
    c.translate(e.x, e.y);
    c.globalAlpha *= 1 - t * t;
    c.scale(r, r);
    c.lineJoin = "round";
    if (type === "gigaBreak" || type === "demon" || type === "hundredRush" || type === "kiai" || type === "lockRocket" || type === "counter") {
      c.save();
      c.translate(0, .5);
      c.scale(1.28, .31);
      arc(c, 1, 0, TAU, p.edge, .1);
      for (let i = 0; i < 9; i++) {
        c.rotate(TAU / 9);
        paint(c, path("M.5 0 L.86 -.13 1.17 .09 1.33 .06 .87 .12Z"), "#57202e95");
      }
      c.restore();
    }
    if (type === "braveSlash" || type === "gigaBreak" || type === "shiningArrow" || type === "holyLance") {
      const cross = type === "holyLance";
      const arrow = type === "shiningArrow";
      c.save();
      c.rotate(cross || arrow ? 0 : -.74 + t * .3);
      for (let i = 0; i < 2; i++) {
        const cut = path("M-1.74 0 Q-.12 -.28 1.86 0 Q0 .23 -1.74 0Z");
        paint(c, cut, p.edge, p.ink, .04);
        paint(c, path("M-1.61 0 Q-.22 -.19 1.61 0Z"), p.light);
        c.rotate(arrow ? -.34 : Math.PI / 2);
        c.scale(arrow ? .7 : .78, 1);
      }
      c.restore();
    } else if (type === "clockStop") {
      gear(c, 1, 12, t * 4, p.edge, .064);
      gear(c, .58, 9, -t * 5, p.light, .046);
      c.fillStyle = p.edge;
      for (let i = 0; i < 9; i++) {
        c.fillRect(Math.sin(i * 4.2 + t) * 1.16, Math.cos(i * 2.53 + t) * .75, .29, .047);
      }
    } else if (type === "devilShield") {
      c.save();
      c.scale(.86, .86);
      const rim = path("M0 -1.38 Q1.18 -.92 1.07 .12 Q.77 1.04 0 1.51 Q-.77 1.04 -1.07 .12 Q-1.18 -.92 0 -1.38Z");
      paint(c, rim, "#3310575c", p.body, .16);
      paint(c, rim, null, p.light, .063);
      c.restore();
    } else if (type === "ufoSpin" || type === "arcanaSphere" || type === "lunaticMirage") {
      for (let i = 0; i < 3; i++) {
        c.save();
        c.rotate(i * Math.PI / 3 + t * 2);
        c.scale(1.25, .38);
        arc(c, 1, 0, TAU, p.body, .11);
        arc(c, 1, 0, TAU, p.light, .054);
        c.restore();
      }
      if (type === "lunaticMirage") {
        c.save();
        c.translate(.84, -.74);
        c.scale(.009, .009);
        paint(c, path(marks.lunaticMirage), p.light, p.body, 6);
        c.restore();
      }
    } else if (type === "triple" || type === "boomerang" || type === "gale" || type === "fireball") {
      const count = type === "triple" ? 3 : type === "boomerang" ? 2 : 6;
      c.save();
      c.rotate(t * 3);
      for (let i = 0; i < count; i++) {
        c.rotate(TAU / count);
        const color = type === "triple" ? ["#ff514a", "#3ed9ff", "#ffeb3a"][i] : p.edge;
        paint(c, path("M-.39 -1.11 Q1.11 -1.2 1.11 .44 Q.76 -.67 -.39 -1.11Z"), color, p.body, .037);
        glint(c, .58, -.72, .21, p.light);
      }
      c.restore();
    } else if (type === "hundredRush") {
      for (let i = 0; i < 6; i++) {
        c.rotate(TAU / 6);
        c.save();
        c.translate(.76 + (i % 2) * .17, 0);
        c.scale(.0048, .0048);
        paint(c, path(marks.hundredRush), p.light, p.body, 7);
        c.restore();
      }
    } else {
      arc(c, .94, 0, TAU, p.body, .078);
      arc(c, .88, 0, TAU, p.light, .043);
    }
    const powerHit = type === "kiai" || type === "counter";
    const blades = type === "braveSlash" || type === "gigaBreak" || type === "holyLance" || type === "shiningArrow";
    burst(c, powerHit ? 1.02 : blades ? .68 : .76, t, p, powerHit ? 13 : small ? 8 : 9);
    c.restore();
  }

  // Multi-point landings emit many small sparks at once. Leave the landing center visible.
  function fragments(c, t, color) {
    const d = 12 + t * 48;
    for (let i = 0; i < 4; i++) {
      const angle = i * 1.89 + t * .5;
      const x = Math.cos(angle) * d;
      const y = Math.sin(angle) * d * .67 - 78 * t * (1 - t);
      glint(c, x, y, 14 - t * 9, color, angle);
      glint(c, x, y, 8 - t * 5, "#fff5cd", angle);
    }
  }

  function contact(c, e, t) {
    if (e.type === "catch" || e.type === "counterCatch" || e.type === "catchStrong") {
      catchFlash(c, e, t);
      return;
    }
    c.save();
    c.translate(e.x, e.y);
    c.globalAlpha *= 1 - t * t;
    if (e.type === "special" && (e.intensity < .9 || e.color === "#fff06a" || e.color === "#ff9f32")) {
      fragments(c, t, e.color);
    } else if (e.type === "special" || e.type === "hit" || e.type === "boostBurst") {
      const type = e.type;
      const size = type === "boostBurst" ? 96 : type === "special" ? 78 : 60;
      const r = 28 + size * (1 - (1 - t) ** 2);
      const p = type === "hit" ? styles.kiai : type === "boostBurst" ? styles.boost
        : palette("#381332", e.color, e.color, "#fff6e4");
      burst(c, r, t, p, type === "hit" ? 9 : 12);
      arc(c, r * .85, t, 2.46 + t, p.light, 6 - t * 4);
      arc(c, r * .85, 3.3 + t, 5.6 + t, p.edge, 5 - t * 4);
    } else {
      const r = 24 + t * 30;
      c.rotate(t * 2);
      if (e.type === "dodge") c.scale(1.58, .48);
      for (let i = 0; i < 3; i++) {
        c.rotate(TAU / 3);
        arc(c, r, 0, 1.61, e.color, 5 - 3 * t);
        glint(c, r, 0, 10 + t * 4, "#fff");
      }
    }
    c.restore();
  }

  function label(c, e, t) {
    const damage = e.type === "damageNumber";
    const pop = 1 + Math.sin(Math.min(1, t * 4) * Math.PI) * .19;
    c.save();
    // Keep the catch text beside the raised ball and damage above the player name.
    const view = c.getTransform();
    const side = e.x * view.a + view.e < 220 * view.a ? 1 : -1;
    const catchText = e.text === "CATCH" || e.text === "MISS";
    const offset = catchText ? side * 136 : 0;
    c.translate(e.x + offset, e.y - (damage ? 34 + t * 58 : (catchText ? 15 : 0) + t * 34));
    c.scale(pop, pop);
    c.globalAlpha *= 1 - t * t;
    c.lineJoin = "round";
    c.textAlign = "center";
    c.font = damage ? "italic 900 48px Meiryo, sans-serif" : "bold 30px Meiryo, sans-serif";
    c.strokeStyle = "#1b1528";
    c.lineWidth = damage ? 12 : 9;
    c.strokeText(e.text, 0, 3);
    c.strokeText(e.text, 0, 0);
    if (damage) {
      c.lineWidth = 5;
      c.strokeStyle = "#fff9d9";
      c.strokeText(e.text, 0, 0);
    }
    c.fillStyle = e.color;
    c.fillText(e.text, 0, 0);
    c.restore();
  }

  function charge(c, x, y, radius, t, type) {
    const p = type ? styles[type] || styles.kiai : t > .85 ? styles.fireball : styles.gold;
    const phase = performance.now() / 270;
    c.save();
    c.translate(x, y);
    c.scale(radius, type ? radius * .72 : radius);
    c.rotate(phase);
    for (let i = 0; i < 3; i++) {
      c.rotate(TAU / 3);
      arc(c, 1, 0, 1.53 + t * .45, p.ink, .068);
      arc(c, 1, .05, 1.5 + t * .45, p.edge, .044);
      arc(c, .94, .24, 1.28, p.light, .028);
      glint(c, 1, 0, .18, p.light);
    }
    for (let i = 0; i < 12; i++) {
      c.rotate(TAU / 12);
      const d = 1.03 + (1 - (phase * .6 + i * .37) % 1) * .42;
      glint(c, d, 0, .09 + t * .064, i % 2 ? p.body : p.light);
    }
    c.restore();
  }

  return { ball, flight, ribbon, meteor, iron, shield, banana, machine, saucer, wrap, hand, bolt, gear,
    charge, contact, label, burst, styles, hits, impact };
})();
