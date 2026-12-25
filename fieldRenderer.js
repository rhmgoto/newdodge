// The field is painted at native canvas resolution. Only the current arena is cached.
class FieldRenderer {
  constructor(canvas) {
    const load = name => {
      const image = new Image();
      image.src = "assets/courts/" + name + ".webp";
      return image;
    };
    this.panorama = load("arena-panorama");
    this.materials = load("floor-materials");
    this.sky = load("sky-temple");
    this.frieze = load("temple-frieze");
    this.cache = null;
    this.watchContext(canvas);
  }

  watchContext(canvas, field) {
    // A restored canvas is empty, even when its size and the selected arena haven't changed.
    const invalidate = () => {
      if (!field || this.cache === field) this.cache = null;
    };
    canvas.addEventListener("contextlost", invalidate);
    canvas.addEventListener("contextrestored", invalidate);
  }

  layerIsValid(field) {
    const ctx = field.layer.getContext("2d", GAME_CANVAS_OPTIONS);
    // A canvas reset also drops build()'s padding transform. No pixel readback needed.
    return !ctx.isContextLost?.() && ctx.getTransform().e === field.pad;
  }

  prepareSchool(game) {
    // Rasterize while the title is idle. Starting immediately still works via draw().
    const prepare = () => {
      if (!this.cache && game.state === "pressStart" && !game.isOneOnOneMode()) {
        this.cache = this.build(game, game.getFullCourtView(), "school", this.imageState("school"));
      }
    };
    if (!this.panorama.decode || !this.materials.decode) return;
    Promise.all([this.panorama.decode(), this.materials.decode()]).then(() => {
      if (window.requestIdleCallback) window.requestIdleCallback(prepare);
      else window.setTimeout(prepare, 0);
    }, () => {}); // Missing art uses the painted fallback; never block a match.
  }

  ready(image) {
    return image.complete && image.naturalWidth > 0;
  }

  imageState(theme) {
    const backdrop = theme === "sky" ? this.sky : this.panorama;
    return (this.ready(backdrop) ? 1 : 0) + (this.ready(this.materials) ? 2 : 0) +
      (theme === "sky" && this.ready(this.frieze) ? 4 : 0);
  }

  draw(game, view, theme) {
    const ctx = game.context;
    if (ctx.isContextLost?.()) return;
    const state = this.imageState(theme);
    const old = this.cache;
    if (!old || old.theme !== theme || old.state !== state || old.scale !== view.scale ||
        old.x !== view.x || old.y !== view.y || old.offsetX !== view.offsetX || old.offsetY !== view.offsetY ||
        old.w !== game.canvas.width || old.h !== game.canvas.height || !this.layerIsValid(old)) {
      this.cache = this.build(game, view, theme, state);
    }

    // Undo only the camera transform, not the existing screen shake.
    const field = this.cache;
    const t = performance.now() / 1000;
    ctx.save();
    ctx.translate(view.x, view.y);
    ctx.scale(1 / view.scale, 1 / view.scale);
    ctx.translate(-view.offsetX, -view.offsetY);
    ctx.drawImage(field.layer, -field.pad, -field.pad);
    if (theme === "school") this.cheer(ctx, field, t);
    if (theme === "castle") this.firelight(ctx, field, t);
    if (theme === "sky") this.breeze(ctx, field, t);
    ctx.restore();
  }

  surface(width, height) {
    const layer = document.createElement("canvas");
    layer.width = width;
    layer.height = height;
    return layer;
  }

  build(game, view, theme, state) {
    const c = game.getActiveCourt();
    const w = game.canvas.width, h = game.canvas.height;
    const pad = 32; // Includes the largest impact shake.
    const layer = this.surface(w + pad * 2, h + pad * 2);
    const ctx = layer.getContext("2d", GAME_CANVAS_OPTIONS);
    ctx.translate(pad, pad);
    ctx.imageSmoothingQuality = "medium";

    const sx = x => (x - view.x) * view.scale + view.offsetX;
    const sy = y => (y - view.y) * view.scale + view.offsetY;
    const back = c.y + 96, front = c.y + c.h - 38;
    const project = (x, y) => sx(game.projectCourtX(x, y));
    const top = sy(back), bottom = sy(front);
    const tl = project(c.x, back), tr = project(c.x + c.w, back);
    const bl = project(c.x, front), br = project(c.x + c.w, front);
    const mid = sx(c.centerX);
    const edge = theme === "sky" ? top : Math.floor(sy(game.areas.leftTopOut.y)) - 4;
    // Interpolate only the decorative paving. Bounds and lines use the game's projection.
    const grid = (u, v) => {
      const left = tl + (bl - tl) * v, right = tr + (br - tr) * v;
      return [left + (right - left) * u, top + (bottom - top) * v];
    };
    let seed = 42835;
    const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
    const field = { ...view, theme, state, layer, pad, w, h, edge, top, bottom, tl, tr, bl, br,
      mid, grid, random, project, back, front, c };
    if (theme === "sky") {
      this.heavens(ctx, field);
      this.palaceBase(ctx, field);
      this.paving(ctx, field);
    } else {
      this.gallery(ctx, field);
      if (theme === "school") this.sand(ctx, field);
      else this.paving(ctx, field);
    }
    this.markings(ctx, field);
    this.watchContext(layer, field);
    return field;
  }

  gradient(ctx, x1, y1, x2, y2, colors) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }

  wash(ctx, x, y, rx, ry, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }

  polygon(ctx, points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  line(ctx, x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  diamond(ctx, x, y, w, h, fill, edge) {
    this.polygon(ctx, [[x-w,y],[x,y-h],[x+w,y],[x,y+h]], fill, edge);
  }

  markings(ctx, f) {
    const { theme, tl, tr, bl, br, top, bottom, mid, scale, random } = f;
    const outline = () => {
      this.line(ctx, tl, top, tr, top);
      this.line(ctx, tr, top, br, bottom);
      this.line(ctx, br, bottom, bl, bottom);
      this.line(ctx, bl, bottom, tl, top);
    };
    ctx.save();
    if (theme === "school") {
      const lime = this.surface(64, 64);
      const dust = lime.getContext("2d", GAME_CANVAS_OPTIONS);
      dust.fillStyle = "#fffef2";
      dust.fillRect(0, 0, 64, 64);
      for (let i = 0; i < 800; i++) {
        dust.fillStyle = i % 8 ? "#d5a46542" : "#9c643c80";
        dust.fillRect(random() * 64, random() * 64, 0.4 + random() * 1.4, 0.9);
      }
      ctx.shadowColor = "#844111a8";
      ctx.shadowBlur = 2;
      ctx.strokeStyle = ctx.createPattern(lime, "repeat");
      ctx.lineWidth = 7 * scale;
      outline();
      this.line(ctx, mid, top, mid, bottom);
      ctx.shadowBlur = 0;
      ctx.lineWidth = 5 * scale;
      this.line(ctx, tl, top, tr, top);
      this.line(ctx, bl, bottom, br, bottom);
    } else if (theme === "castle") {
      ctx.shadowBlur = 6;
      ctx.shadowColor = "#ff952b";
      ctx.strokeStyle = "#ffe29b";
      ctx.lineWidth = 7 * scale;
      outline();
      ctx.shadowColor = "#ff4561";
      ctx.strokeStyle = "#ffc66d";
      ctx.lineWidth = 8 * scale;
      this.line(ctx, mid, top, mid, bottom);
      ctx.strokeStyle = "#ff395a99";
      ctx.lineWidth = 3 * scale;
      for (const x of [f.c.centerX - 14, f.c.centerX + 14]) {
        this.line(ctx, f.project(x, f.back), top, f.project(x, f.front), bottom);
      }
    } else {
      ctx.shadowBlur = 5;
      ctx.shadowColor = "#183869";
      ctx.strokeStyle = "#31d8fb";
      ctx.lineWidth = 10 * scale;
      outline();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#fff9cf";
      ctx.lineWidth = 4 * scale;
      outline();
      ctx.strokeStyle = "#b58036";
      ctx.lineWidth = 5 * scale;
      this.line(ctx, mid, top, mid, bottom);
    }
    ctx.restore();
  }

  // The art stops before the back outfield. Its bleachers and walls never define play areas.
  gallery(ctx, f) {
    const { pad, w, edge, random } = f;
    const art = this.panorama;
    const width = w + pad * 2;
    if (f.theme === "castle") {
      ctx.fillStyle = this.gradient(ctx, 0, -pad, 0, edge, ["#180f26", "#561f3c", "#33182a"]);
      ctx.fillRect(-pad, -pad, width, edge + pad + 2);
      const center = w / 2;
      if (this.ready(art)) {
        // Keep the throne crest and the torches below the HUD and above the outfield.
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.translate(center, 0);
          ctx.scale(side, 1);
          ctx.drawImage(art, 912, 447, 862, 415, 0, -5, 300, edge);
          ctx.drawImage(art, 0, 447, 466, 415, 295, -5, 153, edge);
          ctx.drawImage(art, 0, 447, 460, 415, 447, -5, 99, edge);
          ctx.drawImage(art, 0, 447, 467, 415, 544, -5, 212, edge);
          ctx.restore();
        }
        ctx.drawImage(art, 626, 463, 522, 368, center-55, 41, 110, edge-45);
        for (const x of [center - 393, center + 393]) {
          ctx.drawImage(art, 633, 581, 92, 169, x-14, edge-51, 28, 44);
        }
        ctx.drawImage(art, 0, 861, 1774, 25, -pad, edge-6, width, 7);
        ctx.fillStyle = "#2b103724";
        ctx.fillRect(-pad, -9, width, edge + 10);
      }
      f.torches = [center - 44, center + 44, center - 393, center + 393];
      f.smoke = this.surface(50, 50);
      this.wash(f.smoke.getContext("2d", GAME_CANVAS_OPTIONS), 25, 25, 25, 25, "#d1b5c7");
      f.glow = this.surface(120, 110);
      this.wash(f.glow.getContext("2d", GAME_CANVAS_OPTIONS), 60, 55, 60, 55, "#ff6505a8");
      f.sparks = Array.from({ length: 46 }, () =>
        ({ x: random() * w, y: random(), phase: random() * 6.28, speed: 0.12 + random() * 0.3 }));
      return;
    }

    f.fans = [];
    f.flags = [];
    f.leaves = [];
    const split = edge - 56;
    ctx.fillStyle = this.gradient(ctx, 0, -pad, 0, edge, ["#1b8ad8", "#b3e7ff", "#5e9851"]);
    ctx.fillRect(-pad, -pad, width, edge + pad + 2);
    // Blue supporters on the left, red on the right, one pair of team benches.
    const stand = (x, width, start, end) => {
      const size = end - start;
      const screenX = u => x + (u-start) * width / size;
      if (this.ready(art)) {
        ctx.drawImage(art, start, 208, size, 201, x, split, width, 56);
        for (const u of [52,126,433,496,604,684,740,836,946,1041,1132,1254,1330,1682]) {
          if (u < start || u > end) continue;
          f.fans.push({ x:screenX(u), y:split + 17 + random() * 3,
            speed:0.55 + random(), phase:random() * 9, side:random() > 0.5 ? 1 : -1,
            color:u < 885 ? "#2288ed" : "#f14e45" });
        }
      }
      for (const u of [435,762,1215,1347]) {
        if (u >= start && u <= end) {
          f.flags.push({ x:screenX(u), phase:random() * 6, color:u < 885 ? "#0486eb" : "#f93742" });
        }
      }
    };
    if (this.ready(art)) {
      for (let i=0; i<2; i++) {
        const x = -pad + i * width/2;
        ctx.save();
        ctx.translate(x + (i ? width/2 : 0), 0);
        ctx.scale(i ? -1 : 1, 1);
        ctx.drawImage(art, 1, 1, 1772, 207, 0, -4, width/2, split+5);
        ctx.restore();
        for (const u of [109,401,723,1391]) {
          f.leaves.push({ x:x + width/2*(i ? 1-u/1774 : u/1774), u, flip:i, phase:random() * 6.28 });
        }
      }
    }
    const wing = 354;
    stand(-pad, 181+pad, 403, 856);
    stand(181, wing-181, 404, 856);
    stand(wing, w - 2*wing, 1, 1773);
    stand(w-wing, wing-181, 921, 1385);
    stand(w-181, 181+pad, 921, 1385);
    if (this.ready(art)) {
      for (const x of [181, wing, w-wing, w-181]) {
        ctx.drawImage(art, 885, 241, 42, 88, x-7, split+8, 14, 25);
        ctx.drawImage(art, 843, 335, 27, 74, x-5, edge-21, 10, 21);
      }
    }
    ctx.fillStyle = this.gradient(ctx, 0, split, 0, edge, ["#346fa21f", "#fff8d514", "#6f362819"]);
    ctx.fillRect(-pad, split, width, 56);
    f.cloud = this.cloud(art, 531, 2, 120, 57);
  }

  sand(ctx, f) {
    const { edge, pad, w, h, random, grid } = f;
    const width = w + pad * 2, height = h + pad - edge;
    ctx.fillStyle = "#ecbb74";
    ctx.fillRect(-pad, edge, width, height);
    if (this.ready(this.materials)) {
      ctx.drawImage(this.materials, 0, 2, 1536, 336, -pad, edge, width, height);
    }
    ctx.fillStyle = this.gradient(ctx, 0, edge, 0, h, ["#ffd87520","#ffdf9761","#ffe5ac61","#de964538"]);
    ctx.fillRect(-pad, edge, width, height);
    this.wash(ctx, 405, 303, 825, 354, "#fff8bb47");
    ctx.fillStyle = this.gradient(ctx, -pad, 0, w + pad, 0, ["#78361048","#ab532000","#ac652300","#95421400","#74350d55"]);
    ctx.fillRect(-pad, edge, width, height);
    for (let i = 0; i < 2; i++) {
      this.polygon(ctx, [grid(i/2,0),grid((i+1)/2,0),grid((i+1)/2,1),grid(i/2,1)],
        i ? "#f45a3310" : "#5f9cde10");
    }
    // Worn running lanes: scuffs, displaced dust and interrupted shoe treads.
    const wear = this.surface(150, 42);
    this.wash(wear.getContext("2d", GAME_CANVAS_OPTIONS), 75, 21, 75, 21, "#b0642b21");
    for (let i = 0; i < 54; i++) {
      const [x, y] = grid((i % 2 ? 0.23 : 0.77) + (random() - 0.5) * 0.55, random());
      const rx = 38 + random() * 86, ry = 9 + random() * 26;
      ctx.drawImage(wear, x - rx, y - ry, 2 * rx, 2 * ry);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(random() * 1.3 - 0.65);
      ctx.scale(1, 0.63);
      const length = 15 + random() * 65;
      for (let j = 0; j < 6; j++) {
        const dy = random() * 9;
        ctx.strokeStyle = j % 2 ? "#9d532516" : "#fff4c82a";
        ctx.lineWidth = random() + 0.5;
        ctx.beginPath();
        ctx.moveTo(random() * 12, dy);
        ctx.quadraticCurveTo(length * 0.55, dy + 5, length - random() * 9, dy - 3);
        ctx.stroke();
      }
      if (i % 3 === 0) {
        ctx.fillStyle = "#8b4a251d";
        for (let j = 0; j < 4; j++) {
          const offset = j * 18, y = j % 2 ? 18 : 0;
          ctx.beginPath();
          ctx.ellipse(offset, y, 5.7, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillRect(offset - 11, y - 3, 4, 6);
        }
      }
      ctx.restore();
    }
    const grain = this.surface(193, 149);
    const specks = grain.getContext("2d", GAME_CANVAS_OPTIONS);
    for (let i = 0; i < 470; i++) {
      specks.fillStyle = i % 2 ? "#fff5ba65" : "#7e401c33";
      specks.fillRect(random() * grain.width, random() * grain.height, 0.45 + random() * 1.25, 0.85);
    }
    ctx.fillStyle = ctx.createPattern(grain, "repeat");
    ctx.fillRect(-pad, edge, width, height);
    ctx.fillStyle = this.gradient(ctx, 0, edge, 0, edge + 25, ["#52251491","#963c110f","#9c531800"]);
    ctx.fillRect(-pad, edge, width, 25);
    // Soft leaf shadows from the trees beyond the sidelines.
    const shadow = this.surface(80, 44);
    this.wash(shadow.getContext("2d", GAME_CANVAS_OPTIONS), 40, 22, 40, 22, "#4b392419");
    for (const side of [0, w]) {
      for (let i = 0; i < 130; i++) {
        const y = random() * h;
        const x = side + (side ? -1 : 1) * (random() * (64 + Math.cos(y / 44) * 38) - 30);
        const rx = 14 + random() * 33, ry = 7 + random() * 17;
        ctx.drawImage(shadow, x - rx, edge + y - ry, 2 * rx, 2 * ry);
      }
    }
  }

  paving(ctx, f) {
    const { edge, top, bottom, mid, grid, w, h, pad, random } = f;
    const sky = f.theme === "sky";
    ctx.save();
    if (sky) {
      this.polygon(ctx, [grid(0,0),grid(1,0),grid(1,1),grid(0,1)]);
      ctx.clip();
    } else {
      ctx.beginPath();
      ctx.rect(-pad, edge, w + pad * 2, h + pad - edge);
      ctx.clip();
    }
    ctx.fillStyle = sky ? "#e7f0ff" : "#453554";
    ctx.fillRect(-pad, edge, w + pad * 2, h);
    if (this.ready(this.materials)) {
      ctx.drawImage(this.materials, 0, sky ? 687 : 345, 1536, 333, -pad, edge, w + pad * 2,
        sky ? bottom - top : h + pad - edge);
    }

    const n = sky ? 10 : 9, rows = sky ? 4 : 8;
    for (let j = sky ? 0 : -2; j < rows + (sky ? 0 : 2); j++) {
      const y = j / rows, next = (j+1) / rows;
      for (let i = sky ? 0 : -5; i < n + (sky ? 0 : 5); i++) {
        const u = i / n, right = (i+1) / n;
        const a = grid(u,y), b = grid(right,y), c = grid(right,next), d = grid(u,next);
        const tint = random();
        const color = sky ? (tint < 0.45 ? "#8bbbee29" : "#fffdf446")
          : (tint < 0.45 ? "#afa3ea1a" : tint < 0.65 ? "#180f273b" : "#edbdc00e");
        this.polygon(ctx, [a,b,c,d], color, sky ? "#798bab73" : "#170d24bf", 2);
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = sky ? "#ffffff" : "#d9baff38";
        this.line(ctx,a[0]+1,a[1]+1.8,b[0]-2,b[1]+1.8);
        this.line(ctx,a[0]+2,a[1]+1,d[0]+2,d[1]-1);
        ctx.strokeStyle = sky ? "#647bb225" : "#190f294d";
        this.line(ctx,d[0]+1,d[1]-1.5,c[0]-2,c[1]-1.5);
        if (!sky && random() < 0.21) {
          const dir = i < n/2 ? 1 : -1;
          ctx.beginPath();
          ctx.moveTo(...a);
          ctx.lineTo(a[0]+dir*16,a[1]+8);
          ctx.lineTo(a[0]+dir*12,a[1]+13);
          ctx.lineTo(a[0]+dir*38,a[1]+27);
          ctx.strokeStyle = "#140d2180";
          ctx.stroke();
        }
      }
    }

    if (sky) {
      ctx.fillStyle = this.gradient(ctx, 0, top, 0, bottom, ["#71bfff45","#fffdec12","#82a6ec59"]);
      ctx.fillRect(0,top,w,bottom-top);
      this.wash(ctx,400,top+18,650,124,"#fffbd7a1");
      for (const i of [0,1]) {
        const u = i ? 1 : 0, end = i ? 0.982 : 0.018;
        this.polygon(ctx,[grid(u,0),grid(end,0),grid(end,1),grid(u,1)],"#4ea6c6aa","#b8853e",1.6);
        const v = i ? 1 : 0, y = i ? 0.943 : 0.057;
        this.polygon(ctx,[grid(0,v),grid(1,v),grid(1,y),grid(0,y)],"#398bb1ad","#b8853e",1.6);
        for (let k = 1; k <= 19; k++) {
          const [x,dy] = grid(k/20,(y+v)*0.5);
          this.diamond(ctx,x,dy,10,2.8,"#ffe397");
        }
        for (let k = 1; k < 7; k++) {
          const [x,dy] = grid((u+end)*0.5,k/7);
          this.diamond(ctx,x,dy,5.5,6.5,"#ffefab");
        }
      }
    } else {
      ctx.fillStyle = this.gradient(ctx, 0,edge,0,h,["#a82e3040","#8870b14d","#ab9edf5e","#877db54a","#3118343d"]);
      ctx.fillRect(-pad,edge,w+pad*2,h);
      this.polygon(ctx, [grid(0,0),grid(1,0),grid(1,1),grid(0,1)], "#b59bce24");
      this.wash(ctx, mid, top+250, 630, 315, "#bca5f333");
      for (const x of [0,w]) this.wash(ctx,x,top,175,675,"#ff502444");
      for (let i = 0; i < 12; i++) {
        this.wash(ctx, i*w/11,edge,65+random()*64,65+random()*165,"#f83c163d");
      }
      for (let j = 0; j < 9; j++) {
        for (const u of [-0.04,1.04]) {
          const [x,y] = grid(u,j/8);
          this.diamond(ctx,x,y,13,8,"#281534ac","#e5a856ad");
          this.diamond(ctx,x,y,6,4,"#cf9051a8");
        }
      }
      for (const u of [0,1]) {
        const end = u ? 0.94 : 0.06;
        for (const v of [0,1]) {
          const y = v ? 0.93 : 0.07;
          this.polygon(ctx,[grid(u,v),grid(end,v),grid((u+end)*0.5,(v+y)*0.5),grid(u,y)],"#d38b334d","#ffc663b0");
        }
      }
    }
    this.seal(ctx, mid, (top+bottom)/2, sky);
    ctx.restore();
  }

  seal(ctx, x, y, sky) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(1,sky ? 0.37 : 0.51);
    ctx.globalAlpha = sky ? 0.55 : 0.34;
    ctx.strokeStyle = sky ? "#b88a37" : "#f2b4ff";
    for (const r of [44,99,112,116]) {
      ctx.beginPath();
      ctx.lineWidth = r === 99 ? 4 : 2;
      ctx.arc(0,0,r,0,Math.PI*2);
      ctx.stroke();
    }
    for (let k=0;k<24;k++) {
      ctx.rotate(Math.PI/12);
      this.diamond(ctx,0,106,4,4,sky ? "#357caa" : "#ffca59");
      if (k%3 === 0) {
        this.polygon(ctx,[[0,96],[18,38],[0,14],[-18,38]], sky ? "#54b8d344" : "#8f61ff59", ctx.strokeStyle, 2);
        this.line(ctx,0,90,0,22);
      }
    }
    ctx.restore();
  }

  palaceBase(ctx, f) {
    const { bl, br, bottom, mid, scale } = f;
    const depth = 182 * scale, inset = 92 * scale;
    const left = bl + inset, right = br - inset;
    const width = br - bl;
    this.wash(ctx,mid,bottom+depth,width*0.55,85,"#072e7980");
    ctx.save();
    const marble = this.gradient(ctx,0,bottom,0,bottom+depth,
      ["#fff9dd","#699acb","#d5e6f9","#90abd6","#354b88","#193463"]);
    this.polygon(ctx,[[bl,bottom],[br,bottom],[right,bottom+depth],[left,bottom+depth]],marble,"#3d6494",1.4);
    ctx.clip();
    if (this.ready(this.frieze)) {
      const span = width / 5;
      for (let i=0;i<5;i++) {
        ctx.drawImage(this.frieze,bl+i*span,bottom,span+0.5,depth);
      }
      ctx.fillStyle = this.gradient(ctx,0,bottom,0,bottom+depth,["#104782ac","#559bdb36","#062e6f3f","#052664b0"]);
      ctx.fillRect(bl,bottom,width,depth);
      this.wash(ctx,mid,bottom+depth/2,164,65,"#fff8cf3d");
      for (const x of [mid-span*2,mid-span,mid,mid+span,mid+span*2]) {
        this.wash(ctx,x,bottom+depth/2,28,28,"#53eaff63");
      }
    }
    ctx.restore();
  }

  cheer(ctx, f, t) {
    const base = f.edge - 56;
    if (this.ready(this.panorama)) {
      for (const leaf of f.leaves) {
        const drift = Math.sin(t * 1.3 + leaf.phase) * 0.75;
        ctx.save();
        ctx.translate(leaf.x + drift, base * 0.6 - 1);
        if (leaf.flip) ctx.scale(-1, 1);
        ctx.drawImage(this.panorama, leaf.u - 26, 125, 52, 55, -11, 0, 22, base * 0.30);
        ctx.restore();
      }
      ctx.globalAlpha = 0.38;
      for (let i=0;i<3;i++) {
        ctx.drawImage(f.cloud,(i*473+60+t*3)%1590-150,1,120,21);
      }
      ctx.globalAlpha = 1;
    }
    ctx.lineCap = "round";
    for (const fan of f.fans) {
      const a = t * fan.speed + fan.phase;
      const wave = Math.max(0, Math.sin(a) - 0.53) * 2.1;
      if (wave < 0.05) continue;
      const x = fan.x + fan.side * (4 + Math.sin(a * 11) * 2);
      const y = fan.y - wave * 8;
      ctx.strokeStyle = fan.color;
      ctx.lineWidth = 2.5;
      this.line(ctx, fan.x, fan.y, x, y);
      ctx.strokeStyle = "#ffdebf";
      ctx.lineWidth = 2.4;
      this.line(ctx, x, y, x + fan.side, y - 1);
    }
    for (const flag of f.flags) {
      const x = flag.x, y = base - 3;
      const wave = Math.sin(t*3 + flag.phase) * 1.6;
      ctx.strokeStyle = "#fff4d9";
      ctx.lineWidth = 1;
      this.line(ctx,x,base+9,x,y);
      ctx.fillStyle = flag.color;
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.bezierCurveTo(x+4,y-2,x+7,y+wave,x+12,y-wave);
      ctx.lineTo(x+12,y+7-wave);
      ctx.bezierCurveTo(x+7,y+7+wave,x+4,y+5,x,y+7);
      ctx.fill();
      ctx.strokeStyle = "#fff9";
      this.line(ctx,x+2,y+2,x+9,y+2+wave/2);
    }
  }

  firelight(ctx, f, t) {
    const { edge } = f;
    ctx.globalCompositeOperation = "lighter";
    if (this.ready(this.panorama)) {
      ctx.globalAlpha = 0.26 + Math.sin(t * 2.4) * 0.07;
      const x = (t * 9) % 420;
      for (let i=-1;i<4;i++) {
        ctx.drawImage(this.panorama, 0, 866, 1774, 19, i*420+x,edge-4,420,4);
      }
    }
    for (const x of f.torches) {
      const a = t * 7 + x;
      const y = edge - 21;
      const flicker = Math.sin(a) * 0.13 + Math.sin(a * 2.4) * 0.09;
      ctx.globalAlpha = 0.52 + flicker;
      ctx.drawImage(f.glow,x-60,y-67);
      ctx.globalAlpha = 0.2 + flicker * 0.35;
      ctx.drawImage(f.glow,x-78,edge-39,156,85);
      for (let i=0;i<3;i++) {
        const height = (23 - i*5) * (1+flicker);
        const width = 7 - 2*i;
        const sway = Math.sin(a * 1.13 + i) * 5;
        ctx.globalAlpha = 0.67;
        ctx.fillStyle = i === 0 ? "#e34911" : i === 1 ? "#ffa11a" : "#ffeb92";
        ctx.beginPath();
        ctx.moveTo(x-width,y);
        ctx.bezierCurveTo(x-width*1.4,y-height*0.62,x+5+sway,y-height*0.52,x+sway,y-height);
        ctx.bezierCurveTo(x+sway+1,y-height*0.48,x+width*1.4,y-height*0.5,x+width,y);
        ctx.quadraticCurveTo(x,y+4,x-width,y);
        ctx.fill();
      }
      for (let i=0;i<3;i++) {
        const a = (i/3 + t*0.28) % 1;
        ctx.globalAlpha = 0.1 * (1-a);
        ctx.drawImage(f.smoke, x-15+a*17, y-30-32*a, 34+a*12, 24+a*14);
      }
    }
    ctx.fillStyle = "#ff9e42";
    for (const p of f.sparks) {
      const k = (p.y+t*p.speed)%1;
      ctx.globalAlpha = 0.78*(1-k);
      ctx.fillRect(p.x+Math.sin(k*8+p.phase)*7,edge-k*74,1.3,2);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  // Feather actual painted cloud banks once, then slide the cached sprites independently.
  cloud(image, x, y, w, h) {
    const sprite = this.surface(w,h);
    const ctx = sprite.getContext("2d", GAME_CANVAS_OPTIONS);
    if (!this.ready(image)) return sprite;
    ctx.drawImage(image,x,y,w,h,0,0,w,h);
    ctx.globalCompositeOperation = "destination-in";
    ctx.translate(w/2,h/2);
    ctx.scale(w/2,h/2);
    const mask = ctx.createRadialGradient(0,0,0,0,0,1);
    mask.addColorStop(0,"#fff");
    mask.addColorStop(0.54,"#ffffffed");
    mask.addColorStop(1,"#ffffff00");
    ctx.fillStyle = mask;
    ctx.fillRect(-1,-1,2,2);
    return sprite;
  }

  heavens(ctx, f) {
    const { w, h, pad, random } = f;
    ctx.fillStyle = this.gradient(ctx,0,0,0,h,["#1576cd","#92ddff","#438ad9","#16367c"]);
    ctx.fillRect(-pad,-pad,w+2*pad,h+2*pad);
    if (this.ready(this.sky)) {
      ctx.drawImage(this.sky,-pad,-pad,w+pad*2,h+pad*2);
    }
    f.high = this.cloud(this.sky, 695, 189, 428, 200);
    f.far = this.cloud(this.sky, 646, 384, 335, 112);
    f.low = this.cloud(this.sky, 0, 570, 550, 315);
    f.rays = this.surface(960, Math.floor(f.top) - 2);
    const sun = f.rays.getContext("2d", GAME_CANVAS_OPTIONS);
    sun.fillStyle = this.gradient(sun,0,0,475,380,["#fffede94","#fffcdc3a","#fffdee00"]);
    for (let i=0;i<7;i++) {
      const a = i*95 + random()*44;
      this.polygon(sun,[[a-195,0],[a-160,0],[a+472,380],[a+310,380]],sun.fillStyle);
    }
    f.motes = Array.from({length:33},()=>({
      x:random()*w, y:random(), speed:0.018+random()*0.028, phase:random()*6.28
    }));
  }

  breeze(ctx, f, t) {
    ctx.globalAlpha = 0.35;
    ctx.drawImage(f.high,620+Math.sin(t/28)*130,117,390,164);
    ctx.globalAlpha = 0.62;
    ctx.drawImage(f.far,(t*5+700)%1920-430,239,420,114);
    ctx.drawImage(f.far,(t*5+1400)%1920-430,280,307,81);
    ctx.globalAlpha = 0.84;
    ctx.drawImage(f.low,(t*12+540)%2010-560,597,552,248);
    ctx.drawImage(f.low,(t*9+1730)%2140-640,596,640,312);
    ctx.globalAlpha = 0.3 + Math.sin(t*0.43)*0.11;
    ctx.drawImage(f.rays,Math.sin(t/7)*25,0);
    ctx.globalAlpha = 0.76;
    ctx.strokeStyle = "#265284";
    ctx.lineCap = "round";
    for (let i=0;i<6;i++) {
      const x = (t*19+850)%1830-150-i*23;
      const y = 166+Math.sin(t*0.52+i)*5+Math.sin(i*2.1)*15;
      const wing = 3 + Math.sin(t*4.5+i*1.7)*3;
      ctx.lineWidth = i%2 === 0 ? 1.7 : 1.2;
      ctx.beginPath();
      ctx.moveTo(x-7,y-wing);
      ctx.quadraticCurveTo(x-2,y-wing,x,y+1);
      ctx.quadraticCurveTo(x+2,y-wing,x+7,y-wing);
      ctx.stroke();
    }
    ctx.fillStyle = "#fffad7";
    for (const p of f.motes) {
      const dy = (p.y+t*p.speed)%1;
      const x = p.x+Math.sin(p.phase+t*0.6)*12, y = 336-dy*265;
      ctx.globalAlpha = Math.sin(dy*Math.PI)*(0.5+0.32*Math.sin(t+p.phase));
      ctx.fillRect(x,y-2,1,5);
      ctx.fillRect(x-2,y,5,1);
    }
  }
}
