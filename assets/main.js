// Đổ nội dung từ content.js vào trang và xử lý nút đổi ngôn ngữ.
{
  const $ = (id) => document.getElementById(id);
  const KEY = "portfolio-lang";
  let lang = "vi";

  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] : v);
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch { /* trình duyệt chặn lưu trữ */ } };
  const link = (l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(t(l.label))}</a>`;

  function render() {
    const c = CONTENT;
    document.documentElement.lang = lang;
    document.title = `${t(c.name)}, ${t(c.role).toLowerCase()}`;
    document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(c.ui[el.dataset.t])));
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));

    $("name").textContent = t(c.name);
    $("role").textContent = t(c.role);
    $("tagline").textContent = t(c.tagline);
    $("street").innerHTML = drawStreet(c.work, c.products[0], t, t(c.ui.streetAlt));

    $("product-list").innerHTML = c.products.map((p) => `
      <article class="band product" id="${esc(p.id)}" style="--c:${esc(p.color)}">
        <div>
          <h3>${esc(t(p.title))}</h3>
          ${p.role ? `<p class="role">${esc(t(p.role))}</p>` : ""}
          <p>${esc(t(p.text))}</p>
          <ul>${t(p.points).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          <p class="tech">${p.tech.map(esc).join(", ")}</p>
          <p class="actions">${p.links.map((l, i) => `<a class="button ${i ? "quiet" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(t(l.label))}</a>`).join("")}</p>
        </div>
        <div class="shots">
          <img class="web" src="${esc(t(p.web))}" width="1600" height="900" alt="${esc(`${t(p.title)}, ${t(c.ui.shotWeb)}`)}">
          <img class="phone" src="${esc(t(p.phone))}" width="585" height="1266" alt="${esc(`${t(p.title)}, ${t(c.ui.shotPhone)}`)}">
        </div>
      </article>`).join("");

    $("work-list").innerHTML = c.work.map((w) => `
      <article class="tile" id="${esc(w.id)}" style="--c:${esc(w.color)}">
        ${w.image ? `<img src="${esc(w.image)}" alt="" loading="lazy">` : drawArt(w.art)}
        <div>
          <h3>${esc(t(w.place))}</h3>
          ${[w.about, w.role, w.time].map(t).filter(Boolean).map((s) => `<p class="meta">${esc(s)}</p>`).join("")}
          <ul>${t(w.points).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          <p class="tech">${w.tech.map(esc).join(", ")}</p>
        </div>
      </article>`).join("");

    $("about-text").innerHTML = t(c.about).map((s) => `<p>${esc(s)}</p>`).join("");
    $("skills").innerHTML = c.skills.map((s) => `<div><dt>${esc(t(s.name))}</dt><dd>${s.items.map((i) => esc(t(i))).join(", ")}</dd></div>`).join("");
    $("education-list").innerHTML = c.education.map((e) => `
      <li><span class="place">${esc(t(e.time))}</span>
        <h3>${esc(t(e.title))}</h3>
        <p>${esc(t(e.place))}</p></li>`).join("");

    $("contact-text").textContent = t(c.contact.text);
    $("mail").textContent = c.contact.email;
    $("mail").href = `mailto:${c.contact.email}`;
    $("links").innerHTML = c.contact.links.map((l) => `<li>${link(l)}</li>`).join("");
  }

  document.querySelectorAll("[data-lang]").forEach((b) =>
    b.addEventListener("click", () => { lang = b.dataset.lang; save(lang); render(); }));

  // Ưu tiên ?lang=, rồi lựa chọn đã lưu, rồi ngôn ngữ trình duyệt
  const wanted = [new URLSearchParams(location.search).get("lang"), read()].find((v) => v === "vi" || v === "en");
  lang = wanted || (navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en");
  render();
  // Các ô kinh nghiệm vừa được tạo nên phải tự cuộn tới khi mở link có #id
  if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}
