/*
 * dc-runtime.js — renders the Mobile Glow concept pages outside the design canvas.
 *
 * Each concept page is a plain HTML file with:
 *   <x-dc> … template markup with {{holes}}, <sc-for>, <sc-if> … </x-dc>
 *   <script type="text/x-dc" data-dc-script data-props='{…}'> class Component extends DCLogic { … } </script>
 *
 * This file turns that into a live page: it evaluates the Component class, renders the
 * template with the values from renderVals(), wires onClick / onChange handlers, and
 * re-renders on setState by morphing the DOM in place (so focus, scroll and typing survive).
 * No dependencies, no build step.
 */
(function () {
  'use strict';

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var EXACT = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var instance = null;
  var root = null;
  var template = null;
  var scheduled = false;

  // ---------------------------------------------------------------- component base
  function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  }
  DCLogic.prototype.setState = function (partial, cb) {
    var next = typeof partial === 'function' ? partial(this.state, this.props) : partial;
    if (next == null) return;
    this.state = Object.assign({}, this.state, next);
    schedule(cb);
  };
  DCLogic.prototype.forceUpdate = function (cb) { schedule(cb); };

  // ---------------------------------------------------------------- value lookup
  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^'.*'$|^".*"$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.');
    var v = scope[parts[0]];
    for (var i = 1; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }

  function interpolate(text, scope) {
    return text.replace(HOLE, function (_, p) {
      var v = lookup(p, scope);
      return v == null || v === false ? '' : String(v);
    });
  }

  // ---------------------------------------------------------------- template → DOM
  function build(tplParent, scope, out) {
    var kids = tplParent.childNodes;
    for (var i = 0; i < kids.length; i++) {
      var node = kids[i];
      if (node.nodeType === 3) {
        out.appendChild(document.createTextNode(node.nodeValue.indexOf('{{') === -1 ? node.nodeValue : interpolate(node.nodeValue, scope)));
        continue;
      }
      if (node.nodeType !== 1) continue;
      var tag = node.localName;

      if (tag === 'sc-for') {
        var m = EXACT.exec(node.getAttribute('list') || '');
        var list = m ? lookup(m[1], scope) : null;
        var as = node.getAttribute('as') || 'item';
        if (Array.isArray(list)) {
          for (var j = 0; j < list.length; j++) {
            var child = Object.create(scope);
            child[as] = list[j];
            child.$index = j;
            build(node, child, out);
          }
        }
        continue;
      }
      if (tag === 'sc-if') {
        var mv = EXACT.exec(node.getAttribute('value') || '');
        if (mv && lookup(mv[1], scope)) build(node, scope, out);
        continue;
      }
      if (tag === 'helmet' || tag === 'dc-import') continue;

      var el = node.namespaceURI === SVG_NS ? document.createElementNS(SVG_NS, node.localName) : document.createElement(node.localName);
      var handlers = null;
      var props = null;
      var attrs = node.attributes;
      for (var a = 0; a < attrs.length; a++) {
        var name = attrs[a].name;
        var raw = attrs[a].value;
        if (name.indexOf('hint-') === 0) continue;
        var ex = EXACT.exec(raw);
        if (name.length > 2 && name.indexOf('on') === 0) {
          if (ex) {
            var fn = lookup(ex[1], scope);
            if (typeof fn === 'function') (handlers || (handlers = {}))[name.slice(2).toLowerCase()] = fn;
          }
          continue;
        }
        var value;
        if (ex) {
          value = lookup(ex[1], scope);
        } else if (raw.indexOf('{{') !== -1) {
          value = interpolate(raw, scope);
        } else {
          value = raw;
        }
        if (name === 'value' || name === 'checked') {
          (props || (props = {}))[name] = value;
          if (name === 'value' && value != null && el.localName === 'input') el.setAttribute('value', String(value));
          continue;
        }
        if (value === false || value == null) {
          if (name.indexOf('aria-') === 0 && value === false) el.setAttribute(name, 'false');
          continue;
        }
        if (value === true) value = name.indexOf('aria-') === 0 ? 'true' : '';
        el.setAttribute(name, String(value));
      }
      build(node, scope, el);
      if (handlers) el.__dch = handlers;
      if (props) { el.__dcp = props; applyProps(el, props); }
      out.appendChild(el);
    }
  }

  function applyProps(el, props) {
    if (!props) return;
    if ('value' in props) {
      var v = props.value == null ? '' : String(props.value);
      if (el.value !== v) el.value = v;
    }
    if ('checked' in props) {
      var c = !!props.checked;
      if (el.checked !== c) el.checked = c;
    }
  }

  // ---------------------------------------------------------------- morph (patch in place)
  function sameKind(a, b) {
    if (a.nodeType !== b.nodeType) return false;
    if (a.nodeType !== 1) return true;
    // data-key lets a template force a fresh element (and its entry animation), e.g. per screen.
    return a.nodeName === b.nodeName && a.getAttribute('data-key') === b.getAttribute('data-key');
  }

  function morphChildren(target, source) {
    var oldKids = Array.prototype.slice.call(target.childNodes);
    var newKids = Array.prototype.slice.call(source.childNodes);
    for (var i = 0; i < newKids.length; i++) {
      var o = oldKids[i];
      var n = newKids[i];
      if (!o) { target.appendChild(n); continue; }
      if (!sameKind(o, n)) { target.replaceChild(n, o); continue; }
      morphNode(o, n);
    }
    for (var k = newKids.length; k < oldKids.length; k++) target.removeChild(oldKids[k]);
  }

  function morphNode(o, n) {
    if (o.nodeType === 3) {
      if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue;
      return;
    }
    if (o.nodeType !== 1) return;
    var oa = o.attributes;
    for (var i = oa.length - 1; i >= 0; i--) {
      var nm = oa[i].name;
      // data-x-* attributes belong to page scripts (scroll reveals, gestures); a re-render leaves them alone.
      if (!n.hasAttribute(nm) && nm.indexOf('data-x-') !== 0) o.removeAttribute(nm);
    }
    var na = n.attributes;
    for (var j = 0; j < na.length; j++) {
      if (o.getAttribute(na[j].name) !== na[j].value) o.setAttribute(na[j].name, na[j].value);
    }
    o.__dch = n.__dch;
    morphChildren(o, n);
    o.__dcp = n.__dcp;
    applyProps(o, n.__dcp);
  }

  // ---------------------------------------------------------------- render loop
  function render() {
    scheduled = false;
    var vals;
    try {
      vals = instance.renderVals() || {};
    } catch (err) {
      console.error('[dc-runtime] renderVals failed', err);
      return;
    }
    var next = document.createElement('div');
    build(template.content, vals, next);
    morphChildren(root, next);
  }

  var callbacks = [];
  function schedule(cb) {
    if (cb) callbacks.push(cb);
    if (scheduled) return;
    scheduled = true;
    Promise.resolve().then(function () {
      render();
      var cbs = callbacks; callbacks = [];
      cbs.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    });
  }

  // ---------------------------------------------------------------- events (delegated)
  function findHandler(start, type) {
    var el = start;
    while (el && el !== document) {
      if (el.__dch && el.__dch[type]) return { el: el, fn: el.__dch[type] };
      if (el === root) break;
      el = el.parentNode;
    }
    return null;
  }

  function wireEvents() {
    document.addEventListener('click', function (e) {
      var h = findHandler(e.target, 'click');
      if (h && !h.el.disabled) h.fn(e);
    });
    document.addEventListener('input', function (e) {
      var t = e.target;
      var type = (t.type || '').toLowerCase();
      // Checkboxes, radios and selects report through 'change' only (they fire both events).
      if (type === 'checkbox' || type === 'radio' || t.localName === 'select') return;
      if (t.__dch && t.__dch.change) t.__dch.change(e);
    });
    // Forms submit through onSubmit (Enter / the keyboard's send key); the page never reloads.
    document.addEventListener('submit', function (e) {
      var h = findHandler(e.target, 'submit');
      if (h) { e.preventDefault(); h.fn(e); }
    });
    document.addEventListener('change', function (e) {
      var t = e.target;
      if (!t.__dch || !t.__dch.change) return;
      var type = (t.type || '').toLowerCase();
      if (t.localName === 'select' || type === 'checkbox' || type === 'radio') t.__dch.change(e);
    });
  }

  // ---------------------------------------------------------------- boot
  // Mobile web-app basics shared by every page: no side-scroll, no input zoom, no grey tap flash.
  var MOBILE_CSS = 'html{-webkit-text-size-adjust:100%;text-size-adjust:100%}' +
    'html,body{overflow-x:clip;max-width:100%}' +
    'img,svg,video{max-width:100%}img{min-width:0}' +
    'a,button,input,select,textarea,label{-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
    '@media (pointer:coarse){input,select,textarea{font-size:max(16px,1em)!important}}';

  function postLocation() {
    try {
      if (window.parent !== window) window.parent.postMessage({ type: 'mg:page', path: location.pathname, hash: location.hash.replace(/^#/, ''), title: document.title }, location.origin);
    } catch (e) { /* cross-origin parent: ignore */ }
  }

  function boot() {
    var base = document.createElement('style');
    base.id = 'dc-mobile';
    base.textContent = MOBILE_CSS;
    document.head.insertBefore(base, document.head.firstChild);
    var host = document.querySelector('x-dc');
    var script = document.querySelector('script[type="text/x-dc"]');
    if (!host || !script) return;

    // Lift <helmet> (fonts + page styles) into <head>.
    var helmet = host.querySelector('helmet');
    if (helmet) {
      while (helmet.firstChild) document.head.appendChild(helmet.firstChild);
      helmet.parentNode.removeChild(helmet);
    }

    // Use an inert <template> child if the page ships one (no stray image requests for {{holes}});
    // otherwise move the parsed markup into a fresh template.
    var shipped = null;
    for (var c = host.firstElementChild; c; c = c.nextElementSibling) if (c.localName === 'template') { shipped = c; break; }
    if (shipped) {
      template = shipped;
      while (host.firstChild) host.removeChild(host.firstChild);
    } else {
      template = document.createElement('template');
      while (host.firstChild) template.content.appendChild(host.firstChild);
    }
    root = host;

    // Default props from data-props.
    var props = {};
    try {
      var decl = JSON.parse(script.getAttribute('data-props') || '{}');
      Object.keys(decl).forEach(function (k) {
        if (k.charAt(0) !== '$' && decl[k] && 'default' in decl[k]) props[k] = decl[k]['default'];
      });
    } catch (e) { console.warn('[dc-runtime] bad data-props', e); }
    // Allow ?prop=value overrides, e.g. ?discount=15
    new URLSearchParams(location.search).forEach(function (v, k) {
      if (k in props) props[k] = typeof props[k] === 'number' ? Number(v) : v;
    });

    var Component;
    try {
      Component = new Function('DCLogic', script.textContent + '\n;return Component;')(DCLogic);
    } catch (e) {
      console.error('[dc-runtime] could not evaluate page logic', e);
      return;
    }
    instance = new Component(props);
    if (!instance.props) instance.props = props;
    if (!instance.state) instance.state = {};

    wireEvents();
    render();
    host.setAttribute('data-ready', '');
    if (typeof instance.componentDidMount === 'function') {
      try { instance.componentDidMount(); } catch (e) { console.error(e); }
    }
    window.addEventListener('pagehide', function () {
      if (typeof instance.componentWillUnmount === 'function') instance.componentWillUnmount();
    });
    // Tell a parent showcase which page (and screen) is showing.
    postLocation();
    window.addEventListener('hashchange', postLocation);
  }

  window.DCLogic = DCLogic;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
