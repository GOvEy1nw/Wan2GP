const {
  SvelteComponent: sn,
  append: Dt,
  attr: ke,
  bubble: an,
  detach: on,
  element: zt,
  flush: kt,
  init: cn,
  insert: fn,
  listen: Et,
  noop: At,
  run_all: un,
  safe_not_equal: hn,
  stop_propagation: Nt,
  text: dn
} = window.__gradio__svelte__internal;
function _n(l) {
  let e, t, n, i, s, c, o;
  return {
    c() {
      e = zt("span"), t = zt("button"), n = dn("i"), ke(t, "type", "button"), ke(t, "class", "wangp-context-tool wangp-context-tool-info"), ke(
        t,
        "data-wangp-model-info-open",
        /*popup*/
        l[0]
      ), ke(t, "aria-label", i = `About ${/*name*/
      l[1]}`), ke(t, "title", s = `About ${/*name*/
      l[1]}`), ke(e, "class", "item-help svelte-1dlwb7a");
    },
    m(r, f) {
      fn(r, e, f), Dt(e, t), Dt(t, n), c || (o = [
        Et(t, "keydown", Nt(
          /*keydown_handler*/
          l[4]
        )),
        Et(t, "click", Nt(
          /*showHelp*/
          l[2]
        ))
      ], c = !0);
    },
    p(r, [f]) {
      f & /*popup*/
      1 && ke(
        t,
        "data-wangp-model-info-open",
        /*popup*/
        r[0]
      ), f & /*name*/
      2 && i !== (i = `About ${/*name*/
      r[1]}`) && ke(t, "aria-label", i), f & /*name*/
      2 && s !== (s = `About ${/*name*/
      r[1]}`) && ke(t, "title", s);
    },
    i: At,
    o: At,
    d(r) {
      r && on(e), c = !1, un(o);
    }
  };
}
function mn(l, e, t) {
  let { popup: n } = e, { name: i } = e, { closePanel: s } = e;
  function c(r) {
    s(), window.wangpModelInfo.open(r.currentTarget);
  }
  function o(r) {
    an.call(this, l, r);
  }
  return l.$$set = (r) => {
    "popup" in r && t(0, n = r.popup), "name" in r && t(1, i = r.name), "closePanel" in r && t(3, s = r.closePanel);
  }, [n, i, c, s, o];
}
class ct extends sn {
  constructor(e) {
    super(), cn(this, e, mn, _n, hn, { popup: 0, name: 1, closePanel: 3 });
  }
  get popup() {
    return this.$$.ctx[0];
  }
  set popup(e) {
    this.$$set({ popup: e }), kt();
  }
  get name() {
    return this.$$.ctx[1];
  }
  set name(e) {
    this.$$set({ name: e }), kt();
  }
  get closePanel() {
    return this.$$.ctx[3];
  }
  set closePanel(e) {
    this.$$set({ closePanel: e }), kt();
  }
}
const {
  SvelteComponent: pn,
  append: Q,
  attr: S,
  check_outros: rt,
  create_component: pl,
  destroy_component: gl,
  detach: oe,
  element: ve,
  empty: bl,
  ensure_array_like: xe,
  flush: ee,
  group_outros: st,
  init: gn,
  insert: ce,
  listen: Ae,
  mount_component: kl,
  noop: bn,
  outro_and_destroy_block: Tt,
  run_all: yt,
  safe_not_equal: kn,
  set_data: vl,
  set_style: at,
  space: de,
  stop_propagation: jt,
  svg_element: _e,
  text: yl,
  toggle_class: q,
  transition_in: me,
  transition_out: Pe,
  update_keyed_each: qt
} = window.__gradio__svelte__internal;
function Ot(l, e, t) {
  const n = l.slice();
  n[21] = e[t];
  const i = (
    /*checkedLeaves*/
    n[7] ? (
      /*checkedLeaves*/
      n[7].has(
        /*valueForItem*/
        n[13](
          /*item*/
          n[21]
        )
      )
    ) : (
      /*value*/
      n[5].includes(
        /*valueForItem*/
        n[13](
          /*item*/
          n[21]
        )
      )
    )
  );
  return n[22] = i, n;
}
function Rt(l, e, t) {
  var f, _;
  const n = l.slice();
  n[25] = e[t];
  const i = wl(
    /*folder*/
    n[25]
  );
  n[26] = i;
  const s = (
    /*valueForFolder*/
    n[14](
      /*folder*/
      n[25]
    )
  );
  n[27] = s;
  const c = (
    /*folderStates*/
    (f = n[8]) == null ? void 0 : f[
      /*folderValue*/
      n[27]
    ]
  );
  n[28] = c;
  const o = (
    /*state*/
    n[28] ? (
      /*state*/
      n[28].all
    ) : (
      /*folderValue*/
      n[27] !== "" && /*value*/
      n[5].includes(
        /*folderValue*/
        n[27]
      )
    )
  );
  n[22] = o;
  const r = (
    /*state*/
    (_ = n[28]) == null ? void 0 : _.partial
  );
  return n[29] = r, n;
}
function Zt(l) {
  let e, t, n, i;
  function s(r, f) {
    if (
      /*checkboxes*/
      r[9] && /*folderValue*/
      r[27] === ""
    ) return yn;
    if (
      /*checkboxes*/
      r[9]
    ) return vn;
  }
  let c = s(l), o = c && c(l);
  return {
    c() {
      o && o.c(), e = de(), t = _e("svg"), n = _e("path"), i = _e("path"), S(n, "d", "M2.75 6.25h5.4l1.55 1.7h7.55c.55 0 1 .45 1 1v6.3c0 .55-.45 1-1 1H2.75c-.55 0-1-.45-1-1v-8c0-.55.45-1 1-1Z"), S(i, "d", "M2.25 7.95V5.6c0-.55.45-1 1-1h4.5l1.35 1.65"), S(t, "class", "hierarchy-icon hierarchy-folder-icon svelte-1hg3lp1"), S(t, "viewBox", "0 0 20 20"), S(t, "aria-hidden", "true");
    },
    m(r, f) {
      o && o.m(r, f), ce(r, e, f), ce(r, t, f), Q(t, n), Q(t, i);
    },
    p(r, f) {
      c === (c = s(r)) && o ? o.p(r, f) : (o && o.d(1), o = c && c(r), o && (o.c(), o.m(e.parentNode, e)));
    },
    d(r) {
      r && (oe(e), oe(t)), o && o.d(r);
    }
  };
}
function vn(l) {
  let e, t, n, i, s, c, o, r, f, _;
  function p() {
    return (
      /*click_handler*/
      l[16](
        /*folder*/
        l[25]
      )
    );
  }
  return {
    c() {
      e = ve("button"), t = _e("svg"), n = _e("path"), S(n, "d", i = /*partial*/
      l[29] ? "M3.5 8h9" : "M3.5 8.3l3 3 6-6.6"), S(t, "viewBox", "0 0 16 16"), S(t, "aria-hidden", "true"), S(e, "type", "button"), S(e, "class", "hierarchy-check"), S(e, "aria-pressed", s = /*partial*/
      l[29] ? "mixed" : (
        /*selected*/
        l[22]
      )), S(e, "aria-disabled", c = /*covered*/
      l[6] && !/*selected*/
      l[22]), S(e, "aria-label", o = `Select all of ${Ie(
        /*folder*/
        l[25]
      )}`), S(e, "title", r = /*covered*/
      l[6] && !/*selected*/
      l[22] ? "Included by a selected folder" : `Select all of ${Ie(
        /*folder*/
        l[25]
      )}`), q(
        e,
        "hierarchy-check-on",
        /*selected*/
        l[22]
      ), q(
        e,
        "hierarchy-check-partial",
        /*partial*/
        l[29]
      ), q(
        e,
        "hierarchy-check-covered",
        /*covered*/
        l[6] && !/*selected*/
        l[22]
      );
    },
    m(h, u) {
      ce(h, e, u), Q(e, t), Q(t, n), f || (_ = [
        Ae(e, "click", jt(p)),
        Ae(e, "keydown", jt(Sn))
      ], f = !0);
    },
    p(h, u) {
      l = h, u[0] & /*folderStates, valueForFolder, folders*/
      16642 && i !== (i = /*partial*/
      l[29] ? "M3.5 8h9" : "M3.5 8.3l3 3 6-6.6") && S(n, "d", i), u[0] & /*folderStates, valueForFolder, folders, value*/
      16674 && s !== (s = /*partial*/
      l[29] ? "mixed" : (
        /*selected*/
        l[22]
      )) && S(e, "aria-pressed", s), u[0] & /*covered, folderStates, valueForFolder, folders, value*/
      16738 && c !== (c = /*covered*/
      l[6] && !/*selected*/
      l[22]) && S(e, "aria-disabled", c), u[0] & /*folders*/
      2 && o !== (o = `Select all of ${Ie(
        /*folder*/
        l[25]
      )}`) && S(e, "aria-label", o), u[0] & /*covered, folderStates, valueForFolder, folders, value*/
      16738 && r !== (r = /*covered*/
      l[6] && !/*selected*/
      l[22] ? "Included by a selected folder" : `Select all of ${Ie(
        /*folder*/
        l[25]
      )}`) && S(e, "title", r), u[0] & /*folderStates, valueForFolder, folders, value*/
      16674 && q(
        e,
        "hierarchy-check-on",
        /*selected*/
        l[22]
      ), u[0] & /*folderStates, valueForFolder, folders*/
      16642 && q(
        e,
        "hierarchy-check-partial",
        /*partial*/
        l[29]
      ), u[0] & /*covered, folderStates, valueForFolder, folders, value*/
      16738 && q(
        e,
        "hierarchy-check-covered",
        /*covered*/
        l[6] && !/*selected*/
        l[22]
      );
    },
    d(h) {
      h && oe(e), f = !1, yt(_);
    }
  };
}
function yn(l) {
  let e;
  return {
    c() {
      e = ve("span");
    },
    m(t, n) {
      ce(t, e, n);
    },
    p: bn,
    d(t) {
      t && oe(e);
    }
  };
}
function Gt(l) {
  let e, t;
  return e = new Sl({
    props: {
      folders: (
        /*folder*/
        l[25].folders || []
      ),
      items: (
        /*folder*/
        l[25].items || []
      ),
      depth: (
        /*depth*/
        l[3] + 1
      ),
      expanded: (
        /*expanded*/
        l[4]
      ),
      value: (
        /*value*/
        l[5]
      ),
      checkedLeaves: (
        /*checkedLeaves*/
        l[7]
      ),
      folderStates: (
        /*folderStates*/
        l[8]
      ),
      covered: (
        /*checkedLeaves*/
        l[7] ? !1 : (
          /*covered*/
          l[6] || /*selected*/
          l[22]
        )
      ),
      checkboxes: (
        /*checkboxes*/
        l[9]
      ),
      toggleItem: (
        /*toggleItem*/
        l[10]
      ),
      toggleFolder: (
        /*toggleFolder*/
        l[11]
      ),
      toggleFolderSelection: (
        /*toggleFolderSelection*/
        l[12]
      ),
      valueForItem: (
        /*valueForItem*/
        l[13]
      ),
      valueForFolder: (
        /*valueForFolder*/
        l[14]
      ),
      labelForItem: (
        /*labelForItem*/
        l[15]
      ),
      closePanel: (
        /*closePanel*/
        l[0]
      )
    }
  }), {
    c() {
      pl(e.$$.fragment);
    },
    m(n, i) {
      kl(e, n, i), t = !0;
    },
    p(n, i) {
      const s = {};
      i[0] & /*folders*/
      2 && (s.folders = /*folder*/
      n[25].folders || []), i[0] & /*folders*/
      2 && (s.items = /*folder*/
      n[25].items || []), i[0] & /*depth*/
      8 && (s.depth = /*depth*/
      n[3] + 1), i[0] & /*expanded*/
      16 && (s.expanded = /*expanded*/
      n[4]), i[0] & /*value*/
      32 && (s.value = /*value*/
      n[5]), i[0] & /*checkedLeaves*/
      128 && (s.checkedLeaves = /*checkedLeaves*/
      n[7]), i[0] & /*folderStates*/
      256 && (s.folderStates = /*folderStates*/
      n[8]), i[0] & /*checkedLeaves, covered, folderStates, valueForFolder, folders, value*/
      16866 && (s.covered = /*checkedLeaves*/
      n[7] ? !1 : (
        /*covered*/
        n[6] || /*selected*/
        n[22]
      )), i[0] & /*checkboxes*/
      512 && (s.checkboxes = /*checkboxes*/
      n[9]), i[0] & /*toggleItem*/
      1024 && (s.toggleItem = /*toggleItem*/
      n[10]), i[0] & /*toggleFolder*/
      2048 && (s.toggleFolder = /*toggleFolder*/
      n[11]), i[0] & /*toggleFolderSelection*/
      4096 && (s.toggleFolderSelection = /*toggleFolderSelection*/
      n[12]), i[0] & /*valueForItem*/
      8192 && (s.valueForItem = /*valueForItem*/
      n[13]), i[0] & /*valueForFolder*/
      16384 && (s.valueForFolder = /*valueForFolder*/
      n[14]), i[0] & /*labelForItem*/
      32768 && (s.labelForItem = /*labelForItem*/
      n[15]), i[0] & /*closePanel*/
      1 && (s.closePanel = /*closePanel*/
      n[0]), e.$set(s);
    },
    i(n) {
      t || (me(e.$$.fragment, n), t = !0);
    },
    o(n) {
      Pe(e.$$.fragment, n), t = !1;
    },
    d(n) {
      gl(e, n);
    }
  };
}
function Kt(l, e) {
  let t, n, i, s, c, o, r = Ie(
    /*folder*/
    e[25]
  ) + "", f, _, p, h, u = (
    /*expanded*/
    e[4].has(
      /*path*/
      e[26]
    )
  ), m, z, j, P, B = !/*folder*/
  e[25].section && Zt(e);
  function y() {
    return (
      /*click_handler_1*/
      e[17](
        /*path*/
        e[26]
      )
    );
  }
  function D(...k) {
    return (
      /*keydown_handler_1*/
      e[18](
        /*path*/
        e[26],
        ...k
      )
    );
  }
  let E = u && Gt(e);
  return {
    key: l,
    first: null,
    c() {
      t = ve("div"), n = _e("svg"), i = _e("path"), s = de(), B && B.c(), c = de(), o = ve("span"), f = yl(r), h = de(), E && E.c(), m = bl(), S(i, "d", "M6 4.5L10 8l-4 3.5"), S(n, "class", "hierarchy-twist svelte-1hg3lp1"), S(n, "viewBox", "0 0 16 16"), S(n, "aria-hidden", "true"), q(
        n,
        "hierarchy-twist-open",
        /*expanded*/
        e[4].has(
          /*path*/
          e[26]
        )
      ), S(o, "class", "hierarchy-name svelte-1hg3lp1"), S(t, "class", "hierarchy-row hierarchy-folder svelte-1hg3lp1"), S(t, "aria-expanded", _ = /*expanded*/
      e[4].has(
        /*path*/
        e[26]
      )), S(t, "role", "button"), S(t, "tabindex", "0"), S(t, "title", p = Ie(
        /*folder*/
        e[25]
      )), q(
        t,
        "hierarchy-section",
        /*folder*/
        e[25].section
      ), q(
        t,
        "hierarchy-row-check",
        /*checkboxes*/
        e[9] && !/*folder*/
        e[25].section
      ), q(
        t,
        "hierarchy-folder-selected",
        /*selected*/
        e[22]
      ), at(t, "padding-left", `${/*depth*/
      e[3] * 18 + 6}px`), this.first = t;
    },
    m(k, g) {
      ce(k, t, g), Q(t, n), Q(n, i), Q(t, s), B && B.m(t, null), Q(t, c), Q(t, o), Q(o, f), ce(k, h, g), E && E.m(k, g), ce(k, m, g), z = !0, j || (P = [
        Ae(t, "click", y),
        Ae(t, "keydown", D)
      ], j = !0);
    },
    p(k, g) {
      e = k, (!z || g[0] & /*expanded, folders*/
      18) && q(
        n,
        "hierarchy-twist-open",
        /*expanded*/
        e[4].has(
          /*path*/
          e[26]
        )
      ), /*folder*/
      e[25].section ? B && (B.d(1), B = null) : B ? B.p(e, g) : (B = Zt(e), B.c(), B.m(t, c)), (!z || g[0] & /*folders*/
      2) && r !== (r = Ie(
        /*folder*/
        e[25]
      ) + "") && vl(f, r), (!z || g[0] & /*expanded, folders*/
      18 && _ !== (_ = /*expanded*/
      e[4].has(
        /*path*/
        e[26]
      ))) && S(t, "aria-expanded", _), (!z || g[0] & /*folders*/
      2 && p !== (p = Ie(
        /*folder*/
        e[25]
      ))) && S(t, "title", p), (!z || g[0] & /*folders*/
      2) && q(
        t,
        "hierarchy-section",
        /*folder*/
        e[25].section
      ), (!z || g[0] & /*checkboxes, folders*/
      514) && q(
        t,
        "hierarchy-row-check",
        /*checkboxes*/
        e[9] && !/*folder*/
        e[25].section
      ), (!z || g[0] & /*folderStates, valueForFolder, folders, value*/
      16674) && q(
        t,
        "hierarchy-folder-selected",
        /*selected*/
        e[22]
      ), g[0] & /*depth*/
      8 && at(t, "padding-left", `${/*depth*/
      e[3] * 18 + 6}px`), g[0] & /*expanded, folders*/
      18 && (u = /*expanded*/
      e[4].has(
        /*path*/
        e[26]
      )), u ? E ? (E.p(e, g), g[0] & /*expanded, folders*/
      18 && me(E, 1)) : (E = Gt(e), E.c(), me(E, 1), E.m(m.parentNode, m)) : E && (st(), Pe(E, 1, 1, () => {
        E = null;
      }), rt());
    },
    i(k) {
      z || (me(E), z = !0);
    },
    o(k) {
      Pe(E), z = !1;
    },
    d(k) {
      k && (oe(t), oe(h), oe(m)), B && B.d(), E && E.d(k), j = !1, yt(P);
    }
  };
}
function Qt(l) {
  let e;
  return {
    c() {
      e = ve("span"), e.innerHTML = '<svg viewBox="0 0 16 16"><path d="M3.5 8.3l3 3 6-6.6"></path></svg>', S(e, "class", "hierarchy-check"), S(e, "aria-hidden", "true"), q(
        e,
        "hierarchy-check-on",
        /*selected*/
        l[22]
      ), q(
        e,
        "hierarchy-check-covered",
        /*covered*/
        l[6] && !/*selected*/
        l[22]
      );
    },
    m(t, n) {
      ce(t, e, n);
    },
    p(t, n) {
      n[0] & /*checkedLeaves, valueForItem, items, value*/
      8356 && q(
        e,
        "hierarchy-check-on",
        /*selected*/
        t[22]
      ), n[0] & /*covered, checkedLeaves, valueForItem, items, value*/
      8420 && q(
        e,
        "hierarchy-check-covered",
        /*covered*/
        t[6] && !/*selected*/
        t[22]
      );
    },
    d(t) {
      t && oe(e);
    }
  };
}
function Wt(l) {
  let e, t;
  return e = new ct({
    props: {
      popup: (
        /*item*/
        l[21].help_id
      ),
      name: (
        /*labelForItem*/
        l[15](
          /*item*/
          l[21]
        )
      ),
      closePanel: (
        /*closePanel*/
        l[0]
      )
    }
  }), {
    c() {
      pl(e.$$.fragment);
    },
    m(n, i) {
      kl(e, n, i), t = !0;
    },
    p(n, i) {
      const s = {};
      i[0] & /*items*/
      4 && (s.popup = /*item*/
      n[21].help_id), i[0] & /*labelForItem, items*/
      32772 && (s.name = /*labelForItem*/
      n[15](
        /*item*/
        n[21]
      )), i[0] & /*closePanel*/
      1 && (s.closePanel = /*closePanel*/
      n[0]), e.$set(s);
    },
    i(n) {
      t || (me(e.$$.fragment, n), t = !0);
    },
    o(n) {
      Pe(e.$$.fragment, n), t = !1;
    },
    d(n) {
      gl(e, n);
    }
  };
}
function Jt(l, e) {
  let t, n, i, s, c, o, r, f, _, p, h = (
    /*labelForItem*/
    e[15](
      /*item*/
      e[21]
    ) + ""
  ), u, m, z, j, P, B, y, D, E, k = (
    /*checkboxes*/
    e[9] && Qt(e)
  ), g = (
    /*item*/
    e[21].help_id && Wt(e)
  );
  function v() {
    return (
      /*click_handler_2*/
      e[19](
        /*item*/
        e[21]
      )
    );
  }
  function L(...C) {
    return (
      /*keydown_handler_2*/
      e[20](
        /*item*/
        e[21],
        ...C
      )
    );
  }
  return {
    key: l,
    first: null,
    c() {
      t = ve("div"), n = ve("span"), i = de(), k && k.c(), s = de(), c = _e("svg"), o = _e("path"), r = _e("path"), f = de(), _ = ve("span"), p = ve("span"), u = yl(h), m = de(), g && g.c(), z = de(), S(n, "class", "hierarchy-twist-spacer svelte-1hg3lp1"), S(o, "d", "M5.25 2.75h6.05L15.75 7.2v10.05H5.25V2.75Z"), S(r, "d", "M11.25 2.95V7.3h4.3"), S(c, "class", "hierarchy-icon hierarchy-item-icon svelte-1hg3lp1"), S(c, "viewBox", "0 0 20 20"), S(c, "aria-hidden", "true"), S(_, "class", "hierarchy-name svelte-1hg3lp1"), S(t, "class", "hierarchy-row hierarchy-item svelte-1hg3lp1"), S(t, "title", j = /*covered*/
      e[6] && !/*selected*/
      e[22] ? "Included by a selected folder" : (
        /*labelForItem*/
        e[15](
          /*item*/
          e[21]
        )
      )), S(t, "role", "button"), S(t, "tabindex", "0"), S(t, "aria-pressed", P = /*selected*/
      e[22]), S(t, "aria-label", B = /*labelForItem*/
      e[15](
        /*item*/
        e[21]
      )), q(
        t,
        "hierarchy-row-check",
        /*checkboxes*/
        e[9]
      ), q(
        t,
        "hierarchy-item-selected",
        /*selected*/
        e[22]
      ), q(
        t,
        "hierarchy-item-covered",
        /*covered*/
        e[6] && !/*selected*/
        e[22]
      ), at(t, "padding-left", `${/*depth*/
      e[3] * 18 + 6}px`), this.first = t;
    },
    m(C, w) {
      ce(C, t, w), Q(t, n), Q(t, i), k && k.m(t, null), Q(t, s), Q(t, c), Q(c, o), Q(c, r), Q(t, f), Q(t, _), Q(_, p), Q(p, u), Q(_, m), g && g.m(_, null), Q(t, z), y = !0, D || (E = [
        Ae(t, "click", v),
        Ae(t, "keydown", L)
      ], D = !0);
    },
    p(C, w) {
      e = C, /*checkboxes*/
      e[9] ? k ? k.p(e, w) : (k = Qt(e), k.c(), k.m(t, s)) : k && (k.d(1), k = null), (!y || w[0] & /*labelForItem, items*/
      32772) && h !== (h = /*labelForItem*/
      e[15](
        /*item*/
        e[21]
      ) + "") && vl(u, h), /*item*/
      e[21].help_id ? g ? (g.p(e, w), w[0] & /*items*/
      4 && me(g, 1)) : (g = Wt(e), g.c(), me(g, 1), g.m(_, null)) : g && (st(), Pe(g, 1, 1, () => {
        g = null;
      }), rt()), (!y || w[0] & /*covered, checkedLeaves, valueForItem, items, value, labelForItem*/
      41188 && j !== (j = /*covered*/
      e[6] && !/*selected*/
      e[22] ? "Included by a selected folder" : (
        /*labelForItem*/
        e[15](
          /*item*/
          e[21]
        )
      ))) && S(t, "title", j), (!y || w[0] & /*checkedLeaves, valueForItem, items, value*/
      8356 && P !== (P = /*selected*/
      e[22])) && S(t, "aria-pressed", P), (!y || w[0] & /*labelForItem, items*/
      32772 && B !== (B = /*labelForItem*/
      e[15](
        /*item*/
        e[21]
      ))) && S(t, "aria-label", B), (!y || w[0] & /*checkboxes*/
      512) && q(
        t,
        "hierarchy-row-check",
        /*checkboxes*/
        e[9]
      ), (!y || w[0] & /*checkedLeaves, valueForItem, items, value*/
      8356) && q(
        t,
        "hierarchy-item-selected",
        /*selected*/
        e[22]
      ), (!y || w[0] & /*covered, checkedLeaves, valueForItem, items, value*/
      8420) && q(
        t,
        "hierarchy-item-covered",
        /*covered*/
        e[6] && !/*selected*/
        e[22]
      ), w[0] & /*depth*/
      8 && at(t, "padding-left", `${/*depth*/
      e[3] * 18 + 6}px`);
    },
    i(C) {
      y || (me(g), y = !0);
    },
    o(C) {
      Pe(g), y = !1;
    },
    d(C) {
      C && oe(t), k && k.d(), g && g.d(), D = !1, yt(E);
    }
  };
}
function wn(l) {
  let e = [], t = /* @__PURE__ */ new Map(), n, i = [], s = /* @__PURE__ */ new Map(), c, o, r = xe(
    /*folders*/
    l[1]
  );
  const f = (h) => wl(
    /*folder*/
    h[25]
  );
  for (let h = 0; h < r.length; h += 1) {
    let u = Rt(l, r, h), m = f(u);
    t.set(m, e[h] = Kt(m, u));
  }
  let _ = xe(
    /*items*/
    l[2]
  );
  const p = (h) => (
    /*valueForItem*/
    h[13](
      /*item*/
      h[21]
    )
  );
  for (let h = 0; h < _.length; h += 1) {
    let u = Ot(l, _, h), m = p(u);
    s.set(m, i[h] = Jt(m, u));
  }
  return {
    c() {
      for (let h = 0; h < e.length; h += 1)
        e[h].c();
      n = de();
      for (let h = 0; h < i.length; h += 1)
        i[h].c();
      c = bl();
    },
    m(h, u) {
      for (let m = 0; m < e.length; m += 1)
        e[m] && e[m].m(h, u);
      ce(h, n, u);
      for (let m = 0; m < i.length; m += 1)
        i[m] && i[m].m(h, u);
      ce(h, c, u), o = !0;
    },
    p(h, u) {
      u[0] & /*folders, depth, expanded, value, checkedLeaves, folderStates, covered, valueForFolder, checkboxes, toggleItem, toggleFolder, toggleFolderSelection, valueForItem, labelForItem, closePanel*/
      65531 && (r = xe(
        /*folders*/
        h[1]
      ), st(), e = qt(e, u, f, 1, h, r, t, n.parentNode, Tt, Kt, n, Rt), rt()), u[0] & /*covered, checkedLeaves, valueForItem, items, value, labelForItem, checkboxes, depth, toggleItem, closePanel*/
      42733 && (_ = xe(
        /*items*/
        h[2]
      ), st(), i = qt(i, u, p, 1, h, _, s, c.parentNode, Tt, Jt, c, Ot), rt());
    },
    i(h) {
      if (!o) {
        for (let u = 0; u < r.length; u += 1)
          me(e[u]);
        for (let u = 0; u < _.length; u += 1)
          me(i[u]);
        o = !0;
      }
    },
    o(h) {
      for (let u = 0; u < e.length; u += 1)
        Pe(e[u]);
      for (let u = 0; u < i.length; u += 1)
        Pe(i[u]);
      o = !1;
    },
    d(h) {
      h && (oe(n), oe(c));
      for (let u = 0; u < e.length; u += 1)
        e[u].d(h);
      for (let u = 0; u < i.length; u += 1)
        i[u].d(h);
    }
  };
}
function Ie(l) {
  return String(l.name || l.path || "");
}
function wl(l) {
  return String(l.path || l.name || "");
}
const Sn = () => {
};
function Fn(l, e, t) {
  let { closePanel: n } = e, { folders: i = [] } = e, { items: s = [] } = e, { depth: c = 0 } = e, { expanded: o } = e, { value: r } = e, { covered: f = !1 } = e, { checkedLeaves: _ = null } = e, { folderStates: p = null } = e, { checkboxes: h = !1 } = e, { toggleItem: u } = e, { toggleFolder: m } = e, { toggleFolderSelection: z } = e, { valueForItem: j } = e, { valueForFolder: P } = e, { labelForItem: B } = e;
  const y = (v) => z(v, f), D = (v) => m(v), E = (v, L) => {
    (L.key === "Enter" || L.key === " ") && (L.preventDefault(), m(v));
  }, k = (v) => u(v, f), g = (v, L) => {
    (L.key === "Enter" || L.key === " ") && (L.preventDefault(), u(v, f));
  };
  return l.$$set = (v) => {
    "closePanel" in v && t(0, n = v.closePanel), "folders" in v && t(1, i = v.folders), "items" in v && t(2, s = v.items), "depth" in v && t(3, c = v.depth), "expanded" in v && t(4, o = v.expanded), "value" in v && t(5, r = v.value), "covered" in v && t(6, f = v.covered), "checkedLeaves" in v && t(7, _ = v.checkedLeaves), "folderStates" in v && t(8, p = v.folderStates), "checkboxes" in v && t(9, h = v.checkboxes), "toggleItem" in v && t(10, u = v.toggleItem), "toggleFolder" in v && t(11, m = v.toggleFolder), "toggleFolderSelection" in v && t(12, z = v.toggleFolderSelection), "valueForItem" in v && t(13, j = v.valueForItem), "valueForFolder" in v && t(14, P = v.valueForFolder), "labelForItem" in v && t(15, B = v.labelForItem);
  }, [
    n,
    i,
    s,
    c,
    o,
    r,
    f,
    _,
    p,
    h,
    u,
    m,
    z,
    j,
    P,
    B,
    y,
    D,
    E,
    k,
    g
  ];
}
class Sl extends pn {
  constructor(e) {
    super(), gn(
      this,
      e,
      Fn,
      wn,
      kn,
      {
        closePanel: 0,
        folders: 1,
        items: 2,
        depth: 3,
        expanded: 4,
        value: 5,
        covered: 6,
        checkedLeaves: 7,
        folderStates: 8,
        checkboxes: 9,
        toggleItem: 10,
        toggleFolder: 11,
        toggleFolderSelection: 12,
        valueForItem: 13,
        valueForFolder: 14,
        labelForItem: 15
      },
      null,
      [-1, -1]
    );
  }
  get closePanel() {
    return this.$$.ctx[0];
  }
  set closePanel(e) {
    this.$$set({ closePanel: e }), ee();
  }
  get folders() {
    return this.$$.ctx[1];
  }
  set folders(e) {
    this.$$set({ folders: e }), ee();
  }
  get items() {
    return this.$$.ctx[2];
  }
  set items(e) {
    this.$$set({ items: e }), ee();
  }
  get depth() {
    return this.$$.ctx[3];
  }
  set depth(e) {
    this.$$set({ depth: e }), ee();
  }
  get expanded() {
    return this.$$.ctx[4];
  }
  set expanded(e) {
    this.$$set({ expanded: e }), ee();
  }
  get value() {
    return this.$$.ctx[5];
  }
  set value(e) {
    this.$$set({ value: e }), ee();
  }
  get covered() {
    return this.$$.ctx[6];
  }
  set covered(e) {
    this.$$set({ covered: e }), ee();
  }
  get checkedLeaves() {
    return this.$$.ctx[7];
  }
  set checkedLeaves(e) {
    this.$$set({ checkedLeaves: e }), ee();
  }
  get folderStates() {
    return this.$$.ctx[8];
  }
  set folderStates(e) {
    this.$$set({ folderStates: e }), ee();
  }
  get checkboxes() {
    return this.$$.ctx[9];
  }
  set checkboxes(e) {
    this.$$set({ checkboxes: e }), ee();
  }
  get toggleItem() {
    return this.$$.ctx[10];
  }
  set toggleItem(e) {
    this.$$set({ toggleItem: e }), ee();
  }
  get toggleFolder() {
    return this.$$.ctx[11];
  }
  set toggleFolder(e) {
    this.$$set({ toggleFolder: e }), ee();
  }
  get toggleFolderSelection() {
    return this.$$.ctx[12];
  }
  set toggleFolderSelection(e) {
    this.$$set({ toggleFolderSelection: e }), ee();
  }
  get valueForItem() {
    return this.$$.ctx[13];
  }
  set valueForItem(e) {
    this.$$set({ valueForItem: e }), ee();
  }
  get valueForFolder() {
    return this.$$.ctx[14];
  }
  set valueForFolder(e) {
    this.$$set({ valueForFolder: e }), ee();
  }
  get labelForItem() {
    return this.$$.ctx[15];
  }
  set labelForItem(e) {
    this.$$set({ labelForItem: e }), ee();
  }
}
const {
  SvelteComponent: In,
  action_destroyer: Mn,
  append: I,
  attr: d,
  binding_callbacks: Ze,
  check_outros: pe,
  create_component: ft,
  destroy_component: ut,
  destroy_each: Ln,
  detach: W,
  element: O,
  empty: wt,
  ensure_array_like: ot,
  flush: Y,
  globals: Pn,
  group_outros: ge,
  init: Bn,
  insert: J,
  listen: te,
  mount_component: ht,
  noop: Ut,
  null_to_empty: Xt,
  outro_and_destroy_block: Hn,
  run_all: St,
  safe_not_equal: Vn,
  set_data: be,
  set_input_value: Yt,
  space: x,
  stop_propagation: dt,
  svg_element: ye,
  text: ne,
  toggle_class: $,
  transition_in: A,
  transition_out: Z,
  update_keyed_each: Cn
} = window.__gradio__svelte__internal, { Boolean: Dn } = Pn, { onDestroy: zn, onMount: En, tick: et } = window.__gradio__svelte__internal;
function $t(l, e, t) {
  var r, f, _;
  const n = l.slice();
  n[100] = e[t];
  const i = (
    /*folderStates*/
    (r = n[34]) == null ? void 0 : r[Le(
      /*item*/
      n[100]
    )]
  );
  n[101] = i;
  const s = (
    /*compactSelection*/
    n[16] ? (
      /*item*/
      n[100].search_folder ? (
        /*state*/
        (f = n[101]) == null ? void 0 : f.all
      ) : (
        /*checkedLeaves*/
        n[18].has(Me(
          /*item*/
          n[100]
        ))
      )
    ) : (
      /*selectedValue*/
      n[15].includes(
        /*item*/
        n[100].search_folder ? Le(
          /*item*/
          n[100]
        ) : Me(
          /*item*/
          n[100]
        )
      )
    )
  );
  n[102] = s;
  const c = (
    /*item*/
    n[100].search_folder && /*state*/
    ((_ = n[101]) == null ? void 0 : _.partial)
  );
  n[103] = c;
  const o = !/*compactSelection*/
  n[16] && Ll(
    /*item*/
    n[100],
    /*selectedValue*/
    n[15]
  );
  return n[104] = o, n;
}
function xt(l, e, t) {
  const n = l.slice();
  return n[102] = e[t], n[108] = t, n;
}
function el(l) {
  let e, t, n, i, s, c, o, r, f, _, p, h, u, m, z, j, P, B, y, D, E, k = (
    /*show_label*/
    l[6] && /*label*/
    l[4] && tl(l)
  ), g = (
    /*compactSelection*/
    l[16] && ll(l)
  ), v = ot(
    /*chipValues*/
    l[29]
  ), L = [];
  for (let b = 0; b < v.length; b += 1)
    L[b] = rl(xt(l, v, b));
  const C = (b) => Z(L[b], 1, 1, () => {
    L[b] = null;
  });
  let w = (
    /*compactSelection*/
    l[16] && sl(l)
  ), G = (
    /*compactSelection*/
    (l[16] || /*selectedValue*/
    l[15].length > 0) && al(l)
  ), K = (
    /*open*/
    l[8] && ol(l)
  ), X = (
    /*info*/
    l[5] && _l(l)
  );
  return {
    c() {
      e = O("div"), t = O("div"), k && k.c(), n = x(), i = O("div"), s = O("div"), g && g.c(), c = x();
      for (let b = 0; b < L.length; b += 1)
        L[b].c();
      o = x(), r = O("input"), h = x(), w && w.c(), u = x(), G && G.c(), j = x(), K && K.c(), P = x(), X && X.c(), d(r, "class", "hierarchy-selector-search-input svelte-cc9n63"), d(r, "type", "text"), d(r, "autocomplete", "off"), d(r, "spellcheck", "false"), r.disabled = f = !/*interactive*/
      l[7], d(r, "tabindex", _ = /*interactive*/
      l[7] ? 0 : -1), d(r, "placeholder", p = /*compactSelection*/
      l[16] ? "Search choices…" : (
        /*show_placeholder*/
        l[3] && /*selectedValue*/
        l[15].length === 0 ? (
          /*label*/
          l[4]
        ) : ""
      )), d(
        r,
        "aria-label",
        /*label*/
        l[4]
      ), d(s, "class", "hierarchy-selector-chips svelte-cc9n63"), d(i, "class", "hierarchy-selector-input svelte-cc9n63"), d(i, "role", "combobox"), d(i, "tabindex", m = /*interactive*/
      l[7] ? 0 : -1), d(i, "aria-haspopup", "tree"), d(i, "aria-expanded", z = /*open*/
      l[8] ? "true" : "false"), d(
        i,
        "aria-controls",
        /*panelId*/
        l[32]
      ), $(i, "hierarchy-selector-disabled", !/*interactive*/
      l[7]), d(t, "class", "hierarchy-selector-field svelte-cc9n63"), d(
        e,
        "id",
        /*elem_id*/
        l[0]
      ), d(e, "class", B = Xt(
        /*classes*/
        l[31]
      ) + " svelte-cc9n63"), d(
        e,
        "style",
        /*style*/
        l[30]
      );
    },
    m(b, V) {
      J(b, e, V), I(e, t), k && k.m(t, null), I(t, n), I(t, i), I(i, s), g && g.m(s, null), I(s, c);
      for (let R = 0; R < L.length; R += 1)
        L[R] && L[R].m(s, null);
      I(s, o), I(s, r), l[77](r), Yt(
        r,
        /*searchQuery*/
        l[10]
      ), I(i, h), w && w.m(i, null), I(i, u), G && G.m(i, null), l[79](i), I(t, j), K && K.m(t, null), I(e, P), X && X.m(e, null), l[84](e), y = !0, D || (E = [
        te(
          r,
          "input",
          /*input_input_handler*/
          l[78]
        ),
        te(
          r,
          "focus",
          /*onSearchFocus*/
          l[45]
        ),
        te(
          r,
          "input",
          /*onSearchInput*/
          l[46]
        ),
        te(r, "keydown", dt(
          /*onInputKeydown*/
          l[51]
        )),
        te(
          i,
          "mousedown",
          /*onInputPointerDown*/
          l[47]
        ),
        te(
          i,
          "keydown",
          /*onInputKeydown*/
          l[51]
        )
      ], D = !0);
    },
    p(b, V) {
      if (/*show_label*/
      b[6] && /*label*/
      b[4] ? k ? k.p(b, V) : (k = tl(b), k.c(), k.m(t, n)) : k && (k.d(1), k = null), /*compactSelection*/
      b[16] ? g ? g.p(b, V) : (g = ll(b), g.c(), g.m(s, c)) : g && (g.d(1), g = null), V[0] & /*interactive, draggedIndex, dragOverIndex, itemHelp, chipValues, folderValues*/
      771754112 | V[1] & /*onDragStart, onDragEnd, onDrop, removeValue, displayValue, closePanel*/
      926240) {
        v = ot(
          /*chipValues*/
          b[29]
        );
        let R;
        for (R = 0; R < v.length; R += 1) {
          const Ne = xt(b, v, R);
          L[R] ? (L[R].p(Ne, V), A(L[R], 1)) : (L[R] = rl(Ne), L[R].c(), A(L[R], 1), L[R].m(s, o));
        }
        for (ge(), R = v.length; R < L.length; R += 1)
          C(R);
        pe();
      }
      (!y || V[0] & /*interactive*/
      128 && f !== (f = !/*interactive*/
      b[7])) && (r.disabled = f), (!y || V[0] & /*interactive*/
      128 && _ !== (_ = /*interactive*/
      b[7] ? 0 : -1)) && d(r, "tabindex", _), (!y || V[0] & /*compactSelection, show_placeholder, selectedValue, label*/
      98328 && p !== (p = /*compactSelection*/
      b[16] ? "Search choices…" : (
        /*show_placeholder*/
        b[3] && /*selectedValue*/
        b[15].length === 0 ? (
          /*label*/
          b[4]
        ) : ""
      ))) && d(r, "placeholder", p), (!y || V[0] & /*label*/
      16) && d(
        r,
        "aria-label",
        /*label*/
        b[4]
      ), V[0] & /*searchQuery*/
      1024 && r.value !== /*searchQuery*/
      b[10] && Yt(
        r,
        /*searchQuery*/
        b[10]
      ), /*compactSelection*/
      b[16] ? w ? w.p(b, V) : (w = sl(b), w.c(), w.m(i, u)) : w && (w.d(1), w = null), /*compactSelection*/
      b[16] || /*selectedValue*/
      b[15].length > 0 ? G ? G.p(b, V) : (G = al(b), G.c(), G.m(i, null)) : G && (G.d(1), G = null), (!y || V[0] & /*interactive*/
      128 && m !== (m = /*interactive*/
      b[7] ? 0 : -1)) && d(i, "tabindex", m), (!y || V[0] & /*open*/
      256 && z !== (z = /*open*/
      b[8] ? "true" : "false")) && d(i, "aria-expanded", z), (!y || V[1] & /*panelId*/
      2) && d(
        i,
        "aria-controls",
        /*panelId*/
        b[32]
      ), (!y || V[0] & /*interactive*/
      128) && $(i, "hierarchy-selector-disabled", !/*interactive*/
      b[7]), /*open*/
      b[8] ? K ? (K.p(b, V), V[0] & /*open*/
      256 && A(K, 1)) : (K = ol(b), K.c(), A(K, 1), K.m(t, null)) : K && (ge(), Z(K, 1, 1, () => {
        K = null;
      }), pe()), /*info*/
      b[5] ? X ? X.p(b, V) : (X = _l(b), X.c(), X.m(e, null)) : X && (X.d(1), X = null), (!y || V[0] & /*elem_id*/
      1) && d(
        e,
        "id",
        /*elem_id*/
        b[0]
      ), (!y || V[1] & /*classes*/
      1 && B !== (B = Xt(
        /*classes*/
        b[31]
      ) + " svelte-cc9n63")) && d(e, "class", B), (!y || V[0] & /*style*/
      1073741824) && d(
        e,
        "style",
        /*style*/
        b[30]
      );
    },
    i(b) {
      if (!y) {
        for (let V = 0; V < v.length; V += 1)
          A(L[V]);
        A(K), y = !0;
      }
    },
    o(b) {
      L = L.filter(Dn);
      for (let V = 0; V < L.length; V += 1)
        Z(L[V]);
      Z(K), y = !1;
    },
    d(b) {
      b && W(e), k && k.d(), g && g.d(), Ln(L, b), l[77](null), w && w.d(), G && G.d(), l[79](null), K && K.d(), X && X.d(), l[84](null), D = !1, St(E);
    }
  };
}
function tl(l) {
  let e, t;
  return {
    c() {
      e = O("span"), t = ne(
        /*label*/
        l[4]
      ), d(e, "class", "hierarchy-selector-label svelte-cc9n63"), d(e, "data-testid", "block-info");
    },
    m(n, i) {
      J(n, e, i), I(e, t);
    },
    p(n, i) {
      i[0] & /*label*/
      16 && be(
        t,
        /*label*/
        n[4]
      );
    },
    d(n) {
      n && W(e);
    }
  };
}
function ll(l) {
  let e, t = (
    /*checkedLeaves*/
    l[18].size + ""
  ), n, i, s = (
    /*leafValues*/
    l[12].size + ""
  ), c, o;
  return {
    c() {
      e = O("span"), n = ne(t), i = ne(" of "), c = ne(s), o = ne(" selected"), d(e, "class", "hierarchy-selector-summary svelte-cc9n63"), d(e, "aria-live", "polite");
    },
    m(r, f) {
      J(r, e, f), I(e, n), I(e, i), I(e, c), I(e, o);
    },
    p(r, f) {
      f[0] & /*checkedLeaves*/
      262144 && t !== (t = /*checkedLeaves*/
      r[18].size + "") && be(n, t), f[0] & /*leafValues*/
      4096 && s !== (s = /*leafValues*/
      r[12].size + "") && be(c, s);
    },
    d(r) {
      r && W(e);
    }
  };
}
function nl(l) {
  let e, t;
  return {
    c() {
      e = ye("svg"), t = ye("path"), d(t, "d", "M2.75 6.25h5.4l1.55 1.7h7.55c.55 0 1 .45 1 1v6.3c0 .55-.45 1-1 1H2.75c-.55 0-1-.45-1-1v-8c0-.55.45-1 1-1Z"), d(e, "class", "hierarchy-selector-chip-folder svelte-cc9n63"), d(e, "viewBox", "0 0 20 20"), d(e, "aria-hidden", "true");
    },
    m(n, i) {
      J(n, e, i), I(e, t);
    },
    d(n) {
      n && W(e);
    }
  };
}
function il(l) {
  let e, t;
  return e = new ct({
    props: {
      popup: (
        /*itemHelp*/
        l[27][
          /*selected*/
          l[102]
        ]
      ),
      name: (
        /*displayValue*/
        l[36](
          /*selected*/
          l[102]
        )
      ),
      closePanel: (
        /*closePanel*/
        l[44]
      )
    }
  }), {
    c() {
      ft(e.$$.fragment);
    },
    m(n, i) {
      ht(e, n, i), t = !0;
    },
    p(n, i) {
      const s = {};
      i[0] & /*itemHelp, chipValues*/
      671088640 && (s.popup = /*itemHelp*/
      n[27][
        /*selected*/
        n[102]
      ]), i[0] & /*chipValues*/
      536870912 && (s.name = /*displayValue*/
      n[36](
        /*selected*/
        n[102]
      )), e.$set(s);
    },
    i(n) {
      t || (A(e.$$.fragment, n), t = !0);
    },
    o(n) {
      Z(e.$$.fragment, n), t = !1;
    },
    d(n) {
      ut(e, n);
    }
  };
}
function rl(l) {
  let e, t = (
    /*folderValues*/
    l[11].has(
      /*selected*/
      l[102]
    )
  ), n, i, s = (
    /*displayValue*/
    l[36](
      /*selected*/
      l[102]
    ) + ""
  ), c, o, r, f, _, p, h, u = t && nl(), m = (
    /*itemHelp*/
    l[27][
      /*selected*/
      l[102]
    ] && il(l)
  );
  function z() {
    return (
      /*click_handler*/
      l[72](
        /*index*/
        l[108]
      )
    );
  }
  function j(...y) {
    return (
      /*dragstart_handler*/
      l[73](
        /*index*/
        l[108],
        ...y
      )
    );
  }
  function P(...y) {
    return (
      /*dragover_handler*/
      l[74](
        /*index*/
        l[108],
        ...y
      )
    );
  }
  function B(...y) {
    return (
      /*drop_handler*/
      l[76](
        /*index*/
        l[108],
        ...y
      )
    );
  }
  return {
    c() {
      e = O("span"), u && u.c(), n = x(), i = O("span"), c = ne(s), o = x(), m && m.c(), r = x(), f = O("button"), f.textContent = "x", d(i, "class", "hierarchy-selector-chip-text svelte-cc9n63"), d(f, "type", "button"), d(f, "class", "hierarchy-selector-remove svelte-cc9n63"), d(f, "aria-label", "Remove"), d(e, "class", "hierarchy-selector-chip svelte-cc9n63"), d(e, "role", "listitem"), d(
        e,
        "draggable",
        /*interactive*/
        l[7]
      ), $(
        e,
        "hierarchy-selector-chip-dragging",
        /*draggedIndex*/
        l[25] === /*index*/
        l[108]
      ), $(
        e,
        "hierarchy-selector-chip-over",
        /*dragOverIndex*/
        l[26] === /*index*/
        l[108]
      );
    },
    m(y, D) {
      J(y, e, D), u && u.m(e, null), I(e, n), I(e, i), I(i, c), I(e, o), m && m.m(e, null), I(e, r), I(e, f), _ = !0, p || (h = [
        te(f, "click", dt(z)),
        te(e, "dragstart", j),
        te(
          e,
          "dragend",
          /*onDragEnd*/
          l[49]
        ),
        te(e, "dragover", P),
        te(
          e,
          "dragleave",
          /*dragleave_handler*/
          l[75]
        ),
        te(e, "drop", B)
      ], p = !0);
    },
    p(y, D) {
      l = y, D[0] & /*folderValues, chipValues*/
      536872960 && (t = /*folderValues*/
      l[11].has(
        /*selected*/
        l[102]
      )), t ? u || (u = nl(), u.c(), u.m(e, n)) : u && (u.d(1), u = null), (!_ || D[0] & /*chipValues*/
      536870912) && s !== (s = /*displayValue*/
      l[36](
        /*selected*/
        l[102]
      ) + "") && be(c, s), /*itemHelp*/
      l[27][
        /*selected*/
        l[102]
      ] ? m ? (m.p(l, D), D[0] & /*itemHelp, chipValues*/
      671088640 && A(m, 1)) : (m = il(l), m.c(), A(m, 1), m.m(e, r)) : m && (ge(), Z(m, 1, 1, () => {
        m = null;
      }), pe()), (!_ || D[0] & /*interactive*/
      128) && d(
        e,
        "draggable",
        /*interactive*/
        l[7]
      ), (!_ || D[0] & /*draggedIndex*/
      33554432) && $(
        e,
        "hierarchy-selector-chip-dragging",
        /*draggedIndex*/
        l[25] === /*index*/
        l[108]
      ), (!_ || D[0] & /*dragOverIndex*/
      67108864) && $(
        e,
        "hierarchy-selector-chip-over",
        /*dragOverIndex*/
        l[26] === /*index*/
        l[108]
      );
    },
    i(y) {
      _ || (A(m), _ = !0);
    },
    o(y) {
      Z(m), _ = !1;
    },
    d(y) {
      y && W(e), u && u.d(), m && m.d(), p = !1, St(h);
    }
  };
}
function sl(l) {
  let e, t, n, i, s;
  return {
    c() {
      e = O("button"), t = ne("Select all"), d(e, "type", "button"), d(e, "class", "hierarchy-selector-clear svelte-cc9n63"), d(e, "aria-label", "Select all choices"), e.disabled = n = !/*interactive*/
      l[7] || /*checkedLeaves*/
      l[18].size === /*leafValues*/
      l[12].size;
    },
    m(c, o) {
      J(c, e, o), I(e, t), i || (s = te(e, "click", dt(
        /*selectAllValues*/
        l[42]
      )), i = !0);
    },
    p(c, o) {
      o[0] & /*interactive, checkedLeaves, leafValues*/
      266368 && n !== (n = !/*interactive*/
      c[7] || /*checkedLeaves*/
      c[18].size === /*leafValues*/
      c[12].size) && (e.disabled = n);
    },
    d(c) {
      c && W(e), i = !1, s();
    }
  };
}
function al(l) {
  let e, t = (
    /*compactSelection*/
    l[16] ? "Clear" : "x"
  ), n, i, s, c;
  return {
    c() {
      e = O("button"), n = ne(t), d(e, "type", "button"), d(e, "class", "hierarchy-selector-clear svelte-cc9n63"), d(e, "aria-label", "Clear selection"), e.disabled = i = /*compactSelection*/
      l[16] && (!/*interactive*/
      l[7] || /*selectedValue*/
      l[15].length === 0);
    },
    m(o, r) {
      J(o, e, r), I(e, n), s || (c = te(e, "click", dt(
        /*clearValues*/
        l[41]
      )), s = !0);
    },
    p(o, r) {
      r[0] & /*compactSelection*/
      65536 && t !== (t = /*compactSelection*/
      o[16] ? "Clear" : "x") && be(n, t), r[0] & /*compactSelection, interactive, selectedValue*/
      98432 && i !== (i = /*compactSelection*/
      o[16] && (!/*interactive*/
      o[7] || /*selectedValue*/
      o[15].length === 0)) && (e.disabled = i);
    },
    d(o) {
      o && W(e), s = !1, c();
    }
  };
}
function ol(l) {
  let e, t, n, i, s, c, o;
  const r = [Nn, An], f = [];
  function _(p, h) {
    return (
      /*searchMode*/
      p[17] ? 0 : 1
    );
  }
  return n = _(l), i = f[n] = r[n](l), {
    c() {
      e = O("div"), t = O("div"), i.c(), d(t, "class", "hierarchy-selector-panel-content svelte-cc9n63"), d(
        e,
        "id",
        /*panelId*/
        l[32]
      ), d(e, "class", "hierarchy-selector-panel svelte-cc9n63"), d(
        e,
        "style",
        /*panelStyle*/
        l[28]
      );
    },
    m(p, h) {
      J(p, e, h), I(e, t), f[n].m(t, null), l[82](t), l[83](e), s = !0, c || (o = Mn(Yn.call(null, e)), c = !0);
    },
    p(p, h) {
      let u = n;
      n = _(p), n === u ? f[n].p(p, h) : (ge(), Z(f[u], 1, 1, () => {
        f[u] = null;
      }), pe(), i = f[n], i ? i.p(p, h) : (i = f[n] = r[n](p), i.c()), A(i, 1), i.m(t, null)), (!s || h[1] & /*panelId*/
      2) && d(
        e,
        "id",
        /*panelId*/
        p[32]
      ), (!s || h[0] & /*panelStyle*/
      268435456) && d(
        e,
        "style",
        /*panelStyle*/
        p[28]
      );
    },
    i(p) {
      s || (A(i), s = !0);
    },
    o(p) {
      Z(i), s = !1;
    },
    d(p) {
      p && W(e), f[n].d(), l[82](null), l[83](null), c = !1, o();
    }
  };
}
function An(l) {
  let e, t;
  return e = new Sl({
    props: {
      folders: (
        /*normalizedHierarchy*/
        l[14].folders || []
      ),
      items: (
        /*normalizedHierarchy*/
        l[14].items || []
      ),
      depth: 0,
      expanded: (
        /*expanded*/
        l[9]
      ),
      value: (
        /*selectedValue*/
        l[15]
      ),
      checkedLeaves: (
        /*checkedLeaves*/
        l[18]
      ),
      folderStates: (
        /*folderStates*/
        l[34]
      ),
      checkboxes: (
        /*checkboxes*/
        l[33]
      ),
      toggleItem: (
        /*toggleItem*/
        l[37]
      ),
      toggleFolder: (
        /*toggleFolder*/
        l[43]
      ),
      toggleFolderSelection: (
        /*toggleFolderSelection*/
        l[38]
      ),
      valueForItem: Me,
      valueForFolder: Le,
      labelForItem: se,
      closePanel: (
        /*closePanel*/
        l[44]
      )
    }
  }), {
    c() {
      ft(e.$$.fragment);
    },
    m(n, i) {
      ht(e, n, i), t = !0;
    },
    p(n, i) {
      const s = {};
      i[0] & /*normalizedHierarchy*/
      16384 && (s.folders = /*normalizedHierarchy*/
      n[14].folders || []), i[0] & /*normalizedHierarchy*/
      16384 && (s.items = /*normalizedHierarchy*/
      n[14].items || []), i[0] & /*expanded*/
      512 && (s.expanded = /*expanded*/
      n[9]), i[0] & /*selectedValue*/
      32768 && (s.value = /*selectedValue*/
      n[15]), i[0] & /*checkedLeaves*/
      262144 && (s.checkedLeaves = /*checkedLeaves*/
      n[18]), i[1] & /*folderStates*/
      8 && (s.folderStates = /*folderStates*/
      n[34]), i[1] & /*checkboxes*/
      4 && (s.checkboxes = /*checkboxes*/
      n[33]), e.$set(s);
    },
    i(n) {
      t || (A(e.$$.fragment, n), t = !0);
    },
    o(n) {
      Z(e.$$.fragment, n), t = !1;
    },
    d(n) {
      ut(e, n);
    }
  };
}
function Nn(l) {
  let e, t, n, i;
  const s = [jn, Tn], c = [];
  function o(r, f) {
    return (
      /*searchResults*/
      r[13].length ? 0 : 1
    );
  }
  return e = o(l), t = c[e] = s[e](l), {
    c() {
      t.c(), n = wt();
    },
    m(r, f) {
      c[e].m(r, f), J(r, n, f), i = !0;
    },
    p(r, f) {
      let _ = e;
      e = o(r), e === _ ? c[e].p(r, f) : (ge(), Z(c[_], 1, 1, () => {
        c[_] = null;
      }), pe(), t = c[e], t ? t.p(r, f) : (t = c[e] = s[e](r), t.c()), A(t, 1), t.m(n.parentNode, n));
    },
    i(r) {
      i || (A(t), i = !0);
    },
    o(r) {
      Z(t), i = !1;
    },
    d(r) {
      r && W(n), c[e].d(r);
    }
  };
}
function Tn(l) {
  let e, t;
  return {
    c() {
      e = O("div"), t = ne(
        /*search_empty_label*/
        l[2]
      ), d(e, "class", "hierarchy-search-empty svelte-cc9n63");
    },
    m(n, i) {
      J(n, e, i), I(e, t);
    },
    p(n, i) {
      i[0] & /*search_empty_label*/
      4 && be(
        t,
        /*search_empty_label*/
        n[2]
      );
    },
    i: Ut,
    o: Ut,
    d(n) {
      n && W(e);
    }
  };
}
function jn(l) {
  let e = [], t = /* @__PURE__ */ new Map(), n, i, s = ot(
    /*searchResults*/
    l[13]
  );
  const c = (o) => (
    /*item*/
    o[100].search_key
  );
  for (let o = 0; o < s.length; o += 1) {
    let r = $t(l, s, o), f = c(r);
    t.set(f, e[o] = dl(f, r));
  }
  return {
    c() {
      for (let o = 0; o < e.length; o += 1)
        e[o].c();
      n = wt();
    },
    m(o, r) {
      for (let f = 0; f < e.length; f += 1)
        e[f] && e[f].m(o, r);
      J(o, n, r), i = !0;
    },
    p(o, r) {
      r[0] & /*compactSelection, searchResults, selectedValue, checkedLeaves, breadcrumbMode*/
      892928 | r[1] & /*folderStates, selectedLabelForItem, checkboxes, toggleEntry, closePanel*/
      8476 && (s = ot(
        /*searchResults*/
        o[13]
      ), ge(), e = Cn(e, r, c, 1, o, s, t, n.parentNode, Hn, dl, n, $t), pe());
    },
    i(o) {
      if (!i) {
        for (let r = 0; r < s.length; r += 1)
          A(e[r]);
        i = !0;
      }
    },
    o(o) {
      for (let r = 0; r < e.length; r += 1)
        Z(e[r]);
      i = !1;
    },
    d(o) {
      o && W(n);
      for (let r = 0; r < e.length; r += 1)
        e[r].d(o);
    }
  };
}
function cl(l) {
  let e, t, n, i;
  return {
    c() {
      e = O("span"), t = ye("svg"), n = ye("path"), d(n, "d", i = /*partial*/
      l[103] ? "M3.5 8h9" : "M3.5 8.3l3 3 6-6.6"), d(t, "viewBox", "0 0 16 16"), d(e, "class", "hierarchy-check"), d(e, "aria-hidden", "true"), $(
        e,
        "hierarchy-check-on",
        /*selected*/
        l[102]
      ), $(
        e,
        "hierarchy-check-partial",
        /*partial*/
        l[103]
      ), $(
        e,
        "hierarchy-check-covered",
        /*covered*/
        l[104] && !/*selected*/
        l[102]
      );
    },
    m(s, c) {
      J(s, e, c), I(e, t), I(t, n);
    },
    p(s, c) {
      c[0] & /*searchResults*/
      8192 | c[1] & /*folderStates*/
      8 && i !== (i = /*partial*/
      s[103] ? "M3.5 8h9" : "M3.5 8.3l3 3 6-6.6") && d(n, "d", i), c[0] & /*compactSelection, searchResults, checkedLeaves, selectedValue*/
      368640 | c[1] & /*folderStates*/
      8 && $(
        e,
        "hierarchy-check-on",
        /*selected*/
        s[102]
      ), c[0] & /*searchResults*/
      8192 | c[1] & /*folderStates*/
      8 && $(
        e,
        "hierarchy-check-partial",
        /*partial*/
        s[103]
      ), c[0] & /*compactSelection, searchResults, selectedValue, checkedLeaves*/
      368640 | c[1] & /*folderStates*/
      8 && $(
        e,
        "hierarchy-check-covered",
        /*covered*/
        s[104] && !/*selected*/
        s[102]
      );
    },
    d(s) {
      s && W(e);
    }
  };
}
function qn(l) {
  let e, t;
  return {
    c() {
      e = ye("path"), t = ye("path"), d(e, "d", "M5.25 2.75h6.05L15.75 7.2v10.05H5.25V2.75Z"), d(t, "d", "M11.25 2.95V7.3h4.3");
    },
    m(n, i) {
      J(n, e, i), J(n, t, i);
    },
    d(n) {
      n && (W(e), W(t));
    }
  };
}
function On(l) {
  let e, t;
  return {
    c() {
      e = ye("path"), t = ye("path"), d(e, "d", "M2.75 6.25h5.4l1.55 1.7h7.55c.55 0 1 .45 1 1v6.3c0 .55-.45 1-1 1H2.75c-.55 0-1-.45-1-1v-8c0-.55.45-1 1-1Z"), d(t, "d", "M2.25 7.95V5.6c0-.55.45-1 1-1h4.5l1.35 1.65");
    },
    m(n, i) {
      J(n, e, i), J(n, t, i);
    },
    d(n) {
      n && (W(e), W(t));
    }
  };
}
function Rn(l) {
  let e, t, n = se(
    /*item*/
    l[100]
  ) + "", i, s, c, o, r = (
    /*item*/
    l[100].help_id && fl(l)
  ), f = (
    /*item*/
    l[100].search_path && ul(l)
  );
  return {
    c() {
      e = O("span"), t = O("span"), i = ne(n), s = x(), r && r.c(), c = x(), f && f.c(), d(t, "class", "hierarchy-search-name svelte-cc9n63"), d(e, "class", "hierarchy-search-label svelte-cc9n63");
    },
    m(_, p) {
      J(_, e, p), I(e, t), I(t, i), I(e, s), r && r.m(e, null), I(e, c), f && f.m(e, null), o = !0;
    },
    p(_, p) {
      (!o || p[0] & /*searchResults*/
      8192) && n !== (n = se(
        /*item*/
        _[100]
      ) + "") && be(i, n), /*item*/
      _[100].help_id ? r ? (r.p(_, p), p[0] & /*searchResults*/
      8192 && A(r, 1)) : (r = fl(_), r.c(), A(r, 1), r.m(e, c)) : r && (ge(), Z(r, 1, 1, () => {
        r = null;
      }), pe()), /*item*/
      _[100].search_path ? f ? f.p(_, p) : (f = ul(_), f.c(), f.m(e, null)) : f && (f.d(1), f = null);
    },
    i(_) {
      o || (A(r), o = !0);
    },
    o(_) {
      Z(r), o = !1;
    },
    d(_) {
      _ && W(e), r && r.d(), f && f.d();
    }
  };
}
function Zn(l) {
  let e, t, n = (
    /*item*/
    l[100].search_display + ""
  ), i, s, c, o = (
    /*item*/
    l[100].help_id && hl(l)
  );
  return {
    c() {
      e = O("span"), t = O("span"), i = ne(n), s = x(), o && o.c(), d(e, "class", "hierarchy-search-label hierarchy-search-name svelte-cc9n63");
    },
    m(r, f) {
      J(r, e, f), I(e, t), I(t, i), I(e, s), o && o.m(e, null), c = !0;
    },
    p(r, f) {
      (!c || f[0] & /*searchResults*/
      8192) && n !== (n = /*item*/
      r[100].search_display + "") && be(i, n), /*item*/
      r[100].help_id ? o ? (o.p(r, f), f[0] & /*searchResults*/
      8192 && A(o, 1)) : (o = hl(r), o.c(), A(o, 1), o.m(e, null)) : o && (ge(), Z(o, 1, 1, () => {
        o = null;
      }), pe());
    },
    i(r) {
      c || (A(o), c = !0);
    },
    o(r) {
      Z(o), c = !1;
    },
    d(r) {
      r && W(e), o && o.d();
    }
  };
}
function fl(l) {
  let e, t;
  return e = new ct({
    props: {
      popup: (
        /*item*/
        l[100].help_id
      ),
      name: se(
        /*item*/
        l[100]
      ),
      closePanel: (
        /*closePanel*/
        l[44]
      )
    }
  }), {
    c() {
      ft(e.$$.fragment);
    },
    m(n, i) {
      ht(e, n, i), t = !0;
    },
    p(n, i) {
      const s = {};
      i[0] & /*searchResults*/
      8192 && (s.popup = /*item*/
      n[100].help_id), i[0] & /*searchResults*/
      8192 && (s.name = se(
        /*item*/
        n[100]
      )), e.$set(s);
    },
    i(n) {
      t || (A(e.$$.fragment, n), t = !0);
    },
    o(n) {
      Z(e.$$.fragment, n), t = !1;
    },
    d(n) {
      ut(e, n);
    }
  };
}
function ul(l) {
  let e, t, n = (
    /*item*/
    l[100].search_path + ""
  ), i, s;
  return {
    c() {
      e = O("span"), t = ne("["), i = ne(n), s = ne("]"), d(e, "class", "hierarchy-search-path svelte-cc9n63");
    },
    m(c, o) {
      J(c, e, o), I(e, t), I(e, i), I(e, s);
    },
    p(c, o) {
      o[0] & /*searchResults*/
      8192 && n !== (n = /*item*/
      c[100].search_path + "") && be(i, n);
    },
    d(c) {
      c && W(e);
    }
  };
}
function hl(l) {
  let e, t;
  return e = new ct({
    props: {
      popup: (
        /*item*/
        l[100].help_id
      ),
      name: se(
        /*item*/
        l[100]
      ),
      closePanel: (
        /*closePanel*/
        l[44]
      )
    }
  }), {
    c() {
      ft(e.$$.fragment);
    },
    m(n, i) {
      ht(e, n, i), t = !0;
    },
    p(n, i) {
      const s = {};
      i[0] & /*searchResults*/
      8192 && (s.popup = /*item*/
      n[100].help_id), i[0] & /*searchResults*/
      8192 && (s.name = se(
        /*item*/
        n[100]
      )), e.$set(s);
    },
    i(n) {
      t || (A(e.$$.fragment, n), t = !0);
    },
    o(n) {
      Z(e.$$.fragment, n), t = !1;
    },
    d(n) {
      ut(e, n);
    }
  };
}
function dl(l, e) {
  let t, n, i, s, c, o, r, f, _, p, h, u, m, z, j, P = (
    /*checkboxes*/
    e[33] && cl(e)
  );
  function B(C, w) {
    return (
      /*item*/
      C[100].search_folder ? On : qn
    );
  }
  let y = B(e), D = y(e);
  const E = [Zn, Rn], k = [];
  function g(C, w) {
    return (
      /*breadcrumbMode*/
      C[19] ? 0 : 1
    );
  }
  r = g(e), f = k[r] = E[r](e);
  function v() {
    return (
      /*click_handler_1*/
      e[80](
        /*item*/
        e[100],
        /*covered*/
        e[104]
      )
    );
  }
  function L(...C) {
    return (
      /*keydown_handler*/
      e[81](
        /*item*/
        e[100],
        /*covered*/
        e[104],
        ...C
      )
    );
  }
  return {
    key: l,
    first: null,
    c() {
      t = O("div"), n = O("span"), i = x(), P && P.c(), s = x(), c = ye("svg"), D.c(), o = x(), f.c(), _ = x(), d(n, "class", "hierarchy-search-spacer svelte-cc9n63"), d(c, "class", "hierarchy-search-icon svelte-cc9n63"), d(c, "viewBox", "0 0 20 20"), d(c, "aria-hidden", "true"), d(t, "class", "hierarchy-search-row svelte-cc9n63"), d(t, "title", p = /*covered*/
      e[104] && !/*selected*/
      e[102] ? "Included by a selected folder" : (
        /*item*/
        e[100].search_display || /*selectedLabelForItem*/
        e[35](
          /*item*/
          e[100]
        )
      )), d(t, "role", "button"), d(t, "tabindex", "0"), d(t, "aria-pressed", h = /*partial*/
      e[103] ? "mixed" : !!/*selected*/
      e[102]), d(t, "aria-label", u = /*item*/
      e[100].help_id ? (
        /*item*/
        e[100].search_display
      ) : void 0), $(
        t,
        "hierarchy-search-row-check",
        /*checkboxes*/
        e[33]
      ), $(
        t,
        "hierarchy-search-row-selected",
        /*selected*/
        e[102]
      ), $(
        t,
        "hierarchy-search-row-covered",
        /*covered*/
        e[104] && !/*selected*/
        e[102]
      ), this.first = t;
    },
    m(C, w) {
      J(C, t, w), I(t, n), I(t, i), P && P.m(t, null), I(t, s), I(t, c), D.m(c, null), I(t, o), k[r].m(t, null), I(t, _), m = !0, z || (j = [
        te(t, "click", v),
        te(t, "keydown", L)
      ], z = !0);
    },
    p(C, w) {
      e = C, /*checkboxes*/
      e[33] ? P ? P.p(e, w) : (P = cl(e), P.c(), P.m(t, s)) : P && (P.d(1), P = null), y !== (y = B(e)) && (D.d(1), D = y(e), D && (D.c(), D.m(c, null)));
      let G = r;
      r = g(e), r === G ? k[r].p(e, w) : (ge(), Z(k[G], 1, 1, () => {
        k[G] = null;
      }), pe(), f = k[r], f ? f.p(e, w) : (f = k[r] = E[r](e), f.c()), A(f, 1), f.m(t, _)), (!m || w[0] & /*compactSelection, searchResults, selectedValue, checkedLeaves*/
      368640 | w[1] & /*folderStates*/
      8 && p !== (p = /*covered*/
      e[104] && !/*selected*/
      e[102] ? "Included by a selected folder" : (
        /*item*/
        e[100].search_display || /*selectedLabelForItem*/
        e[35](
          /*item*/
          e[100]
        )
      ))) && d(t, "title", p), (!m || w[0] & /*searchResults, compactSelection, checkedLeaves, selectedValue*/
      368640 | w[1] & /*folderStates*/
      8 && h !== (h = /*partial*/
      e[103] ? "mixed" : !!/*selected*/
      e[102])) && d(t, "aria-pressed", h), (!m || w[0] & /*searchResults*/
      8192 && u !== (u = /*item*/
      e[100].help_id ? (
        /*item*/
        e[100].search_display
      ) : void 0)) && d(t, "aria-label", u), (!m || w[1] & /*checkboxes*/
      4) && $(
        t,
        "hierarchy-search-row-check",
        /*checkboxes*/
        e[33]
      ), (!m || w[0] & /*compactSelection, searchResults, checkedLeaves, selectedValue*/
      368640 | w[1] & /*folderStates*/
      8) && $(
        t,
        "hierarchy-search-row-selected",
        /*selected*/
        e[102]
      ), (!m || w[0] & /*compactSelection, searchResults, selectedValue, checkedLeaves*/
      368640 | w[1] & /*folderStates*/
      8) && $(
        t,
        "hierarchy-search-row-covered",
        /*covered*/
        e[104] && !/*selected*/
        e[102]
      );
    },
    i(C) {
      m || (A(f), m = !0);
    },
    o(C) {
      Z(f), m = !1;
    },
    d(C) {
      C && W(t), P && P.d(), D.d(), k[r].d(), z = !1, St(j);
    }
  };
}
function _l(l) {
  let e, t;
  return {
    c() {
      e = O("div"), t = ne(
        /*info*/
        l[5]
      ), d(e, "class", "hierarchy-selector-info svelte-cc9n63");
    },
    m(n, i) {
      J(n, e, i), I(e, t);
    },
    p(n, i) {
      i[0] & /*info*/
      32 && be(
        t,
        /*info*/
        n[5]
      );
    },
    d(n) {
      n && W(e);
    }
  };
}
function Gn(l) {
  let e, t, n = (
    /*visible*/
    l[1] && el(l)
  );
  return {
    c() {
      n && n.c(), e = wt();
    },
    m(i, s) {
      n && n.m(i, s), J(i, e, s), t = !0;
    },
    p(i, s) {
      /*visible*/
      i[1] ? n ? (n.p(i, s), s[0] & /*visible*/
      2 && A(n, 1)) : (n = el(i), n.c(), A(n, 1), n.m(e.parentNode, e)) : n && (ge(), Z(n, 1, 1, () => {
        n = null;
      }), pe());
    },
    i(i) {
      t || (A(n), t = !0);
    },
    o(i) {
      Z(n), t = !1;
    },
    d(i) {
      i && W(e), n && n.d(i);
    }
  };
}
const tt = 28, Ge = 8, lt = 6, Ke = 8;
function it(l) {
  return Array.isArray(l) ? l.map((e) => String(e)) : l == null || l === "" ? [] : [String(l)];
}
function nt(l, e) {
  return [...new Set(it(l).filter((t) => e.has(t)))];
}
function Kn(l, e) {
  const t = {
    folders: (l == null ? void 0 : l.folders) || [],
    items: (l == null ? void 0 : l.items) || []
  };
  return e ? {
    folders: Il(t.folders),
    items: Ml(t.items)
  } : Fl(t);
}
function Fl(l) {
  return {
    ...l,
    folders: (l.folders || []).map((e) => Fl(e)),
    items: (l.items || []).map((e) => ({ ...e }))
  };
}
function Il(l) {
  return l.map((e) => ({
    ...e,
    folders: Il(e.folders || []),
    items: Ml(e.items || [])
  })).sort((e, t) => Qe(e).localeCompare(Qe(t), void 0, { sensitivity: "base" }));
}
function Ml(l) {
  return l.map((e) => ({ ...e })).sort((e, t) => se(e).localeCompare(se(t), void 0, { sensitivity: "base" }));
}
function Qe(l) {
  return String(l.name || l.path || "");
}
function se(l) {
  return String(l.name || l.path || l.value || "");
}
function Me(l) {
  return String(l.value || l.path || l.name || "");
}
function Le(l) {
  return l.value === void 0 || l.value === null ? "" : String(l.value);
}
function Qn(l) {
  const e = {}, t = /* @__PURE__ */ new Set(), n = {}, i = /* @__PURE__ */ new Set();
  function s(o, r) {
    e[o] || (e[o] = []), e[o].push(r);
  }
  function c(o, r) {
    const f = /* @__PURE__ */ new Set();
    for (const _ of o.items || []) {
      const p = Me(_);
      s(p, r), i.add(p), f.add(p);
    }
    for (const _ of o.folders || []) {
      const p = Le(_);
      p && (s(p, r), t.add(p));
      const h = c(_, p ? [...r, p] : r);
      for (const u of h) f.add(u);
      p && (n[p] = [.../* @__PURE__ */ new Set([...n[p] || [], ...h])]);
    }
    return f;
  }
  return c(l, []), {
    ancestorsByValue: e,
    folderValues: t,
    membersByFolder: n,
    leafValues: i
  };
}
function Wn(l, e) {
  const t = {};
  for (const [n, i] of Object.entries(l)) {
    const s = i.filter((c) => e.has(c)).length;
    t[n] = {
      all: i.length > 0 && s === i.length,
      partial: s > 0 && s < i.length
    };
  }
  return t;
}
function Ll(l, e) {
  return l.search_ancestors.some((t) => e.includes(t));
}
function ml(l, e = "") {
  const t = String(l.path || "");
  if (t) return t;
  const n = Qe(l);
  return e && n ? `${e}/${n}` : n;
}
function vt(l, e = "") {
  const t = String(l.path || "");
  if (t) return t;
  const n = se(l);
  return e && n ? `${e}/${n}` : n;
}
function Jn(l) {
  return String(l || "").split("/").map((e) => e.trim()).filter(Boolean);
}
function Un(l, e) {
  return l.map((t) => {
    const n = String(t.search_name || se(t)), i = String(t.search_path || ""), s = String(t.search_text || n), c = String(t.search_display || n);
    return {
      item: t,
      index: s.toLowerCase().indexOf(e),
      name: c,
      sort_name: s,
      path: i
    };
  }).filter((t) => t.index > -1).sort((t, n) => t.index - n.index || t.sort_name.localeCompare(n.sort_name, void 0, { sensitivity: "base" }) || t.path.localeCompare(n.path, void 0, { sensitivity: "base" })).map((t) => t.item);
}
function Xn(l) {
  return l.replace(/\\/g, "/").replace(/\.[^/.]+$/, "");
}
function Yn(l) {
  return document.body.appendChild(l), {
    destroy() {
      l.remove();
    }
  };
}
function $n(l, e, t) {
  let n, i, s, c, o, r, f, _, p, h, u, m, z, j, P, B, y, D, E, { elem_id: k = "" } = e, { elem_classes: g = [] } = e, { visible: v = !0 } = e, { value: L = [] } = e, { hierarchy: C = { folders: [], items: [] } } = e, { height: w = 10 } = e, { display_mode: G = "file" } = e, { breadcrumb_separator: K = " " } = e, { sort_hierarchy: X = !0 } = e, { search_empty_label: b = "No matches" } = e, { show_placeholder: V = !1 } = e, { label: R = "Hierarchy Selector" } = e, { info: Ne = void 0 } = e, { show_label: Ft = !0 } = e, { container: _t = !0 } = e, { scale: We = null } = e, { min_width: Je = void 0 } = e, { interactive: fe = !0 } = e, { gradio: N } = e, Ce, Te, Be, De, je, ze = !1, Ee = !1, He = /* @__PURE__ */ new Set(), ae = "", Ve = null, qe = null, It = {}, mt = {}, Mt = {}, Ue = /* @__PURE__ */ new Set(), Oe = {}, we = /* @__PURE__ */ new Set(), Lt = "";
  const Pl = `hierarchy-selector-${Math.random().toString(36).slice(2)}`;
  function Bl(a) {
    return pt(a);
  }
  function Hl(a, F, M) {
    const H = /* @__PURE__ */ Object.create(null), U = /* @__PURE__ */ Object.create(null);
    function ie(le, he = "") {
      for (const T of le.items || [])
        H[Me(T)] = pt(T, he), T.help_id && (U[Me(T)] = T.help_id);
      for (const T of le.folders || []) {
        const re = ml(T, he);
        Le(T) && (H[Le(T)] = Re(re)), ie(T, re);
      }
    }
    return ie(a), { itemLabels: H, itemHelp: U };
  }
  function Vl(a, F) {
    const M = Mt[a];
    return !!M && M.every((H) => H.some((U) => F.has(U)));
  }
  function Cl(a) {
    const F = new Set(a);
    return a.filter((M) => !Vl(M, F));
  }
  function Dl(a) {
    const F = Jn(a);
    return F.length ? F.join(K) : String(a || "");
  }
  function Re(a) {
    return c ? Dl(a) : a;
  }
  function pt(a, F = "") {
    return Re(a.display_path || vt(a, F) || String(a.value || ""));
  }
  function zl(a, F = "") {
    return c ? Re(vt(a, F)) : String(a.search_name || se(a));
  }
  function El(a, F, M) {
    const H = [];
    function U(ie, le = "", he = []) {
      for (const T of ie.items || []) {
        const re = vt(T, le), Fe = re.lastIndexOf("/"), $e = Fe > -1 ? re.slice(0, Fe) : le;
        H.push({
          ...T,
          search_key: `i:${Me(T)}`,
          search_ancestors: he,
          search_name: T.search_name || se(T),
          search_path: $e,
          search_text: zl(T, le),
          search_display: pt(T, le)
        });
      }
      for (const T of ie.folders || []) {
        const re = ml(T, le), Fe = Le(T);
        Fe && H.push({
          ...T,
          search_folder: !0,
          search_key: `f:${re}`,
          search_ancestors: he,
          search_name: Qe(T),
          search_path: le,
          search_text: c ? Re(re) : Qe(T),
          search_display: Re(re)
        }), U(T, re, Fe ? [...he, Fe] : he);
      }
    }
    return U(a), H;
  }
  function Al(a) {
    return It[a] || Xn(a);
  }
  function ue(a, F = "change", M = void 0) {
    var H, U, ie;
    t(52, L = i ? nt(a, we) : it(a)), (H = N == null ? void 0 : N.dispatch) == null || H.call(N, "input"), F === "select" && ((U = N == null ? void 0 : N.dispatch) == null || U.call(N, "select", M)), (ie = N == null ? void 0 : N.dispatch) == null || ie.call(N, "change"), et().then(Se);
  }
  function Pt(a, F = !1) {
    if (!fe) return;
    const M = Me(a);
    if (i) {
      const H = r.has(M);
      ue(
        H ? n.filter((U) => U !== M) : [...n, M],
        "select",
        { value: M, selected: !H }
      );
      return;
    }
    n.includes(M) ? ue(n.filter((H) => H !== M), "select", { value: M, selected: !1 }) : F || ue([...n, M], "select", { value: M, selected: !0 });
  }
  function Bt(a, F = !1) {
    if (!fe) return;
    const M = Le(a);
    if (i) {
      const H = nt(Oe[M] || [], we);
      if (!M || H.length === 0) return;
      const U = H.every((le) => r.has(le)), ie = U ? n.filter((le) => !H.includes(le)) : [...n, ...H];
      ue(ie, "select", { value: H, selected: !U });
      return;
    }
    n.includes(M) ? ue(n.filter((H) => H !== M), "select", { value: M, selected: !1 }) : F || ue(Cl([...n, M]), "select", { value: M, selected: !0 });
  }
  function Xe(a, F) {
    a.search_folder ? Bt(a, F) : Pt(a, F);
  }
  function gt(a) {
    if (!fe) return;
    const F = n.filter((M, H) => H !== a);
    ue(F, "select", {
      value: n[a],
      selected: !1
    });
  }
  function Nl() {
    if (!fe || n.length === 0) return;
    const a = n;
    t(10, ae = ""), ue([], "select", { value: a, selected: !1 });
  }
  function Tl() {
    if (!fe || !i) return;
    const a = [...we];
    ue(a, "select", { value: a, selected: !0 });
  }
  function jl(a) {
    He.has(a) ? He.delete(a) : He.add(a), t(9, He = new Set(He)), et().then(Se);
  }
  function Se() {
    var $e;
    if (!Te || !ze) return;
    const a = Te.getBoundingClientRect(), F = Math.max(tt + Ge, je ? Math.ceil(je.scrollHeight + Ge) : tt + Ge), M = P ? F : y, H = a.top - Ke - lt, U = window.innerHeight - a.bottom - Ke - lt, ie = U > H && ((($e = s.folders[0]) == null ? void 0 : $e.section) || H < M), le = Math.max(tt + Ge, ie ? U : H), he = Math.min(M, le), T = ie ? a.bottom + lt : Math.max(Ke, a.top - he - lt), re = Math.max(Ke, a.left), Fe = Math.max(240, Math.min(a.width, window.innerWidth - re - Ke));
    t(28, Lt = `top:${Math.round(T)}px;left:${Math.round(re)}px;width:${Math.round(Fe)}px;height:${Math.round(he)}px;`);
  }
  function Ye() {
    var F;
    if (!fe) return;
    const a = Ee;
    t(8, ze = !0), t(64, Ee = !0), a || (F = N == null ? void 0 : N.dispatch) == null || F.call(N, "focus"), et().then(() => {
      Be == null || Be.focus(), Se();
    });
  }
  function bt() {
    var a;
    !ze && !Ee || (t(8, ze = !1), t(64, Ee = !1), t(10, ae = ""), (a = N == null ? void 0 : N.dispatch) == null || a.call(N, "blur"));
  }
  function ql() {
    Ye();
  }
  function Ol(a) {
    t(10, ae = a.currentTarget.value), Ye();
  }
  function Rl(a) {
    var F, M, H, U;
    !fe || a.target === Be || (M = (F = a.target).closest) != null && M.call(F, "button") || (U = (H = a.target).closest) != null && U.call(H, ".hierarchy-selector-chip") || (a.preventDefault(), Ye());
  }
  function Ht(a) {
    Ce != null && Ce.contains(a.target) || De != null && De.contains(a.target) || bt();
  }
  function Vt(a, F) {
    var M;
    fe && (t(25, Ve = a), (M = F.dataTransfer) == null || M.setData("text/plain", String(a)), F.dataTransfer && (F.dataTransfer.effectAllowed = "move"));
  }
  function Zl() {
    t(25, Ve = null), t(26, qe = null);
  }
  function Ct(a, F) {
    if (F.preventDefault(), Ve === null || Ve === a) return;
    const M = [...n], [H] = M.splice(Ve, 1);
    M.splice(a, 0, H), t(25, Ve = null), t(26, qe = null), ue(M);
  }
  function Gl(a) {
    a.key === "Escape" ? (a.preventDefault(), ae ? t(10, ae = "") : bt()) : a.key === "Enter" && u && m.length ? (a.preventDefault(), Xe(m[0], Ll(m[0], n))) : a.key === "ArrowDown" ? (a.preventDefault(), Ye()) : a.key === "Backspace" && !ae && _.length && gt(n.length - 1);
  }
  function Kl() {
    return i ? nt(L, we) : it(L);
  }
  En(() => {
    document.addEventListener("pointerdown", Ht, !0), window.addEventListener("resize", Se), window.addEventListener("scroll", Se, !0);
  }), zn(() => {
    document.removeEventListener("pointerdown", Ht, !0), window.removeEventListener("resize", Se), window.removeEventListener("scroll", Se, !0);
  });
  const Ql = (a) => gt(a), Wl = (a, F) => Vt(a, F), Jl = (a, F) => {
    F.preventDefault(), t(26, qe = a);
  }, Ul = () => t(26, qe = null), Xl = (a, F) => Ct(a, F);
  function Yl(a) {
    Ze[a ? "unshift" : "push"](() => {
      Be = a, t(22, Be);
    });
  }
  function $l() {
    ae = this.value, t(10, ae);
  }
  function xl(a) {
    Ze[a ? "unshift" : "push"](() => {
      Te = a, t(21, Te);
    });
  }
  const en = (a, F) => Xe(a, F), tn = (a, F, M) => {
    (M.key === "Enter" || M.key === " ") && (M.preventDefault(), Xe(a, F));
  };
  function ln(a) {
    Ze[a ? "unshift" : "push"](() => {
      je = a, t(24, je);
    });
  }
  function nn(a) {
    Ze[a ? "unshift" : "push"](() => {
      De = a, t(23, De);
    });
  }
  function rn(a) {
    Ze[a ? "unshift" : "push"](() => {
      Ce = a, t(20, Ce);
    });
  }
  return l.$$set = (a) => {
    "elem_id" in a && t(0, k = a.elem_id), "elem_classes" in a && t(53, g = a.elem_classes), "visible" in a && t(1, v = a.visible), "value" in a && t(52, L = a.value), "hierarchy" in a && t(54, C = a.hierarchy), "height" in a && t(55, w = a.height), "display_mode" in a && t(56, G = a.display_mode), "breadcrumb_separator" in a && t(57, K = a.breadcrumb_separator), "sort_hierarchy" in a && t(58, X = a.sort_hierarchy), "search_empty_label" in a && t(2, b = a.search_empty_label), "show_placeholder" in a && t(3, V = a.show_placeholder), "label" in a && t(4, R = a.label), "info" in a && t(5, Ne = a.info), "show_label" in a && t(6, Ft = a.show_label), "container" in a && t(59, _t = a.container), "scale" in a && t(60, We = a.scale), "min_width" in a && t(61, Je = a.min_width), "interactive" in a && t(7, fe = a.interactive), "gradio" in a && t(62, N = a.gradio);
  }, l.$$.update = () => {
    l.$$.dirty[1] & /*hierarchy*/
    8388608 && t(16, i = (C == null ? void 0 : C.compact_selection) === !0), l.$$.dirty[1] & /*hierarchy, sort_hierarchy*/
    142606336 && t(14, s = Kn(C, X)), l.$$.dirty[0] & /*normalizedHierarchy*/
    16384 && t(11, { ancestorsByValue: Mt, folderValues: Ue, membersByFolder: Oe, leafValues: we } = Qn(s), Ue, (t(65, Oe), t(14, s), t(54, C), t(58, X)), (t(12, we), t(14, s), t(54, C), t(58, X))), l.$$.dirty[0] & /*compactSelection, leafValues*/
    69632 | l.$$.dirty[1] & /*value*/
    2097152 && t(15, n = i ? nt(L, we) : it(L)), l.$$.dirty[1] & /*display_mode*/
    33554432 && t(19, c = G === "breadcrumb"), l.$$.dirty[0] & /*normalizedHierarchy, breadcrumbMode*/
    540672 | l.$$.dirty[1] & /*breadcrumb_separator*/
    67108864 && t(27, { itemLabels: It, itemHelp: mt } = Hl(s), mt), l.$$.dirty[0] & /*normalizedHierarchy, breadcrumbMode*/
    540672 | l.$$.dirty[1] & /*breadcrumb_separator*/
    67108864 && t(71, o = El(s)), l.$$.dirty[0] & /*compactSelection, selectedValue*/
    98304 && t(18, r = i ? new Set(n) : null), l.$$.dirty[0] & /*compactSelection, checkedLeaves*/
    327680 | l.$$.dirty[2] & /*membersByFolder*/
    8 && t(34, f = i ? Wn(Oe, r) : null), l.$$.dirty[0] & /*compactSelection, checkedLeaves, selectedValue*/
    360448 && t(29, _ = i && r.size > 5 ? [] : n), l.$$.dirty[0] & /*folderValues*/
    2048 && t(33, p = Ue.size > 0), l.$$.dirty[0] & /*searchQuery*/
    1024 && t(70, h = ae.trim().toLowerCase()), l.$$.dirty[2] & /*searchTerm*/
    256 && t(17, u = h.length > 0), l.$$.dirty[0] & /*searchMode*/
    131072 | l.$$.dirty[2] & /*flatItems, searchTerm*/
    768 && t(13, m = u ? Un(o, h) : []), l.$$.dirty[0] & /*elem_id*/
    1 && t(32, z = k ? `${k}-panel` : `${Pl}-panel`), l.$$.dirty[1] & /*height*/
    16777216 && t(69, j = Number(w)), l.$$.dirty[2] & /*heightRows*/
    128 && t(67, P = j === 0), l.$$.dirty[2] & /*autoPanelHeight, heightRows*/
    160 && t(68, B = P ? 0 : Math.max(10, j || 10)), l.$$.dirty[2] & /*panelRows*/
    64 && t(66, y = B * tt + Ge), l.$$.dirty[0] & /*compactSelection*/
    65536 | l.$$.dirty[1] & /*container, elem_classes*/
    272629760 | l.$$.dirty[2] & /*focused*/
    4 && t(31, D = [
      "hierarchy-selector",
      i ? "hierarchy-selector-compact" : "",
      _t ? "hierarchy-selector-container" : "",
      Ee ? "hierarchy-selector-focused" : "",
      ...Array.isArray(g) ? g : []
    ].filter(Boolean).join(" ")), l.$$.dirty[1] & /*scale, min_width*/
    1610612736 && t(30, E = [
      We !== null ? `flex-grow:${We};` : "",
      Je !== void 0 ? `min-width:${Je}px;` : ""
    ].join("")), l.$$.dirty[0] & /*open, selectedValue, searchQuery, expanded, normalizedHierarchy, searchResults*/
    59136 | l.$$.dirty[2] & /*autoPanelHeight, panelHeight*/
    48 && ze && (n || ae || He || s || m || P || y) && et().then(Se);
  }, [
    k,
    v,
    b,
    V,
    R,
    Ne,
    Ft,
    fe,
    ze,
    He,
    ae,
    Ue,
    we,
    m,
    s,
    n,
    i,
    u,
    r,
    c,
    Ce,
    Te,
    Be,
    De,
    je,
    Ve,
    qe,
    mt,
    Lt,
    _,
    E,
    D,
    z,
    p,
    f,
    Bl,
    Al,
    Pt,
    Bt,
    Xe,
    gt,
    Nl,
    Tl,
    jl,
    bt,
    ql,
    Ol,
    Rl,
    Vt,
    Zl,
    Ct,
    Gl,
    L,
    g,
    C,
    w,
    G,
    K,
    X,
    _t,
    We,
    Je,
    N,
    Kl,
    Ee,
    Oe,
    y,
    P,
    B,
    j,
    h,
    o,
    Ql,
    Wl,
    Jl,
    Ul,
    Xl,
    Yl,
    $l,
    xl,
    en,
    tn,
    ln,
    nn,
    rn
  ];
}
class xn extends In {
  constructor(e) {
    super(), Bn(
      this,
      e,
      $n,
      Gn,
      Vn,
      {
        elem_id: 0,
        elem_classes: 53,
        visible: 1,
        value: 52,
        hierarchy: 54,
        height: 55,
        display_mode: 56,
        breadcrumb_separator: 57,
        sort_hierarchy: 58,
        search_empty_label: 2,
        show_placeholder: 3,
        label: 4,
        info: 5,
        show_label: 6,
        container: 59,
        scale: 60,
        min_width: 61,
        interactive: 7,
        gradio: 62,
        get_value: 63
      },
      null,
      [-1, -1, -1, -1]
    );
  }
  get elem_id() {
    return this.$$.ctx[0];
  }
  set elem_id(e) {
    this.$$set({ elem_id: e }), Y();
  }
  get elem_classes() {
    return this.$$.ctx[53];
  }
  set elem_classes(e) {
    this.$$set({ elem_classes: e }), Y();
  }
  get visible() {
    return this.$$.ctx[1];
  }
  set visible(e) {
    this.$$set({ visible: e }), Y();
  }
  get value() {
    return this.$$.ctx[52];
  }
  set value(e) {
    this.$$set({ value: e }), Y();
  }
  get hierarchy() {
    return this.$$.ctx[54];
  }
  set hierarchy(e) {
    this.$$set({ hierarchy: e }), Y();
  }
  get height() {
    return this.$$.ctx[55];
  }
  set height(e) {
    this.$$set({ height: e }), Y();
  }
  get display_mode() {
    return this.$$.ctx[56];
  }
  set display_mode(e) {
    this.$$set({ display_mode: e }), Y();
  }
  get breadcrumb_separator() {
    return this.$$.ctx[57];
  }
  set breadcrumb_separator(e) {
    this.$$set({ breadcrumb_separator: e }), Y();
  }
  get sort_hierarchy() {
    return this.$$.ctx[58];
  }
  set sort_hierarchy(e) {
    this.$$set({ sort_hierarchy: e }), Y();
  }
  get search_empty_label() {
    return this.$$.ctx[2];
  }
  set search_empty_label(e) {
    this.$$set({ search_empty_label: e }), Y();
  }
  get show_placeholder() {
    return this.$$.ctx[3];
  }
  set show_placeholder(e) {
    this.$$set({ show_placeholder: e }), Y();
  }
  get label() {
    return this.$$.ctx[4];
  }
  set label(e) {
    this.$$set({ label: e }), Y();
  }
  get info() {
    return this.$$.ctx[5];
  }
  set info(e) {
    this.$$set({ info: e }), Y();
  }
  get show_label() {
    return this.$$.ctx[6];
  }
  set show_label(e) {
    this.$$set({ show_label: e }), Y();
  }
  get container() {
    return this.$$.ctx[59];
  }
  set container(e) {
    this.$$set({ container: e }), Y();
  }
  get scale() {
    return this.$$.ctx[60];
  }
  set scale(e) {
    this.$$set({ scale: e }), Y();
  }
  get min_width() {
    return this.$$.ctx[61];
  }
  set min_width(e) {
    this.$$set({ min_width: e }), Y();
  }
  get interactive() {
    return this.$$.ctx[7];
  }
  set interactive(e) {
    this.$$set({ interactive: e }), Y();
  }
  get gradio() {
    return this.$$.ctx[62];
  }
  set gradio(e) {
    this.$$set({ gradio: e }), Y();
  }
  get get_value() {
    return this.$$.ctx[63];
  }
}
export {
  xn as default
};
