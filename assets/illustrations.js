// Tranh phố ở đầu trang và hình minh họa cho từng dự án (SVG).

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const range = (n) => Array.from({ length: n }, (_, i) => i);
const rect = (x, y, w, h, fill, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;

const drawStreet = (() => {
  const GROUND = 592, SHOP = 112, FLOOR = 88, INK = "#12332f";

  // Lan can sắt
  const rail = (x, y, w, h, color = INK) =>
    `<path d="${range(Math.floor(w / 9) + 1).map((i) => `M${x + (i * w) / Math.floor(w / 9)} ${y}v${h}`).join("")}M${x} ${y}h${w}M${x} ${y + h * 0.4}h${w}" stroke="${color}" stroke-width="2.2" fill="none"/>`;

  const plant = (x, y, s = 1) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0h18l-3 14h-12z" fill="#c4502f"/><path d="M0 2C-20-6-18-24-12-26-8-18-4-12 0-4 0-20 4-32 10-34 14-22 8-10 2 0 10-10 18-14 22-12 20-2 10 2 0 2" fill="var(--leaf-lit)"/></g>`;

  const windows = {
    shutter(cx, y, trim, lit) {
      const leaf = (x) => rect(x, y + 14, 17, 54, trim) + `<path d="${range(6).map((i) => `M${x + 3} ${y + 21 + i * 8}h11`).join("")}" stroke="#000" stroke-opacity=".28" stroke-width="2.5"/>`;
      return rect(cx - 18, y + 14, 36, 54, "var(--pane)", `class="pane ${lit}"`) +
        `<path d="M${cx} ${y + 14}v54M${cx - 18} ${y + 34}h36" stroke="#fff" stroke-width="2.5" stroke-opacity=".85"/>` +
        leaf(cx - 37) + leaf(cx + 20) + rect(cx - 41, y + 68, 82, 6, "#fff", 'opacity=".85"');
    },
    arch(cx, y, trim, lit) {
      return `<path d="M${cx - 27} ${y + 74}V${y + 36}a27 27 0 0 1 54 0v38z" fill="${trim}"/><path class="pane ${lit}" d="M${cx - 21} ${y + 70}V${y + 36}a21 21 0 0 1 42 0v34z"/>` +
        `<path d="M${cx} ${y + 15}v55M${cx - 21} ${y + 38}h42" stroke="${trim}" stroke-width="3"/>`;
    },
    grid(cx, y, trim, lit) {
      return rect(cx - 34, y + 14, 68, 54, "#fff") + range(3).map((i) => rect(cx - 30 + i * 21, y + 18, 18, 46, "var(--pane)", `class="pane ${lit}"`)).join("") +
        `<path d="M${cx - 42} ${y + 14}h84l-8-9h-68z" fill="${trim}"/>`;
    },
    balcony(cx, y, trim, lit) {
      return rect(cx - 25, y + 10, 50, 78, trim) + rect(cx - 20, y + 15, 18, 73, "var(--pane)", `class="pane ${lit}"`) + rect(cx + 2, y + 15, 18, 73, "var(--pane)", `class="pane ${lit}"`) +
        rail(cx - 46, y + 52, 92, 32) + rect(cx - 52, y + 83, 104, 8, "#fff") + rect(cx - 52, y + 91, 104, 4, "#000", 'opacity=".16"') + plant(cx + 36, y + 69, 0.75);
    },
    // Ô cửa có người đang ngồi code
    desk(cx, y) {
      return rect(cx - 47, y + 8, 94, 68, "#fff") + rect(cx - 42, y + 13, 84, 58, "var(--lamp)") +
        `<path d="M${cx - 42} ${y + 13}h15l-5 34h-10z" fill="#e4402b"/>` +
        `<path d="M${cx - 16} ${y + 71}c0-20 8-25 20-25s20 5 20 25z" fill="#12625a"/><path d="M${cx - 1} ${y + 40}h10v9a5 5 0 0 1-10 0z" fill="#d99a6c"/>` +
        `<circle cx="${cx + 4}" cy="${y + 32}" r="11" fill="#eab186"/><path d="M${cx - 8} ${y + 33}c-3-17 26-19 24-1-5-1-8-4-9-7-4 4-9 4-13 4z" fill="#1c1a1a"/>` +
        rect(cx - 14, y + 53, 36, 18, "#dfe8e6", 'rx="2"') + `<circle cx="${cx + 4}" cy="${y + 62}" r="2.5" fill="#8ba19d"/>` + rect(cx - 47, y + 70, 94, 7, "#fff");
    },
  };

  const tops = {
    roof: (x, w, y) => `<path d="M${x - 10} ${y + 4}l22-42h${w - 24}l22 42z" fill="#c4502f"/><path d="${range(Math.floor(w / 14)).map((i) => `M${x + 16 + i * 13} ${y - 36}l${(i * 13 - w / 2) * 0.16} 38`).join("")}" stroke="#8f3219" stroke-width="2" fill="none"/>` + rect(x - 10, y + 2, w + 20, 6, "#8f3219"),
    gable: (x, w, y) => `${["var(--w)", "var(--dusk)"].map((c) => `<path d="M${x - 5} ${y}V${y - 16}h16c10 0 14-22 ${w / 2 - 11}-30 ${w / 2 - 25} 8 ${w / 2 - 21} 30 ${w / 2 - 11} 30h16v16z" fill="${c}"/>`).join("")}<path d="M${x + w / 2} ${y - 46}c${w / 2 - 25} 8 ${w / 2 - 21} 30 ${w / 2 - 11} 30h16v16h-${w * 0.2}z" fill="#000" opacity=".12"/><circle cx="${x + w / 2}" cy="${y - 20}" r="9" fill="#fff"/>` + rect(x - 8, y - 4, w + 16, 8, "#fff"),
    tank: (x, w, y) => `<path d="M${x + w * 0.52} ${y - 8}v-22M${x + w * 0.86} ${y - 8}v-22" stroke="${INK}" stroke-width="5"/>` + rect(x + w * 0.46, y - 62, w * 0.46, 34, "#cfdcdd", 'rx="12"') + rect(x + w * 0.46, y - 42, w * 0.46, 14, "#8fa5a8", 'rx="7"') + rect(x + w * 0.5, y - 57, w * 0.36, 5, "#fff", 'rx="2.5"') + rail(x + 2, y - 26, w - 4, 24) + rect(x - 6, y - 5, w + 12, 9, "#fff"),
    terrace: (x, w, y) => plant(x + 22, y - 16, 1.1) + plant(x + 52, y - 16, 0.9) + `<path d="M${x + w * 0.5} ${y - 4}v-48h${w * 0.4}v48" stroke="${INK}" stroke-width="3" fill="none"/><path d="M${x + w * 0.56} ${y - 51}h17l3 22h-23zM${x + w * 0.72} ${y - 51}h16v28h-16z" fill="#fff"/><path d="M${x + w * 0.72} ${y - 43}h16v5h-16z" fill="#e4402b"/>` + rail(x + 2, y - 26, w - 4, 24) + rect(x - 6, y - 5, w + 12, 9, "#fff"),
  };

  function house({ x, w, floors, wall, trim, top, win, desk }, project, label) {
    const y = GROUND - SHOP - floors * FLOOR;
    const cols = w >= 180 ? [x + w * 0.27, x + w * 0.73] : [x + w / 2];
    let s = `<g style="--w:${wall}">` + tops[top](x, w, y) + rect(x, y, w, GROUND - y, wall) +
      rect(x, y, 5, GROUND - y, "#fff", 'opacity=".5"') + rect(x + w * 0.86, y, w * 0.14, GROUND - y, "#000", 'opacity=".13"') + rect(x, y + 4, w, 9, "#000", 'opacity=".12"') +
      rect(x, y, w, GROUND - y, "var(--dusk)");
    range(floors).forEach((f) => {
      const fy = y + f * FLOOR + 2;
      if (f) s += rect(x, fy - 4, w, 4, "#fff", 'opacity=".55"');
      if (desk === f) s += windows.desk(x + w / 2, fy);
      else cols.forEach((cx, c) => (s += windows[win[f % win.length]](cx, fy, trim, (f * 2 + c + Math.round(x / 100)) % 3 ? "lit" : "")));
    });
    // Tầng trệt: cửa hàng, mái hiên, biển hiệu
    const sy = GROUND - SHOP, n = Math.round((w - 12) / 18), sw = (w - 8) / n;
    s += rect(x + 12, sy + 44, w - 24, SHOP - 44, INK) + rect(x + 18, sy + 50, w - 36, SHOP - 50, "var(--lit)", 'class="pane lit"') +
      rect(x + 18, GROUND - 26, w * 0.34, 26, "#8a5a35") + rect(x + 18, GROUND - 30, w * 0.34, 5, "#d99a5b") + `<path d="M${x + w * 0.62} ${sy + 50}V${GROUND}" stroke="${INK}" stroke-width="3"/>`;
    s += range(n).map((i) => `<path d="M${x + 4 + i * sw} ${sy + 34}h${sw}v22a${sw / 2} 7 0 0 1-${sw} 0z" fill="${i % 2 ? "#fff" : trim}"/>`).join("") + rect(x + 4, sy + 64, w - 8, 5, "#000", 'opacity=".18"');
    if (label) {
      const size = Math.min(25, (w - 20) / (label.length * 0.5));
      s += rect(x + 5, sy + 5, w - 4, 34, "#000", 'opacity=".2"') + rect(x + 1, sy, w - 2, 34, project ? "var(--red)" : "#12625a", project ? 'class="sign"' : "") +
        `<text x="${x + w / 2}" y="${sy + 18}" text-anchor="middle" dominant-baseline="central" font-size="${size.toFixed(1)}" fill="#fff">${esc(label)}</text>`;
    }
    s += "</g>";
    return project ? `<a href="#${esc(project.id)}" tabindex="-1">${s}</a>` : s;
  }

  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0C-3-40-6-70-4-110h9C4-70 4-40 10 0z" fill="#6b4226"/><path d="M0-70 24-104" stroke="#6b4226" stroke-width="6"/><g fill="var(--leaf)"><circle cx="-30" cy="-118" r="34"/><circle cx="32" cy="-122" r="38"/><circle cx="4" cy="-152" r="42"/></g><g fill="var(--leaf-lit)"><circle cx="-36" cy="-128" r="22"/><circle cx="-6" cy="-166" r="27"/><circle cx="24" cy="-136" r="20"/></g></g>`;

  const wheel = (x) => `<circle cx="${x}" cy="-17" r="17" fill="#1b2322"/><circle cx="${x}" cy="-17" r="10.500" fill="#cfdcdd"/><circle cx="${x}" cy="-17" r="3" fill="#1b2322"/>`;
  const bike = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="48" cy="1" rx="66" ry="4" opacity=".25"/>${wheel(8)}${wheel(92)}<path d="M92-17 80-62" stroke="#8fa5a8" stroke-width="5"/><path d="M-10-34c4-14 20-20 40-18l14 2 6 24H30c-4-12-24-16-40-8z" fill="#e4402b"/><path d="M76-60c10 2 10 12 8 20l-8 22H44l2-8h18c4-10 2-24 12-34z" fill="#fff"/><path d="M26-22h34v8H26z" fill="#5a6b69"/><path d="M-6-52c12-8 36-7 46 0l-2 6H-4z" fill="#1b2322"/><path d="M80-62 66-70" stroke="#1b2322" stroke-width="5" stroke-linecap="round"/><circle cx="84" cy="-60" r="7" fill="#fff0b8" stroke="#8fa5a8" stroke-width="2"/><path d="M66-70 60-84" stroke="#8fa5a8" stroke-width="2.500"/><circle cx="59" cy="-87" r="5" fill="#8fa5a8"/></g>`;

  const stool = (x, c) => `<path d="M${x} 576h24l4 24h-6l-2-14h-16l-2 14h-6z" fill="${c}"/>` + rect(x - 2, 573, 28, 5, c, 'rx="2"');

  return (projects, t, alt) => {
    const p = projects, sign = (i) => (p[i] ? t(p[i].sign) : "");
    const wall = (i, fallback) => (p[i] ? p[i].color : fallback);
    const far = [[0, 250], [84, 310], [176, 270], [300, 330], [392, 285], [520, 350], [640, 430], [860, 560], [1010, 500], [1230, 570], [1340, 470]];
    return `<svg viewBox="0 0 1440 640" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="${esc(alt)}">
      <circle cx="1010" cy="170" r="132" fill="var(--sun)"/>
      <g fill="var(--far)">${far.map(([x, h]) => rect(x, GROUND - h, 104, h, "var(--far)") + rect(x + 22, GROUND - h - 18, 30, 18, "var(--far)")).join("")}</g>
      ${house({ x: -14, w: 152, floors: 1, wall: "#f7b7a3", trim: "#12625a", top: "roof", win: ["shutter"] }, null, "PHỞ")}
      ${house({ x: 138, w: 186, floors: 1, wall: wall(3, "#fff0cf"), trim: "#2d6ea8", top: "terrace", win: ["grid"] }, p[3], sign(3))}
      ${house({ x: 324, w: 138, floors: 1, wall: "#9fd0e8", trim: "#e4402b", top: "gable", win: ["arch"] }, null, "TẠP HÓA")}
      ${house({ x: 590, w: 162, floors: 2, wall: wall(0, "#8fd6c4"), trim: "#12625a", top: "roof", win: ["shutter", "balcony"] }, p[0], sign(0))}
      ${house({ x: 752, w: 134, floors: 3, wall: "#fff6e2", trim: "#c4502f", top: "gable", win: ["arch", "balcony", "shutter"] }, null, "CÀ PHÊ")}
      ${house({ x: 886, w: 194, floors: 4, wall: wall(1, "#ff9a7d"), trim: "#12625a", top: "tank", win: ["grid", "shutter", "arch", "shutter"] }, p[1], sign(1))}
      ${house({ x: 1080, w: 146, floors: 3, wall: "#f6d77a", trim: "#12625a", top: "terrace", win: ["desk", "balcony", "shutter"], desk: 0 }, null, "SỬA XE")}
      ${house({ x: 1226, w: 190, floors: 4, wall: wall(2, "#a5cdf2"), trim: "#c4502f", top: "gable", win: ["arch", "grid", "shutter", "arch"] }, p[2], sign(2))}
      ${house({ x: 1416, w: 130, floors: 2, wall: "#f7b7a3", trim: "#12625a", top: "roof", win: ["shutter"] }, null, "")}
      ${rect(0, GROUND, 1440, 22, "var(--walk)")}${rect(0, GROUND + 20, 1440, 4, "#000", 'opacity=".25"')}${rect(0, GROUND + 24, 1440, 24, "var(--road)")}
      <g fill="none" stroke="${INK}" stroke-width="2.500"><path d="M-10 330Q250 420 546 318M-10 344Q250 440 546 326M-10 352Q260 420 546 334M546 318Q800 420 1074 312 1290 400 1450 330M546 326Q800 446 1074 320 1290 420 1450 342M546 334Q820 410 1074 328 1280 440 1450 350"/><circle cx="546" cy="352" r="15"/><circle cx="549" cy="355" r="11"/></g>
      ${rect(540, 296, 12, 306, "#6f7f7c")}${rect(540, 296, 4, 306, "#b9c6c3")}${rect(516, 314, 60, 7, "#6f7f7c")}${rect(556, 366, 24, 36, "#9fb0ad", 'rx="3"')}
      ${tree(508, 600, 0.95)}
      <g style="pointer-events:none">${stool(770, "#e4402b")}${stool(838, "#2d6ea8")}${rect(801, 566, 32, 5, "#e4402b")}${rect(805, 571, 4, 29, "#b32a18")}${rect(825, 571, 4, 29, "#b32a18")}${rect(808, 555, 7, 11, "#fff")}${rect(820, 557, 6, 9, "#8a4a1f")}
      ${bike(1104, 612, 1)}${bike(206, 612, 0.95)}</g>
    </svg>`;
  };
})();

const drawArt = (() => {
  const INK = "#12332f", line = (x, y, w, h = 8, c = "#c9d6d3") => rect(x, y, w, h, c, `rx="${h / 2}"`);
  const frame = (body) => rect(86, 56, 480, 330, "#000", 'opacity=".16"') + rect(76, 46, 480, 330, "#fff", 'rx="6"') + body;
  const art = {
    orders: () => frame(rect(76, 46, 112, 330, "#12625a", 'rx="6"') + [84, 112, 140, 168].map((y, i) => line(94, y, [64, 50, 70, 44][i], 9, i === 1 ? "#ffd766" : "#8fd6c4")).join("") +
      [[0, "#ffd766"], [1, "#8fd6c4"], [2, "#ff9a7d"]].map(([i, c]) => rect(206 + i * 112, 66, 100, 62, c, 'rx="4"') + line(216 + i * 112, 80, 44, 7, INK) + line(216 + i * 112, 98, 66, 14, INK)).join("") +
      range(6).map((i) => line(206, 156 + i * 32, 92 + ((i * 37) % 50)) + line(384, 156 + i * 32, 48) + rect(470, 149 + i * 32, 62, 21, i % 3 === 1 ? "#ff9a7d" : "#bfe8dd", 'rx="10"')).join("")),
    booking: () => rect(228, 40, 200, 380, "#000", 'opacity=".18" rx="28"') + rect(216, 28, 200, 380, INK, 'rx="28"') + rect(225, 37, 182, 362, "#fff", 'rx="20"') + rect(284, 44, 64, 12, INK, 'rx="6"') +
      line(242, 78, 96, 12, INK) + `<circle cx="258" cy="122" r="15" fill="#ffd766"/><circle cx="300" cy="122" r="15" fill="#8fd6c4"/><circle cx="342" cy="122" r="15" fill="#a5cdf2"/><circle cx="300" cy="122" r="20" fill="none" stroke="#e4402b" stroke-width="3"/>` +
      range(28).map((i) => rect(242 + (i % 7) * 22, 160 + Math.floor(i / 7) * 24, 16, 16, i === 17 ? "#e4402b" : i % 5 === 2 ? "#e3eae8" : "#ffd3c6", 'rx="4"')).join("") + range(6).map((i) => rect(242 + (i % 3) * 50, 270 + Math.floor(i / 3) * 34, 44, 26, i === 1 ? INK : "#e3eae8", 'rx="6"')).join("") +
      rect(458, 92, 150, 66, "#fff", 'rx="10"') + line(474, 110, 88, 9, INK) + line(474, 130, 112) + rect(38, 206, 142, 66, "#fff", 'rx="10"') + `<circle cx="64" cy="239" r="13" fill="#12625a"/><path d="M58 239l5 5 8-10" stroke="#fff" stroke-width="3" fill="none"/>` + line(88, 226, 70, 9, INK) + line(88, 244, 52),
    map: () => rect(0, 0, 640, 360, "#dcebd2") + `<path d="M-10 250C120 210 180 330 330 280S560 300 660 210V370H-10z" fill="#6fb3df"/><g stroke="#fff" fill="none" stroke-width="16"><path d="M-10 90 660 150M120-10 190 240M340-10 310 290M520-10 560 240M-10 190 320 170 660 60"/></g><g stroke="#f6d77a" stroke-width="9" fill="none"><path d="M-10 90 660 150"/></g><path d="M215 40l90 6-6 60-76-8z" fill="#9fce8f"/>` +
      [[170, 128, "#e4402b", 1], [326, 152, "#12625a", 1.5], [470, 96, "#e4402b", 1], [552, 190, "#2d6ea8", 1]].map(([x, y, c, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="1" rx="12" ry="4" opacity=".25"/><path d="M0 0C-8-16-20-24-20-38a20 20 0 0 1 40 0C20-24 8-16 0 0z" fill="${c}"/><circle cy="-38" r="8" fill="#fff"/></g>`).join("") +
      rect(372, 196, 168, 84, "#fff", 'rx="8"') + rect(384, 208, 48, 60, "#ff9a7d", 'rx="5"') + `<path d="M392 238h32c0 12-7 18-16 18s-16-6-16-18z" fill="#fff"/><path d="M402 232c-4-6 4-8 0-14M412 232c-4-6 4-8 0-14" stroke="#fff" stroke-width="3" fill="none"/>` + line(444, 214, 78, 10, INK) + line(444, 234, 60) + line(444, 250, 40, 8, "#f6d77a"),
    code: () => rect(86, 56, 480, 330, "#000", 'opacity=".16"') + rect(76, 46, 480, 330, INK, 'rx="6"') + ["#e4402b", "#ffd766", "#8fd6c4"].map((c, i) => `<circle cx="${98 + i * 20}" cy="66" r="6" fill="${c}"/>`).join("") +
      `<g font-family="ui-monospace, Menlo, monospace" font-size="20" fill="#f4efe0"><text x="98" y="118"><tspan fill="#ff9a7d">import</tspan> { docSoTien } <tspan fill="#ff9a7d">from</tspan></text><text x="98" y="146" fill="#ffd766">"doc-so-tien"</text><text x="98" y="196">docSoTien(<tspan fill="#a5cdf2">1_205_000</tspan>)</text></g>` +
      rect(98, 222, 436, 96, "#1f4a45", 'rx="6"') + `<g font-family="Be Vietnam Pro, sans-serif" font-weight="600" font-size="21" fill="#8fd6c4"><text x="116" y="262">một triệu hai trăm linh năm</text><text x="116" y="294">nghìn đồng</text></g>`,
  };
  return (kind) => `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${(art[kind] || art.code)()}</svg>`;
})();
