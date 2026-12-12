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
    $("sample").hidden = !c.isSample;
    $("sample").textContent = t(c.ui.sample);
    $("street").innerHTML = drawStreet(c.projects, t, t(c.ui.streetAlt));

    $("project-list").innerHTML = c.projects.map((p) => `
      <article class="tile" id="${esc(p.id)}" style="--c:${esc(p.color)}">
        ${p.image ? `<img src="${esc(p.image)}" alt="${esc(t(p.title))}" loading="lazy">` : drawArt(p.art)}
        <div>
          <h3>${esc(t(p.title))}</h3>
          <p>${esc(t(p.text))}</p>
          <p class="tech">${p.tech.map(esc).join(", ")}</p>
          ${p.links.length ? `<p class="go">${p.links.map(link).join("")}</p>` : ""}
        </div>
      </article>`).join("");

    $("about-text").innerHTML = t(c.about).map((s) => `<p>${esc(s)}</p>`).join("");
    $("skills").innerHTML = c.skills.map((s) => `<div><dt>${esc(t(s.name))}</dt><dd>${s.items.map(esc).join(", ")}</dd></div>`).join("");
    $("job-list").innerHTML = c.jobs.map((j) => `
      <li><span class="place">${esc(t(j.time))}</span>
        <div><h3>${esc(t(j.title))}</h3><p class="place">${esc(t(j.place))}</p></div>
        <p>${esc(t(j.text))}</p></li>`).join("");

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
  // Phần tử dự án vừa được tạo nên phải tự cuộn tới khi mở link có #id
  if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}
