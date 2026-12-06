// Tiny connector helper for coded diagrams.
// wire(a, b, opts): draws an orthogonal (or curved) connector between two elements
// into <svg id="wires">. Sides: 'r','l','t','b'. opts: { from:'r', to:'l', color, dash, label, curve, mid, width, head, fo, to_off }
(function () {
  const NS = "http://www.w3.org/2000/svg";
  function svg() { return document.getElementById("wires"); }
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg()).appendChild(e);
    return e;
  }
  function pt(node, side, off) {
    const c = document.querySelector(".canvas").getBoundingClientRect();
    const r = (typeof node === "string" ? document.getElementById(node) : node).getBoundingClientRect();
    const x = r.left - c.left, y = r.top - c.top;
    off = off || 0;
    if (side === "r") return [x + r.width, y + r.height / 2 + off];
    if (side === "l") return [x, y + r.height / 2 + off];
    if (side === "t") return [x + r.width / 2 + off, y];
    return [x + r.width / 2 + off, y + r.height];
  }
  let markers = {};
  function marker(color) {
    const id = "m" + color.replace(/[^a-z0-9]/gi, "");
    if (markers[id]) return id;
    let defs = svg().querySelector("defs") || el("defs", {});
    const m = el("marker", { id, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse", markerUnits: "userSpaceOnUse" }, defs);
    el("path", { d: "M0 1 L9 5 L0 9 Z", fill: color }, m);
    markers[id] = 1;
    return id;
  }
  window.wire = function (a, b, o) {
    o = o || {};
    const from = o.from || "r", to = o.to || "l";
    const [x1, y1] = pt(a, from, o.fo);
    const [x2, y2] = pt(b, to, o.too);
    const color = o.color || "currentColor";
    let d;
    if (o.curve) {
      const k = o.curve === true ? 0.5 : o.curve;
      if (from === "r" || from === "l") {
        const dx = (x2 - x1) * k;
        d = `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`;
      } else {
        const dy = (y2 - y1) * k;
        d = `M${x1} ${y1} C${x1} ${y1 + dy} ${x2} ${y2 - dy} ${x2} ${y2}`;
      }
    } else if ((from === "r" || from === "l") && (to === "r" || to === "l")) {
      const mx = o.mid != null ? o.mid : (x1 + x2) / 2;
      d = Math.abs(y1 - y2) < 0.5 ? `M${x1} ${y1} L${x2} ${y2}` : `M${x1} ${y1} L${mx} ${y1} L${mx} ${y2} L${x2} ${y2}`;
    } else if ((from === "t" || from === "b") && (to === "t" || to === "b")) {
      const my = o.mid != null ? o.mid : (y1 + y2) / 2;
      d = Math.abs(x1 - x2) < 0.5 ? `M${x1} ${y1} L${x2} ${y2}` : `M${x1} ${y1} L${x1} ${my} L${x2} ${my} L${x2} ${y2}`;
    } else if (from === "r" || from === "l") {
      d = `M${x1} ${y1} L${x2} ${y1} L${x2} ${y2}`;
    } else {
      d = `M${x1} ${y1} L${x1} ${y2} L${x2} ${y2}`;
    }
    const attrs = { d, fill: "none", stroke: color, "stroke-width": o.width || 1.25, "stroke-linejoin": "round" };
    if (o.dash) attrs["stroke-dasharray"] = o.dash;
    if (o.head !== false) attrs["marker-end"] = `url(#${marker(color)})`;
    if (o.both) attrs["marker-start"] = `url(#${marker(color)})`;
    if (o.opacity) attrs["stroke-opacity"] = o.opacity;
    el("path", attrs);
    if (!o.noDots) el("circle", { cx: x1, cy: y1, r: 2.5, fill: color });
    if (o.label) {
      const lx = o.lx != null ? o.lx : (x1 + x2) / 2, ly = o.ly != null ? o.ly : (o.mid != null && (from === "t" || from === "b") ? o.mid : (y1 + y2) / 2);
      const t = el("text", { x: lx, y: ly + 3.5, "text-anchor": "middle", "font-size": o.fs || 10, fill: o.lcolor || color, "letter-spacing": "0.06em" });
      t.textContent = o.label;
      const bb = t.getBBox();
      const bg = el("rect", { x: bb.x - 6, y: bb.y - 3, width: bb.width + 12, height: bb.height + 6, rx: 3, fill: o.lbg || "#fff" });
      svg().insertBefore(bg, t);
    }
  };
})();
