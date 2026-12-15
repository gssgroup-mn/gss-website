/* Minimal runtime for the exported GSS design pages.
   Renders the page template with {{ holes }}, <sc-for> and <sc-if>, binds onClick/onChange/
   onMouseEnter/onMouseLeave to the component's handlers, and patches the DOM in place on every
   setState so CSS animations and transitions keep running. */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(p) { Object.assign(this.state, typeof p === 'function' ? p(this.state) : p); this.__update && this.__update(); }
    forceUpdate() { this.__update && this.__update(); }
  }
  window.DCLogic = DCLogic;

  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  const WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;
  function look(scope, path) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    let v = scope;
    for (const k of path.split('.')) { if (v == null) return undefined; v = v[k]; }
    return v;
  }
  const str = (v) => (v == null ? '' : String(v));
  const EVT = { onclick: 'click', onchange: 'change', onmouseenter: 'mouseenter', onmouseleave: 'mouseleave', oninput: 'input' };

  function render(nodes, scope, out) {
    for (const n of nodes) {
      if (n.nodeType === 3) { out.push(document.createTextNode(n.nodeValue.replace(HOLE, (_, p) => str(look(scope, p))))); continue; }
      if (n.nodeType !== 1) continue;
      const tag = n.localName;
      if (tag === 'sc-for') {
        const m = WHOLE.exec(n.getAttribute('list') || ''); const list = (m && look(scope, m[1])) || [];
        const as = n.getAttribute('as') || 'item';
        list.forEach((it, i) => { const s = Object.create(scope); s[as] = it; s.$index = i; render(n.childNodes, s, out); });
        continue;
      }
      if (tag === 'sc-if') {
        const m = WHOLE.exec(n.getAttribute('value') || '');
        if (m && look(scope, m[1])) render(n.childNodes, scope, out);
        continue;
      }
      const el = n.namespaceURI === 'http://www.w3.org/2000/svg' ? document.createElementNS(n.namespaceURI, tag) : document.createElement(tag);
      el.__h = {};
      for (const a of n.attributes) {
        const name = a.name;
        if (name.startsWith('hint-')) continue;
        const whole = WHOLE.exec(a.value);
        if (EVT[name]) { if (whole) el.__h[EVT[name]] = look(scope, whole[1]); continue; }
        if (name === 'value' && tag === 'select') { el.__value = whole ? look(scope, whole[1]) : a.value; continue; }
        el.setAttribute(name, whole ? str(look(scope, whole[1])) : a.value.replace(HOLE, (_, p) => str(look(scope, p))));
      }
      const kids = []; render((n.content || n).childNodes, scope, kids); kids.forEach((k) => el.appendChild(k));
      out.push(el);
    }
    return out;
  }

  function bind(el) {
    if (!el.__h) return;
    el.__bound = el.__bound || {};
    for (const type of Object.keys(el.__h)) {
      if (el.__bound[type]) continue;
      el.__bound[type] = true;
      el.addEventListener(type, (e) => { const f = el.__h[type]; if (typeof f === 'function') f(e); });
    }
  }
  function bindAll(root) { if (root.nodeType === 1) { bind(root); for (const c of root.children) bindAll(c); } }

  function patch(oldEl, neu) {
    // attributes
    for (const a of [...oldEl.attributes]) if (!neu.hasAttribute(a.name)) oldEl.removeAttribute(a.name);
    for (const a of neu.attributes) if (oldEl.getAttribute(a.name) !== a.value) oldEl.setAttribute(a.name, a.value);
    oldEl.__h = neu.__h; bind(oldEl);
    patchChildren(oldEl, [...neu.childNodes]);
    if ('__value' in neu) { oldEl.__value = neu.__value; if (oldEl.value !== str(neu.__value)) oldEl.value = str(neu.__value); }
  }
  function patchChildren(parent, next) {
    const cur = [...parent.childNodes];
    for (let i = 0; i < next.length; i++) {
      const o = cur[i], n = next[i];
      if (!o) { parent.appendChild(n); bindAll(n); continue; }
      if (o.nodeType !== n.nodeType || (o.nodeType === 1 && o.localName !== n.localName)) { parent.replaceChild(n, o); bindAll(n); continue; }
      if (o.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; continue; }
      patch(o, n);
    }
    for (let i = cur.length - 1; i >= next.length; i--) parent.removeChild(cur[i]);
  }

  window.dcMount = function (Component, props) {
    const tpl = document.getElementById('dc-template');
    const root = document.getElementById('dc-root');
    const c = new Component(props);
    let queued = false;
    const draw = () => {
      queued = false;
      const vals = c.renderVals ? c.renderVals() : {};
      const nodes = render(tpl.content.childNodes, vals, []);
      const box = document.createElement('div'); nodes.forEach((x) => box.appendChild(x));
      patchChildren(root, [...box.childNodes]);
      root.querySelectorAll('select').forEach((s) => { if ('__value' in s && s.value !== str(s.__value)) s.value = str(s.__value); });
    };
    c.__update = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    draw();
    bindAll(root);
    if (c.componentDidMount) c.componentDidMount();
  };
})();
