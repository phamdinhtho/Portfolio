// Tranh phố ở đầu trang và hình minh họa cho từng nơi làm việc (SVG).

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

  function house({ x, w, floors, wall, trim, top, win, desk }, job, label) {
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
      s += rect(x + 5, sy + 5, w - 4, 34, "#000", 'opacity=".2"') + rect(x + 1, sy, w - 2, 34, job ? "var(--red)" : "#12625a", job ? 'class="sign"' : "") +
        `<text x="${x + w / 2}" y="${sy + 18}" text-anchor="middle" dominant-baseline="central" font-size="${size.toFixed(1)}" fill="#fff">${esc(label)}</text>`;
    }
    s += "</g>";
    return job ? `<a href="#${esc(job.id)}" tabindex="-1">${s}</a>` : s;
  }

  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0C-3-40-6-70-4-110h9C4-70 4-40 10 0z" fill="#6b4226"/><path d="M0-70 24-104" stroke="#6b4226" stroke-width="6"/><g fill="var(--leaf)"><circle cx="-30" cy="-118" r="34"/><circle cx="32" cy="-122" r="38"/><circle cx="4" cy="-152" r="42"/></g><g fill="var(--leaf-lit)"><circle cx="-36" cy="-128" r="22"/><circle cx="-6" cy="-166" r="27"/><circle cx="24" cy="-136" r="20"/></g></g>`;

  const wheel = (x) => `<circle cx="${x}" cy="-17" r="17" fill="#1b2322"/><circle cx="${x}" cy="-17" r="10.500" fill="#cfdcdd"/><circle cx="${x}" cy="-17" r="3" fill="#1b2322"/>`;
  const bike = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="48" cy="1" rx="66" ry="4" opacity=".25"/>${wheel(8)}${wheel(92)}<path d="M92-17 80-62" stroke="#8fa5a8" stroke-width="5"/><path d="M-10-34c4-14 20-20 40-18l14 2 6 24H30c-4-12-24-16-40-8z" fill="#e4402b"/><path d="M76-60c10 2 10 12 8 20l-8 22H44l2-8h18c4-10 2-24 12-34z" fill="#fff"/><path d="M26-22h34v8H26z" fill="#5a6b69"/><path d="M-6-52c12-8 36-7 46 0l-2 6H-4z" fill="#1b2322"/><path d="M80-62 66-70" stroke="#1b2322" stroke-width="5" stroke-linecap="round"/><circle cx="84" cy="-60" r="7" fill="#fff0b8" stroke="#8fa5a8" stroke-width="2"/><path d="M66-70 60-84" stroke="#8fa5a8" stroke-width="2.500"/><circle cx="59" cy="-87" r="5" fill="#8fa5a8"/></g>`;

  const stool = (x, c) => `<path d="M${x} 576h24l4 24h-6l-2-14h-16l-2 14h-6z" fill="${c}"/>` + rect(x - 2, 573, 28, 5, c, 'rx="2"');

  return (jobs, product, t, alt) => {
    const p = jobs, sign = (i) => (p[i] ? t(p[i].sign) : "");
    const wall = (i, fallback) => (p[i] ? p[i].color : fallback);
    const far = [[0, 250], [84, 310], [176, 270], [300, 330], [392, 285], [520, 350], [640, 430], [860, 560], [1010, 500], [1230, 570], [1340, 470]];
    return `<svg viewBox="0 0 1440 640" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="${esc(alt)}">
      <circle cx="1010" cy="170" r="132" fill="var(--sun)"/>
      <g fill="var(--far)">${far.map(([x, h]) => rect(x, GROUND - h, 104, h, "var(--far)") + rect(x + 22, GROUND - h - 18, 30, 18, "var(--far)")).join("")}</g>
      ${house({ x: -14, w: 152, floors: 1, wall: "#f7b7a3", trim: "#12625a", top: "roof", win: ["shutter"] }, null, "PHỞ")}
      ${house({ x: 138, w: 186, floors: 1, wall: wall(3, "#fff0cf"), trim: "#2d6ea8", top: "terrace", win: ["grid"] }, p[3], sign(3))}
      ${house({ x: 324, w: 138, floors: 1, wall: "#9fd0e8", trim: "#e4402b", top: "gable", win: ["arch"] }, null, "TẠP HÓA")}
      ${house({ x: 590, w: 162, floors: 2, wall: wall(2, "#8fd6c4"), trim: "#12625a", top: "roof", win: ["shutter", "balcony"] }, p[2], sign(2))}
      ${house({ x: 752, w: 134, floors: 3, wall: "#fff6e2", trim: "#c4502f", top: "gable", win: ["arch", "balcony", "shutter"] }, null, "CÀ PHÊ")}
      ${house({ x: 886, w: 194, floors: 4, wall: wall(0, "#ff9a7d"), trim: "#12625a", top: "tank", win: ["grid", "shutter", "arch", "shutter"] }, p[0], sign(0))}
      ${house({ x: 1080, w: 146, floors: 3, wall: "#f6d77a", trim: "#12625a", top: "terrace", win: ["desk", "balcony", "shutter"], desk: 0 }, product, product ? t(product.sign) : "SỬA XE")}
      ${house({ x: 1226, w: 190, floors: 4, wall: wall(1, "#a5cdf2"), trim: "#c4502f", top: "gable", win: ["arch", "grid", "shutter", "arch"] }, p[1], sign(1))}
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
    // Nhiều nguồn dữ liệu -> kho dữ liệu -> dashboard
    data: () => `<path d="M128 92C190 92 170 190 232 190M128 190H232M128 288C190 288 170 190 232 190M330 190h60" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round"/>` +
      [[58, "#ffd766"], [156, "#fff"], [254, "#ff9a7d"]].map(([y, c]) => rect(50, y + 6, 84, 68, "#000", 'opacity=".14" rx="8"') + rect(44, y, 84, 68, c, 'rx="8"') + line(56, y + 14, 42, 9, INK) + line(56, y + 32, 60, 7, "#12332f55") + line(56, y + 47, 50, 7, "#12332f55")).join("") +
      `<path d="M228 120v140c0 34 106 34 106 0V120z" fill="#12625a"/><path d="M300 120v161c20-4 34-11 34-21V120z" fill="#000" opacity=".18"/><g fill="none" stroke="#8fd6c4" stroke-width="5"><path d="M228 168c0 34 106 34 106 0M228 214c0 34 106 34 106 0"/></g><ellipse cx="281" cy="120" rx="53" ry="22" fill="#1d8577"/>` +
      rect(396, 64, 210, 262, "#000", 'opacity=".16" rx="8"') + rect(388, 56, 210, 262, "#fff", 'rx="8"') + line(406, 76, 92, 11, INK) +
      [52, 84, 66, 118, 100].map((h, i) => rect(408 + i * 35, 236 - h, 24, h, i === 3 ? "#e4402b" : "#8fd6c4", 'rx="3"')).join("") + rect(404, 236, 178, 3, INK) + line(406, 258, 150) + line(406, 278, 110),
    // Đơn bảo hiểm xe trên web
    policy: () => frame(rect(76, 46, 480, 34, INK, 'rx="6"') + ["#e4402b", "#ffd766", "#8fd6c4"].map((c, i) => `<circle cx="${96 + i * 18}" cy="63" r="5.500" fill="${c}"/>`).join("") +
      line(100, 104, 130, 13, INK) + range(4).map((i) => line(100, 138 + i * 48, 60 + ((i * 23) % 40), 7) + rect(100, 151 + i * 48, 178, 24, "#eef2f1", 'rx="5"')).join("") +
      rect(304, 104, 228, 256, "#ffe1d6", 'rx="8"') + `<ellipse cx="418" cy="282" rx="96" ry="7" opacity=".18"/><path d="M326 262c0-18 8-24 26-27l22-28c5-6 10-8 18-8h44c9 0 15 3 20 9l21 27c20 3 30 8 30 27v12H326z" fill="#e4402b"/><path d="M326 262h181v12H326z" fill="#b32a18"/><path d="M366 234l17-21c3-4 6-5 11-5h17v26zM419 208h16c6 0 9 2 12 6l15 20h-43z" fill="#cfe8f2"/><circle cx="504" cy="250" r="5" fill="#ffd766"/>` +
      [366, 466].map((x) => `<circle cx="${x}" cy="272" r="19" fill="#1b2322"/><circle cx="${x}" cy="272" r="9" fill="#cfdcdd"/>`).join("") +
      `<path d="M418 112c12 9 24 12 36 12 0 34-8 52-36 64-28-12-36-30-36-64 12 0 24-3 36-12z" fill="#12625a"/><path d="M403 150l11 11 20-23" fill="none" stroke="#fff" stroke-width="7"/>`),
    // Ruộng lúa dưới chiếc ô: bảo hiểm cho nông nghiệp
    field: () => rect(0, 0, 640, 360, "#cfe6f7") + `<circle cx="118" cy="84" r="40" fill="#ffd766"/><path d="M-10 190C70 110 150 130 220 176 300 90 420 100 480 168 540 130 600 130 660 170V370H-10z" fill="#7fb9a4"/><path d="M-10 214C120 178 260 206 360 196S560 186 660 208V370H-10z" fill="#b9cf5a"/><path d="M-10 262C140 226 330 262 660 238V370H-10z" fill="#93b840"/><path d="M-10 316C180 280 420 318 660 290V370H-10z" fill="#6f9c34"/>` +
      `<path d="M338 92v196c0 22-30 22-30 2" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M196 190c6-70 66-118 142-118s136 48 142 118c-16-16-34-16-47 0-13-16-35-16-48 0-13-16-34-16-47 0-13-16-34-16-47 0-13-16-35-16-48 0-13-16-31-16-47 0z" fill="#e4402b"/><path d="M338 72c76 0 136 48 142 118-16-16-34-16-47 0-4-50-40-96-95-118z" fill="#b32a18"/><path d="M338 72c-28 30-46 70-47 118 13-16 34-16 47 0 13-16 34-16 47 0-1-48-19-88-47-118z" fill="#fff"/><circle cx="338" cy="70" r="7" fill="${INK}"/>` +
      range(15).map((i) => { const x = 14 + i * 45, y = 350 - (i % 2) * 16; return `<path d="M${x} ${y + 20}C${x} ${y - 14} ${x - 4} ${y - 26} ${x - 14} ${y - 38}M${x} ${y + 20}C${x} ${y - 14} ${x + 4} ${y - 30} ${x + 16} ${y - 40}M${x} ${y + 20}V${y - 46}" stroke="#4d7a24" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x + 16} ${y - 40}q9 3 8 15M${x - 14} ${y - 38}q-9 3-8 15" stroke="#ffd766" stroke-width="6" fill="none" stroke-linecap="round"/>`; }).join(""),
    // API viết bằng Spring Boot
    code: () => rect(86, 56, 480, 330, "#000", 'opacity=".16"') + rect(76, 46, 480, 330, INK, 'rx="6"') + ["#e4402b", "#ffd766", "#8fd6c4"].map((c, i) => `<circle cx="${98 + i * 20}" cy="66" r="6" fill="${c}"/>`).join("") +
      `<g font-family="ui-monospace, Menlo, monospace" font-size="19" fill="#f4efe0"><text x="98" y="116" fill="#ffd766">@RestController</text><text x="98" y="143"><tspan fill="#ff9a7d">class</tspan> HelloController {</text><text x="121" y="176"><tspan fill="#ffd766">@GetMapping</tspan>(<tspan fill="#8fd6c4">"/hello"</tspan>)</text><text x="121" y="203">String hello() {</text><text x="144" y="230"><tspan fill="#ff9a7d">return</tspan> <tspan fill="#8fd6c4">"Xin chào"</tspan>;</text><text x="121" y="257">}</text></g>` +
      rect(98, 280, 436, 60, "#1f4a45", 'rx="6"') + `<g font-family="ui-monospace, Menlo, monospace" font-size="19"><text x="116" y="317" fill="#8fd6c4">200 OK</text><text x="206" y="317" fill="#f4efe0">Xin chào</text></g>`,
  };
  return (kind) => `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${(art[kind] || art.code)()}</svg>`;
})();
