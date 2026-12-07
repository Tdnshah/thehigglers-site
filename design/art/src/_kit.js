// Small SVG drawing kit for the services artwork. kit(svgId) returns helpers that append into that <svg>.
// t(x, y, text, { s, c, a, sans, w, ls, upper }) text; r(x, y, w, h, { f, s, rx, sw, dash, op }) rect;
// p(d, { s, sw, dash, arrow, f, op }) path; c(cx, cy, r, { f, s, sw }) circle; raw(html).
(function () {
  window.kit = function (id) {
    const root = document.getElementById(id);
    const add = (h) => root.insertAdjacentHTML("beforeend", h);
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    let mk = {};
    function marker(color) {
      const id2 = "k" + id + color.replace(/[^a-z0-9]/gi, "");
      if (!mk[id2]) {
        add(`<defs><marker id="${id2}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M0 1L9 5L0 9Z" fill="${color}"/></marker></defs>`);
        mk[id2] = 1;
      }
      return id2;
    }
    return {
      raw: add,
      t(x, y, s, o = {}) {
        const ls = o.ls ?? (o.sans ? 0 : 1.1);
        add(`<text x="${x}" y="${y}" font-size="${o.s || 10.5}" fill="${o.c || "#5a5d66"}" text-anchor="${o.a || "start"}" letter-spacing="${ls}" ${o.sans ? `class="sans" font-weight="${o.w || 600}"` : o.w ? `font-weight="${o.w}"` : ""} ${o.op ? `opacity="${o.op}"` : ""}>${esc(o.upper ? String(s).toUpperCase() : s)}</text>`);
      },
      r(x, y, w, h, o = {}) {
        add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="${o.f || "none"}" stroke="${o.s || "none"}" stroke-width="${o.sw || 1}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} ${o.op ? `opacity="${o.op}"` : ""}/>`);
      },
      p(d, o = {}) {
        add(`<path d="${d}" fill="${o.f || "none"}" stroke="${o.s || "#14161a"}" stroke-width="${o.sw || 1.25}" stroke-linejoin="round" stroke-linecap="round" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} ${o.op ? `stroke-opacity="${o.op}"` : ""} ${o.arrow ? `marker-end="url(#${marker(o.s || "#14161a")})"` : ""} ${o.both ? `marker-start="url(#${marker(o.s || "#14161a")})"` : ""}/>`);
      },
      c(cx, cy, r, o = {}) {
        add(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.f || "none"}" stroke="${o.s || "none"}" stroke-width="${o.sw || 1}" ${o.op ? `opacity="${o.op}"` : ""}/>`);
      },
      // pill label with background, centred on x
      pill(x, y, s, o = {}) {
        const w = o.wd || s.length * (o.fs || 10) * 0.62 + 18;
        add(`<rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="11" fill="${o.f || "#fff"}" stroke="${o.s || "none"}"/>`);
        add(`<text x="${x}" y="${y + 3.5}" font-size="${o.fs || 10}" fill="${o.c || "#14161a"}" text-anchor="middle" letter-spacing="0.8">${esc(s)}</text>`);
      },
    };
  };
})();
