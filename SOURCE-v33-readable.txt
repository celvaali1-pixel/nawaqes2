/* ===== SOURCE SNAPSHOT - نواقص الصيدلية (build 22) =====
   Readable form of the live bundle 7-app.js, build marker 1797258073159 (on screen: "v22"),
   recovered from the v21 bundle, formatted with prettier, then edited for v22: the mic failure
   messages now differ per error code (network / service-not-allowed / audio-capture / no-speech /
   not-allowed / aborted).
   NOT loaded by the page: index.html loads only 7-app.js. Nothing in this file runs.
   To change the app: edit here, minify (npx terser in.js --compress --mangle -o out.js), save the
   result as 7-app.js, upload it over the existing 7-app.js under that exact name, bump
   window.__shver in index.html, then reload the live URL at phone width.
   Data lives in localStorage key shortages.v2; items carry section meds|acc.
   ============================================================ */
/* ===== SOURCE SNAPSHOT - نواقص الصيدلية (build 21) =====
   Readable form of the live bundle 7-app.js, build marker 1797162999492 (on screen: "v21"),
   recovered by decoding the bundle and formatting it with prettier on 2026-12-13.
   NOT loaded by the page: index.html loads only 7-app.js. Nothing in this file runs.
   To change the app: edit here, save the result as 7-app.js, upload it over the existing
   7-app.js under that exact name, bump window.__shver in index.html, then reload the live
   URL at phone width. Data lives in localStorage key shortages.v2; items carry section meds|acc.
   ============================================================ */
(() => {
  var sm = Object.create;
  var hi = Object.defineProperty,
    am = Object.defineProperties,
    cm = Object.getOwnPropertyDescriptor,
    dm = Object.getOwnPropertyDescriptors,
    fm = Object.getOwnPropertyNames,
    ya = Object.getOwnPropertySymbols,
    pm = Object.getPrototypeOf,
    wa = Object.prototype.hasOwnProperty,
    mm = Object.prototype.propertyIsEnumerable;
  var mi = (e, t, n) =>
      t in e
        ? hi(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
        : (e[t] = n),
    ve = (e, t) => {
      for (var n in t || (t = {})) wa.call(t, n) && mi(e, n, t[n]);
      if (ya) for (var n of ya(t)) mm.call(t, n) && mi(e, n, t[n]);
      return e;
    },
    ye = (e, t) => am(e, dm(t));
  var mt = (e, t) => () => (
    t || e((t = { exports: {} }).exports, t),
    t.exports
  );
  var hm = (e, t, n, r) => {
    if ((t && typeof t == "object") || typeof t == "function")
      for (let l of fm(t))
        !wa.call(e, l) &&
          l !== n &&
          hi(e, l, {
            get: () => t[l],
            enumerable: !(r = cm(t, l)) || r.enumerable,
          });
    return e;
  };
  var ht = (e, t, n) => (
    (n = e != null ? sm(pm(e)) : {}),
    hm(
      t || !e || !e.__esModule
        ? hi(n, "default", { value: e, enumerable: !0 })
        : n,
      e,
    )
  );
  var ka = (e, t, n) => mi(e, typeof t != "symbol" ? t + "" : t, n);
  var Da = mt((O) => {
    "use strict";
    var fr = Symbol.for("react.element"),
      gm = Symbol.for("react.portal"),
      vm = Symbol.for("react.fragment"),
      ym = Symbol.for("react.strict_mode"),
      wm = Symbol.for("react.profiler"),
      km = Symbol.for("react.provider"),
      Sm = Symbol.for("react.context"),
      Nm = Symbol.for("react.forward_ref"),
      Cm = Symbol.for("react.suspense"),
      Em = Symbol.for("react.memo"),
      xm = Symbol.for("react.lazy"),
      Sa = Symbol.iterator;
    function _m(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (Sa && e[Sa]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var Ea = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      xa = Object.assign,
      _a = {};
    function Pn(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = _a),
        (this.updater = n || Ea));
    }
    Pn.prototype.isReactComponent = {};
    Pn.prototype.setState = function (e, t) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, e, t, "setState");
    };
    Pn.prototype.forceUpdate = function (e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function Pa() {}
    Pa.prototype = Pn.prototype;
    function vi(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = _a),
        (this.updater = n || Ea));
    }
    var yi = (vi.prototype = new Pa());
    yi.constructor = vi;
    xa(yi, Pn.prototype);
    yi.isPureReactComponent = !0;
    var Na = Array.isArray,
      Ta = Object.prototype.hasOwnProperty,
      wi = { current: null },
      La = { key: !0, ref: !0, __self: !0, __source: !0 };
    function za(e, t, n) {
      var r,
        l = {},
        o = null,
        i = null;
      if (t != null)
        for (r in (t.ref !== void 0 && (i = t.ref),
        t.key !== void 0 && (o = "" + t.key),
        t))
          Ta.call(t, r) && !La.hasOwnProperty(r) && (l[r] = t[r]);
      var s = arguments.length - 2;
      if (s === 1) l.children = n;
      else if (1 < s) {
        for (var c = Array(s), f = 0; f < s; f++) c[f] = arguments[f + 2];
        l.children = c;
      }
      if (e && e.defaultProps)
        for (r in ((s = e.defaultProps), s)) l[r] === void 0 && (l[r] = s[r]);
      return {
        $$typeof: fr,
        type: e,
        key: o,
        ref: i,
        props: l,
        _owner: wi.current,
      };
    }
    function Pm(e, t) {
      return {
        $$typeof: fr,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner,
      };
    }
    function ki(e) {
      return typeof e == "object" && e !== null && e.$$typeof === fr;
    }
    function Tm(e) {
      var t = { "=": "=0", ":": "=2" };
      return (
        "$" +
        e.replace(/[=:]/g, function (n) {
          return t[n];
        })
      );
    }
    var Ca = /\/+/g;
    function gi(e, t) {
      return typeof e == "object" && e !== null && e.key != null
        ? Tm("" + e.key)
        : t.toString(36);
    }
    function yl(e, t, n, r, l) {
      var o = typeof e;
      (o === "undefined" || o === "boolean") && (e = null);
      var i = !1;
      if (e === null) i = !0;
      else
        switch (o) {
          case "string":
          case "number":
            i = !0;
            break;
          case "object":
            switch (e.$$typeof) {
              case fr:
              case gm:
                i = !0;
            }
        }
      if (i)
        return (
          (i = e),
          (l = l(i)),
          (e = r === "" ? "." + gi(i, 0) : r),
          Na(l)
            ? ((n = ""),
              e != null && (n = e.replace(Ca, "$&/") + "/"),
              yl(l, t, n, "", function (f) {
                return f;
              }))
            : l != null &&
              (ki(l) &&
                (l = Pm(
                  l,
                  n +
                    (!l.key || (i && i.key === l.key)
                      ? ""
                      : ("" + l.key).replace(Ca, "$&/") + "/") +
                    e,
                )),
              t.push(l)),
          1
        );
      if (((i = 0), (r = r === "" ? "." : r + ":"), Na(e)))
        for (var s = 0; s < e.length; s++) {
          o = e[s];
          var c = r + gi(o, s);
          i += yl(o, t, n, c, l);
        }
      else if (((c = _m(e)), typeof c == "function"))
        for (e = c.call(e), s = 0; !(o = e.next()).done;)
          ((o = o.value), (c = r + gi(o, s++)), (i += yl(o, t, n, c, l)));
      else if (o === "object")
        throw (
          (t = String(e)),
          Error(
            "Objects are not valid as a React child (found: " +
              (t === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : t) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      return i;
    }
    function vl(e, t, n) {
      if (e == null) return e;
      var r = [],
        l = 0;
      return (
        yl(e, r, "", "", function (o) {
          return t.call(n, o, l++);
        }),
        r
      );
    }
    function Lm(e) {
      if (e._status === -1) {
        var t = e._result;
        ((t = t()),
          t.then(
            function (n) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 1), (e._result = n));
            },
            function (n) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 2), (e._result = n));
            },
          ),
          e._status === -1 && ((e._status = 0), (e._result = t)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var we = { current: null },
      wl = { transition: null },
      zm = {
        ReactCurrentDispatcher: we,
        ReactCurrentBatchConfig: wl,
        ReactCurrentOwner: wi,
      };
    function Ra() {
      throw Error("act(...) is not supported in production builds of React.");
    }
    O.Children = {
      map: vl,
      forEach: function (e, t, n) {
        vl(
          e,
          function () {
            t.apply(this, arguments);
          },
          n,
        );
      },
      count: function (e) {
        var t = 0;
        return (
          vl(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          vl(e, function (t) {
            return t;
          }) || []
        );
      },
      only: function (e) {
        if (!ki(e))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return e;
      },
    };
    O.Component = Pn;
    O.Fragment = vm;
    O.Profiler = wm;
    O.PureComponent = vi;
    O.StrictMode = ym;
    O.Suspense = Cm;
    O.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = zm;
    O.act = Ra;
    O.cloneElement = function (e, t, n) {
      if (e == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            e +
            ".",
        );
      var r = xa({}, e.props),
        l = e.key,
        o = e.ref,
        i = e._owner;
      if (t != null) {
        if (
          (t.ref !== void 0 && ((o = t.ref), (i = wi.current)),
          t.key !== void 0 && (l = "" + t.key),
          e.type && e.type.defaultProps)
        )
          var s = e.type.defaultProps;
        for (c in t)
          Ta.call(t, c) &&
            !La.hasOwnProperty(c) &&
            (r[c] = t[c] === void 0 && s !== void 0 ? s[c] : t[c]);
      }
      var c = arguments.length - 2;
      if (c === 1) r.children = n;
      else if (1 < c) {
        s = Array(c);
        for (var f = 0; f < c; f++) s[f] = arguments[f + 2];
        r.children = s;
      }
      return {
        $$typeof: fr,
        type: e.type,
        key: l,
        ref: o,
        props: r,
        _owner: i,
      };
    };
    O.createContext = function (e) {
      return (
        (e = {
          $$typeof: Sm,
          _currentValue: e,
          _currentValue2: e,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (e.Provider = { $$typeof: km, _context: e }),
        (e.Consumer = e)
      );
    };
    O.createElement = za;
    O.createFactory = function (e) {
      var t = za.bind(null, e);
      return ((t.type = e), t);
    };
    O.createRef = function () {
      return { current: null };
    };
    O.forwardRef = function (e) {
      return { $$typeof: Nm, render: e };
    };
    O.isValidElement = ki;
    O.lazy = function (e) {
      return { $$typeof: xm, _payload: { _status: -1, _result: e }, _init: Lm };
    };
    O.memo = function (e, t) {
      return { $$typeof: Em, type: e, compare: t === void 0 ? null : t };
    };
    O.startTransition = function (e) {
      var t = wl.transition;
      wl.transition = {};
      try {
        e();
      } finally {
        wl.transition = t;
      }
    };
    O.unstable_act = Ra;
    O.useCallback = function (e, t) {
      return we.current.useCallback(e, t);
    };
    O.useContext = function (e) {
      return we.current.useContext(e);
    };
    O.useDebugValue = function () {};
    O.useDeferredValue = function (e) {
      return we.current.useDeferredValue(e);
    };
    O.useEffect = function (e, t) {
      return we.current.useEffect(e, t);
    };
    O.useId = function () {
      return we.current.useId();
    };
    O.useImperativeHandle = function (e, t, n) {
      return we.current.useImperativeHandle(e, t, n);
    };
    O.useInsertionEffect = function (e, t) {
      return we.current.useInsertionEffect(e, t);
    };
    O.useLayoutEffect = function (e, t) {
      return we.current.useLayoutEffect(e, t);
    };
    O.useMemo = function (e, t) {
      return we.current.useMemo(e, t);
    };
    O.useReducer = function (e, t, n) {
      return we.current.useReducer(e, t, n);
    };
    O.useRef = function (e) {
      return we.current.useRef(e);
    };
    O.useState = function (e) {
      return we.current.useState(e);
    };
    O.useSyncExternalStore = function (e, t, n) {
      return we.current.useSyncExternalStore(e, t, n);
    };
    O.useTransition = function () {
      return we.current.useTransition();
    };
    O.version = "18.3.1";
  });
  var pr = mt((Gg, Ma) => {
    "use strict";
    Ma.exports = Da();
  });
  var Ha = mt((H) => {
    "use strict";
    function Ei(e, t) {
      var n = e.length;
      e.push(t);
      e: for (; 0 < n;) {
        var r = (n - 1) >>> 1,
          l = e[r];
        if (0 < kl(l, t)) ((e[r] = t), (e[n] = l), (n = r));
        else break e;
      }
    }
    function Qe(e) {
      return e.length === 0 ? null : e[0];
    }
    function Nl(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        e: for (var r = 0, l = e.length, o = l >>> 1; r < o;) {
          var i = 2 * (r + 1) - 1,
            s = e[i],
            c = i + 1,
            f = e[c];
          if (0 > kl(s, n))
            c < l && 0 > kl(f, s)
              ? ((e[r] = f), (e[c] = n), (r = c))
              : ((e[r] = s), (e[i] = n), (r = i));
          else if (c < l && 0 > kl(f, n)) ((e[r] = f), (e[c] = n), (r = c));
          else break e;
        }
      }
      return t;
    }
    function kl(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n !== 0 ? n : e.id - t.id;
    }
    typeof performance == "object" && typeof performance.now == "function"
      ? ((Oa = performance),
        (H.unstable_now = function () {
          return Oa.now();
        }))
      : ((Si = Date),
        (Ia = Si.now()),
        (H.unstable_now = function () {
          return Si.now() - Ia;
        }));
    var Oa,
      Si,
      Ia,
      ot = [],
      Mt = [],
      Rm = 1,
      Fe = null,
      fe = 3,
      Cl = !1,
      on = !1,
      hr = !1,
      $a = typeof setTimeout == "function" ? setTimeout : null,
      Ua = typeof clearTimeout == "function" ? clearTimeout : null,
      Fa = typeof setImmediate != "undefined" ? setImmediate : null;
    typeof navigator != "undefined" &&
      navigator.scheduling !== void 0 &&
      navigator.scheduling.isInputPending !== void 0 &&
      navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function xi(e) {
      for (var t = Qe(Mt); t !== null;) {
        if (t.callback === null) Nl(Mt);
        else if (t.startTime <= e)
          (Nl(Mt), (t.sortIndex = t.expirationTime), Ei(ot, t));
        else break;
        t = Qe(Mt);
      }
    }
    function _i(e) {
      if (((hr = !1), xi(e), !on))
        if (Qe(ot) !== null) ((on = !0), Ti(Pi));
        else {
          var t = Qe(Mt);
          t !== null && Li(_i, t.startTime - e);
        }
    }
    function Pi(e, t) {
      ((on = !1), hr && ((hr = !1), Ua(gr), (gr = -1)), (Cl = !0));
      var n = fe;
      try {
        for (
          xi(t), Fe = Qe(ot);
          Fe !== null && (!(Fe.expirationTime > t) || (e && !Va()));
        ) {
          var r = Fe.callback;
          if (typeof r == "function") {
            ((Fe.callback = null), (fe = Fe.priorityLevel));
            var l = r(Fe.expirationTime <= t);
            ((t = H.unstable_now()),
              typeof l == "function"
                ? (Fe.callback = l)
                : Fe === Qe(ot) && Nl(ot),
              xi(t));
          } else Nl(ot);
          Fe = Qe(ot);
        }
        if (Fe !== null) var o = !0;
        else {
          var i = Qe(Mt);
          (i !== null && Li(_i, i.startTime - t), (o = !1));
        }
        return o;
      } finally {
        ((Fe = null), (fe = n), (Cl = !1));
      }
    }
    var El = !1,
      Sl = null,
      gr = -1,
      Aa = 5,
      Ba = -1;
    function Va() {
      return !(H.unstable_now() - Ba < Aa);
    }
    function Ni() {
      if (Sl !== null) {
        var e = H.unstable_now();
        Ba = e;
        var t = !0;
        try {
          t = Sl(!0, e);
        } finally {
          t ? mr() : ((El = !1), (Sl = null));
        }
      } else El = !1;
    }
    var mr;
    typeof Fa == "function"
      ? (mr = function () {
          Fa(Ni);
        })
      : typeof MessageChannel != "undefined"
        ? ((Ci = new MessageChannel()),
          (ja = Ci.port2),
          (Ci.port1.onmessage = Ni),
          (mr = function () {
            ja.postMessage(null);
          }))
        : (mr = function () {
            $a(Ni, 0);
          });
    var Ci, ja;
    function Ti(e) {
      ((Sl = e), El || ((El = !0), mr()));
    }
    function Li(e, t) {
      gr = $a(function () {
        e(H.unstable_now());
      }, t);
    }
    H.unstable_IdlePriority = 5;
    H.unstable_ImmediatePriority = 1;
    H.unstable_LowPriority = 4;
    H.unstable_NormalPriority = 3;
    H.unstable_Profiling = null;
    H.unstable_UserBlockingPriority = 2;
    H.unstable_cancelCallback = function (e) {
      e.callback = null;
    };
    H.unstable_continueExecution = function () {
      on || Cl || ((on = !0), Ti(Pi));
    };
    H.unstable_forceFrameRate = function (e) {
      0 > e || 125 < e
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (Aa = 0 < e ? Math.floor(1e3 / e) : 5);
    };
    H.unstable_getCurrentPriorityLevel = function () {
      return fe;
    };
    H.unstable_getFirstCallbackNode = function () {
      return Qe(ot);
    };
    H.unstable_next = function (e) {
      switch (fe) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = fe;
      }
      var n = fe;
      fe = t;
      try {
        return e();
      } finally {
        fe = n;
      }
    };
    H.unstable_pauseExecution = function () {};
    H.unstable_requestPaint = function () {};
    H.unstable_runWithPriority = function (e, t) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3;
      }
      var n = fe;
      fe = e;
      try {
        return t();
      } finally {
        fe = n;
      }
    };
    H.unstable_scheduleCallback = function (e, t, n) {
      var r = H.unstable_now();
      switch (
        (typeof n == "object" && n !== null
          ? ((n = n.delay), (n = typeof n == "number" && 0 < n ? r + n : r))
          : (n = r),
        e)
      ) {
        case 1:
          var l = -1;
          break;
        case 2:
          l = 250;
          break;
        case 5:
          l = 1073741823;
          break;
        case 4:
          l = 1e4;
          break;
        default:
          l = 5e3;
      }
      return (
        (l = n + l),
        (e = {
          id: Rm++,
          callback: t,
          priorityLevel: e,
          startTime: n,
          expirationTime: l,
          sortIndex: -1,
        }),
        n > r
          ? ((e.sortIndex = n),
            Ei(Mt, e),
            Qe(ot) === null &&
              e === Qe(Mt) &&
              (hr ? (Ua(gr), (gr = -1)) : (hr = !0), Li(_i, n - r)))
          : ((e.sortIndex = l), Ei(ot, e), on || Cl || ((on = !0), Ti(Pi))),
        e
      );
    };
    H.unstable_shouldYield = Va;
    H.unstable_wrapCallback = function (e) {
      var t = fe;
      return function () {
        var n = fe;
        fe = t;
        try {
          return e.apply(this, arguments);
        } finally {
          fe = n;
        }
      };
    };
  });
  var Qa = mt((Zg, Wa) => {
    "use strict";
    Wa.exports = Ha();
  });
  var qf = mt((Me) => {
    "use strict";
    var Dm = pr(),
      Re = Qa();
    function N(e) {
      for (
        var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
          n = 1;
        n < arguments.length;
        n++
      )
        t += "&args[]=" + encodeURIComponent(arguments[n]);
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    var Jc = new Set(),
      $r = {};
    function wn(e, t) {
      (Xn(e, t), Xn(e + "Capture", t));
    }
    function Xn(e, t) {
      for ($r[e] = t, e = 0; e < t.length; e++) Jc.add(t[e]);
    }
    var St = !(
        typeof window == "undefined" ||
        typeof window.document == "undefined" ||
        typeof window.document.createElement == "undefined"
      ),
      Ji = Object.prototype.hasOwnProperty,
      Mm =
        /^[:A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�][:A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�\-.0-9·̀-ͯ‿-⁀]*$/,
      Ka = {},
      Ya = {};
    function Om(e) {
      return Ji.call(Ya, e)
        ? !0
        : Ji.call(Ka, e)
          ? !1
          : Mm.test(e)
            ? (Ya[e] = !0)
            : ((Ka[e] = !0), !1);
    }
    function Im(e, t, n, r) {
      if (n !== null && n.type === 0) return !1;
      switch (typeof t) {
        case "function":
        case "symbol":
          return !0;
        case "boolean":
          return r
            ? !1
            : n !== null
              ? !n.acceptsBooleans
              : ((e = e.toLowerCase().slice(0, 5)),
                e !== "data-" && e !== "aria-");
        default:
          return !1;
      }
    }
    function Fm(e, t, n, r) {
      if (t === null || typeof t == "undefined" || Im(e, t, n, r)) return !0;
      if (r) return !1;
      if (n !== null)
        switch (n.type) {
          case 3:
            return !t;
          case 4:
            return t === !1;
          case 5:
            return isNaN(t);
          case 6:
            return isNaN(t) || 1 > t;
        }
      return !1;
    }
    function Ne(e, t, n, r, l, o, i) {
      ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
        (this.attributeName = r),
        (this.attributeNamespace = l),
        (this.mustUseProperty = n),
        (this.propertyName = e),
        (this.type = t),
        (this.sanitizeURL = o),
        (this.removeEmptyString = i));
    }
    var ce = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
      .split(" ")
      .forEach(function (e) {
        ce[e] = new Ne(e, 0, !1, e, null, !1, !1);
      });
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      ce[t] = new Ne(t, 1, !1, e[1], null, !1, !1);
    });
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        ce[e] = new Ne(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    );
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      ce[e] = new Ne(e, 2, !1, e, null, !1, !1);
    });
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        ce[e] = new Ne(e, 3, !1, e.toLowerCase(), null, !1, !1);
      });
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      ce[e] = new Ne(e, 3, !0, e, null, !1, !1);
    });
    ["capture", "download"].forEach(function (e) {
      ce[e] = new Ne(e, 4, !1, e, null, !1, !1);
    });
    ["cols", "rows", "size", "span"].forEach(function (e) {
      ce[e] = new Ne(e, 6, !1, e, null, !1, !1);
    });
    ["rowSpan", "start"].forEach(function (e) {
      ce[e] = new Ne(e, 5, !1, e.toLowerCase(), null, !1, !1);
    });
    var Wu = /[\-:]([a-z])/g;
    function Qu(e) {
      return e[1].toUpperCase();
    }
    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(Wu, Qu);
        ce[t] = new Ne(t, 1, !1, e, null, !1, !1);
      });
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(Wu, Qu);
        ce[t] = new Ne(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      });
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(Wu, Qu);
      ce[t] = new Ne(
        t,
        1,
        !1,
        e,
        "http://www.w3.org/XML/1998/namespace",
        !1,
        !1,
      );
    });
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      ce[e] = new Ne(e, 1, !1, e.toLowerCase(), null, !1, !1);
    });
    ce.xlinkHref = new Ne(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    );
    ["src", "href", "action", "formAction"].forEach(function (e) {
      ce[e] = new Ne(e, 1, !1, e.toLowerCase(), null, !0, !0);
    });
    function Ku(e, t, n, r) {
      var l = ce.hasOwnProperty(t) ? ce[t] : null;
      (l !== null
        ? l.type !== 0
        : r ||
          !(2 < t.length) ||
          (t[0] !== "o" && t[0] !== "O") ||
          (t[1] !== "n" && t[1] !== "N")) &&
        (Fm(t, n, l, r) && (n = null),
        r || l === null
          ? Om(t) &&
            (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
          : l.mustUseProperty
            ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
            : ((t = l.attributeName),
              (r = l.attributeNamespace),
              n === null
                ? e.removeAttribute(t)
                : ((l = l.type),
                  (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
                  r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
    }
    var xt = Dm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
      xl = Symbol.for("react.element"),
      zn = Symbol.for("react.portal"),
      Rn = Symbol.for("react.fragment"),
      Yu = Symbol.for("react.strict_mode"),
      bi = Symbol.for("react.profiler"),
      bc = Symbol.for("react.provider"),
      ed = Symbol.for("react.context"),
      Xu = Symbol.for("react.forward_ref"),
      eu = Symbol.for("react.suspense"),
      tu = Symbol.for("react.suspense_list"),
      Gu = Symbol.for("react.memo"),
      It = Symbol.for("react.lazy");
    Symbol.for("react.scope");
    Symbol.for("react.debug_trace_mode");
    var td = Symbol.for("react.offscreen");
    Symbol.for("react.legacy_hidden");
    Symbol.for("react.cache");
    Symbol.for("react.tracing_marker");
    var Xa = Symbol.iterator;
    function vr(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (Xa && e[Xa]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var Z = Object.assign,
      zi;
    function xr(e) {
      if (zi === void 0)
        try {
          throw Error();
        } catch (n) {
          var t = n.stack.trim().match(/\n( *(at )?)/);
          zi = (t && t[1]) || "";
        }
      return (
        `
` +
        zi +
        e
      );
    }
    var Ri = !1;
    function Di(e, t) {
      if (!e || Ri) return "";
      Ri = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        if (t)
          if (
            ((t = function () {
              throw Error();
            }),
            Object.defineProperty(t.prototype, "props", {
              set: function () {
                throw Error();
              },
            }),
            typeof Reflect == "object" && Reflect.construct)
          ) {
            try {
              Reflect.construct(t, []);
            } catch (f) {
              var r = f;
            }
            Reflect.construct(e, [], t);
          } else {
            try {
              t.call();
            } catch (f) {
              r = f;
            }
            e.call(t.prototype);
          }
        else {
          try {
            throw Error();
          } catch (f) {
            r = f;
          }
          e();
        }
      } catch (f) {
        if (f && r && typeof f.stack == "string") {
          for (
            var l = f.stack.split(`
`),
              o = r.stack.split(`
`),
              i = l.length - 1,
              s = o.length - 1;
            1 <= i && 0 <= s && l[i] !== o[s];
          )
            s--;
          for (; 1 <= i && 0 <= s; i--, s--)
            if (l[i] !== o[s]) {
              if (i !== 1 || s !== 1)
                do
                  if ((i--, s--, 0 > s || l[i] !== o[s])) {
                    var c =
                      `
` + l[i].replace(" at new ", " at ");
                    return (
                      e.displayName &&
                        c.includes("<anonymous>") &&
                        (c = c.replace("<anonymous>", e.displayName)),
                      c
                    );
                  }
                while (1 <= i && 0 <= s);
              break;
            }
        }
      } finally {
        ((Ri = !1), (Error.prepareStackTrace = n));
      }
      return (e = e ? e.displayName || e.name : "") ? xr(e) : "";
    }
    function jm(e) {
      switch (e.tag) {
        case 5:
          return xr(e.type);
        case 16:
          return xr("Lazy");
        case 13:
          return xr("Suspense");
        case 19:
          return xr("SuspenseList");
        case 0:
        case 2:
        case 15:
          return ((e = Di(e.type, !1)), e);
        case 11:
          return ((e = Di(e.type.render, !1)), e);
        case 1:
          return ((e = Di(e.type, !0)), e);
        default:
          return "";
      }
    }
    function nu(e) {
      if (e == null) return null;
      if (typeof e == "function") return e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case Rn:
          return "Fragment";
        case zn:
          return "Portal";
        case bi:
          return "Profiler";
        case Yu:
          return "StrictMode";
        case eu:
          return "Suspense";
        case tu:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case ed:
            return (e.displayName || "Context") + ".Consumer";
          case bc:
            return (e._context.displayName || "Context") + ".Provider";
          case Xu:
            var t = e.render;
            return (
              (e = e.displayName),
              e ||
                ((e = t.displayName || t.name || ""),
                (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
              e
            );
          case Gu:
            return (
              (t = e.displayName || null),
              t !== null ? t : nu(e.type) || "Memo"
            );
          case It:
            ((t = e._payload), (e = e._init));
            try {
              return nu(e(t));
            } catch (n) {}
        }
      return null;
    }
    function $m(e) {
      var t = e.type;
      switch (e.tag) {
        case 24:
          return "Cache";
        case 9:
          return (t.displayName || "Context") + ".Consumer";
        case 10:
          return (t._context.displayName || "Context") + ".Provider";
        case 18:
          return "DehydratedFragment";
        case 11:
          return (
            (e = t.render),
            (e = e.displayName || e.name || ""),
            t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
          );
        case 7:
          return "Fragment";
        case 5:
          return t;
        case 4:
          return "Portal";
        case 3:
          return "Root";
        case 6:
          return "Text";
        case 16:
          return nu(t);
        case 8:
          return t === Yu ? "StrictMode" : "Mode";
        case 22:
          return "Offscreen";
        case 12:
          return "Profiler";
        case 21:
          return "Scope";
        case 13:
          return "Suspense";
        case 19:
          return "SuspenseList";
        case 25:
          return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
          if (typeof t == "function") return t.displayName || t.name || null;
          if (typeof t == "string") return t;
      }
      return null;
    }
    function Gt(e) {
      switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return "";
      }
    }
    function nd(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === "input" &&
        (t === "checkbox" || t === "radio")
      );
    }
    function Um(e) {
      var t = nd(e) ? "checked" : "value",
        n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        r = "" + e[t];
      if (
        !e.hasOwnProperty(t) &&
        typeof n != "undefined" &&
        typeof n.get == "function" &&
        typeof n.set == "function"
      ) {
        var l = n.get,
          o = n.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return l.call(this);
            },
            set: function (i) {
              ((r = "" + i), o.call(this, i));
            },
          }),
          Object.defineProperty(e, t, { enumerable: n.enumerable }),
          {
            getValue: function () {
              return r;
            },
            setValue: function (i) {
              r = "" + i;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function _l(e) {
      e._valueTracker || (e._valueTracker = Um(e));
    }
    function rd(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = "";
      return (
        e && (r = nd(e) ? (e.checked ? "true" : "false") : e.value),
        (e = r),
        e !== n ? (t.setValue(e), !0) : !1
      );
    }
    function eo(e) {
      if (
        ((e = e || (typeof document != "undefined" ? document : void 0)),
        typeof e == "undefined")
      )
        return null;
      try {
        return e.activeElement || e.body;
      } catch (t) {
        return e.body;
      }
    }
    function ru(e, t) {
      var n = t.checked;
      return Z({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n != null ? n : e._wrapperState.initialChecked,
      });
    }
    function Ga(e, t) {
      var n = t.defaultValue == null ? "" : t.defaultValue,
        r = t.checked != null ? t.checked : t.defaultChecked;
      ((n = Gt(t.value != null ? t.value : n)),
        (e._wrapperState = {
          initialChecked: r,
          initialValue: n,
          controlled:
            t.type === "checkbox" || t.type === "radio"
              ? t.checked != null
              : t.value != null,
        }));
    }
    function ld(e, t) {
      ((t = t.checked), t != null && Ku(e, "checked", t, !1));
    }
    function lu(e, t) {
      ld(e, t);
      var n = Gt(t.value),
        r = t.type;
      if (n != null)
        r === "number"
          ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
          : e.value !== "" + n && (e.value = "" + n);
      else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return;
      }
      (t.hasOwnProperty("value")
        ? ou(e, t.type, n)
        : t.hasOwnProperty("defaultValue") && ou(e, t.type, Gt(t.defaultValue)),
        t.checked == null &&
          t.defaultChecked != null &&
          (e.defaultChecked = !!t.defaultChecked));
    }
    function qa(e, t, n) {
      if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(
          (r !== "submit" && r !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        ))
          return;
        ((t = "" + e._wrapperState.initialValue),
          n || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((n = e.name),
        n !== "" && (e.name = ""),
        (e.defaultChecked = !!e._wrapperState.initialChecked),
        n !== "" && (e.name = n));
    }
    function ou(e, t, n) {
      (t !== "number" || eo(e.ownerDocument) !== e) &&
        (n == null
          ? (e.defaultValue = "" + e._wrapperState.initialValue)
          : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
    }
    var _r = Array.isArray;
    function Vn(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
        for (n = 0; n < e.length; n++)
          ((l = t.hasOwnProperty("$" + e[n].value)),
            e[n].selected !== l && (e[n].selected = l),
            l && r && (e[n].defaultSelected = !0));
      } else {
        for (n = "" + Gt(n), t = null, l = 0; l < e.length; l++) {
          if (e[l].value === n) {
            ((e[l].selected = !0), r && (e[l].defaultSelected = !0));
            return;
          }
          t !== null || e[l].disabled || (t = e[l]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function iu(e, t) {
      if (t.dangerouslySetInnerHTML != null) throw Error(N(91));
      return Z({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue,
      });
    }
    function Za(e, t) {
      var n = t.value;
      if (n == null) {
        if (((n = t.children), (t = t.defaultValue), n != null)) {
          if (t != null) throw Error(N(92));
          if (_r(n)) {
            if (1 < n.length) throw Error(N(93));
            n = n[0];
          }
          t = n;
        }
        (t == null && (t = ""), (n = t));
      }
      e._wrapperState = { initialValue: Gt(n) };
    }
    function od(e, t) {
      var n = Gt(t.value),
        r = Gt(t.defaultValue);
      (n != null &&
        ((n = "" + n),
        n !== e.value && (e.value = n),
        t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
        r != null && (e.defaultValue = "" + r));
    }
    function Ja(e) {
      var t = e.textContent;
      t === e._wrapperState.initialValue &&
        t !== "" &&
        t !== null &&
        (e.value = t);
    }
    function id(e) {
      switch (e) {
        case "svg":
          return "http://www.w3.org/2000/svg";
        case "math":
          return "http://www.w3.org/1998/Math/MathML";
        default:
          return "http://www.w3.org/1999/xhtml";
      }
    }
    function uu(e, t) {
      return e == null || e === "http://www.w3.org/1999/xhtml"
        ? id(t)
        : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
          ? "http://www.w3.org/1999/xhtml"
          : e;
    }
    var Pl,
      ud = (function (e) {
        return typeof MSApp != "undefined" && MSApp.execUnsafeLocalFunction
          ? function (t, n, r, l) {
              MSApp.execUnsafeLocalFunction(function () {
                return e(t, n, r, l);
              });
            }
          : e;
      })(function (e, t) {
        if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
          e.innerHTML = t;
        else {
          for (
            Pl = Pl || document.createElement("div"),
              Pl.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
              t = Pl.firstChild;
            e.firstChild;
          )
            e.removeChild(e.firstChild);
          for (; t.firstChild;) e.appendChild(t.firstChild);
        }
      });
    function Ur(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var Lr = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0,
      },
      Am = ["Webkit", "ms", "Moz", "O"];
    Object.keys(Lr).forEach(function (e) {
      Am.forEach(function (t) {
        ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Lr[t] = Lr[e]));
      });
    });
    function sd(e, t, n) {
      return t == null || typeof t == "boolean" || t === ""
        ? ""
        : n ||
            typeof t != "number" ||
            t === 0 ||
            (Lr.hasOwnProperty(e) && Lr[e])
          ? ("" + t).trim()
          : t + "px";
    }
    function ad(e, t) {
      e = e.style;
      for (var n in t)
        if (t.hasOwnProperty(n)) {
          var r = n.indexOf("--") === 0,
            l = sd(n, t[n], r);
          (n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, l) : (e[n] = l));
        }
    }
    var Bm = Z(
      { menuitem: !0 },
      {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        keygen: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0,
      },
    );
    function su(e, t) {
      if (t) {
        if (Bm[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
          throw Error(N(137, e));
        if (t.dangerouslySetInnerHTML != null) {
          if (t.children != null) throw Error(N(60));
          if (
            typeof t.dangerouslySetInnerHTML != "object" ||
            !("__html" in t.dangerouslySetInnerHTML)
          )
            throw Error(N(61));
        }
        if (t.style != null && typeof t.style != "object") throw Error(N(62));
      }
    }
    function au(e, t) {
      if (e.indexOf("-") === -1) return typeof t.is == "string";
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var cu = null;
    function qu(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var du = null,
      Hn = null,
      Wn = null;
    function ba(e) {
      if ((e = rl(e))) {
        if (typeof du != "function") throw Error(N(280));
        var t = e.stateNode;
        t && ((t = Lo(t)), du(e.stateNode, e.type, t));
      }
    }
    function cd(e) {
      Hn ? (Wn ? Wn.push(e) : (Wn = [e])) : (Hn = e);
    }
    function dd() {
      if (Hn) {
        var e = Hn,
          t = Wn;
        if (((Wn = Hn = null), ba(e), t))
          for (e = 0; e < t.length; e++) ba(t[e]);
      }
    }
    function fd(e, t) {
      return e(t);
    }
    function pd() {}
    var Mi = !1;
    function md(e, t, n) {
      if (Mi) return e(t, n);
      Mi = !0;
      try {
        return fd(e, t, n);
      } finally {
        ((Mi = !1), (Hn !== null || Wn !== null) && (pd(), dd()));
      }
    }
    function Ar(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = Lo(n);
      if (r === null) return null;
      n = r[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((r = !r.disabled) ||
            ((e = e.type),
            (r = !(
              e === "button" ||
              e === "input" ||
              e === "select" ||
              e === "textarea"
            ))),
            (e = !r));
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != "function") throw Error(N(231, t, typeof n));
      return n;
    }
    var fu = !1;
    if (St)
      try {
        ((Tn = {}),
          Object.defineProperty(Tn, "passive", {
            get: function () {
              fu = !0;
            },
          }),
          window.addEventListener("test", Tn, Tn),
          window.removeEventListener("test", Tn, Tn));
      } catch (e) {
        fu = !1;
      }
    var Tn;
    function Vm(e, t, n, r, l, o, i, s, c) {
      var f = Array.prototype.slice.call(arguments, 3);
      try {
        t.apply(n, f);
      } catch (v) {
        this.onError(v);
      }
    }
    var zr = !1,
      to = null,
      no = !1,
      pu = null,
      Hm = {
        onError: function (e) {
          ((zr = !0), (to = e));
        },
      };
    function Wm(e, t, n, r, l, o, i, s, c) {
      ((zr = !1), (to = null), Vm.apply(Hm, arguments));
    }
    function Qm(e, t, n, r, l, o, i, s, c) {
      if ((Wm.apply(this, arguments), zr)) {
        if (zr) {
          var f = to;
          ((zr = !1), (to = null));
        } else throw Error(N(198));
        no || ((no = !0), (pu = f));
      }
    }
    function kn(e) {
      var t = e,
        n = e;
      if (e.alternate) for (; t.return;) t = t.return;
      else {
        e = t;
        do ((t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return));
        while (e);
      }
      return t.tag === 3 ? n : null;
    }
    function hd(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function ec(e) {
      if (kn(e) !== e) throw Error(N(188));
    }
    function Km(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = kn(e)), t === null)) throw Error(N(188));
        return t !== e ? null : e;
      }
      for (var n = e, r = t; ;) {
        var l = n.return;
        if (l === null) break;
        var o = l.alternate;
        if (o === null) {
          if (((r = l.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (l.child === o.child) {
          for (o = l.child; o;) {
            if (o === n) return (ec(l), e);
            if (o === r) return (ec(l), t);
            o = o.sibling;
          }
          throw Error(N(188));
        }
        if (n.return !== r.return) ((n = l), (r = o));
        else {
          for (var i = !1, s = l.child; s;) {
            if (s === n) {
              ((i = !0), (n = l), (r = o));
              break;
            }
            if (s === r) {
              ((i = !0), (r = l), (n = o));
              break;
            }
            s = s.sibling;
          }
          if (!i) {
            for (s = o.child; s;) {
              if (s === n) {
                ((i = !0), (n = o), (r = l));
                break;
              }
              if (s === r) {
                ((i = !0), (r = o), (n = l));
                break;
              }
              s = s.sibling;
            }
            if (!i) throw Error(N(189));
          }
        }
        if (n.alternate !== r) throw Error(N(190));
      }
      if (n.tag !== 3) throw Error(N(188));
      return n.stateNode.current === n ? e : t;
    }
    function gd(e) {
      return ((e = Km(e)), e !== null ? vd(e) : null);
    }
    function vd(e) {
      if (e.tag === 5 || e.tag === 6) return e;
      for (e = e.child; e !== null;) {
        var t = vd(e);
        if (t !== null) return t;
        e = e.sibling;
      }
      return null;
    }
    var yd = Re.unstable_scheduleCallback,
      tc = Re.unstable_cancelCallback,
      Ym = Re.unstable_shouldYield,
      Xm = Re.unstable_requestPaint,
      te = Re.unstable_now,
      Gm = Re.unstable_getCurrentPriorityLevel,
      Zu = Re.unstable_ImmediatePriority,
      wd = Re.unstable_UserBlockingPriority,
      ro = Re.unstable_NormalPriority,
      qm = Re.unstable_LowPriority,
      kd = Re.unstable_IdlePriority,
      xo = null,
      at = null;
    function Zm(e) {
      if (at && typeof at.onCommitFiberRoot == "function")
        try {
          at.onCommitFiberRoot(xo, e, void 0, (e.current.flags & 128) === 128);
        } catch (t) {}
    }
    var qe = Math.clz32 ? Math.clz32 : eh,
      Jm = Math.log,
      bm = Math.LN2;
    function eh(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((Jm(e) / bm) | 0)) | 0);
    }
    var Tl = 64,
      Ll = 4194304;
    function Pr(e) {
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          return e & 130023424;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 1073741824;
        default:
          return e;
      }
    }
    function lo(e, t) {
      var n = e.pendingLanes;
      if (n === 0) return 0;
      var r = 0,
        l = e.suspendedLanes,
        o = e.pingedLanes,
        i = n & 268435455;
      if (i !== 0) {
        var s = i & ~l;
        s !== 0 ? (r = Pr(s)) : ((o &= i), o !== 0 && (r = Pr(o)));
      } else ((i = n & ~l), i !== 0 ? (r = Pr(i)) : o !== 0 && (r = Pr(o)));
      if (r === 0) return 0;
      if (
        t !== 0 &&
        t !== r &&
        (t & l) === 0 &&
        ((l = r & -r),
        (o = t & -t),
        l >= o || (l === 16 && (o & 4194240) !== 0))
      )
        return t;
      if (((r & 4) !== 0 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
        for (e = e.entanglements, t &= r; 0 < t;)
          ((n = 31 - qe(t)), (l = 1 << n), (r |= e[n]), (t &= ~l));
      return r;
    }
    function th(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
          return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function nh(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          l = e.expirationTimes,
          o = e.pendingLanes;
        0 < o;
      ) {
        var i = 31 - qe(o),
          s = 1 << i,
          c = l[i];
        (c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (l[i] = th(s, t))
          : c <= t && (e.expiredLanes |= s),
          (o &= ~s));
      }
    }
    function mu(e) {
      return (
        (e = e.pendingLanes & -1073741825),
        e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
      );
    }
    function Sd() {
      var e = Tl;
      return ((Tl <<= 1), (Tl & 4194240) === 0 && (Tl = 64), e);
    }
    function Oi(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function tl(e, t, n) {
      ((e.pendingLanes |= t),
        t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
        (e = e.eventTimes),
        (t = 31 - qe(t)),
        (e[t] = n));
    }
    function rh(e, t) {
      var n = e.pendingLanes & ~t;
      ((e.pendingLanes = t),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.expiredLanes &= t),
        (e.mutableReadLanes &= t),
        (e.entangledLanes &= t),
        (t = e.entanglements));
      var r = e.eventTimes;
      for (e = e.expirationTimes; 0 < n;) {
        var l = 31 - qe(n),
          o = 1 << l;
        ((t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~o));
      }
    }
    function Ju(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n;) {
        var r = 31 - qe(n),
          l = 1 << r;
        ((l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l));
      }
    }
    var $ = 0;
    function Nd(e) {
      return (
        (e &= -e),
        1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
      );
    }
    var Cd,
      bu,
      Ed,
      xd,
      _d,
      hu = !1,
      zl = [],
      Bt = null,
      Vt = null,
      Ht = null,
      Br = new Map(),
      Vr = new Map(),
      jt = [],
      lh =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
          " ",
        );
    function nc(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Bt = null;
          break;
        case "dragenter":
        case "dragleave":
          Vt = null;
          break;
        case "mouseover":
        case "mouseout":
          Ht = null;
          break;
        case "pointerover":
        case "pointerout":
          Br.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Vr.delete(t.pointerId);
      }
    }
    function yr(e, t, n, r, l, o) {
      return e === null || e.nativeEvent !== o
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: o,
            targetContainers: [l],
          }),
          t !== null && ((t = rl(t)), t !== null && bu(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          l !== null && t.indexOf(l) === -1 && t.push(l),
          e);
    }
    function oh(e, t, n, r, l) {
      switch (t) {
        case "focusin":
          return ((Bt = yr(Bt, e, t, n, r, l)), !0);
        case "dragenter":
          return ((Vt = yr(Vt, e, t, n, r, l)), !0);
        case "mouseover":
          return ((Ht = yr(Ht, e, t, n, r, l)), !0);
        case "pointerover":
          var o = l.pointerId;
          return (Br.set(o, yr(Br.get(o) || null, e, t, n, r, l)), !0);
        case "gotpointercapture":
          return (
            (o = l.pointerId),
            Vr.set(o, yr(Vr.get(o) || null, e, t, n, r, l)),
            !0
          );
      }
      return !1;
    }
    function Pd(e) {
      var t = an(e.target);
      if (t !== null) {
        var n = kn(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = hd(n)), t !== null)) {
              ((e.blockedOn = t),
                _d(e.priority, function () {
                  Ed(n);
                }));
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Wl(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var n = gu(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          ((cu = r), n.target.dispatchEvent(r), (cu = null));
        } else return ((t = rl(n)), t !== null && bu(t), (e.blockedOn = n), !1);
        t.shift();
      }
      return !0;
    }
    function rc(e, t, n) {
      Wl(e) && n.delete(t);
    }
    function ih() {
      ((hu = !1),
        Bt !== null && Wl(Bt) && (Bt = null),
        Vt !== null && Wl(Vt) && (Vt = null),
        Ht !== null && Wl(Ht) && (Ht = null),
        Br.forEach(rc),
        Vr.forEach(rc));
    }
    function wr(e, t) {
      e.blockedOn === t &&
        ((e.blockedOn = null),
        hu ||
          ((hu = !0),
          Re.unstable_scheduleCallback(Re.unstable_NormalPriority, ih)));
    }
    function Hr(e) {
      function t(l) {
        return wr(l, e);
      }
      if (0 < zl.length) {
        wr(zl[0], e);
        for (var n = 1; n < zl.length; n++) {
          var r = zl[n];
          r.blockedOn === e && (r.blockedOn = null);
        }
      }
      for (
        Bt !== null && wr(Bt, e),
          Vt !== null && wr(Vt, e),
          Ht !== null && wr(Ht, e),
          Br.forEach(t),
          Vr.forEach(t),
          n = 0;
        n < jt.length;
        n++
      )
        ((r = jt[n]), r.blockedOn === e && (r.blockedOn = null));
      for (; 0 < jt.length && ((n = jt[0]), n.blockedOn === null);)
        (Pd(n), n.blockedOn === null && jt.shift());
    }
    var Qn = xt.ReactCurrentBatchConfig,
      oo = !0;
    function uh(e, t, n, r) {
      var l = $,
        o = Qn.transition;
      Qn.transition = null;
      try {
        (($ = 1), es(e, t, n, r));
      } finally {
        (($ = l), (Qn.transition = o));
      }
    }
    function sh(e, t, n, r) {
      var l = $,
        o = Qn.transition;
      Qn.transition = null;
      try {
        (($ = 4), es(e, t, n, r));
      } finally {
        (($ = l), (Qn.transition = o));
      }
    }
    function es(e, t, n, r) {
      if (oo) {
        var l = gu(e, t, n, r);
        if (l === null) (Bi(e, t, r, io, n), nc(e, r));
        else if (oh(l, e, t, n, r)) r.stopPropagation();
        else if ((nc(e, r), t & 4 && -1 < lh.indexOf(e))) {
          for (; l !== null;) {
            var o = rl(l);
            if (
              (o !== null && Cd(o),
              (o = gu(e, t, n, r)),
              o === null && Bi(e, t, r, io, n),
              o === l)
            )
              break;
            l = o;
          }
          l !== null && r.stopPropagation();
        } else Bi(e, t, r, null, n);
      }
    }
    var io = null;
    function gu(e, t, n, r) {
      if (((io = null), (e = qu(r)), (e = an(e)), e !== null))
        if (((t = kn(e)), t === null)) e = null;
        else if (((n = t.tag), n === 13)) {
          if (((e = hd(t)), e !== null)) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      return ((io = e), null);
    }
    function Td(e) {
      switch (e) {
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 1;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 4;
        case "message":
          switch (Gm()) {
            case Zu:
              return 1;
            case wd:
              return 4;
            case ro:
            case qm:
              return 16;
            case kd:
              return 536870912;
            default:
              return 16;
          }
        default:
          return 16;
      }
    }
    var Ut = null,
      ts = null,
      Ql = null;
    function Ld() {
      if (Ql) return Ql;
      var e,
        t = ts,
        n = t.length,
        r,
        l = "value" in Ut ? Ut.value : Ut.textContent,
        o = l.length;
      for (e = 0; e < n && t[e] === l[e]; e++);
      var i = n - e;
      for (r = 1; r <= i && t[n - r] === l[o - r]; r++);
      return (Ql = l.slice(e, 1 < r ? 1 - r : void 0));
    }
    function Kl(e) {
      var t = e.keyCode;
      return (
        "charCode" in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function Rl() {
      return !0;
    }
    function lc() {
      return !1;
    }
    function De(e) {
      function t(n, r, l, o, i) {
        ((this._reactName = n),
          (this._targetInst = l),
          (this.type = r),
          (this.nativeEvent = o),
          (this.target = i),
          (this.currentTarget = null));
        for (var s in e)
          e.hasOwnProperty(s) && ((n = e[s]), (this[s] = n ? n(o) : o[s]));
        return (
          (this.isDefaultPrevented = (
            o.defaultPrevented != null
              ? o.defaultPrevented
              : o.returnValue === !1
          )
            ? Rl
            : lc),
          (this.isPropagationStopped = lc),
          this
        );
      }
      return (
        Z(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n &&
              (n.preventDefault
                ? n.preventDefault()
                : typeof n.returnValue != "unknown" && (n.returnValue = !1),
              (this.isDefaultPrevented = Rl));
          },
          stopPropagation: function () {
            var n = this.nativeEvent;
            n &&
              (n.stopPropagation
                ? n.stopPropagation()
                : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
              (this.isPropagationStopped = Rl));
          },
          persist: function () {},
          isPersistent: Rl,
        }),
        t
      );
    }
    var tr = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      ns = De(tr),
      nl = Z({}, tr, { view: 0, detail: 0 }),
      ah = De(nl),
      Ii,
      Fi,
      kr,
      _o = Z({}, nl, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: rs,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return "movementX" in e
            ? e.movementX
            : (e !== kr &&
                (kr && e.type === "mousemove"
                  ? ((Ii = e.screenX - kr.screenX),
                    (Fi = e.screenY - kr.screenY))
                  : (Fi = Ii = 0),
                (kr = e)),
              Ii);
        },
        movementY: function (e) {
          return "movementY" in e ? e.movementY : Fi;
        },
      }),
      oc = De(_o),
      ch = Z({}, _o, { dataTransfer: 0 }),
      dh = De(ch),
      fh = Z({}, nl, { relatedTarget: 0 }),
      ji = De(fh),
      ph = Z({}, tr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      mh = De(ph),
      hh = Z({}, tr, {
        clipboardData: function (e) {
          return "clipboardData" in e ? e.clipboardData : window.clipboardData;
        },
      }),
      gh = De(hh),
      vh = Z({}, tr, { data: 0 }),
      ic = De(vh),
      yh = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      wh = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      kh = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function Sh(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = kh[e])
          ? !!t[e]
          : !1;
    }
    function rs() {
      return Sh;
    }
    var Nh = Z({}, nl, {
        key: function (e) {
          if (e.key) {
            var t = yh[e.key] || e.key;
            if (t !== "Unidentified") return t;
          }
          return e.type === "keypress"
            ? ((e = Kl(e)), e === 13 ? "Enter" : String.fromCharCode(e))
            : e.type === "keydown" || e.type === "keyup"
              ? wh[e.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: rs,
        charCode: function (e) {
          return e.type === "keypress" ? Kl(e) : 0;
        },
        keyCode: function (e) {
          return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
        },
        which: function (e) {
          return e.type === "keypress"
            ? Kl(e)
            : e.type === "keydown" || e.type === "keyup"
              ? e.keyCode
              : 0;
        },
      }),
      Ch = De(Nh),
      Eh = Z({}, _o, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      uc = De(Eh),
      xh = Z({}, nl, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: rs,
      }),
      _h = De(xh),
      Ph = Z({}, tr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Th = De(Ph),
      Lh = Z({}, _o, {
        deltaX: function (e) {
          return "deltaX" in e
            ? e.deltaX
            : "wheelDeltaX" in e
              ? -e.wheelDeltaX
              : 0;
        },
        deltaY: function (e) {
          return "deltaY" in e
            ? e.deltaY
            : "wheelDeltaY" in e
              ? -e.wheelDeltaY
              : "wheelDelta" in e
                ? -e.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      zh = De(Lh),
      Rh = [9, 13, 27, 32],
      ls = St && "CompositionEvent" in window,
      Rr = null;
    St && "documentMode" in document && (Rr = document.documentMode);
    var Dh = St && "TextEvent" in window && !Rr,
      zd = St && (!ls || (Rr && 8 < Rr && 11 >= Rr)),
      sc = " ",
      ac = !1;
    function Rd(e, t) {
      switch (e) {
        case "keyup":
          return Rh.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function Dd(e) {
      return (
        (e = e.detail),
        typeof e == "object" && "data" in e ? e.data : null
      );
    }
    var Dn = !1;
    function Mh(e, t) {
      switch (e) {
        case "compositionend":
          return Dd(t);
        case "keypress":
          return t.which !== 32 ? null : ((ac = !0), sc);
        case "textInput":
          return ((e = t.data), e === sc && ac ? null : e);
        default:
          return null;
      }
    }
    function Oh(e, t) {
      if (Dn)
        return e === "compositionend" || (!ls && Rd(e, t))
          ? ((e = Ld()), (Ql = ts = Ut = null), (Dn = !1), e)
          : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return zd && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var Ih = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function cc(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!Ih[e.type] : t === "textarea";
    }
    function Md(e, t, n, r) {
      (cd(r),
        (t = uo(t, "onChange")),
        0 < t.length &&
          ((n = new ns("onChange", "change", null, n, r)),
          e.push({ event: n, listeners: t })));
    }
    var Dr = null,
      Wr = null;
    function Fh(e) {
      Wd(e, 0);
    }
    function Po(e) {
      var t = In(e);
      if (rd(t)) return e;
    }
    function jh(e, t) {
      if (e === "change") return t;
    }
    var Od = !1;
    St &&
      (St
        ? ((Ml = "oninput" in document),
          Ml ||
            (($i = document.createElement("div")),
            $i.setAttribute("oninput", "return;"),
            (Ml = typeof $i.oninput == "function")),
          (Dl = Ml))
        : (Dl = !1),
      (Od = Dl && (!document.documentMode || 9 < document.documentMode)));
    var Dl, Ml, $i;
    function dc() {
      Dr && (Dr.detachEvent("onpropertychange", Id), (Wr = Dr = null));
    }
    function Id(e) {
      if (e.propertyName === "value" && Po(Wr)) {
        var t = [];
        (Md(t, Wr, e, qu(e)), md(Fh, t));
      }
    }
    function $h(e, t, n) {
      e === "focusin"
        ? (dc(), (Dr = t), (Wr = n), Dr.attachEvent("onpropertychange", Id))
        : e === "focusout" && dc();
    }
    function Uh(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Po(Wr);
    }
    function Ah(e, t) {
      if (e === "click") return Po(t);
    }
    function Bh(e, t) {
      if (e === "input" || e === "change") return Po(t);
    }
    function Vh(e, t) {
      return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
    }
    var Je = typeof Object.is == "function" ? Object.is : Vh;
    function Qr(e, t) {
      if (Je(e, t)) return !0;
      if (
        typeof e != "object" ||
        e === null ||
        typeof t != "object" ||
        t === null
      )
        return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var l = n[r];
        if (!Ji.call(t, l) || !Je(e[l], t[l])) return !1;
      }
      return !0;
    }
    function fc(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e;
    }
    function pc(e, t) {
      var n = fc(e);
      e = 0;
      for (var r; n;) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        e: {
          for (; n;) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break e;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = fc(n);
      }
    }
    function Fd(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? Fd(e, t.parentNode)
              : "contains" in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function jd() {
      for (var e = window, t = eo(); t instanceof e.HTMLIFrameElement;) {
        try {
          var n = typeof t.contentWindow.location.href == "string";
        } catch (r) {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = eo(e.document);
      }
      return t;
    }
    function os(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === "input" &&
          (e.type === "text" ||
            e.type === "search" ||
            e.type === "tel" ||
            e.type === "url" ||
            e.type === "password")) ||
          t === "textarea" ||
          e.contentEditable === "true")
      );
    }
    function Hh(e) {
      var t = jd(),
        n = e.focusedElem,
        r = e.selectionRange;
      if (
        t !== n &&
        n &&
        n.ownerDocument &&
        Fd(n.ownerDocument.documentElement, n)
      ) {
        if (r !== null && os(n)) {
          if (
            ((t = r.start),
            (e = r.end),
            e === void 0 && (e = t),
            "selectionStart" in n)
          )
            ((n.selectionStart = t),
              (n.selectionEnd = Math.min(e, n.value.length)));
          else if (
            ((e =
              ((t = n.ownerDocument || document) && t.defaultView) || window),
            e.getSelection)
          ) {
            e = e.getSelection();
            var l = n.textContent.length,
              o = Math.min(r.start, l);
            ((r = r.end === void 0 ? o : Math.min(r.end, l)),
              !e.extend && o > r && ((l = r), (r = o), (o = l)),
              (l = pc(n, o)));
            var i = pc(n, r);
            l &&
              i &&
              (e.rangeCount !== 1 ||
                e.anchorNode !== l.node ||
                e.anchorOffset !== l.offset ||
                e.focusNode !== i.node ||
                e.focusOffset !== i.offset) &&
              ((t = t.createRange()),
              t.setStart(l.node, l.offset),
              e.removeAllRanges(),
              o > r
                ? (e.addRange(t), e.extend(i.node, i.offset))
                : (t.setEnd(i.node, i.offset), e.addRange(t)));
          }
        }
        for (t = [], e = n; (e = e.parentNode);)
          e.nodeType === 1 &&
            t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
        for (
          typeof n.focus == "function" && n.focus(), n = 0;
          n < t.length;
          n++
        )
          ((e = t[n]),
            (e.element.scrollLeft = e.left),
            (e.element.scrollTop = e.top));
      }
    }
    var Wh = St && "documentMode" in document && 11 >= document.documentMode,
      Mn = null,
      vu = null,
      Mr = null,
      yu = !1;
    function mc(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      yu ||
        Mn == null ||
        Mn !== eo(r) ||
        ((r = Mn),
        "selectionStart" in r && os(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (Mr && Qr(Mr, r)) ||
          ((Mr = r),
          (r = uo(vu, "onSelect")),
          0 < r.length &&
            ((t = new ns("onSelect", "select", null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = Mn))));
    }
    function Ol(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n["Webkit" + e] = "webkit" + t),
        (n["Moz" + e] = "moz" + t),
        n
      );
    }
    var On = {
        animationend: Ol("Animation", "AnimationEnd"),
        animationiteration: Ol("Animation", "AnimationIteration"),
        animationstart: Ol("Animation", "AnimationStart"),
        transitionend: Ol("Transition", "TransitionEnd"),
      },
      Ui = {},
      $d = {};
    St &&
      (($d = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete On.animationend.animation,
        delete On.animationiteration.animation,
        delete On.animationstart.animation),
      "TransitionEvent" in window || delete On.transitionend.transition);
    function To(e) {
      if (Ui[e]) return Ui[e];
      if (!On[e]) return e;
      var t = On[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in $d) return (Ui[e] = t[n]);
      return e;
    }
    var Ud = To("animationend"),
      Ad = To("animationiteration"),
      Bd = To("animationstart"),
      Vd = To("transitionend"),
      Hd = new Map(),
      hc =
        "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    function Zt(e, t) {
      (Hd.set(e, t), wn(t, [e]));
    }
    for (Il = 0; Il < hc.length; Il++)
      ((Fl = hc[Il]),
        (gc = Fl.toLowerCase()),
        (vc = Fl[0].toUpperCase() + Fl.slice(1)),
        Zt(gc, "on" + vc));
    var Fl, gc, vc, Il;
    Zt(Ud, "onAnimationEnd");
    Zt(Ad, "onAnimationIteration");
    Zt(Bd, "onAnimationStart");
    Zt("dblclick", "onDoubleClick");
    Zt("focusin", "onFocus");
    Zt("focusout", "onBlur");
    Zt(Vd, "onTransitionEnd");
    Xn("onMouseEnter", ["mouseout", "mouseover"]);
    Xn("onMouseLeave", ["mouseout", "mouseover"]);
    Xn("onPointerEnter", ["pointerout", "pointerover"]);
    Xn("onPointerLeave", ["pointerout", "pointerover"]);
    wn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    wn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    wn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    wn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    wn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    wn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var Tr =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      Qh = new Set(
        "cancel close invalid load scroll toggle".split(" ").concat(Tr),
      );
    function yc(e, t, n) {
      var r = e.type || "unknown-event";
      ((e.currentTarget = n), Qm(r, t, void 0, e), (e.currentTarget = null));
    }
    function Wd(e, t) {
      t = (t & 4) !== 0;
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          l = r.event;
        r = r.listeners;
        e: {
          var o = void 0;
          if (t)
            for (var i = r.length - 1; 0 <= i; i--) {
              var s = r[i],
                c = s.instance,
                f = s.currentTarget;
              if (((s = s.listener), c !== o && l.isPropagationStopped()))
                break e;
              (yc(l, s, f), (o = c));
            }
          else
            for (i = 0; i < r.length; i++) {
              if (
                ((s = r[i]),
                (c = s.instance),
                (f = s.currentTarget),
                (s = s.listener),
                c !== o && l.isPropagationStopped())
              )
                break e;
              (yc(l, s, f), (o = c));
            }
        }
      }
      if (no) throw ((e = pu), (no = !1), (pu = null), e);
    }
    function Q(e, t) {
      var n = t[Cu];
      n === void 0 && (n = t[Cu] = new Set());
      var r = e + "__bubble";
      n.has(r) || (Qd(t, e, 2, !1), n.add(r));
    }
    function Ai(e, t, n) {
      var r = 0;
      (t && (r |= 4), Qd(n, e, r, t));
    }
    var jl = "_reactListening" + Math.random().toString(36).slice(2);
    function Kr(e) {
      if (!e[jl]) {
        ((e[jl] = !0),
          Jc.forEach(function (n) {
            n !== "selectionchange" &&
              (Qh.has(n) || Ai(n, !1, e), Ai(n, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[jl] || ((t[jl] = !0), Ai("selectionchange", !1, t));
      }
    }
    function Qd(e, t, n, r) {
      switch (Td(t)) {
        case 1:
          var l = uh;
          break;
        case 4:
          l = sh;
          break;
        default:
          l = es;
      }
      ((n = l.bind(null, t, n, e)),
        (l = void 0),
        !fu ||
          (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
          (l = !0),
        r
          ? l !== void 0
            ? e.addEventListener(t, n, { capture: !0, passive: l })
            : e.addEventListener(t, n, !0)
          : l !== void 0
            ? e.addEventListener(t, n, { passive: l })
            : e.addEventListener(t, n, !1));
    }
    function Bi(e, t, n, r, l) {
      var o = r;
      if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
        e: for (;;) {
          if (r === null) return;
          var i = r.tag;
          if (i === 3 || i === 4) {
            var s = r.stateNode.containerInfo;
            if (s === l || (s.nodeType === 8 && s.parentNode === l)) break;
            if (i === 4)
              for (i = r.return; i !== null;) {
                var c = i.tag;
                if (
                  (c === 3 || c === 4) &&
                  ((c = i.stateNode.containerInfo),
                  c === l || (c.nodeType === 8 && c.parentNode === l))
                )
                  return;
                i = i.return;
              }
            for (; s !== null;) {
              if (((i = an(s)), i === null)) return;
              if (((c = i.tag), c === 5 || c === 6)) {
                r = o = i;
                continue e;
              }
              s = s.parentNode;
            }
          }
          r = r.return;
        }
      md(function () {
        var f = o,
          v = qu(n),
          w = [];
        e: {
          var y = Hd.get(e);
          if (y !== void 0) {
            var E = ns,
              _ = e;
            switch (e) {
              case "keypress":
                if (Kl(n) === 0) break e;
              case "keydown":
              case "keyup":
                E = Ch;
                break;
              case "focusin":
                ((_ = "focus"), (E = ji));
                break;
              case "focusout":
                ((_ = "blur"), (E = ji));
                break;
              case "beforeblur":
              case "afterblur":
                E = ji;
                break;
              case "click":
                if (n.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                E = oc;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                E = dh;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                E = _h;
                break;
              case Ud:
              case Ad:
              case Bd:
                E = mh;
                break;
              case Vd:
                E = Th;
                break;
              case "scroll":
                E = ah;
                break;
              case "wheel":
                E = zh;
                break;
              case "copy":
              case "cut":
              case "paste":
                E = gh;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                E = uc;
            }
            var z = (t & 4) !== 0,
              V = !z && e === "scroll",
              p = z ? (y !== null ? y + "Capture" : null) : y;
            z = [];
            for (var d = f, h; d !== null;) {
              h = d;
              var S = h.stateNode;
              if (
                (h.tag === 5 &&
                  S !== null &&
                  ((h = S),
                  p !== null &&
                    ((S = Ar(d, p)), S != null && z.push(Yr(d, S, h)))),
                V)
              )
                break;
              d = d.return;
            }
            0 < z.length &&
              ((y = new E(y, _, null, n, v)),
              w.push({ event: y, listeners: z }));
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (
              ((y = e === "mouseover" || e === "pointerover"),
              (E = e === "mouseout" || e === "pointerout"),
              y &&
                n !== cu &&
                (_ = n.relatedTarget || n.fromElement) &&
                (an(_) || _[Nt]))
            )
              break e;
            if (
              (E || y) &&
              ((y =
                v.window === v
                  ? v
                  : (y = v.ownerDocument)
                    ? y.defaultView || y.parentWindow
                    : window),
              E
                ? ((_ = n.relatedTarget || n.toElement),
                  (E = f),
                  (_ = _ ? an(_) : null),
                  _ !== null &&
                    ((V = kn(_)), _ !== V || (_.tag !== 5 && _.tag !== 6)) &&
                    (_ = null))
                : ((E = null), (_ = f)),
              E !== _)
            ) {
              if (
                ((z = oc),
                (S = "onMouseLeave"),
                (p = "onMouseEnter"),
                (d = "mouse"),
                (e === "pointerout" || e === "pointerover") &&
                  ((z = uc),
                  (S = "onPointerLeave"),
                  (p = "onPointerEnter"),
                  (d = "pointer")),
                (V = E == null ? y : In(E)),
                (h = _ == null ? y : In(_)),
                (y = new z(S, d + "leave", E, n, v)),
                (y.target = V),
                (y.relatedTarget = h),
                (S = null),
                an(v) === f &&
                  ((z = new z(p, d + "enter", _, n, v)),
                  (z.target = h),
                  (z.relatedTarget = V),
                  (S = z)),
                (V = S),
                E && _)
              )
                t: {
                  for (z = E, p = _, d = 0, h = z; h; h = Ln(h)) d++;
                  for (h = 0, S = p; S; S = Ln(S)) h++;
                  for (; 0 < d - h;) ((z = Ln(z)), d--);
                  for (; 0 < h - d;) ((p = Ln(p)), h--);
                  for (; d--;) {
                    if (z === p || (p !== null && z === p.alternate)) break t;
                    ((z = Ln(z)), (p = Ln(p)));
                  }
                  z = null;
                }
              else z = null;
              (E !== null && wc(w, y, E, z, !1),
                _ !== null && V !== null && wc(w, V, _, z, !0));
            }
          }
          e: {
            if (
              ((y = f ? In(f) : window),
              (E = y.nodeName && y.nodeName.toLowerCase()),
              E === "select" || (E === "input" && y.type === "file"))
            )
              var T = jh;
            else if (cc(y))
              if (Od) T = Bh;
              else {
                T = Uh;
                var R = $h;
              }
            else
              (E = y.nodeName) &&
                E.toLowerCase() === "input" &&
                (y.type === "checkbox" || y.type === "radio") &&
                (T = Ah);
            if (T && (T = T(e, f))) {
              Md(w, T, n, v);
              break e;
            }
            (R && R(e, y, f),
              e === "focusout" &&
                (R = y._wrapperState) &&
                R.controlled &&
                y.type === "number" &&
                ou(y, "number", y.value));
          }
          switch (((R = f ? In(f) : window), e)) {
            case "focusin":
              (cc(R) || R.contentEditable === "true") &&
                ((Mn = R), (vu = f), (Mr = null));
              break;
            case "focusout":
              Mr = vu = Mn = null;
              break;
            case "mousedown":
              yu = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((yu = !1), mc(w, n, v));
              break;
            case "selectionchange":
              if (Wh) break;
            case "keydown":
            case "keyup":
              mc(w, n, v);
          }
          var D;
          if (ls)
            e: {
              switch (e) {
                case "compositionstart":
                  var M = "onCompositionStart";
                  break e;
                case "compositionend":
                  M = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  M = "onCompositionUpdate";
                  break e;
              }
              M = void 0;
            }
          else
            Dn
              ? Rd(e, n) && (M = "onCompositionEnd")
              : e === "keydown" &&
                n.keyCode === 229 &&
                (M = "onCompositionStart");
          (M &&
            (zd &&
              n.locale !== "ko" &&
              (Dn || M !== "onCompositionStart"
                ? M === "onCompositionEnd" && Dn && (D = Ld())
                : ((Ut = v),
                  (ts = "value" in Ut ? Ut.value : Ut.textContent),
                  (Dn = !0))),
            (R = uo(f, M)),
            0 < R.length &&
              ((M = new ic(M, e, null, n, v)),
              w.push({ event: M, listeners: R }),
              D ? (M.data = D) : ((D = Dd(n)), D !== null && (M.data = D)))),
            (D = Dh ? Mh(e, n) : Oh(e, n)) &&
              ((f = uo(f, "onBeforeInput")),
              0 < f.length &&
                ((v = new ic("onBeforeInput", "beforeinput", null, n, v)),
                w.push({ event: v, listeners: f }),
                (v.data = D))));
        }
        Wd(w, t);
      });
    }
    function Yr(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function uo(e, t) {
      for (var n = t + "Capture", r = []; e !== null;) {
        var l = e,
          o = l.stateNode;
        (l.tag === 5 &&
          o !== null &&
          ((l = o),
          (o = Ar(e, n)),
          o != null && r.unshift(Yr(e, o, l)),
          (o = Ar(e, t)),
          o != null && r.push(Yr(e, o, l))),
          (e = e.return));
      }
      return r;
    }
    function Ln(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5);
      return e || null;
    }
    function wc(e, t, n, r, l) {
      for (var o = t._reactName, i = []; n !== null && n !== r;) {
        var s = n,
          c = s.alternate,
          f = s.stateNode;
        if (c !== null && c === r) break;
        (s.tag === 5 &&
          f !== null &&
          ((s = f),
          l
            ? ((c = Ar(n, o)), c != null && i.unshift(Yr(n, c, s)))
            : l || ((c = Ar(n, o)), c != null && i.push(Yr(n, c, s)))),
          (n = n.return));
      }
      i.length !== 0 && e.push({ event: t, listeners: i });
    }
    var Kh = /\r\n?/g,
      Yh = /\u0000|�/g;
    function kc(e) {
      return (typeof e == "string" ? e : "" + e)
        .replace(
          Kh,
          `
`,
        )
        .replace(Yh, "");
    }
    function $l(e, t, n) {
      if (((t = kc(t)), kc(e) !== t && n)) throw Error(N(425));
    }
    function so() {}
    var wu = null,
      ku = null;
    function Su(e, t) {
      return (
        e === "textarea" ||
        e === "noscript" ||
        typeof t.children == "string" ||
        typeof t.children == "number" ||
        (typeof t.dangerouslySetInnerHTML == "object" &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Nu = typeof setTimeout == "function" ? setTimeout : void 0,
      Xh = typeof clearTimeout == "function" ? clearTimeout : void 0,
      Sc = typeof Promise == "function" ? Promise : void 0,
      Gh =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof Sc != "undefined"
            ? function (e) {
                return Sc.resolve(null).then(e).catch(qh);
              }
            : Nu;
    function qh(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Vi(e, t) {
      var n = t,
        r = 0;
      do {
        var l = n.nextSibling;
        if ((e.removeChild(n), l && l.nodeType === 8))
          if (((n = l.data), n === "/$")) {
            if (r === 0) {
              (e.removeChild(l), Hr(t));
              return;
            }
            r--;
          } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
        n = l;
      } while (n);
      Hr(t);
    }
    function Wt(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
          if (t === "/$") return null;
        }
      }
      return e;
    }
    function Nc(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "$" || n === "$!" || n === "$?") {
            if (t === 0) return e;
            t--;
          } else n === "/$" && t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    var nr = Math.random().toString(36).slice(2),
      st = "__reactFiber$" + nr,
      Xr = "__reactProps$" + nr,
      Nt = "__reactContainer$" + nr,
      Cu = "__reactEvents$" + nr,
      Zh = "__reactListeners$" + nr,
      Jh = "__reactHandles$" + nr;
    function an(e) {
      var t = e[st];
      if (t) return t;
      for (var n = e.parentNode; n;) {
        if ((t = n[Nt] || n[st])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = Nc(e); e !== null;) {
              if ((n = e[st])) return n;
              e = Nc(e);
            }
          return t;
        }
        ((e = n), (n = e.parentNode));
      }
      return null;
    }
    function rl(e) {
      return (
        (e = e[st] || e[Nt]),
        !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
          ? null
          : e
      );
    }
    function In(e) {
      if (e.tag === 5 || e.tag === 6) return e.stateNode;
      throw Error(N(33));
    }
    function Lo(e) {
      return e[Xr] || null;
    }
    var Eu = [],
      Fn = -1;
    function Jt(e) {
      return { current: e };
    }
    function K(e) {
      0 > Fn || ((e.current = Eu[Fn]), (Eu[Fn] = null), Fn--);
    }
    function W(e, t) {
      (Fn++, (Eu[Fn] = e.current), (e.current = t));
    }
    var qt = {},
      ge = Jt(qt),
      xe = Jt(!1),
      mn = qt;
    function Gn(e, t) {
      var n = e.type.contextTypes;
      if (!n) return qt;
      var r = e.stateNode;
      if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
      var l = {},
        o;
      for (o in n) l[o] = t[o];
      return (
        r &&
          ((e = e.stateNode),
          (e.__reactInternalMemoizedUnmaskedChildContext = t),
          (e.__reactInternalMemoizedMaskedChildContext = l)),
        l
      );
    }
    function _e(e) {
      return ((e = e.childContextTypes), e != null);
    }
    function ao() {
      (K(xe), K(ge));
    }
    function Cc(e, t, n) {
      if (ge.current !== qt) throw Error(N(168));
      (W(ge, t), W(xe, n));
    }
    function Kd(e, t, n) {
      var r = e.stateNode;
      if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
        return n;
      r = r.getChildContext();
      for (var l in r)
        if (!(l in t)) throw Error(N(108, $m(e) || "Unknown", l));
      return Z({}, n, r);
    }
    function co(e) {
      return (
        (e =
          ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
          qt),
        (mn = ge.current),
        W(ge, e),
        W(xe, xe.current),
        !0
      );
    }
    function Ec(e, t, n) {
      var r = e.stateNode;
      if (!r) throw Error(N(169));
      (n
        ? ((e = Kd(e, t, mn)),
          (r.__reactInternalMemoizedMergedChildContext = e),
          K(xe),
          K(ge),
          W(ge, e))
        : K(xe),
        W(xe, n));
    }
    var vt = null,
      zo = !1,
      Hi = !1;
    function Yd(e) {
      vt === null ? (vt = [e]) : vt.push(e);
    }
    function bh(e) {
      ((zo = !0), Yd(e));
    }
    function bt() {
      if (!Hi && vt !== null) {
        Hi = !0;
        var e = 0,
          t = $;
        try {
          var n = vt;
          for ($ = 1; e < n.length; e++) {
            var r = n[e];
            do r = r(!0);
            while (r !== null);
          }
          ((vt = null), (zo = !1));
        } catch (l) {
          throw (vt !== null && (vt = vt.slice(e + 1)), yd(Zu, bt), l);
        } finally {
          (($ = t), (Hi = !1));
        }
      }
      return null;
    }
    var jn = [],
      $n = 0,
      fo = null,
      po = 0,
      je = [],
      $e = 0,
      hn = null,
      yt = 1,
      wt = "";
    function un(e, t) {
      ((jn[$n++] = po), (jn[$n++] = fo), (fo = e), (po = t));
    }
    function Xd(e, t, n) {
      ((je[$e++] = yt), (je[$e++] = wt), (je[$e++] = hn), (hn = e));
      var r = yt;
      e = wt;
      var l = 32 - qe(r) - 1;
      ((r &= ~(1 << l)), (n += 1));
      var o = 32 - qe(t) + l;
      if (30 < o) {
        var i = l - (l % 5);
        ((o = (r & ((1 << i) - 1)).toString(32)),
          (r >>= i),
          (l -= i),
          (yt = (1 << (32 - qe(t) + l)) | (n << l) | r),
          (wt = o + e));
      } else ((yt = (1 << o) | (n << l) | r), (wt = e));
    }
    function is(e) {
      e.return !== null && (un(e, 1), Xd(e, 1, 0));
    }
    function us(e) {
      for (; e === fo;)
        ((fo = jn[--$n]), (jn[$n] = null), (po = jn[--$n]), (jn[$n] = null));
      for (; e === hn;)
        ((hn = je[--$e]),
          (je[$e] = null),
          (wt = je[--$e]),
          (je[$e] = null),
          (yt = je[--$e]),
          (je[$e] = null));
    }
    var ze = null,
      Le = null,
      Y = !1,
      Ge = null;
    function Gd(e, t) {
      var n = Ue(5, null, null, 0);
      ((n.elementType = "DELETED"),
        (n.stateNode = t),
        (n.return = e),
        (t = e.deletions),
        t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
    }
    function xc(e, t) {
      switch (e.tag) {
        case 5:
          var n = e.type;
          return (
            (t =
              t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
                ? null
                : t),
            t !== null
              ? ((e.stateNode = t), (ze = e), (Le = Wt(t.firstChild)), !0)
              : !1
          );
        case 6:
          return (
            (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
            t !== null ? ((e.stateNode = t), (ze = e), (Le = null), !0) : !1
          );
        case 13:
          return (
            (t = t.nodeType !== 8 ? null : t),
            t !== null
              ? ((n = hn !== null ? { id: yt, overflow: wt } : null),
                (e.memoizedState = {
                  dehydrated: t,
                  treeContext: n,
                  retryLane: 1073741824,
                }),
                (n = Ue(18, null, null, 0)),
                (n.stateNode = t),
                (n.return = e),
                (e.child = n),
                (ze = e),
                (Le = null),
                !0)
              : !1
          );
        default:
          return !1;
      }
    }
    function xu(e) {
      return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
    }
    function _u(e) {
      if (Y) {
        var t = Le;
        if (t) {
          var n = t;
          if (!xc(e, t)) {
            if (xu(e)) throw Error(N(418));
            t = Wt(n.nextSibling);
            var r = ze;
            t && xc(e, t)
              ? Gd(r, n)
              : ((e.flags = (e.flags & -4097) | 2), (Y = !1), (ze = e));
          }
        } else {
          if (xu(e)) throw Error(N(418));
          ((e.flags = (e.flags & -4097) | 2), (Y = !1), (ze = e));
        }
      }
    }
    function _c(e) {
      for (
        e = e.return;
        e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
      )
        e = e.return;
      ze = e;
    }
    function Ul(e) {
      if (e !== ze) return !1;
      if (!Y) return (_c(e), (Y = !0), !1);
      var t;
      if (
        ((t = e.tag !== 3) &&
          !(t = e.tag !== 5) &&
          ((t = e.type),
          (t = t !== "head" && t !== "body" && !Su(e.type, e.memoizedProps))),
        t && (t = Le))
      ) {
        if (xu(e)) throw (qd(), Error(N(418)));
        for (; t;) (Gd(e, t), (t = Wt(t.nextSibling)));
      }
      if ((_c(e), e.tag === 13)) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(N(317));
        e: {
          for (e = e.nextSibling, t = 0; e;) {
            if (e.nodeType === 8) {
              var n = e.data;
              if (n === "/$") {
                if (t === 0) {
                  Le = Wt(e.nextSibling);
                  break e;
                }
                t--;
              } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
            }
            e = e.nextSibling;
          }
          Le = null;
        }
      } else Le = ze ? Wt(e.stateNode.nextSibling) : null;
      return !0;
    }
    function qd() {
      for (var e = Le; e;) e = Wt(e.nextSibling);
    }
    function qn() {
      ((Le = ze = null), (Y = !1));
    }
    function ss(e) {
      Ge === null ? (Ge = [e]) : Ge.push(e);
    }
    var eg = xt.ReactCurrentBatchConfig;
    function Sr(e, t, n) {
      if (
        ((e = n.ref),
        e !== null && typeof e != "function" && typeof e != "object")
      ) {
        if (n._owner) {
          if (((n = n._owner), n)) {
            if (n.tag !== 1) throw Error(N(309));
            var r = n.stateNode;
          }
          if (!r) throw Error(N(147, e));
          var l = r,
            o = "" + e;
          return t !== null &&
            t.ref !== null &&
            typeof t.ref == "function" &&
            t.ref._stringRef === o
            ? t.ref
            : ((t = function (i) {
                var s = l.refs;
                i === null ? delete s[o] : (s[o] = i);
              }),
              (t._stringRef = o),
              t);
        }
        if (typeof e != "string") throw Error(N(284));
        if (!n._owner) throw Error(N(290, e));
      }
      return e;
    }
    function Al(e, t) {
      throw (
        (e = Object.prototype.toString.call(t)),
        Error(
          N(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        )
      );
    }
    function Pc(e) {
      var t = e._init;
      return t(e._payload);
    }
    function Zd(e) {
      function t(p, d) {
        if (e) {
          var h = p.deletions;
          h === null ? ((p.deletions = [d]), (p.flags |= 16)) : h.push(d);
        }
      }
      function n(p, d) {
        if (!e) return null;
        for (; d !== null;) (t(p, d), (d = d.sibling));
        return null;
      }
      function r(p, d) {
        for (p = new Map(); d !== null;)
          (d.key !== null ? p.set(d.key, d) : p.set(d.index, d),
            (d = d.sibling));
        return p;
      }
      function l(p, d) {
        return ((p = Xt(p, d)), (p.index = 0), (p.sibling = null), p);
      }
      function o(p, d, h) {
        return (
          (p.index = h),
          e
            ? ((h = p.alternate),
              h !== null
                ? ((h = h.index), h < d ? ((p.flags |= 2), d) : h)
                : ((p.flags |= 2), d))
            : ((p.flags |= 1048576), d)
        );
      }
      function i(p) {
        return (e && p.alternate === null && (p.flags |= 2), p);
      }
      function s(p, d, h, S) {
        return d === null || d.tag !== 6
          ? ((d = qi(h, p.mode, S)), (d.return = p), d)
          : ((d = l(d, h)), (d.return = p), d);
      }
      function c(p, d, h, S) {
        var T = h.type;
        return T === Rn
          ? v(p, d, h.props.children, S, h.key)
          : d !== null &&
              (d.elementType === T ||
                (typeof T == "object" &&
                  T !== null &&
                  T.$$typeof === It &&
                  Pc(T) === d.type))
            ? ((S = l(d, h.props)), (S.ref = Sr(p, d, h)), (S.return = p), S)
            : ((S = bl(h.type, h.key, h.props, null, p.mode, S)),
              (S.ref = Sr(p, d, h)),
              (S.return = p),
              S);
      }
      function f(p, d, h, S) {
        return d === null ||
          d.tag !== 4 ||
          d.stateNode.containerInfo !== h.containerInfo ||
          d.stateNode.implementation !== h.implementation
          ? ((d = Zi(h, p.mode, S)), (d.return = p), d)
          : ((d = l(d, h.children || [])), (d.return = p), d);
      }
      function v(p, d, h, S, T) {
        return d === null || d.tag !== 7
          ? ((d = pn(h, p.mode, S, T)), (d.return = p), d)
          : ((d = l(d, h)), (d.return = p), d);
      }
      function w(p, d, h) {
        if ((typeof d == "string" && d !== "") || typeof d == "number")
          return ((d = qi("" + d, p.mode, h)), (d.return = p), d);
        if (typeof d == "object" && d !== null) {
          switch (d.$$typeof) {
            case xl:
              return (
                (h = bl(d.type, d.key, d.props, null, p.mode, h)),
                (h.ref = Sr(p, null, d)),
                (h.return = p),
                h
              );
            case zn:
              return ((d = Zi(d, p.mode, h)), (d.return = p), d);
            case It:
              var S = d._init;
              return w(p, S(d._payload), h);
          }
          if (_r(d) || vr(d))
            return ((d = pn(d, p.mode, h, null)), (d.return = p), d);
          Al(p, d);
        }
        return null;
      }
      function y(p, d, h, S) {
        var T = d !== null ? d.key : null;
        if ((typeof h == "string" && h !== "") || typeof h == "number")
          return T !== null ? null : s(p, d, "" + h, S);
        if (typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case xl:
              return h.key === T ? c(p, d, h, S) : null;
            case zn:
              return h.key === T ? f(p, d, h, S) : null;
            case It:
              return ((T = h._init), y(p, d, T(h._payload), S));
          }
          if (_r(h) || vr(h)) return T !== null ? null : v(p, d, h, S, null);
          Al(p, h);
        }
        return null;
      }
      function E(p, d, h, S, T) {
        if ((typeof S == "string" && S !== "") || typeof S == "number")
          return ((p = p.get(h) || null), s(d, p, "" + S, T));
        if (typeof S == "object" && S !== null) {
          switch (S.$$typeof) {
            case xl:
              return (
                (p = p.get(S.key === null ? h : S.key) || null),
                c(d, p, S, T)
              );
            case zn:
              return (
                (p = p.get(S.key === null ? h : S.key) || null),
                f(d, p, S, T)
              );
            case It:
              var R = S._init;
              return E(p, d, h, R(S._payload), T);
          }
          if (_r(S) || vr(S))
            return ((p = p.get(h) || null), v(d, p, S, T, null));
          Al(d, S);
        }
        return null;
      }
      function _(p, d, h, S) {
        for (
          var T = null, R = null, D = d, M = (d = 0), X = null;
          D !== null && M < h.length;
          M++
        ) {
          D.index > M ? ((X = D), (D = null)) : (X = D.sibling);
          var I = y(p, D, h[M], S);
          if (I === null) {
            D === null && (D = X);
            break;
          }
          (e && D && I.alternate === null && t(p, D),
            (d = o(I, d, M)),
            R === null ? (T = I) : (R.sibling = I),
            (R = I),
            (D = X));
        }
        if (M === h.length) return (n(p, D), Y && un(p, M), T);
        if (D === null) {
          for (; M < h.length; M++)
            ((D = w(p, h[M], S)),
              D !== null &&
                ((d = o(D, d, M)),
                R === null ? (T = D) : (R.sibling = D),
                (R = D)));
          return (Y && un(p, M), T);
        }
        for (D = r(p, D); M < h.length; M++)
          ((X = E(D, p, M, h[M], S)),
            X !== null &&
              (e &&
                X.alternate !== null &&
                D.delete(X.key === null ? M : X.key),
              (d = o(X, d, M)),
              R === null ? (T = X) : (R.sibling = X),
              (R = X)));
        return (
          e &&
            D.forEach(function (Oe) {
              return t(p, Oe);
            }),
          Y && un(p, M),
          T
        );
      }
      function z(p, d, h, S) {
        var T = vr(h);
        if (typeof T != "function") throw Error(N(150));
        if (((h = T.call(h)), h == null)) throw Error(N(151));
        for (
          var R = (T = null), D = d, M = (d = 0), X = null, I = h.next();
          D !== null && !I.done;
          M++, I = h.next()
        ) {
          D.index > M ? ((X = D), (D = null)) : (X = D.sibling);
          var Oe = y(p, D, I.value, S);
          if (Oe === null) {
            D === null && (D = X);
            break;
          }
          (e && D && Oe.alternate === null && t(p, D),
            (d = o(Oe, d, M)),
            R === null ? (T = Oe) : (R.sibling = Oe),
            (R = Oe),
            (D = X));
        }
        if (I.done) return (n(p, D), Y && un(p, M), T);
        if (D === null) {
          for (; !I.done; M++, I = h.next())
            ((I = w(p, I.value, S)),
              I !== null &&
                ((d = o(I, d, M)),
                R === null ? (T = I) : (R.sibling = I),
                (R = I)));
          return (Y && un(p, M), T);
        }
        for (D = r(p, D); !I.done; M++, I = h.next())
          ((I = E(D, p, M, I.value, S)),
            I !== null &&
              (e &&
                I.alternate !== null &&
                D.delete(I.key === null ? M : I.key),
              (d = o(I, d, M)),
              R === null ? (T = I) : (R.sibling = I),
              (R = I)));
        return (
          e &&
            D.forEach(function (Ie) {
              return t(p, Ie);
            }),
          Y && un(p, M),
          T
        );
      }
      function V(p, d, h, S) {
        if (
          (typeof h == "object" &&
            h !== null &&
            h.type === Rn &&
            h.key === null &&
            (h = h.props.children),
          typeof h == "object" && h !== null)
        ) {
          switch (h.$$typeof) {
            case xl:
              e: {
                for (var T = h.key, R = d; R !== null;) {
                  if (R.key === T) {
                    if (((T = h.type), T === Rn)) {
                      if (R.tag === 7) {
                        (n(p, R.sibling),
                          (d = l(R, h.props.children)),
                          (d.return = p),
                          (p = d));
                        break e;
                      }
                    } else if (
                      R.elementType === T ||
                      (typeof T == "object" &&
                        T !== null &&
                        T.$$typeof === It &&
                        Pc(T) === R.type)
                    ) {
                      (n(p, R.sibling),
                        (d = l(R, h.props)),
                        (d.ref = Sr(p, R, h)),
                        (d.return = p),
                        (p = d));
                      break e;
                    }
                    n(p, R);
                    break;
                  } else t(p, R);
                  R = R.sibling;
                }
                h.type === Rn
                  ? ((d = pn(h.props.children, p.mode, S, h.key)),
                    (d.return = p),
                    (p = d))
                  : ((S = bl(h.type, h.key, h.props, null, p.mode, S)),
                    (S.ref = Sr(p, d, h)),
                    (S.return = p),
                    (p = S));
              }
              return i(p);
            case zn:
              e: {
                for (R = h.key; d !== null;) {
                  if (d.key === R)
                    if (
                      d.tag === 4 &&
                      d.stateNode.containerInfo === h.containerInfo &&
                      d.stateNode.implementation === h.implementation
                    ) {
                      (n(p, d.sibling),
                        (d = l(d, h.children || [])),
                        (d.return = p),
                        (p = d));
                      break e;
                    } else {
                      n(p, d);
                      break;
                    }
                  else t(p, d);
                  d = d.sibling;
                }
                ((d = Zi(h, p.mode, S)), (d.return = p), (p = d));
              }
              return i(p);
            case It:
              return ((R = h._init), V(p, d, R(h._payload), S));
          }
          if (_r(h)) return _(p, d, h, S);
          if (vr(h)) return z(p, d, h, S);
          Al(p, h);
        }
        return (typeof h == "string" && h !== "") || typeof h == "number"
          ? ((h = "" + h),
            d !== null && d.tag === 6
              ? (n(p, d.sibling), (d = l(d, h)), (d.return = p), (p = d))
              : (n(p, d), (d = qi(h, p.mode, S)), (d.return = p), (p = d)),
            i(p))
          : n(p, d);
      }
      return V;
    }
    var Zn = Zd(!0),
      Jd = Zd(!1),
      mo = Jt(null),
      ho = null,
      Un = null,
      as = null;
    function cs() {
      as = Un = ho = null;
    }
    function ds(e) {
      var t = mo.current;
      (K(mo), (e._currentValue = t));
    }
    function Pu(e, t, n) {
      for (; e !== null;) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) !== t
            ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
            : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function Kn(e, t) {
      ((ho = e),
        (as = Un = null),
        (e = e.dependencies),
        e !== null &&
          e.firstContext !== null &&
          ((e.lanes & t) !== 0 && (Ee = !0), (e.firstContext = null)));
    }
    function Be(e) {
      var t = e._currentValue;
      if (as !== e)
        if (((e = { context: e, memoizedValue: t, next: null }), Un === null)) {
          if (ho === null) throw Error(N(308));
          ((Un = e), (ho.dependencies = { lanes: 0, firstContext: e }));
        } else Un = Un.next = e;
      return t;
    }
    var cn = null;
    function fs(e) {
      cn === null ? (cn = [e]) : cn.push(e);
    }
    function bd(e, t, n, r) {
      var l = t.interleaved;
      return (
        l === null ? ((n.next = n), fs(t)) : ((n.next = l.next), (l.next = n)),
        (t.interleaved = n),
        Ct(e, r)
      );
    }
    function Ct(e, t) {
      e.lanes |= t;
      var n = e.alternate;
      for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;)
        ((e.childLanes |= t),
          (n = e.alternate),
          n !== null && (n.childLanes |= t),
          (n = e),
          (e = e.return));
      return n.tag === 3 ? n.stateNode : null;
    }
    var Ft = !1;
    function ps(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, interleaved: null, lanes: 0 },
        effects: null,
      };
    }
    function ef(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            effects: e.effects,
          }));
    }
    function kt(e, t) {
      return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null,
      };
    }
    function Qt(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), (F & 2) !== 0)) {
        var l = r.pending;
        return (
          l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
          (r.pending = t),
          Ct(e, n)
        );
      }
      return (
        (l = r.interleaved),
        l === null ? ((t.next = t), fs(r)) : ((t.next = l.next), (l.next = t)),
        (r.interleaved = t),
        Ct(e, n)
      );
    }
    function Yl(e, t, n) {
      if (
        ((t = t.updateQueue),
        t !== null && ((t = t.shared), (n & 4194240) !== 0))
      ) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Ju(e, n));
      }
    }
    function Tc(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var l = null,
          o = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var i = {
              eventTime: n.eventTime,
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: n.callback,
              next: null,
            };
            (o === null ? (l = o = i) : (o = o.next = i), (n = n.next));
          } while (n !== null);
          o === null ? (l = o = t) : (o = o.next = t);
        } else l = o = t;
        ((n = {
          baseState: r.baseState,
          firstBaseUpdate: l,
          lastBaseUpdate: o,
          shared: r.shared,
          effects: r.effects,
        }),
          (e.updateQueue = n));
        return;
      }
      ((e = n.lastBaseUpdate),
        e === null ? (n.firstBaseUpdate = t) : (e.next = t),
        (n.lastBaseUpdate = t));
    }
    function go(e, t, n, r) {
      var l = e.updateQueue;
      Ft = !1;
      var o = l.firstBaseUpdate,
        i = l.lastBaseUpdate,
        s = l.shared.pending;
      if (s !== null) {
        l.shared.pending = null;
        var c = s,
          f = c.next;
        ((c.next = null), i === null ? (o = f) : (i.next = f), (i = c));
        var v = e.alternate;
        v !== null &&
          ((v = v.updateQueue),
          (s = v.lastBaseUpdate),
          s !== i &&
            (s === null ? (v.firstBaseUpdate = f) : (s.next = f),
            (v.lastBaseUpdate = c)));
      }
      if (o !== null) {
        var w = l.baseState;
        ((i = 0), (v = f = c = null), (s = o));
        do {
          var y = s.lane,
            E = s.eventTime;
          if ((r & y) === y) {
            v !== null &&
              (v = v.next =
                {
                  eventTime: E,
                  lane: 0,
                  tag: s.tag,
                  payload: s.payload,
                  callback: s.callback,
                  next: null,
                });
            e: {
              var _ = e,
                z = s;
              switch (((y = t), (E = n), z.tag)) {
                case 1:
                  if (((_ = z.payload), typeof _ == "function")) {
                    w = _.call(E, w, y);
                    break e;
                  }
                  w = _;
                  break e;
                case 3:
                  _.flags = (_.flags & -65537) | 128;
                case 0:
                  if (
                    ((_ = z.payload),
                    (y = typeof _ == "function" ? _.call(E, w, y) : _),
                    y == null)
                  )
                    break e;
                  w = Z({}, w, y);
                  break e;
                case 2:
                  Ft = !0;
              }
            }
            s.callback !== null &&
              s.lane !== 0 &&
              ((e.flags |= 64),
              (y = l.effects),
              y === null ? (l.effects = [s]) : y.push(s));
          } else
            ((E = {
              eventTime: E,
              lane: y,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            }),
              v === null ? ((f = v = E), (c = w)) : (v = v.next = E),
              (i |= y));
          if (((s = s.next), s === null)) {
            if (((s = l.shared.pending), s === null)) break;
            ((y = s),
              (s = y.next),
              (y.next = null),
              (l.lastBaseUpdate = y),
              (l.shared.pending = null));
          }
        } while (!0);
        if (
          (v === null && (c = w),
          (l.baseState = c),
          (l.firstBaseUpdate = f),
          (l.lastBaseUpdate = v),
          (t = l.shared.interleaved),
          t !== null)
        ) {
          l = t;
          do ((i |= l.lane), (l = l.next));
          while (l !== t);
        } else o === null && (l.shared.lanes = 0);
        ((vn |= i), (e.lanes = i), (e.memoizedState = w));
      }
    }
    function Lc(e, t, n) {
      if (((e = t.effects), (t.effects = null), e !== null))
        for (t = 0; t < e.length; t++) {
          var r = e[t],
            l = r.callback;
          if (l !== null) {
            if (((r.callback = null), (r = n), typeof l != "function"))
              throw Error(N(191, l));
            l.call(r);
          }
        }
    }
    var ll = {},
      ct = Jt(ll),
      Gr = Jt(ll),
      qr = Jt(ll);
    function dn(e) {
      if (e === ll) throw Error(N(174));
      return e;
    }
    function ms(e, t) {
      switch ((W(qr, t), W(Gr, e), W(ct, ll), (e = t.nodeType), e)) {
        case 9:
        case 11:
          t = (t = t.documentElement) ? t.namespaceURI : uu(null, "");
          break;
        default:
          ((e = e === 8 ? t.parentNode : t),
            (t = e.namespaceURI || null),
            (e = e.tagName),
            (t = uu(t, e)));
      }
      (K(ct), W(ct, t));
    }
    function Jn() {
      (K(ct), K(Gr), K(qr));
    }
    function tf(e) {
      dn(qr.current);
      var t = dn(ct.current),
        n = uu(t, e.type);
      t !== n && (W(Gr, e), W(ct, n));
    }
    function hs(e) {
      Gr.current === e && (K(ct), K(Gr));
    }
    var G = Jt(0);
    function vo(e) {
      for (var t = e; t !== null;) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (
            n !== null &&
            ((n = n.dehydrated),
            n === null || n.data === "$?" || n.data === "$!")
          )
            return t;
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var Wi = [];
    function gs() {
      for (var e = 0; e < Wi.length; e++)
        Wi[e]._workInProgressVersionPrimary = null;
      Wi.length = 0;
    }
    var Xl = xt.ReactCurrentDispatcher,
      Qi = xt.ReactCurrentBatchConfig,
      gn = 0,
      q = null,
      re = null,
      oe = null,
      yo = !1,
      Or = !1,
      Zr = 0,
      tg = 0;
    function pe() {
      throw Error(N(321));
    }
    function vs(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Je(e[n], t[n])) return !1;
      return !0;
    }
    function ys(e, t, n, r, l, o) {
      if (
        ((gn = o),
        (q = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (Xl.current = e === null || e.memoizedState === null ? og : ig),
        (e = n(r, l)),
        Or)
      ) {
        o = 0;
        do {
          if (((Or = !1), (Zr = 0), 25 <= o)) throw Error(N(301));
          ((o += 1),
            (oe = re = null),
            (t.updateQueue = null),
            (Xl.current = ug),
            (e = n(r, l)));
        } while (Or);
      }
      if (
        ((Xl.current = wo),
        (t = re !== null && re.next !== null),
        (gn = 0),
        (oe = re = q = null),
        (yo = !1),
        t)
      )
        throw Error(N(300));
      return e;
    }
    function ws() {
      var e = Zr !== 0;
      return ((Zr = 0), e);
    }
    function ut() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        oe === null ? (q.memoizedState = oe = e) : (oe = oe.next = e),
        oe
      );
    }
    function Ve() {
      if (re === null) {
        var e = q.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = re.next;
      var t = oe === null ? q.memoizedState : oe.next;
      if (t !== null) ((oe = t), (re = e));
      else {
        if (e === null) throw Error(N(310));
        ((re = e),
          (e = {
            memoizedState: re.memoizedState,
            baseState: re.baseState,
            baseQueue: re.baseQueue,
            queue: re.queue,
            next: null,
          }),
          oe === null ? (q.memoizedState = oe = e) : (oe = oe.next = e));
      }
      return oe;
    }
    function Jr(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function Ki(e) {
      var t = Ve(),
        n = t.queue;
      if (n === null) throw Error(N(311));
      n.lastRenderedReducer = e;
      var r = re,
        l = r.baseQueue,
        o = n.pending;
      if (o !== null) {
        if (l !== null) {
          var i = l.next;
          ((l.next = o.next), (o.next = i));
        }
        ((r.baseQueue = l = o), (n.pending = null));
      }
      if (l !== null) {
        ((o = l.next), (r = r.baseState));
        var s = (i = null),
          c = null,
          f = o;
        do {
          var v = f.lane;
          if ((gn & v) === v)
            (c !== null &&
              (c = c.next =
                {
                  lane: 0,
                  action: f.action,
                  hasEagerState: f.hasEagerState,
                  eagerState: f.eagerState,
                  next: null,
                }),
              (r = f.hasEagerState ? f.eagerState : e(r, f.action)));
          else {
            var w = {
              lane: v,
              action: f.action,
              hasEagerState: f.hasEagerState,
              eagerState: f.eagerState,
              next: null,
            };
            (c === null ? ((s = c = w), (i = r)) : (c = c.next = w),
              (q.lanes |= v),
              (vn |= v));
          }
          f = f.next;
        } while (f !== null && f !== o);
        (c === null ? (i = r) : (c.next = s),
          Je(r, t.memoizedState) || (Ee = !0),
          (t.memoizedState = r),
          (t.baseState = i),
          (t.baseQueue = c),
          (n.lastRenderedState = r));
      }
      if (((e = n.interleaved), e !== null)) {
        l = e;
        do ((o = l.lane), (q.lanes |= o), (vn |= o), (l = l.next));
        while (l !== e);
      } else l === null && (n.lanes = 0);
      return [t.memoizedState, n.dispatch];
    }
    function Yi(e) {
      var t = Ve(),
        n = t.queue;
      if (n === null) throw Error(N(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        l = n.pending,
        o = t.memoizedState;
      if (l !== null) {
        n.pending = null;
        var i = (l = l.next);
        do ((o = e(o, i.action)), (i = i.next));
        while (i !== l);
        (Je(o, t.memoizedState) || (Ee = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o));
      }
      return [o, r];
    }
    function nf() {}
    function rf(e, t) {
      var n = q,
        r = Ve(),
        l = t(),
        o = !Je(r.memoizedState, l);
      if (
        (o && ((r.memoizedState = l), (Ee = !0)),
        (r = r.queue),
        ks(uf.bind(null, n, r, e), [e]),
        r.getSnapshot !== t || o || (oe !== null && oe.memoizedState.tag & 1))
      ) {
        if (
          ((n.flags |= 2048),
          br(9, of.bind(null, n, r, l, t), void 0, null),
          ie === null)
        )
          throw Error(N(349));
        (gn & 30) !== 0 || lf(n, t, l);
      }
      return l;
    }
    function lf(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = q.updateQueue),
        t === null
          ? ((t = { lastEffect: null, stores: null }),
            (q.updateQueue = t),
            (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
    }
    function of(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), sf(t) && af(e));
    }
    function uf(e, t, n) {
      return n(function () {
        sf(t) && af(e);
      });
    }
    function sf(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Je(e, n);
      } catch (r) {
        return !0;
      }
    }
    function af(e) {
      var t = Ct(e, 1);
      t !== null && Ze(t, e, 1, -1);
    }
    function zc(e) {
      var t = ut();
      return (
        typeof e == "function" && (e = e()),
        (t.memoizedState = t.baseState = e),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Jr,
          lastRenderedState: e,
        }),
        (t.queue = e),
        (e = e.dispatch = lg.bind(null, q, e)),
        [t.memoizedState, e]
      );
    }
    function br(e, t, n, r) {
      return (
        (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
        (t = q.updateQueue),
        t === null
          ? ((t = { lastEffect: null, stores: null }),
            (q.updateQueue = t),
            (t.lastEffect = e.next = e))
          : ((n = t.lastEffect),
            n === null
              ? (t.lastEffect = e.next = e)
              : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
        e
      );
    }
    function cf() {
      return Ve().memoizedState;
    }
    function Gl(e, t, n, r) {
      var l = ut();
      ((q.flags |= e),
        (l.memoizedState = br(1 | t, n, void 0, r === void 0 ? null : r)));
    }
    function Ro(e, t, n, r) {
      var l = Ve();
      r = r === void 0 ? null : r;
      var o = void 0;
      if (re !== null) {
        var i = re.memoizedState;
        if (((o = i.destroy), r !== null && vs(r, i.deps))) {
          l.memoizedState = br(t, n, o, r);
          return;
        }
      }
      ((q.flags |= e), (l.memoizedState = br(1 | t, n, o, r)));
    }
    function Rc(e, t) {
      return Gl(8390656, 8, e, t);
    }
    function ks(e, t) {
      return Ro(2048, 8, e, t);
    }
    function df(e, t) {
      return Ro(4, 2, e, t);
    }
    function ff(e, t) {
      return Ro(4, 4, e, t);
    }
    function pf(e, t) {
      if (typeof t == "function")
        return (
          (e = e()),
          t(e),
          function () {
            t(null);
          }
        );
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function mf(e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        Ro(4, 4, pf.bind(null, t, e), n)
      );
    }
    function Ss() {}
    function hf(e, t) {
      var n = Ve();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return r !== null && t !== null && vs(t, r[1])
        ? r[0]
        : ((n.memoizedState = [e, t]), e);
    }
    function gf(e, t) {
      var n = Ve();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return r !== null && t !== null && vs(t, r[1])
        ? r[0]
        : ((e = e()), (n.memoizedState = [e, t]), e);
    }
    function vf(e, t, n) {
      return (gn & 21) === 0
        ? (e.baseState && ((e.baseState = !1), (Ee = !0)),
          (e.memoizedState = n))
        : (Je(n, t) ||
            ((n = Sd()), (q.lanes |= n), (vn |= n), (e.baseState = !0)),
          t);
    }
    function ng(e, t) {
      var n = $;
      (($ = n !== 0 && 4 > n ? n : 4), e(!0));
      var r = Qi.transition;
      Qi.transition = {};
      try {
        (e(!1), t());
      } finally {
        (($ = n), (Qi.transition = r));
      }
    }
    function yf() {
      return Ve().memoizedState;
    }
    function rg(e, t, n) {
      var r = Yt(e);
      if (
        ((n = {
          lane: r,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        wf(e))
      )
        kf(t, n);
      else if (((n = bd(e, t, n, r)), n !== null)) {
        var l = Se();
        (Ze(n, e, r, l), Sf(n, t, r));
      }
    }
    function lg(e, t, n) {
      var r = Yt(e),
        l = {
          lane: r,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        };
      if (wf(e)) kf(t, l);
      else {
        var o = e.alternate;
        if (
          e.lanes === 0 &&
          (o === null || o.lanes === 0) &&
          ((o = t.lastRenderedReducer), o !== null)
        )
          try {
            var i = t.lastRenderedState,
              s = o(i, n);
            if (((l.hasEagerState = !0), (l.eagerState = s), Je(s, i))) {
              var c = t.interleaved;
              (c === null
                ? ((l.next = l), fs(t))
                : ((l.next = c.next), (c.next = l)),
                (t.interleaved = l));
              return;
            }
          } catch (f) {
          } finally {
          }
        ((n = bd(e, t, l, r)),
          n !== null && ((l = Se()), Ze(n, e, r, l), Sf(n, t, r)));
      }
    }
    function wf(e) {
      var t = e.alternate;
      return e === q || (t !== null && t === q);
    }
    function kf(e, t) {
      Or = yo = !0;
      var n = e.pending;
      (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t));
    }
    function Sf(e, t, n) {
      if ((n & 4194240) !== 0) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Ju(e, n));
      }
    }
    var wo = {
        readContext: Be,
        useCallback: pe,
        useContext: pe,
        useEffect: pe,
        useImperativeHandle: pe,
        useInsertionEffect: pe,
        useLayoutEffect: pe,
        useMemo: pe,
        useReducer: pe,
        useRef: pe,
        useState: pe,
        useDebugValue: pe,
        useDeferredValue: pe,
        useTransition: pe,
        useMutableSource: pe,
        useSyncExternalStore: pe,
        useId: pe,
        unstable_isNewReconciler: !1,
      },
      og = {
        readContext: Be,
        useCallback: function (e, t) {
          return ((ut().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: Be,
        useEffect: Rc,
        useImperativeHandle: function (e, t, n) {
          return (
            (n = n != null ? n.concat([e]) : null),
            Gl(4194308, 4, pf.bind(null, t, e), n)
          );
        },
        useLayoutEffect: function (e, t) {
          return Gl(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          return Gl(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = ut();
          return (
            (t = t === void 0 ? null : t),
            (e = e()),
            (n.memoizedState = [e, t]),
            e
          );
        },
        useReducer: function (e, t, n) {
          var r = ut();
          return (
            (t = n !== void 0 ? n(t) : t),
            (r.memoizedState = r.baseState = t),
            (e = {
              pending: null,
              interleaved: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: t,
            }),
            (r.queue = e),
            (e = e.dispatch = rg.bind(null, q, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = ut();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: zc,
        useDebugValue: Ss,
        useDeferredValue: function (e) {
          return (ut().memoizedState = e);
        },
        useTransition: function () {
          var e = zc(!1),
            t = e[0];
          return ((e = ng.bind(null, e[1])), (ut().memoizedState = e), [t, e]);
        },
        useMutableSource: function () {},
        useSyncExternalStore: function (e, t, n) {
          var r = q,
            l = ut();
          if (Y) {
            if (n === void 0) throw Error(N(407));
            n = n();
          } else {
            if (((n = t()), ie === null)) throw Error(N(349));
            (gn & 30) !== 0 || lf(r, t, n);
          }
          l.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (l.queue = o),
            Rc(uf.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            br(9, of.bind(null, r, o, n, t), void 0, null),
            n
          );
        },
        useId: function () {
          var e = ut(),
            t = ie.identifierPrefix;
          if (Y) {
            var n = wt,
              r = yt;
            ((n = (r & ~(1 << (32 - qe(r) - 1))).toString(32) + n),
              (t = ":" + t + "R" + n),
              (n = Zr++),
              0 < n && (t += "H" + n.toString(32)),
              (t += ":"));
          } else ((n = tg++), (t = ":" + t + "r" + n.toString(32) + ":"));
          return (e.memoizedState = t);
        },
        unstable_isNewReconciler: !1,
      },
      ig = {
        readContext: Be,
        useCallback: hf,
        useContext: Be,
        useEffect: ks,
        useImperativeHandle: mf,
        useInsertionEffect: df,
        useLayoutEffect: ff,
        useMemo: gf,
        useReducer: Ki,
        useRef: cf,
        useState: function () {
          return Ki(Jr);
        },
        useDebugValue: Ss,
        useDeferredValue: function (e) {
          var t = Ve();
          return vf(t, re.memoizedState, e);
        },
        useTransition: function () {
          var e = Ki(Jr)[0],
            t = Ve().memoizedState;
          return [e, t];
        },
        useMutableSource: nf,
        useSyncExternalStore: rf,
        useId: yf,
        unstable_isNewReconciler: !1,
      },
      ug = {
        readContext: Be,
        useCallback: hf,
        useContext: Be,
        useEffect: ks,
        useImperativeHandle: mf,
        useInsertionEffect: df,
        useLayoutEffect: ff,
        useMemo: gf,
        useReducer: Yi,
        useRef: cf,
        useState: function () {
          return Yi(Jr);
        },
        useDebugValue: Ss,
        useDeferredValue: function (e) {
          var t = Ve();
          return re === null
            ? (t.memoizedState = e)
            : vf(t, re.memoizedState, e);
        },
        useTransition: function () {
          var e = Yi(Jr)[0],
            t = Ve().memoizedState;
          return [e, t];
        },
        useMutableSource: nf,
        useSyncExternalStore: rf,
        useId: yf,
        unstable_isNewReconciler: !1,
      };
    function Ye(e, t) {
      if (e && e.defaultProps) {
        ((t = Z({}, t)), (e = e.defaultProps));
        for (var n in e) t[n] === void 0 && (t[n] = e[n]);
        return t;
      }
      return t;
    }
    function Tu(e, t, n, r) {
      ((t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : Z({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n));
    }
    var Do = {
      isMounted: function (e) {
        return (e = e._reactInternals) ? kn(e) === e : !1;
      },
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = Se(),
          l = Yt(e),
          o = kt(r, l);
        ((o.payload = t),
          n != null && (o.callback = n),
          (t = Qt(e, o, l)),
          t !== null && (Ze(t, e, l, r), Yl(t, e, l)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = Se(),
          l = Yt(e),
          o = kt(r, l);
        ((o.tag = 1),
          (o.payload = t),
          n != null && (o.callback = n),
          (t = Qt(e, o, l)),
          t !== null && (Ze(t, e, l, r), Yl(t, e, l)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = Se(),
          r = Yt(e),
          l = kt(n, r);
        ((l.tag = 2),
          t != null && (l.callback = t),
          (t = Qt(e, l, r)),
          t !== null && (Ze(t, e, r, n), Yl(t, e, r)));
      },
    };
    function Dc(e, t, n, r, l, o, i) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == "function"
          ? e.shouldComponentUpdate(r, o, i)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Qr(n, r) || !Qr(l, o)
            : !0
      );
    }
    function Nf(e, t, n) {
      var r = !1,
        l = qt,
        o = t.contextType;
      return (
        typeof o == "object" && o !== null
          ? (o = Be(o))
          : ((l = _e(t) ? mn : ge.current),
            (r = t.contextTypes),
            (o = (r = r != null) ? Gn(e, l) : qt)),
        (t = new t(n, o)),
        (e.memoizedState =
          t.state !== null && t.state !== void 0 ? t.state : null),
        (t.updater = Do),
        (e.stateNode = t),
        (t._reactInternals = e),
        r &&
          ((e = e.stateNode),
          (e.__reactInternalMemoizedUnmaskedChildContext = l),
          (e.__reactInternalMemoizedMaskedChildContext = o)),
        t
      );
    }
    function Mc(e, t, n, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == "function" &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == "function" &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && Do.enqueueReplaceState(t, t.state, null));
    }
    function Lu(e, t, n, r) {
      var l = e.stateNode;
      ((l.props = n), (l.state = e.memoizedState), (l.refs = {}), ps(e));
      var o = t.contextType;
      (typeof o == "object" && o !== null
        ? (l.context = Be(o))
        : ((o = _e(t) ? mn : ge.current), (l.context = Gn(e, o))),
        (l.state = e.memoizedState),
        (o = t.getDerivedStateFromProps),
        typeof o == "function" && (Tu(e, t, o, n), (l.state = e.memoizedState)),
        typeof t.getDerivedStateFromProps == "function" ||
          typeof l.getSnapshotBeforeUpdate == "function" ||
          (typeof l.UNSAFE_componentWillMount != "function" &&
            typeof l.componentWillMount != "function") ||
          ((t = l.state),
          typeof l.componentWillMount == "function" && l.componentWillMount(),
          typeof l.UNSAFE_componentWillMount == "function" &&
            l.UNSAFE_componentWillMount(),
          t !== l.state && Do.enqueueReplaceState(l, l.state, null),
          go(e, n, l, r),
          (l.state = e.memoizedState)),
        typeof l.componentDidMount == "function" && (e.flags |= 4194308));
    }
    function bn(e, t) {
      try {
        var n = "",
          r = t;
        do ((n += jm(r)), (r = r.return));
        while (r);
        var l = n;
      } catch (o) {
        l =
          `
Error generating stack: ` +
          o.message +
          `
` +
          o.stack;
      }
      return { value: e, source: t, stack: l, digest: null };
    }
    function Xi(e, t, n) {
      return {
        value: e,
        source: null,
        stack: n != null ? n : null,
        digest: t != null ? t : null,
      };
    }
    function zu(e, t) {
      try {
        console.error(t.value);
      } catch (n) {
        setTimeout(function () {
          throw n;
        });
      }
    }
    var sg = typeof WeakMap == "function" ? WeakMap : Map;
    function Cf(e, t, n) {
      ((n = kt(-1, n)), (n.tag = 3), (n.payload = { element: null }));
      var r = t.value;
      return (
        (n.callback = function () {
          (So || ((So = !0), (Au = r)), zu(e, t));
        }),
        n
      );
    }
    function Ef(e, t, n) {
      ((n = kt(-1, n)), (n.tag = 3));
      var r = e.type.getDerivedStateFromError;
      if (typeof r == "function") {
        var l = t.value;
        ((n.payload = function () {
          return r(l);
        }),
          (n.callback = function () {
            zu(e, t);
          }));
      }
      var o = e.stateNode;
      return (
        o !== null &&
          typeof o.componentDidCatch == "function" &&
          (n.callback = function () {
            (zu(e, t),
              typeof r != "function" &&
                (Kt === null ? (Kt = new Set([this])) : Kt.add(this)));
            var i = t.stack;
            this.componentDidCatch(t.value, {
              componentStack: i !== null ? i : "",
            });
          }),
        n
      );
    }
    function Oc(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new sg();
        var l = new Set();
        r.set(t, l);
      } else ((l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l)));
      l.has(n) || (l.add(n), (e = Ng.bind(null, e, t, n)), t.then(e, e));
    }
    function Ic(e) {
      do {
        var t;
        if (
          ((t = e.tag === 13) &&
            ((t = e.memoizedState),
            (t = t !== null ? t.dehydrated !== null : !0)),
          t)
        )
          return e;
        e = e.return;
      } while (e !== null);
      return null;
    }
    function Fc(e, t, n, r, l) {
      return (e.mode & 1) === 0
        ? (e === t
            ? (e.flags |= 65536)
            : ((e.flags |= 128),
              (n.flags |= 131072),
              (n.flags &= -52805),
              n.tag === 1 &&
                (n.alternate === null
                  ? (n.tag = 17)
                  : ((t = kt(-1, 1)), (t.tag = 2), Qt(n, t, 1))),
              (n.lanes |= 1)),
          e)
        : ((e.flags |= 65536), (e.lanes = l), e);
    }
    var ag = xt.ReactCurrentOwner,
      Ee = !1;
    function ke(e, t, n, r) {
      t.child = e === null ? Jd(t, null, n, r) : Zn(t, e.child, n, r);
    }
    function jc(e, t, n, r, l) {
      n = n.render;
      var o = t.ref;
      return (
        Kn(t, l),
        (r = ys(e, t, n, r, o, l)),
        (n = ws()),
        e !== null && !Ee
          ? ((t.updateQueue = e.updateQueue),
            (t.flags &= -2053),
            (e.lanes &= ~l),
            Et(e, t, l))
          : (Y && n && is(t), (t.flags |= 1), ke(e, t, r, l), t.child)
      );
    }
    function $c(e, t, n, r, l) {
      if (e === null) {
        var o = n.type;
        return typeof o == "function" &&
          !Ls(o) &&
          o.defaultProps === void 0 &&
          n.compare === null &&
          n.defaultProps === void 0
          ? ((t.tag = 15), (t.type = o), xf(e, t, o, r, l))
          : ((e = bl(n.type, null, r, t, t.mode, l)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((o = e.child), (e.lanes & l) === 0)) {
        var i = o.memoizedProps;
        if (
          ((n = n.compare),
          (n = n !== null ? n : Qr),
          n(i, r) && e.ref === t.ref)
        )
          return Et(e, t, l);
      }
      return (
        (t.flags |= 1),
        (e = Xt(o, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function xf(e, t, n, r, l) {
      if (e !== null) {
        var o = e.memoizedProps;
        if (Qr(o, r) && e.ref === t.ref)
          if (((Ee = !1), (t.pendingProps = r = o), (e.lanes & l) !== 0))
            (e.flags & 131072) !== 0 && (Ee = !0);
          else return ((t.lanes = e.lanes), Et(e, t, l));
      }
      return Ru(e, t, n, r, l);
    }
    function _f(e, t, n) {
      var r = t.pendingProps,
        l = r.children,
        o = e !== null ? e.memoizedState : null;
      if (r.mode === "hidden")
        if ((t.mode & 1) === 0)
          ((t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null,
          }),
            W(Bn, Te),
            (Te |= n));
        else {
          if ((n & 1073741824) === 0)
            return (
              (e = o !== null ? o.baseLanes | n : n),
              (t.lanes = t.childLanes = 1073741824),
              (t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null,
              }),
              (t.updateQueue = null),
              W(Bn, Te),
              (Te |= e),
              null
            );
          ((t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null,
          }),
            (r = o !== null ? o.baseLanes : n),
            W(Bn, Te),
            (Te |= r));
        }
      else
        (o !== null
          ? ((r = o.baseLanes | n), (t.memoizedState = null))
          : (r = n),
          W(Bn, Te),
          (Te |= r));
      return (ke(e, t, l, n), t.child);
    }
    function Pf(e, t) {
      var n = t.ref;
      ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
        ((t.flags |= 512), (t.flags |= 2097152));
    }
    function Ru(e, t, n, r, l) {
      var o = _e(n) ? mn : ge.current;
      return (
        (o = Gn(t, o)),
        Kn(t, l),
        (n = ys(e, t, n, r, o, l)),
        (r = ws()),
        e !== null && !Ee
          ? ((t.updateQueue = e.updateQueue),
            (t.flags &= -2053),
            (e.lanes &= ~l),
            Et(e, t, l))
          : (Y && r && is(t), (t.flags |= 1), ke(e, t, n, l), t.child)
      );
    }
    function Uc(e, t, n, r, l) {
      if (_e(n)) {
        var o = !0;
        co(t);
      } else o = !1;
      if ((Kn(t, l), t.stateNode === null))
        (ql(e, t), Nf(t, n, r), Lu(t, n, r, l), (r = !0));
      else if (e === null) {
        var i = t.stateNode,
          s = t.memoizedProps;
        i.props = s;
        var c = i.context,
          f = n.contextType;
        typeof f == "object" && f !== null
          ? (f = Be(f))
          : ((f = _e(n) ? mn : ge.current), (f = Gn(t, f)));
        var v = n.getDerivedStateFromProps,
          w =
            typeof v == "function" ||
            typeof i.getSnapshotBeforeUpdate == "function";
        (w ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((s !== r || c !== f) && Mc(t, i, r, f)),
          (Ft = !1));
        var y = t.memoizedState;
        ((i.state = y),
          go(t, r, i, l),
          (c = t.memoizedState),
          s !== r || y !== c || xe.current || Ft
            ? (typeof v == "function" &&
                (Tu(t, n, v, r), (c = t.memoizedState)),
              (s = Ft || Dc(t, n, s, r, y, c, f))
                ? (w ||
                    (typeof i.UNSAFE_componentWillMount != "function" &&
                      typeof i.componentWillMount != "function") ||
                    (typeof i.componentWillMount == "function" &&
                      i.componentWillMount(),
                    typeof i.UNSAFE_componentWillMount == "function" &&
                      i.UNSAFE_componentWillMount()),
                  typeof i.componentDidMount == "function" &&
                    (t.flags |= 4194308))
                : (typeof i.componentDidMount == "function" &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = c)),
              (i.props = r),
              (i.state = c),
              (i.context = f),
              (r = s))
            : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
              (r = !1)));
      } else {
        ((i = t.stateNode),
          ef(e, t),
          (s = t.memoizedProps),
          (f = t.type === t.elementType ? s : Ye(t.type, s)),
          (i.props = f),
          (w = t.pendingProps),
          (y = i.context),
          (c = n.contextType),
          typeof c == "object" && c !== null
            ? (c = Be(c))
            : ((c = _e(n) ? mn : ge.current), (c = Gn(t, c))));
        var E = n.getDerivedStateFromProps;
        ((v =
          typeof E == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((s !== w || y !== c) && Mc(t, i, r, c)),
          (Ft = !1),
          (y = t.memoizedState),
          (i.state = y),
          go(t, r, i, l));
        var _ = t.memoizedState;
        s !== w || y !== _ || xe.current || Ft
          ? (typeof E == "function" && (Tu(t, n, E, r), (_ = t.memoizedState)),
            (f = Ft || Dc(t, n, f, r, y, _, c) || !1)
              ? (v ||
                  (typeof i.UNSAFE_componentWillUpdate != "function" &&
                    typeof i.componentWillUpdate != "function") ||
                  (typeof i.componentWillUpdate == "function" &&
                    i.componentWillUpdate(r, _, c),
                  typeof i.UNSAFE_componentWillUpdate == "function" &&
                    i.UNSAFE_componentWillUpdate(r, _, c)),
                typeof i.componentDidUpdate == "function" && (t.flags |= 4),
                typeof i.getSnapshotBeforeUpdate == "function" &&
                  (t.flags |= 1024))
              : (typeof i.componentDidUpdate != "function" ||
                  (s === e.memoizedProps && y === e.memoizedState) ||
                  (t.flags |= 4),
                typeof i.getSnapshotBeforeUpdate != "function" ||
                  (s === e.memoizedProps && y === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = _)),
            (i.props = r),
            (i.state = _),
            (i.context = c),
            (r = f))
          : (typeof i.componentDidUpdate != "function" ||
              (s === e.memoizedProps && y === e.memoizedState) ||
              (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (s === e.memoizedProps && y === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return Du(e, t, n, r, o, l);
    }
    function Du(e, t, n, r, l, o) {
      Pf(e, t);
      var i = (t.flags & 128) !== 0;
      if (!r && !i) return (l && Ec(t, n, !1), Et(e, t, o));
      ((r = t.stateNode), (ag.current = t));
      var s =
        i && typeof n.getDerivedStateFromError != "function"
          ? null
          : r.render();
      return (
        (t.flags |= 1),
        e !== null && i
          ? ((t.child = Zn(t, e.child, null, o)), (t.child = Zn(t, null, s, o)))
          : ke(e, t, s, o),
        (t.memoizedState = r.state),
        l && Ec(t, n, !0),
        t.child
      );
    }
    function Tf(e) {
      var t = e.stateNode;
      (t.pendingContext
        ? Cc(e, t.pendingContext, t.pendingContext !== t.context)
        : t.context && Cc(e, t.context, !1),
        ms(e, t.containerInfo));
    }
    function Ac(e, t, n, r, l) {
      return (qn(), ss(l), (t.flags |= 256), ke(e, t, n, r), t.child);
    }
    var Mu = { dehydrated: null, treeContext: null, retryLane: 0 };
    function Ou(e) {
      return { baseLanes: e, cachePool: null, transitions: null };
    }
    function Lf(e, t, n) {
      var r = t.pendingProps,
        l = G.current,
        o = !1,
        i = (t.flags & 128) !== 0,
        s;
      if (
        ((s = i) ||
          (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
        s
          ? ((o = !0), (t.flags &= -129))
          : (e === null || e.memoizedState !== null) && (l |= 1),
        W(G, l & 1),
        e === null)
      )
        return (
          _u(t),
          (e = t.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)
            ? ((t.mode & 1) === 0
                ? (t.lanes = 1)
                : e.data === "$!"
                  ? (t.lanes = 8)
                  : (t.lanes = 1073741824),
              null)
            : ((i = r.children),
              (e = r.fallback),
              o
                ? ((r = t.mode),
                  (o = t.child),
                  (i = { mode: "hidden", children: i }),
                  (r & 1) === 0 && o !== null
                    ? ((o.childLanes = 0), (o.pendingProps = i))
                    : (o = Io(i, r, 0, null)),
                  (e = pn(e, r, n, null)),
                  (o.return = t),
                  (e.return = t),
                  (o.sibling = e),
                  (t.child = o),
                  (t.child.memoizedState = Ou(n)),
                  (t.memoizedState = Mu),
                  e)
                : Ns(t, i))
        );
      if (
        ((l = e.memoizedState), l !== null && ((s = l.dehydrated), s !== null))
      )
        return cg(e, t, i, r, s, l, n);
      if (o) {
        ((o = r.fallback), (i = t.mode), (l = e.child), (s = l.sibling));
        var c = { mode: "hidden", children: r.children };
        return (
          (i & 1) === 0 && t.child !== l
            ? ((r = t.child),
              (r.childLanes = 0),
              (r.pendingProps = c),
              (t.deletions = null))
            : ((r = Xt(l, c)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
          s !== null
            ? (o = Xt(s, o))
            : ((o = pn(o, i, n, null)), (o.flags |= 2)),
          (o.return = t),
          (r.return = t),
          (r.sibling = o),
          (t.child = r),
          (r = o),
          (o = t.child),
          (i = e.child.memoizedState),
          (i =
            i === null
              ? Ou(n)
              : {
                  baseLanes: i.baseLanes | n,
                  cachePool: null,
                  transitions: i.transitions,
                }),
          (o.memoizedState = i),
          (o.childLanes = e.childLanes & ~n),
          (t.memoizedState = Mu),
          r
        );
      }
      return (
        (o = e.child),
        (e = o.sibling),
        (r = Xt(o, { mode: "visible", children: r.children })),
        (t.mode & 1) === 0 && (r.lanes = n),
        (r.return = t),
        (r.sibling = null),
        e !== null &&
          ((n = t.deletions),
          n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
        (t.child = r),
        (t.memoizedState = null),
        r
      );
    }
    function Ns(e, t) {
      return (
        (t = Io({ mode: "visible", children: t }, e.mode, 0, null)),
        (t.return = e),
        (e.child = t)
      );
    }
    function Bl(e, t, n, r) {
      return (
        r !== null && ss(r),
        Zn(t, e.child, null, n),
        (e = Ns(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function cg(e, t, n, r, l, o, i) {
      if (n)
        return t.flags & 256
          ? ((t.flags &= -257), (r = Xi(Error(N(422)))), Bl(e, t, i, r))
          : t.memoizedState !== null
            ? ((t.child = e.child), (t.flags |= 128), null)
            : ((o = r.fallback),
              (l = t.mode),
              (r = Io({ mode: "visible", children: r.children }, l, 0, null)),
              (o = pn(o, l, i, null)),
              (o.flags |= 2),
              (r.return = t),
              (o.return = t),
              (r.sibling = o),
              (t.child = r),
              (t.mode & 1) !== 0 && Zn(t, e.child, null, i),
              (t.child.memoizedState = Ou(i)),
              (t.memoizedState = Mu),
              o);
      if ((t.mode & 1) === 0) return Bl(e, t, i, null);
      if (l.data === "$!") {
        if (((r = l.nextSibling && l.nextSibling.dataset), r)) var s = r.dgst;
        return (
          (r = s),
          (o = Error(N(419))),
          (r = Xi(o, r, void 0)),
          Bl(e, t, i, r)
        );
      }
      if (((s = (i & e.childLanes) !== 0), Ee || s)) {
        if (((r = ie), r !== null)) {
          switch (i & -i) {
            case 4:
              l = 2;
              break;
            case 16:
              l = 8;
              break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
              l = 32;
              break;
            case 536870912:
              l = 268435456;
              break;
            default:
              l = 0;
          }
          ((l = (l & (r.suspendedLanes | i)) !== 0 ? 0 : l),
            l !== 0 &&
              l !== o.retryLane &&
              ((o.retryLane = l), Ct(e, l), Ze(r, e, l, -1)));
        }
        return (Ts(), (r = Xi(Error(N(421)))), Bl(e, t, i, r));
      }
      return l.data === "$?"
        ? ((t.flags |= 128),
          (t.child = e.child),
          (t = Cg.bind(null, e)),
          (l._reactRetry = t),
          null)
        : ((e = o.treeContext),
          (Le = Wt(l.nextSibling)),
          (ze = t),
          (Y = !0),
          (Ge = null),
          e !== null &&
            ((je[$e++] = yt),
            (je[$e++] = wt),
            (je[$e++] = hn),
            (yt = e.id),
            (wt = e.overflow),
            (hn = t)),
          (t = Ns(t, r.children)),
          (t.flags |= 4096),
          t);
    }
    function Bc(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), Pu(e.return, t, n));
    }
    function Gi(e, t, n, r, l) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: l,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = l));
    }
    function zf(e, t, n) {
      var r = t.pendingProps,
        l = r.revealOrder,
        o = r.tail;
      if ((ke(e, t, r.children, n), (r = G.current), (r & 2) !== 0))
        ((r = (r & 1) | 2), (t.flags |= 128));
      else {
        if (e !== null && (e.flags & 128) !== 0)
          e: for (e = t.child; e !== null;) {
            if (e.tag === 13) e.memoizedState !== null && Bc(e, n, t);
            else if (e.tag === 19) Bc(e, n, t);
            else if (e.child !== null) {
              ((e.child.return = e), (e = e.child));
              continue;
            }
            if (e === t) break e;
            for (; e.sibling === null;) {
              if (e.return === null || e.return === t) break e;
              e = e.return;
            }
            ((e.sibling.return = e.return), (e = e.sibling));
          }
        r &= 1;
      }
      if ((W(G, r), (t.mode & 1) === 0)) t.memoizedState = null;
      else
        switch (l) {
          case "forwards":
            for (n = t.child, l = null; n !== null;)
              ((e = n.alternate),
                e !== null && vo(e) === null && (l = n),
                (n = n.sibling));
            ((n = l),
              n === null
                ? ((l = t.child), (t.child = null))
                : ((l = n.sibling), (n.sibling = null)),
              Gi(t, !1, l, n, o));
            break;
          case "backwards":
            for (n = null, l = t.child, t.child = null; l !== null;) {
              if (((e = l.alternate), e !== null && vo(e) === null)) {
                t.child = l;
                break;
              }
              ((e = l.sibling), (l.sibling = n), (n = l), (l = e));
            }
            Gi(t, !0, n, null, o);
            break;
          case "together":
            Gi(t, !1, null, null, void 0);
            break;
          default:
            t.memoizedState = null;
        }
      return t.child;
    }
    function ql(e, t) {
      (t.mode & 1) === 0 &&
        e !== null &&
        ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
    }
    function Et(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (vn |= t.lanes),
        (n & t.childLanes) === 0)
      )
        return null;
      if (e !== null && t.child !== e.child) throw Error(N(153));
      if (t.child !== null) {
        for (
          e = t.child, n = Xt(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (n = n.sibling = Xt(e, e.pendingProps)),
            (n.return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function dg(e, t, n) {
      switch (t.tag) {
        case 3:
          (Tf(t), qn());
          break;
        case 5:
          tf(t);
          break;
        case 1:
          _e(t.type) && co(t);
          break;
        case 4:
          ms(t, t.stateNode.containerInfo);
          break;
        case 10:
          var r = t.type._context,
            l = t.memoizedProps.value;
          (W(mo, r._currentValue), (r._currentValue = l));
          break;
        case 13:
          if (((r = t.memoizedState), r !== null))
            return r.dehydrated !== null
              ? (W(G, G.current & 1), (t.flags |= 128), null)
              : (n & t.child.childLanes) !== 0
                ? Lf(e, t, n)
                : (W(G, G.current & 1),
                  (e = Et(e, t, n)),
                  e !== null ? e.sibling : null);
          W(G, G.current & 1);
          break;
        case 19:
          if (((r = (n & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
            if (r) return zf(e, t, n);
            t.flags |= 128;
          }
          if (
            ((l = t.memoizedState),
            l !== null &&
              ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
            W(G, G.current),
            r)
          )
            break;
          return null;
        case 22:
        case 23:
          return ((t.lanes = 0), _f(e, t, n));
      }
      return Et(e, t, n);
    }
    var Rf, Iu, Df, Mf;
    Rf = function (e, t) {
      for (var n = t.child; n !== null;) {
        if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
          ((n.child.return = n), (n = n.child));
          continue;
        }
        if (n === t) break;
        for (; n.sibling === null;) {
          if (n.return === null || n.return === t) return;
          n = n.return;
        }
        ((n.sibling.return = n.return), (n = n.sibling));
      }
    };
    Iu = function () {};
    Df = function (e, t, n, r) {
      var l = e.memoizedProps;
      if (l !== r) {
        ((e = t.stateNode), dn(ct.current));
        var o = null;
        switch (n) {
          case "input":
            ((l = ru(e, l)), (r = ru(e, r)), (o = []));
            break;
          case "select":
            ((l = Z({}, l, { value: void 0 })),
              (r = Z({}, r, { value: void 0 })),
              (o = []));
            break;
          case "textarea":
            ((l = iu(e, l)), (r = iu(e, r)), (o = []));
            break;
          default:
            typeof l.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = so);
        }
        su(n, r);
        var i;
        n = null;
        for (f in l)
          if (!r.hasOwnProperty(f) && l.hasOwnProperty(f) && l[f] != null)
            if (f === "style") {
              var s = l[f];
              for (i in s) s.hasOwnProperty(i) && (n || (n = {}), (n[i] = ""));
            } else
              f !== "dangerouslySetInnerHTML" &&
                f !== "children" &&
                f !== "suppressContentEditableWarning" &&
                f !== "suppressHydrationWarning" &&
                f !== "autoFocus" &&
                ($r.hasOwnProperty(f)
                  ? o || (o = [])
                  : (o = o || []).push(f, null));
        for (f in r) {
          var c = r[f];
          if (
            ((s = l != null ? l[f] : void 0),
            r.hasOwnProperty(f) && c !== s && (c != null || s != null))
          )
            if (f === "style")
              if (s) {
                for (i in s)
                  !s.hasOwnProperty(i) ||
                    (c && c.hasOwnProperty(i)) ||
                    (n || (n = {}), (n[i] = ""));
                for (i in c)
                  c.hasOwnProperty(i) &&
                    s[i] !== c[i] &&
                    (n || (n = {}), (n[i] = c[i]));
              } else (n || (o || (o = []), o.push(f, n)), (n = c));
            else
              f === "dangerouslySetInnerHTML"
                ? ((c = c ? c.__html : void 0),
                  (s = s ? s.__html : void 0),
                  c != null && s !== c && (o = o || []).push(f, c))
                : f === "children"
                  ? (typeof c != "string" && typeof c != "number") ||
                    (o = o || []).push(f, "" + c)
                  : f !== "suppressContentEditableWarning" &&
                    f !== "suppressHydrationWarning" &&
                    ($r.hasOwnProperty(f)
                      ? (c != null && f === "onScroll" && Q("scroll", e),
                        o || s === c || (o = []))
                      : (o = o || []).push(f, c));
        }
        n && (o = o || []).push("style", n);
        var f = o;
        (t.updateQueue = f) && (t.flags |= 4);
      }
    };
    Mf = function (e, t, n, r) {
      n !== r && (t.flags |= 4);
    };
    function Nr(e, t) {
      if (!Y)
        switch (e.tailMode) {
          case "hidden":
            t = e.tail;
            for (var n = null; t !== null;)
              (t.alternate !== null && (n = t), (t = t.sibling));
            n === null ? (e.tail = null) : (n.sibling = null);
            break;
          case "collapsed":
            n = e.tail;
            for (var r = null; n !== null;)
              (n.alternate !== null && (r = n), (n = n.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
        }
    }
    function me(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var l = e.child; l !== null;)
          ((n |= l.lanes | l.childLanes),
            (r |= l.subtreeFlags & 14680064),
            (r |= l.flags & 14680064),
            (l.return = e),
            (l = l.sibling));
      else
        for (l = e.child; l !== null;)
          ((n |= l.lanes | l.childLanes),
            (r |= l.subtreeFlags),
            (r |= l.flags),
            (l.return = e),
            (l = l.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function fg(e, t, n) {
      var r = t.pendingProps;
      switch ((us(t), t.tag)) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (me(t), null);
        case 1:
          return (_e(t.type) && ao(), me(t), null);
        case 3:
          return (
            (r = t.stateNode),
            Jn(),
            K(xe),
            K(ge),
            gs(),
            r.pendingContext &&
              ((r.context = r.pendingContext), (r.pendingContext = null)),
            (e === null || e.child === null) &&
              (Ul(t)
                ? (t.flags |= 4)
                : e === null ||
                  (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                  ((t.flags |= 1024), Ge !== null && (Hu(Ge), (Ge = null)))),
            Iu(e, t),
            me(t),
            null
          );
        case 5:
          hs(t);
          var l = dn(qr.current);
          if (((n = t.type), e !== null && t.stateNode != null))
            (Df(e, t, n, r, l),
              e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(N(166));
              return (me(t), null);
            }
            if (((e = dn(ct.current)), Ul(t))) {
              ((r = t.stateNode), (n = t.type));
              var o = t.memoizedProps;
              switch (((r[st] = t), (r[Xr] = o), (e = (t.mode & 1) !== 0), n)) {
                case "dialog":
                  (Q("cancel", r), Q("close", r));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Q("load", r);
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Tr.length; l++) Q(Tr[l], r);
                  break;
                case "source":
                  Q("error", r);
                  break;
                case "img":
                case "image":
                case "link":
                  (Q("error", r), Q("load", r));
                  break;
                case "details":
                  Q("toggle", r);
                  break;
                case "input":
                  (Ga(r, o), Q("invalid", r));
                  break;
                case "select":
                  ((r._wrapperState = { wasMultiple: !!o.multiple }),
                    Q("invalid", r));
                  break;
                case "textarea":
                  (Za(r, o), Q("invalid", r));
              }
              (su(n, o), (l = null));
              for (var i in o)
                if (o.hasOwnProperty(i)) {
                  var s = o[i];
                  i === "children"
                    ? typeof s == "string"
                      ? r.textContent !== s &&
                        (o.suppressHydrationWarning !== !0 &&
                          $l(r.textContent, s, e),
                        (l = ["children", s]))
                      : typeof s == "number" &&
                        r.textContent !== "" + s &&
                        (o.suppressHydrationWarning !== !0 &&
                          $l(r.textContent, s, e),
                        (l = ["children", "" + s]))
                    : $r.hasOwnProperty(i) &&
                      s != null &&
                      i === "onScroll" &&
                      Q("scroll", r);
                }
              switch (n) {
                case "input":
                  (_l(r), qa(r, o, !0));
                  break;
                case "textarea":
                  (_l(r), Ja(r));
                  break;
                case "select":
                case "option":
                  break;
                default:
                  typeof o.onClick == "function" && (r.onclick = so);
              }
              ((r = l), (t.updateQueue = r), r !== null && (t.flags |= 4));
            } else {
              ((i = l.nodeType === 9 ? l : l.ownerDocument),
                e === "http://www.w3.org/1999/xhtml" && (e = id(n)),
                e === "http://www.w3.org/1999/xhtml"
                  ? n === "script"
                    ? ((e = i.createElement("div")),
                      (e.innerHTML = "<script><\/script>"),
                      (e = e.removeChild(e.firstChild)))
                    : typeof r.is == "string"
                      ? (e = i.createElement(n, { is: r.is }))
                      : ((e = i.createElement(n)),
                        n === "select" &&
                          ((i = e),
                          r.multiple
                            ? (i.multiple = !0)
                            : r.size && (i.size = r.size)))
                  : (e = i.createElementNS(e, n)),
                (e[st] = t),
                (e[Xr] = r),
                Rf(e, t, !1, !1),
                (t.stateNode = e));
              e: {
                switch (((i = au(n, r)), n)) {
                  case "dialog":
                    (Q("cancel", e), Q("close", e), (l = r));
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    (Q("load", e), (l = r));
                    break;
                  case "video":
                  case "audio":
                    for (l = 0; l < Tr.length; l++) Q(Tr[l], e);
                    l = r;
                    break;
                  case "source":
                    (Q("error", e), (l = r));
                    break;
                  case "img":
                  case "image":
                  case "link":
                    (Q("error", e), Q("load", e), (l = r));
                    break;
                  case "details":
                    (Q("toggle", e), (l = r));
                    break;
                  case "input":
                    (Ga(e, r), (l = ru(e, r)), Q("invalid", e));
                    break;
                  case "option":
                    l = r;
                    break;
                  case "select":
                    ((e._wrapperState = { wasMultiple: !!r.multiple }),
                      (l = Z({}, r, { value: void 0 })),
                      Q("invalid", e));
                    break;
                  case "textarea":
                    (Za(e, r), (l = iu(e, r)), Q("invalid", e));
                    break;
                  default:
                    l = r;
                }
                (su(n, l), (s = l));
                for (o in s)
                  if (s.hasOwnProperty(o)) {
                    var c = s[o];
                    o === "style"
                      ? ad(e, c)
                      : o === "dangerouslySetInnerHTML"
                        ? ((c = c ? c.__html : void 0), c != null && ud(e, c))
                        : o === "children"
                          ? typeof c == "string"
                            ? (n !== "textarea" || c !== "") && Ur(e, c)
                            : typeof c == "number" && Ur(e, "" + c)
                          : o !== "suppressContentEditableWarning" &&
                            o !== "suppressHydrationWarning" &&
                            o !== "autoFocus" &&
                            ($r.hasOwnProperty(o)
                              ? c != null && o === "onScroll" && Q("scroll", e)
                              : c != null && Ku(e, o, c, i));
                  }
                switch (n) {
                  case "input":
                    (_l(e), qa(e, r, !1));
                    break;
                  case "textarea":
                    (_l(e), Ja(e));
                    break;
                  case "option":
                    r.value != null &&
                      e.setAttribute("value", "" + Gt(r.value));
                    break;
                  case "select":
                    ((e.multiple = !!r.multiple),
                      (o = r.value),
                      o != null
                        ? Vn(e, !!r.multiple, o, !1)
                        : r.defaultValue != null &&
                          Vn(e, !!r.multiple, r.defaultValue, !0));
                    break;
                  default:
                    typeof l.onClick == "function" && (e.onclick = so);
                }
                switch (n) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    r = !!r.autoFocus;
                    break e;
                  case "img":
                    r = !0;
                    break e;
                  default:
                    r = !1;
                }
              }
              r && (t.flags |= 4);
            }
            t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
          }
          return (me(t), null);
        case 6:
          if (e && t.stateNode != null) Mf(e, t, e.memoizedProps, r);
          else {
            if (typeof r != "string" && t.stateNode === null)
              throw Error(N(166));
            if (((n = dn(qr.current)), dn(ct.current), Ul(t))) {
              if (
                ((r = t.stateNode),
                (n = t.memoizedProps),
                (r[st] = t),
                (o = r.nodeValue !== n) && ((e = ze), e !== null))
              )
                switch (e.tag) {
                  case 3:
                    $l(r.nodeValue, n, (e.mode & 1) !== 0);
                    break;
                  case 5:
                    e.memoizedProps.suppressHydrationWarning !== !0 &&
                      $l(r.nodeValue, n, (e.mode & 1) !== 0);
                }
              o && (t.flags |= 4);
            } else
              ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
                (r[st] = t),
                (t.stateNode = r));
          }
          return (me(t), null);
        case 13:
          if (
            (K(G),
            (r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (Y && Le !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
              (qd(), qn(), (t.flags |= 98560), (o = !1));
            else if (((o = Ul(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!o) throw Error(N(318));
                if (
                  ((o = t.memoizedState),
                  (o = o !== null ? o.dehydrated : null),
                  !o)
                )
                  throw Error(N(317));
                o[st] = t;
              } else
                (qn(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (me(t), (o = !1));
            } else (Ge !== null && (Hu(Ge), (Ge = null)), (o = !0));
            if (!o) return t.flags & 65536 ? t : null;
          }
          return (t.flags & 128) !== 0
            ? ((t.lanes = n), t)
            : ((r = r !== null),
              r !== (e !== null && e.memoizedState !== null) &&
                r &&
                ((t.child.flags |= 8192),
                (t.mode & 1) !== 0 &&
                  (e === null || (G.current & 1) !== 0
                    ? le === 0 && (le = 3)
                    : Ts())),
              t.updateQueue !== null && (t.flags |= 4),
              me(t),
              null);
        case 4:
          return (
            Jn(),
            Iu(e, t),
            e === null && Kr(t.stateNode.containerInfo),
            me(t),
            null
          );
        case 10:
          return (ds(t.type._context), me(t), null);
        case 17:
          return (_e(t.type) && ao(), me(t), null);
        case 19:
          if ((K(G), (o = t.memoizedState), o === null)) return (me(t), null);
          if (((r = (t.flags & 128) !== 0), (i = o.rendering), i === null))
            if (r) Nr(o, !1);
            else {
              if (le !== 0 || (e !== null && (e.flags & 128) !== 0))
                for (e = t.child; e !== null;) {
                  if (((i = vo(e)), i !== null)) {
                    for (
                      t.flags |= 128,
                        Nr(o, !1),
                        r = i.updateQueue,
                        r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                        t.subtreeFlags = 0,
                        r = n,
                        n = t.child;
                      n !== null;
                    )
                      ((o = n),
                        (e = r),
                        (o.flags &= 14680066),
                        (i = o.alternate),
                        i === null
                          ? ((o.childLanes = 0),
                            (o.lanes = e),
                            (o.child = null),
                            (o.subtreeFlags = 0),
                            (o.memoizedProps = null),
                            (o.memoizedState = null),
                            (o.updateQueue = null),
                            (o.dependencies = null),
                            (o.stateNode = null))
                          : ((o.childLanes = i.childLanes),
                            (o.lanes = i.lanes),
                            (o.child = i.child),
                            (o.subtreeFlags = 0),
                            (o.deletions = null),
                            (o.memoizedProps = i.memoizedProps),
                            (o.memoizedState = i.memoizedState),
                            (o.updateQueue = i.updateQueue),
                            (o.type = i.type),
                            (e = i.dependencies),
                            (o.dependencies =
                              e === null
                                ? null
                                : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext,
                                  })),
                        (n = n.sibling));
                    return (W(G, (G.current & 1) | 2), t.child);
                  }
                  e = e.sibling;
                }
              o.tail !== null &&
                te() > er &&
                ((t.flags |= 128), (r = !0), Nr(o, !1), (t.lanes = 4194304));
            }
          else {
            if (!r)
              if (((e = vo(i)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (r = !0),
                  (n = e.updateQueue),
                  n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                  Nr(o, !0),
                  o.tail === null &&
                    o.tailMode === "hidden" &&
                    !i.alternate &&
                    !Y)
                )
                  return (me(t), null);
              } else
                2 * te() - o.renderingStartTime > er &&
                  n !== 1073741824 &&
                  ((t.flags |= 128), (r = !0), Nr(o, !1), (t.lanes = 4194304));
            o.isBackwards
              ? ((i.sibling = t.child), (t.child = i))
              : ((n = o.last),
                n !== null ? (n.sibling = i) : (t.child = i),
                (o.last = i));
          }
          return o.tail !== null
            ? ((t = o.tail),
              (o.rendering = t),
              (o.tail = t.sibling),
              (o.renderingStartTime = te()),
              (t.sibling = null),
              (n = G.current),
              W(G, r ? (n & 1) | 2 : n & 1),
              t)
            : (me(t), null);
        case 22:
        case 23:
          return (
            Ps(),
            (r = t.memoizedState !== null),
            e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r && (t.mode & 1) !== 0
              ? (Te & 1073741824) !== 0 &&
                (me(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : me(t),
            null
          );
        case 24:
          return null;
        case 25:
          return null;
      }
      throw Error(N(156, t.tag));
    }
    function pg(e, t) {
      switch ((us(t), t.tag)) {
        case 1:
          return (
            _e(t.type) && ao(),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            Jn(),
            K(xe),
            K(ge),
            gs(),
            (e = t.flags),
            (e & 65536) !== 0 && (e & 128) === 0
              ? ((t.flags = (e & -65537) | 128), t)
              : null
          );
        case 5:
          return (hs(t), null);
        case 13:
          if (
            (K(G), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(N(340));
            qn();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (K(G), null);
        case 4:
          return (Jn(), null);
        case 10:
          return (ds(t.type._context), null);
        case 22:
        case 23:
          return (Ps(), null);
        case 24:
          return null;
        default:
          return null;
      }
    }
    var Vl = !1,
      he = !1,
      mg = typeof WeakSet == "function" ? WeakSet : Set,
      L = null;
    function An(e, t) {
      var n = e.ref;
      if (n !== null)
        if (typeof n == "function")
          try {
            n(null);
          } catch (r) {
            b(e, t, r);
          }
        else n.current = null;
    }
    function Fu(e, t, n) {
      try {
        n();
      } catch (r) {
        b(e, t, r);
      }
    }
    var Vc = !1;
    function hg(e, t) {
      if (((wu = oo), (e = jd()), os(e))) {
        if ("selectionStart" in e)
          var n = { start: e.selectionStart, end: e.selectionEnd };
        else
          e: {
            n = ((n = e.ownerDocument) && n.defaultView) || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
              n = r.anchorNode;
              var l = r.anchorOffset,
                o = r.focusNode;
              r = r.focusOffset;
              try {
                (n.nodeType, o.nodeType);
              } catch (S) {
                n = null;
                break e;
              }
              var i = 0,
                s = -1,
                c = -1,
                f = 0,
                v = 0,
                w = e,
                y = null;
              t: for (;;) {
                for (
                  var E;
                  w !== n || (l !== 0 && w.nodeType !== 3) || (s = i + l),
                    w !== o || (r !== 0 && w.nodeType !== 3) || (c = i + r),
                    w.nodeType === 3 && (i += w.nodeValue.length),
                    (E = w.firstChild) !== null;
                )
                  ((y = w), (w = E));
                for (;;) {
                  if (w === e) break t;
                  if (
                    (y === n && ++f === l && (s = i),
                    y === o && ++v === r && (c = i),
                    (E = w.nextSibling) !== null)
                  )
                    break;
                  ((w = y), (y = w.parentNode));
                }
                w = E;
              }
              n = s === -1 || c === -1 ? null : { start: s, end: c };
            } else n = null;
          }
        n = n || { start: 0, end: 0 };
      } else n = null;
      for (
        ku = { focusedElem: e, selectionRange: n }, oo = !1, L = t;
        L !== null;
      )
        if (
          ((t = L), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
        )
          ((e.return = t), (L = e));
        else
          for (; L !== null;) {
            t = L;
            try {
              var _ = t.alternate;
              if ((t.flags & 1024) !== 0)
                switch (t.tag) {
                  case 0:
                  case 11:
                  case 15:
                    break;
                  case 1:
                    if (_ !== null) {
                      var z = _.memoizedProps,
                        V = _.memoizedState,
                        p = t.stateNode,
                        d = p.getSnapshotBeforeUpdate(
                          t.elementType === t.type ? z : Ye(t.type, z),
                          V,
                        );
                      p.__reactInternalSnapshotBeforeUpdate = d;
                    }
                    break;
                  case 3:
                    var h = t.stateNode.containerInfo;
                    h.nodeType === 1
                      ? (h.textContent = "")
                      : h.nodeType === 9 &&
                        h.documentElement &&
                        h.removeChild(h.documentElement);
                    break;
                  case 5:
                  case 6:
                  case 4:
                  case 17:
                    break;
                  default:
                    throw Error(N(163));
                }
            } catch (S) {
              b(t, t.return, S);
            }
            if (((e = t.sibling), e !== null)) {
              ((e.return = t.return), (L = e));
              break;
            }
            L = t.return;
          }
      return ((_ = Vc), (Vc = !1), _);
    }
    function Ir(e, t, n) {
      var r = t.updateQueue;
      if (((r = r !== null ? r.lastEffect : null), r !== null)) {
        var l = (r = r.next);
        do {
          if ((l.tag & e) === e) {
            var o = l.destroy;
            ((l.destroy = void 0), o !== void 0 && Fu(t, n, o));
          }
          l = l.next;
        } while (l !== r);
      }
    }
    function Mo(e, t) {
      if (
        ((t = t.updateQueue),
        (t = t !== null ? t.lastEffect : null),
        t !== null)
      ) {
        var n = (t = t.next);
        do {
          if ((n.tag & e) === e) {
            var r = n.create;
            n.destroy = r();
          }
          n = n.next;
        } while (n !== t);
      }
    }
    function ju(e) {
      var t = e.ref;
      if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
          case 5:
            e = n;
            break;
          default:
            e = n;
        }
        typeof t == "function" ? t(e) : (t.current = e);
      }
    }
    function Of(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), Of(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 &&
          ((t = e.stateNode),
          t !== null &&
            (delete t[st],
            delete t[Xr],
            delete t[Cu],
            delete t[Zh],
            delete t[Jh])),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    function If(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 4;
    }
    function Hc(e) {
      e: for (;;) {
        for (; e.sibling === null;) {
          if (e.return === null || If(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function $u(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode),
          t
            ? n.nodeType === 8
              ? n.parentNode.insertBefore(e, t)
              : n.insertBefore(e, t)
            : (n.nodeType === 8
                ? ((t = n.parentNode), t.insertBefore(e, n))
                : ((t = n), t.appendChild(e)),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = so)));
      else if (r !== 4 && ((e = e.child), e !== null))
        for ($u(e, t, n), e = e.sibling; e !== null;)
          ($u(e, t, n), (e = e.sibling));
    }
    function Uu(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
      else if (r !== 4 && ((e = e.child), e !== null))
        for (Uu(e, t, n), e = e.sibling; e !== null;)
          (Uu(e, t, n), (e = e.sibling));
    }
    var se = null,
      Xe = !1;
    function Ot(e, t, n) {
      for (n = n.child; n !== null;) (Ff(e, t, n), (n = n.sibling));
    }
    function Ff(e, t, n) {
      if (at && typeof at.onCommitFiberUnmount == "function")
        try {
          at.onCommitFiberUnmount(xo, n);
        } catch (s) {}
      switch (n.tag) {
        case 5:
          he || An(n, t);
        case 6:
          var r = se,
            l = Xe;
          ((se = null),
            Ot(e, t, n),
            (se = r),
            (Xe = l),
            se !== null &&
              (Xe
                ? ((e = se),
                  (n = n.stateNode),
                  e.nodeType === 8
                    ? e.parentNode.removeChild(n)
                    : e.removeChild(n))
                : se.removeChild(n.stateNode)));
          break;
        case 18:
          se !== null &&
            (Xe
              ? ((e = se),
                (n = n.stateNode),
                e.nodeType === 8
                  ? Vi(e.parentNode, n)
                  : e.nodeType === 1 && Vi(e, n),
                Hr(e))
              : Vi(se, n.stateNode));
          break;
        case 4:
          ((r = se),
            (l = Xe),
            (se = n.stateNode.containerInfo),
            (Xe = !0),
            Ot(e, t, n),
            (se = r),
            (Xe = l));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            !he &&
            ((r = n.updateQueue),
            r !== null && ((r = r.lastEffect), r !== null))
          ) {
            l = r = r.next;
            do {
              var o = l,
                i = o.destroy;
              ((o = o.tag),
                i !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && Fu(n, t, i),
                (l = l.next));
            } while (l !== r);
          }
          Ot(e, t, n);
          break;
        case 1:
          if (
            !he &&
            (An(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == "function")
          )
            try {
              ((r.props = n.memoizedProps),
                (r.state = n.memoizedState),
                r.componentWillUnmount());
            } catch (s) {
              b(n, t, s);
            }
          Ot(e, t, n);
          break;
        case 21:
          Ot(e, t, n);
          break;
        case 22:
          n.mode & 1
            ? ((he = (r = he) || n.memoizedState !== null),
              Ot(e, t, n),
              (he = r))
            : Ot(e, t, n);
          break;
        default:
          Ot(e, t, n);
      }
    }
    function Wc(e) {
      var t = e.updateQueue;
      if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        (n === null && (n = e.stateNode = new mg()),
          t.forEach(function (r) {
            var l = Eg.bind(null, e, r);
            n.has(r) || (n.add(r), r.then(l, l));
          }));
      }
    }
    function Ke(e, t) {
      var n = t.deletions;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var l = n[r];
          try {
            var o = e,
              i = t,
              s = i;
            e: for (; s !== null;) {
              switch (s.tag) {
                case 5:
                  ((se = s.stateNode), (Xe = !1));
                  break e;
                case 3:
                  ((se = s.stateNode.containerInfo), (Xe = !0));
                  break e;
                case 4:
                  ((se = s.stateNode.containerInfo), (Xe = !0));
                  break e;
              }
              s = s.return;
            }
            if (se === null) throw Error(N(160));
            (Ff(o, i, l), (se = null), (Xe = !1));
            var c = l.alternate;
            (c !== null && (c.return = null), (l.return = null));
          } catch (f) {
            b(l, t, f);
          }
        }
      if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;) (jf(t, e), (t = t.sibling));
    }
    function jf(e, t) {
      var n = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if ((Ke(t, e), it(e), r & 4)) {
            try {
              (Ir(3, e, e.return), Mo(3, e));
            } catch (z) {
              b(e, e.return, z);
            }
            try {
              Ir(5, e, e.return);
            } catch (z) {
              b(e, e.return, z);
            }
          }
          break;
        case 1:
          (Ke(t, e), it(e), r & 512 && n !== null && An(n, n.return));
          break;
        case 5:
          if (
            (Ke(t, e),
            it(e),
            r & 512 && n !== null && An(n, n.return),
            e.flags & 32)
          ) {
            var l = e.stateNode;
            try {
              Ur(l, "");
            } catch (z) {
              b(e, e.return, z);
            }
          }
          if (r & 4 && ((l = e.stateNode), l != null)) {
            var o = e.memoizedProps,
              i = n !== null ? n.memoizedProps : o,
              s = e.type,
              c = e.updateQueue;
            if (((e.updateQueue = null), c !== null))
              try {
                (s === "input" &&
                  o.type === "radio" &&
                  o.name != null &&
                  ld(l, o),
                  au(s, i));
                var f = au(s, o);
                for (i = 0; i < c.length; i += 2) {
                  var v = c[i],
                    w = c[i + 1];
                  v === "style"
                    ? ad(l, w)
                    : v === "dangerouslySetInnerHTML"
                      ? ud(l, w)
                      : v === "children"
                        ? Ur(l, w)
                        : Ku(l, v, w, f);
                }
                switch (s) {
                  case "input":
                    lu(l, o);
                    break;
                  case "textarea":
                    od(l, o);
                    break;
                  case "select":
                    var y = l._wrapperState.wasMultiple;
                    l._wrapperState.wasMultiple = !!o.multiple;
                    var E = o.value;
                    E != null
                      ? Vn(l, !!o.multiple, E, !1)
                      : y !== !!o.multiple &&
                        (o.defaultValue != null
                          ? Vn(l, !!o.multiple, o.defaultValue, !0)
                          : Vn(l, !!o.multiple, o.multiple ? [] : "", !1));
                }
                l[Xr] = o;
              } catch (z) {
                b(e, e.return, z);
              }
          }
          break;
        case 6:
          if ((Ke(t, e), it(e), r & 4)) {
            if (e.stateNode === null) throw Error(N(162));
            ((l = e.stateNode), (o = e.memoizedProps));
            try {
              l.nodeValue = o;
            } catch (z) {
              b(e, e.return, z);
            }
          }
          break;
        case 3:
          if (
            (Ke(t, e),
            it(e),
            r & 4 && n !== null && n.memoizedState.isDehydrated)
          )
            try {
              Hr(t.containerInfo);
            } catch (z) {
              b(e, e.return, z);
            }
          break;
        case 4:
          (Ke(t, e), it(e));
          break;
        case 13:
          (Ke(t, e),
            it(e),
            (l = e.child),
            l.flags & 8192 &&
              ((o = l.memoizedState !== null),
              (l.stateNode.isHidden = o),
              !o ||
                (l.alternate !== null && l.alternate.memoizedState !== null) ||
                (xs = te())),
            r & 4 && Wc(e));
          break;
        case 22:
          if (
            ((v = n !== null && n.memoizedState !== null),
            e.mode & 1 ? ((he = (f = he) || v), Ke(t, e), (he = f)) : Ke(t, e),
            it(e),
            r & 8192)
          ) {
            if (
              ((f = e.memoizedState !== null),
              (e.stateNode.isHidden = f) && !v && (e.mode & 1) !== 0)
            )
              for (L = e, v = e.child; v !== null;) {
                for (w = L = v; L !== null;) {
                  switch (((y = L), (E = y.child), y.tag)) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Ir(4, y, y.return);
                      break;
                    case 1:
                      An(y, y.return);
                      var _ = y.stateNode;
                      if (typeof _.componentWillUnmount == "function") {
                        ((r = y), (n = y.return));
                        try {
                          ((t = r),
                            (_.props = t.memoizedProps),
                            (_.state = t.memoizedState),
                            _.componentWillUnmount());
                        } catch (z) {
                          b(r, n, z);
                        }
                      }
                      break;
                    case 5:
                      An(y, y.return);
                      break;
                    case 22:
                      if (y.memoizedState !== null) {
                        Kc(w);
                        continue;
                      }
                  }
                  E !== null ? ((E.return = y), (L = E)) : Kc(w);
                }
                v = v.sibling;
              }
            e: for (v = null, w = e; ;) {
              if (w.tag === 5) {
                if (v === null) {
                  v = w;
                  try {
                    ((l = w.stateNode),
                      f
                        ? ((o = l.style),
                          typeof o.setProperty == "function"
                            ? o.setProperty("display", "none", "important")
                            : (o.display = "none"))
                        : ((s = w.stateNode),
                          (c = w.memoizedProps.style),
                          (i =
                            c != null && c.hasOwnProperty("display")
                              ? c.display
                              : null),
                          (s.style.display = sd("display", i))));
                  } catch (z) {
                    b(e, e.return, z);
                  }
                }
              } else if (w.tag === 6) {
                if (v === null)
                  try {
                    w.stateNode.nodeValue = f ? "" : w.memoizedProps;
                  } catch (z) {
                    b(e, e.return, z);
                  }
              } else if (
                ((w.tag !== 22 && w.tag !== 23) ||
                  w.memoizedState === null ||
                  w === e) &&
                w.child !== null
              ) {
                ((w.child.return = w), (w = w.child));
                continue;
              }
              if (w === e) break e;
              for (; w.sibling === null;) {
                if (w.return === null || w.return === e) break e;
                (v === w && (v = null), (w = w.return));
              }
              (v === w && (v = null),
                (w.sibling.return = w.return),
                (w = w.sibling));
            }
          }
          break;
        case 19:
          (Ke(t, e), it(e), r & 4 && Wc(e));
          break;
        case 21:
          break;
        default:
          (Ke(t, e), it(e));
      }
    }
    function it(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          e: {
            for (var n = e.return; n !== null;) {
              if (If(n)) {
                var r = n;
                break e;
              }
              n = n.return;
            }
            throw Error(N(160));
          }
          switch (r.tag) {
            case 5:
              var l = r.stateNode;
              r.flags & 32 && (Ur(l, ""), (r.flags &= -33));
              var o = Hc(e);
              Uu(e, o, l);
              break;
            case 3:
            case 4:
              var i = r.stateNode.containerInfo,
                s = Hc(e);
              $u(e, s, i);
              break;
            default:
              throw Error(N(161));
          }
        } catch (c) {
          b(e, e.return, c);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function gg(e, t, n) {
      ((L = e), $f(e, t, n));
    }
    function $f(e, t, n) {
      for (var r = (e.mode & 1) !== 0; L !== null;) {
        var l = L,
          o = l.child;
        if (l.tag === 22 && r) {
          var i = l.memoizedState !== null || Vl;
          if (!i) {
            var s = l.alternate,
              c = (s !== null && s.memoizedState !== null) || he;
            s = Vl;
            var f = he;
            if (((Vl = i), (he = c) && !f))
              for (L = l; L !== null;)
                ((i = L),
                  (c = i.child),
                  i.tag === 22 && i.memoizedState !== null
                    ? Yc(l)
                    : c !== null
                      ? ((c.return = i), (L = c))
                      : Yc(l));
            for (; o !== null;) ((L = o), $f(o, t, n), (o = o.sibling));
            ((L = l), (Vl = s), (he = f));
          }
          Qc(e, t, n);
        } else
          (l.subtreeFlags & 8772) !== 0 && o !== null
            ? ((o.return = l), (L = o))
            : Qc(e, t, n);
      }
    }
    function Qc(e) {
      for (; L !== null;) {
        var t = L;
        if ((t.flags & 8772) !== 0) {
          var n = t.alternate;
          try {
            if ((t.flags & 8772) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  he || Mo(5, t);
                  break;
                case 1:
                  var r = t.stateNode;
                  if (t.flags & 4 && !he)
                    if (n === null) r.componentDidMount();
                    else {
                      var l =
                        t.elementType === t.type
                          ? n.memoizedProps
                          : Ye(t.type, n.memoizedProps);
                      r.componentDidUpdate(
                        l,
                        n.memoizedState,
                        r.__reactInternalSnapshotBeforeUpdate,
                      );
                    }
                  var o = t.updateQueue;
                  o !== null && Lc(t, o, r);
                  break;
                case 3:
                  var i = t.updateQueue;
                  if (i !== null) {
                    if (((n = null), t.child !== null))
                      switch (t.child.tag) {
                        case 5:
                          n = t.child.stateNode;
                          break;
                        case 1:
                          n = t.child.stateNode;
                      }
                    Lc(t, i, n);
                  }
                  break;
                case 5:
                  var s = t.stateNode;
                  if (n === null && t.flags & 4) {
                    n = s;
                    var c = t.memoizedProps;
                    switch (t.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        c.autoFocus && n.focus();
                        break;
                      case "img":
                        c.src && (n.src = c.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (t.memoizedState === null) {
                    var f = t.alternate;
                    if (f !== null) {
                      var v = f.memoizedState;
                      if (v !== null) {
                        var w = v.dehydrated;
                        w !== null && Hr(w);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(N(163));
              }
            he || (t.flags & 512 && ju(t));
          } catch (y) {
            b(t, t.return, y);
          }
        }
        if (t === e) {
          L = null;
          break;
        }
        if (((n = t.sibling), n !== null)) {
          ((n.return = t.return), (L = n));
          break;
        }
        L = t.return;
      }
    }
    function Kc(e) {
      for (; L !== null;) {
        var t = L;
        if (t === e) {
          L = null;
          break;
        }
        var n = t.sibling;
        if (n !== null) {
          ((n.return = t.return), (L = n));
          break;
        }
        L = t.return;
      }
    }
    function Yc(e) {
      for (; L !== null;) {
        var t = L;
        try {
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              var n = t.return;
              try {
                Mo(4, t);
              } catch (c) {
                b(t, n, c);
              }
              break;
            case 1:
              var r = t.stateNode;
              if (typeof r.componentDidMount == "function") {
                var l = t.return;
                try {
                  r.componentDidMount();
                } catch (c) {
                  b(t, l, c);
                }
              }
              var o = t.return;
              try {
                ju(t);
              } catch (c) {
                b(t, o, c);
              }
              break;
            case 5:
              var i = t.return;
              try {
                ju(t);
              } catch (c) {
                b(t, i, c);
              }
          }
        } catch (c) {
          b(t, t.return, c);
        }
        if (t === e) {
          L = null;
          break;
        }
        var s = t.sibling;
        if (s !== null) {
          ((s.return = t.return), (L = s));
          break;
        }
        L = t.return;
      }
    }
    var vg = Math.ceil,
      ko = xt.ReactCurrentDispatcher,
      Cs = xt.ReactCurrentOwner,
      Ae = xt.ReactCurrentBatchConfig,
      F = 0,
      ie = null,
      ne = null,
      ae = 0,
      Te = 0,
      Bn = Jt(0),
      le = 0,
      el = null,
      vn = 0,
      Oo = 0,
      Es = 0,
      Fr = null,
      Ce = null,
      xs = 0,
      er = 1 / 0,
      gt = null,
      So = !1,
      Au = null,
      Kt = null,
      Hl = !1,
      At = null,
      No = 0,
      jr = 0,
      Bu = null,
      Zl = -1,
      Jl = 0;
    function Se() {
      return (F & 6) !== 0 ? te() : Zl !== -1 ? Zl : (Zl = te());
    }
    function Yt(e) {
      return (e.mode & 1) === 0
        ? 1
        : (F & 2) !== 0 && ae !== 0
          ? ae & -ae
          : eg.transition !== null
            ? (Jl === 0 && (Jl = Sd()), Jl)
            : ((e = $),
              e !== 0 ||
                ((e = window.event), (e = e === void 0 ? 16 : Td(e.type))),
              e);
    }
    function Ze(e, t, n, r) {
      if (50 < jr) throw ((jr = 0), (Bu = null), Error(N(185)));
      (tl(e, n, r),
        ((F & 2) === 0 || e !== ie) &&
          (e === ie && ((F & 2) === 0 && (Oo |= n), le === 4 && $t(e, ae)),
          Pe(e, r),
          n === 1 &&
            F === 0 &&
            (t.mode & 1) === 0 &&
            ((er = te() + 500), zo && bt())));
    }
    function Pe(e, t) {
      var n = e.callbackNode;
      nh(e, t);
      var r = lo(e, e === ie ? ae : 0);
      if (r === 0)
        (n !== null && tc(n),
          (e.callbackNode = null),
          (e.callbackPriority = 0));
      else if (((t = r & -r), e.callbackPriority !== t)) {
        if ((n != null && tc(n), t === 1))
          (e.tag === 0 ? bh(Xc.bind(null, e)) : Yd(Xc.bind(null, e)),
            Gh(function () {
              (F & 6) === 0 && bt();
            }),
            (n = null));
        else {
          switch (Nd(r)) {
            case 1:
              n = Zu;
              break;
            case 4:
              n = wd;
              break;
            case 16:
              n = ro;
              break;
            case 536870912:
              n = kd;
              break;
            default:
              n = ro;
          }
          n = Kf(n, Uf.bind(null, e));
        }
        ((e.callbackPriority = t), (e.callbackNode = n));
      }
    }
    function Uf(e, t) {
      if (((Zl = -1), (Jl = 0), (F & 6) !== 0)) throw Error(N(327));
      var n = e.callbackNode;
      if (Yn() && e.callbackNode !== n) return null;
      var r = lo(e, e === ie ? ae : 0);
      if (r === 0) return null;
      if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Co(e, r);
      else {
        t = r;
        var l = F;
        F |= 2;
        var o = Bf();
        (ie !== e || ae !== t) && ((gt = null), (er = te() + 500), fn(e, t));
        do
          try {
            kg();
            break;
          } catch (s) {
            Af(e, s);
          }
        while (!0);
        (cs(),
          (ko.current = o),
          (F = l),
          ne !== null ? (t = 0) : ((ie = null), (ae = 0), (t = le)));
      }
      if (t !== 0) {
        if (
          (t === 2 && ((l = mu(e)), l !== 0 && ((r = l), (t = Vu(e, l)))),
          t === 1)
        )
          throw ((n = el), fn(e, 0), $t(e, r), Pe(e, te()), n);
        if (t === 6) $t(e, r);
        else {
          if (
            ((l = e.current.alternate),
            (r & 30) === 0 &&
              !yg(l) &&
              ((t = Co(e, r)),
              t === 2 && ((o = mu(e)), o !== 0 && ((r = o), (t = Vu(e, o)))),
              t === 1))
          )
            throw ((n = el), fn(e, 0), $t(e, r), Pe(e, te()), n);
          switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
            case 0:
            case 1:
              throw Error(N(345));
            case 2:
              sn(e, Ce, gt);
              break;
            case 3:
              if (
                ($t(e, r),
                (r & 130023424) === r && ((t = xs + 500 - te()), 10 < t))
              ) {
                if (lo(e, 0) !== 0) break;
                if (((l = e.suspendedLanes), (l & r) !== r)) {
                  (Se(), (e.pingedLanes |= e.suspendedLanes & l));
                  break;
                }
                e.timeoutHandle = Nu(sn.bind(null, e, Ce, gt), t);
                break;
              }
              sn(e, Ce, gt);
              break;
            case 4:
              if (($t(e, r), (r & 4194240) === r)) break;
              for (t = e.eventTimes, l = -1; 0 < r;) {
                var i = 31 - qe(r);
                ((o = 1 << i), (i = t[i]), i > l && (l = i), (r &= ~o));
              }
              if (
                ((r = l),
                (r = te() - r),
                (r =
                  (120 > r
                    ? 120
                    : 480 > r
                      ? 480
                      : 1080 > r
                        ? 1080
                        : 1920 > r
                          ? 1920
                          : 3e3 > r
                            ? 3e3
                            : 4320 > r
                              ? 4320
                              : 1960 * vg(r / 1960)) - r),
                10 < r)
              ) {
                e.timeoutHandle = Nu(sn.bind(null, e, Ce, gt), r);
                break;
              }
              sn(e, Ce, gt);
              break;
            case 5:
              sn(e, Ce, gt);
              break;
            default:
              throw Error(N(329));
          }
        }
      }
      return (Pe(e, te()), e.callbackNode === n ? Uf.bind(null, e) : null);
    }
    function Vu(e, t) {
      var n = Fr;
      return (
        e.current.memoizedState.isDehydrated && (fn(e, t).flags |= 256),
        (e = Co(e, t)),
        e !== 2 && ((t = Ce), (Ce = n), t !== null && Hu(t)),
        e
      );
    }
    function Hu(e) {
      Ce === null ? (Ce = e) : Ce.push.apply(Ce, e);
    }
    function yg(e) {
      for (var t = e; ;) {
        if (t.flags & 16384) {
          var n = t.updateQueue;
          if (n !== null && ((n = n.stores), n !== null))
            for (var r = 0; r < n.length; r++) {
              var l = n[r],
                o = l.getSnapshot;
              l = l.value;
              try {
                if (!Je(o(), l)) return !1;
              } catch (i) {
                return !1;
              }
            }
        }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
          ((n.return = t), (t = n));
        else {
          if (t === e) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function $t(e, t) {
      for (
        t &= ~Es,
          t &= ~Oo,
          e.suspendedLanes |= t,
          e.pingedLanes &= ~t,
          e = e.expirationTimes;
        0 < t;
      ) {
        var n = 31 - qe(t),
          r = 1 << n;
        ((e[n] = -1), (t &= ~r));
      }
    }
    function Xc(e) {
      if ((F & 6) !== 0) throw Error(N(327));
      Yn();
      var t = lo(e, 0);
      if ((t & 1) === 0) return (Pe(e, te()), null);
      var n = Co(e, t);
      if (e.tag !== 0 && n === 2) {
        var r = mu(e);
        r !== 0 && ((t = r), (n = Vu(e, r)));
      }
      if (n === 1) throw ((n = el), fn(e, 0), $t(e, t), Pe(e, te()), n);
      if (n === 6) throw Error(N(345));
      return (
        (e.finishedWork = e.current.alternate),
        (e.finishedLanes = t),
        sn(e, Ce, gt),
        Pe(e, te()),
        null
      );
    }
    function _s(e, t) {
      var n = F;
      F |= 1;
      try {
        return e(t);
      } finally {
        ((F = n), F === 0 && ((er = te() + 500), zo && bt()));
      }
    }
    function yn(e) {
      At !== null && At.tag === 0 && (F & 6) === 0 && Yn();
      var t = F;
      F |= 1;
      var n = Ae.transition,
        r = $;
      try {
        if (((Ae.transition = null), ($ = 1), e)) return e();
      } finally {
        (($ = r), (Ae.transition = n), (F = t), (F & 6) === 0 && bt());
      }
    }
    function Ps() {
      ((Te = Bn.current), K(Bn));
    }
    function fn(e, t) {
      ((e.finishedWork = null), (e.finishedLanes = 0));
      var n = e.timeoutHandle;
      if ((n !== -1 && ((e.timeoutHandle = -1), Xh(n)), ne !== null))
        for (n = ne.return; n !== null;) {
          var r = n;
          switch ((us(r), r.tag)) {
            case 1:
              ((r = r.type.childContextTypes), r != null && ao());
              break;
            case 3:
              (Jn(), K(xe), K(ge), gs());
              break;
            case 5:
              hs(r);
              break;
            case 4:
              Jn();
              break;
            case 13:
              K(G);
              break;
            case 19:
              K(G);
              break;
            case 10:
              ds(r.type._context);
              break;
            case 22:
            case 23:
              Ps();
          }
          n = n.return;
        }
      if (
        ((ie = e),
        (ne = e = Xt(e.current, null)),
        (ae = Te = t),
        (le = 0),
        (el = null),
        (Es = Oo = vn = 0),
        (Ce = Fr = null),
        cn !== null)
      ) {
        for (t = 0; t < cn.length; t++)
          if (((n = cn[t]), (r = n.interleaved), r !== null)) {
            n.interleaved = null;
            var l = r.next,
              o = n.pending;
            if (o !== null) {
              var i = o.next;
              ((o.next = l), (r.next = i));
            }
            n.pending = r;
          }
        cn = null;
      }
      return e;
    }
    function Af(e, t) {
      do {
        var n = ne;
        try {
          if ((cs(), (Xl.current = wo), yo)) {
            for (var r = q.memoizedState; r !== null;) {
              var l = r.queue;
              (l !== null && (l.pending = null), (r = r.next));
            }
            yo = !1;
          }
          if (
            ((gn = 0),
            (oe = re = q = null),
            (Or = !1),
            (Zr = 0),
            (Cs.current = null),
            n === null || n.return === null)
          ) {
            ((le = 1), (el = t), (ne = null));
            break;
          }
          e: {
            var o = e,
              i = n.return,
              s = n,
              c = t;
            if (
              ((t = ae),
              (s.flags |= 32768),
              c !== null && typeof c == "object" && typeof c.then == "function")
            ) {
              var f = c,
                v = s,
                w = v.tag;
              if ((v.mode & 1) === 0 && (w === 0 || w === 11 || w === 15)) {
                var y = v.alternate;
                y
                  ? ((v.updateQueue = y.updateQueue),
                    (v.memoizedState = y.memoizedState),
                    (v.lanes = y.lanes))
                  : ((v.updateQueue = null), (v.memoizedState = null));
              }
              var E = Ic(i);
              if (E !== null) {
                ((E.flags &= -257),
                  Fc(E, i, s, o, t),
                  E.mode & 1 && Oc(o, f, t),
                  (t = E),
                  (c = f));
                var _ = t.updateQueue;
                if (_ === null) {
                  var z = new Set();
                  (z.add(c), (t.updateQueue = z));
                } else _.add(c);
                break e;
              } else {
                if ((t & 1) === 0) {
                  (Oc(o, f, t), Ts());
                  break e;
                }
                c = Error(N(426));
              }
            } else if (Y && s.mode & 1) {
              var V = Ic(i);
              if (V !== null) {
                ((V.flags & 65536) === 0 && (V.flags |= 256),
                  Fc(V, i, s, o, t),
                  ss(bn(c, s)));
                break e;
              }
            }
            ((o = c = bn(c, s)),
              le !== 4 && (le = 2),
              Fr === null ? (Fr = [o]) : Fr.push(o),
              (o = i));
            do {
              switch (o.tag) {
                case 3:
                  ((o.flags |= 65536), (t &= -t), (o.lanes |= t));
                  var p = Cf(o, c, t);
                  Tc(o, p);
                  break e;
                case 1:
                  s = c;
                  var d = o.type,
                    h = o.stateNode;
                  if (
                    (o.flags & 128) === 0 &&
                    (typeof d.getDerivedStateFromError == "function" ||
                      (h !== null &&
                        typeof h.componentDidCatch == "function" &&
                        (Kt === null || !Kt.has(h))))
                  ) {
                    ((o.flags |= 65536), (t &= -t), (o.lanes |= t));
                    var S = Ef(o, s, t);
                    Tc(o, S);
                    break e;
                  }
              }
              o = o.return;
            } while (o !== null);
          }
          Hf(n);
        } catch (T) {
          ((t = T), ne === n && n !== null && (ne = n = n.return));
          continue;
        }
        break;
      } while (!0);
    }
    function Bf() {
      var e = ko.current;
      return ((ko.current = wo), e === null ? wo : e);
    }
    function Ts() {
      ((le === 0 || le === 3 || le === 2) && (le = 4),
        ie === null ||
          ((vn & 268435455) === 0 && (Oo & 268435455) === 0) ||
          $t(ie, ae));
    }
    function Co(e, t) {
      var n = F;
      F |= 2;
      var r = Bf();
      (ie !== e || ae !== t) && ((gt = null), fn(e, t));
      do
        try {
          wg();
          break;
        } catch (l) {
          Af(e, l);
        }
      while (!0);
      if ((cs(), (F = n), (ko.current = r), ne !== null)) throw Error(N(261));
      return ((ie = null), (ae = 0), le);
    }
    function wg() {
      for (; ne !== null;) Vf(ne);
    }
    function kg() {
      for (; ne !== null && !Ym();) Vf(ne);
    }
    function Vf(e) {
      var t = Qf(e.alternate, e, Te);
      ((e.memoizedProps = e.pendingProps),
        t === null ? Hf(e) : (ne = t),
        (Cs.current = null));
    }
    function Hf(e) {
      var t = e;
      do {
        var n = t.alternate;
        if (((e = t.return), (t.flags & 32768) === 0)) {
          if (((n = fg(n, t, Te)), n !== null)) {
            ne = n;
            return;
          }
        } else {
          if (((n = pg(n, t)), n !== null)) {
            ((n.flags &= 32767), (ne = n));
            return;
          }
          if (e !== null)
            ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
          else {
            ((le = 6), (ne = null));
            return;
          }
        }
        if (((t = t.sibling), t !== null)) {
          ne = t;
          return;
        }
        ne = t = e;
      } while (t !== null);
      le === 0 && (le = 5);
    }
    function sn(e, t, n) {
      var r = $,
        l = Ae.transition;
      try {
        ((Ae.transition = null), ($ = 1), Sg(e, t, n, r));
      } finally {
        ((Ae.transition = l), ($ = r));
      }
      return null;
    }
    function Sg(e, t, n, r) {
      do Yn();
      while (At !== null);
      if ((F & 6) !== 0) throw Error(N(327));
      n = e.finishedWork;
      var l = e.finishedLanes;
      if (n === null) return null;
      if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
        throw Error(N(177));
      ((e.callbackNode = null), (e.callbackPriority = 0));
      var o = n.lanes | n.childLanes;
      if (
        (rh(e, o),
        e === ie && ((ne = ie = null), (ae = 0)),
        ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
          Hl ||
          ((Hl = !0),
          Kf(ro, function () {
            return (Yn(), null);
          })),
        (o = (n.flags & 15990) !== 0),
        (n.subtreeFlags & 15990) !== 0 || o)
      ) {
        ((o = Ae.transition), (Ae.transition = null));
        var i = $;
        $ = 1;
        var s = F;
        ((F |= 4),
          (Cs.current = null),
          hg(e, n),
          jf(n, e),
          Hh(ku),
          (oo = !!wu),
          (ku = wu = null),
          (e.current = n),
          gg(n, e, l),
          Xm(),
          (F = s),
          ($ = i),
          (Ae.transition = o));
      } else e.current = n;
      if (
        (Hl && ((Hl = !1), (At = e), (No = l)),
        (o = e.pendingLanes),
        o === 0 && (Kt = null),
        Zm(n.stateNode, r),
        Pe(e, te()),
        t !== null)
      )
        for (r = e.onRecoverableError, n = 0; n < t.length; n++)
          ((l = t[n]),
            r(l.value, { componentStack: l.stack, digest: l.digest }));
      if (So) throw ((So = !1), (e = Au), (Au = null), e);
      return (
        (No & 1) !== 0 && e.tag !== 0 && Yn(),
        (o = e.pendingLanes),
        (o & 1) !== 0 ? (e === Bu ? jr++ : ((jr = 0), (Bu = e))) : (jr = 0),
        bt(),
        null
      );
    }
    function Yn() {
      if (At !== null) {
        var e = Nd(No),
          t = Ae.transition,
          n = $;
        try {
          if (((Ae.transition = null), ($ = 16 > e ? 16 : e), At === null))
            var r = !1;
          else {
            if (((e = At), (At = null), (No = 0), (F & 6) !== 0))
              throw Error(N(331));
            var l = F;
            for (F |= 4, L = e.current; L !== null;) {
              var o = L,
                i = o.child;
              if ((L.flags & 16) !== 0) {
                var s = o.deletions;
                if (s !== null) {
                  for (var c = 0; c < s.length; c++) {
                    var f = s[c];
                    for (L = f; L !== null;) {
                      var v = L;
                      switch (v.tag) {
                        case 0:
                        case 11:
                        case 15:
                          Ir(8, v, o);
                      }
                      var w = v.child;
                      if (w !== null) ((w.return = v), (L = w));
                      else
                        for (; L !== null;) {
                          v = L;
                          var y = v.sibling,
                            E = v.return;
                          if ((Of(v), v === f)) {
                            L = null;
                            break;
                          }
                          if (y !== null) {
                            ((y.return = E), (L = y));
                            break;
                          }
                          L = E;
                        }
                    }
                  }
                  var _ = o.alternate;
                  if (_ !== null) {
                    var z = _.child;
                    if (z !== null) {
                      _.child = null;
                      do {
                        var V = z.sibling;
                        ((z.sibling = null), (z = V));
                      } while (z !== null);
                    }
                  }
                  L = o;
                }
              }
              if ((o.subtreeFlags & 2064) !== 0 && i !== null)
                ((i.return = o), (L = i));
              else
                e: for (; L !== null;) {
                  if (((o = L), (o.flags & 2048) !== 0))
                    switch (o.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ir(9, o, o.return);
                    }
                  var p = o.sibling;
                  if (p !== null) {
                    ((p.return = o.return), (L = p));
                    break e;
                  }
                  L = o.return;
                }
            }
            var d = e.current;
            for (L = d; L !== null;) {
              i = L;
              var h = i.child;
              if ((i.subtreeFlags & 2064) !== 0 && h !== null)
                ((h.return = i), (L = h));
              else
                e: for (i = d; L !== null;) {
                  if (((s = L), (s.flags & 2048) !== 0))
                    try {
                      switch (s.tag) {
                        case 0:
                        case 11:
                        case 15:
                          Mo(9, s);
                      }
                    } catch (T) {
                      b(s, s.return, T);
                    }
                  if (s === i) {
                    L = null;
                    break e;
                  }
                  var S = s.sibling;
                  if (S !== null) {
                    ((S.return = s.return), (L = S));
                    break e;
                  }
                  L = s.return;
                }
            }
            if (
              ((F = l),
              bt(),
              at && typeof at.onPostCommitFiberRoot == "function")
            )
              try {
                at.onPostCommitFiberRoot(xo, e);
              } catch (T) {}
            r = !0;
          }
          return r;
        } finally {
          (($ = n), (Ae.transition = t));
        }
      }
      return !1;
    }
    function Gc(e, t, n) {
      ((t = bn(n, t)),
        (t = Cf(e, t, 1)),
        (e = Qt(e, t, 1)),
        (t = Se()),
        e !== null && (tl(e, 1, t), Pe(e, t)));
    }
    function b(e, t, n) {
      if (e.tag === 3) Gc(e, e, n);
      else
        for (; t !== null;) {
          if (t.tag === 3) {
            Gc(t, e, n);
            break;
          } else if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == "function" ||
              (typeof r.componentDidCatch == "function" &&
                (Kt === null || !Kt.has(r)))
            ) {
              ((e = bn(n, e)),
                (e = Ef(t, e, 1)),
                (t = Qt(t, e, 1)),
                (e = Se()),
                t !== null && (tl(t, 1, e), Pe(t, e)));
              break;
            }
          }
          t = t.return;
        }
    }
    function Ng(e, t, n) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (t = Se()),
        (e.pingedLanes |= e.suspendedLanes & n),
        ie === e &&
          (ae & n) === n &&
          (le === 4 || (le === 3 && (ae & 130023424) === ae && 500 > te() - xs)
            ? fn(e, 0)
            : (Es |= n)),
        Pe(e, t));
    }
    function Wf(e, t) {
      t === 0 &&
        ((e.mode & 1) === 0
          ? (t = 1)
          : ((t = Ll), (Ll <<= 1), (Ll & 130023424) === 0 && (Ll = 4194304)));
      var n = Se();
      ((e = Ct(e, t)), e !== null && (tl(e, t, n), Pe(e, n)));
    }
    function Cg(e) {
      var t = e.memoizedState,
        n = 0;
      (t !== null && (n = t.retryLane), Wf(e, n));
    }
    function Eg(e, t) {
      var n = 0;
      switch (e.tag) {
        case 13:
          var r = e.stateNode,
            l = e.memoizedState;
          l !== null && (n = l.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        default:
          throw Error(N(314));
      }
      (r !== null && r.delete(t), Wf(e, n));
    }
    var Qf;
    Qf = function (e, t, n) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps || xe.current) Ee = !0;
        else {
          if ((e.lanes & n) === 0 && (t.flags & 128) === 0)
            return ((Ee = !1), dg(e, t, n));
          Ee = (e.flags & 131072) !== 0;
        }
      else ((Ee = !1), Y && (t.flags & 1048576) !== 0 && Xd(t, po, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 2:
          var r = t.type;
          (ql(e, t), (e = t.pendingProps));
          var l = Gn(t, ge.current);
          (Kn(t, n), (l = ys(null, t, r, e, l, n)));
          var o = ws();
          return (
            (t.flags |= 1),
            typeof l == "object" &&
            l !== null &&
            typeof l.render == "function" &&
            l.$$typeof === void 0
              ? ((t.tag = 1),
                (t.memoizedState = null),
                (t.updateQueue = null),
                _e(r) ? ((o = !0), co(t)) : (o = !1),
                (t.memoizedState =
                  l.state !== null && l.state !== void 0 ? l.state : null),
                ps(t),
                (l.updater = Do),
                (t.stateNode = l),
                (l._reactInternals = t),
                Lu(t, r, e, n),
                (t = Du(null, t, r, !0, o, n)))
              : ((t.tag = 0),
                Y && o && is(t),
                ke(null, t, l, n),
                (t = t.child)),
            t
          );
        case 16:
          r = t.elementType;
          e: {
            switch (
              (ql(e, t),
              (e = t.pendingProps),
              (l = r._init),
              (r = l(r._payload)),
              (t.type = r),
              (l = t.tag = _g(r)),
              (e = Ye(r, e)),
              l)
            ) {
              case 0:
                t = Ru(null, t, r, e, n);
                break e;
              case 1:
                t = Uc(null, t, r, e, n);
                break e;
              case 11:
                t = jc(null, t, r, e, n);
                break e;
              case 14:
                t = $c(null, t, r, Ye(r.type, e), n);
                break e;
            }
            throw Error(N(306, r, ""));
          }
          return t;
        case 0:
          return (
            (r = t.type),
            (l = t.pendingProps),
            (l = t.elementType === r ? l : Ye(r, l)),
            Ru(e, t, r, l, n)
          );
        case 1:
          return (
            (r = t.type),
            (l = t.pendingProps),
            (l = t.elementType === r ? l : Ye(r, l)),
            Uc(e, t, r, l, n)
          );
        case 3:
          e: {
            if ((Tf(t), e === null)) throw Error(N(387));
            ((r = t.pendingProps),
              (o = t.memoizedState),
              (l = o.element),
              ef(e, t),
              go(t, r, null, n));
            var i = t.memoizedState;
            if (((r = i.element), o.isDehydrated))
              if (
                ((o = {
                  element: r,
                  isDehydrated: !1,
                  cache: i.cache,
                  pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                  transitions: i.transitions,
                }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                ((l = bn(Error(N(423)), t)), (t = Ac(e, t, r, n, l)));
                break e;
              } else if (r !== l) {
                ((l = bn(Error(N(424)), t)), (t = Ac(e, t, r, n, l)));
                break e;
              } else
                for (
                  Le = Wt(t.stateNode.containerInfo.firstChild),
                    ze = t,
                    Y = !0,
                    Ge = null,
                    n = Jd(t, null, r, n),
                    t.child = n;
                  n;
                )
                  ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
            else {
              if ((qn(), r === l)) {
                t = Et(e, t, n);
                break e;
              }
              ke(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 5:
          return (
            tf(t),
            e === null && _u(t),
            (r = t.type),
            (l = t.pendingProps),
            (o = e !== null ? e.memoizedProps : null),
            (i = l.children),
            Su(r, l) ? (i = null) : o !== null && Su(r, o) && (t.flags |= 32),
            Pf(e, t),
            ke(e, t, i, n),
            t.child
          );
        case 6:
          return (e === null && _u(t), null);
        case 13:
          return Lf(e, t, n);
        case 4:
          return (
            ms(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = Zn(t, null, r, n)) : ke(e, t, r, n),
            t.child
          );
        case 11:
          return (
            (r = t.type),
            (l = t.pendingProps),
            (l = t.elementType === r ? l : Ye(r, l)),
            jc(e, t, r, l, n)
          );
        case 7:
          return (ke(e, t, t.pendingProps, n), t.child);
        case 8:
          return (ke(e, t, t.pendingProps.children, n), t.child);
        case 12:
          return (ke(e, t, t.pendingProps.children, n), t.child);
        case 10:
          e: {
            if (
              ((r = t.type._context),
              (l = t.pendingProps),
              (o = t.memoizedProps),
              (i = l.value),
              W(mo, r._currentValue),
              (r._currentValue = i),
              o !== null)
            )
              if (Je(o.value, i)) {
                if (o.children === l.children && !xe.current) {
                  t = Et(e, t, n);
                  break e;
                }
              } else
                for (o = t.child, o !== null && (o.return = t); o !== null;) {
                  var s = o.dependencies;
                  if (s !== null) {
                    i = o.child;
                    for (var c = s.firstContext; c !== null;) {
                      if (c.context === r) {
                        if (o.tag === 1) {
                          ((c = kt(-1, n & -n)), (c.tag = 2));
                          var f = o.updateQueue;
                          if (f !== null) {
                            f = f.shared;
                            var v = f.pending;
                            (v === null
                              ? (c.next = c)
                              : ((c.next = v.next), (v.next = c)),
                              (f.pending = c));
                          }
                        }
                        ((o.lanes |= n),
                          (c = o.alternate),
                          c !== null && (c.lanes |= n),
                          Pu(o.return, n, t),
                          (s.lanes |= n));
                        break;
                      }
                      c = c.next;
                    }
                  } else if (o.tag === 10)
                    i = o.type === t.type ? null : o.child;
                  else if (o.tag === 18) {
                    if (((i = o.return), i === null)) throw Error(N(341));
                    ((i.lanes |= n),
                      (s = i.alternate),
                      s !== null && (s.lanes |= n),
                      Pu(i, n, t),
                      (i = o.sibling));
                  } else i = o.child;
                  if (i !== null) i.return = o;
                  else
                    for (i = o; i !== null;) {
                      if (i === t) {
                        i = null;
                        break;
                      }
                      if (((o = i.sibling), o !== null)) {
                        ((o.return = i.return), (i = o));
                        break;
                      }
                      i = i.return;
                    }
                  o = i;
                }
            (ke(e, t, l.children, n), (t = t.child));
          }
          return t;
        case 9:
          return (
            (l = t.type),
            (r = t.pendingProps.children),
            Kn(t, n),
            (l = Be(l)),
            (r = r(l)),
            (t.flags |= 1),
            ke(e, t, r, n),
            t.child
          );
        case 14:
          return (
            (r = t.type),
            (l = Ye(r, t.pendingProps)),
            (l = Ye(r.type, l)),
            $c(e, t, r, l, n)
          );
        case 15:
          return xf(e, t, t.type, t.pendingProps, n);
        case 17:
          return (
            (r = t.type),
            (l = t.pendingProps),
            (l = t.elementType === r ? l : Ye(r, l)),
            ql(e, t),
            (t.tag = 1),
            _e(r) ? ((e = !0), co(t)) : (e = !1),
            Kn(t, n),
            Nf(t, r, l),
            Lu(t, r, l, n),
            Du(null, t, r, !0, e, n)
          );
        case 19:
          return zf(e, t, n);
        case 22:
          return _f(e, t, n);
      }
      throw Error(N(156, t.tag));
    };
    function Kf(e, t) {
      return yd(e, t);
    }
    function xg(e, t, n, r) {
      ((this.tag = e),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function Ue(e, t, n, r) {
      return new xg(e, t, n, r);
    }
    function Ls(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function _g(e) {
      if (typeof e == "function") return Ls(e) ? 1 : 0;
      if (e != null) {
        if (((e = e.$$typeof), e === Xu)) return 11;
        if (e === Gu) return 14;
      }
      return 2;
    }
    function Xt(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = Ue(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 14680064),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        n
      );
    }
    function bl(e, t, n, r, l, o) {
      var i = 2;
      if (((r = e), typeof e == "function")) Ls(e) && (i = 1);
      else if (typeof e == "string") i = 5;
      else
        e: switch (e) {
          case Rn:
            return pn(n.children, l, o, t);
          case Yu:
            ((i = 8), (l |= 8));
            break;
          case bi:
            return (
              (e = Ue(12, n, t, l | 2)),
              (e.elementType = bi),
              (e.lanes = o),
              e
            );
          case eu:
            return (
              (e = Ue(13, n, t, l)),
              (e.elementType = eu),
              (e.lanes = o),
              e
            );
          case tu:
            return (
              (e = Ue(19, n, t, l)),
              (e.elementType = tu),
              (e.lanes = o),
              e
            );
          case td:
            return Io(n, l, o, t);
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case bc:
                  i = 10;
                  break e;
                case ed:
                  i = 9;
                  break e;
                case Xu:
                  i = 11;
                  break e;
                case Gu:
                  i = 14;
                  break e;
                case It:
                  ((i = 16), (r = null));
                  break e;
              }
            throw Error(N(130, e == null ? e : typeof e, ""));
        }
      return (
        (t = Ue(i, n, t, l)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = o),
        t
      );
    }
    function pn(e, t, n, r) {
      return ((e = Ue(7, e, r, t)), (e.lanes = n), e);
    }
    function Io(e, t, n, r) {
      return (
        (e = Ue(22, e, r, t)),
        (e.elementType = td),
        (e.lanes = n),
        (e.stateNode = { isHidden: !1 }),
        e
      );
    }
    function qi(e, t, n) {
      return ((e = Ue(6, e, null, t)), (e.lanes = n), e);
    }
    function Zi(e, t, n) {
      return (
        (t = Ue(4, e.children !== null ? e.children : [], e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    function Pg(e, t, n, r, l) {
      ((this.tag = t),
        (this.containerInfo = e),
        (this.finishedWork =
          this.pingCache =
          this.current =
          this.pendingChildren =
            null),
        (this.timeoutHandle = -1),
        (this.callbackNode = this.pendingContext = this.context = null),
        (this.callbackPriority = 0),
        (this.eventTimes = Oi(0)),
        (this.expirationTimes = Oi(-1)),
        (this.entangledLanes =
          this.finishedLanes =
          this.mutableReadLanes =
          this.expiredLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = Oi(0)),
        (this.identifierPrefix = r),
        (this.onRecoverableError = l),
        (this.mutableSourceEagerHydrationData = null));
    }
    function zs(e, t, n, r, l, o, i, s, c) {
      return (
        (e = new Pg(e, t, n, s, c)),
        t === 1 ? ((t = 1), o === !0 && (t |= 8)) : (t = 0),
        (o = Ue(3, null, null, t)),
        (e.current = o),
        (o.stateNode = e),
        (o.memoizedState = {
          element: r,
          isDehydrated: n,
          cache: null,
          transitions: null,
          pendingSuspenseBoundaries: null,
        }),
        ps(o),
        e
      );
    }
    function Tg(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: zn,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    function Yf(e) {
      if (!e) return qt;
      e = e._reactInternals;
      e: {
        if (kn(e) !== e || e.tag !== 1) throw Error(N(170));
        var t = e;
        do {
          switch (t.tag) {
            case 3:
              t = t.stateNode.context;
              break e;
            case 1:
              if (_e(t.type)) {
                t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                break e;
              }
          }
          t = t.return;
        } while (t !== null);
        throw Error(N(171));
      }
      if (e.tag === 1) {
        var n = e.type;
        if (_e(n)) return Kd(e, n, t);
      }
      return t;
    }
    function Xf(e, t, n, r, l, o, i, s, c) {
      return (
        (e = zs(n, r, !0, e, l, o, i, s, c)),
        (e.context = Yf(null)),
        (n = e.current),
        (r = Se()),
        (l = Yt(n)),
        (o = kt(r, l)),
        (o.callback = t != null ? t : null),
        Qt(n, o, l),
        (e.current.lanes = l),
        tl(e, l, r),
        Pe(e, r),
        e
      );
    }
    function Fo(e, t, n, r) {
      var l = t.current,
        o = Se(),
        i = Yt(l);
      return (
        (n = Yf(n)),
        t.context === null ? (t.context = n) : (t.pendingContext = n),
        (t = kt(o, i)),
        (t.payload = { element: e }),
        (r = r === void 0 ? null : r),
        r !== null && (t.callback = r),
        (e = Qt(l, t, i)),
        e !== null && (Ze(e, l, i, o), Yl(e, l, i)),
        i
      );
    }
    function Eo(e) {
      if (((e = e.current), !e.child)) return null;
      switch (e.child.tag) {
        case 5:
          return e.child.stateNode;
        default:
          return e.child.stateNode;
      }
    }
    function qc(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function Rs(e, t) {
      (qc(e, t), (e = e.alternate) && qc(e, t));
    }
    function Lg() {
      return null;
    }
    var Gf =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            console.error(e);
          };
    function Ds(e) {
      this._internalRoot = e;
    }
    jo.prototype.render = Ds.prototype.render = function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(N(409));
      Fo(e, t, null, null);
    };
    jo.prototype.unmount = Ds.prototype.unmount = function () {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        (yn(function () {
          Fo(null, e, null, null);
        }),
          (t[Nt] = null));
      }
    };
    function jo(e) {
      this._internalRoot = e;
    }
    jo.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = xd();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < jt.length && t !== 0 && t < jt[n].priority; n++);
        (jt.splice(n, 0, e), n === 0 && Pd(e));
      }
    };
    function Ms(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function $o(e) {
      return !(
        !e ||
        (e.nodeType !== 1 &&
          e.nodeType !== 9 &&
          e.nodeType !== 11 &&
          (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
      );
    }
    function Zc() {}
    function zg(e, t, n, r, l) {
      if (l) {
        if (typeof r == "function") {
          var o = r;
          r = function () {
            var f = Eo(i);
            o.call(f);
          };
        }
        var i = Xf(t, r, e, 0, null, !1, !1, "", Zc);
        return (
          (e._reactRootContainer = i),
          (e[Nt] = i.current),
          Kr(e.nodeType === 8 ? e.parentNode : e),
          yn(),
          i
        );
      }
      for (; (l = e.lastChild);) e.removeChild(l);
      if (typeof r == "function") {
        var s = r;
        r = function () {
          var f = Eo(c);
          s.call(f);
        };
      }
      var c = zs(e, 0, !1, null, null, !1, !1, "", Zc);
      return (
        (e._reactRootContainer = c),
        (e[Nt] = c.current),
        Kr(e.nodeType === 8 ? e.parentNode : e),
        yn(function () {
          Fo(t, c, n, r);
        }),
        c
      );
    }
    function Uo(e, t, n, r, l) {
      var o = n._reactRootContainer;
      if (o) {
        var i = o;
        if (typeof l == "function") {
          var s = l;
          l = function () {
            var c = Eo(i);
            s.call(c);
          };
        }
        Fo(t, i, e, l);
      } else i = zg(n, t, e, l, r);
      return Eo(i);
    }
    Cd = function (e) {
      switch (e.tag) {
        case 3:
          var t = e.stateNode;
          if (t.current.memoizedState.isDehydrated) {
            var n = Pr(t.pendingLanes);
            n !== 0 &&
              (Ju(t, n | 1),
              Pe(t, te()),
              (F & 6) === 0 && ((er = te() + 500), bt()));
          }
          break;
        case 13:
          (yn(function () {
            var r = Ct(e, 1);
            if (r !== null) {
              var l = Se();
              Ze(r, e, 1, l);
            }
          }),
            Rs(e, 1));
      }
    };
    bu = function (e) {
      if (e.tag === 13) {
        var t = Ct(e, 134217728);
        if (t !== null) {
          var n = Se();
          Ze(t, e, 134217728, n);
        }
        Rs(e, 134217728);
      }
    };
    Ed = function (e) {
      if (e.tag === 13) {
        var t = Yt(e),
          n = Ct(e, t);
        if (n !== null) {
          var r = Se();
          Ze(n, e, t, r);
        }
        Rs(e, t);
      }
    };
    xd = function () {
      return $;
    };
    _d = function (e, t) {
      var n = $;
      try {
        return (($ = e), t());
      } finally {
        $ = n;
      }
    };
    du = function (e, t, n) {
      switch (t) {
        case "input":
          if ((lu(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode;) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                var l = Lo(r);
                if (!l) throw Error(N(90));
                (rd(r), lu(r, l));
              }
            }
          }
          break;
        case "textarea":
          od(e, n);
          break;
        case "select":
          ((t = n.value), t != null && Vn(e, !!n.multiple, t, !1));
      }
    };
    fd = _s;
    pd = yn;
    var Rg = { usingClientEntryPoint: !1, Events: [rl, In, Lo, cd, dd, _s] },
      Cr = {
        findFiberByHostInstance: an,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom",
      },
      Dg = {
        bundleType: Cr.bundleType,
        version: Cr.version,
        rendererPackageName: Cr.rendererPackageName,
        rendererConfig: Cr.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: xt.ReactCurrentDispatcher,
        findHostInstanceByFiber: function (e) {
          return ((e = gd(e)), e === null ? null : e.stateNode);
        },
        findFiberByHostInstance: Cr.findFiberByHostInstance || Lg,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
      };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ != "undefined" &&
      ((Er = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Er.isDisabled && Er.supportsFiber)
    )
      try {
        ((xo = Er.inject(Dg)), (at = Er));
      } catch (e) {}
    var Er;
    Me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Rg;
    Me.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Ms(t)) throw Error(N(200));
      return Tg(e, t, null, n);
    };
    Me.createRoot = function (e, t) {
      if (!Ms(e)) throw Error(N(299));
      var n = !1,
        r = "",
        l = Gf;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
        (t = zs(e, 1, !1, null, null, n, !1, r, l)),
        (e[Nt] = t.current),
        Kr(e.nodeType === 8 ? e.parentNode : e),
        new Ds(t)
      );
    };
    Me.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(N(188))
          : ((e = Object.keys(e).join(",")), Error(N(268, e)));
      return ((e = gd(t)), (e = e === null ? null : e.stateNode), e);
    };
    Me.flushSync = function (e) {
      return yn(e);
    };
    Me.hydrate = function (e, t, n) {
      if (!$o(t)) throw Error(N(200));
      return Uo(null, e, t, !0, n);
    };
    Me.hydrateRoot = function (e, t, n) {
      if (!Ms(e)) throw Error(N(405));
      var r = (n != null && n.hydratedSources) || null,
        l = !1,
        o = "",
        i = Gf;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (i = n.onRecoverableError)),
        (t = Xf(t, null, e, 1, n != null ? n : null, l, !1, o, i)),
        (e[Nt] = t.current),
        Kr(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          ((n = r[e]),
            (l = n._getVersion),
            (l = l(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, l])
              : t.mutableSourceEagerHydrationData.push(n, l));
      return new jo(t);
    };
    Me.render = function (e, t, n) {
      if (!$o(t)) throw Error(N(200));
      return Uo(null, e, t, !1, n);
    };
    Me.unmountComponentAtNode = function (e) {
      if (!$o(e)) throw Error(N(40));
      return e._reactRootContainer
        ? (yn(function () {
            Uo(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[Nt] = null));
            });
          }),
          !0)
        : !1;
    };
    Me.unstable_batchedUpdates = _s;
    Me.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
      if (!$o(n)) throw Error(N(200));
      if (e == null || e._reactInternals === void 0) throw Error(N(38));
      return Uo(e, t, n, !1, r);
    };
    Me.version = "18.3.1-next-f1338f8080-20240426";
  });
  var bf = mt((bg, Jf) => {
    "use strict";
    function Zf() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ == "undefined" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zf);
        } catch (e) {
          console.error(e);
        }
    }
    (Zf(), (Jf.exports = qf()));
  });
  var tp = mt((Os) => {
    "use strict";
    var ep = bf();
    ((Os.createRoot = ep.createRoot), (Os.hydrateRoot = ep.hydrateRoot));
    var ev;
  });
  var rp = mt((Ao) => {
    "use strict";
    var Mg = pr(),
      Og = Symbol.for("react.element"),
      Ig = Symbol.for("react.fragment"),
      Fg = Object.prototype.hasOwnProperty,
      jg =
        Mg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
      $g = { key: !0, ref: !0, __self: !0, __source: !0 };
    function np(e, t, n) {
      var r,
        l = {},
        o = null,
        i = null;
      (n !== void 0 && (o = "" + n),
        t.key !== void 0 && (o = "" + t.key),
        t.ref !== void 0 && (i = t.ref));
      for (r in t) Fg.call(t, r) && !$g.hasOwnProperty(r) && (l[r] = t[r]);
      if (e && e.defaultProps)
        for (r in ((t = e.defaultProps), t)) l[r] === void 0 && (l[r] = t[r]);
      return {
        $$typeof: Og,
        type: e,
        key: o,
        ref: i,
        props: l,
        _owner: jg.current,
      };
    }
    Ao.Fragment = Ig;
    Ao.jsx = np;
    Ao.jsxs = np;
  });
  var Sn = mt((rv, lp) => {
    "use strict";
    lp.exports = rp();
  });
  var vp = ht(tp());
  var C = ht(pr());
  var Bo = ht(pr()),
    rr = ht(Sn());
  function Nn(e, t) {
    let [n, r] = Bo.default.useState(() => {
        try {
          let o = window.localStorage.getItem(e);
          if (o !== null) return JSON.parse(o);
        } catch (o) {}
        return t;
      }),
      l = Bo.default.useCallback(
        (o) => {
          r(o);
          try {
            window.localStorage.setItem(e, JSON.stringify(o));
          } catch (i) {}
        },
        [e],
      );
    return [n, l, { ready: !0, message: "Saved on this device" }];
  }
  function op({ children: e, dir: t, lang: n }) {
    return (0, rr.jsx)("div", {
      className: "file-card",
      dir: t,
      lang: n,
      children: e,
    });
  }
  function ip({ children: e }) {
    return (0, rr.jsx)("p", { className: "closing", children: e });
  }
  function up(e, t) {
    return [
      "file-button",
      e === "primary" ? "file-button-primary" : "file-button-secondary",
      t ? "file-button-compact" : "",
    ]
      .filter(Boolean)
      .join(" ");
  }
  function sp({
    children: e,
    label: t,
    href: n,
    variant: r,
    compact: l,
    target: o,
  }) {
    return (0, rr.jsx)("a", {
      className: up(r, l),
      href: n,
      target: o,
      rel: o ? "noreferrer" : void 0,
      children: e != null ? e : t,
    });
  }
  function Is({ text: e, label: t, variant: n, compact: r }) {
    let [l, o] = Bo.default.useState(!1),
      i = async () => {
        try {
          (await navigator.clipboard.writeText(e),
            o(!0),
            window.setTimeout(() => o(!1), 2500));
        } catch (s) {
          try {
            let c = document.createElement("textarea");
            ((c.value = e),
              document.body.appendChild(c),
              c.select(),
              document.execCommand("copy"),
              c.remove(),
              o(!0),
              window.setTimeout(() => o(!1), 2500));
          } catch (c) {}
        }
      };
    return (0, rr.jsx)("button", {
      type: "button",
      className: up(n, r),
      onClick: i,
      children: l ? "اتنسخ" : t || "انسخ",
    });
  }
  var a = ht(Sn()),
    ap = { needed: "ordered", ordered: "received", received: "needed" },
    Ug = { needed: "مطلوب", ordered: "اتطلب", received: "وصل" },
    cp = { needed: "اتطلب", ordered: "وصل", received: "رجّع لمطلوب" },
    Ho = [
      "يناير",
      "فبراير",
      "مارس",
      "أبريل",
      "مايو",
      "يونيو",
      "يوليو",
      "أغسطس",
      "سبتمبر",
      "أكتوبر",
      "نوفمبر",
      "ديسمبر",
    ],
    Ag = { new: "الأحدث", old: "الأطول استنى", alpha: "أبجدي" },
    ol = { name: "", code: "", supplier: "", note: "", alt: "" },
    Bg = 4320 * 60 * 1e3,
    mp = 9,
    dp = null;
  function impDigits(e) {
    return String(e == null ? "" : e)
      .replace(/[\u0660-\u0669]/g, (n) =>
        String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(n)),
      )
      .replace(/[\u06F0-\u06F9]/g, (n) =>
        String("\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9".indexOf(n)),
      );
  }
  function impNum(e) {
    let t = impDigits(e).replace(/[^0-9.\-]/g, ""),
      n = parseFloat(t);
    return isNaN(n) ? 0 : n;
  }
  function impPrice(e) {
    let t = impDigits(e).replace(/[^0-9.]/g, "");
    if (!t) return null;
    let n = parseFloat(t);
    return isNaN(n) || n < 0 ? null : n;
  }
  function impCsv(text) {
    let t = String(text || "").replace(/^\uFEFF/, ""),
      head = t.split(/\r?\n/, 1)[0] || "",
      d = ",";
    let semis = (head.match(/;/g) || []).length,
      tabs = (head.match(/\t/g) || []).length,
      commas = (head.match(/,/g) || []).length;
    if (semis > commas && semis >= tabs) d = ";";
    else if (tabs > commas && tabs > semis) d = "\t";
    let rows = [],
      row = [],
      cur = "",
      q = !1;
    for (let i = 0; i < t.length; i++) {
      let c = t.charAt(i);
      if (q) {
        if (c === '"') {
          if (t.charAt(i + 1) === '"') (cur += '"'), i++;
          else q = !1;
        } else cur += c;
      } else if (c === '"') q = !0;
      else if (c === d) row.push(cur), (cur = "");
      else if (c === "\n") (row.push(cur), rows.push(row), (row = []), (cur = ""));
      else if (c !== "\r") cur += c;
    }
    (cur !== "" || row.length) && (row.push(cur), rows.push(row));
    return rows;
  }
  function impColIdx(ref) {
    let s = String(ref || "").replace(/[^A-Z]/g, ""),
      n = 0;
    for (let i = 0; i < s.length; i++) n = n * 26 + (s.charCodeAt(i) - 64);
    return n - 1;
  }
  function impXml(s) {
    return String(s || "")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&amp;/g, "&");
  }
  function impXlsxRows(buf) {
    let un = window.fflate && window.fflate.unzipSync;
    if (!un) throw new Error("nounzip");
    let files = un(new Uint8Array(buf)),
      dec = new TextDecoder("utf-8"),
      shared = [];
    if (files["xl/sharedStrings.xml"]) {
      let xml = dec.decode(files["xl/sharedStrings.xml"]),
        sis = xml.match(/<si>[\s\S]*?<\/si>/g) || [];
      shared = sis.map((si) => {
        let parts = si.match(/<t[^>]*>[\s\S]*?<\/t>/g) || [];
        return parts.map((p) => impXml(p.replace(/<[^>]+>/g, ""))).join("");
      });
    }
    let sheets = Object.keys(files)
      .filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/.test(k))
      .sort();
    if (!sheets.length) throw new Error("nosheet");
    let sx = dec.decode(files[sheets[0]])
      .replace(/<c([^>]*?)\/>/g, "<c$1></c>")
      .replace(/<row([^>]*?)\/>/g, "<row$1></row>");
    let rows = [],
      rowRe = /<row[^>]*>([\s\S]*?)<\/row>/g,
      rm;
    while ((rm = rowRe.exec(sx))) {
      let body = rm[1],
        cells = [],
        cellRe = /<c([^>]*)>([\s\S]*?)<\/c>/g,
        cm;
      while ((cm = cellRe.exec(body))) {
        let attrs = cm[1],
          inner = cm[2],
          refM = attrs.match(/r="([A-Z]+)\d+"/),
          idx = refM ? impColIdx(refM[1]) : cells.length,
          tM = attrs.match(/t="([^"]+)"/),
          type = tM ? tM[1] : "n",
          val = "";
        if (type === "s") {
          let v = inner.match(/<v>([\s\S]*?)<\/v>/),
            si = v ? parseInt(v[1], 10) : -1;
          val = shared[si] || "";
        } else if (type === "inlineStr") {
          let parts = inner.match(/<t[^>]*>[\s\S]*?<\/t>/g) || [];
          val = parts.map((p) => impXml(p.replace(/<[^>]+>/g, ""))).join("");
        } else if (type === "str") {
          let v = inner.match(/<v>([\s\S]*?)<\/v>/);
          val = v ? impXml(v[1]) : "";
        } else {
          let v = inner.match(/<v>([\s\S]*?)<\/v>/);
          val = v ? v[1] : "";
        }
        cells[idx] = String(val == null ? "" : val);
      }
      for (let i = 0; i < cells.length; i++)
        if (cells[i] === void 0) cells[i] = "";
      rows.push(cells);
    }
    return rows;
  }
  function impMapHeaders(row) {
    let map = { name: -1, qty: -1, price: -1, code: -1 };
    (row || []).forEach((cell, i) => {
      let t = normKey(cell);
      if (!t) return;
      if (map.name < 0 && /(الاسم|اسم|صنف|دوا|منتج|بيان|item|name|product|desc)/.test(t))
        map.name = i;
      else if (map.qty < 0 && /(الكمي|كمي|العدد|عدد|رصيد|qty|quantity|count|balance)/.test(t))
        map.qty = i;
      else if (map.price < 0 && /(س البيع|سعر البيع|سعر|ثمن|price)/.test(t)) map.price = i;
      else if (map.code < 0 && /(باركود|barcode)/.test(t)) map.code = i;
    });
    return map;
  }
  function impFindHeader(rows) {
    let lim = Math.min(rows.length, 15);
    for (let i = 0; i < lim; i++) {
      let m = impMapHeaders(rows[i]);
      if (m.name >= 0) return { head: i, map: m };
    }
    return { head: 0, map: impMapHeaders(rows[0] || []) };
  }
  function impBuild(rows, head, map) {
    let out = [],
      idx = {},
      dupes = 0,
      skipped = 0,
      noQty = 0,
      read = 0,
      HEAD = /^(الاسم|اسم|اسم الصنف|الكمي|الكميه|الكمية|السعر|الباركود|باركود|صنف|الوحده|الشركه|الكود)$/;
    for (let i = head + 1; i < rows.length; i++) {
      let r = rows[i] || [],
        name = String(r[map.name] == null ? "" : r[map.name])
          .replace(/\s+/g, " ")
          .trim();
      if (!name || name === "0" || HEAD.test(normKey(name))) {
        skipped++;
        continue;
      }
      if (name.length > 120) name = name.slice(0, 120);
      read++;
      let raw = map.qty >= 0 ? impNum(r[map.qty]) : 0,
        have = raw > 0 ? Math.max(1, Math.round(raw)) : 0;
      if (have === 0) noQty++;
      let price = map.price >= 0 ? impPrice(r[map.price]) : null,
        code = map.code >= 0 ? String(r[map.code] == null ? "" : r[map.code]).trim() : "",
        key = normKey(name);
      if (idx[key] !== void 0) {
        dupes++;
        let o = out[idx[key]];
        (o.have = o.have + have),
          o.price === null && price !== null && (o.price = price),
          !o.barcode && code && (o.barcode = code);
        continue;
      }
      idx[key] = out.length;
      out.push({ name: name, have: have, price: price, barcode: code });
    }
    return { items: out, dupes: dupes, skipped: skipped, noQty: noQty, read: read };
  }
  function impXlsRows(buf) {
    let u8 = new Uint8Array(buf);
    if (!(u8[0] === 208 && u8[1] === 207 && u8[2] === 17 && u8[3] === 224))
      throw new Error("notcfb");
    let u16 = (a, o) => a[o] | (a[o + 1] << 8);
    let u32 = (a, o) => a[o] | (a[o + 1] << 8) | (a[o + 2] << 16) | (a[o + 3] << 24);
    let f64 = (a, o) => {
      let b = new DataView(a.buffer, a.byteOffset + o, 8);
      return b.getFloat64(0, true);
    };
    let secSize = 1 << u16(u8, 30),
      miniSize = 1 << u16(u8, 32),
      dirStart = u32(u8, 48),
      miniCut = u32(u8, 56),
      miniFatStart = u32(u8, 60),
      difatStart = u32(u8, 68);
    let secOff = (s) => 512 + s * secSize;
    let fatSectors = [];
    for (let i = 0; i < 109; i++) {
      let v = u32(u8, 76 + i * 4);
      v !== 4294967295 && v !== 4294967294 && fatSectors.push(v);
    }
    let numDifat = u32(u8, 72),
      ds = difatStart,
      g = 0;
    while (
      numDifat > 0 &&
      g++ < numDifat &&
      ds !== 4294967294 &&
      ds !== 4294967295 &&
      ds * secSize + 512 < u8.length
    ) {
      let base = secOff(ds);
      for (let i = 0; i < secSize / 4 - 1; i++) {
        let v = u32(u8, base + i * 4);
        v !== 4294967295 && v !== 4294967294 && fatSectors.push(v);
      }
      ds = u32(u8, base + secSize - 4);
    }
    if (fatSectors.length > 65536) fatSectors = fatSectors.slice(0, 65536);
    let fat = [];
    fatSectors.forEach((s) => {
      let base = secOff(s);
      for (let i = 0; i < secSize / 4; i++) fat.push(u32(u8, base + i * 4));
    });
    let chain = (start, table) => {
      let out = [],
        s = start,
        n = 0,
        t = table || fat;
      while (s !== 4294967294 && s !== 4294967295 && n++ < 200000) {
        out.push(s);
        s = t[s];
      }
      return out;
    };
    let readChain = (start, size) => {
      let secs = chain(start),
        out = new Uint8Array(secs.length * secSize);
      secs.forEach((s, i) => out.set(u8.subarray(secOff(s), secOff(s) + secSize), i * secSize));
      return size ? out.subarray(0, size) : out;
    };
    let dir = readChain(dirStart, 0);
    let ents = [];
    for (let i = 0; i + 128 <= dir.length; i += 128) {
      let nl = u16(dir, i + 64),
        name = "";
      for (let k = 0; k < nl / 2 - 1; k++)
        name += String.fromCharCode(dir[i + k * 2] | (dir[i + k * 2 + 1] << 8));
      ents.push({
        name: name,
        type: dir[i + 66],
        start: u32(dir, i + 116),
        size: u32(dir, i + 120),
      });
    }
    let wb = null;
    for (let i = 0; i < ents.length; i++)
      if (ents[i].name === "Workbook" || ents[i].name === "Book") wb = ents[i];
    if (!wb) throw new Error("noworkbook");
    let wbData;
    if (wb.size < miniCut) {
      let mf = readChain(miniFatStart, 0),
        miniFat = [];
      for (let i = 0; i + 4 <= mf.length; i += 4) miniFat.push(u32(mf, i));
      let root = ents[0],
        mini = readChain(root.start, root.size);
      let secs = chain(wb.start, miniFat),
        out = new Uint8Array(secs.length * miniSize);
      secs.forEach((s, i) =>
        out.set(mini.subarray(s * miniSize, s * miniSize + miniSize), i * miniSize),
      );
      wbData = out.subarray(0, wb.size);
    } else wbData = readChain(wb.start, wb.size);
    let recs = [],
      pos = 0;
    while (pos + 4 <= wbData.length) {
      let type = u16(wbData, pos),
        len = u16(wbData, pos + 2);
      recs.push({ type: type, start: pos + 4, len: len });
      pos += 4 + len;
    }
    let sst = [];
    for (let i = 0; i < recs.length; i++) {
      if (recs[i].type === 252) {
        let chunks = [wbData.subarray(recs[i].start, recs[i].start + recs[i].len)];
        for (let j = i + 1; j < recs.length && recs[j].type === 60; j++)
          chunks.push(wbData.subarray(recs[j].start, recs[j].start + recs[j].len));
        let ci = 0,
          cp = 0,
          rU8 = () => {
            while (ci < chunks.length && cp >= chunks[ci].length) (ci++, (cp = 0));
            return ci < chunks.length ? chunks[ci][cp++] : 0;
          },
          rU16 = () => {
            let a = rU8(),
              b = rU8();
            return a | (b << 8);
          },
          rU32 = () => {
            let a = rU16(),
              b = rU16();
            return (a | (b << 16)) >>> 0;
          };
        rU32();
        let unique = rU32();
        for (let k = 0; k < unique && ci < chunks.length; k++) {
          let cch = rU16(),
            grbit = rU8(),
            high = grbit & 1,
            rich = grbit & 8,
            ext = grbit & 4,
            rt = rich ? rU16() : 0,
            sz = ext ? rU32() : 0,
            s = "",
            left = cch;
          while (left > 0 && ci < chunks.length) {
            let avail = chunks[ci].length - cp;
            if (avail <= 0) {
              ci++;
              cp = 0;
              if (ci >= chunks.length) break;
              high = chunks[ci][cp] & 1;
              cp++;
              continue;
            }
            if (high) {
              let n = Math.min(left, avail >> 1);
              if (n <= 0) {
                ci++;
                cp = 0;
                if (ci < chunks.length) (high = chunks[ci][cp] & 1), cp++;
                continue;
              }
              for (let m = 0; m < n; m++) {
                s += String.fromCharCode(chunks[ci][cp] | (chunks[ci][cp + 1] << 8));
                cp += 2;
              }
              left -= n;
            } else {
              let n = Math.min(left, avail);
              for (let m = 0; m < n; m++) s += String.fromCharCode(chunks[ci][cp++]);
              left -= n;
            }
          }
          for (let m = 0; m < rt * 4 + sz; m++) rU8();
          sst.push(s);
        }
        break;
      }
    }
    let map = {},
      maxRow = -1;
    let put = (r, c, v) => {
      if (!map[r]) map[r] = {};
      map[r][c] = v;
      r > maxRow && (maxRow = r);
    };
    let rkVal = (rk) => {
      let n;
      if (rk & 2) n = rk >> 2;
      else {
        let b = new Uint8Array(8);
        (b[4] = (rk & 252) & 255), (b[5] = (rk >> 8) & 255), (b[6] = (rk >> 16) & 255), (b[7] = (rk >> 24) & 255);
        n = new DataView(b.buffer).getFloat64(0, true);
      }
      return rk & 1 ? n / 100 : n;
    };
    let sheet = -1;
    for (let i = 0; i < recs.length; i++) {
      let r = recs[i],
        s = r.start;
      if (r.type === 2057) {
        sheet = u16(wbData, s + 2) === 16 ? 1 : 0;
        continue;
      }
      if (sheet !== 1) continue;
      if (r.type === 10) break;
      if (r.type === 253) {
        let isst = u32(wbData, s + 6);
        put(u16(wbData, s), u16(wbData, s + 2), sst[isst] == null ? "" : sst[isst]);
      } else if (r.type === 515) {
        put(u16(wbData, s), u16(wbData, s + 2), String(f64(wbData, s + 6)));
      } else if (r.type === 638) {
        put(u16(wbData, s), u16(wbData, s + 2), String(rkVal(u32(wbData, s + 6))));
      } else if (r.type === 189) {
        let row = u16(wbData, s),
          c1 = u16(wbData, s + 2),
          last = u16(wbData, s + r.len - 2),
          p = s + 4;
        for (let c = c1; c <= last && p + 6 <= s + r.len - 2; c++, p += 6)
          put(row, c, String(rkVal(u32(wbData, p + 2))));
      } else if (r.type === 516) {
        let row = u16(wbData, s),
          col = u16(wbData, s + 2),
          cch = u16(wbData, s + 6),
          high = wbData[s + 8] & 1,
          p = s + 9,
          str = "";
        for (let m = 0; m < cch; m++) {
          if (high) (str += String.fromCharCode(u16(wbData, p))), (p += 2);
          else (str += String.fromCharCode(wbData[p])), p++;
        }
        put(row, col, str);
      } else if (r.type === 6) {
        let row = u16(wbData, s),
          col = u16(wbData, s + 2);
        if (u16(wbData, s + 12) !== 65535) put(row, col, String(f64(wbData, s + 6)));
      }
    }
    let rows = [];
    for (let r = 0; r <= maxRow; r++) {
      let src = map[r] || {},
        arr = [],
        mx = -1;
      Object.keys(src).forEach((k) => {
        Number(k) > mx && (mx = Number(k));
      });
      for (let c = 0; c <= mx; c++) arr.push(src[c] == null ? "" : src[c]);
      rows.push(arr);
    }
    return rows;
  }
  function sRound2(e) {
    let n = Number(e);
    return isNaN(n) ? 0 : Math.round(n * 100) / 100;
  }
  function sPack(e) {
    let n = Math.round(Number(e) || 0);
    return n > 0 ? n : 1;
  }
  function sLoose(e) {
    let n = Math.round(Number(e) || 0);
    return n > 0 ? n : 0;
  }
  function sStrips(e) {
    return sPack(e.pack) * (Math.max(0, Number(e.have) || 0)) + sLoose(e.loose);
  }
  function sAvail(e, unit) {
    let total = sStrips(e);
    return unit === "strip" ? total : Math.floor(total / sPack(e.pack));
  }
  function sLabel(e) {
    let p = Math.max(0, Number(e.have) || 0),
      l = sLoose(e.loose),
      k = sPack(e.pack),
      out = [];
    if (p > 0) out.push(`${p} علبة`);
    if (l > 0) out.push(`${l} شريط`);
    if (!out.length) out.push(k > 1 ? "0 علبة" : "0");
    return out.join(" و");
  }
  function sStripPrice(e) {
    if (typeof e.stripPrice == "number" && e.stripPrice >= 0) return sRound2(e.stripPrice);
    let k = sPack(e.pack),
      pr = Number(e.price);
    return isNaN(pr) ? 0 : sRound2(pr / k);
  }
  function sUnitPrice(e, unit) {
    return unit === "strip" ? sStripPrice(e) : sRound2(Number(e.price) || 0);
  }
  function sDayKey(ts) {
    let d = new Date(ts);
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }
  function sClock(ts) {
    let d = new Date(ts),
      h = d.getHours(),
      m = d.getMinutes();
    return `${h < 10 ? "0" + h : h}:${m < 10 ? "0" + m : m}`;
  }
  function Cn() {
    return (
      "it-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
    );
  }
  function be(e, t) {
    return (
      e.trim().replace(/\s+/g, " ").toLowerCase() ===
      t.trim().replace(/\s+/g, " ").toLowerCase()
    );
  }
  function En(e) {
    return typeof e.qty == "number" && e.qty > 1 ? Math.round(e.qty) : 1;
  }
  function Fs(e) {
    return e.section === "acc" ? "acc" : "meds";
  }
  function il(e) {
    return e.state === "needed" && Date.now() - e.at >= Bg;
  }
  function isLow(e) {
    return typeof e.have == "number" && e.have <= 0;
  }
  function orderAge(e) {
    return e.orderedAt > 0
      ? Math.max(0, Math.floor((Date.now() - e.orderedAt) / 864e5))
      : 0;
  }
  function orderAgeLabel(e) {
    let t = orderAge(e);
    return t <= 0 ? "اتطلب النهاردة" : `اتطلب من ${t} يوم`;
  }
  function isLateOrder(e) {
    return (
      e.state === "ordered" &&
      e.orderedAt > 0 &&
      Date.now() - e.orderedAt >= 10 * 864e5
    );
  }
  var CATALOGUE_TEXT = "اب ديت زيت للجسم 60 مل\nاب ديت كريم تفتيح 50 جم\nاباندروكير 2 قرص س ج\nابتاميل 1 كومفورت لبن 400 جرام\nابتاميل بريميوم بلاس ادفانس (1) لبن 400 جم\nابتاميل نيوتريبريم بريماتيور 400 جم\nابراتروبيوم 500 مجم 10 فيال\nابروفيل 150 مجم 28 قرص س ج\nابروفيل 300 مجم 28 قرص\nابسونا بانثينول 10% كريم مرطب للجلد 30 مل\nابل لايت 30 قرص س ج\nابى رايز فاتح شهية شرب 120 مل س ج\nابياموكس 400 مجم شراب 80 مل\nابياموكس 500 مجم كبسول سعر جديد\nابيتاكسول 0.5% نقط عين 5 مل\nابيتويـد 20 مجم اقراص\nابيجرييك مكمل غذائي شرب 100 مل\nابيجنت 20 مجم 3 امبول\nابيجنت 80 مجم 3 امبول\nابيجونال 75 مجم ( 1 ) امبول س ج\nابيدرا 300 وحدة -5 كارتج س ج\nابيدرا سولوستار 5 قلم س ج\nابيدكسون مرهم عين 5 جم س ج\nابيدكسون نقط عين 5 مل س ج\nابيدون شراب125 مجم س ج\nابيديرم كريم 50 جم سعر جديد\nابيرازول 20 مجم 14 كبسوله\nابيرازول 40 مجم 10 كبسوله\nابيروفاستين 10 مجم 14 قرص سعر جديد\nابيروفاستين 20 مجم 14 قرص سعر جديد\nابيريزين 10 مجم 10 قرص\nابيريزين شراب 60 مل س ج\nابيريزين نقط 10 مل\nابيزيثرو 200 مجم / 5 مل 15 مل\nابيزيثرو 200 مجم / 5 مل 30 مل س ج\nابيزيثرو 500 مجم 6 قرص\nابيسوبت قطرة عين 5 ملليتر س ج\nابيسيفين 1 جم وريد 1 فيال\nابيسيفين 2 جم وريد 1 فيال\nابيسيفين 5و جم عضل 1 فيال\nابيفاسى 5000 وحده ( 1 ) امبول س ج\nابيفورتيل 30 كبسوله س ج\nابيفيناك 100 مجم لبوس 5 قمع\nابيفيناك 100 مجم ممتد المفعول10 قرص س ج\nابيفيناك 12.5 مجم لبوس 5 قمع س ج\nابيفيناك 25 مجم 5 اقماع\nابيفيناك 50 مجم لبوس 5 قمع\nابيفيناك 75 مجم 3 امبول س ج\nابيفيناك نقط عين 5 مل س.ج\nابيفينكول مرهم عين 5 جم س ج\nابيكافيت 10 مجم 3 امبول\nابيكساتراك 2.5 مجم 30 قرص س ج\nابيكسيدون 0.5مجم 30 قرص س.ج\nابيكسيدون 1 مجم 20 قرص س.ج\nابيكسيدون 2 مجم 20قرص س.ج\nابيكسيدون 3 مجم 30 قرص س.ج\nابيكسيدون 4 مجم 30 قرص س.ج\nابيكسيدون شراب 100مل س.ج\nابيكوبريد 20 مجم 20 قرص س ج\nابيكوبريد 5 مجم 30 قرص س ج\nابيكوتيل 20 مجم 10 قرص س ج\nابيكوتيل لبوس 5 قمع س ج\nابيكوجيل شرب 180 مل سعر جديد\nابيكوسيللين 500 مجم 16 كبسوله س ج\nابيكوفلوسين 200 مجم 10 قرص\nابيكوفيللين شراب 125 مل س ج\nابيكومب كريم موضعي 15 جم س ج\nابيلات ريتارد 20 كبسول س ج\nابيلات 10 مجم 30 كبسوله سعر جديد\nابيليفاي 10 مجم 10 قرص س جديد\nابيليفاي 15 مجم 10 قرص\nابيليفاي 5 مجم 10 قرص س قديم\nابيليفاي مانتينا 400 مجم 1 سرنجة\nابيماج فوار 12 كيس س ج\nابيمول 500 مجم 20 قرص س ج\nابيمول اكسترا اقراص س ج\nابيميرا فلو 75 مجم 10 كبسوله س ج\nابينور 400 مجم 14 قرص س ج\nاتاكاند 16 مجم 14 قرص س.ج\nاتاكاند 4 مجم 14 قرص س.ج\nاتاكاند 8 مجم 14 قرص س ج\nاتاكاند بلاس 12.5/16 مجم 14 قرص س ج\nاتاكاند بلس 25/32 مجم 14 قرص س ج\nاترابكس 100 مجم 15 كبسولة س ج\nاترابكس100 مجم 4 كبسوله س ج\nاترافنجكس 100 مجم 15 كبسولة س ج\nاتراكتا اكوا كريم100 جرام\nاتراكتا اكوا ليب بالم 10 جرام\nاتراكتا اوتوكير كريم 200 جرام\nاتراكتا داندر اوف شامبو للشعر 250مل\nاتراكتا داندر اوف ماسك للشعر 100جم س ج\nاتراكتا رى فورس 12 امبول للشعر س ج\nاتراكتا رى فورس سيرم للشعر 200مل\nاتراكس 20 قرص\nاترانوكس 5 كبسولة س ج\nاتروزومب 80/10 مجم 30 قرص س ج\nاتروزيمب 10/10 مجم 30 قرص سعر جديد\nاتروزيمب 20/10 مجم 30 قرص س ج\nاتروزيمب 40/10 مجم 30 قرص س جديد\nاتروفنت 250 مجم 20 امبول س ق\nاتروفنت500 مجم 20 امبوله سعر جديد\nاتش فيتامين أ نقط بالفم 15 مل\nاتكوجليفلوزين 10 مجم 30 قرص\nاتكوجليفلوزين 25 مجم 30 قرص\nاتكوفيلداميت 50 / 1000 مجم 30 قرص\nاتكوكوكسيب 90 مجم 30 قرص\nاتلا دى كا نقط للاطفال بالفم 15 مل\nاتلاتكس كريم 50 جم\nاتلاكير 20 قرص\nاتور 10 مجم 7 قرص س ج\nاتور 20 مجم 10 قرص س.ج\nاتور 40 مجم 10قرص س.ج\nاتور 80 مجم 10 قرص\nاتورستات 10مجم 14 قرص س ج\nاتورستات 20 مجم 14 قرص\nاتورستات 40 مجم 14 قرص س ج\nاتورستات 80 مجم 10 قرص سعر جديد\nاتوريزا 10 / 80 مجم 28 قرص س جديد\nاتوريزا 10 /10 مجم 28 قرص س جديد\nاتوريزا 10 /40 مجم 28 قرص سعر جديد\nاتوكوكسام 60 مجم 21 قرص\nاتوكوكسام 90 مجم 21 قرص\nاتوموكس ابيكس 10 مجم 30 كبسولة\nاتوموكس ابيكس 18 مجم 30 قرص س جديد\nاتوموكس ابيكس 25 مجم 30كبسوله س ج\nاتوموكس ايبكس 40 مجم 30 كبسولة س ج\nاتوموكس ايبكس 60 مجم كبسول\nاتوموكسابكس 4 مجم شراب 100 مل س ج\nاتيكا ثيرمال ووتر للبشرة 150 مل\nاتيكا سيكا تونر للبشرة 150 مل\nاتيكا سيكا سبراى للبشرة 150 مل\nاتيكا سيكا سيرم للبشرة 30 مل\nاتيكا سيكا كريم مرطب للبشرة 50 مل\nاتيكا سيكا كلينسر 200 مل\nاتيكا ماتيكا توبكال جل للبشرة 30 مل\nاتيكا ماتيكا تونر للبشرة 150 مل\nاتيكا ماتيكا سيرم للبشرة 30 مل\nاتيكا هيدرا تونر للبشرة 150 مل\nاتيكا هيدرا سيرم للبشرة 30 مل\nاتيكا هيدرا كلينسر 200 مل\nاتيكا هيدراكت لوشن مرطب للبشرة 50 مل\nاتيكما 194 مجم 12 قرص\nاتينو 50 مجم 20 قرص س ج\nاتينو سى 25/50 مجم 20 قرص س ج\nاجار نقط 15 مل\nاجارستين نقط 15 مل\nاجركس 75 مجم 60 قرص س ج\nاجنكاستون 30 كبسول س ج\nاجيا انتى ايجين سيرم للبشرة 30 مل\nاجيا ريتينول سيرم للبشرة 30 مل\nاجيا كافيار سيرم 30 مل\nاجيا كافيين سيرم للبشرة 30 مل\nاجيا كوكيو 10 كريم للبشرة 40 جم\nاجيا كولاجين سيرم للبشرة 30 مل\nاجيا مارين كولاجين 60 كبسولة\nاجيا نيو هير بلس جل للشعر 150 مل\nاجيا نيو هير ستيلنج جل للشعر 150 مل\nاجيا نيو هير ستيلنج كريم للشعر 150 مل\nاجيا هيالورونيك اسيد سيرم 30 مل\nاجيا هيالورونيك اسيد كريم 40 مل\nاجيولاكس 12 كيس س ج\nادبورت 1 مجم 100 كبسوله\nادرينالين ايجي فارما 1 مجم/1 مل 100 امبول\nادرينوكورتين 1 امبول 1 مل\nادفانس صابون منظف للجلد 100 جم\nادفانكريب 400 مجم 5قرص س ج\nادول 24 قرص سعر جديد\nادول اكسترا 24 قرص س ج\nادويبرازول 10 مجم 30 قرص\nادويبرازول 30 مجم 30 قرص\nادويتين 30 مجم 30 كبسوله س ج\nادويتين 60 مجم 30 كبسوله س ج\nادويستادين 5 مجم 30 قرص\nادويستادين 7.5 مجم 30 قرص\nادويفلام 12.5 مجم 5 لبوسة س.ج\nادويفلام 25 مج -5 لبوس\nادويفلام 50 مجم 20 كبسوله س ج\nادويفلام 50 مجم فوار 10 كيس س ج\nادويفلام 6 امبولة س.ج\nادويفلام 75 مجم 5 اقماع س ج\nادويفلام ايملجل 50 جم\nادويفلوكساسين 400 مجم 7 اقراص\nادويموف جيل 50 جرام\nاديلوكس قطرة للعين 5 مل\nاديمكس امبول\nاديمكس20 قرص سعر جديد\nار اكس مساج جل 100 جم\nار اكس مساج جل 50 جم س ج\nار اكس مساج سبراى\nار اكس مساج كريم 100 جم\nار اكس مساج كريم 50 جم س ج\nار اند ار رويال 30 كيس\nارباتج شراب 100 مل\nارباتج 200 مجم 30 قرص\nارتوفيناك محلول للعين 5 مل\nارتيسوي 30 قرص\nارتيكافول 75 مجم 3 أمبول\nارتيكسيبان 2.5 مجم 30قرص س ج\nارتيكسيبان 5 مجم 30 قرص س ج\nارث فرى20 مجم 30 قرص\nارثروهولد 400 مجم 30 كبسولة\nارثروهولد بلس 14 كيس س ج\nارثوجو 30قرص\nارثينور -10 كبسول س ج\nارجكتا 1000 مجم ( ال ارجنين ) 60 قرص\nارجنت بلاس كريم مساج 50 جم\nارجنت مساج كريم 50 جم\nارجنتو بروفيت صن اسكرين لوشن 1+1 120 مل\nارجنتو بروفيت صن اسكرين لوشن 1+1 60 مل\nارجنتو بروفيت صن سكرين جيل 100 مل عرض 1+1\nارجنتو بروفيت صن سكرين جيل 60 مل عرض 1+1\nارجنتو كريم الليلى 60جم عرض 1+1\nارجنتو كريم لمحيط العين 30جم عرض 1+1\nارجنتو كلير تونير 200 ملى 1+1\nارجنتو كليرغسول للوجه 200 مل عرض1+1\nارجينافكت 1 مجم / 1 مل شرب 120 مل\nارجينافكت 10 مجم 20 قرص س ج\nارجينافكت 5 مجم 20 قرص سعر جديد\nاردوكسيماج 40 مجم 14 قرص\nاركوكسيا 120 مجم 7 قرص س ج\nاركوكسيا 60 مجم 14 قرص س ج\nارموريفا مكمل غذائى 60 قطعة\nارمويك 50 مجم 20 قرص س ج\nارومازين 25 مجم 30 قرص س ج\nارومالوك 2.5 مجم 30 قرص\nاروميجا مساج جيل 60 جم\nارياس 5 مجم 20 قرص لا يرد\nاريببركس 10 مجم 30 قرص\nاريببركس 30 مجم 30 قرص س ج\nاريبيبرازول 10 مجم 20 قرص\nاريبيبرازول 15 مجم 20 قرص س ج\nاريبيبرازول 20 مجم 20 قرص س ج\nاريبيبرازول 30 مجم 30قرص جديد\nاريبيبرازول 5 مجم 30 قرص\nاريبيبرازول شرب\nاريبيبركس 15 مجم 20 قرص\nاريبيبركس 20 مجم 20 قرص\nاريثركس 200 مجم 20 قرص س جديد\nاريسبت 5 مجم 7 قرص سعر جديد\nاريسبت 10 مجم 14 قرص سعر جديد\nاريسبت 5 مجم 14 قرص سعر جديد\nاريك 100 مجم 12 قرص س ج\nاريكتاليس 20 مجم4قرصص\nاريكتاليس 5 مجم 30 قرص س ج\nاريكتاماكس 20 مجم 4 قرص\nاريميديكس 1 مجم 28 قرص\nازاثيوبرين 100 مجم ايفا 30 قرص س ج\nازاثيوبرين 25 مجم ايفا 30 قرص س ج\nازاثيوبرين 50 مجم ايفا 30 قرص\nازاثيوبرين 75 مجم ايفا 30 قرص\nازادرم كريم 30 جرام س ج\nازارجا نقط عين 5 مل س ج\nازاستاتين 10/10 مجم 30 قرص\nازاستاتين 20/10 مجم 30 قرص\nازاستاتين 40/10 مجم 30 قرص\nازجوفانس 40مجم 7 كبسول س ج\nازجوفلوكس 400 مجم 10 قرص\nازجوكلانتس قطرة 5 مل\nازروليد 500 مجم 3 قرص س ج\nازروليد 500 مجم 6قرص س ج\nازروليد 600 مجم شراب 15 مل\nازماتك 20 مجم 7 كبسول س ج\nازماتك 40 مجم 28 كبسوله سعر جديد\nازمازون سبراى للشعر 60 مل\nازمازون كريم للشعر 30 جم\nازماكاست 10 مجم 30 قرص س ج\nازماكاست 5 مجم 30 قرص س ج\nازمالير 10 مجم 10قرص\nازمالير 5مجم10قرص\nازموراب 40 مجم 14 كبسولة سعر جديد\nازموراب 40 مجم 7 كيس\nازهى رول اون ديب احمر 50مل عرض2ق\nازهى رول اون سكرت ازرق 50مل عرض2ق\nازهى كريم لتفتيح البشرة 60جم عرض 1+1\nازهى لوشن تفتيح للبشرة 100 مل عرض 1+1\nازهي ديودرانت رول اون اصفر 60مل عرض2ق\nازهي ديودرانت رول اون مووف 60مل عرض2ق\nازهي بادى اسبلاش سي بريز برتقالي\nازهي بادى اسبلاش سيكريت ازرق\nازهي بادى اسبلاش عود اصفر\nازهي بادى اسبلاش فلوري سينت اخضر\nازهي بيلينج سوليوشن 30 ملى\nازهي رول اون سي بريز 60مل عرض2ق\nازهي رول اون فلورال اخضر 60مل عرض2ق\nازهي فاونديشن 02 مط 30 ملى8267\nازهي فاونديشن 01 مط 30 ملى8250\nازهي كونسيلر 01 مط 12مل8274\nازهي كونسيلر 02 مط 15 ملى8281\nازهي ميسيلار ووتر 200 ملى 1+1\nازوتك ديكس مساج كريم 100 جم\nازوتك ميكس مساج جيل 100 جم\nازوتك ميكس مساج سبراي 100 جم\nازوهارمونى 20 كبسولة\nازى ونس 250 مجم 6 كبسول\nازيباكتوسين 500 مجم 3 قرص\nازيثروماش 500 مجم 3 قرص\nازيثرومايسين 500 مجم 3 قرص اى يو جى\nازيثرومايسين 500 مجم 6 قرص اى يو جى\nازيلاست بلاس سبراى 25 مل س ج\nاس 26 جولد ايه ار 400 جم\nاس بى ميكس سويت بوتيتو بودره 200 جم\nاس في ار امبول سيرم بي 3 هيدرا 30مل937\nاس في ار امبول سيرم فيتامين اى 30مل 089\nاس في ار امبول سيرم فيتامين سي 30مل401\nاس في ار رول اون سبيرال 50مل993\nاس في ار سيباكلار جيل موسانت200مل396\nاس في ار سيباكلار هيدرا 40مل594\nاس في ار سيبيا ميكرو بييل 150مل\nاس في ار صن سكرين اوبتيكال بلور 50مل597\nاس في ار صن سكرين فلويد 50مل729\nاس في ار غسول لافانت توبياليز200مل 880\nاس في ار كريم توبياليز الترا 200مل436\nاس في ار ليب بالم سيكافيت 10جم255\nاس في ار ماسكارا للعيون الحساسة 9مل828\nاس في ار هاند كريم توبياليز 50مل981\nاسباتريند 3 مجم 10 اكياس\nاسبروتكت 100 مجم 60 قرص\nاسبريكارلو 81 مجم 30 قرص مضغ\nاسبرين بروتكت 100 مجم 30 قرص س ج\nاسبرين كيميفارم 30 قرص مضغ س ج\nاسبوسيد 75 مجم 30 قرص\nاسبوسيد75مجم مضغ(اطفال)30قرص س ج\nاسترافيل اورونا بخاخ للانف اسبراي 75مل311\nاسترافيل دوفيرون سفن اي كونتور 30مل 373\nاسترافيل دوفيرون سفن كريم بانثينول 30جم\nاسترافيل دوفيرون سيرم جولد 30مل304\nاسترافيل دوفيرون سيرم هيالورونيك اسيد 30مل 328\nاسترافيل دوفيرون فيشيال كلينسر200مل380\nاسترامارك تنظيم حمل 21 قرص\nاستوهالت 40 مجم 14 كبسولة(س.ج)\nاستيروماب 20 مجم 30 قرص\nاستيروماب10مجم30قرص س ج\nاستيكان 20 مجم 14 قرص س ج\nاستيل سستايين 200 مجم 10 كيس س ج\nاستيل سستايين 600 مجم 10 اكياس س ج\nاستين 10 مجم 20قرص س ج\nاستين 20 مجم 20 قرص س ج\nاستيونيل 20 مجم سرنجة 2 مل\nاسكوربيك اسيد نقط بالفم 15مل\nاسماتروبيم محلول 500 مجم /2مل 20 جرعه\nاسيتابرام 20 مجم 20 قرص سعر جديد\nاسيكلوفير 400 مجم 35 قرص\nاسيكلوفير 800 مجم 35 قرص س ج\nاسيكلوفير كريم جلد 10 جم س ج\nاسينا بى كومبليكس 30 قرص تحت اللسان\nاشواجاندا دولز 30 قرص س ج\nافارا 20 مجم 30 قرص س ج\nافازير قطرة معقمة للعين 10 مل س جديد\nافازير مرهم عين 5 جم س ج\nافاميس 27.5 مكجم 120 جرعة بخاخ\nافاندرويكس شراب 120 مل\nافروميد 30 كبسول س ج\nافنتو تاتش كريم مرطب 50 جم\nافنيو بيوراماسا وايتنج كريم 75 جم\nافنيو هير شامبو 250 ملى س ج\nافنيو هير لوشن 120 ملى\nافوبينو 10 كبسولة\nافودارت 5. مجم 30 كبسوله س ج\nافوريند 30 قرص\nافوصويا 30 كبسولة س.ج\nافيتركس جل 100 مل سعر جديد\nافيروبايوز 642.9 مجم شرب 75 مل س ج\nافيروثيازيد 12.5/5/40 مجم 30 قرص س ج\nافيروثيازيد 40/12.5/10 مجم 30 قرص\nافيروثيازيد 20/12.5/5/ مجم 30 قرص\nافيروكوكسيب 90 مجم 20 قرص\nافيفافاسك 160/10مجم 28قرص س ج\nافيفافاسك 160/5مجم 28 قرص سعر جديدد\nافيكسور 75 اكس ار 14 قرص س ج\nافيكسور اكس ار 150 مجم 14 قرص س ج\nافيميو نقط عين 10مل س.ج\nافين كلينسين جيل 400 مل\nافين اس بى اف50 تينتد فلويد 50 مل\nافين انفيزبل ليت لوشن 100مل\nافين سيرم فيتامين اكتيف سي جي 30مل477\nافين سيكالفيت + كريم 40 مل\nافين سيكاليفت ليب بالم 12مل\nافين سيكاليفت هاند كريم 100 مل\nافين كلينانس كلينسينج جيل 200 مل\nافين كلينانس ميسيلار 400 مل\nافين كولد كريم 100 مل\nافين كولد هاند كريم 50 مل\nافين كيدز (+50 ) سبراى 200 مل\nافين ليب ستيك كريم 4جم\nافين هيالورون اكتيف بي 3 كريم العين 15مل\nاكانزا اسبراى 15 مللى\nاكترابيد بنفل 5 خرطوشه س ج\nاكتوزنك 20 كبسوله س ج\nاكتوس 15 مجم 30 قرص س ج\nاكتوس 30 مجم 30 قرص س ج\nاكتوفنت بلس شراب س ج\nاكتوفنت سى ار 4 مجم 20 قرص س ح\nاكتوكونفال 100 مجم 30 قرص\nاكتوماكس سبراى 500 مل\nاكتوميثرين 5 % غسول س ج\nاكتى فوليك 30 قرص س جديد\nاكتي كولا ادفانس 10 كيس س ج\nاكتي كولا سى 10 كيس س ج\nاكتي كولا سي 30 كيس س ج\nاكتيف اوميجا 3 + جنكو 60 كبسوله\nاكتيف ديافيت 30 قرص\nاكتيف كولاجين 1000 علبة 30 قرص\nاكتيف مان 60 قرص\nاكتيفاست 50 مجم 30 قرص س ج\nاكتيفاست فوار30 كيس س ج\nاكتيمار 30 كبسوله س ج\nاكتين بلاس 30 كيس\nاكتينون 2 مجم 30 قرص س ج\nاكرتين 25و % كريم 30 جم\nاكرتين 5و % كريم 30 جم س ج\nاكسارونت 2.5 مجم 30 قرص س ج\nاكسارونت 5 مجم 30 قرص س ج\nاكساريتك 10مجم 30قرص س.جديد\nاكساريتك 20 مجم 30 قرص سعر جديد\nاكساميد 100 مجم 20 قرص س ج\nاكساميد 20 مجم اقراص س ج\nاكساميد 5مجم 30 قرص س ج\nاكساميد10مجم اقراص س.ج\nاكسبينتك بي ام 20 كبسوله\nاكسترا شاين صابونة لحب الشباب 100 جم\nاكسترا كريم 50 جم س ج\nاكستراكين 20 كبسولة\nاكستروما فورت جل 25 جم صغير سعر جديد\nاكستروما فورت جيل 40جم كبير\nاكستروما كريم 25 مجم س ج\nاكستنشن 150 مجم 28 قرص س ج\nاكستنشن 150 مجم بلس 28 قرص س ج\nاكستنشن 300 مجم 28 قرص س ج\nاكستنشن بلس 300 مجم 28 قرص س ج\nاكسجيفا 120 مجم 1 فيال س ج\nاكسفورج 160/10 مجم 14قرص س ج\nاكسفورج 5 / 160 مجم 14 قرص\nاكسفورج اتش سي تي 5/160/12.5 مجم س ج\nاكسومايلين 600 مجم 30 قرص\nاكسيدوجاست 40 مجم 20 كبسولة سعر جديد\nاكسيوم ميلاتونين 3 مجم 30 قرص\nاكسيوم ميلاتونين 5 مجم 30 قرص\nاكسيوم ميلاتونين بلس 30 قرص\nاكماسونيد 9 مجم 10 اقراص\nاكنو صابون 80 جم\nاكنى اكت جل لحب الشباب 15جم\nاكنى ستوب كريم 30جم 375\nاكنى ستوب لوسيون 200 مل س ج\nاكنى فيرا صابونه\nاكني ستوب صابونه 70جم 333\nاكنيسكيف جل لحب الشباب 30 جم س جديد\nاكنيلوفيكس 20 مجم 20 كبسولة\nاكوا ايسى مساج جل 100 ملى\nاكوا بلس شراب 100مل س ج\nاكوا جريب ان شراب 60 مل\nاكوا سكن سيرم للبشرة 30 مل\nاكوا كوللو شراب 120 مل\nاكوابير نقط بالفم 30 مل\nاكواكير جل 50 جم س ج\nال ارجينين 1000 مجم ( فيزيو ) 30 قرص\nال ارجينين 1000 مجم 60 قرص ميباكو\nال اى سى ايرن نقط 60 مل\nال سى بلس نقط 10مل س ج\nال كارنتين 20 كبسوله ميباكو س جديد\nال كارنتين امبول س ج\nال كارنتين بلس 20 قرص س ج\nال كارنتين شراب 30 مل س جديد\nال كارنيتين 750 مجم 30 قرص (مارفيل)\nالابوم 20 قرص\nالاربيك 20 مجم 20 قرص س ج\nالافليك يدعم صحه الاعصاب 20 قرص\nالبادوفا كالسيوم 30 قرص\nالبافيت شراب حديد 60 مل س ج\nالبافيت فيتامينات ومعادن و اناناس شرب 60مل س ج\nالبالوران 120 مجم 30 قرص\nالبالوران 20 مجم 30 قرص\nالبالوران 40 مجم 30 قرص\nالبالوران 60 مجم 30 قرص\nالبالوران 80 مجم 30 قرص\nالباليرج شراب 100 مل س ج\nالبندازول اقراص\nالبندازول شراب 30ملى س جديد\nالبوثيل لبوس سعر جديد\nالبينج كريم تفتيح 60 جم\nالبيوستكس 16 مجم 30 قرص\nالبيوستكس 8 مجم 30قرص\nالبيوستكس دى 12.5/16مجم 30قرص\nالبيوستكس دى 12.5/32مجم 30قرص\nالتراسولف شراب 120 مل س ج\nالتراسيبرو 1جم 5اقراص س ج\nالترافيت كريم لتشققات الكعبين 50جم\nالتراكيين جيل 30جم سعر جديد\nالترانيل 20 كبسولة سعر جديد\nالتراهيموميدين كريم 30 جم\nالتيازيم 60 مجم 40 قرص س ج\nالجيزال كريم 40 جم سعر جديد\nالدوميت 250 مجم30 قرص سعر جديد\nالزميندا 10 مجم 21 قرص س جديد\nالزميندا 5 مجم 14 قرص س ج\nالزميندا /20 مجم 21 قرص س ج\nالزميندا نقط بالفم 10 مجم/جرام 20مل\nالزنتال 6 قرص س ج\nالزنتال شراب 20 مل س ج\nالزيبيزيل 10 مجم 14 قرص\nالزيكسا 10مجم 30قرص\nالستيك 40 مجم 20 قرص سعر جديد\nالسوريست 100 مجم 30 قرص\nالسيزول 30 مجم 20 كبسوله\nالسيزول 60 مجم 20 كبسوله س ج\nالفا اوميجا 3 ( 100 قرص ) س ج\nالفا اوميجا 3 ( 60 قرص ) س ج\nالفا اوميجا 369 ( 100 كبسوله )\nالفا بي كومبلكس 100 قرص س ج\nالفا زنك جلوكونيت 50مجم 100قرص\nالفا فيتامين دي 5000 ( 100 قرص ) س ج\nالفا فيتامين سي1000 مجم 100قرص\nالفا كسيل جلوكوزامين 60 كبسوله س ج\nالفا كوللاجين سي 60 كبسوله س ج\nالفا ماش30 كبسوله\nالفا ماغنسيوم جلايسينيت 60قرص\nالفا مالتى رجال 100 قرص\nالفا مالتى سيدات 100 قرص\nالفابرنزيما معلق للعين 5 مللى\nالفابونيد 1 ميكروجرام 10 امبول\nالفابونيد 2 ميكروجرام 10 امبول\nالفاثرومب 5 ميكروجرام 20 قرص\nالفاديب 30 قرص\nالفافيم 300 مجم 20 كبسوله\nالفافيم 600 مجم 20 كبسوله س ج\nالفافين 600 مجم 20 قرص س ج\nالفاكارينو نقط بالفم10 مل س جديد\nالفاكالسيدول نقط 10 مل سعر جديد\nالفاكالسيدول نقط 20 مل سعر جديد\nالفاكلينداميسين2مل/300مجم 5أمبول سعر جديد\nالفاكلينداميسين4مل/600مجم5أمبول\nالفاكيموتريبسن فيال 5مجم 3مل\nالفانوفا 15و0% قطرة عين 5مل س ج\nالفانوفا بلس قطرة معقمة 5 ملى س ج\nالفنترن 30 قرص 3 شريط س ج\nالفيدنج 5 امبول للشعر\nالفيدنج سبراي 120 مل س ج\nالفيدنج كريم للشعر العادى 120 جم\nالفيدنج كريم للشعر الكيرلى 120 جم\nالفيرين سبازم 24 كبسوله س ج\nالفيولين ب شراب 100مل\nالكابرس 5 مجم 20 قرص\nالكابرس تريو 10/320/25 مجم 14 قرص\nالكابرس تريو 12.5/160/5 مجم 14 قرص\nالكابرس تريو 25/160/5 مجم 14 قرص\nالكابرس10 مجم 30 قرص س ج\nالكابريد 50 مجم 30 قرص س.ج\nالكافتابرو نقط عين 3مل س.ج\nالكانازول 150 مجم 2 كبسولة\nاللير 120 مل شراب س جديد\nاللير 5 مجم 20 قرص س.ج\nالليربان اس ار 2 مجم 20 قرص س ج\nالليربان شراب 100 مل س ج\nالليرجيكس كافين 20 قرص\nالليرجيكس كريم 20 جم\nالوبانثين لوسيون 190 مل\nالومير كريم تفتيح للبشرة 50 جم\nالومير كريم جيل لحب الشباب 50 جم\nالومير كلينسر جل 200 مل\nاليا جل 60جرام\nاليجا كريم تفتيح 60 جم س ج\nاليجو شامبو ضد القشره 150مل\nاليجون افتر صن 200مل جيل\nاليجون الوفيرا بيل اوف فشيال ماسك 125 مل\nاليجون انتي داندروف لوشن 150 مل\nاليجون انتي هير لوس 15 فيال 3 مل\nاليجون انتي هير لوس شامبو 200مل\nاليجون اويلى سكين اكنى كريم 50مل\nاليجون اويلي سكين جل 150جم\nاليجون اويلي سكين صابون 100جم\nاليجون اويلي سكين كلينسر 200 مل\nاليجون اي كونتور سيرم 30 مل\nاليجون بوست ليزر كريم 75جم\nاليجون بي فاس سبراي 200مل لوشن\nاليجون بيبي اويل 100مل 244\nاليجون بيبي سوزنج كريم 75جم 115\nاليجون بيبي شامبو قشرة 200مل016\nاليجون بيبي شامبو&باث 250مل757\nاليجون بيبي صن سكرين كريم 50جم764\nاليجون بيبي كريم قشرة 75مل 030\nاليجون بيبي كولونيا كولاجين بينك100مل 220\nاليجون بيبي لوشن 220مل 733\nاليجون تان اويل 200مل لوشن\nاليجون دراي سكين كلينسر 150 مل\nاليجون رول اون اورينتال بنى 50 جم\nاليجون رول اون بدون رائحة 50 جم\nاليجون رول اون شامبيون رجالي 50 جم\nاليجون رول اون ميد نايت بينك50 جم\nاليجون سيرم فيتامين سي 50مل405\nاليجون سيرم كولاجين 50مل221\nاليجون سيرم للشعر 50 مل306\nاليجون سيكا كريم 75جم\nاليجون شامبو للقشرة 120 مل\nاليجون صن سكرين اس بي اف 50 جل 75 مل\nاليجون صن سكرين بريمير 50اس بي اف 50جم\nاليجون صن سكرين داى +50كريم 75 مل\nاليجون غسول سيكا 200مل 894\nاليجون غسول فوم سيكا للمناطق الحساسة200مل337\nاليجون غسول فيميني للمناطق الحساسة جيل200مل\nاليجون فاونديشن -ساند 30 جم\nاليجون فاونديشن -فير 30 جم\nاليجون فشيال مويسترايزينج جيل 75 مل اخضر\nاليجون فشيال مويسترايزينج كريم 75 مل ازرق\nاليجون فوت كريم 75مل\nاليجون فيشيال تونر 200مل\nاليجون لوشن سيكا 200مل 863\nاليجون هاند &نيل كريم 75مل\nاليجون هير سبراي لوشن 150 مل\nاليجون هير كونديشينر 200مل\nاليجون هير ماسك 200 مل\nاليجون وايتنج بادي ميلك 200 مل\nاليجون وايتنج كريم 50مل س ج\nاليجون وايتينج كلينسر 200 مل\nاليجون يوريا بادي ووش 500مل900\nاليجون يوريا كريم 200 جم\nاليجون يوريا كريم 500مل بامب\nاليرتام 180 اقراص س ج\nاليرتام120 مجم اقراص س ج\nاليرجوليبر 10مجم 20قرص سعر جديد\nاليرجوليبر شراب 120مل\nاليرجيكازون بخاخ 140 جرعة س ج\nاليرديب سبراى للأنف 60 مل\nاليرزون كريم 25 جم س ج\nاليرفين 180 مجم 20 قرص سعر جديد\nاليريد 3 شريط 30 قرص\nاليفا 30 قرص\nاليفيا نقط 15 مل\nاليكا ام كريم 30 جم سعر جديد\nاليكاسال مرهم 30 جم كبير\nاليكسو بيورا 6 شراب 80 مل\nاليكسوجيرم 10 فيال\nاليكسولايت اناناس شرب 360 مل س ج\nاليكسولايت برتقال 360 مل س ج\nاليكسولايت فراوله شرب 360 مل س ج\nاليكسولايت موز شرب 360 مل س ج\nاليمبوسيس 2.5 مجم 30 كبسول\nاليمبوسيس 5 مجم 30 كبسول\nالينجاك 20 كبسولة\nام اس ام 1000 مجم 30 قرص\nام اكس 1 مجم/ مل 3 أمبول\nام اكس 10 قرص\nاماجلوست2/30مجم 30قرص س جديد\nاماجلوست4/30مجم 30قرص سعر جديد\nاماريل 1 مجم 30 قرص س ج\nاماريل 2 مجم 3 شريط س ج\nاماريل 3 مجم 30 قرص س ج\nاماريل 4 مجم 30 قرص س ج\nاماريل ام 2 مجم 30 قرص س ج\nامبابيجول ديو 5/10 مجم 30 قرص\nامبابيجول ديو 5/25 مجم 30 قرص\nامباجليفورم 1000/12.5 مجم 30 قرص س ج\nامباجليفورم 500/12.5 مجم 30 قرص\nامباجليفورم ممتد المفعول 1000/10 مجم 30 قرص س ج\nامباكيرل 5/10 مجم 30 قرص\nامباكيرل 5/25 مجم 30 قرص\nامباكيرل تريو 1000/2.5/12.5 مجم 30 قرص\nامباكيرل تريو 1000/5/25 مجم 30 قرص\nامبروبرو 20 مجم 20 قرص استحلاب نعناع\nامبلس ليس شراب 120 مل\nامبوفير حديد 100 مجم / 5 مل 5 امبول\nامبيزيم ج 30 قرص سعر جديد\nامريزول شراب 120 مل س ج\nامريزول 250 مجم 20 قرص\nامريزول 500 مجم 20 قرص س ج\nامريزول محلول وريدى 100 مل س ج\nاملوديبين 5 مجم 3 شريط 30 قرص س ق\nاملوديبين10 مجم 20 قرص س ج\nاملوسازايد 5/12.5/40 مجم 30 قرص س ج\nاملوسازيد 10/25/40 مجم 30 قرص س ج\nاموسار 100 مجم 30 قرص\nاموسارفورت 25/100 مجم 30قرص\nاموسريبرال بلاس 30 قرص س جديد\nاميبابين 6 مجم 30 قرص س ج\nاميبازول 2 قرص س ج\nاميبرامين 25 مجم 50 قرص س ج\nاميبروستون 8 ميكروجرام 20 كبسولة\nاميبريد 200 مجم 30قرص س ج\nاميبريد 400 مجم 20 قرص س ج\nاميبريد 50 مجم 20 قرص س ج\nاميتركس 20 قرصص 2 شريط\nاميتريبتين 50 مجم 30 قرص\nاميجران ادكو30 قرص س.ج\nاميجراويست 5و2 مجم 4 قرص سعر جديد\nاميجليسبير 500 مجم 30 قرص س ج\nاميكاسين سبراى 100 مل س ج\nاميلاميسك 20 قرص\nاميلو 5 مجم 30 قرص س ج\nامينوسبيرت بنكهة البرتقال 20 كيس\nامينوليبان محلول 500 مل 1 ق\nاميوتركسات 10 مجم 10 قرص س ج\nاميوتركسات 15 مجم 10 قرص س ج\nاميوتركسات 5 مجم 10 قرص س ج\nاميوتركسات 7.5 مجم 10 قرص\nاميوتريكسات 2.5 مجم 10 قرص\nاميوتونكس شراب 60 مل\nاميوجارد 14 كيس سعر جديد\nاميوجارد 7 كيس سعر جديد\nاميوفاى فيتامين اوميجا 3 100مل شراب\nاميولانت 20 كبسوله س ج\nاميولانت بلس اقراص س ج\nاميولانت شراب س ج\nان اند اوت زيت شعر 120 مل\nان اند اوت شاور جيل مضاد للبكتريا 200مل\nان بلوكي صابونه فحم 80 جرام س ج\nان بي بلس 50 جم كريم س ج\nاناريدنسى اس بى اف 50+ سبراى للشعر 120 مل\nاناريدنسى بديل زيت للشعر 220 مل\nاناريدنسى شامبو لتساقط الشعر 250 مل\nاناريدنسى لوشن للشعر 120 مل\nاناريدنسى ماسك للشعر 300 مل\nاناسترازول ساندوز 1 مجم 30 قرص\nاناسيليوم اناناس للتخسيس 14 كيس\nاناسيليوم اناناس للتخسيس 30 كيس\nانافرانيل 75 مجم 20 قرص س ج\nاناللرج 4 مجم 60 قرص س ج\nاناللرج شراب 100 مل\nانتراجل 1.6%1 سرنجة\nانترافير بى 30 قرص سعر جديد\nانتربس استحلاب برتقال 12 قرص\nانتربس استحلاب عسل وليمون 12 قرص\nانتربس استحلاب نعناع 12 قرص\nانتروجرمينا 2 بليون / 5 مل 10 امبوله شراب س ج\nانتروفير 5 امبولات\nانتريستو 100 مجم 28 قرص س ج\nانتريستو 50 مجم 28 قرص س ج\nانتوبرال 20 مجم 14 قرص س ج\nانتوبرال 40 مجم 14 قرص س ج\nانتودين 20 مجم 30 قرص س ج\nانتودين 40 مجم 30 قرص س ج\nانتودين 6 امبوله\nانتوكس 30 قرص س ج\nانتى كوكس 15مجم 30 كبسولة س ج\nانتى كوكس 7.5 مجم 20 كبسولة س ج\nانتيجرول 10مجم 30قرص\nانتيدير غسول للسيدات 240 مل س ج\nانتيفر 100 مجم 120 قرص\nانتيفلام 50 مجم 20 قرص س جديد\nانتيكرامب 5 مجم / 2 مللي 2 امبول\nانتينال 24 كبسولة سعر جديد\nانتينال شرب س جديد\nانجوسموث 75 مجم 30 قرص\nانجى 40/10 مجم 14 قرص\nانجيجارد 1000 مجم 60 قرص\nانجيجارد 500 مجم 60 قرص\nانجينترو مكمل غذائى 30 كبسولة برطمان\nانجينترو مكمل غذائى 30 كبسولة شرايط\nانجينترو مكمل غذائى 60 كبسولة\nانجيوبلوك 300 / 5و12 مجم 30 قرص\nانجيوسارتان 10 مجم 28 قرص س ج\nانجيوسارتان 20 مجم 28 قرص س ج\nانجيوسارتان بلاس 20 / 25 مجم 28 قرص\nانجيوسارتان بلاس 40 / 12.5 مجم 28 قرص\nانجيوسارتان بلس 40 / 25 مجم 28 قرص\nانجيوسارتان40 مجم 28 قرص س ج\nانداجرا 100مجم 12قرص\nانداكتوفن 110/50 ميكروجرام 30 كبسولة\nاندرال 10 مجم 50 قرص س ج\nاندرال 40 مجم 50 قرص س ج\nاندليكسابان 2.5 مج 30 قرص\nاندليكسابان 5مجم 30 قرص\nاندوبوكسيتين 60 مجم 6 قرص صص\nاندوديرما اكسترا ايموليت جيل 50 جم س ج\nاندوريستات 120 مجم20 قرص س ج\nاندوريفابان 20 مجم 20 قرص\nاندوريفابان 10 مجم 20 قرص\nاندوريفابان 2.5 مجم 20 قرص\nاندوسيبتيف 75/30 مجم 21 قرص\nاندوفلوزين اكس ار 25/1000 مجم 20 قرص\nاندوفيت ايرون بلس 100 مل شراب س ج\nاندوفيمبامايد 100 مجم 30 قرص\nاندوفيمبامايد شراب 100مل\nاندوفيمبامايد50مج 30قرص س ج\nاندوماتويد 2 مجم 28 قرص\nاندوماتويد 4 مجم 28 قرص\nاندوميثاسين ايه اى تي 10 مجم/ جم بخاخ 120 مل\nانريتش شراب 100 مل\nانريتش نقط 30 مل\nانزوبتيما 665 مجم 24 قرص\nانزيماكس دوال ريليس 10 كبسولة س ج\nانزيماكس ديو بايوتكس 10 كبسولة س ج\nانسبيرافيت ب 12 كومبوند 30 قرص\nانستافيناك 50 مجم 10 كيس س ج\nانسويست 30كبسولة\nانسيلاكوكس 120 مجم 10 كبسولة س ج\nانسيلاكوكس 60 مجم 30 كبسولة\nانسيلاكوكس 90 مجم 30 كبسولة س ج\nانسينا ايفى شراب 120 مل\nانسينى كريم ملطف 50 جم\nانشور بالفانيليا لبن 400 جم\nانفكتوكيور 500 مجم 14 قرص\nانفكتوميسين 500 مجم 6قرص س ج\nانفيجا 3 مجم 7 قرص س ج لا يرد\nانفيستا بديل الزيت 120 جرام\nانفيستا سيرم 120مل\nانفينيتى ناتشورال بادي كريم فراولة 250جم 990\nانفينيتى ناتشورال بادي كريم لافندر 250جم 010\nانفينيتى ناتشورال سيرم انت بلمش 30مل 683\nانفينيتى ناتشورال هاند كريم سويت الموند 150جم 126\nانفينيتى ناتشورال هاند كريم عسل 150جم 119\nانفينيتي اناجين انتي هير لوس سكالب ديتوكس60مل295\nانفينيتي اناجين اي لاش سيرم 10مل301\nانفينيتي اناجين بلسم انتي هير لوس250مل271\nانفينيتي اناجين شامبو انتي هير لوس250مل264\nانفينيتي اناجين لوشن اسبراي هير لوس 120مل257\nانفينيتي اناجين ماسك انتي هير لوس 300مل288\nانفينيتي انتينس سبوت كريم 30 مل\nانفينيتي انستا بوست فاشيال ووش 150 مل + 50 مل ازرق\nانفينيتي انستا جلو فاشيال ووش 150 مل+ 50 مل اورانج\nانفينيتي انستا سوز فاشيال ووش 150 مل + 50 مل احمر\nانفينيتي انستا كلير فاشيال ووش 150 مل + 50 مل اخضر\nانفينيتي اويل كونترول صن سكرين جيل كريم 50 مل\nانفينيتي ايرون كومبلكس 60ق برتقال724\nانفينيتي بادى سبلاش بيرى ديلايت 250 مل\nانفينيتي بادى سبلاش موستيك روج 250 مل\nانفينيتي بادي ميلك اربيان نايتس 200مل\nانفينيتي بادي ميلك بيري ديليت 200مل\nانفينيتي بانثينول 5 % كريم 30 جم\nانفينيتي بانثينول 5 % كريم 50 مل\nانفينيتي بونفيت د 3 نقط 15 مل\nانفينيتي تريتو سيرم للشعر 120 مل\nانفينيتي تريتو هير سيرم 80 مل\nانفينيتي توب هير شامبو 250 مل+ كونديشنر 250 مل\nانفينيتي توب هير لوشن 120 مل عرض 1+1\nانفينيتي توب هير لوشن لتساقط الشعر 8 امبولات\nانفينيتي داندل شامبو للقشرة 250 مل\nانفينيتي داندل كريم100 جم\nانفينيتي ديودرانت سبراي 200 مل اربيان نايتس\nانفينيتي ديودرانت سبراي 200 مل بيري ديلايت\nانفينيتي ديودرانت سبراي 200 مل دارك الور\nانفينيتي ديودرانت سبراي 200 مل شيري سيلك\nانفينيتي ديودرانت سبراي 200 مل ميستيك روج\nانفينيتي رول اون 80 مل عرض 1+1 اوشن بريز\nانفينيتي رول اون 80 مل عرض 1+1 توت\nانفينيتي رول اون 80 مل عرض 1+1 عود\nانفينيتي رول اون 80 مل عرض 1+1 فروتي\nانفينيتي رول اون 80 مل عرض 1+1 هيربال\nانفينيتي رول اون 80مل عرض 1+1 فيتامين سي\nانفينيتي رول اون اوشن بريز + عود 1+1\nانفينيتي ريتينول اي كريم 30 جم\nانفينيتي ريتينول سيرم للبشرة 30 مل\nانفينيتي ريتينول كريم 50 جم\nانفينيتي سوزنج اند موستريزنج جيل 120 جم\nانفينيتي سوزنج مرهم 30 جم\nانفينيتي سيرم اندر ارم الوفيرا 200مل\nانفينيتي سيرم اندر ارم جرين تي 200مل\nانفينيتي سيكا ريبير كريم 50 جم\nانفينيتي سيكا ريبير لوشن 200مل\nانفينيتي سيكا سبراي الترا 200مل\nانفينيتي غسول للبشرة الجافة والحساسة 200 مل\nانفينيتي فيتامين سي عرض كلينسر + سيرم 40 ملى\nانفينيتي كريم الترطيب اليومى 50 مل\nانفينيتي كريم سوزنج و مستريزنج 120 جم\nانفينيتي كير صن سكرين الترا فلويد 50 جم 1+1\nانفينيتي كير صن سكرين انفيزيبل دراي سبراي 200 مل\nانفينيتي كير صن سكرين انفيزيبل فيلفيت 60 جم\nانفينيتي كير صن سكرين جيل انتي شاين 1+1\nانفينيتي كير صن سكرين جيل تينتيد 60 مل 1+1\nانفينيتي كير صن سكرين كيدز لوشن 120 مل 1+1\nانفينيتي كير صن سكرين ميست 120 مل 1+1\nانفينيتي لاسكار جل 60 جم\nانفينيتي ليب بالم جوز هند 10مل\nانفينيتي ليب بالم شيري 10مل\nانفينيتي ماسك لجميع انواع البشرة فيتامين سي\nانفينيتي مايو اينو مكمل غذائي60ق625\nانفينيتي مستريزنج كريم 120 جم س ق\nانفينيتي ميسلار مزيل مكياج 250 مل\nانفينيتي ميكرو اكسفلوتينج بيوريفينج تونر 200مل\nانفينيتي ناتشورال بادي لوشن سويت الموند 250مل 816\nانفينيتي ناتشورال ستايلينج كريم رجال250جم172\nانفينيتي ناتشورال فوت اسكراب 200جم 157\nانفينيتي ناتشورال فوت كريم لافندر 150مل 140\nانفينيتي ناتشورال مزيل مكياج كوكونت اويل 200مل\nانفينيتي ناتشورال هير&بادي ووش الوفيرا 450مل 288\nانفينيتي هاند كريم اربيان نايتس 50مل\nانفينيتي هاند كريم بيرى ديلايت 50مل\nانفينيتي هاند كريم دارك الير 50مل\nانفينيتي هاند كريم شيرى سيلك 50مل\nانفينيتي هاند كريم ميستيك روج 50مل\nانفينيتي هيالو كولاجين سيرم للبشرة 30 مل\nانفينيتي هيالو كولاجين كريم 50 جم\nانفينيتي هيالو كولاجين كلينسينج فوم 200 مل\nانفينيتي وايتنينج اي كونتور كريم 30 مل\nانفينيتي وايتنينج صن سكرين حماية 50 لوشن 50 مل\nانفينيتي وايتنينج كريم جيل 50 مل\nانفينيتي وايتينينج كريم 60 جم عرض 1+1\nانكونت 4 مجم 30 قرص س ج\nانلت اير 10 مجم 10قرص\nانلت اير 4 مجم 14 كيس\nانليميتد ايه سى اى 30 قرص\nانماكس حقنة شرجية 120 مل س ج\nانهالكس استنشاق 30 كبسوله سعر جديد\nانوبلم 300 مجم 20 قرص\nانوبلم 600 مجم 20 قرص\nانوفا 50 مجم 10 قرص س ج\nانوفاجار نقط بالفم 15 ملى\nانوفوليك 30 كبسول\nانوفوليك اتش بي 30 قرص\nانوكسيكام 20 مجم 20 قرص سعر جديد\nانوكسيكام 20 مجم لبوس س ج\nانيفاجين اى لاش سيرم 10مل\nانيفاجين سيرم اوكسي سي جين 50مل\nانيفاجين سيرم بوست هير ترانس بلانت 45مل 558\nانيفاجين سيرم فورتيفينج&انيريجيزنج 45مل510\nانيفاجين شامبو ضد القشرة 200مل\nانيفاجين شامبو لشعر الرجال200مل\nانيفاجين شامبو لشعر السيدات200مل\nانيفاجين صن كير +50اس بي اف 50مل\nانيفاجين غسول جيل اكوا ميد 200مل 404\nانيفاجين فورتيفينج&انيرجيزينج للشعر 7 أمبول*5 مل\nانيفاجين كريم اي تي سموز للبشرة الحساسة100مل\nانيفاجين كريم اي سي برو 100مل\nانيفاجين كلارى سبوت كريم 50مل 473\nانيفاجين كونديشنر للشعر125مل\nانيفاجين لوشن هير تونيك رجال 125 مل\nانيفاجين لوشن هير تونيك سيدات 125 مل\nانيفاجين ماسك للشعر125مل\nانيفاجين نيوترى سيرم هير نوريشينج 125 مل\nانيفاجين يو هيدرا كريم 50مل 541\nانيفاس كريم 30 جم\nانيكسات 0.5 مجم 5 امبول س ج\nاو زد كريم 100 جم سعر جديد\nاو زد لوشن ملطف للجلد 125 مل\nاوبتا ستور 50مرطب وملطف كريم\nاوبتا كير غسول للعنايه 250مل\nاوبتا كير فوم جل نسائى50مل\nاوبتاديرول بلس 30 كبسولة مكمل غذائي س ج\nاوبتاكادو 300 مجم 30 كبسوله\nاوبتامينس 100 قرص صص\nاوبتامينس 150 قرص صص\nاوبتست قطرة للعين 5 ملليلتر س جديد\nاوبتك سالين نقط للعين 15مل س جديد\nاوبتوجاتي 3و 0 % محلول معقم للعين 5 مل\nاوبتوجاتي 5و 0 % محلول معقم للعين 5 مل\nاوبتيبريد قطرة س ج\nاوبتيدكس ت قطرة 5 مل سعر جديد\nاوبتيزولين نقط عين 10 مل س ج\nاوبتيفلوكس قطره سعر جديد\nاوبتيلوبرك قطرة محلول للعين 30 جرعة 5و مل\nاوبلكس- ان شراب 125 مل س جديد\nاوبونوف 20 قرص\nاوبى 20 كيس\nاوبيدال سيرم للعناية بالشعر 60 مل\nاوبيكس نيرف 20 قرص\nاوتال نقط س جديد\nاوتريفين 0.5 % نقط اطفال 15 مل س ج\nاوتريفين 1 % نقط كبار س ج\nاوتريفين سالين س ج\nاوتوكورت نقط 10مل سعر جديد\nاوجرام 228 مجم 60 مل س ج\nاوجرام 1 جم 14 قرص س ج\nاوجرام 457 مجم 80 مل شراب\nاوجرام 642 مج 60مل شراب س ج\nاوجمنتين 1 جم 14 قرص سعر جديد\nاوجمنتين 228.5 مجم شراب 70 مل س ج\nاوجمنتين 312مجم 80 مل س جديد\nاوجمنتين 457 مجم شرب 70 مل س ج\nاوجمنتين اى اس 600 مجم شراب س.ج\nاورا سى سبراى 60 مل\nاورا كولاجين سى برطمان 60 قرص\nاورابيست سبراي 50 مل س ج\nاوراتريبسين 30 كبسوله\nاوراتوب اتش غسول بالفم (اناناس) 125 مل\nاوراتوب اتش غسول بالفم (اناناس) 250 مل\nاوراتوب برو بلس غسول للفم 125 مل\nاوراتوب برو بلس غسول للفم 250 مل\nاوراتوب برو غسول بالفم (التفاح الاخضر) 250 مل\nاوراتوب غسول بالفم (تفاح) 250 مل\nاوراتوب غسول بالفم (قرنفل) 250 مل\nاوراتوب غسول بالفم (نعناع) 250 مل\nاوراتوب كير جل مرطب للشفاة 120 جم\nاوراتوب كير جل مرطب للشفاة 30 جم\nاورازون شراب 120 مل س ج\nاوراسين غرغرة فرواله 120مل صغيرة\nاورافار 10 اكياس\nاورامكس اسبراى مطهر للفم 30مل\nاورامكس بى مضمضة للعناية بالفم 30مل\nاوراونس مكمل غذائى-نقط 10 ملى\nاورجانيك نيشن اشواجاندا 600مجم 60 قرص\nاورجانيك نيشن 25 بليون بروبايوتكس30 كبسولة\nاورجانيك نيشن الجينسيج الكورى الاحمر 60قرص\nاورجانيك نيشن اوبتيمام دايجست 30 كبسولة\nاورجانيك نيشن اورينسى لضبط الوزن 120 كبسولة\nاورجانيك نيشن ب كومبلكس 120 قرص\nاورجانيك نيشن ب كومبلكس 60 قرص\nاورجانيك نيشن بروستيت كيت 60 كبسولة\nاورجانيك نيشن بوتاسيوم جلوكونات 60 قرص\nاورجانيك نيشن بيرفكت اوميجا 3 وفيتامين دى3 30كبسول\nاورجانيك نيشن بيرفكت اوميجا 90مع دى 3 كبسولة\nاورجانيك نيشن بيرفكت شاركول 30 كبسولة\nاورجانيك نيشن بيرفكت شاركول 60 كبسولة\nاورجانيك نيشن بيرفكت كو كيو 10 - 30 قرص\nاورجانيك نيشن بيلس زيرو سكر دايت 150 جم\nاورجانيك نيشن بيلس زيرو سكر دايت 30 كيس\nاورجانيك نيشن بيوتين 10000 مجم 60 قرص\nاورجانيك نيشن تريبولوس 1000 مجم 60قرص\nاورجانيك نيشن تورمريك كركمين 60قرص\nاورجانيك نيشن جينكو بيلوبا 60 قرص\nاورجانيك نيشن زد ام ايه سبورت 60 كبسولة\nاورجانيك نيشن فيتانيشن 30 قرص\nاورجانيك نيشن كافيين 200 مجم 30 كبسولة\nاورجانيك نيشن كروميوم بيكلونات 200 مكجم 100 قرص\nاورجانيك نيشن كرياتين مونوهيدرات 150 جم\nاورجانيك نيشن كولاجين 1000 مجم 90 فرص\nاورجانيك نيشن ليبوسومال د3 +ك2 30 كبسولة\nاورجانيك نيشن ليبوسومال د3 +ك2 60 كبسولة\nاورجانيك نيشن ليبوسومال زنك جليكونيت 100 كبسولة\nاورجانيك نيشن ليبوسومال زنك جليكونيت 30 كبسوله\nاورجانيك نيشن ليبوسومال جلوتاثيون 90 كبسولة\nاورجانيك نيشن ماتشا 60 كبسولة\nاورجانيك نيشن ماغنسيوم جلايسينيت 60 قرص\nاورجانيك نيشن ماكا 1000مجم 60قرص س ج\nاورجانيك نيشن مورينجا 60 كبسولة\nاورجانيك نيشن موف ماستر 90 قرص\nاورجانيك نيشن ميجا مالتى سبورت للرجال 60 قرص\nاورجانيك نيشن ميلاتونين 5 مجم 60 قرص\nاورجانيك نيشن هيمالين شيلاجت 60 كبسولة\nاورجوروكسبان 10 مجم 20 قرص س ج\nاورجوروكسبان 15 مجم 20 قرص\nاورجوروكسبان 2.5 مجم 30 قرص\nاورجوروكسبان 20 مجم30 قرص س ج\nاورجوفاستين 40 مجم 14 قرص\nاورسوبلس 20 كبسول س ج\nاورسوتوين 500 مجم 20 كبسولة\nاورسودايول 20 كبسوله\nاورسوفالك 20 كبسولة س ج\nاوركابريد قطرة سعر جديد\nاوركاتيرز بلس قطرة للعين 15 مل\nاوركادوكسولين قطرة /ثلاجة س ج\nاوركازيد قطره10مل\nاوركاسين 0.3% قطرة للعين 5 مل\nاوركس اتش سبراى للفم 30 مل\nاوركس محلول سبراى للفم والحلق 60 مل\nاوركينتا 30كبسولة\nاوركينوهيست قطرة 3 مل س ج\nاورلى ستات 120 مجم 30 كبسولة س ج\nاورلى ستات 120 مجم 30 كبسولة س ق\nاورلي 120 مجم 30 كبسوله س جديد\nاورلي 60 مجم 30 كبسوله سعر جديد\nاورليسمارت 30 كبسوله س جديد\nاورنيداز 500 مجم 10 قرص\nاوروتالين جارد سبراي 50مل\nاوروجام جارد اسبراى للفم 60 مل\nاوروفكس اتش مضمضة 150 مل\nاوروفكس ديليكت مضمضة 250 مل س ج\nاوروفكس سموكرز (مدخنين) مضمضة 250مل\nاوروفكس غسول للفم بالمسواك 250 مل\nاوروفكس مضمضة بالتفاح أخضر 250 مل س ج\nاوروفكس مضمضة بالقرنفل 250 مل س ج\nاوروفكس مضمضة بالموز 250مل س ج\nاوروفكس مضمضة برتقالى 250 مل س ج\nاوروفكس مضمضة حمراء بالفراولة 250 مل س ج\nاوروفكس مضمضة خضراء بالنعناع250مل س ج\nاوريا ايدو كريم حفاضات 60 جم\nاوريا كريم تفتيح للوجه 50جم حماية ثلاثية 043\nاوريا كريم حفاضات 75جم س ج\nاوريا كريم مزيل عرق 30جم بالياسمين 029\nاوريا هولد اب جل 25 جم\nاورينت ن كريم 50 مل س ج\nاوزمبك 0.25 مجم 1 قلم انسولين س ج\nاوزمبك 0.5 مجم 1 قلم انسولين س ج\nاوزمبك 1 مجم 1 قلم انسولين س ج\nاوسا الفا 30 قرص\nاوست ماب 60 ملجم 20 كبسولة\nاوستادومى 30 قرص\nاوسترمير 30 قرص\nاوستروزي 250مل بلسم\nاوستروزي 250مل شامبو\nاوستروزي مساج جل 50 جرام\nاوستوزي 250جرام هير ماسك\nاوستيو زاد شراب 120 مل سعر جديد\nاوستيوريلاكس 30 قرص س ج\nاوستيوكومبلكس 30 قرص\nاوستيوكير 30 قرص س ج\nاوستيوكير شراب 150 مل س ج\nاوستيولاج مكمل غذائي 20 قرص س ج\nاوستيونات 70 مجم 4 قرص\nاوسودوفا فيتامين د 4000 وحدة 20 قرص\nاوشن بيو اكتيف بارير سبراي 30 مل\nاوفلام 50 مجم 30 قرص\nاوفيلوكوند فورت 2مل/5مل نقط\nاوفيوتروز 2.5 مجم 10 قرص\nاوفيوسيديك قطرة عين 5 مل س ج\nاوفيووينز 30قرص\nاوكادا ماتشا 30 كبسولة\nاوكاربون 30 قرص س ج\nاوكتاترون 30 كبسولة س ج\nاوكساليبتال شراب 100مل س ج\nاوكساليبتال 300 مجم 30 قرص س ج\nاوكسانوميج 10 كبسولة\nاوكسجين او كيراتين ايلاش سيرم للحواجب 9مل\nاوكسجين او كيراتين شامبو 200مل\nاوكسجين او كيراتين كريم 250مل\nاوكسجين او كيراتين كريم مقوي للاظافر 20مل 760\nاوكسجين او كيراتين لوشن انتى هير لوس 120مل\nاوكسجين كلير بيوريفينج كلينسينج جل200مل\nاوكسجين كلير بيوريفينج ماسك للوجه 50مل\nاوكسجين كلير بيوريفينج ميسلار 200مل\nاوكسجين كلير جلوبال كير كريم50مل 722\nاوكسجين كلير سيرم للمسام الواسعة30مل\nاوكسجين كلير هيدرا سوزنج موستريزنج كريم50مل\nاوكسجين كلير هيدرا كريم +غسول بيوريفينج جل 1+1\nاوكسجين مويست سيرم المرطب30مل\nاوكسجين مويست كريم 200مل 48ساعه\nاوكسجين مويست كريم200مل+غسول انتي دراينيس 1+1\nاوكسجين مويست كلينسر 24ساعه 200مل\nاوكسجين مويست ليب بالم 3.5جم اوريجينال\nاوكسجين مويست ليب بالم 3.5جم بطيخ\nاوكسجين مويست ليب بالم 3.5جم تفاح\nاوكسجين مويست ليب بالم 3.5جم توت\nاوكسجين مويست ليب بالم 3.5جم خوخ\nاوكسجين مويست ليب بالم 3.5جم رمان\nاوكسجين مويست ليب بالم 3.5جم شوكولاتة\nاوكسجين مويست ليب بالم 3.5جم فانيليا\nاوكسجين مويست ليب بالم 3.5جم فراولة\nاوكسجين مويست ليب بالم 3.5جم كريز\nاوكسجين وايت انتى براون سبوتس سيرم30مل\nاوكسجين وايت انتى براون سبوتس كريم50مل\nاوكسجين وايت برايتننج كلينسينج فوم 200مل\nاوكسجين وايت كريم تفتيح للكوع والركبة 50 مل 213\nاوكسجين وايت كريم تفتيح+غسول تفتيح فوم1+1\nاوكسوتك سبراى 50 مل\nاوكسى ليفانوا ماء بحر سبراى 100 مل\nاوكسيبروجست حقن ( منع حمل ) 1 فيال\nاوكسيبول مرعم عين 5 جم س ج\nاوكسيتروبيل 1200 مجم 60 قرص س ج\nاوكسيتوفليكس 10 وحده 5 امبول\nاوكسيلوزايم10 كبسولة\nاوكسيمت نقط اطفال س ج\nاوكسيمت نقط كبار سعر جديد\nاوكيو ميثيل نقط س ج\nاوكيوبيسيفلوكس قطرة للعين 5 مل س ج\nاوكيوجارد ال اكس 30 كبسولة س ج\nاوكيوسيليرج نقط عين 5مل\nاولابكس 10 مجم اقراص\nاولابكس 5 مجم 30 قرص س.ج\nاولازين 10مجم 7 قرص\nاولانزابين 7.5 مجم 14 قرص\nاولانفيكسا 20 مجم 30 قرص\nاولفن جيل 50 جم كبير س ج\nاولميسبيرونوفا 12.5/20 مجم 30 قرص س ج\nاولوبتاسون 25 مكجم 240 جرعة\nاولوهيستين فورت قطرة 5 مل\nاولوهيستين قطرة عين 5 مل\nاوليزون بالم كريم للحروق 30 جم\nاوليزون جل 30 جم\nاوماكور 1 جم 28 كبسوله س ج\nاومنيتروب 10 مجم / 1.5 مل 1 خرطوشه لا يرد 5 - 027\nاومنيتروب 15 مجم / 1.5 مل 1 خرطوشه لا يرد\nاومنيتروب 5 مجم / 1.5 مل 1 خرطوشه لا يرد\nاومنيسف 300 مجم 10 كبسولة\nاومنيسيف 125 مجم 80 مل شراب س ق\nاومنيفورا 2 مل 8 امبول س ج\nاومنيك اوكاز 4و مجم 30 كبسوله س ج\nاوميباك 20 مجم 14 كبسولة س ج\nاوميباك 40 مجم 14 كبسولة س ج\nاوميجا 3 احماض دهنية 30 كبسولة\nاوميجا 3 بلس 30 كبسوله س ج\nاوميجا 3 ستادا 1000 مجم 30 كبسولة س ج\nاوميجا 3-6-9 / 30 كبسولة\nاوميجا 300 مجم 20 كبسولة (فالكون)\nاوميجا ار اكس 60 قطعة +30قطعة س جديد\nاوميجا بريم 30 كبسولة\nاوميجا زاد شراب 100 مل سعر جديد\nاوميجا سورس شرب 120 مل\nاوميجا3 بلانيت 60 كبسولة\nاوميجابرس 0.1مجم 30قرص سعر جديد\nاوميجابريس 2و مجم 30 قرص س جديد\nاوميجافيت 1000 مجم فوار 14 كيس سعر جديد\nاوميجافيت 500 مجم 14 كيس سعر جديد\nاوميجافيل شراب 120 مل\nاوميجاكف شرب 120 مل س ج\nاوميجالوست 30 كبسولة س ج\nاوميجالوكس 3 (1000مجم ) 30 قرص\nاوميدرنك شرب 60 مل\nاوميز 10 مجم 14 قرص س ج\nاوميز 20 مجم 14 قرص س ج\nاوميز 40 مجم 20 كبسوله سعر جديد\nاون تارجت سبيرولينا 30 قرص\nاون تارجت سليم 30 كبسوله\nاون تارجت فيت 30 كبسولة\nاون تارجت فيتامين د 4000 وحده دوليه اقراص\nاون تارجت كريم للبشرة 50 جم\nاوندالينزا 4 مجم استحلاب 5 قرص س ج\nاوندالينزا 8 مجم استحلاب 5 ق\nاونداميتيك 8 مجم 5 أمبول سعر جديد\nاونداميتييك 4 مجم 5 امبول س ج\nاونورو 62.5 / 25 مكجم بودر استنشاق 30جم\nاونوفيت شراب 120مل سعر جديد\nاونوكورون ام ار 60 مجم 30 قرص س ج\nاونى 5 مجم / 5 مل شراب 100 مل\nاى ديلى فيت 30 كبسولة\nاى فايتو فوكس شراب 100 مل عرض سعر 350ج\nاى كيو اورجنيرف بلاس 30 قرص\nاى كيو بلاس 30 كيس\nاى كيو بلس شرب 100 مل س ج\nايبا اكت شامبو 200مل\nايبانتين 100 مجم 50 كبسولة\nايبسى تاكس كريم 30 جم\nايبسى دينت جيل 20 جم\nايبسى فليكس جيل مساج 60 جم\nايبسي فلون 30 جرام كريم\nايبكسا 10 مجم 28 قرص\nايتافللين 6 امبول س جديد\nايتروكلاك 90مجم 30قرص\nايتم ان شامبو 60مل س ج\nايتوبريد 50 مجم 30 قرص\nايتوريكوكسيب 60 مجم 10 قرص\nايتوريكوكسيب 90 مجم 10 قرص\nايتوفيروز 5 امبول\nايتوماش 50 مجم 30 قرص س ج\nايثوكسا شراب 120 ملى س ج\nايجي زنك كريم 75جرام\nايجيبرو 5مجم 30 قرص س.ج\nايجيدرونيت 2 قرص س ج\nايجيكوفير مكمل غذائى 10 كيس س ج\nايجينير 300مج 10 كبسولة\nايراستابكس 40 مجم 30 قرص\nايراستابكس بلس 40 مجم/12.5مجم 30 قرص س ج\nايراستابكس بلس20 مجم/ 12.5 مجم 30 قرص\nايراستابكس تريو 12.5/5/40مجم 30قرص س ج\nايراستابكس تريو 25/10/40مجم30 قرص س ج\nايراستابكس تريو12.5/5/20مجم 30 قرص س ج\nايراستابكس كو 10/40 مجم 30 قرص س ج\nايراستابكس كو 20 مجم /5مجم 30 قرص س ج\nايراستابكس كو 40 مجم / 5 مجم 30 قرص\nايراستابكس20 مجم 30 قرص س ج\nايرالونير 25مجم 20 قرص\nايرالونير 50 مجم 20 قرص س ج\nايردوليتيك 300مجم 20 كبسولة\nايرنجلور ماكس 30 قرص س ج\nايروسبكت 20كبسولة سعر جديد\nايروسبكت شراب 120 مل\nايروفاست حديد 30 قرص س ج\nايروكسول مرهم 15 جم س ج\nايرولامين 30 كبسوله س ج\nايرون بكس 30 قرص\nايرون دايركت 30 كيس\nايرونيل 20 قرص س ج\nايرونيل شرب 120 مل س ج\nايزابريل 10 مجم 30 قرص س ج\nايزابريل 20 مجم 2شريط س ج\nايزابريل كو 30 قرص س ج\nايزاكارد 100 مجم 30 قرص س ج\nايزاكارد 75 مجم 30 قرص س ج\nايزامول سى 20 قرص س ج\nايزليزيبين 400 مجم 20 قرص س ج\nايزليزيبين 800 مجم 20 قرص\nايزموبمب 20 مجم 14 قرص س ج\nايزموبمب 40 مجم 14 قرص س ج\nايزواكنتين 10 مجم 30 كبسوله س ق\nايزواكنتين 20 مجم 30 كبسوله\nايزوتريتونين 10 مجم 30 قرص\nايزوتريتونين 20 مجم 30 قرص\nايزوجاست 40 مجم 14 كبسول س ج\nايزوجاست 40 مجم 28 كبسول\nايزوكو 100 / 60 مجم 8 قرص\nايزوماك 40 مجم اقراص\nايزوميبرازول 20 مجم 10 قرص\nايزوميبرازول 40 مجم 20 قرص\nايزوميم 40 مجم 14 كبسوله\nايزي كول نقط 15 مل س ج\nايزيس تين ديرم جيل 150 مل423\nايزيس تين ديرم ك كونسينترات جل كريم 30مل\nايزيس جليكو ايه 10 % كريم 30 مل\nايزيس جليكو ايه بادي بيلينج 200مل 553\nايزيس جليكو ايه بوست بيلينج كريم 40مل 539\nايزيس سيكاليا بادي لوشن 200مل 116\nايزيس سيكاليا كريم للوجة 40مل 109\nايزيس كراوية 12 كيس صغير\nايزيس نيوتون آيز لايتينينج اى كونتور كريم 15مل\nايزيس نيوتون جيل 150مل0010\nايزيس نيوتون راديانس 50+فلويد 30 مل3675\nايزيس ينسون12 كيس\nايزيس يوفى بلوك +50 هيدرا لوشن 100مل\nايزيس يوفى بلوك اس بى اف 50+ سبراى 200 مل\nايزيس يوفى بلوك اس بى اف 50+ كيدز سبراى 200 مل\nايزيس يوفى بلوك اس بى اف50+دراي تاتش تينتد40مل\nايزيس يوفى بلوك اس بى اف50+دراي تاتش40مل\nايزيس يوفي بلوك50فلويد 40مل\nايزيساج اسبراى 120 مل\nايزيساج جل 100 جم\nايسوبتن ريتارد 240 مجم 30 قرص س ج\nايسوفاكسول 20 مجم 28 قرص\nايسوفاكسول 40 مجم 28 قرص\nايفاستين 20 قرص\nايفاستين شراب\nايفاسيت غسول جيل 150مل س ج\nايفاسيت محلول 10 مل\nايفالكس 30 كبسوله\nايفالكس شرب 120 مل\nايفانيوتريم 8/ 90 مجم 120 قرص\nايفانيوتريم 8/ 90 مجم 60 قرص\nايفرزين 6 مجم 24 قرص سعر جديد\nايفرزين كريم 30مجم س ج\nايفرزين لوشن 60 مجم صغير سعر جديد\nايففسيتول 10 اكياس\nايفورين 30 كبسولة\nايفى براسينو شراب 120 ملى\nايفى برونكوثيل شراب 120 مل\nايفى سيست شراب 100 مل\nايفى شارك شراب 120 مل\nايفى كيمى شراب 120 مل\nايفى نيوترا 120 مل شراب\nايفي زاد شراب للكحه 120 مل\nايفي فيل شراب 100 مل\nايفي كان 120مل شراب\nايفي نوفا شراب 120 مللي\nايفيبرونت شراب 120 مل س ج\nايفيجاد 75 مجم اكس ار 14 كبسولة\nايفيجور قرص استحلاب 50مجم استاند 12 علبة\nايفيرلييب مساج جل 50 جم\nايفيروسبان شرب 100 مل س ج\nايفيرونك شراب 100 مل\nايفيكتيورين 80 مجم 20 قرص\nايفيلور شراب 100مل\nايفيمديام شراب 120 مل\nايفيميجاتو ان شراب 120 مل\nايفيميجاتو شراب 120 مل\nايفيميون شراب 120 ملى س ج\nايفينزو للكحه 120شراب\nايكسوسيرليك 500 مجم 20 قرص س جديد\nايكسيدوليب 1جم 30كبسولة\nايكلاتريم كريم للبشرة 75 جم\nايكوتو20قطعه كالسيوم +زنك سعر جديد\nايكوجين 20 كبسولة\nايكوسنس استيك 10مل حجم صغير\nايكويثيرا 100 مكجم 50 قرص\nايكويثيرا 50 مكجم 50 قرص\nايلاى ايزو سبراى 70 مل\nايلاى سبراى 120 مل\nايلون بلسم 200مل س ج\nايلون شامبو 200 مل\nايلون هير ماسك 250 جرام\nايليديل كريم 30 جم كبير رر\nايليفيت بروناتال 30قرص للحوامل سعر جديد\nايليكورتين بلس كريم 15 جم\nايليكويز 2.5 مجم 20 قرص س ج\nايليكويز 5 مجم 20 قرص س ج\nايمباكوزا 10 مجم 30 قرص\nايمباكوزا 25 مجم30 قرص\nايمباكوزا بلس 25 /5 مجم 30 قرص س ج\nايمباكوزا بلس 5/10 مجم 30 قرص\nايمباكوزا تريو اكس ار 1000/5/10 مجم30 قرص\nايمباكوزا تريو اكس ار 1000/5/25 مجم30 قرص\nايمباكومبوميت اكس ار 1000/12.5 مجم30قرص\nايمباكومبوميت اكس ار 1000/25 مجم30قرص\nايمبانودكس 5 مجم 20 قرص\nايموترو مكمل غذائى 120 قطعة + 60 قطعة عرض\nايموديوم 6 قرص لا يردد\nايموسوفت كريم 15جم صغير س.ج\nايموفلورا 10 قرص س ج\nايموكس 125 مجم شراب 80 مل\nايموكس 250 مجم شراب 80 مل\nايموكس 500 مجم 16 كبسوله س ج\nايموكسكلاف 5و228 مجم شراب 75 مل س ج\nايموكسكلاف 1 جم 10 قرص س ج\nايموكسكلاف 25و156 شراب 60مل سعر جديد\nايموكسكلاف 457 شراب 70 مل س ج\nايموكسكلاف 5و312 شراب 60 مل س ج\nايموكسكلاف 625 مجم 10 قرص س.ج\nايموكسكلاف 642.9 شرب 75 مل\nايميجيتك 500 مجم 30 قرص\nايميريست 4 مجم 5 امبول س ج\nايميريست 8 مجم / 4 مل 3 امبول\nايميريست 8 مجم 10 قرص\nايندوميثازين لبوس العربيه 10 قمع\nاينرفيتا ريتش 30 كبسوله\nاينوجانزا 30 كبسولة\nاينوديب 30 قرص\nاينوفير 10 اكياس س ج\nاينوكس اكنى كريم 50 جم\nاينوكس غسول تفتيح فوم 150 ملى\nاينوكس كريم سكار للندبات 30 جرام\nاينيرا كوللاجين للمفاصل 10 كيس\nايه اى جي ايزومبيرازول 40مجم 28 كبسول 2 شريط\nايه اى جي كوفاست نقط بالفم 30 مل\nايه سى ام ديبى وايت بادى ميلك200مل\nايه سى ام ديوليس اى كونتور 15مل\nايه سى ام ديبى وايت آى كونتورجل15مل\nايه سى ام ديبى وايت ادفانسيد كريم40مل\nايه سى ام سبونيكس هيدرا كريم 40مل 315\nايه سى ام سيكاستيم كريم 20مل 0540\nايه سى ام نوفوفان دى اس شامبو 125مل\nايه سى ام نوفوفان نيل كريم 15مل 0519\nايوبروست قطرة س جديد\nايوكال جيل50 جم س ج\nايوكال كريم50جم كبيير س.ج\nبابل انتي هير لوس شامبو 250مل\nبابل بادى لوشن 250مل\nبابل هير ماسك كريم 400جرام\nبابل وايتننج كريم 50جرام\nبابى لوشن لتساقط الشعر 125 مل\nباراسبيامول 10 مجم / 1 مل 1 فيال\nباراسيتامول 500 مجم 20 قرص النصر س ج\nباراسيدوز لوشن لحشرات الرأس100مل\nبارامول 1000 مجم 20 قرص س جديد\nبارامول 500 مجم 20 قرص س ج\nبارامول شرب 125 مل س ج\nبارسيميانت 2 مجم 28 قرص\nبارسيميانت 4 مجم 28 قرص\nباركنتريت 1 مجم 20 قرص\nبارنافرى كريم الحروق 30 جم\nباروفين 30 قرص س ج\nباروكستين 12.5 مجم 30 قرص س ج\nباروكستين 25مجم سى ار 30قرص س ج\nباروكسيديب 37.5 مجم سى ار 30 قرص س ق\nباروكسيديب سى ار 12.5مجم 30 قرص\nباروكسيديب سى ار 25 مجم 30 قرص س ج\nباريتافا 2 مجم 28 قرص\nباريشيا استفيا سكر 50كيس\nباريشيا ستار جيل مرطب للبشرة 50 جم\nباريشيا ستار رول اون 50 جم\nباريشيا ستار سيرم رموش 10 جم\nباريشيا ستار سيرم شفاه 15 جم\nباريشيا ستار سيرم للشعر 120مل\nباريشيا ستار سيروم تفتيح 30مل\nباريشيا ستار شامبو 200مل\nباريشيا ستار شامبو ضد القشرة 250 مل\nباريشيا ستار صن بلوك 50 جم\nباريشيا ستار غسول للبشرة200مل\nباريشيا ستار فيرمينج جيل 100 جم\nباريشيا ستار كريم تفتيح 50جم\nباريشيا ستار لوشن للشعر امبولات\nباريشيا ستار ليف ان كيرلى للشعر 150 مل\nباريشيا مساج جيل بسم النحل 100جم\nباريشيا هامر هى 30 كبسولة\nباريكتوماب 2 مجم 30 قرص\nباريكتوماب 4 مجم 30 قرص\nباسيلوميسك 20 كبسولة\nبافيليز شراب 100 مل\nباكتروفورم 2% مرهم 15 جم\nباكسوفير اى كونتور كريم 20 جم\nباكسوفير بوست بيل ريكافرى 30 جم\nباكسوفير بوست ليزر ريكافرى 30 جم\nباكوفا سبراى 50 مل\nبالميبروف 125 مجم 30 قرص\nبالميبروف 62.5 مجم 30 قرص\nبالميكورت 25 و 20 فيال لا يرد دد\nبالميكورت 5ومجم 20 فيال نابيوليزر لا يرد دد\nبالمينيرف 30 كبسولة س ج\nبالوكسدوت 10 مجم 2 قرص\nبالوكسدوت 20 مجم 2 قرص\nبالوكسدوت 40 مجم 2 قرص\nبامبا كريم حفاضات للاطفال 50 جم\nبامبيديل 10 مج - 30 قرص س.ج\nبان دى لوسيون 120مل\nبانادول ادفانس 500 مجم 48 قرص س ج\nبانادول استنشاق بخار10 كيس س ج\nبانادول اكستر(24) قرص0640\nبانادول شراب للاطفال&الرضع 100 مل\nبانادول كولد اند فلو داي 24قرص س ج\nبانتا باكشيول بيوريفاى سبراى 100 مل\nبانتا تونيك سبراى مضاد القشرة 100 مل\nبانتا جلويفاى غسول للوجه 150 مل\nبانتا رول اون (احمر) 60 مل\nبانتا رول اون بدون رائحة (رصاصى) 60 مل\nبانتا رول اون بون (بينك) 60 مل\nبانتا رول اون عود (موف) 60 مل\nبانتا رول اون فانيليا (اخضر) 60 مل\nبانتا سيرم للوجه 30 مل\nبانتا شامبو ضد القشرة 150 مل\nبانتا فورتيفاى شامبو لتساقط الشعر 200 مل\nبانتازول 40 مجم 14 قرص س ج\nبانتوبرازول 40 مجم 14 قرص الفرعونية\nبانتوبى 40 مجم 14 قرص سعر جديد\nبانتوبي 20 مجم 20 قرص سعر جديد\nبانتوجار 60 كبسوله س جديد\nبانتوزين كريم 30جم\nبانتولوك 40 مجم 14 قرص س ج\nبانتوميدرا 40 مجم 28 قرص\nبانتوميكس كريم 50جم س ج\nبانثينول 2 % اكتوبرفارم كريم 30 جم\nبانثينول 2 % النيل كريم 15جم صغير س ج\nبانثينول 2 % النيل كريم 20 جم وسط س ج\nبانثينول 2 % كريم النيل 50 جم س ج\nبانثينول 2 % كريم النيل 80 جم كبير\nبانثينول 50جم كريم فيوتشر\nبانثينول شامبو مرطب للشعر روتكس\nبانثينول شيرا كريم 30 جم\nبانثينول غسول للبشرة روتكس\nبانثينول كريم 30 جم روتكس\nبانثينول كريم سبكترا 30 جم س ج\nبانثينول كريم كولدج 50 جم\nبانثينول كريم للشعر روتكس\nبانثينول كريم ماكرو 50 جم\nبانثينول كريم نوفكس 30 جم س ج\nبانثينول كريم نوفكس بلس 30 جم س ج\nبانثينول لوشن نيوترينورش 75 مل\nبانثينول ليد سوفت 50جرام كريم\nبانثينول نيوترينورش كريم 30 جم\nبانجيستازول 40 مجم 14 قرص س ج\nبانسول محلول وريدى 500 مل 20 ق\nبانكريت انتى هير لوس بلس شامبو 250 مل\nبانكريت انتى هير لوس بلس لوشن 120 مل\nبانمست جل مرطب وملطف 15 جم\nبانود 10 اكياس س ج\nبانوكس 30 قرص\nباور بي كومبلكس 6 امبول س ج\nباوريكتا 20 مجم 4 قرص\nباوريكتا استحلاب 6قرص بالنعناع س ج\nباى كارب سبيرت 30 كبسولة\nباي الكوفان 30 قرص س ج\nباي بروفنيد 20 قرص س ج\nباي كيتوجيسك 150 مجم 30 قرص سعر جديد\nبايمس كريم40جم\nبايو اويل للعناية بالبشرة 25مل\nبايو اويل للعناية بالبشرة 60مل\nبايو باور سيروم للشعر الجاف روزماري 100مل 510\nبايو باور سيروم للشعر المصبوغ كالينديولا 100مل 527\nبايو باور شامبو للشعر الجاف روزماري 300مل 213\nبايو باور شامبو للشعر المصبوغ كالنديولا 300مل 220\nبايو باور ليف ان اسبراي 250مل 6145\nبايو باور هير اويل فوليكل بوستر 50مل 138\nبايو باور هير ماسك ش مصبوغ كالينديولا 250مل ابيض\nبايو باور هير ماسك للشعر الجاف روزماري 250مل اسود\nبايوجاينرز شوكولاتة بودرة 510 جم\nبايوجاينرز فانيليا بودرة510جم\nبايولجام 30/50 مجم 12 قرص\nبايولجام 60/100 مجم 8 اقراص\nببتك كير 500/500 20 مجم 14 قرص س ج\nبدياشور فانيليا 400 جم\nبدياشور شوكولاته لبن 400 جم\nبديالايت عصير ( للجفاف ) 200 مل س ج\nبراديبيكت 5 مجم 28 قرص سعر جديد\nبراديبيكت 7.5 مجم 28 قرص\nبرازولوساب 20 مجم 20 قرص\nبرافاماكس 200 مجم 10 قرص س ج\nبرافوتين 14 كيس س ج\nبرافوتين 30 كيس س ج\nبرافوتين بلس 30 كبسوله س ج\nبراكسلان 200 مجم 30 قرص\nبران ميباكو 60 كبسولة س ج\nبرانو لايت مرهم 40 جم\nبرايتوبيد 120مل شراب س ج\nبرايتوفليكس 30كبسوله\nبرايتوكال 30 قرص\nبرايم روز اورا 20 كبسوله\nبرفكتوديل 5 % محلول 60 مل س ج\nبرفكشن بانثينول كريم 50 جم\nبرفكشن سكار جل 50 جم\nبرفكشن سكار كريم 50 جم\nبرفكشن غسول تفتيج 200 مل\nبرفكشن كارباميد كريم مرطب للجلد 30 جم\nبرفكشن كريم تفتيج للبشرة 50 جم\nبرفكشن كريم محيط العين 30 جم\nبرفكشن مساج جل 50 جم\nبرفكشن مساج سبراى 200 مل\nبرناسورس مرهم 15 جم مم صغير\nبرناسورس مرهم كبير رر 30 جم\nبرنتلكس 10 مجم 14 قرص س ج\nبرنتلكس 20 مجم 14 قرص س جديد\nبرو افيو شراب 120مل\nبرو اوت هير تونيك 5 امبولات\nبرو ايرن صن اس بى اف (+50) تينتد 50 جم\nبرو ايرن صن اس بى اف (+50) سبراى 120 مل\nبرو داجو ايزوليت شيكولاته 500 جم\nبرو داجو ايزوليت فانيليا 500 جم\nبرو شامبو 250 مل\nبروباميثون كريم 20 جم سعر جديد\nبروبريك شراب 125 مل(س.ج)0\nبروبيوتك سيبا نقط بالفم 7 مل\nبروبيوتك فيم نيو 15كبسولة\nبروبيوتك كومبليكس نيو 15كبسولة\nبروبيوتكس 360 مجم 14 كبسوله\nبروبيوتكس فور كيدز نقط 10 مل\nبروتوزول 500مجم 12قرص\nبروتوفكس 40 مجم 14 قرص س ج\nبروتولوك 40 مجم 14 قرص س ج\nبروتوميند بي كومبلكس 60 كبسولة\nبروتى كير شامبو 190 مل س ج\nبروتى كير كريم شعر 100 جم كبير\nبروتيكاكونازول 150 مجم 2 كبسوله\nبروتيكتوبريل تريو 10/2.5/10 مجم 20 قرص\nبروتيكتوبريل تريو 5/1.25/5 مجم 20 قرص\nبروتيكتوبريل تريو 5/2.5/10 مجم 20 قرص\nبروتيليز 10 اقرص\nبروجراف 1 مجم 100 كبسولة\nبروجست 100 مجم 24 قرص سعر جديد\nبروجست 200 مجم 30 كبسول س ج\nبروجست 400مجم 15 كبسول س ج\nبروجيستيرون 100 مجم 10 امبول\nبروجيسينج 10 100 مجم/2مل 10 أمبول س ج\nبروريميك بلسم للشعر 240 مل\nبروريميك شامبو للشعر 240 مل\nبروريميك غسول للوجه 125 مل\nبروريميك كريم للشعر 120 جم\nبروريميك لوشن ضد القشرة 50 مل\nبروس زيت للشعر 250 مل\nبروست ايد 20 كبسول س ج\nبروستاسولف 0.4 مجم 30 كسولة\nبروستاسولف بلس 30 كبسولة\nبروستاليتي 20 كبسوله س ج\nبروستريد 30 كبسوله س ج\nبروستينال فورت 30 قرص س ق\nبروستينال كونترول 30 قرص\nبروستينال نايت 30 قرص س ج\nبروسكار 5 مجم 28 قرص س ق\nبروفان (لاكتوفيرين)100 مجم 14 كيس س ج\nبروفوجوى 30 كبسولة\nبروفى كيدز اكسترا مالتى فيتامين عرض 120 +60 قرص\nبروفى كيدز اوميجا 60 ق + فيتامين اكسترا 60 ق\nبروفى كيدز اوميجا120+فيتامين اكسترا60\nبروفى كيدز بلس كالسيوم 120+مالتي فيتامين 60 قرص\nبروفى كيدز بيوتين 120+ مالتي فيتامين 60 قرص مضغ\nبروفى كيدز حديد 120 +مالتى فيتامين 60\nبروفى كيدز حديد 120 جامى\nبروفى كيدز سى زنك فيتامين 120 ق+اوميجا3 60 ق\nبروفى كيدز عرض حديد 60+سى زنك 60قرص\nبروفى كيدز ماغنسيوم120+مالتي فيتامين 60 قرص\nبروفى كيدز مالتى فيتامين120 اكسترا+ اوميجا60\nبروفير انت هير لوس شامبو 250 مللى\nبروفير هير سيرم 100 مل\nبروفيرون 2.5 مجم 20 قرص\nبروفين 400 مجم 30 قرص س ج\nبروفين 600 مجم 30 قرص س.ج\nبروفين 600 مجم فوار 10 كيس\nبروفين ايفي دينس انتى هير لوس سبرى 100 ملى\nبروفين ايفي دينس اكنى سبراي 120مل\nبروفين ايفي دينس انتي هير لوس شامبو 200مل\nبروفين ايفي دينس اي كونتوركريم 30 جم\nبروفين ايفي دينس شامبو ضد القشره 120مل\nبروفين ايفي دينس ضد القشرة سبراي 120مل\nبروفين ايفي دينس غسول لحب الشباب 200مل جل\nبروفين ايفي دينس مواستريزينج كريم 100 جم\nبروفين ايفي دينس يوريا 10% كريم مرطب 100جم\nبروفين ايفي دينس يوريا 40% كريم مرطب 75 جم\nبروفين شراب 150 مل س ج\nبروفين فلو شراب 60 مل\nبروكاسوفت 1 مجم 14 قرص سعر جديد\nبروكاسوفت 2 مجم 14 قرص س جديد\nبروكاسيف هير سبراي 100مل\nبروكسيركس رجالي 30 كيس\nبروكسيمول فوار 60 جم س ج\nبروكسيمول40 قرص سعر جديد\nبروكورالان 5 مجم 28 قرص س ج\nبروكورالان 7.5 مجم 28 قرص س ج\nبروكير 20 كبسولة س ج\nبروليا 60 مجم للحقن 1 سرنجه س ج\nبروماجار نقط 15 مل\nبروموفلام نقط عين 5 مل س ج\nبرونتو بلس 20 قرص س ج\nبرونتوجيست 100 مجم 10 امبول\nبرونتوجيست 200 مجم 30 لبوسه س ج\nبرونتوجيست 400 مجم لبوس مهبلي\nبرونتوجيست 50 مجم 10 امبول\nبرونشيكم 20 قرص استحلاب س ج\nبرونشيكم الكسير شراب 100 مل س ج\nبرونكو برو 100 مل شراب\nبرونكو برو ريتارد 10 قرص س.ج\nبرونكو برو نقط 30 مل\nبرونكوفاكسوم اطفال 10كبسوله س ج\nبرونكوفاكسوم كبار 10كبسولة س ج\nبرونكوفين شرب 125 مل س جديد\nبرونكولين اس بخاخ للاستنشاق 240 جرعه س ج\nبرونكولين اس محلول 30 مل\nبريانيل سى ار 30 قرص سعر جديد\nبريباوست بودرة لأعداد محلول يؤخذ بالفم\nبريت غسول للعناية بالسيدات250مل سعر جديد\nبريتا جراف 30جرام كريم\nبريتا وين كولد سبراي 100مل\nبريتا وين مساج جل 75جرام\nبريتوبرازان 20 مجم 14 قرص\nبريتير اكسفلوتينج جل 250 جم\nبريتير ايمولاينت كريم بلس 50 جم\nبريتير بلوبيك زيت للشعر 150 مل\nبريتير رول اون مزيل للعرق 50 مل\nبريتير صابونة تفتيح للبشرة 100 جم\nبريتير فيشيال ووش 200 مل س ج\nبريتير مينوف كريم تفتيح 100 جم\nبريتير هير اويل 120 مل\nبريث داي غسول للفم 300مل قرنفل 767\nبريث داي غسول للفم 300مل كوول منت 750\nبريجتيليتي 60 قرص\nبريجنا ستيب وان 30 قرص\nبريجناكير بلس اوميجا3 (28 كبسولة+28 قرص)\nبريجناويل مالتى فيتامين 30 كبسولة س ج\nبريدابوكس 30 مجم 6 قرص س ج\nبريدابوكس 60 مجم 6 قرص س ج\nبريدنيسولون 20 مجم ايفا 20 قرص\nبريدنيسولون 5 مجم ايفا 20 قرص\nبريدوكايين كريم 15جم سعر جديد\nبريدوكايين كريم 30 جم كبير رر س ج\nبريزولين قطرة عادية سعر جديد\nبريستابلكس شراب 120 مل\nبريسمافين 100مجم 30قرص س جديد\nبريسمافين 50 مجم 30 قرص سعر جديد\nبريسويت 50 كيس\nبريسيد 60 جرام كريم س ج\nبريفا 30 قرص /فيتامين د 3\nبريفا جليب 5 مجم 30 قرص\nبريفا جليب بلس 1000/2.5 مجم 30قرص\nبريفا جليب بلس 500/2.5 مجم 30قرص\nبريفافيوتال 10 مجم / 5 مل وريد فيال\nبريفافيوتال 100 مجم 30 قرص\nبريفافيوتال 50 مجم 30 قرص\nبريفاكوند نقط عين 15مل س ج\nبريفالين بخاخ اطفال 20 مل\nبريفى شراب 100 مل\nبريفي 5 مجم 10 قرص\nبريكسبيبرازول كلافيتا 4 مجم 30 قرص\nبريليك 60 مجم 56 قرص س ج\nبريليك 90 مجم 56 قرص س ج\nبريم روز بلاس 30 كبسوله س ج\nبريما جروث بودرة شيكولاتة كبار8 كيس\nبريما جروث بودرة فانيليا كبار 8 كيس\nبريما جروث بودره شيكولاته اطفال 8 كيس سعر جديد\nبريماتوجيست 250 مجم 1 امبول\nبريمانود 10 كبسولة\nبريمو بلس لوسيون 120 مل\nبريمودروبس نقط عين س ج\nبريموديب 30 كبسوله\nبريموسالم محلول معقم للعين 5 مل\nبريموكسيزار 400 مجم 10 قرص\nبريمونوكوند نقط للعين 5 مل\nبريمونيدين نقط عين 15 مل س جديد\nبريمير صن بروتيكشن كريم(50+) 75 مل\nبريمير اى كونتور 30 مل\nبريمير رول اون بلوسوم 50 مل\nبريمير رول اون وايتنج ارابين 50 مل\nبريمير سوفت كليسينج بالم 100 جم\nبريمير كريستال لوك سيرم للشعر 70 مل\nبريمير معطر للجسم ارابين 220 مل\nبريمير معطر للجسم جلو نايت 220 مل\nبريمير معطر للجسم فروتى 220 مل\nبريمير معطر للجسم فريش اير 220 مل\nبريميير قهوة خضراء نكهة البندق 15 كيس\nبريميير قهوة خضراء نكهة البندق 30 كيس\nبريميير قهوة خضراء نكهة الموكا 15 كيس\nبريميير قهوة خضراء نكهة الموكا 30 كيس\nبرينجو لوسيون 120 مل س ج\nبرينو 10 اكياس س ج\nبرينوميجا شراب 120مل\nبزموت اوكسيد 120 مجم 56 قرص\nبسكوبان 10 مجم 20 قرص س.ج\nبكتى برو شرب 90 مل س ج\nبكتيكلور 125 مجم شرب 60 مل س ج\nبكتيكلور 250 مجم شراب س ج\nبكسى صابونة 100جم س ج\nبلاتينور 75 مجم 30 قرص س ج\nبلادوجرا 25 مجم 30 قرص س ج\nبلادوجرا 50 مجم 30 قرص\nبلافيكارد 75 مجم سعر جديد\nبلافيكس 75 مجم 28 قرص س ج\nبلاك اجين كريم للشعر الابيض 150 مل\nبلاكونيل 200 مجم 60 قرص س ج\nبلانكا كريم تبييض 50 جم سعر جديد\nبلتراسيد 4 قرص س ج\nبلسم شراب اطفال 120مل س.ج\nبلسم شراب كبار 120مل س.ج\nبلنك انتينسيف تيرز قطرة 10 مل س ج\nبلوبرس بلس 12.5/8 مجم 28 قرص س ج\nبلوبرس 16 مجم 28 قرص س ج\nبلوبرس 8 مجم 28 قرص س ج\nبلوبرس بلس 12.5/16مجم 28 قرص س ج\nبلوك الفا 30 كبسولة\nبلوكاتنس 160/5 مجم 28 قرص سعر جديد\nبلوكاتنس 80/5 مجم 28 قرص سعر جديد\nبلوكاتنس 160/10 28 قرص\nبلوكاتنس اتش سي تي 12.5/160/10 28قرص\nبلوكاتنس اتش سي تي 25/160/10 28قرص\nبلوكاتنس اتش سي تي 25/160/5 28قرص\nبلوكانزا بلس اسبراى للانف 75 مل\nبلوكسامين 30 قرص س ج\nبلوكيوم ديو 15 قرص سعر جديد\nبلومفيل 30 قرص\nبلومفيل ايرون 28 مجم 60 كبسولة\nبليتال 100 مجم 20 قرص س ج\nبليتال 50 مجم 20 قرص س ج\nبليفاديكسولين 10مل قطره س ج\nبلينكورست 125 مجم 30 قرص مضغ\nبلينكورست بلس125 /500 مجم 30 قرص مضغ\nبلينكورست كو2/ 125 مجم30 قرص مضغ\nبنتابرن مرهم 30 جم\nبنتافلو شراب 100 ملى سعر جديد\nبنتاكولد شراب 120 مللى س ج\nبنتاماكس شراب 120 مل س ج\nبنجيرايد 5و مجم 30 كبسوله س ج\nبنداكس 200 مجم اقراص س ج\nبنداكس شرب 60 مل كبير سعر جديد\nبنزانيل جل 80 جم\nبنفورا 30 قرص\nبنيدوفا محلول جفاف (تفاح) 360 مل\nبوبروفيوتال 150 مجم 30 كبسوله\nبوتارينو محلول جفاف 360 مل\nبوتاسيوم ام شراب 120 مل س ج\nبورجازون بلس مرهم 30 جم س ج\nبورجازون تريو كريم 15 جم س ج\nبوسبار 10 مجم 20 قرص س ج\nبوشيوريك 2.4 جم / 2.5 جم فوار280 جم س ج\nبوفى براند 10% محلول مطهر 250 مل بديل بيتادين\nبوفى براند 10% محلول مطهر 60 مل بديل بيتادين\nبوكا ريفريش معطر للفم 70مل\nبوكسيبو كريم مرطب 15 جرام بديل ميبو\nبولميبيور 20 كبسولة\nبولى تار شامبو ويزر 150 مل س ج\nبولى فريش مرهم للعين 5 جم\nبولي فريش اكسترا محلول للعين 30وحدة س ج\nبولي فريش سنجل دوز 20 وحدة س ج\nبولي فريش ادفانس نقط عين 10 مل س ج\nبولي فريش نقط عين 10 مل س ج\nبوليمارت جيل 25 جم\nبوليمارت جيل 50 جم س ج\nبولين سيروم\nبوم شاور جيل انتى بكتريا 250مل\nبون كال 500مجم 30 قرص\nبون كير 5و مجم 30كبسولة سعر جديد\nبون كير 25و مجم 30 كبسوله سعر جديد\nبون كير1 ميكرو جرام 30 كبسوله سعر جديدد\nبونابكس 70 مجم 4 قرص\nبونبروف 150 مجم 3 قرص\nبونجانزا 30 كبسولة\nبونجيل سبراى للحلق 60مل س ج\nبونفيت د 3 10000 وحده 30 قرص\nبونفيت د 3 نقط 15 مل اتش بى جى س ج\nبونفيت ك2 فيتامين د3 /30 كبسولة\nبونو فورت اقراص س ج\nبونوزوم 7 سرنجه معده للحقن\nبونيديفيتون نقط 4 زجاجة 2.5 مل\nبونينو شراب 120 ملى برتقال\nبوينتزام لصحه المفاصل 30 قرص س ج\nبوينتزام لصحه المفاصل 30 قرص س ق\nبى جى ريدنزو شامبو لقشرة الشعر 200 مل\nبى درى مكمل غذائى شراب 120 مل\nبى ريدى كريم 50 جم\nبى سيرب مكمل غذائى 120 مل شراب\nبى فريش غرغرة ازرق 250مل صغير س.ج\nبى فريش مضمضة احمر صغير س ج\nبى فريش مضمضة اخضر/صغير س ج\nبى فريش مضمضة ازرق 500 مل س ج\nبى كى ميرز 100 مجم 30 قرص س ج\nبى كير كريم 60جم س ج\nبى ميلت 30 قرص\nبي ايرون بلس 20 قرص\nبي جي كريم لحب الشباب 30 مل\nبي جي اكنت تونر 200 مل\nبي جي اويلي سكين كلينسر 200 مل\nبي جي دراي سكين كلينسر 200 مل\nبي جي ديودرانت رول اون كول 50 ملى1+1\nبي جي رول اون ديودرنت تفتيح 50 مل 3 قطع عرض\nبي جي سى اسيد 1+1غسول 309\nبي جي سى اسيد تونر 1+1عرض 293\nبي جي سى اسيد سيرم +سى اسيد كريم عرض\nبي جي سى اسيد ميسلار عرض 1+1\nبي جي سيكاسيلك لوشن 120 ملى\nبي جي شامبو 200 ملى عرض 1+1\nبي جي غسول للبشره الحساسه 200مل\nبي جي فارفالا جل 50جرام\nبي جي فشيال كلينسر 200 مل\nبي جي كريم تفتيح 30مل\nبي جي كونسيلر 101 عرض 1+1\nبي جي كونسيلر 104 عرض 1+1\nبي جي كونسيلر 107 عرض 1+1\nبي جي هير سيرم بالارجان 50 مل 1+1 عرض\nبي جي هير كونديشنر 200 ملى عرض 1+1\nبي جي يوريا كريم 100 مل\nبي جي يوريا كريم 100 ملى عرض 1+1\nبي كوم 6 امبوله س ج\nبيافليكس فورت 30 كبسولة\nبيافين كريم 40 جم\nبيانكا شراب 120 مل\nبيبانتين كريم 30 جم س ج\nبيبانتين لوشن 200 مل\nبيبتالايف 10 اقراص\nبيبتون خالى من السكر شرب 120مل س جديد\nبيبتون شراب 120 مل س ج\nبيبرا 20 مجم 28 قرص\nبيبريدين 2 مجم30 قرص س ج\nبيبزول 20 مجم 14 كبسولة س ج\nبيبزول 40 مجم 14 كبسوله س ج\nبيبزول 40 مجم 7 كبسولة س ج\nبيبون 30 كبسوله س ج\nبيبون بلاس 20 قرص س.ج\nبيبى كريم 60 جم\nبيبى ناب كريم لمنطقة الحفاض 50 جم\nبيبى ناديف سبراى 50 مل س جديد\nبيبى واي كريم 75 جم\nبيبي تمز اديك نقط بالفم للرضع 15 مل\nبيبي رليف 12.5 مجم لبوس شرجي 5 قمع\nبيبي رليف 25 مجم لبوس شرجي 5 قمع سعر جديد\nبيبي فاى نقط 10 مل\nبيبي فيت كريم تقشير 50 جم\nبيبيلاك 1 لبن 400 جم\nبيبيلاك 2 لبن 400 جم\nبيبيلاك 3 بيبيجونيور لبن 400 جم\nبيبيلاك اى سى لبن 400 جم\nبيتا تو 30 كيس\nبيتابون محلول مطهر 60 مل\nبيتادين مطهر 60 مل صغير س ج\nبيتاسيرك 16 مجم 60 قرص س ج\nبيتاسيرك 24 مجم 40 قرص س ج\nبيتافال مرهم 15 جم\nبيتافيوسين كريم 15 جم س ج\nبيتاكاروتين فورت 20 قرص\nبيتاكور80 مجم 30 قرص س جديدد\nبيتاليرج 30 قرص\nبيتميجا 25 مجم 30 قرص\nبيتولفكس 1 مجم/مل 2 أمبول عضل س ج\nبيتولفكس 2 سرنجه معده للحقن سعر جديد\nبيتولفكس مالتى فيتامين 30 قرص\nبيتولفكس مالتى فيتامين بلس 30 قرص س ج\nبيتيكس كريم 50 جم س ج\nبيجاكسين 1000 مجم 20 كبسوله س ج\nبيجترون 30 قرص تحت اللسان\nبيجو مارين ايزو سبراى 130 مل\nبيجو مارين هايبر سبراى 130 مل\nبيجو نوز براند ايزوتونيك اسبراي للانف 100مل\nبيجو نوز براند ايزوتونيك اسبراي للانف 30مل\nبيدالكين بودره تشطيف 12 كيس\nبيديا ستارت 1 لبن 350 جم س ج\nبيديا ستارت 2 لبن 400 جم س ج\nبيدياميل 1 لبن 400 جم س ج\nبيدياميل 2 لبن 400 جم س ج\nبيدياميل ال بى دبليو لبن 350 جم\nبيدياميل ايه ار لبن 400 جم س ج\nبيدياميل لبن للامهات 350 جم\nبيديكال شراب 100 مل س ج\nبيديكال شراب 100 مل س ق\nبيرال اكسترا 20 قرص\nبيرفكت محلول صغير 120 مل س ج\nبيرفكتيل 30 قرص س ج\nبيرفكتيل اكسترا 60 قرص\nبيرفوتادا 600 مجم 30 كبسولة\nبيرفورما اكسترا سبراى60مل س.ج\nبيرلايت كريم 25 جم س ج\nبيرلوك 40 مجم 14 قرص س ج\nبيرلوم سكن اند هير اند نيلز 30 كبسوله\nبيروليد 10 مجم 30 قرص قابل للتفتيت بالفم\nبيروليد 15 مجم 10 قرص قابل للتفتيت بالفم\nبيروليد 5 مجم 30 قرص قابل للتفتيت بالفم\nبيريدوفيت 30 كبسوله\nبيريفيبا 30 كبسولة\nبيريفيبا اس ال تى 30 رص تحت اللسان\nبيزوكارد 10 مجم 30 كبسوله س ج\nبيزوكارد 2.5 مجم 30 قرص سعر جديد\nبيزوكارد 5 مجم 30 قرص\nبيسبايلير 120 كبسولة\nبيستول 10 مجم 20 قرص س ج\nبيستول 2.5 مجم 20 قرص\nبيستول 5 مجم 20 قرص س ج\nبيستول بلس 2.5 / 6.25 مجم 20 قرص\nبيستول بلس 5 / 12.5 مجم 20 قرص س ج\nبيستول بلس 5 / 6.25 مجم 20 قرص س ج\nبيستينون 60 مجم 20 قرص س ج\nبيسكالدين 300 مجم 15 قرص سعر جديد\nبيسولوك 5 مجم 30 قرص س ج\nبيسولوك10 مجم 30 قرص س ج\nبيسويفت 1000 مجم 30 قرص\nبيفاتراسين بخاخ 150مل س ج\nبيكاستو مكمل غذائي 30 قرص\nبيكال كريم 40جرام\nبيكربونات الصوديوم 1000 مجم 30 قرص (اتكو فارم)\nبيكساسبير 2.5 مجم 30 قرص\nبيكساسبير 5 مجم 30 قرص\nبيكسيفانس 6 مجم / مل نقط عين 5 مل س ج\nبيكلو بخاخ للانف 42 مجم / 20 مل\nبيكولاكس نقط 15 مل س ج\nبيلاستيجيك 2.50 مجم 120 مل شراب\nبيلاستيجيك 20 مجم 20 قرص س ج\nبيلافي للاطفال 15 كبسولة\nبيلافي للنساء 15 كبسوله\nبيلودينس ريبير سيرم 60مل\nبيلي هيرناكين 30 قرص\nبيليفر 450 مجم 20 كبسوله\nبيلينو 10 كيس س ج\nبيلينو نقط 15 مل\nبين ريليفير كبسول س.ج\nبينادول 30 قرص\nبينفوميدريكس 30 قرص\nبينوكس نقط عين 4 % 10 مل س ق\nبيو بلاس انتى هير لوس سيرم ارجان 65 مل 1+1 عرض\nبيو بلاس بوتانيك اويل بلسم بالروزميري 100مل\nبيو بلاس سوف كيرلى (1) جل 150 مل 1+1 عرض\nبيو بلاس شامبو ضد القشره 200مل عرض 1+1\nبيو بلاس شامبو للشعر بالكرياتين 300 مل 1+1 عرض\nبيو بلاس فورت سيرم اسبراي 60مل\nبيو بلاس هارد فيرم لوك (3) جل 150 مل 1+1 عرض\nبيو بلاس ويت لوك (2) جل 150 مل 1+1 عرض\nبيو سترين مضمضه 125 مل غسوللفم\nبيواكسيلنس اكتيف فولات ب12 استحلاب 60 قرص\nبيواكسيلنس هيماتينيك 30 قرص\nبيوبركس 5 مجم 30 قرص س ج\nبيوبركس 7.5 مجم 30 قرص\nبيوبركس10 مجم 30 قرص س ج\nبيوتازوريللا 150 مجم 14 قرص\nبيوتاكسيمارك كريم 15 جرام س ج\nبيوتى لاف شاور جل 250 مل\nبيوتيكافلوكس 500مجم 7اقراص\nبيوتيكافلوكس 750مجم 7اقراص\nبيوتين 30 كبسول ايجي بي اي\nبيوتين بلس 4 مكمل غذائى 30 كبسولة س ج\nبيوتين دى زنك 30 كبسولة\nبيوتين فورت 60 كبسول سعر جديد\nبيوجليتا بلاس 500/15 مجم 30 قرص س ج\nبيوجليتا بلس 850/15 مجم 30 قرص س ج\nبيور 3 اكتيف 60 كبسولة\nبيور 3 اوميجا 3 ( 60 كبسوله ) 0\nبيور فرشة اسنان كبار مصنفر بالدستة سوفت\nبيورا كى 30 قرص\nبيورتنس ( كالسيوم ,ماغنسيوم,دى3)120كبسولة\nبيورتنس (كوكيو-10)100مجم30كبسولة\nبيورتنس (كوكيو-10)100مجم60كبسولة\nبيورتنس ال ارجنين 1000 ك 100 كبسوله\nبيورتنس اودرليس جارليك اكسترا 1000مج 100كبس\nبيورتنس بي بروبوليس 125 مجم 100 كبسوله\nبيورتنس بيوتين 10000ميكرجرام 100 كبسولة\nبيورتنس جرين تى 100كبسولة\nبيورتنس جينسنج كومبلكس و رويال جيلى50 كبسول\nبيورتنس زنك 25مجم100 قرص\nبيورتنس سبيرولينا 500مج 100قرص\nبيورتنس سوبر بيوتين 5000ميكرو 60 كبسولة\nبيورتنس فولات فوليك اسيد 400ميكروجم 250قرص\nبيورتنس فولات فوليك اسيد 800ميكروجم 250قرص\nبيورتنس فيتامين اى 1000وحدة 100كبسولة\nبيورتنس فيتامين دى3(10000وحدة)100كبسولة\nبيورتنس فيتامين دى3(5000وحدة)100كبسولة\nبيورتنس كروميوم 200 ميكرو 100قرص\nبيورتنس كومبليت بى 100 قرص\nبيورتنس ماغنسيوم 250 مجم 100 كبسولة\nبيورتنس ماكا اكسترات 1000 مجم 60 قرص\nبيورتنس ميلاتونين 3مجم 120كبسوله\nبيورتنس ميلاتونين 5مجم 120قرص\nبيورتنس هير سكن&نيلز 60كبسولة\nبيورتيه اوميجا شراب 120 مل\nبيورتيه ايرون شراب 120 مل\nبيورتيه برونكيال شراب 120 مل للكحة\nبيورتيه جنجرفينل ميكس شراب 120 مل\nبيورتيه كالسيوم بالبرتقال شراب 120 مل\nبيورلان كريم 30 جم س ج\nبيوريفامين 200 مجم 20 قرص\nبيوريفامين 550 مجم 20 قرص\nبيوسترونج 21 قرص\nبيوسيرتازول كريم 30 جم\nبيوفريز سبراى 118 مل 0 انترناشيونال\nبيوفيت ب 12 ديبوت 2 امبول\nبيوفيتا فيتامين جيلي 60 قطعة + 30 قطعة ادفانس\nبيوفيتا فيتامين جيلي 60 قطعة + 30 قطعة كيدز\nبيونال 30 كبسوله سعر جديد\nبيونكس الترا موستريزنج فيس كريم 50مل\nبيونكس اورجانيك انتى داندراف شامبو 300مل\nبيونكس اورجانيك انتى هير لوس 12امبول سيرم\nبيونكس اورجانيك انتى هير لوس داندراف شامبو 300مل\nبيونكس اورجانيك انتى هير لوس دراى شامبو300مل\nبيونكس اورجانيك انتى هير لوس كونديشنر 300مل\nبيونكس بريفينتيفا صن سكرين +50 دراي تاتش\nبيونكس بريفينتيفا صن سكرين +50اسبراى 200مل\nبيونكس تونر 200مل\nبيونكس رول اون رجالي 75مل\nبيونكس رول اون للبشرة الحساسة 75مل\nبيونكس ريبرينج اند سيبيم كونترول 30مل\nبيونكس زا نورديا 10% نيساميند 30مل\nبيونكس زا نورديا 10%اى اتش اى 2%بى اتش اى سيرم30مل\nبيونكس زا نورديا 2%هيلورونيك اسيد سيرم 30مل\nبيونكس زا نورديا 5%كافيين سيرم 30مل\nبيونكس زا نورديا تونر جلايكوليك اسيد 100مل\nبيونكس زا نورديا1%ريتينول سيرم 30مل\nبيونكس زا نورديا15% فيتا سى سيرم 30مل\nبيونكس كاركيد هيل كريم 50مل\nبيونكس كلينسنج فومينج جل 200مل\nبيونكس موستريزنج بادى كريم 250مل\nبيونكس هاند كريم 50مل\nبيونكس وايت اكسبورت اى كونتور كريم 15مل\nبيونكس وايت اكسبورت وايتنج كريم +30حماية 30مل\nبيونكس وايت اكسبورت وايتنج كريم سنسيتف اريا 50مل\nبيونكس وايت اكسبورت وايتنج نايت ريبير سيرم 30مل\nتاج فيتا شرب 120\nتادا 20 مجم 2 قرص ( تادالافيل ) 0\nتاداترونا 5 مجم 21 قرص\nتاداركت 20 مجم 2 قرص\nتادافوكادو 300 مجم 15 كبسولة\nتادالاندرو 5 مجم 30 قرص\nتادالونج 20 مجم 4 قرص س ج\nتادالونج 5 مجم 30 قرص\nتادامانس 20 مجم 4 قرص\nتادانيرفي 20 مجم 4 لزقة س ج\nتادانيرفي 5 مجم 30 لزقه\nتارج 160 مجم 14 قرص س ج\nتارج 40 مجم 15 قرص س ج\nتارج 80 مجم 14 قرص س ج\nتارجو 750 مج 10 قرصص سعر جديد\nتاردانزا 60مجم 3قرص\nتاروليمس مرهم موضعى 15 جم س ق\nتافاسين 500 مجم 5 قرص س ج\nتافاسين 750 مجم 5قرص س.ج\nتافلوبرو بلس قطرة احادية للعين 30 امبول\nتافنيك 500 مجم 5 قرص س ج\nتافنيك 500 مجم محلول ا فيال س ج\nتافونيزا 20 مجم 20 قرص س ج\nتافونيفلوكس 500مجم 7 قرص س ج\nتافونيفلوكس 750مجم 7 اقراص\nتافيكسينور 500 مجم 5 قرص\nتافيكسينور 750 مجم 5 قرص\nتالكوميدا كريم 100 جرام\nتالوبرام40 مجم 30 قرص\nتالينوروز غسول العناية للسيدات 250 مل\nتامسول 4 و مجم كبسول 3 شريط\nتامسولين 4 مجم 28 كبسولة س ج\nتانتم جيل 20 جم\nتانتم غرغره (فيردى) 125 مل سعر جديد\nتانتم وردى 10 مجم 5 كيس\nتايمر 5 مل قطرة عين س ج\nتتراسيكين 250 مجم 20 شريط\nتجريتول 200 مجم 30 قرص س ج\nتجريتول 400 اس ار 20 قرص س ج\nتراجينتا 5 محم 30 قرص س ج\nترافاتان قطره لا ترد\nترافوديرمال كريم 30جم س ج\nترافونورم قطرة\nترافيريا 200 مجم 10 اقراص\nترافيريا 550 مجم 30 قرص\nترانكس 30 قرص س ج\nتراى تكت صابون لحب الشباب100جم س ج\nتراى تكت صابون للاطفال 100جم\nتراى تكت صابون مطهر 100جم س ج\nتراى ليرج نقط عين سعر جديد\nتراي بى 6 امبول س ج\nترايتون 5 امبول ثلاجة س ج\nترايتون 100 مجم 30 قرص س.ج\nترايتون200 مجم30 قرص س جديد\nترايجارد 30 كبسولة\nترايجستا كير 201 كبسوله\nترايستارشو 200مل شراب س ج\nترايكتين 4 مجم 20 قرص س جديد\nترايكتين شراب\nترايكوجين جيل 50 جم س ج\nترايكوجين غسول للسيدات 200مل\nترايميلزما كريم جلد 30جم س ج\nتراينيز 20 قرص\nترايوسيبت 126 قرص 6 شريط س.ج\nترايوكلار 42 كبسول س ج\nترايوكوبافيت 1000ميكرو 30كبسولة\nتربتيزول 25 مجم 30 قرص س ج\nتربسالين 20 قرص س ج\nتربسالين بلس 20 قرص س ج\nتربسيميسك 20 قرص\nتربوسيتا باودر 150 جم تفاح\nتربوسيتا باودر 150 جم تمر\nتربوسيتا باودر 150 جم سوبيا\nتربوسيتا باودر 150 جم قهوة\nتربوسيتا باودر 150 جم ليمون\nتربيكومازيل 1 % سبراى 30مل س ج\nتربيوليفا 30 قرص\nترنتال 400 مجم اس ار 20 قرص س ج\nتروزاكروم 3 امبولات\nتروسبامكسين 20 مجم 20 قرص س جديد\nتروفيك سيليكون جيل 50جم\nترياكور 5/5مجم 10 قرص س ج\nتريب جولد 30 كبسوله لا يرد 3- 027\nتريباتينس 12.5/10/40 مجم 30 قرص\nتريباتينس 12.5/5/20 مجم 30 قرص س ج\nتريباتينس 12.5/5/40 مجم 30 قرص سعر جديد\nتريباتينس 25/10/40 مجم 30 قرص س جديد\nتريباتينس 25/5/40 مجم 30 قرص\nتريبتوفيم 1و0 مجم / مل 6 سرنجه\nتريبسوهيلث 20 قرص\nتريبسيكان مكمل للهضم30 قرص\nتريبليكسام 10/2.5/10مجم 30 قرص\nتريبليكسام 5/1.25/5 مجم 30 قرص\nتريبليكسيكام 5/2.5/10 مجم 15 قرص س ج\nتريتاس 2.5 مجم 14 قرص\nتريتاس 5 مجم 14 قرص\nتريتاس بروتكت 10 مجم 30 قرص\nتريتاس كومب 5/25 مجم 14 قرص\nتريتاس كومب ال اس 2.5/12.5 مجم 14 قرص\nتريتاس ماكس 25 / 10 مجم 30 قرص\nتريتو الس 1100/20 مجم 14 كبسولة\nتريتو الس 40 مجم 14 كبسولة س.ج\nتريتوسبوت كريم 15 جم صغيرر سعر جديد\nتريتيكو 100 مجم 20 قرص س ج\nتريس زيت شعر سبراى 250 مل\nتريفاتراسين بخاخ موضعى 85 مل\nتريفلوكان 150 مجم 1 كبسوله س ج\nتريفيز نقط اطفال 8 مل\nتريكا مساج جل 120 مل\nتريكا مساج سبراى 120 مل\nتريكزيمس 0.1% مرهم 30 جم كبير س ج\nتريكزيمس مرهم 20 جم صغير س ج\nتريكسوزولا 2.50 مجم 10 قراص\nتريكو جرو انتينس 6 امبول\nتريكو جرو شامبو ضد القشرة 200 ملى\nتريكو جرو فى سيرم للحية 30 مل س ج\nتريكو جرو في شامبو 200مل\nتريكو جرو في لوشن ضد القشرة 200مل\nتريكوبان سيرم للشعر 75 مل\nتريكوبان شامبو 200 مل\nتريليبتال 300 مجم 50 قرص س ج\nتريليجي اليبتا 200 / 62.5 / 25 ميكرو بخاخ\nتريندو 20 كبسولة س ج\nترينسيديا 550 مجم 10 قرص س ج\nتشكس اوميجا شراب 120 مل لل\nتشكس اوميجا شراب 250 مل لل\nتشكس بريث شراب 120 مل\nتشكس جرووي بطيخ شراب 250 مل\nتشكس جرووي نعناع شراب 250 مل\nتشكس فيت شراب 250 مل\nتشواتكس مضغ فراوله 30 قرص\nتكساكورت 1 % كريم 20 جم س جديد\nتكسور اتش ار سبراى 50 مل\nتكسور كير محلول 50 مل\nتكلو 30 قرص س ج\nتكنوفيولا 50 مجم 20 قرص س ج\nتلفاست 120 مجم اقراص س ج\nتلفاست 180 مجم 20 قرص س ج\nتلفاست شرب 100 مل س ج\nتمبورال شراب 60 مل سعر جديد\nتوب اب 500 مجم 30 كبسولة\nتوب اب 500 مجم 60 كبسولة\nتوب جنج 30 كبسولة س ج\nتوب جنج ادفانس تخسيس 30 كبسولة س ج\nتوب مود اقراص س ج\nتوب مود فورت 10 قرص\nتوباكين شراب 100 مل\nتوبرادكس مرهم س ج\nتوبرادكس نقط عين 5 مل س ج\nتوبراميت 100 مجم 10 قرص س.ج\nتوبراميت 25 مجم\nتوبرو 10 كيس س جديد\nتوبرين قطرة 5 مل س ج\nتوبميلانوكايين 5% كريم 15 جم\nتوبولانزا 24 كبسولة\nتوبى جينت ديليكيت رغوه منظفه 150مل\nتوبى جينت سيبيم رغوة منظفة 150 مل\nتوبيميثرين لوشن 50 مل ( اكتوميثرين ) 0\nتوتافيت 100 ملى شراب س ج\nتوتافيت 20 قرص\nتوتاكال 30 قرص س ج\nتوتال شرب 120 مل س جديد\nتوجوي 300 وحده / مل سولوستار 3 اقلام س ج\nتوداسيدون 40 مجم 20 قرص س ج\nتوداسيدون 80 مجم 20 قرص لاترد س ج\nتودى فاى 10مل نقط س ج\nتوربوشين كريم مرطب للبشرة 50 جم\nتوربينير 125 مجم 60 مل شراب\nتوربينير 250 مجم 60 مل شراب\nتوربينير 300 مجم 10 كبسولة\nتورسامولكس 10 مجم 20 قرص\nتورسامولكس 20 مجم 20 قرص\nتورسيريتك 10 مجم 30 قرص س.ج\nتورسيريتك 100 مجم 30 قرص س.ج\nتورسيريتك 30 مجم /3 مللي 5 امبول\nتورسيريتك 5 مجم 30 قرص س ج\nتورسيريتك 60 مجم 30 قرص\nتورفاست 10 مجم 14 قرص\nتورفاست 20 مجم 14 قرص\nتورفاست 40 مجم 7 قرص س ج\nتوسى اي بي ام شراب 100 ملى س جديد\nتوسى ستوب 20 قرص سعر جديد\nتوسى ستوب شراب 100 مل س ج\nتوسيفان ان شراب 125 مل سعر جديد\nتولا بديل زيت 150مل 2ق عرض967\nتولا بيبى شامبو 250 مل 2ق عرض\nتولا بيبي هير كريم شعر 120 مل عرض 1 +1\nتولا شامبو كبار ضد القشرة 250مل عرض 2ق\nتولا لوشن للشعر 120مل 2ق عرض219\nتولانجو سلم للتخسيس 30 كبسوله\nتولى فلاي غسول وجه 150 جم\nتومازين 20 قرص\nتومكس بلس سيكم 50 قرص س ج\nتومكس عادى 80 كبسوله س ج\nتونادوجيست 10 مجم 30 قرص س ج\nتويت تير اكس بي نقط عين 10 مل\nتويت تير الليرجي نقط عين 10 مل\nتويت تير نقط عين 10 مل س ق\nتوينزول محلول للعين سنجل دوز 30ق س.ج\nتي فور ثيرو 100 ميكروجرام 100 قرص س ج\nتيبو ستار مرهم 30 جم\nتيبوفورتين 40 مجم 30 قرص س ج\nتيبوفورتين انتنس 120 مجم 30 قرص س ج\nتيبوفورتين فورت 80 مجم 30 قرص س ج\nتيبوفورتين ماكس 240 مجم 30 قرص س ج\nتيبوفورتين نقط بالفم 30 م سعر جديد\nتيبونينا فورت 20 قرص سعر جديد\nتيتيانا لوشن 100مل\nتيجرال200 مجم 50 قرص س ج\nتيرا 20 قرص س ج\nتيراتام 750 مجم 20 قرص س ج\nتيراتام 500 مجم 30 قرص س ج\nتيراتام 500 مجم 5 امبول\nتيراتام 750 مجم اكس ار 20 قرص\nتيراتام اكس ار500 مجم 20 قرص س ج\nتيراتام شرب 120 مل س ج\nتيراليبسى 1000 مجم 20 قرص س ج\nتيراليبسى 100مجم شراب 120 مل\nتيراليبسى 500 مجم 30 قرص س ج\nتيراليبسى ممتد المفعول 500 مجم 20 قرص س ج\nتيراليبسى ممتد المفعول 750مجم 20قرص س.ج\nتيربن 14 قرص س ج\nتيرز جارد قطره 15مل س جديد\nتيرمينال سبراي 110 مل\nتيرمينال شامبو 200 مل\nتيروماكس 50جرام كريم063\nتيستريول 750 مجم فيال\nتيفو مساج جل 50 جم\nتيكافير 0.5 مجم 30 قرص س ج\nتيكافير 1 مجم 30 قرص\nتيكانيز بلاس سبراى 15 مل\nتيكانيز سبراى سعر جديد\nتيكليفا بلس نقط عين 2.5 مل\nتيكليفا نقط عين 2.5 مل س ج\nتيموجين 120 مل شراب س.ج\nتيمولول 5و% قطرة عين 5 مل س ج\nتينورمين 50 مجم 28 قرص س ج\nتينورمين 100 مجم 28 قرص س ج\nتينوريتك 14 قرص س ج\nتينياكيور كريم 20 جم س ج\nتينيفلوكساسين 20 قرص سعر جديد\nثرومبكس جل 40 جرام س ج\nثرومبكس كريم 40 جم\nثرومبو 75 مجم 30 قرص\nثرى دروبس نقط 400 مجم 30 مل\nثرى دروبس نقط 600 مجم 30 مل سعر جديد\nثيروكاربين 5 مجم 100 قرص\nثيوبنتال 500 مجم ايبكو 1 فيال\nثيوتاسيد 300 مجم اوريجينال 30قرص س ج\nثيوتاسيد 600 مجم اوريجينال 30قرص س.ج\nثيوتاسيد بلس اكس ار 30 قرص\nثيوتاسيد ليبوزومال 30 قرص\nثيوتاسيد مركب 300مجم 30قرص سعر جديد\nثيوتاسيد مركب 600 مجم 30 كبسولة س.ج\nثيوتكس 300 مجم 30 قرص\nثيوتكس فورت 600 مجم 30 كبسوله\nثيوديو 600 مجم 30 كبسوله س ج\nثيوديو كومب 600 مجم 30 كبسولة\nجابا بلاس 20 كيس\nجابا بلس شراب 120 مل\nجابيمدرا 10 مجم 105 كبسولة\nجابيمدرا 15 مجم 10 كبسولة\nجابيمدرا 5 مجم 30 قرص\nجاتيستار 5% قطرة 5مل س.ج\nجاتيكسيل 0.3% مرهم للعين 5 جم\nجاتيكسيل قطرة للعين 5 مل\nجاراميسين 20 مجم امبول سعر جديد\nجاراميسين 80 مجم امبول سعر جديد\nجاراميسين كريم 15 جم س ج\nجاراميسين كريم 30 جم س ج\nجاردوكسين شراب 150 مل\nجاردينس 10 مجم 30 قرص س ج\nجاردينس 25 مجم 30 قرص س ج\nجاروبرايد 50 مجم 30 قرص س ج\nجاسبوليد شراب 100 مل\nجاسبيرج اوميجا (3) 120 كبسولة\nجاسبيرج فيتامين د3+ ك2 / 60 قرص\nجاست ريج 100 مجم 30 قرص س ج\nجاست ريج 200 مجم 30 قرص س ج\nجاست سيل 20 قرص\nجاست فير شراب 120 مل\nجاستروبيكسي 10 مجم 28 قرص\nجاستروبيكسي 20 مجم 28 قرص\nجاستروبيوتك 550 مجم20 قرص\nجاستروبيوتك200 مجم 20 قرص س ج\nجاستروتيدين 20 مجم 6 أمبول لل\nجاسترولوك ق شريطين س جديد\nجاستروموتيل 10 مجم 20 قرص س.ج\nجاستروموتيل شراب 200 مل س قديم\nجاستن بلو شامبو 80 مل\nجاستن بلو شامبو للقشرة 175 مل سعر جديد\nجاستن بلو هير اكتيفيتور30 كبسوله\nجاستوريليف 30قرصصص\nجاسموفاك 5 مجم 30قرص\nجاسى كريم 50 جم\nجاسيفلاتيل 30 قرص س ج\nجافيسكون دبل اكشن شرب 150 مل س ج\nجافيسكون مضاعف القوه 24 كيس س ج\nجاكاراندا 0.5 مجم 2 قرص\nجاكستونين30 قرص\nجاكسنور ادفانس 20 قرص\nجاكسوليك 30 قرص س ج\nجاكودان جل 60 جم س ج\nجاكودان غسول للبشرة 150 مل\nجالفس 50 مجم 28 قرص س ج\nجالفس مت 500/50 مجم 30 قرص لا يرد\nجاما سمارت نقط بالفم 30 مل\nجامابيون 30قرص\nجاماترن 20قرص\nجاماجين جل 60 جم\nجاماستين ( استيل سيستاين300 مجم ) 10 كيس\nجامافير 20 كبسوله س ج\nجامب بونز 30 قرص\nجامب جوينتس 30 قرص\nجامب د3& ك2 30 قرص\nجاناتون 50 مجم 30 قرص س ج\nجاناجليب بلس 50 / 1000 مجم 28 قرص\nجانتوليف 50 مجم 30 قرص س ج\nجانفير جل للعين 10جم\nجانميت50 /1000 مجم 56 قرص لا يرد\nجانوفيا 50 مجم 28 قرص\nجاوتيفيد 40 مجم 30 قرص س ج\nجاوتيفيد 80 مجم 30قرص س ج\nجاوتيلس 30 قرص\nجاوريست 5 ملى 100 قرص\nجراند اند جلوسى هير سيرم 100مل\nجراند فيت حديد 120 مل\nجرانيتريل 2 مجم 5 قرص س ج\nجرانيتريل 3 مجم 6 امبول س ج\nجروبا اوميجا 3 60جاميز\nجروث فورميلا اطفال شوكولاته 400 جم س ج\nجروث فورميلا اطفال فانيليا 400 جم س جديد\nجروث فورميلا كبار دبليو جى شيكولاتة 400 جم س ج\nجروث فورميلا كبار فانيليا 400جم س ج\nجروث فورميلا للحوامل بالشوكولاته 250 جم س ج\nجروزا 20 قرص س ج\nجرومول 10 اكياس\nجريبكسون 30 كبسولة\nجرينوما مكمل غذائى 60 كبسولة\nجستافيمين 03و مجم / 075 و مجم 21 قرص\nجستيكول 10 مجم 14 قرص\nجستيكول 20 مجم 14 قرص\nجكيواورغوم كريم تفتيح للبشرة 70 جم\nجكيواورغوم كريم لتقليل نمو الشعر 75 جم\nجلابتيفيا 100 مجم 30 قرص\nجلابتيفيا بلس 50/500 30قرص س ج\nجلابتيفيا بلس1000/50 مجم 30 قرص س ج\nجلارجيفين 100 يونيت /1 مل 5 خرطوش\nجلاريل 1 مجم 30قرص س ج\nجلاريل 2مجم 30 قرص سعر جديد\nجلاريل 4 مجم 30 قرص سعر جديد\nجلاريل 6 مجم 30 قرص\nجلسرين لبوس فاركو رضع س جديد\nجلسرين لبوس كبار فاركو س ج\nجلو الكسير غسول للوجه 200 مل\nجلو اليكزير جل 50 جم\nجلو ايليكسير وايتننج جل كريم 50جرام\nجلوبابروب30مجم 120مل شراب\nجلوتا شاين 30 كبسولة\nجلوتا شاين اى كونتور 15مل كريم209\nجلوتا شاين كريم بشرة 50مل070\nجلورينتال سيرم للوجه 50مل\nجلوسورب كريم 30 جم\nجلوسى حمام كريم كرياتين 200جم\nجلوسى شامبو كرياتين 250مل\nجلوسى هير سيرم75مل\nجلوكوفاج 1000 مجم 30 قرص س جديد\nجلوكوفاج 500 مجم 50 قرص س جديد\nجلوكوفاج اكس آر1000 مجم30 قرص س ج\nجلوكوفاج اكس ار 500 مجم 30 قرص س ج\nجلوليزا غسول للبشره 150مل\nجليبتالينا 2.5 / 1000 مجم 30 قرص\nجليبتالينا 2.5 / 500 مجم 30 قرص\nجليبتاويست 10 قرص\nجليبتاويست بلاس 12.5 / 500 مجم 10 قرص\nجليبتس 50 مجم 30 قرص س جديد\nجليبتس بلس 50 / 1000 مجم 30 قرص س ج\nجليبتس بلس 850/50 مجم 30 قرص سعر جديد\nجليبتوميت 50 / 1000 مجم 30 قرص\nجليبتوميت 50 / 500 مجم 30 قرص\nجليبوفين 5 / 1000 مجم 30 قرص رميدا\nجليبوفين 500/2.5 مجم 30 قرص س ج\nجليبوفين 500/5 مجم 30 قرص\nجليفلوزامت 12.5 مجم /1000 مجم اكس ار 30 قرص\nجليفلوزامت 25 مجم / 1000 مجم 30 قرص سعر جديد\nجليفلوزينو 10 مجم 30 قرص\nجليفلوزينو 5 مجم 30 قرص س جديد\nجليماديل 1 مجم 30 قرص س ج\nجليماديل 2مجم 30 قرص\nجليماديل 3 مجم 30قرص\nجليماديل 4 مجم 30قرص س ج\nجليمباكير 10 مجم 30 قرص\nجليمباكير 25 مجم 28 قرص س ج\nجليمباكير بلس 5/10 مجم 30 قرص\nجليمباكير بلس 5/25 مجم 30 قرص س ق\nجليمبوزين 10 مجم 30 قرص\nجليمت 30 قرص سعر جديد\nجليمت فورت 30 قرص س ج\nجليميبرايد بلس 30/4 مجم 30 قرص س ج\nجلينوساليك مرهم 15جم س ج\nجن شامبو ضد القشرة 250مل\nجنادور جل لحب الشباب 50 جرام\nجنادور غسول بشرة 200 ملى\nجنتاكيور كريم 30 جم\nجنتاميسين 80 مجم / 2 مللي 3 امبول 2 مل\nجنجر 30 قرص سعر جديد\nجنجى كير مضمضة بالقرنفل 360 مل\nجنجى كير مضمضة بالنعناع 360 مل\nجنجيجيل جل لتسنين الأطفال 20 مل\nجنجيجيل جل للثة للكبار 20مل س ج\nجنجيجيل مضمضة(جل مائى)150مل\nجنكو بلس كبسول س ج\nجنكو نقط 30مل\nجنكوبيلوبا برين باور 30 كبسولة سعر جديد\nجنكورافيا 20 كبسولة\nجنكورافيا نقط 30 مل\nجو ايزى مساج جل 60جرام\nجو ستيب مكمل غذائى نقط 30 مل\nجوافة شراب 120 مل س.ج\nجوافلكس شراب120مل س ج\nجوبيتاك 60 قرص\nجوبيرويد فيتامين 30 كبسولة\nجوبيميل اقراص 30 قرص\nجوتال لوسيون 75 مل\nجوتلور شراب 100 مل\nجوجل جل للفم 20 جم\nجوزالين شراب 120 مل\nجوسبرين 81 مجم 60 قرص س ج\nجوفدركسن 400 مجم 30 قرص\nجوكادو للمفاصل والغضاريف 20 كبسولة\nجولد غسول 250 مل\nجولد غسول اكستند 120 مل\nجولد فوم غسول للسيدات 150 مل\nجولد هيدرو جل 100 جم\nجولدن دروب سيرم للبشرة 30 مل\nجولدن دروب كريم تفتيح للبشرة 30 مل\nجولدن دروب لتساقط الشعر 6 فيال\nجولى ابل سيدر/فنيجر جاميز 60 قطعة للمضغ\nجولى اشواجندا جاميز 60 قطعة للمضغ\nجولى بيتس سى اوكيو 10 جاميز 60 قطعة للمضغ\nجولى كومبليت مالتى جاميز سيدات 60 قطعة للمضغ\nجومامور 10 اقراص للكحة\nجونابى فيتامين بي ود 20كبسوله\nجونميرا بودرة 10 كيس س ج\nجونميرا بودرة 10 كيس س ق\nجويبوكس60 مجم 6 ق+ كيمبوريك20 مجم\nجوينت جارد 30 كبسوله\nجوينت جارد الترا 30 كبسوله\nجوينت جارد بلس 30 كبسوله\nجوينتا 30 قرص س ج\nجوينتدرايف 30 قرص\nجوينتنال 30 قرص\nجى بى سى كريم 50 جم س ق\nجى سى مول فوار 6 كيس سعر جديد\nجيباريلون 10 قرص للمضغ س ج\nجيبتى كال دى بلس 30 قرص س ج\nجيبتى كال دى كيدز شراب 120 مل\nجيبتى ليبوزومال ايرون كيدز شراب 120مل\nجيبرافستن 10 مجم28 قرص\nجيبرافستن 20 مجم 28 قرص\nجيبرافستن 40 مجم 28 قرص\nجيت وايت كريم تفتيح للبشرة 30 جم\nجيتروسيتام 400 مجم 20 قرص\nجيتروسيتام 800 مجم 20 قرص\nجيراجينين شراب120 مل\nجيردكير5 مجم30 قرص س ج\nجيرلى شامبو للشعر 250 مل\nجيرلى كريم شعر 100جم\nجيرون كبسولة\nجيزوميزول40 مجم 14 كبسوله\nجيسترانيل تنظيم حمل21 قرص س ج\nجيسكابروفين 25 مجم20قرص س ج\nجيفلوج 10 مجم 30 قرص\nجيفلوج 25 مجم 30 قرص\nجيلون اوميجا3+ فيتامين (هـ ج د) 120 ق\nجيلون اوميجا3+ فيتامين (هـ ج د) 60 ق\nجينتازون كريم 15 جم\nجينكوستازين 500 مجم 30 كبسوله\nجينكونور 30قرص\nجينكونورو بلس مكمل غذائي 30كبسوله\nجينوبروجست 2 مجم 28 قرص\nجينوترا زوناجين 600 مجم 3 بويضات مهبلية\nجينودوفا 30 قرص\nجينوزول 200مجم 6لبوسة س جديد\nجينوزول كريم مهبلى س ج\nجينوفيل ادفانس 10 كيس سعر جديد\nجينوفيل ادفانس 30 كيس س جديد\nجينوفيل اوريجينال 50 قرص س ج\nجينوفيل اوريجينال شراب 250 مل س ج\nجينوفيل وومان 10 اكياس س ج\nجينوفيل وومان 30 كيس س ج\nجينوكونازول 80 مجم 3 لبوسة س ج\nجينوكونازول 4 مجم كريم س ج\nجينيبين كولاجين 10 اكياس\nجينيبين 60 كبسوله\nجينيرا 21 قرص س ج\nجينيكا مويست كريم 100جرام\nجيوبروست 30 قرص س ج\nجيونير هير سيروم\nجيونيز جيل 50جم\nحلبه ميكس 20 قرص س ج\nحمض الفوليك 5 مجم ايبكو 20 قرص\nحمض الفوليك500 مجم 20 قرص ميباكو س ج\nحياة سيباكلار هيدرا +بيروفينج +اكسفلوتينج+تونيك\nحياة اجيال ريتش كريم 50 مل388\nحياة بوديم ستريتش مارك كريم 200مل\nحياة بوكس هاند كريم+فوت كريم 75مل\nحياة تريكس انتي هير لوس امبولات 15*5مل\nحياة تريكس شامبو انتى داندراف 200مل869\nحياة تريكس شامبو انتى هير لوس 200مل845\nحياة تريكس شامبو ريفيتاليزينج معالج 200مل\nحياة تريكس شامبو فوليوميزنج مكثف 200مل 883\nحياة تريكس كونديشنر فوليوميزنج مكثف 200مل821\nحياة تريكس لوشن ضد القشره 120 مل\nحياة تريكس لوشن هيرلوس 120مل 838\nحياة تريكس هير ماسك 250مل\nحياة سترالاين ايمولينت كريم 500مل401\nحياة سترالاين ايمولينت كريم فيس& بادى 200 مل8050\nحياة سترالاين بادى ميلك 500مل395\nحياة سترالاين ريتش كلينسر فيس& بادى 200 مل8067\nحياة سترالاين مويستشريزينج بادى ميلك 200 مل8357\nحياة سترالاين مويستشريزينج ليب بالم 5 جم 8296\nحياة سترالاين هاند كريم 75 مل8326\nحياة سيباكلار أكتيف أويلى&أكنى جل 50 مل8036\nحياة سيباكلار اكسفلونينج كريم+بيوريفينج جل عرض\nحياة سيباكلار اكسفوليتنج جومانت كريم 50 مل8371\nحياة سيباكلار بيوريفينج كلينسينج جل 200 مل8043\nحياة سيباكلار بيوريفينج ميسلار 200مل\nحياة سيباكلار تونيك لوشن 200 مل8142\nحياة سيباكلار هيدرا كريم 50 مل+مرطب شفاه\nحياة سيباكلار هيدرا كريم 50 مل8128\nحياة سيكا لاب سوزنج بادي ميلك200مل 329\nحياة سيكالاب كريم 50 مل302\nحياة سيكالاب جيل 50 مل\nحياة ميلاتكس رول اون 1+1 اوريجنال وفروتي\nحياة ميلاتكس رول اون 1+1 اوريجنال ولافندر\nحياة ميلاتكس رول اون 1+1 اوريجينال وروز\nحياة ميلاتكس رول اون 1+1 اوريجينال وعود\nحياة ميلاتكس رول اون 1+1 اوريجينال وياسمين\nحياة ميلاتكس رول اون أورجينال 60مل\nحياة ميلاتكس رول اون روز 60مل\nحياة ميلاتكس رول اون لافندر60 مل\nحياة ميلاتكس رول اون ياسمين 60مل\nحياة ميلاتكس رول ون عود 60مل\nحياة ميلاتكس لايتننيج فوم 200مل\nحياة ميلاتكس لايتنينج بادى ميلك 200مل\nحياة ميلاتكس لايتنينج بيكيني كريم 50مل\nحياة ميلاتكس لايتنينج كلينسر 200 مل 8029\nحياة ميلاتكس لايتيننج ماسك 50 مل\nحياة ميلاتكس لايتينينج كريم 50 مل8012\nحياة ميلاتكس+50 لايتينينج كريم 50 مل8425\nحياة يوريبار بادى كريم 10% يوريا 200 مل\nحياة يوريبار فووت كريم 10% يوريا 75 مل\nحياة يوريبار كريم مرطب بشرة جافه 500مل 418\nحياة يوفى برو افتر صن ملت ان جل 200 مل\nحياة يوفى برو انفيسبل هيدريتينج +50ميلك 200مل 1+1\nحياة يوفى برو دراى تاتش+50 كريم 50 مل\nحياة يوفى برو لايت تيكستر +50كريم 50مل1+1\nحياة يوفي برو اس بى اف+50ميلك اسبراى 200 مل\nحياة يوفي برو اويل كنترول جل كريم اس بى ف50+ 50مل\nحياة يوفي برو صن سكرين اطفال اسبراي 200مل 319\nحياة يوفي برو لايت تيكيستشير+50 كريم 50 مل\nحياة يوفي برو ميلك اس بي اف50حماية 200مل\nحياة يوفي برو هيدريشن الترا كريم اس بى اف 50+ 50مل\nخميرة اونست 30 قرص س ج\nخميرة مارسالا 60 قرص\nخميرة ميباكو 60 قرص س ج\nد3 & د ك2 20 قرص\nدابابليكس 10 مجم 30 قرص\nدابابليكس مت اكس ار 10 / 1000 مجم 30 قرص\nداباجليف 10 مجم 14 قرص س ج\nداباجليف 10 مجم بلاس 14 قرص س ج\nداباجليفلوزين 10 مج 30قرص\nدابافلداكتين 10 مجم 28 قرص س ج\nدابافلداكتين 5 مجم 28 قرص س ج\nدابافلداكتين بلس 5/1000مجم 28 قرص\nدابافلداكتين بلس 850/5 مجم 28 قرص س ج\nدابسوكيرل 5 % جيل موضعي 30 جم\nدابوكستارد 60 مجم 3 قرص سعر جديد\nداترينى فيتامين 30 قرص س ج\nداجو ايست شيكولاته 10 اكياس\nداجو ايست فانيليا 10 اكياس\nداجو ايست فراوله10 اكياس\nداجو بلس شامبو 250مل\nداركوفيدا مكمل غذائى للشعر 30كبسولة614\nدافاليندى 10000 وحده دوليه 30 قرص س ج\nدافاليندي 200 ألف وحده ( ا ) امبول س جديد\nدافاليندي 5000 وحده دوليه 30 قرص س ج\nدافركس 15 قرص س ج\nدافسك 100 مجم 20 كبسولة\nدافلوفيكس 30 قرص س ج\nدافلون 1000 مجم 30 قرص س ج\nدافلون 500 مجم 30 قرص س ج\nدالاسين سى 300 مجم 10 كبسولة س ج\nدالو لايف 10 اكياس\nدان اوف شامبو للقشرة س ج\nداناسيترون 8 مجم /4 مل 5 أمبولة\nدانبيتو شراب 120 مل\nدانتريلاكس 25 مجم 30 كبسوله س جديد\nدانتريلاكس كومباوند 30 كبسوله س ج\nداند مون شامبو ضد القشرة 120 مل\nداندسيتا امبولات للشعر 5 امبول\nداندسيتا شامبو ضد القشره 150 مل س ج\nدانست 4 مجم 6 امبول س ج\nدانست 8 مجم 6 امبول\nداودي د3 نقط 10مل\nداونبيتس 1000/10 مجم 20 قرص\nداونبيتس 1000/25 مجم 20 قرص\nداونستيرولين 20/10 مجم 28قرص\nداونستيرولين 40/10 مجم 28قرص س جديد\nداونوبرازول 20 مجمم 14 كبسولة سعر جديد\nداونوبرازول 20 مجمم 7 كيس سعر جديد\nداونوبرازول 40 مجم /1100 مجم 14 كبسولة\nداونوبرازول 40 مجمم 7 كيس\nدايت سويت 100قرص\nدايت سويت 350قرص س.ج\nدايجست رو 30 قرص\nدايجستوزيم 20 قرص س ج\nدايجينورم شراب 120 مل س جديد\nدايسنون 3 امبول\nدايفوبيت مرهم 15 جم صغير\nدايموند ايميفوليك 30 كبسولة\nدبل بيوتى اناجنيك برو لوشن للشعر 120 مل\nدبل بيوتى اناجينك برو امبولات للشعر 11 امبول\nدبل بيوتى انتى ايجينج سيرم للبشرة 40 مل\nدبل بيوتى انتيميت كير كريم تفتيح 55 جم\nدبل بيوتى سيبيو ريفينر جل للوجه 60 مل\nدبل بيوتى سيبيو ريفينير فوم كلينسر150 مل\nدبل بيوتى وايتنينج فوم كلينسر 120 مل\nدبل كير جل مرطب للجلد 50 جم\nدرامينكس 20 قرص س ج\nدرلجي 60 مجم 6 قرص سعر جديد\nدرموكالم لوسيون 120 مل س ج\nدروبيفلوكس قطره\nدروسباديول 3مجم21 قرص/منع حمل-ياسمينا\nدروسبيفيم تنظيم حمل 21 قرص\nدروسبينيتا 4 مجم 28 قرص س ج\nدرينكينج مشروب اعشاب للاطفال 100جم\nدكتاكورت كريم- ثلاجة س ج\nدكتور اكسجين فيتامين د نقط 15 مل\nدكتور زنك بيبي كريم 60 جم\nدكتور لونج زيت للشعر 100 مل\nدكتور لونج مسكارا 10 مل\nدكسترافاست 25مجم 20قرص س ج\nدكسيوم 500 مجم 30 كبسوله س ج\nدلبانتو 40 مجم 14 قرص س ج\nدلبانتو20 مجم 14 قرص س ج\nدلتارينو بخاخ س ج\nدلتازون شرب 120 مل س ج\nدلتازون 75 مجم 10 قرص س ج\nدلتافيت ب12 /30 قرص س ج\nدلتافيت بلس 30 قرص\nدلتاكلاف 457 مجم 80 مل سعر جديد\nدلتاكلاف 642.9مجم/5مل75مل شراب سعر جديد\nدلتاكلاف1 جرام 14 قرص\nدن كريم 50 جم\nدنتينوكس نقط س ق\nدوبا بلس شراب 120 مل\nدوباجون 20 قرص\nدوجماتيل 200 مجم فورت 10 قرص س ج\nدوجماتيل 50 مجم 30 كبسولة\nدوجوبيرى 20 كبسولة\nدوجوفولا 20 قرص\nدوجوفيرتين 20 قرص\nدوجوفيم 30 كبسوله\nدوجونير 20 كبسوله\nدودج لوسيون 120 مل س ج\nدورا فيتامين ج+د3+كالسيوم 60 قطعة مضغ\nدورزولامول نقط 5مل\nدورميفال20 كبسول س ج\nدوزوفا اشواجاندا 30 كبسولة\nدوزوفا اشواجاندا 60 كبسوله\nدوزوفا فليكسيتا 30 قرص\nدوزوفا كوكيو 10 (30 ) كبسولة\nدوزوفا مان ماكس 30 كبسولة\nدوزوفا ميلاتونين 5 مجم 60 كبسوله\nدوزوفا وومان ماكس 30 كبسولة\nدوزين 1 مجم 20 قرص س ج\nدوزين 2 مجم 20 قرص س ج\nدوسبتالين ريتارد 200 مجم 30 كبسولة س ج\nدوستينكس 5و مجم 2 قرص س ج\nدوفاستون 60 قرص س ج\nدوفاكونترا 1 امبول\nدوفلاك شراب 200 مل س ج\nدوكسي مايسين 100 مجم 10 كبسولة\nدوكسيرازول 30 مجم 14 كبسولة س ج\nدوكسيرازول 60 مجم 14 كبسولة س.ج\nدوكسيكوست 200 مجم 10 قرص\nدوكوفى 30 قرص س ج\nدولاباكتين 400 مجم 5 قرص\nدولاجين للمفاصل 10 كيس س ج\nدولار اي كونتور 15جرام كريم\nدولار فوم كلينسر 150مل\nدولار للمناطق الحساسه كريم 5% 30جرام\nدولار وايت كريم 5% 60جرام\nدولار وايت كريم تفتيح 10% 30جرام\nدولار وايتيننج كريم 10% 60جرام س ج\nدولسيرك 30 كبسولة\nدولسيل 1 مجم 30 قرص سعرجديد\nدولسيل 2 مجم 3 شريط\nدولسيل 3 مجم 30 قرص سعر جديد\nدولسيل 4 مجم 30 قرص س ج\nدولسيل 6 مجم 30 قرصصص\nدولفين ك 6 امبول س ج\nدولفين 12.5 مجم 10 اقماع س ج\nدولفين 25 مجم 10 اقماع س جديد\nدولفين 3 % جيل 30 جم س.ج\nدولفين 50 مجم 20 قرص س.ج\nدولفين 50 مجم اقماع س ج\nدولفين 75 مجم لبوس 5 قمع\nدولوسيف مساج جل 60جرام\nدولوكسبرين 20 مجم 28 كبسوله\nدولوكسبرين 30 مجم 28 كبسوله س جديد\nدولوكسبرين 60مجم 28 كبسولة\nدولوكسيفيوتال 30 مجم 30 كبسوله\nدولوكسيفيوتال 60 مجم 30 قرص\nدوليبران 1 جم 20 قرص صص\nدومبيريدون 20 قرص\nدومرايوس سبراي 60 مل\nدوميجا 60 مجم / 100 مجم 8 قرص\nدونازيل 5 مجم 30 قرص س ج\nدونهايمر 5 مجم 30 قرص\nدونيفوكسات 40 مجم30 قرص سعر جديد\nدونيفوكسات 80 مجم 30 قرص سعر جديد\nدى 3 او دى اف 20فيلم\nدى اتش جرين كافى 30كبسوله\nدى اتش جرين هيربس 20كبسوله\nدى جى ووش فلورايد مضمضة 125 مل\nدى جى ووش منتول مضمضة 125 مل\nدى ديب 2500 وحدة/ 5و مل نقط 10 مل\nدى ديب 1000 وحدة 30 كبسولة\nدى ديب 10000 وحده 30 كبسوله س جديد\nدى ديب 4000 وحدة 20 كبسوله\nدى كى ميلت 30 قرص\nدي 3 تاج نقط 30 مل\nدي 3 سورس سبراي للفم 30 مل\nدي كي ديو نقط 15 ملى س جديد\nدي كي وايت 30قرص\nديابيتونورم 15 قرص سعر جديد\nديابيتين 15 مجم 30 قرص3 شريط\nديابيلا شامبو & شاور للاطفال 200 مل\nديابينور2مجم30 قرص س ج\nديابينور3مج 30قرص\nديازوسيرين 50 مجم 20 كبسوله\nدياستوب شراب س.ج\nدياسميكت 10اكياس س ج\nدياسميكت 60مل شراب سعر جديد\nديافانس 5/500 مجم 30قرص\nديافلوزاميت 1000/5 مجم 30 قرص سعر جديد\nديافلوزاميت 1000/10 مجم 30 كبسولة\nدياكالديرم مرهم 20 جم س ج\nدياكس شراب 60 مل س ج\nدياكيوريماب 10 مجم 30 قرص س ج\nدياكيوريماب 25 مجم 30 قرص س ج\nدياكيوريماب بلس 10 / 5 مجم 30 قرص\nدياكيوريماب بلس 25 / 5 مجم 30 قرص\nديامونركتا 20 مجم 2قرص س جديد\nديامونركتا 5 مجم 30 قرص باكت56\nديامونريكتا 20 مجم 4 قرص سعر جديد\nدياميكرون 30 مجم ام ار30 قرص س ج\nدياميكرون ام ار 60 مجم 30 قرص س ج\nديب فريز جيل فارماكون 125 جم س ج\nديب فريز سبراى فارماكون 125 مل س ج\nديب فريز كولد سبراى 150 مل\nديبادولز كريم مساج 100 جم\nديبافالى بلس1000/50 مجم 28 قرص س ج\nديباكوليف 750 مجم 10 قرص س ج\nديباكين نقط س ج\nديبراتيوكس 10 مجم 20 قرص\nديبراتيوكس 15 مجم 20 قرص س ج\nديبراتيوكس 20 مجم 20 قرص\nديبرام 20 مجم 20 قرص س ج\nديبرام 40 مجم 20 قرص س ج\nديبروزون كريم 30 جم كبير\nديبروزون مرهم 10جم س.ج\nديبروساليك لوسيون 30 مل سعر جديد\nديبروساليك مرهم 30 جم\nديبو بن 1.2 م 1 فيال س ج\nديبو كريم 30 جم\nديبوفيت ب 12- 5 امبوله سعر جديد\nديبوفيت بلس 30 قرص استحلاب\nديبوكايين 2 % 1 فيال 50 مل س ج\nديبيسكون شراب 120 مل\nديتروسيتول ريتارد 4 مجم 14 كبسولة12/2026\nديجريزيان 1 مجم 28 كبسوله سعر جديد\nديجست ايز 20 كبسولة سعر جديد\nديجليفلوز 10 مجم 30 قرص سعر جديد\nديجليفلوز 5 مجم 30 قرص سعر جديد\nديجليفلوز بلس 5 مجم / 850 مجم 30 قرص\nديجليفلوز بلس اكس ار 10/1000 مجم 30 قرص\nديجليفلوز بلس1000/5مجم 30قرص سعر جديد\nديجورا امبولات للشعر 5 امبول\nديجيكوماج 20 قرص مضغ\nديدر كريم ملطف للجلد بشمع العسل 75جم سعر جديد\nديرما اكتيف اكتى ريبير ايمولينت اكستريم200مل\nديرما اكتيف اكتى ريبير سموثنج كريم 200مل\nديرما اكتيف اكتى ريبير سوسنج كلينسر جل200مل\nديرما اكتيف اكتى ريبير سيرم ترميم 30مل786\nديرما اكتيف اكتى ريبير سيكا كريم 50مل\nديرما اكتيف اكتى ريبير فوت كريم 60مل\nديرما اكتيف اكتى ريبير ليب بالم 15مل\nديرما اكتيف اكتى ريبيرفيس هيدرو جيل50مل\nديرما اكتيف اكتى ريبيرهاند كريم 60مل\nديرما اكتيف اكتى سولير +50 لايت اسبراى125مل\nديرما اكتيف اكتى سولير الترا اسبراي 150مل\nديرما اكتيف اكتى سولير الترا فلويد دراي تاتش 50مل\nديرما اكتيف اكتى سولير الترا فلويد لايت تينتد 50مل\nديرما اكتيف اكتى سولير+50 ميلتنج كريم 50 مل 168\nديرما اكتيف اكتى كلير جلوبال اى سى كريم جيل 50مل\nديرما اكتيف اكتى كلير جنتل كلينسيج جيل 200مل\nديرما اكتيف اكتى كلير كلينسينج فومينج جل250مل\nديرما اكتيف اكتى كلير كوركتينج سيرم 30مل\nديرما اكتيف اكتى كلير هيدرا كريم جيل 50 مل\nديرما اكتيف اكتى وايت ديبجمنتنج كريم 50مل\nديرما اكتيف اكتى وايتنج 2*1 بادى ميلك200مل\nديرما اكتيف اكتى وايتنج اى كونتور كريم 15مل\nديرما اكتيف اكتى وايتنج فومينج جيل 200مل\nديرما اكتيف اكتى وايتنج كوركتينج سيرم 30 مل\nديرما اكتيف اكتي جلو اى كونتور كريم 15مل\nديرما اكتيف اكتي جلو داى كريم 50مل\nديرما اكتيف اكتي جلو ريدانس بوستير سيرم 30مل\nديرما اكتيف اكتي جلو ميسيلار فوم 150مل\nديرما اكتيف اكتي جلو نايت كريم 50مل\nديرما اكتيف اكتي وايت رول اون 60مل250\nديرما اكتيف بادي ميلك 200 مل + رول اون 60 مل 830\nديرما اكتيف بيبى جينتل شامبو250مل\nديرما اكتيف بيبى ديابر سوزنج كريم75مل\nديرما اكتيف بيبى فيس سوزنج كريم75مل\nديرما اكتيف بيبى موسترازينج لوشن250مل\nديرما اكتيف بيبى هيد ووش 2*1 250مل\nديرما اكتيف بيبى هير سيرم120مل\nديرما اكتيف تريكو هير اند نيلز مكمل غذائى 60قرص\nديرما اكتيف تريو اكت انتى داندرف شامبو 200 مل\nديرما اكتيف تريو اكت انتى هير لوس شامبو 200 مل\nديرما اكتيف تريو اكت انتى هير لوس لوشن 120 مل\nديرما اكتيف تريو اكت هير ريبيرنج ماسك 150 مل\nديرما اكتيف سويت كونترول رول اون انتينس 60مل\nديرما اكتيف سويت كونترول رول اون تريبل افكت 60مل\nديرما اكتيف سويت كونترول رول اون ريفرشينج 60مل\nديرما يلد كريم مرطب 30جرام\nديرما يلد كريم مرطب 50جرام\nديرماسوفت بلاس كريم 100 جم\nديرماسوفت كريم 60جم\nديرماوايت غسول 200 مل 861\nديرمو سكار جل 50 جم\nديرموفكس بودر 15 جم\nديسا 5 مجم 20 قرص س ج\nديسا شراب 100مل س.ج\nديسبركام 20 مجم ا قراص س ج\nديسبركام 10 مجم 20 قرص س ج\nديسبريلون د 20 مجم 20 قرص س ج\nديسبريلون او د 20 مجم 30 قرص\nديسبريلون او د 5 مجم 30 قرص س ج\nديسلوراستامين شرب 120 مل\nديسيدو هابى سبراي 60مل س ج\nديفاكوت 500 مجم ممتد المفعول 20 قرص\nديفلوستيرو 5مل نقط س ج\nديفلوكان 150 مجم 1 كبسوله س ج\nديفلوكان 2 مجم محلول 1 فيال 50 مل\nديفلوكان 50 مجم 7 كبسولة س ج\nديفوزين كريم 30 جم\nديفيتون دى فورت نقط 20 مل 4000وحده\nديفيتون دي 200 وحده / نقطه 10 مل س ج\nديفينس سكالب امبول 5 امبول\nديفينس سكالب شامبو 250 مل\nديفينس سكالب لوشن 120 مل\nديفينس سكالب ليف ان 300 مل\nديكاديل كرونو 500 مجم 30 قرص س ج\nديكافورتيس 1 جم / 4 مل 1 امبول\nديكساترول مرهم عين س ج\nديكساتوبرين قطرة 5 مل س ج\nديكساتوبرين مرهم عين س ج\nديكساثالم محلول للعين 5 مل س ج\nديكسازون 60 قرص صص س ج\nديكسافلوكس قطره س ج\nديكساميثازون 3 امبول العامرية س ج\nديكساميثازون ام يو بى(المهن ) 5 أمبول س ج\nديكساميثازون ايبيكو 5 أمبول س ج\nديكساميثازون ايناد 3 امبول\nديكساميثازون سيجما 5 أمبول\nديكسانوكورتين 8مجم 3 امبول\nديكساويست 30 مجم 14 كبسولة\nديكساويست 60 مجم 14 قرص\nديكستروميلون شرب 100 مل\nديكسفيت فيتامين( د3) 10000وحدة 20قرص\nديكسكيتو كير 25 مجم 30 قرص س ج\nديكسيجلوفوزن 10 مجم 30 قرص\nديكسيجلوفوزن 5 مجم 30 قرص\nديكسيجلوفوزن بلس 10 / 1000 مجم 30 قرص\nديكسيجلوفوزن بلس 10 /500 مجم 30 قرص\nديكلاسيوم 50 مجم 30 قرص س ج\nديكلاك 150 مجم 20 قرص س ج\nديكلاك 75 مجم30 قرص س ج\nديكلوبرو 150مجم اي دى 20قرص\nديكلوبرو 75 مجم اى دى 20 قرص س ج\nديكلوبرو جيل 50جرام\nديكلورابيد 50مجم 30قرص س جديد\nديكلوفيراز 50 مجم 30 قرص\nديكلوفين 100 مجم لبوس 5 قمع س ج\nديكلوفين 75 مجم / 3 مل 3 امبول س ج\nديكلوفين بلس 50 مجم اقراص س ج\nديكلونتريوم 75مجم اس ار 20قرص س ج\nديكوراى انافيس شامبو 200مل\nديكوراى انافيس كونديشنر200مل\nديكوراى جيل تونيفاينج هير لوس 30مل581\nديكونادال 10 مجم 21 قرص\nديلاترول 25 مجم 30قرص س ج\nديلاترول 6.25 محم 20 قرص س ج\nديلاريكس 5 مجم30 قرص سعر جديد\nديلبى 60 مجم 6قرص\nديلزوسين 500 مجم 6 قرص سعر جديد\nديلزوسين 600 مجم 6 قرص\nديلفيتون د 3 نقط 12 ملى\nديلموكسا 400 مجم 5 قرص\nديلويت بون لصحة العظام 30كبسوله\nديليانو فريش سبراي 50مل\nديليكار جل 50 جم\nديليكار كريم 50جرام\nديماس 30 قرص\nديماكلاريك 21 قرص\nديمانوكورتيل 2 مل 1 امبوله س ج\nديمرا 20 قرص س ج*\nديندرا للاعصاب 30 قرص\nدينوديفا ( تنظيم حمل ) 21 قرص س ج\nدينيستين 30كبسولة سعر جديد*\nديوافكتم نقط للعين 10 مل\nديوتراف قطرة 2.5 مللي س ج\nديودارت 5ومجم/4و مجم30 كبسولة لا يرد 4 - 027\nديوراسيف 500 شراب س.ج\nديوراسيف 500 مجم12 كبسولة سعر جديد*\nديوراسيف 1 جم 8 قرص س ج\nديوراسيف 250 شراب سعر جديد\nديورجوى 60 مجم 3 قرص س ج\nديورى 10 كيس س ج\nديوزمين بلاس 30 قرص س ج\nديوسيد س 20 قرص\nرابيبراكيرل 20 مجم 30 قرص س ج\nرابيدوس 50 مجم 30 قرص\nراديان ايس جل 150 جم\nراديان ايس رول اون جل 75 مل\nرازانيبت 20 مجم 20 قرص\nرافادا بي كومبليكس 20 كيس س ج\nرامبيكاردين كو 12.5/2.5 مجم 7 قرص\nرامبيكاردين10 مجم 7 قرص\nرامديب 120 مل شراب\nرامديب 40 مجم 10 اقراص\nرامسيفيتراكس 500 مجم 1 فيال\nرامي زيثرو 500 مجم 6 قرص س ج\nراميتاكس 1 مجم 1 فيال\nرانجير لاين 30 كبسولة\nرانجير نقط 30 مل\nرانديل 10 مجم 30 قرص س ج\nرانديل20 مجم 30 قرص س ج\nرانسيف 500 مجم 10 قرص سعر جديد\nرانكسابين 10 مجم 21 قرص\nرانى فوار 6 كيس سعر جديد\nرانيكسا 750 مجم 60 قرص\nرايبياكس 25/12 مجم 30 كبسوله\nرايبياكس 50/12 مجم 30 كبسوله\nرايبياكس 6 / 50 مجم 30 كبسوله\nرايت برونكو شراب 150 مل\nرايزوديج انسولين قلم 100 مل س ج\nرجكور 10 مجم 10 قرص س ج\nرو افريكان سيرم 8مل للرموش والحواجب 103\nرواتينكس 45 كبسوله س ج\nرواكول 45 كبسوله س ج\nرواكيوتان 20 مجم 30 كبسول\nرواكيوتريكس 20 مجم 20 كبسولة\nروبالجين كريم سعر جديد\nروتا ما 30كيس\nروتابيريتك 1 جم محلول 1 فيال 100 مل\nروتادانسيترون 4 مجم/2 مل 5امبولات\nروتادايجست 30 كبسولة\nروتادروب سبراى 50 مل\nروتاسى 60 مجم 20 قرص سعر جديد\nروتاسيستايين 300 مجم / 3 مل 5 امبول\nروتاميثونيم 100 مجم / 2 مل وريد 5 امبول\nروتاهيلكس 30 قرص س ج\nروتاهيلكس فورت شراب 100 مل س جديد\nروتاهيلكس نقط اطفال توتي فروتي30 مل س ج\nروتوان 24 قرص\nروتيمو 10 اكياس\nروتين سيبا سي 20 قرص س ج\nروزاليا عرض شامبو200مل + لوشن120مل + سيرم120مل 576\nروزاليا هير لوشن120مل\nروزاليا هير ريبير سيروم\nروزاليا هير شامبو200مل\nروزوفاست 10 مجم 14 قرص سعر جديد\nروزوفاست 20 مجم 14 قرص س ج\nروزوفاست 5 مجم 14 قرص س ج\nروزيتا 30 كيس\nروزيتا هير كريم 100جم س ج\nروزيشيكا 60 كبسولة\nروسوفالينج 10 مجم 28 قرص\nروسوفالينج بلس 10/10 مجم 28 قرص\nروسوفالينج بلس 10/20 مجم 28 قرص\nروسوفالينج بلس 10/5 مجم 28 قرص\nروسيتور 10 مجم 14 قرص س ج\nروسيتور 20 مجم 14 قرص س ج\nروسيوك 30 قرص\nروفافيرو 30 كبسولة\nروفاكالسيترات 30 قرص\nروفاكالم شراب 120 مل\nروفتيين 24 كبسول\nروفيلاك 300 ميكروجرام 1 سرنجه لا يرد\nروكسوتوب 1.5 % كريم موضعي 60 جم س ج\nروكسوجيسك 60مجم20 قرص س.ج\nروكسيكام 8 مجم 20 قرص\nروكوكسار 90 مجم 21 قرص\nروللى سبراى 120 مل\nروللى مساج جل 50 جم\nروماكسيماب 120 مجم 10 قرص\nروماكسيماب 60 مجم 30 قرص\nروماكسيماب 90 مجم 30 قرص\nرومالكس قطرة عين س ج\nروماماكس 200 مجم 10 كبسوله سعر جديد\nرومانتيجرا 20 مجم 4 قرص س ج\nروميكس كريم 60 جم س ج\nرونتيجرون 400 مجم 30 قرص\nرونكين 20 كبسوله س ج\nرويال بى تيك شراب 100 مل\nرويال جيلى 1000 مجم 12 قرص س ج\nرويال زاد 10كبسولة\nرويال كير 10 كبسولة سعر جديد\nرويالستريد 5 مجم 30 قرص\nرويالنوكس شراب 30 مل\nرويسان 30 قرص س ج\nري ايدج بلاس كريم 50 جم\nرياجيلا 3 مجم 28 كبسوله\nرياجيلا 1.5 مجم 28 كبسولة\nرياجيلا 6مجم 28 كبسولة س ج\nريالتريس 120 مل بخاخ للانف\nريالكوكستار 90مجم 14قرص\nريباجلينيد 1 مجم 30 قرص س ج\nريبايون ان جل 50 جم س ج\nريبايون ان مساج سبراى 120 مل س ج\nريبلسيس 7 مجم 10 قرص صص س ج\nريبلسيس 14 مجم 10 قرص س ج\nريبلسيس 3 مجم 10 قرص لا يرد\nريبوتون جل 30 جم\nريبينيرف 30 قرص س ج\nريتمونورم 30 قرص س ج\nريجو شامبو 250 مل س ج\nريجو كريم 100 جم\nريجيماكس 30 كبسولة س.ج\nريجين ديرم كريم\nريجيناكس 10 اكياس\nريدسيلكير 20 قرص س ج\nريدفيركس 30كبسوله\nريدوكسون فيتامين سى 15 كبسولة س ج\nريسباتيو 20 مجم 20 قرص سعر جديد\nريسبادكس 1مجم شراب 100 مل\nريسبادكس 3 مجم 30 قرص\nريسبردال 2 مجم 20 قرص س ج\nريسبردال 4 مجم 20 قرص سعر جديد\nريسبردال نقط 1 مجم / مل 30 مل\nريسبي ديب 10 كيس\nريسبي ديب شراب 120 ملى\nريسدال 2 مجم 20 قرص\nريسكيور 1 مجم 30 قرص\nريسكيور 2 مجم 20 قرص\nريسكيور 4 مجم 20 قرص سعر جديد\nريفارو ستريت سيروم بالهيالورونيك وفيتامين سى30مل\nريفارو ستريت غسول جل للبشرة 250مل167\nريفارو ستريت كريم تفتيح 60جم\nريفاروسبير 10 مجم 20 قرص س ج\nريفاروسبير 2.5 مجم 30 قرص\nريفاروسبير20 مجم 28 قرص\nريفاروسيبر 15 مجم 42 قرص\nريفاريست محلول 250 مم س ج\nريفافلوفا 10 مجم 20 قرص\nريفافلوفا 15 مجم 20 قرص\nريفبن لوشن للشعر 120مل\nريفبن ماسكرا للعين 10 مل\nريفلوكسيلوك 20 مجم 20 قرص\nريفو 200 قرص20 شريط س ج\nريفوبليكس جل 60 جرام\nريفوبليكس كريم 60 جرام س ج\nريفوك بانثينول كريم 30 جم\nريفوك هيد زيت للشعر 60 مل\nريفى تو كريم 50 جم\nريفيفوديرم كريم 60 جم س ج\nريكسول تى ام اي فيرمينج كريم20مل\nريكسول تى ام صن سكرين60مل اس بى اف +50\nريكسول تي ام ايه اتش ايه 120مل\nريكسول غسول فيتامين سى 240 مل+سيرم فيتامين اي 30 م\nريكسول غسول فيتامين سى 240 مل+كريم تفتيح 60 ملى\nريكوكسبرايت 60 مجم 30 اقراص س ج\nريكوكسيبرايت 120 مجم 7 قرص س ج\nريكوكسيبرايت 90 مجم 30 قرص راميدا\nريكوكسيترو 120 مجم 10 قرص\nريكوكسيترو 60 مجم 30 قرص\nريكوكسيترو 90 مجم 30 قرص\nريكوكسيتيب 90 مجم 20 قرص\nريل ماد كريم 100 جم ممم كبير رر\nريلات زيت للشعر 120 مل\nريلات فوم سبراى للشعر 150 مل\nريلات كريم للشعر 120 جم\nريلات لوشن للشعر 120 مل\nريلاترولين 25 مجم 20 كبسولة\nريلاكس جيل 50 جم سعر جديد\nريلاكس فرى مساج كريم 100 جم\nريلاكس مساج كريم 50 جم س ج\nريلاكسون 30 كبسولة س ج\nريليرونز مساج جل 50جرام\nريمو كريم 120 مل\nريمو كريم 120 مل عرض 1+1\nريموت صن سكرين 60جرام\nريموواكس نقط 15مل سعر جديد\nريميجولين 5و مجم 2 قرص\nريميكافي شرب 120 مل\nريميكيد 100 مجم فيال 10 مل\nرينال اس فوار 12 كيس سعر جديد\nرينجر المتحدون دون كاب 500 مل20 ق\nرينجى كال لاين 20 قرص\nرينكس نقط كبار 10مل سعر جديد\nرينكس نقط أطفال 10 مل\nرينمارك 20 قرص للمضغ\nرينوبرو شرب 90 مل\nرينوبرو20 كبسولة سعر جديد\nرينوتوس شراب 90 مل س ج\nرينوجيل لمشاكل البشرة الدهنية 60جم\nرينوسكار جيل 30 جم\nرينوكورت اكوا 64 ميكرو 120 جرعة س ج\nرينومول اس شراب 120 مل س ج\nرينى استحلاب 24 قرص س ج\nريوبانوكس شرب 160 مل س ج\nزاترال اكس ال 10 مجم 30 قرص س ج\nزاثروترو 500 مجم 6 قرص س ج\nزادو جوينت 30قرص\nزادوجلوبين 20 كبسوله\nزارزيو 1 سرنجة س ج\nزارو جل 15 جم\nزاروبرازول 40مجم 28 قرص\nزاكسيرا لاكتيز انزيم 15مل نقط س ج\nزالاتان قطره عين 50 مل س ج\nزالاتريكس بلاس قطرة 2.5 مل س ج\nزالاتريكس قطرة عين س ج\nزالاكوم 2.5 مل قطره لا ترد دد\nزالتيك 120 مل شراب\nزاملايت محلول جفاف 340 مل برتقال\nزاملايت محلول جفاف 340 مل توت\nزانتوبار سبراى 50 مل2045\nزانتوبار بلس سبراى 50 مل\nزانثيبوكس 40 مجم 20 قرص\nزانثيبوكس 80 مجم 20 قرص\nزاندروس 20 كبسولة س.ج*\nزانسيستوب 120 مجم 30 قرص سعر جديد\nزانسيستوب 40 مجم 30 قرص\nزانسيستوب 80 مجم 30 قرص س جديد\nزانوجليد 4/30 مجم 30 قرص\nزانوكسيبان 10 مجم 10 قرص س ج\nزسويف بى اى ايه 20 كبسولة\nزسويف جوينت 20 قرص\nزكاردوفال 160/5 مجم 30 قرص\nزكاردوفال اتش سي تي 12/160/10 مجم 30 قرص\nزنك تاتش 50جرام كريم\nزنك 50 مجم 60 قرص\nزنك اند اوليف كريم 75 جم فيوتشر س ج\nزنك اورجين شرب 120 مل س ج\nزنك اوليف كريم س ج\nزنكترون 30 كبسوله س ج\nزنكوديرم كريم 50 جم سعر جديد\nزنكوديرم لوسيون للجلد 120 مل سعر جديد\nزنكوفاى شراب 50 مل\nزنكوميست 10 مجم شراب 120 مللي س ج\nزوركال 40 مجم 14 قرص سعر جديد\nزوركال 40 مجم 28 قرص س ج\nزوركال20مجم14قرص س جديد*\nزورين 1 جم عضل ووريد 1 فيال\nزوفاترون 4 مجم 5 لزقة س ج\nزوفاترون 4 مجم 3 أمبول\nزوفاترون 8 مجم 3 أمبول س ج\nزوفيراكس 400 مجم شراب 100 مل س ج\nزوفيراكس 400 مجم 10 قرص س ج\nزوكوزيت 20/10 مجم 14 قرص\nزوكوزيت10/10 اقراص س ج\nزولادكس 10.8 مجم سرنجه واحده\nزولامول قطرة س ج\nزولتوفاي انسولين 1 قلم لا يرد\nزولميجو 2.5 مجم 10اقراص\nزوليدوكيرل 200 مجم 6 قرص\nزي جيست 20 كبسوله\nزي جيست شرب 120 مل\nزيتاكاردوفال 10 / 160 مجم 30 قرص\nزيتاكاردوفال 160/10 مجم 30 قرص س ج\nزيتاكولست 180 مجم 30 قرص\nزيتاكولست بلس 180 مجم / 10 جم 30 قرص\nزيتاو 10 اكياس مكمل غذائى\nزيثروتراك 500 مجم 3 اقراص س ج\nزيثرودوز 500 مجم 5 قرص س ج\nزيثرودوز 100 مجم/5مل شرب 60 مل\nزيثروكان 100 مجم شرب 15 مل س ج\nزيثروكان 200 مجم شرب 15 مل س ج\nزيثروماكس 500 مجم 3 قرص س ج\nزيثرون 200 مجم 15 مل شراب س ج\nزيثرون 200 مجم 25 مل شراب س جديد\nزيثرون 500 مجم 5 قرص س جديد\nزيرتك 10 مجم 20 قرص س ج\nزيرتك شراب 100 مل س ج\nزيرتك نقط 10 مل سعر جديد\nزيركوكس 120 مجم 7 قرص س ج\nزيركوكس 60 مجم 20 قرص س ج\nزيركوكس 90 مجم 30 قرص س ج\nزيرودوكس 30 قرص تحت اللسان س ج\nزيرودوكس بلاس 30 قرص س ج\nزيروفازيت 10/10 مجم 30 قرص س ج\nزيروفازيت 20/10 مجم 30 قرص سعر جديد\nزيروفازيت 40/10 مجم 30 قرص سعر جديد\nزيروفازيت 5/10 مجم 30 قرص\nزيسبرون 4 مل اقراص س ج\nزيسبيرون 2 مجم 10 اقراص\nزيسبيرون 2 مجم 30 قرص\nزيستريل 20 مجم 10 قرص س ج\nزيستريل 5 مجم 10 قرص س ج\nزيستريل10 مجم 10 قرص س ج\nزيستوريتك 20 مجم 10 قرص لا يرد دد\nزيسروسين 100 مجم 30 مل شرب\nزيسروسين 500 مجم 3 كبسوله س ج\nزيفكس 100 مجم 28 قرص\nزيفو رابد 8 مجم 20 كبسولة\nزيلوبريد 16 مجم 20 قرص\nزيلوبريد 4 مجم 20 قرص\nزيلودا 500 مجم 120 قرص لا ترد ددد\nزيلوريك 300 مجم 30 قرص\nزيلون 20 مجم 20 قرص\nزيلون شراب 100 مللي س ج\nزيلون فورت شرب 100 مل\nزيما سليم 30 كبسوله\nزيماسيف 400 مجم 5 كبسولة\nزيمايلاز مكمل غذائي شرب 120 مل\nزيمونوسكا 20 قرص\nزيناميونا 10 اقراص\nزينوسيلا زنك 10 اكياس\nساج ريلاكس كريم 60 جم سعر جديد\nساج ريلاكس جيل 50 جم س ج\nساركوزيد 12.5/16مجم 20قرص\nسافيبليد 500 مجم 20 قرص\nساكيتوباكت 1 فيال\nسالبوفنت 30 قرص س ج\nسالبوفنت شراب س ج\nسالبوفنت فورت 20قرص س.ج*\nسالبيت مرهم 30 جم س جديد\nسالكروزين فايس 1 جم 100 قرص\nسالكروزين فايس 500 مجم 100 قرص\nسالميتوكورت 50/250 مجم 60 كبسولة س ج\nسالينيكس نقط أنف س ج\nسامهوت 60 كبسولة\nسانجيراك 30 قرص\nسانسو اميون بلس شرب 140 مل\nسانسو انتى اوكسيدنت 28 قرص\nسانسو اوميجا شرب 200 مل\nسانسو برونشى بلس شرب 100 مل س ج\nسانسو بي ( 12 ) 28 قرص\nسانسو بي تريو 14 قرص\nسانسو بي كومبلكس 20 كبسول\nسانسو بيبى ووتر شراب 100 مل س ج\nسانسو د 3 بلس ( 4000 وحده ) 28 قرص\nسانسو زنك 25 مجم 30 كبسولة\nسانسو ماغنسيوم 250 مجم 28 قرص\nسانسوسي بلاس 900 مجم 14 كبسولة\nسانسوفيت بلس حديد100 مل صغير س ج\nسانسوكود شرب 140 مل س ج\nسانسونيوروتكت 600 مجم 28 قرص\nسانوتاكت 10 اقراص\nسانوتاكت برويريست للشعر والاظافر 60 قرص\nسانوتاكت فوار طاقة 20 قرص\nسانوتاكت فيتامين سى 30 قرص استحلاب\nسانوليفوكس5 مل قطرة للعين\nسايبريك مساج سبراى 100 مل\nسايزين ليكويد 20 مجم 1 كارتريدج\nسايزين ليكويد 6 مجم 1 كارتريدج س ج\nسايمثيكون نقط المهن 30 مل سعر جديد\nسايميثكون نقط العامريه س ج\nسايميدل شراب 120 ملى سعر جديدد\nساين اب شراب 120 مل سعر جديد\nساينوايست 30 كبسولة\nسباركفاى 10مل نقط\nسبازموبيرالجين ام 30 قرص\nسبازمودايجستين 30 قرص سعر جديد\nسبازمورست 10 محم 20 قرص\nسبازمورست 20 مج اقراص س.ج\nسبازموفرى 50 مجم 20 قرص س.ج\nسبازموفرى شراب 100مل س ج\nسبازموفين 3 أمبول س ج\nسبازموكيور 20 قرص س ج\nسبازمومين 40 مجم 20 قرص س ج\nسبازيولانس 20 فيلم سعر جديد\nسباسكولون 100 مجم 30 قرص س ج\nسباسكولون 50 مجم 30 قرص س ج\nسبانيلا 35 مجم 30 قرص س ج\nسبايكا 100مجم 12قرص(=فياجرا)\nسبترين دى اس 10 اقراص\nسبترين شراب 120مل\nسبراماكس 40 مجم 20 قرص س ج\nسبكتراسيف 1 جم عضل 1 فيال\nسبكتون 25 مجم 20 قرص سعر جديد\nسبكتون100مجم 20 قرص س جديد\nسبلفكت 30 كبسولة\nسبليندو محلول العناية بالسيدات 250 مل\nسبيراكويت 200 مجم 20 قرص\nسبيرتيليتي 14 كيس\nسبيرما بلاس 30 قرص\nسبيكتوبينيم 500 / 500 مجم 1 فيال\nستاتوكاست 10مجم 10قرص\nستاتوكاست 4 مجم 10 كيس\nستاتومين 100 مجم 30 قرص\nستاركوبريكس 20 مجم 4 قرص\nستاركوبريكس 5 مجم 30 قرص س ج\nستافرومين 30 كبسولة\nستاكيا سيرم للشعر 40 مل\nستاكيا شامبو ضد القشرة 100 مل\nستاكيا شامبو لتساقط الشعر (خوخ) 200 مل\nستاكيا كريم للشعر 100 جم\nستاميجن 30 كبسوله\nستراتاديرم جيل 10 جم\nستراتاديرم جيل 5 جم\nسترافيتا كال 30قرص\nستراكوبينا 2.5 مجم 30 قرص سعر جديد\nستراكوبينا 5 مجم 30 قرص سعر جديد\nستراندفيف 60 قرص\nستربسلز عسل وليمون 24 قرص عرض سعر 200 جنيه\nستربسلز ليمون خالى سكر 16 قرص س ج\nستروبانتين كريم س ج\nستروكا 75 مجم 30 قرص\nستروكفويد 5 مجم 30 قرص\nسترياكلير زيت علامات التمدد 120 مل\nسترياكلير زيت علامات التمدد 30 مل\nستريز مساج جيل 50 جم\nستريفا غسول مهبلى 250 مللى س ج\nستريم 200 قرص س.ج\nستريمار سبراي 30 مل\nسترينجازول 40 مجم 21 قرص س ق\nستلاسيل 5 م اقراص س ج\nستوب سبازم 20 فرص س ج\nستوبادول 500 مجم 20 قرص\nستوبادول اكسترا 20 قرص\nستوبادول جوينت 650 مجم 30 قرص\nستوبادول فورت 10 كيس\nستوبادول كولد ماكس 20 قرص\nستوبادول نايت 30 قرص س ج\nستوبادول وومان 20 قرص\nستوميجاز 40/1100 مجم 20 كبسولة\nستيبس 20 قرص للمضغ\nستيديفيوتال 16 مجم 60 قرص\nستيديفيوتال 24 مجم 40 قرص\nستيرا امبيرس جل 30جرام\nستيرا امبيرس كلينسر لوشن 120 مل\nستيرونات نور 5 مجم اقراص س ج\nستيفيا جينكس 250 جم\nستيفيا كاستيللو بديل سكر 100 كيس\nستيفيا كاستيللو بديل سكر 30 كيس\nستيفيا كاستيللو بديل سكر 300 جم (برطمان)\nستيفيا كاستيللو بديل سكر 60 كيس\nستيفيا كاستيللو بديل سكر نقط 30 مل\nستيم اكسفلوتينج جل 120 جم\nستيم برايتيننج سيرم 120 مل\nستيم هير امبول ( 5 أمبول )\nستيموماكس شريط 5 اقراص\nستيميولان شراب120 مل س ج\nستيميولان 400 مجم 30 كبسوله س ج\nستيميولان 800 مجم 30 قرص\nسريبروماب 200 مجم 30 كبسوله\nسفيرا كريم مرطب للبشرة 75 جم\nسكار جل ليد سوفت 50جرام جل\nسكارتيك جل انتى سكار 30جرام\nسكارو بلس كريم 50 جم س.ج\nسكارو جل 50 جم\nسكارو ماش كريم 30 جم\nسكاروفين سيروم مرطب50 جرام\nسكالينج فيت سيرم 60مل\nسكايكور جل 120 جم\nسكايكور كريم 120 جم\nسكايكور كريم 60 جم\nسكايكور يوريا كريم 200 جم\nسكايكيور الو سيكا كريم جيل 60 جم\nسكايكيور الو سيكا كريمى لوشن 120 مل\nسكايكيور غسول للبشرة 200 مل\nسكايكيور فيتامين سى سيرم 30 مل\nسكايكيور نياسيناميد سيرم 30 مل\nسكر ستيفيا مزن 10 كيس\nسكر ستيفيا مزن 200 جم\nسكر ستيفيا مزن 30 كيس\nسكر ستيفيا مزن 48 كيس\nسكسينيل كوالين 5 امبول\nسكنترا مرهم 15 جم\nسكواب كريم للجلد 60 جم\nسكواب يوشن سبراى للجلد 60 مل\nسكوات ايزوتونيك سبراى 30 مل\nسكوات هايبرتونيك سبراى 30 مل\nسكوجين شامبو ضد القشرة 200 مل\nسكوجين لوشن للشعر 120 مل\nسكيلفيترول 20 قرص\nسكينوبروسين مرهم موضعي 15 جم\nسلفارجين كريم\nسلفوزنك 10 مجم 80 مل شراب س ج\nسليبرو جيل 50 جم\nسليم تريم 30 كبسوله\nسليم سيف 120 مجم 30 كبسولة\nسليمانيزر 30 كبسوله\nسليمر 100 كيس\nسليمر 300 كيس\nسليمر 50 كيس\nسمارتود فيتامين د نقط 15 مل\nسمارتود كيدر نقط 30 مل\nسمالامابا كريم 30جرام\nسمبيكورت 160 مجم 120 جرعه لايرد 27/7\nسمبيكورت 320 مجم بخاخ س ج لا يرد\nسموثسورا لوشن 50 مل\nسنافي20مجم 2قرص\nسنالاكس 30 قرص س ج\nسنترافيتا جنكو 30 كبسولة\nسنترافيتا زيماترول 20 قرص\nسنترافيتا ماغنسيوم 20 كبسولة\nسنترافيتا ميثيل فولات 30 كبسوله\nسنترافيتا يو سي جوينت 20 كبسوله\nسنتروم كبار ( ادالت ) 30 قرص\nسنتروم انيرجى 30 قرص س ج\nسنتروم رجالى 30 قرص 1+1 عرض\nسنتروم سيدات 100 قرص صص\nسنتروم سيدات 30 قرص\nسنتروم سيلفر كبار ( ادالت ) +50 100قرص\nسنتروم سيلفر كبار ( ادالت ) +50 30 قرص\nسنتروم مان 100 قرص صص\nسنتروم مان 30 قرص\nسنجولير 10 مجم 14 قرص س ج\nسنسوديرم صابون اطفال 80 جم س ج\nسنسوديرم صابون شفافه تي اس 80جم سعر جديد\nسنسوديرم صابون مطهر 80جم س ج\nسنسوديرم كريم 50جم س ج\nسنسوديرم لوسيون 120مل سعر جديد\nسنوريندى رول اون محيط للعين\nسنوريندى كريم تفتيح 60 مج\nسوابيفنت 500 مجم 20 فيال س ج\nسوبر سيز 30 كبسولة س.ج*\nسوبر كال زنك كبسول\nسوبراكس 100 مجم شرب 60 مل\nسوبراكس 100مجم شراب 30 مل س ج\nسوبراكس 200 مجم 8 كبسوله\nسوبراكس 400 مجم 5 كبسوله س ج\nسودافيد جل 20 جم\nسورال 20 مجم 30 قرص س.ج*\nسورال 5 لبوس س ج\nسورالون اكني كريم جل مرطب 60مل\nسورالون سيكا رول اون 50مل\nسورالون سيكا نانو اسبراى100مل704\nسورالون شامبو ضد القشرة 250مل\nسورالون كريم 60مل\nسورالون يوريا كريم جيل 60مل\nسورالون يوريا هاند كريم 60مل\nسوفت اند بيور زيت للشعر 5 امبول\nسوفتر كريم مرطب 30 جرام\nسوفى لايف جيلى فيت كيدز 14 امبول\nسوفى لايف كيدز بروبليس 30 ق\nسوفى لايف كيدز رويال جيلى 30 ق\nسوفى لايف كيدز زنك 30 ق\nسوفى لايف كيدز كالسيوم 30 ق\nسوفى لايف كيدز ميلاتونين 30 ق\nسوفي لايف بروبايوتك سيمباتك بلس 10 كبسولة\nسوفي لايف جيلي فيت جونيور 14 امبول\nسوفي لايف جيلي فيت حريمى 14 امبول\nسوفي لايف جيلي فيت رجالى 14 امبول\nسوفي لايف دايلى فيت اوميجا 1000 مجم 30 كبسولة\nسوفي لايف دايلى فيت بيوتين 5000 مكجم 30 كبسولة\nسوفي لايف دايلى فيت جينسنج كوريان 50 كبسولة\nسوفي لايف دايلى فيت زنك ماكس 60 قرص\nسوفي لايف دايلي فيت بيوتين فورت 10 مجم 30 قرص\nسوفي لايف دايلي فيت فيتامين ب كومبلكس 60 كبسولة\nسوفي لايف دايلي فيت كرانبيرى اكستراكت 30 كبسولة\nسوفي لايف ريتشارج سترس 600 بالزنك 60 قرص\nسوفي لايف ريتشارج مالتى فيتامين رجال 60 كبسولة\nسوفي لايف ريتشارج مالتى فيتامين سيدات 60 كبسولة\nسوفي لايف سباركل بلس سكين هير اند نيل 100 قرص\nسوفي لايف سباركل بلس كولاجين 30 كبسولة\nسوفي لايف سباركل بلس كولاجين سى 90 كبسولة\nسوفي لايف سنووز ميلاتونين 2 مجم 90 كبسولة\nسوفي لايف سنووز ميلاتونين بلس 60 قرص\nسوفي لايف فت مان مالتى فيتامين 30 قرص\nسوفي لايف فت ومان بلس اوميجا3 مالتى ف60 قرص\nسوفي لايف فليكس ماكس اكتيف 60 كبسولة\nسوفي لايف فيتابوب فيت دى&كيه شيكولاته 40 ق\nسوفي لايف فيتابوب فيت سي&دي ليمون 40 ق\nسوفي لايف فيز بلس كولاجين بيوتى 20 قرص\nسوفي لايف فيز بلس ماغنسيوم+ب6 / 250 مجم 20 قرص\nسوفي لايف كيدز فيت مالتى فيتامين 100 قرص\nسوفي لايف لاين تربل اوميجا 60 كبسولة\nسوفيمير فاميلي هيبرتونيك سبراي 100 مل\nسوفيمير كيدز ايزوتونيك سبراي 100 مل\nسوفيناسين 10 مجم 20 قرص سعر جديد\nسوفيناسين 5 مجم 30 قرص س ج\nسوكابريسكام 5/1.25/5 مجم 30 قرص\nسوكرادورف نقط 15 مل بديل السكر\nسولا برو لبن بنكهة الشيكولاته 400 جم\nسولبادول 2.5 مجم 6 قرص سعر جديد\nسولبيبتا 25 مجم 30 قرص\nسولفادول سبراى للكبار 30 مل\nسولفاكس اوبتيما جيل 120 مل\nسولفاكس بلس مساج جل 120جم س جديد\nسولفاكس بلس مساج جل 60جم س جديد\nسولفاكس جوينت فورت 30 قرص\nسولفاكس سى ام اوه مساج كريم 60جم س جديد\nسولفاكس سي ام او مساج كريم 120 جم س ج\nسولفاكس كولد اسبراي 200مل 840\nسولفاكس ماغنيسيوم رول اون 100 جم\nسولفاكس ماغنيسيوم كريم 120 جم\nسولنينوس فيتامين دى 3 نقط 60 مل\nسولو لوسيون 120 مل\nسولوبريد 20 مجم 20 قرص\nسولودكس روتس لوشن 60 ملى\nسولودكس شامبو ضد القشره 200 ملى062\nسولودكس غسول جيل اكسفلوير 200مل\nسولودكس هيدر اكتيف غسول 200 ملى\nسولوسبت 14 كيس س.ج\nسولوسبت محلول 200 مل س ج\nسولوفريش نقط عين 10مل س ج\nسولوفيت اوميجا3 / 30 كبسولة\nسولوفيت بى كومبلكس 30 كبسولة\nسولوفيت تى كيو 1000 مجم 60 كبسولة\nسولوفيت ماغسيوم 3 فى 1 /30 كبسولة\nسولى مايند سيرم تفتيح للوجه\nسوليكوا 50/100 ام سى جي 3 مل 3 قلم لا يرد\nسوليكوا 100 /33 ام سي جي 3 مل 3 قلم س ج\nسوماتروبين 4 وحدة 1 فيال س ج\nسومازينا سوبرا 20 كبسوله س ج\nسومازينا سوبرا 7 اكياس\nسونا درينك 10 كيس\nسونا هيرب 12 كيس\nسويت دوز اشواجندا حلوى 60 قطعة\nسويت دوز ايرون سى حلوى 60 قطعة1+1 عرض\nسويت دوز بيوتين كولاجين كيراتين حلوى 60 قطعة\nسويت دوز تاينى برانيز حلوى 60 قطعة1+1 عرض\nسويت دوز سويفيت مالتى فيتامين حلوى 60 قطعة1+1 عرض\nسويت دوز كال دى 3 اند كيه حلوى 60 قطعة1+1 عرض\nسويت دوز ميلاتونين حلوى 60 قطعة1+1عرض\nسويتال بديل السكر 100قرص\nسويتال بديل السكر 25 كيس\nسويتال بديل السكر برطمان 250 جم\nسويتال بديل للسكر 1 جم*75 كيس\nسويتال بديل للسكر 100 كيس\nسويتال بديل للسكر 2 جم* 50 كيس س ج\nسويتال بديل للسكر 50 قرص\nسويفى كولاجين 10 اكياس\nسويفيسين بروبايوتك نقط 10 مل\nسى اتش الفا 10 كيس س ج\nسى اتش الفا بلس 10 كيس س ج\nسى بلاس 30 اقراص سعر جديد\nسى دى ز دبكس 30 قرص\nسى ريتارد + زنك 20 قرص الحكمة س ج\nسى ريتارد 500 مجم 10 كبسولة س ج\nسى ريتارد 500 مجم 20 كبسولة\nسى زنك اوريجينال 30 قرص (كوباد) س ج\nسى فيت نقط للاطفال س.ج\nسيالس 20 مجم 2 قرص سعر جديد\nسيالونج 20مجم 4 قرص\nسيانارو 1 % محلول للعين 2.5 مل\nسيانارو بلس محلول للعين 5 مل\nسيانوهيبتان محلول للحقن العضلي 6 امبول\nسيبازول فورت ج\nسيباسليب 30مل نقط بالفم\nسيبافيرو 30 قرص\nسيباكوفي مكمل غذائي 30 قرص\nسيبالافيل 20 مجم 12 قرص\nسيبالافيل 5 مجم 30 قرص\nسيبتازول اقراص\nسيبتازول شراب 100مل سعر جديد\nسيبرا برو 10 مجم 30 قرص س جديد\nسيبرالكس 10 مجم 28 قرص س ج\nسيبراماكس 40 مجم 30 قرص\nسيبرامالين 10 مجم 20 قرص\nسيبرو 500 مجم 10 كبسولة ممفيس سعر جديد\nسيبرو نقط سعر جديد\nسيبروديازول 20 قرص س جديد\nسيبروسين 250 مجم 10 قرص سعر جديد\nسيبروسين مرهم عين س.ج\nسيبروسين نقط عين 5 مل س ج\nسيبروفار 500 مجم 10 قرص سعر جديد\nسيبروفلوكساسين 500 مجم اقراص العامرية س ج\nسيبروفلوكساسين 500مجم اورجانو س ج\nسيبروفلوكساسين750 مجم اقراص اورجانو سعرجديد\nسيبروكين 500 مجم 10 قرص سعر جديد\nسيبروميجا 1 جم اكس ال 14 قرص س ج\nسيبروميجا 500 مجم اكس ال 10 اقراص س ج\nسيبودراى غسول للبشرة 200 مل\nسيبورال شامبو 125 مل س ج 749\nسيبوفرى شامبو ضد القشرة 150مل\nسيبوفكس جل كريم 50مل230\nسيبوفكس غسول للوجه 200مل049\nسيبوفكس لوشن 50مل087\nسيتابرونكس 10 مجم 14 قرص س ج\nسيتابرونكس 20 مجم 14 قرص سعر جديد\nسيتابرونكس 5 مجم 14 قرص س ج\nسيتافين شراب 120مل سعر جديد*\nسيتال 1000 مجم 15 قرص\nسيتال 500 مجم 20 قرص س ج\nسيتال اكسترا 20 قرص س ج\nسيتال شراب 60 مل سعرجديد\nسيتال لبوس 120 مجم 5 لبوسه س ج\nسيتال نقط فم 15 مل سعر جديد\nسيتالو 20 مجم 14 قرص سعر جديد\nسيتالو 40 مجم 30قرص\nسيترونوميت 8 مجم 4 قرص استحلاب\nسيتوداى كريم تفتيح 60 جرام\nسيتوفيلا 250 مجم نقط 30 مل\nسيتوفيلا 500 مجم 20 كبسوله\nسيتوفيلا مايند 20 كبسولة\nسيتوليزا بلس كريم 50جرام\nسيتوليزا لوشن سبرى مرطب وملطف للجلد 120 ملى\nسيتيموريا شراب 150 مل\nسيتيميمو مكمل غذائى 30مل نقط\nسيجما تربيزيم 20 قرص\nسيداتوس 20 مجم / 5 مللي شرب 100 مل س ج\nسيدالوستات كريم مهبلي 2 %0 س ج\nسيدرال اكتيف 15 كيس س ج\nسيدرال اكتيف 20 كبسولة س ج\nسيدرال بيمبي 10 اكياس س ج\nسيدرال فورت 30 كبسولة\nسيدرال فوليك 20 كبسولة س ج\nسيدرال فوليك 20 كيس س ج\nسيدوبروكت اقماع س ج\nسيدوفاج 1 جم اقرص س ج\nسيدوفاج 500 مجم-50 شريط\nسيدوفاج 850 مجم 60 قرص سعر جديد\nسيدوكاست 10 مجم 10 قرص\nسيدوناكيرل 40 مجم 30 قرص\nسيدونيز 1500000 وحدة 1 فيال\nسيرباس100مجم30 قرص3شريط\nسيرباس50مجم 30 أقراص سعر جديد\nسيربروفورت 800 مجم 30قرص(س.ج)0\nسيربرونال 45 كبسولة\nسيرتايد 25/50 مجم120 جرعه لا ترد 9 - 027\nسيرتايد 250 ميكرو ديسكس 60 جرعه س ج\nسيرتايد 250 ميكروجرام دسكس 28 بخةةة\nسيرتايد 500 ديسكس 60 جرعه سعر جديد\nسيرتايد ديسكس 100 مجم لا تردد\nسيرتيكان 0.75 مجم 60 كبسولة لا ترد س ج\nسيرتيكرو 30 كبسولة\nسيردالود 4 مجم اقراص س ج\nسيردالود 2 مجم 30 قرص\nسيرفى لايت 30 كبسولة\nسيرفيتام 20 قرص س ج\nسيرفيتولكا 500 مجم 20 كبسول\nسيرفيتولكا ادفانس 20 كبسولة س ج\nسيرفيتولكا بلس 500/50 مجم 20 كبسوله\nسيرفيتولكا شراب 60 مل س ج\nسيرفيتولكا فورت شرب 30 مل س ج\nسيرفيتولكا كو شرب 60 مل س ج\nسيرليفت 100 مجم 30 قرص\nسيروكسات 25 مجم سى ار 30 قرص\nسيروكسات سى آر 12.5 مجم 30 قرص\nسيروليز سيرام 120 مل\nسيريبرولايسين 5 مجم 5 امبول س ج\nسيريلاك 3فواكه وقمح مع اللبن 125جرام\nسيريلاك حديد تمر وقمح باللبن 125جم\nسيريلاك حديد قمح دون لبن 125جم\nسيريلاك عسل وقمج مع اللبن 125 جم\nسيريلاك قراصيا وقمح بدون لبن 125 جم\nسيريلاك قمح مع اللبن 125 جم\nسيريلاك قمح وتفاح بدون لبن 125 جرام\nسيرين فيتامين د3 كالسيوم 120 قطعة + 60 قطعة عرض\nسيز اتراكيور 10 مجم / 5 مل 5 امبول\nسيزارلس شراب 120مل\nسيزارلس 500 مجم30 قرص\nسيستابرونت شرب 120 مل س ج\nسيستان الترا قطره 10 مل س ج\nسيستان جل قطرة 10 مل لا ترد\nسيستان قطرة 10 مل س ج لا تردد\nسيستان كومبليت نقط عين 10 مل\nسيستان هيدريشن مالتي دوز 10 مل س ج\nسيستون 60 قرص س ج\nسيستينول 20 كبسولة\nسيسيرين 50 مج 30 قرص س ج\nسيسيل سكر دايت 50 كيس\nسيف توب شراب 120 مل للكحة\nسيفاثرد 125 مجم شراب 60 مل\nسيفاثرد 300 مجم 10 كبسولة س ج\nسيفامول فوار 12 قرص صص\nسيفامول فوار 12 كيس سس\nسيفتريوم 30 قرص س ج\nسيفتريوم وومان 30 قرص س ج\nسيفرون 1 جم 1 فيال\nسيفوتاكس 2 جم 1 فيال\nسيفوتاكس 500 مجم 1 فيال\nسيفوزون 1 جم 1 فيال\nسيفوكاسبا شامبو ضد القشره 120مل\nسيفيانو 30 كبسولة س ج\nسيفيانو شرب 120 مل\nسيفيتيل 1 جم فوار 12 قرص س ج\nسيكاترو لوشن لحب الشباب 100مل س ج\nسيكاسيلفر سبراى لقرح الفراش 125 مل س ج\nسيكاليكس انتنس كريم 60 جم\nسيكاليكس هيدرا جيل 120 مل\nسيكتور اكسفلوتنج جل 250 مل\nسيكتور شامبو القشره120مل\nسيكتور لوشن تفتيح ومزيل للعرق 60 جم\nسيكتور مساج جل 120 جم\nسيكتور مساج كريم50جم\nسيكلور 125 مجم شراب س ج\nسيكلور 250 مجم شراب س ج\nسيكلوفلكس 5 مجم 20 قرص س ج\nسيكم بيبى كالم 15 كيس\nسيكم بيبى كالم درينك 10 كيس\nسيكم سعال 15 كيس كبير\nسيكم كلى 15 كيس\nسيكم للبرد 15 كيس كبير\nسيكم ملين 10 كيس\nسيكنيدازول 4 قرص\nسيكوبرام 20 مجم 20 قرص س ج\nسيكودال 1 مجم 30 قرص سعر جديد\nسيكودال 2 مجم 30 قرص سعر جديدد\nسيكودال 3 مجم 30 قرص سعر جديد*\nسيكودال 4مج 30قرص س.ج*\nسيكودال نقط سعر جديد\nسيكوسيتام 100 مجم/ مل شرب120 مل\nسيكوسيتام 1000 مجم 20 قرص\nسيكوسيتام 500 مجم 20 قرص س ج\nسيلاك 30 كيس\nسيلجون 20 قرص س ج\nسيلدافا 100 مجم 12 قرص\nسيلدوكير 8 مجم 30 كبسولة س ج\nسيلدين 100 مجم 8 قرص س ج\nسيلدين 25 مجم 10 قرص\nسيلدين 50 مجم 4 قرص سعر جديد\nسيلسبت 250 مجم 100 قرص س ج\nسيلسبت 500 مجم 50 قرص س ج\nسيلف دفينس صابونة 50 جم\nسيلفر سيز شراب 120 مل س ج\nسيلفربيرن 1 % كريم 30 جم للحروق\nسيلفستر 1 مكمل غذائى 20 كبسولة\nسيلكلير شامبو 150 مل\nسيلكون ليزا جل 30جرام\nسيلوكينزوك 50 مجم 28 قرص س ج\nسيلونا 20 كيس س ج\nسيليبريكس 100 مجم 10 كبسولة س ج\nسيليبريكس 200 مجم 10 قرص س ج\nسيليبريكس 200 مجم 15 قرص س ج\nسيليبريكس 400 مجم 15 كبسولة\nسيليبورج 200 مجم 20 كبسوله سعر جديدد\nسيليريز جل 30 جم س ج\nسيليكار سيرم 50 مل س ج\nسيليكتيفال 20 قرص\nسيلينيكس شامبو 150مل\nسيلينيوم ايه سى 30 قرص س جديد\nسيلينيوم ديلى فيت 30 قرص\nسيم لايت سكار جل 50 جم\nسيمبابروست 8 مجم 30 كبسوله\nسيمباتكس 30 مجم 30 كبسولة س ج\nسيمباتكس 60 مجم 30 كبسولة\nسيمباكت او ار اس 5اكياس\nسيمباكت دى فيتامين 15مل\nسيميلاك توتال كمفورت جولد 1 لبن 360 جم\nسيميلاك توتال كمفورت جولد 2 لبن 360 جم\nسيميلاك جولد 1 لبن 400 جم\nسيميلاك نيوشور لبن 370 جم\nسينابيوتك شراب 75 مل\nسينارزين 25 مجم 20 قرص\nسينارزين 75 مجم 20 كبسولة\nسيناكالسيت 30 مجم 10 قرص\nسينالكسيت 60 مجم 10 قرص\nسينثكورتين 40 مجم / 1 مل 1 امبول\nسينجاردى 12.5 مجم/1000 مجم60 قرص س ج\nسينزو 1 صابونة 100 جم\nسينكولين بلس اقراص س ج\nسينوبار اس صابون 100 جم\nسينوبار صابون 100 جم\nسينوبار غسول لحب الشباب250 مل\nسينوبرت 50 قرص\nسينوبرت شرب 100 مل س ج\nسينوبرت فورت 50 قرص\nسينوبريل 10 مجم 30 قرص\nسينوبريل 5 مجم 30 قرص س ج\nسينوبريل كو 30قرص سعر جديدد\nسينوزيم 30 قرص س ج\nسينوفلوكين 500 مجم 5 قرص\nسينومارين بلس 100مل اسبراي\nسينومارين مينى سبراى 30 مل س جديد\nشاتو 7 قرص س ج\nشارتوريج 80 مجم 28 قرص س ج\nشارتوريج بلس 40 / 12.5 مجم 28 قرص س ج\nشارتوريج بلس 80 / 12.5 مجم 28 قرص\nشارتوريج بلس 80 / 25 مجم 28 قرص\nشارتوريج تريو 5 / 12.5 / 80 مجم 28 قرص س ج\nشارتوريج كو 10/ 40 مجم 28 قرص\nشارتوريج كو 10/ 80 مجم 28 قرص س ج\nشارتوريج كو 40/5 مجم 28 قرص\nشارتوريج كو 80/5 مجم 28 قرص\nشاركول 600 مجم ( فحم ) 20 كبسولة س ج\nشاركول بيركوين 30 كبسولة\nشاركوميج 30 كبسوله\nشاركيلاج 30 كبسول س جديد\nشاركيلاج بلس 30 كبسول\nشارنوزام 30 قرص س ج\nشاكوميج 30 كبسولة\nشاى ريجيم رويال صغير 25 فلتر س ج\nشاى ريجيم رويال كبير 50فلتر س ج\nشاين ست سيرم للشعر 100 مل\nشاينى لايك بيبى نقط بالفم 15 مل\nشوت ميج شراب 60 مل\nشوجارلو 50 مجم 30 قرص سعر جديد\nشوجارلو بلس 1000/50 مجم 30 قرص\nشوجارلو بلس 500/50 مجم 30 قرص س ج\nشوجارلو بلس 850/50 مجم 30قرص س .ج\nشوكو بون 30 قرص قابل للمضع\nشوكو مونستر شيكولاته 10 كيس س ج\nشوما كريم 60 جرام\nشيتوكال 60 كبسولة\nصابون فحم كير بروف 90جرام\nصابون كبريت كابري كير 90جرام\nصابونة جلسرين شفاف روتكس\nصابونة جليسرين كير بروف 90 جم\nصابونة كبريت روتكس\nصفامود 20 قرص\nصن فيتال كريم 100 جرام\nصن فير 10 اكياس\nصوديوم بايكارب 500 مجم 30 كبسولة\nفابوزول استنشاق 30 مل س ج\nفات بوم 30 كبسولة\nفاتيكا شامبو 180مل بجوز الهند لبني 15% خصم 437\nفاتيكا كريم شعر 125مل جرجير 020\nفاجلوزينو 10 مجم 30 قرص س ج\nفاجلوزينو 25 مجم 30 قرص\nفاجيزول 2% كريم مهبلى 15جم سعر جديد\nفاجيكلند 2 % كريم مهبلى20 جم س ج\nفاردابيكس 10 مجم 4 اقراص\nفاردى 20مجم 4قرص\nفاردينوريكت 10 مجم 4 قرص\nفاردينوريكت 20 مجم 8 قرص س ج\nفاردينوريكت 5 مجم 30 قرص\nفاركوتيليام 24 كبسول س ج\nفاركولين محلول 20 مل س ج\nفارمابيتيك 50 / 1000 مجم 30 قرص\nفارماتيرز نقط عين 5مل س ج\nفارمافلدامين 50 / 1000 مجم 30 قرص\nفاروتيتا 120مل شراب س ج\nفاروفيجا 100 مجم12 قرص س ج\nفاروفين 75 مجم 4 امبول سعر جديدد\nفاريو كريم 60 جم س ج\nفازوترنت 400 مجم اس ار 20 قرص\nفازوتك 40 مجم 14 قرص س ق\nفازوتك 80 مجم 14 قرص\nفاست شراب\nفاست فريز سبراي 150 مل س ج\nفاست فريز مساج جل 100 جم س ج\nفاست كير بى شامبو 250مل س.ج\nفاست كير دى شامبو 120مل س ج\nفاست كيور 20 مجم كبسولة س ج\nفاست كيور 40 مم 14 كبسولة\nفاست موف كوولينج اسبراي 200مل 794\nفاست موف مساج جيل 120جم 435\nفاست موف مساج جيل 60جم 428\nفاست موف مساج كريم 120جم 442\nفاست موف مساج كريم 60جم 459\nفاستاسيرو 10 مجم 20 قرص س ج\nفاستافلام 50 مجم 20 قرص س جديد\nفاستر جيل كبير 80 جم س ج\nفاستريل ام ار 35 مجم 30 قرص س ج\nفاستل 120 مجم 20 قرص سعر ج\nفاستل 180 مجم 20قرص س.ج\nفاستم جيل 60 جم س ج\nفاسكون 20 قرص\nفاسكون ان نقط 15 مل\nفاسوسولف 5 /80 مجم 28 قرص\nفافرا بى نيورو 30 كبسولة\nفافرا حديد 20 كبسولة\nفافرا دى3 /10000 وحدة 30 كبسولة\nفافرا سى دى 30 قرص (برطمان)\nفافرين 100 مجم 30 قرص س ج\nفافرين 50 مجم 60 قرص س ج\nفاكتو لبوس شرجى 8 قمع س ج\nفاكساتو 10 مجم 10 اقراص\nفاكساتو 10 مجم 20 قراص\nفاكساتو 15 مجم 30 قرص\nفاكساتو 2.5 مجم 30 قرص\nفاكساتو 20 مجم 30 قرص\nفاكسيل حديد 30 قرص\nفاكسيل سيلينوفيت 30 كبسولة\nفاكيشن اكوا ريبير بادي ميلك 300مل599\nفاكيشن اكوا ريبير سيكا كريم جيل 60 مل 612\nفاكيشن اكوا ريبير ميلكي كلينسر200مل605\nفاكيشن بادي سكراب بطيخ 150 مل 573\nفاكيشن ديودرانت سبراي 200 مل ايسي ساج 597\nفاكيشن ديودرانت سبراي 200 مل بدون عطر 580\nفاكيشن ديودرانت سبراي 200 مل راسبري 610\nفاكيشن ديودرانت سبراي 200 مل فانيلا كراميل 634\nفاكيشن ديودرانت سبراي 200 مل ووترميلون 641\nفاكيشن رول اون عود 50 مل عرض 1+1\nفاكيشن رول اون لبن بالعسل 50 مل544\nفاكيشن رول اون 3 ق عرض فريش+عسل+ورد 889\nفاكيشن رول اون 50 مل ووترميلون 634\nفاكيشن رول اون 50مل بينا كولادا 1+1\nفاكيشن رول اون 50مل فرنش ليست 1+1\nفاكيشن رول اون بينا كولادا 50مل 735\nفاكيشن رول اون تريبل ديفيجين50مل 537\nفاكيشن رول اون عود + تريبل ديفيجن عرض 313\nفاكيشن رول اون فرنش ليست 50مل 520\nفاكيشن رول اون فرينش+ بيناكولادا عرض 306\nفاكيشن سيبو كونترول اكنى كريم 60 جم991\nفاكيشن سيبيو تونر 200 مل 575\nفاكيشن سيرم 3% هيالورونيك اسيد 30مل209\nفاكيشن سيرم 30مل 10% ارجيرلاين 674\nفاكيشن سيرم جليكوليك اسيد 30مل551\nفاكيشن سيرم ريتينول 30مل223\nفاكيشن سيرم فيتامين سى 30مل216\nفاكيشن سيرم كافيين 30مل568\nفاكيشن سيرم كوبر بيبتيد 30مل 674\nفاكيشن سيرم نياسيناميد 30مل230\nفاكيشن صن جيل سكرين شفاف 30مل 834\nفاكيشن صن سكرين تينتيد 50مل\nفاكيشن صن سكرين جيل 30 مل عرض 1+1 - 276\nفاكيشن صن سكرين جيل هيالورونيك 60 مل 1+1 عرض 252\nفاكيشن صن سكرين سبراي 200 مل 1+1 - 269\nفاكيشن صن سكرين كريم 60 مل فيتامين وكولاجين 250\nفاكيشن صن سكرين لوشن + كريم فيتامين اي عرض 290\nفاكيشن صن سكرين لوشن + كريم هيالورونيك عرض 283\nفاكيشن صن سكرين لوشن 120 مل 267\nفاكيشن غسول وايتينج فوم 200مل\nفاكيشن كافيين5% سيرم للبشره 30 مل 674\nفاكيشن ليب بالم 15مل بينا كولادا221\nفاكيشن ليب بالم 15مل دراجون فروت245\nفاكيشن ليب بالم 15مل عسل وكاكاو 238\nفاكيشن ليب بالم 15مل فراولة 214\nفاكيشن ميسلار اكوا ريبير 636\nفاكيشن هاند كريم بطيخ 60مل 559\nفاكيشن يونى وايت نايت كريم 60مل\nفاكيشن يوني وايت داى جيل 60 ملى\nفالبرويكس 500 مجم 30 قرص س ج\nفالبوايست -اس آر 20 قرص س ج\nفالبونكس 200 مجم 40 قرص\nفالجيستريل تنظيم حمل 21 قرص\nفالساتنس بلس 25/160 مجم 30 قرص س ج\nفالور امبولات للشعر 7 امبول\nفالور ديب كريم للشعر 150 جم\nفالور شامبو &بلسم للشعر 250 مل\nفالور شامبو ضد القشرة 200 مل\nفالور كريم للشعر 120 مل\nفالور لوشن للشعر 150 مل\nفالور ماسك للشعر 250 جم\nفاليوليت شراب 120 مل\nفام كبسول شريطين(س.ج)\nفامفرين 30 كبسولة\nفاموتاك 20 مجم\nفاموتاك40 اقراص س ج\nفاموتين 40 مجم 20 قرص سعر جديد\nفاموتين 20مجم اقراص سعر جديد\nفاميكس دش مهبلى220 مل\nفانج رير شاور جيل للبكتريا 200مل\nفانسيبت بخاخ مطهر للجلد 60 مل\nفانفيلدا 500/50 مجم 30 قرص س ج\nفانفيلدا 850/50 مجم 30 قرص\nفانفيلدا بلس 1000/50 مجم 30 قرص\nفانكوميسين 1000 مجم\nفانكوميسين500 مجم\nفانو كريم 50 جم س ج\nفايتو بالانس سبراى 75 مل\nفايتو جو جرين سبراى 75 مل\nفايتو فيتامينات مكمل غذائى 30 قرص\nفايركتا 100 مجم 12قرص س جديد\nفايركتا بلس 4 قرص\nفايسيد زيت شعر لحشرات الشعر 60مل س ج\nفبيوريك 120 مجم 10 قرص س ج\nفبيوريك 40 مجم 20 قرص س ج\nفبيوريك 80 مجم 30 قرص س ج\nفتاشى جايد كبسول سعر جديد\nفتاشى كبسول س.ج\nفرافيرو 27 مجم 30 كبسوله س ج\nفرايدن 30 كبسولة\nفرايوميد مساج جل 75 جرام\nفرتيتونكس 30 كبسولة س ج\nفروزين عرض غسول + كريم نهار\nفروزين عرض كريم نهار+ ليل\nفروست جل 100 جم س ج\nفروست سبراى 100 مل س ج\nفرى اوميجا شراب 60 مل\nفرى توج 20 كبسولة\nفري فيت مضاد للاكسده 20 قرص\nفريز ليزا مساج جل 50جرام\nفريزليزا مساج سبري 120 ملى\nفريش اند شاين شامبو ضد القشرة 500 مل\nفريش جل العناية بالسيدات 75 جم\nفريشتيلد سبراي 60 مل\nفلابو 40 مجم نقط 15 مل\nفلاتوكاربون ادفانس 20 كبسولة\nفلاتوكاربون بلس 20 كبسولة\nفلاتيديل 30 قرص س ج\nفلاتيكون نعناع 30 قرص\nفلاجوشون 20 مجم 5 قرص س ج\nفلاجيلات شراب 100 مل\nفلادازول 4 قرص س ج\nفلازاكور 30 مجم 10 قرص س ج\nفلازاكور 6 مجم 10 قرص س ج\nفلافيسيف 100مجم / 5 مل 30 مل\nفلافيسيف 100مجم شراب 60مل\nفلاكسوبرايد 5 مجم 30 قرص سعر جديد\nفلاكورت 30 مجم 20 قرص\nفلاكورت 6 مجم 20 قرص\nفلاموتال 400 مجم 30 قرص\nفلاموتال 600 مجم 20 قرص\nفلاموتال 800 مجم 10 قرص س ج\nفلاموجيست 30 قرص س ج\nفلاميفاست50 مجم 30 قرص س ج*\nفلدورال 3 امبول\nفلدين 20 مجم 10 قرص فوار س جديد\nفلدين 20مجم 10كبسولة س.ج*\nفلدين 3 امبوله سعر جديد\nفلدين 6 امبول\nفلكسوفان 20 كبسوله س ج\nفلوبادكس 4 مجم 20 كبسولة س ج\nفلوبرونك 200 مجم 10 كيس\nفلوبرونك 600 مجم فوار 10 قرص\nفلوتاك 75 مجم 20 قرص س ج\nفلوجينيل 600 مجم 10 اقماع مهبلية س ج\nفلوراسيرتا 5 مجم 20 قرص\nفلوراكس 20 كبسولة\nفلورست 20 قرص سعر جديد\nفلوروفلوكس 400 مجم 10اقراص سعر جديد\nفلوروكينوموكس 5 و % قطرة 5 مل س ج\nفلوزيجليبتين 10 / 5 مجم 30 قرص\nفلوفير 6قرص سعر جديد\nفلوفير شراب 30 مل\nفلوكا نقط للعين س ج\nفلوكسامو 1جرام اقراص سعر جديد\nفلوكسيا 42 قرص\nفلوكسيا ديكسو ميلك لوشن 200 مل\nفلوكسيا ريجينيا كريم للبشرة 40 مل\nفلوكسيا كوريجر سيرم للشعر 50 مل\nفلوكسيبسي 400 مجم 10 قرص\nفلوكورال 150 مجم 4 كبسولة\nفلوموكس 1 جرام 1 فيال\nفلوموكس 1 جم 15 قرص س ق\nفلوموكس 250 مجم شراب 100 مل س ج\nفلوموكس 500 كبسول 16 كبسوله س ق\nفلومينير ادفانسيد جل 50جرام\nفلوميوسيل 300 مجم / 3 مل 5 امبول س ج\nفلوميوسيل 600 مجم فوار 10 قرص سعر جديد\nفليب فان اسبراي\nفليب فان نقط\nفليبوتون 3 امبول\nفليبوفينال جل موضعي 40 جم س ج\nفليكتور جيل 25 جم سعر جديد\nفليكتور50 مجم 30 كبسوله س جديد\nفليكس 50 ميكروجرام/بخه 16 جم سعر جديد\nفليكسوتيد 125 مكجم ايفوهيلر 60 جرعة س ج\nفليكسوتيد ايفوهيلر50 ميكروجرام س ج لا ترد3 - 028\nفليكسولايت (محلول معالجة جفاف) برتقال 240 مل\nفليكسولايت (محلول معالجة جفاف) تفاح 240 مل\nفليكسونيز بخاخ 120جرعة س جديد\nفليكسيلاكس 30 قرص\nفنتال بخاخ 200 جرعة س ج\nفنتال بخاخ مركب200 جرعة س ج\nفنتولين ايفوهيلر 200 جرعه س ق\nفنتولين شراب 125 مل س ج\nفنجى كير صابون 80 جم\nفنجيكان 150 مجم 2 كبسوله سعر جديد\nفنستيل نقط 15 مل لا يرد\nفوار فروت فاركو 6 كيس س.ج\nفوت سمارت كريم 60جم\nفوترينت 200 مجم 30 قرص س ج لا يرد\nفوتوستيرول كريم 30 جرام\nفوجو 30 كبسوله\nفور كيدز باروت شراب 120 مل\nفور كيدز بيلى نقط 15 مل\nفوربيودس 60 كبسوله س ج\nفورتادا 20 مجم 4 قرص\nفورتازيديم عضل 1 جم 1 فيال\nفورتام 0.5 مجم 1 فيال\nفورتام 1جم 1 فيال\nفورتامايند 500 مجم 5 امبول س ج\nفورتروستيب 60 مجم 6 قرص سعر جديد\nفورتوكسيكالم 15 مجم 20 قرص\nفورتوكسيكالم 20 مجم 20 قرص\nفورتي بون 10 كيس\nفورتيموكس قطرة عين 10 مل سعر جديد\nفورتيموكس بلس قطرة عين 5 مل سعر جديد\nفورتيو 1 قلم للحقن 20 /80 ميكرو س ج\nفورسيجا 10 مجم 28 قرص س ج\nفورفلوزين 10 مجم 30 قرص\nفورموهال 30 كبسولة\nفوستيمون 150 مجم 1 فيال\nفوستيمون 75 مجم 1 فيال\nفوكاستين 500 مجم 20 كبسولة\nفوكسيلاج نقط بالفم 30 مل\nفولا فوليك 20كبسوله\nفولبرازال 40 مجم 14 كبسولة س ق\nفولبينو 30 قرص\nفولتارين 100 اس ار 20 قرص س ج\nفولتارين 25 مجم لبوس س ج\nفولتارين 3 امبوله س ج\nفولتارين 50 مجم 20 قرص س ج\nفولتارين 6 امبوله س ج\nفولتارين جيل 100 جم س ج\nفولتارين جيل 25 جم صغير س.ج\nفولتارين جيل50 جم س ج\nفولدكس رول اون بلوسوم 60 جم\nفولدكس رول اون مون لايت 60 جم\nفولدكس كريم 50 جم سعر جديد\nفولكازين 30 قرص\nفولكاسيف 30 كبسولة\nفولى ايرث 30 قرص\nفوليتراكتين 500مجم 7اقراص\nفوليتون كريم شعر 120 جرام\nفوليسيت انتى هير لوشن 120مل س ج\nفوليسيت شامبو 150مل\nفوليسيت لوشن 6 امبولات 10مل س ج\nفوليسيت ماسكارا لوشن 10مل\nفوليك اسيد شراب 60 مل\nفوليكاب 2.5 مجم 24 قرص س ج\nفوميبريك 10/10 مجم 30 قرص سعر جديد\nفوميترينات 20 /20 مجم 30 قرص\nفوميوتى 10 اكياس\nفوناسبير 10 مجم 14 قرص\nفوناسبير 20 مجم 30 قرص\nفوناسيدان 10 مجم 28 قرص\nفوناسيدان 20مجم 28 قرص\nفونداكلاف 1 جم 12 قرص س جديد\nفونداكلاف 457 مجم شراب 75 مل س ج\nفوندالوس 20 مجم 20 قرص س ج\nفونزاسيانس 20 مجم 20 قرص\nفونسيكا 10 مجم 14 قرص س ج\nفونسيكا 20 مجم 14 قرص س ج\nفونوبرافين 20 مجم 28 قرص\nفونوبيب 10 مجم 20 قرص\nفونوبيب 20 مجم 20 قرص\nفونوجستريك 20 مجم 20 قرص للتفتيت بالفم\nفى الير وايتنج كريم للمناطق الحساسة 50 مل س ج\nفى بى ال اس ماجنى بى6 /90 قرص\nفى بى كريم 30 جم\nفى جون 100 مجم 8 قرص\nفي ارنيكير جيل منظف للبشرة 25 جم س ج\nفي ارنيكير جيل منظف للبشره 70 مل س ج\nفي الير اكوا كريم مرطب 150 جم س ج\nفي الير اي كونتور كريم 30مل\nفي الير سيكا كالم كريم 50 جم\nفي الير كلينسر فوم 200مل\nفي الير لوشن مقوي للاظافر 15مل\nفي الير ماء ميسيلار 200مل\nفي الير وايتنج كريم للبشرة 50 جم\nفي الير يوريا هيدرا كريم 150 جم\nفي اورثو فيتامين للعظام 30 قرص\nفي اوميجا (3) 30 قرص\nفي برنكو شراب 120 مل\nفي بي كومبلكس 30 كبسولة\nفي بيبتايد شوكولاتة 600 جرام\nفي بيبتايد فانيليا 600 جم س ج\nفي بيبتايد فراولة 600 جم\nفي بيوتين 30 كبسولة\nفي بيوتين 60 كبسول\nفي سكن مكل غذائي 30 كبسوله\nفي سلم 30 كبسولة\nفي شيتوهسك 30 قرص\nفي فاوند لوشن تجاعيد 30 مل س ج\nفي فيتامين دي /30 كبسولة\nفي فيرو حديد 30 قرص\nفي كير 30 كبسول\nفي كير 60 كبسول\nفي ميلاتونين 2 مجم 120 قرص\nفي ميلاتونين اس ار 2 مجم 120 قرص\nفي هير بيور ان اكسترا 30 كبسوله\nفي هير مكمل غذائي 60 كبسوله\nفي وايت مضاد اكسده 30 كبسوله\nفياترازو 80 مجم 3 اقماع مهبليه س ج\nفياترازو 8 مجم كريم مهبلى 30 جم\nفياجرا 100 مجم 4 قرص\nفياجرا 50 مجم 4 قرص سعر جديد\nفيافاج 100 مجم 12 اقراص س ج\nفيافاج 25 مج 10 قرص س.ج\nفيبراميسين 10 كبسولة س ج\nفيت بار صابون 100 جم س ج\nفيت دى3&ك2 نقط 10 مل\nفيتا بالم كريم مرطب 100مل056\nفيتا بالم كريم مرطب 200 مل032\nفيتا بالم كى بى كريم100مل247\nفيتابوينت امبولات ضد القشرة 5 امبول\nفيتابوينت امبولات لتساقط الشعر 10 امبول\nفيتابوينت تونك سبراى 120 مل\nفيتابوينت شامبو ضد القشرة 250 مل\nفيتاترون 30 كبسوله س ج\nفيتاسمارت نقط 30مل\nفيتاسيد ج 1 جم فوار 12 قرص س.ج\nفيتاسيد كالسيوم- 12 قرص فوار\nفيتاكير ابل فينجر كومبلكس 30 كبسوله\nفيتاكير ادفانسيد تيدى جامى 30 كبسوله\nفيتاكير اشواجاندا 30 قرص\nفيتاكير افريكان مانجو 20 كبسوله\nفيتاكير اوبتى د3&ك2 فيتامين 30 قرص\nفيتاكير اوميجا +دي اتش ايه 30 جامى\nفيتاكير اوميجا كبار 60 كبسوله\nفيتاكير ب 12 ( 1000 مجم ) 30 قرص\nفيتاكير بروبايوتيك ادفانسد 20 كبسوله\nفيتاكير جارسينيا 1600 مجم 20 كبسوله\nفيتاكير جرين كافى 20 كبسوله\nفيتاكير ساو بالميتو 30 كبسولة\nفيتاكير فيتامين سى 30 جامى\nفيتاكير فيتامين سى 90 جامى\nفيتاكير كوكيو 10 / 20 كبسولة\nفيتاكير ماكس اوميجا كبار 30 كبسوله\nفيتال ماتيرنا بلاس30 قرص\nفيتالورميد شراب 120 مل\nفيتالوشوك بلاس مكمل غذائي 10 كيس س ج\nفيتالوكس + 50 جينسينج 30 قرص\nفيتالوكس ايف 30 قرص\nفيتالوكس ايه زد 30 قرص 1+1 عرض\nفيتالوكس بي 12 انرجي10 امبولات 7 ملى\nفيتالوكس جونيور شراب 200مل+اى زد 30 قرص عرض\nفيتالوكس كومبلكس اى زد 100 قرص\nفيتالوكس كومبلكس اى زد 30 قرص\nفيتالوكين 30 كبسولة\nفيتالوكين فورت 30 كبسولة\nفيتامارت بلس كريم 100 جم\nفيتاماونت رجال 15 كبسولة س ج\nفيتاماونت سيدات 15 كبسوله س ج\nفيتامين ب 12 ( 1000 مجم ) 30 كبسوله س ج\nفيتامين بى ناين 400 مكجم 20 قرص\nفيتامين د3 /400 وحدة 30 قرص\nفيتامين سى زنك 30 قرص\nفيتامين ه فورت 400 مجم ميباكو20 كبسوله\nفيتامين هـ 1000 فاركو س.ج\nفيتامين هـ 400 مجم فاركو 24 كبسوله س ج\nفيتامينات فايتو مكمل غذائى شراب 100 مل\nفيتاهير 60 قرص س ج\nفيتاويل اشواجندا كومبليكس 60 كبسولة\nفيتاويل جليسينات الحديد 30 كبسولة\nفيتاويل خل التفاح المركز 1500 مجم 60 كبسولة\nفيتاويل ماغسيوم ال ثريرونات 60 كبسولة\nفيتاويل نايترك اكسيد 60 كبسولة\nفيتايامى 30 قرص س ق\nفيترو كولاجين 7 كيس\nفيتموتوس مكمل غذائى 20 قرص\nفيتو كريم 32 جم\nفيتوسيتامول 65/500 مجم 24 قرص س ج\nفيتونكس 20 كبسولة\nفيتوياجرا 100 مجم 12 قرص للذوبان بالفم\nفيتيفيكت شراب 120 مل\nفيتيلو لوشن&كريم لتوحيد لون الجلد عرض\nفيجالاكاب 20 كبسوله\nفيجاموكس قطرة 5 ملي\nفيجوتون بلس 20 قرص س ق\nفيجيدال فيتامين د3 / 30 قرص تحت اللسان\nفيجيدال ك نقط 15 مل\nفيجيفرون 30 كبسولة\nفيجيكالسى 30 قرص\nفيدروب نقط 15 مل سعر جديد\nفيدوكسفليك شراب 120 مل\nفيرا سكار جيل بامب 30 جم\nفيرا سكار ديوال اكشن جل 20 جم\nفيرا كير جيل 50 جم\nفيرا كير ادفانس جيل 60 جم\nفيربينو كبسولات حديد 20 كبسوله\nفيردكس البا سيرم للبشرة 30مل\nفيردو 250مجم 20 قرص\nفيردى بروتين بار مشكل50 جم بالعلبة 12ق\nفيردى ستيفيا سكر 150جم 100كيس\nفيردى ستيفيا سكر 75جم50 كيس\nفيرسيرك 16 مجم 30 قرص س.ج\nفيرسيرك 24 مجم 30 قرص س جديد\nفيرم 1 - 500 مجم 28 قرص\nفيرنيلار 5 مجم 20 قرص س ج\nفيرنيلار شراب 60 مل س ج\nفيروترون 30 كبسوله س ج\nفيروترون فورت 30 كبسولة\nفيروجاست 30 كبسولة\nفيروجلوبين 30 كبسوله س ج\nفيروجلوبين شراب 120مل س ج\nفيروجلوبين نقط بالفم للاطفال 30 مل\nفيروديب 30 كبسولة س ج\nفيروديب شرب 150 مل س ج\nفيروديونال 30 كبسوله س ج\nفيروستات 200مجم شراب120 مل\nفيروستات 400 مجم شرب 100مل\nفيروماك 30 كبسولة\nفيروهيلثي شرب 120 مل س ج\nفيرينو ( مكمل غذائي ) 30 كبسولة س ج\nفيزيكول مساج جيل 120 جم\nفيزيكير 10 مجم 30 قرص سعر جديد\nفيزيكير 5 مجم 30 قرص س جديد\nفيسرا شراب 120 مل س ج\nفيسرالجين 20 قرص س ج\nفيسرالجين حقن 6 امبولة س ج\nفيسرالجين شراب س ج\nفيسكوسيل 50 مجم سرنجة 10 مل\nفيسومير بيى يونى دوز\nفيسومير رضع بخاخ س ج 22\nفيسومير سترونج جيت كبار واطفال+10سنة\nفيسومير نورمال جيت للكبار واطفال+6سنة\nفيسومير هايبرتونيك 135 مل\nفيسومير يوكالبيتس 135 مل س ج\nفيفند 200 مجم 1 فيال س ج\nفيفند 200 مجم 10 قرص لا ترددد\nفيفيدول كريم 100 جم س ج\nفيكساديب 150 مجم اس ار 30 قرص\nفيكسوستادين 120 مجم 20 قرص\nفيكسوستادين 180 مجم 20 قرص\nفيكسوليتك شراب 120 مل س ج\nفيكسون 120 مجم 20 قرص\nفيكوفارتيك 20 مجم 28 قرص\nفيكوفارتيك بلس 12.5/20مجم 21قرص\nفيكوفارتيك بلس 12.5/40مجم 21قرص س ج\nفيل جود ايما ماكس كريم 100مل\nفيل جود بيبتايد سيرم لتفتيح البشرة 30 مل\nفيل جود تونر 200 مل\nفيل جود جو سكين كريم للبشرة 200جم\nفيل جود سكالا سيرم 120مل\nفيل جود سكالا شامبو 250مل\nفيل جود سيبا بيور جل 100مل\nفيل جود سيبا بيور سبراي120 مل\nفيل جود سيبا بيور سيرم 50مل\nفيل جود سيبا بيور كلينسر 250مل\nفيل جود سيرم تى اكس ايه تنظيف الوجه 30 مل\nفيل جود سيرم لترطيب الوجه 30 مل\nفيل جود سيكا ماكس كريم للبشرة 50 جم\nفيل جود فور كراك كريم 100جم\nفيل جود فور لايت ريجوفانتنج 30مل سيرم\nفيل جود فور لايت لايتننج كريم 50مل\nفيل جود فور لايت لايتننج لوشن 100 مل\nفيل جود فور لايت وايتننج كلينسر 250 مل\nفيل جود فور مويست ايمولينت كريم100جرام\nفيل جود فور مويست بادى لوشن 200 مل\nفيلداجلوز 50 مجم 30 قرص س ج\nفيلداجلوز 850/50 مجم 30 قرص\nفيلداجلوز بلس 50 /1000 مجم 30 قرص س ج\nفيلداجلوز بلس 50 /500 مجم 30 قرص س ج\nفيلدافورمين 1000/50 مجم 30 قرص س ج\nفيلزوليد 600مجم 10قرص\nفيلوزاك 20 مجم 30قرص س ج\nفيلوسيف 1 جم 1 فيال لا يرد دد 3 - 027\nفيلوسيف 1 جم اقراص س ج\nفيلوسيف 500 مجم 16 كبسوله س ج\nفيمابنت 2.5 مجم 30 قرص س ج\nفيمتونكس 30 كبسوله\nفيموجيسال 21 قرص س ج\nفيموستون 2 / 10 مجم 28 قرص\nفينادون شراب 100 مل س ج\nفيناكس 30 قرص س ج\nفيناكسان 500 مجم اقراص\nفينتامور اكنى جل للبشرة 40 جم\nفينتامور دابل كلينسر 200 مل\nفينتامور سيرم 30 مل\nفينتامور صن سكرين جل 75 جم\nفينتامور غسول للوجه 200مل\nفينتامور كريم 60جرام\nفينتامور كريم تفتيح للاماكن الحساسة 60 جم\nفينتامور كريم جل تفتيح ليلى 60 جم\nفينتوسبان شراب للكحه 120مل\nفينتوكف شراب ( خالى من السكر ) 125مل س ج\nفينتوكف شراب(بإضافة السكر) 125ملى\nفينتى ليف شراب 120 مل\nفينجوفى 2.275 مجم بخاخ 18 مل\nفيندكسين 125مل شراب س ج\nفينشيب120 مجم 30 كبسولة\nفينلاماش 75 مجم 30 كبسولة\nفينوسين كريم (جى تى ان ) 50 جم\nفينوكسلاب 10 مجم 20 قرص\nفينوكسلاب 20 مجم 20 قرص\nفينولين ايدروجيل 100 جم\nفينولين ايدروجيل 40 جم\nفينومى دارك سبوت كريم للبشرة 50 مل\nفينومى كريم كولاجين لمحيط العين 30 مل\nفينومى كولاجين سيرم للبشرة 30 مل\nفينومى كولاجين كريم للبشرة 50 مل\nفينومى هيالورونيك سيرم للبشرة 30 مل\nفينومى وايتينج جلو بدى بالم 175 مل\nفينوويست 500 مجم 30 قرص\nفينيتوين ايه اى تى سبراي 150 مل\nفينيتين 100 مجم 50 قرص\nفينيتين 250 مجم 10 أمبولات\nفيوتابان 40 مجم 28 قرص\nفيوتافيلديكس 50 / 1000 مجم 30 قرص\nفيوتافيلديكس 850/50 مجم 30 قرص سعر جديد\nفيوتاكوسيب 60مجم 30قرص\nفيوتاكوسيب 90مجم 30قرص\nفيوتشر برو مساج جل 50جرام\nفيورازول 20 قرص س ج\nفيوروسميد بيوكابيتال 40 مجم / 4 مل 50 امبوله\nفيوسامك نقط للعين 10مجم / جم 5 جم\nفيوسى كريم 30 جم\nفيوسى مرهم 15جم س ج\nفيوسي زون كريم 15 جم\nفيوسي زون كريم 30 جم\nفيوسي كريم 15 جم صغير س ج\nفيوسي مرهم 30 جم س ج\nفيوسيدرم كريم 15جم س .ج\nفيوسيدل كريم 15 جم سعر جديد\nفيوسيدين كريم 15 جم صغير س.ج\nفيوسيدين كريم 30 جم / كبيرر س ج\nفيوسيدين مرهم 15 جم صغير س ج\nفيوسيدين مرهم 20 جم وسط\nفيوسيدين مرهم 30 جم كبير رر س ج\nفيوسيست مكمل غذائي 30 قرص س ج\nفيوسيست مكمل غذائي 60 قرص سعر جديد\nفيوسيكورت كريم 15 جم صغيرر س.ج\nفيوسيكورت كريم 20 جم وسط س.ج\nفيوسيكورت كريم 30 جم مم\nك دي نقط باالفم 15 مل\nكابرون 20 قرص س ج\nكابوتريل 25 مجم 20 قرص\nكابوتريل 50 مجم 20 قرص س ج\nكابوتن 25 مجم 20 قرص س ج\nكابوتن 50 مجم 10 قرص س.ج\nكابوزايد 30 قرص س.ج\nكابيكسى شامبو 250مل\nكابيكسى انتينس اسبراي 125 مل 113\nكابيكسى انتينس دراي فوم 120مل 658\nكابيكسى بلسم ادفانس ريبير 250مل382\nكابيكسى بلسم ضد القشرة 250مل 368\nكابيكسى تونيك اسبراى 250مل\nكابيكسى سيرم 10مل لمعالجة الرموش والحواجب 247\nكابيكسى سيرم 120 مل\nكابيكسى سيرم سبراي ضد القشرة 120مل351\nكابيكسى شامبو ادفانس ريبير 250مل399\nكابيكسى شامبو ضد القشرة 250مل344\nكابيكسى فورتيليزر هير ماسك 250 جرام\nكابيكسى كريم 120جم سعر جديد\nكابيكسى ليف ان هيت بروتكشن سبراي 200مل405\nكابيكسى هير اويل 30مل 971\nكابيكسى هير فورتيليزر انتى هير لوس فيال\nكابيكسى هير فورتيليزر كونديشنير 250 جرام\nكابيكسى هير ماسك ادفانس ريبير 250مل375\nكابيلورين 30 كبسولة\nكاتوميجا شراب 120 مل\nكاتيفاروكس 10 مجم/ 1 مل شرب 100 مل\nكاتيفاروكس 100 مجم 30 قرص\nكاتيفاروكس 50 مجم/ 5 مل 1 امبول\nكاجيو كريم تفتيح للبشرة 50 جم\nكاجيو كريم لحب الشباب 50 جم\nكاجيو كريم مرطب للبشرة 50 جم\nكادوريفيا 30 قرص\nكادى ديرم كريم60جم س ج\nكاربالتا 60مجم 30كبسولة\nكارباميد لوشن نيوترينورش 75 مل\nكارباميد بروف 30جرام كريم\nكارباميد كريم 30 جم س ج\nكارباميد نيوترينورش كريم 30 جم\nكاربوتين 20 قرص\nكاربوكاندكس بلس 30 كبسولة\nكاربون 20 قرص\nكاربى بيبى لوشن 120 مل\nكاربيمازول 5 مجم 50 قرص س ج\nكارتيزاد 10 قرص سعر جديد\nكاردورا 1 مجم 21 قرص سعر جديد\nكاردورا 4 مجم 14 قرص س ج\nكاردورا 4 مجم اكس ال 28 قرص سعر جديد\nكارديفو كير 30 قرص\nكارديكسين 40 قرص\nكارديكسين 5 أمبول\nكارديلول 25و6 مجم 30 قرص س ج\nكارديلول 25 مجم 30قرص\nكارديوميب 200 مجم 30 كبسولة\nكارفالون 25 مجم 20 قرص س ج\nكارفالون 50 مجم 20 قرص س ج\nكارفيد 25 مجم 30 قرص س ج\nكارفيد 6.25 مجم 30 قرص\nكارمينكس فوار س ج\nكارنفيتا ادفانس رجال 30 كيس س ج\nكارنفيتا فورت 30 قرص س ج\nكارنيتول شراب 60مل س.ج*\nكارنيتول بلس 50/100 20 قرص\nكارنيتول500مجم30قرص سعر جديد\nكارنيكسيس 20 قرص\nكاروسكاي صن سكرين + 50 كريم 75جم\nكاروكسا سكار جيل 15 جم\nكاروكسا سكار جيل 30 جرام\nكاريزما بانثينول كريم 30 جم\nكاريزما بانثينول كريم 50 جم\nكاريزما بلوماريزما كريم 30 جم\nكاريزما بيبى كريم 50 جم\nكاريزما سمايل غسول للفم بالقرنفل120 مل\nكاريزما سمايل غسول للفم كرز120 مل\nكاريزما سمايل غسول للفم نعناع 120 مل\nكازوديكس50 مجم 28 قرص س ج\nكاست 10 مجم 10 أقراص\nكاست 4مجم 14 كيس س ج\nكاست 5 مجم 14 قرص س ج\nكافتوهيست 0.25% نقط للعين 3 مل س ج\nكافسيد لبوس اطفال\nكافسيد لبوس رضع\nكافيجلوب شراب 100 مل\nكافينتول شراب 120 مل س ج\nكال بريج مضغ 30 قرص\nكال بريج 30 كبسول س ج\nكال بريج د 30 قرص س ج\nكال ماج 30 قرص\nكال ماج دي 30 كبسولة س ج\nكال ماج جوينت 30 قرص س ج\nكال ماج فورت شراب 120 مل سعر جديد\nكالاميل لوسيون 100مل المهن سعر جديد*\nكالامين لوسيون نوفكس س ج\nكالامين لوشن 120مل فيوتشر\nكالتونكس كالسيوم 30 قرص\nكالدين زنك شراب 120 مل س ج\nكالدين سي 30 قرص س ق\nكالزينورانت شرب 120 مل\nكالسبينو فيتامين كالسيوم 20قرص\nكالسى ماكس 600 مجم 30 قرص\nكالسى ماكس بلاس 30 قرص\nكالسي ديب 30 قرص\nكالسي ديب شرب 150 مل\nكالسيبوكس 120مل شراب\nكالسيترون 30 كبسولة س ج\nكالسيتو زنك شراب 120 مل س ج\nكالسيتونيوم 100 وحده = مياكلسيك 5 امبول لايرد 5/27\nكالسيتونيوم 50 وحده لايرد 5/27\nكالسيدول كالسيوم 1 مجم 20 قرص س ج\nكالسيزوم د 60 كبسوله\nكالسيزوم فور كيدز شراب 120 مللي\nكالسيكولاج شراب 120 مل\nكالسيكولاج مكمل غذائي 20 قرص\nكالسيما كالسيوم شوكولاتة 30ق\nكالسيمات 500 مجم 12 قرص سعر جديد\nكالسينكس بلس شراب 120 مل\nكالسيوجام 20 قرص س ج\nكالسيوم 3 مكمل غذائي 20 قرص\nكالسيوم بكس شراب 120 مل\nكالسيوم د3 اف 30 قرص س ج\nكالسيونات 6 امبو ل\nكالم سكين كريم 40 جم\nكالميدسين 30 قرص\nكالمير بلس سبراى 130 مل\nكالمير سبراى 130 مل\nكالمينال شرب 120 مل س.ج\nكالهيبارين5000 وحدة 3 أمبولة س ج\nكالوبين نقط بالفم 20 مل س ج\nكاليستيلا بيور سيرم 30 مل\nكاليستيلا بيور كريم 60 جم\nكاليمابيكس 10 مجم اى كيو 30 قرص\nكاليمابيكس 15 مجم اى كيو 30 قرص\nكاميكسر 120مل شراب\nكان سبراى 60 مل\nكان كان ديليكت غسول للفم 120 مل\nكان مضمضة بالقرنفل 120 مل\nكانتريزون شراب اطفال 120 مل\nكانتى كولين شراب 100 مل\nكانتينيرا 10 كبسولة\nكاندلكان 16مجم 14قرص\nكاندلكان 4مجم 14قرص س ج\nكاندلكان 8 مجم 14 قرص س جديد\nكاندلكان بلس16/12.5مجم14قرص س.ج\nكاندلكان بلس32/12.5مجم 14قرص س.ج\nكانديستان كريم 40 جم\nكانديكيور 600 مجم 3 لبوسة\nكانديكيور كريم 30 جم س جديد\nكانزارتان 150 مجم 30 قرص\nكانزارتان 300 مجم 30 قرص س ج\nكانزارتان بلاس 150 / 12.5 مجم 30 قرص\nكانو لايف 10 كبسولة\nكانيفيرون اونو 30 قرص\nكبراديل 500 مجم 30 قرص س ج\nكبراديل اكس ار 500 مجم 30 قرص\nكبرجامون 5و مجم 2 قرص\nكتافست 50 مجم 9 كيس س ج\nكتافلام 50 مجم 20 قرص س ج\nكتافلام 75 مجم 6 امبول س ج\nكرافتى دى 30 قرص\nكرانبي 20 قرص س ج\nكربابكس 200 مجم ممتد المفعول30 قرص\nكربابكس 400 مجم سى ار 30 قرص\nكرستوليب 10 مج 30 قرص س ج\nكرستوليب 20 مجم 30 قرص\nكرنوكف شراب 120 مل\nكرو برو 30 كيس\nكروماكس 60 كبسولة س ج\nكروميترون 30 كبسولة س ج\nكروميوم 20 كبسولة س ج\nكريبتوبير شراب 60مل\nكريبتوناز 12 قرص س جديد\nكريبتوناز شراب س جديد\nكريستاتين 20 مجم 30 قرص\nكريستاتين 5 مجم 30 قرص\nكريستور 10 مجم 28 قرص س ج\nكريستور 20 مجم 28 قرص\nكريستور 5 مجم 28 قرص س ج\nكريمبى غسول للعناية بالمراة 120 مل\nكرينديا 10 مجم 28 قرص\nكرينديا 20 مجم 28 قرص\nكريوفيرد مكمل غذائى كولاجين علبة 10 كيس 318\nكريوفيرد مكمل غذائى للمفاصل علبة 10 كيس 325\nكف ريست شراب 120 مل\nكفلكس 500 مجم12 قرص س ج\nكلاتكس 75مجم 30قرص سعر جديد\nكلاجون فوار 10 كيس س ج\nكلاجون 20 كبسوله س جديد\nكلاريتين مضغ 10 مجم كبار 30 قرص\nكلاريتين مضغ 5 مجم اطفال30 قرص\nكلاريثرو 250 مجم 14 قرص\nكلاريثرو 500 مجم 14 قرص\nكلاريكان 500 مجم اس ار 14 قرص\nكلاريمكس 500 مجم 14 قرص\nكلاريناز 14 قرص س ج\nكلاسيد 250 مجم 14 قرص س ج\nكلاسيد 500 مجم 14 كبسولة س.ج\nكلاسيد اكس ال 500 مجم 14 قرص س ج\nكلافيبيردون 2 مجم 30 قرص\nكلافيموكس 1 جم 12 قرص سعر جديد\nكلافيموكس 228.5 مجم شراب 70 مل س ج\nكلافيموكس 457 مجم شراب 75 مل س ج\nكلافيموكس625 مجم 12 قرص سعر جديد\nكلافيموكس642.9مجم 75مل شراب\nكلنسو جيل 50 جم\nكلنسو دش مهبلي 200 مل س ج\nكلنفا دش مهبلى 250 مل س ج\nكلوبكس 75 مجم 30 قرص س ج\nكلوروفيل مكمل غذائي شراب 120 مل\nكلوفاتيل 30 قرص س ج\nكلير اير 10 مجم 14 قرص س ج\nكلير اير 4 مجم 14 قرص س ج\nكليرتى صابونة 80 جم\nكليرتى كريم تفتيح 50جم\nكليكسان 20 مجم 2 سرنجة س ج\nكليكسان 60 مجم 2 سرنجه س ج\nكليكسان40 مجم 2 سرنجه س ج\nكليكسان80 مجم 2 سرنجه س ج\nكليمابيكس 10 مجم اى كيو اكس ار 30 كبسولة\nكليمابيكس 15 مجم 30 كبسولة\nكليمادينون 30 قرص س ج\nكلينداسول محلول 30 مل س ج\nكليندام 300 مجم 16 كبسولة\nكو ابروفيل 12.5/150 مجم 28قرص س ج\nكو ابروفيل 300 / 12.5 مجم 28 قرص صص\nكو تارج 12.5/160 مجم 14قرص س ج\nكو تارج 320 / 25 مجم 14 قرص س ج\nكو تارج 320 / 5و12 مجم 14 قرص\nكو تارج 80/ 5و12 مجم 14 قرص س ج\nكو ديوفان25/160 مجم 10 قرص س ج\nكواترو فى كاب 15 كبسولة\nكواترو فى كاب 30 كبسولة\nكوادريدرم كريم 30 جم س ج\nكوافازير قطرة 10مل س ج\nكوانزيم كيو 10 / 60 مجم 30 كبسولة س ج\nكوباد 10000 مجم 30 قرص س ج\nكوباد 4000 وحده 30 كبسولة س ج\nكوبادكسيتين 30 مجم 10 كبسولة\nكوبال 40 قرص س ج\nكوبال اف 40 قرص س ج\nكوبالامون 30 قرص تحت اللسان\nكوبالامين ديبو 5 امبول\nكوترايموكسازول 20 قرص\nكوترايموكسازول شراب 120 مل س ج\nكوتياسو 100 مجم30 قرص\nكوجليرن شراب 120مل اوميجا اطفال\nكوجيكس 10 كيس سعر جديد\nكوجين 10 كيس\nكوجينتول 2 مجم 20 قرص س ج\nكودافين ان شراب 120 مل سعر جديد\nكوديلاترول 30 قرص س ج\nكوديلار شراب 120 مل سعر جديد\nكوراسور 20 قرص س جديد\nكوراسور نقط 15 مل س ج\nكورتوبيكت ادفانس 20 كبسوله\nكورتوبيكت بلس 20 قرص س ج\nكورتيبلكس ب6 اطفال 3 امبوله سعر جديد\nكورتيبلكس كبار 3 امبول سعر جديد\nكورتيكسين فيستا 30 كبسوله\nكورتيلون 20قرص س ج\nكوردو بلس سبراى 60 مل س ج\nكورسودين غسول للفم 200مل\nكورنيتيرز جل للعين 10 جم سعر جديد\nكورنيفريش نقط عين 5 مل س ج\nكوست ساينس فيرتايل رجالى 90 كبسولة\nكوست ساينس فيرتايل سيدات وان 600/180 كبسولة\nكوستاريب 100 مجم 30 قرص س ج\nكوسيمبريل 10/5 مجم 15 قرص\nكوسيمبريل 5/5 مجم 15 قرص\nكوسينبريل 5 / 10 مجم 15 قرص\nكوسينتكس 150 مجم 1 سرنجه لا ترد\nكوسينتكس 300 مجم 2 مل محلول للحقن\nكوفابريندو 10/10 مجم 30 قرص\nكوفابريندو 5/5مجم 30 قرص\nكوفازتك 160 / 25 مجم 14 قرص\nكوفازوتك 160/ 12.5 مجم 14 قرص\nكوفازوتك 80 /12.5 مجم 14 قرص\nكوفرسيل 5 مجم30 قرص س ج\nكوفرسيل بلاس 1.25/5 مجم 15 قرص س ج\nكوفرسيل بلاس 2.5 / 10 مجم 15 قرص س ج\nكوفزيم شراب 120 مل\nكوفى زنك شامبو 200 مل\nكوفيرام 10/ 5 مجم 30 قرص\nكوفيرام 10/10 مجم 15 قرص س ج\nكوفيرام 10/10 مجم 30 قرص\nكوفيرام 5 / 10 مجم 15 قرص س ج\nكوفيرام 5 مجم / 5 مجم 30 قرص\nكوفيرام 5/ 10 مجم 30 قرص\nكوكاست 10 مجم 10 قرص\nكوكاست 4 مجم 7 قرص س ج\nكوكسريتور 90 مجم 30 قرص\nكوكسوريزت 90 مجم 30 كبسوله\nكوكسوريزيت 60 مجم 20 كبسوله\nكوكسينورين 90 مجم 30 قرص\nكولابرافين 100 مل شراب\nكولاجين فريش سى 30 قرص\nكولاكوجين + فيتامين سى اناناس 30 كيس\nكولاكوجين + فيتامين سى بالبرتقال 30 كيس\nكولاكوجين + فيتامين سى بالتوت 30 كيس\nكولاكوجين + فيتامين سى بالفانيليا 30 كيس\nكولاكوجين + فيتامين سى بالفراولة 30 كيس\nكولجيدوفا كولاجين 6 اكياس\nكولد كونترول 20قرص س.ج*\nكولداتريكسى لنزلات البرد 30 قرص س ج\nكولشيسين 100 قرص س ج\nكولميديتين 100 قرص\nكولوسالازين اي سي 500 مجم20 قرص س ج\nكولوسبازمين فورت 20 قرص س ج\nكولوفيرين 135 مجم 30 قرص س ج\nكولوفيرين اس آر 30 قرص س جديد\nكولوفيرين د 30 قرص س ج\nكولونا 40 قرص\nكولى يورينال فوار س ج\nكوليتركس د 3 مضغ 20 قرص\nكوليتركس د 3 نقط 1000 وحدة 20 مل س ج\nكوليتركس د 3 نقط للفم400 وحده 20 مل س ج\nكوليتمب 10 مجم 14 قرص\nكوليروز 10 مجم 21 قرص س ج\nكوليروز 20مجم 21 قرص سعر جديدد\nكوليروز 40 مجم 28 قرص\nكوليروز 5 مجم 14 قرص س جديد\nكوليروز بلاس 10/10 مجم 28 قرص س ج\nكوليروز بلاس 40/10 مجم 28 قرص\nكوليكسين 1 مليون وحدة 1 فيال لا يرد\nكوليلاج نقط بالفم 30 مل\nكولينازور شراب 25 مل\nكومانور 20 قرص\nكومبليت زيت للشعر 120 مل\nكومبوباثى 20 قرص\nكوناديون 10 مجم 30 قرص س ج\nكونازوجلوب 200 مجم 1 فيال\nكونتافيفر 400 مجم 30 قرص\nكونتافيفر شراب 120 س ج\nكونتراكتيوبكس جيل 20 جم سعر جديد\nكونترالوك 20 مجم 14 قرص س ج\nكونترالوك 40 مجم 14 قرص س ج\nكونتراهيستاتين 20 قرص\nكونترولبسى 25 مجم 30 قرص س ج\nكونجستال شراب 120 مل\nكونجيكلير فورت قطرة 5 مل سعر جديد\nكونجيكلير قطرة 5 مل س جديد\nكوندروجين 20قرص\nكونستبرايد 1 مجم 28 قرص\nكونستبرايد 2 مجم 28 قرص\nكونسيل تو كوركت بادي كوريكتور 102 30ملى\nكونسيل تو كوركت بادي كوريكتور 108 30ملى\nكونسيل تو كوركت كونسيلر 203 10 ملى\nكونسيل تو كوركت هيدرا فونديشن 102 30ملى\nكونسيل تو كوركت هيدرا فونديشن 104 30ملى\nكونفاجران 100 مجم 30 كبسولة\nكونفارزيوتام 10 مجم / 1 مل شرب 120 مل\nكونفارزيوتام 100 مجم 20 قرص\nكونفارزيوتام 50 مجم 20 قرص\nكونفيبان 25 مجم 30 قرص\nكونفيبان 50 مجم 30 قرص\nكونفيبان 100 مجم 20 قرص\nكونكور 5 جم بلاس 30 قرص س ج\nكونكور 10 بلس 30 قرص س.ج\nكونكور 10 مجم 30 قرص سعر جديد\nكونكور 2.5 مجم 30 قرص\nكونكور 5 مجم 30 قرص س جديد\nكونكور املو 5/5 مجم 30 قرص س ج\nكونمالا نقط بالف 10 ملى 1+1\nكونيستوفا 2 مجم 28 قرص\nكويتابكس 100 مجم 30 قرص\nكويتابكس 150 اكس ار 30 قرص\nكويتابكس 200 مجم 30 قرص س ج\nكويتابكس 25 مجم 30 قرص س ج\nكويتابكس 300 اكس ار 30 قرص س ج\nكويتابكس 400 اكس ار30 قرص س ج\nكويتابكس اكس ار 50 مجم 30 قرص\nكويتكول 150 مجم اكس ار 30 قرص\nكويتكول 200 مجم اكس أر 30 قرص\nكويتكول اكس ار 300 مجم 30 قرص\nكويتيابين 100 مجم 30 قرص\nكويتيابين 200 مجم 30 قرص س ج\nكويتيابين 25 مجم 30 قرص\nكويتيابين 300 مجم 30 قرص\nكويتيازيك 150 مجم 30 قرص\nكويتيازيك 400 مجم 30 قرص\nكويتيازيك 50 مجم 30 قرص\nكويك سليم 30 كبسولة س جديد\nكويك كول مساج كريم 50 جم\nكى ال واى جل82 جم /كبيرر س ج\nكيباكو بلس سكن وايتننج 50جرام\nكيباكو كريم 60جم س ج\nكيباكو كريم جل اس بى اف (50+) 50 جم\nكيبرا شراب 300 مل\nكيبرا 1000 مجم 30 قرص س ج\nكيبرا 500 مجم 30 قرص س ج\nكيبرون 300 مجم اس ار 100 قرص صص س ج\nكيبوركس 1 جم 8 قرص س ج\nكيبوركس 500 مجم 12 قرص س ج\nكيتورال بلس شامبو 125مل 054\nكيتورولين 30 مجم 5 أمبول سعر جديد\nكيتوفان 150 مجم 30 قرص\nكيتوفان 50 مجم 30 كبسوله س ج\nكيتولاك 20 قرص س ج\nكيتولاك 5 امبول س ج\nكيدز ابيتيت شراب 125 مل\nكيدز ديلى فيت سليب شراب 60 مل\nكيدمين محلول وريدي1 فيال 250 مل\nكير باي كير صابونة 100 جم\nكير باي كير كريم 100 جم س.ج\nكير باي كير بلس 100 جم\nكيراتوهيل فيتامين للشعر والجلد والاظافر 30كبسوله\nكيرافيدا شامبو للشعر 250 مل\nكيراكوز سيرم للشعر 5 امبولات\nكيراكوز شامبو شعر 250 مل س جديد\nكيراكوز هير تونيك لوشن 5 امبولات\nكيرانتى بلسم 200مل\nكيردالود اس ار 6 مجم 30 قرص\nكيرديبين 10 مجم 30 قرص\nكيرديبين 20 مجم 30 قرص\nكيرفي ايست 30 كبسولة\nكيروجانزا جل 50 جم\nكيروفيت 15 كبسولة س ج\nكيريللا 30 مللى محلول سعر جديد\nكيريللا 15 جم مرهم س جديد\nكيفبان شراب 120 مل\nكيفوريك 500مج 10قرص س.ج*\nكيفوريك 750مج 10 قرص\nكيفين تك 7 لزقة س ج\nكيلاتوب كريم 50 جم\nكيماجرا (سيلينافيل100مجم) 4 قرص\nكيماجيل سيليكون 30 جم س ج\nكيمبوريك 20 مجم 1 قرص\nكيمبوريك 20 مجم 2 قرص\nكينوسايكل شامبو للشعر 250 مل\nكينوسايكل كريم للبشرة 60 جم\nكينوستارماكس 500 مجم 10 قرص\nكينوستارماكس 750 مجم 10 قرص\nكينوسيكل سيرم للشعر 200 مل\nكينوموكسى 400 مجم 10 اقراص\nكيو سيبت كحول سبراي 100 مل\nكيو سيرب مكمل غذائى شراب 120 مل\nكيوراجوينت 30 مجم / 2 مل 1 سرنجه\nكيوراسيف 500 مجم 8 كبسول سعر جديد\nكيوراسيف 500 مجم شراب س ج\nكيوراسيف نقط س ج\nكيوراسيف1جم 8 قرص سعر جديد\nكيورام 1جم 12 قرص س ق\nكيورام 312 مجم 75 مل شراب س ج\nكيورام 457 مجم شراب س ج\nكيورام 625 مجم 12 قرص س ج\nلابيبريس 100 مجم 30 قرص س ج\nلاروسوزت 10/10 مجم 30 قرص س ج\nلاروسوزت 20 /10 مجم 30 قرص\nلاروسوزت 40 /10 مجم 30 قرص س ج\nلاريفكس 500 مجم 5 قرص س ج\nلازيلاكتون 100 / 20 مجم 30 قرص س ج\nلازيلاكتون 50 / 20 مجم 30 قرص\nلاسيكس 20 مجم / 2 مل 3 امبول\nلاسيكس 40 مجم 24 قرص س ج\nلاف ماكس 10 امبولات 10 مل\nلافاندرزين لوشن للشعر 60 مل\nلافولا 30 كبسولة\nلاكتو 1 لبن 400 جم\nلاكتو 2 لبن 400 جم\nلاكتو ابيكس فايف 20 كبسولة\nلاكتو ادفانس ( 1 ) لبن 400 جم\nلاكتو ادفانس (2) لبن 400 جم\nلاكتوبامب 30 كبسوله\nلاكتوجيميكان 30 كبسوله\nلاكتوديل 20 قرص س ج\nلاكتوماكس لإدرار اللبن 10 كيس\nلاكتيز نقط بالفم 15 مل س ج\nلاكتيفينور 0.03 مجم 35 قرص س.ج\nلاكتيميسك نقط بالفم 15 مل\nلاكتيول فورت 12 كبسولة س ج\nلاكتيول فورت 6 اكياس س ج\nلاكريتيريز فورت نقط عين 15مل\nلاكريتيريز نقط عين 15مل س ج\nلاكريكارمين محلول للعين 4 مجم/4 مل 30 جرعة\nلاكسيول بى 20 قرص سعر جديد\nلاكوزاميت 100 مجم 30 قرص س ج\nلاكوزاميت 50 مجم 30 قرص سعر جديد\nلاكوزاميت شراب 200 مل س ج\nلاكوفيمب 100 مجم 30 قرص س ج\nلاكوفيمب 50 مجم 30 قرص س ج\nلاموترين 100 مجم 20 قرص س ج\nلاموترين 25 مجم 30 قرص س ج\nلاموترين 50 مجم 30 قرص س ج\nلاميدين 150 مجم 10 قرص\nلاميفين 125 مجم 14 قرص س ج\nلاميفين 250 مجم 14 قرص س ج\nلاميفين كريم 15 جم س ج\nلاميكتال 100 مجم 30 قرص س ج\nلاميكتال 25 مجم 30 قرص س ج\nلاميكتال 50 مجم 30 قرص س ج\nلاناكلور 250 مجم بودره شرب 60 مل س ج\nلانتانون 30 مجم 10 كبسولة\nلانتوبيب 60 مجم 14 كبسولة\nلانزابين 10 مجم 21 قرص س ج\nلانوديل كريم 50 جم\nلانوف 10 اكياس\nلانوفا فيس سيرم 30 مل\nلانوفا نوز سبراى 30 مل\nلانوفاجار نقط 15 مل\nلانوفادى نقط 30 مل\nلانوفازامين 30 قرص\nلانومورا د3 ك2 نقط بالفم للاطفال 15 مل\nلانومورا مالتى فيتامين نقط بالفم للاطفال 30 مل\nلايس نقط 15 مل سعر جديد\nلايف اكستنشن اشواجندا 60 كبسولة\nلايف اكستنشن فيتامين سى 60 قرص\nلايف اكستنشن ماغنسيوم سيترات 100 مجم 100 كبسولة\nلايف بوتاسيوم + ماغنسيوم 60 كبسولة\nلايفوترايبوكس 10 كبسولة\nلايفوليز شراب 100 مل\nلجنوكايين 5 % جيل 20 جم\nلجنوكايين 5% كريم س جديد\nلنجوكورت 0.25 مجم/2 مل محلول للاستنشاق 20 امبول\nلنجوكورت 5و مجم/2 مل محلول استنشاق20 امبول\nلنزوفيوتال 30 مجم 14 كبسوله س ج\nلوبرانيست2 مجم 20 فيلم\nلوبريستيرا محلول للعين 15 مل\nلوبريفيسك1و%قطرة للعين10مل س ج\nلوبريكف شراب 100 مل سعر جديد\nلوتوفلون 2 امبوله س ج\nلوتون 25 مجم 3 أمبول س ج\nلوراز 14 قرص\nلورافاست 100 مل شرب س ج\nلورانوجلوبين بلس 30 قرص\nلورنوكسيكام 8 مجم 30 قرص س ج\nلورين 30 كيس\nلوسار بلس 100/25 مجم 30 قرص\nلوسترال 50 مجم 20 قرص\nلوستى مساج جيل 75 جم\nلوسيدريل 250 مجم 20 قرص سعر جديد\nلوسيدريل 500 مجم 20 قرص\nلوفازا ( اوميجا 3 ) 30 قطعه\nلوفيترود د 3 نقط للفم 30 مل\nلوفير 400 مجم 10 قرص سعر جديد *\nلوفير 800 مجم 35 قرص سريع الذوبان\nلوك لابس سبراي للشعر 120مل\nلوك لابس سيرم للجلد 50مل\nلوك لابس كلينسر للجلد 200 مل\nلوك لابس لوشن للجلد 200 مل\nلوك لابس ماء ميسلار 250مل\nلوكازاندا سبراي للفم 60 ملي س ج\nلوكسي بروبايوتك شرب 10 امبول\nلوكسي بيوتي كوللاجين\nلوكسي جوينت كوللاجين\nلوكسي ميون جونيور شرب 200 مل+اى زد 30 قرص عرض\nلوكيلما 5 مجم 30 كيس لا ترد\nلولا ويست 6 كيس سعر جديد\nلوم هيدرا محلول 250 مل\nلونجاسيف 1 جم عضل 1 فيال\nلوهيدران اكياس سعر جديد\nلى فلوكس 250 مجم 5 قرص\nلى فلوكس 500 مجم 5 كبسوله سعر جديد\nلى فلوكس 750 مجم 7 قرص سعر جديد\nلى لى غسول للسيدات 250 مل\nليباكتوفو 500 مجم 5 قرص\nليبانتيل 145 مجم 20 قرص س ج\nليبانتيل 160 مجم سوبرا 30 قرص س ج\nليبانتيل 300 مجم 30 قرص\nليبترين 20/10 مجم 14 قرص\nليبتور 10 مجم 28 قرص س ج\nليبتور 10 مجم 7 قرص س ج\nليبتور 20 مجم 28 قرص س ج\nليبتور 40 مجم 14 قرص س ج\nليبتور 80 مجم 14 قرص س جديد\nليبرامو 10 اكياس\nليبرون نقط 30 مل\nليبسيرامب 6 مجم 14 قرص\nليبوجلوتاك 30 كبسولة\nليبوزوم ب 12 20 قرص 1000مكجم\nليبوزومال ايرون شرب 100 مل\nليبوزومال فيتامين د3 400وحده 15مل نقط\nليبوفريك فوليك 30 مجم 30 كيس س ج\nليبوفيريك فوليك كيدز شراب 120 مل\nليبوكومب 10 مجم / 10 مجم 30 كبسوله\nليبوكومب 10 مجم / 20 مجم 30 كبسوله\nليبونا 20 مجم اقراص\nليبونا 40 مجم اقراص س ج\nليبيدالون 1 مجم 30 قرص س ج\nليبيدالون 2 مجم 30 قرص س ج\nليبيدالون 4 مجم 30 قرص س ج\nليبيكونترول 80/10 20 قرص\nليبيكونترول 10/10 مجم 20 قرص\nليبينورم 10 مجم 7 قرص س ج\nليبينورم 20 مجم 7 قرص س ج\nليت اب غسول للوجه 200 مل س.ج\nليت اب صابون لتفتيح البشرة 100جم\nليت اب كريم 50 جم س ج\nليتروزول2.5 مجم ( اكديما ) 30 قرص\nليجاتونكس سبراى 30 مل\nليجالون 140 اقراص س ج\nليجامور 6 قرص\nليد سوفت 30جرام كريم\nليد هيلس 30 قرص\nليدوتريبسين 20 قرص\nليدوكايين 2 % الاسكندريه 1 فيال 50 مل\nليدوكايين سبراي 15مل س ج\nليديمتزيل 5 مجم 30 قرص س ج\nليرجيكير 30 قرص\nليرجيكير شراب 120مل س.ج*\nليرو جامى سى زنك حلوى 120 قطعة + 60 قطعة عرض\nليزبيرج املو 20/5 مجم30 قرص\nليزبيرج - املو 40/5 مج 30قرص\nليزبيرج 12.5/40مجم بلس 30قرص س ج\nليزبيرج 20 مجم 30 قرص س ج\nليزبيرج 25/40مج بلس 30قرص سعر جديد\nليزبيرج 40 مجم 30 قرص س ج\nليزبيرج بلس20/12.5مجم 30 قرص\nليسوبريل 10 مجم 30 قرص س ج\nليسيد لوشن 30 مل\nليفابيون 2 مل 6 امبوله س ج\nليفاجول 450 مجم 20 كبسول س ج\nليفانيك 500 مجم 7 قرص س ج\nليفانيك 750 مجم 5 قرص س ج\nليفرالبيومين بلاس 20 كبسوله\nليفرين 20 كبسوله\nليفست نقط 5 مجم سعر جديد\nليفست 20 قرص س ج\nليفست شراب 120 م سعر جديد0*\nليفنوسيز 1000 مجم 30 قرص\nليفودل 500 مجم 5 قرص س ج\nليفودل 750 مجم 5 قرص س جديد\nليفوفلوتانت 750 مجم 5 قرص\nليفوفلوكساسين 500 ماركريل 10 قرص\nليفوفلوكساسين ايفا 500 مجم 10 قرص\nليفوفلوكسين 750 مجم 5 قرص س جديد\nليفوكتيفان 5 مجم 30 قرص\nليفوكتيفان شراب 120مل\nليفوكسين 250مجم 5قرص س.ج*\nليفوهستام 5 مجم 30 قرص س ج\nليفوهستام شراب 120 مل س جديد\nليفوهستام نقط 20 مل س ج\nليفيا بلس 10 اكياس\nليفياكول مساج جل 59 جم\nليفيبكس 1000 مجم30 قرص\nليفيبكس 750 مجم30 قرص س ج\nليفيكتام 1 مجم 20 قرص\nليكسا سيرم الدهب 30 مل\nليكسا غسول للبشرة الجافة و الحساسة 200مل\nليكسا غسول للبشرة الدهنية 200مل\nليكسورا اكنى تريتمنت جيل 50 مل6124\nليكسورا امبولات لتساقط الشعر 8 امبولات\nليكسورا انتى هير لوس لوشن 150 ملى\nليكسورا انتى هيرلوس انتى دانتروف 150 مل\nليكسورا انتي هير لوس شامبو250 مل\nليكسورا ايميولنت جيل 150 مل6131\nليكسورا بادى لوشن للجسم 200مل6148\nليكسورا بادي سكرب 250 مل 26094\nليكسورا بادي ميلك 200 مل\nليكسورا ريجيفونيتنج كلينسر 200 مل6285\nليكسورا سيرم لتفتيح البشره 50 مل\nليكسورا شامبو ضد القشرة 100 مل\nليكسورا غسول فوم للبشره الدهنيه 200 مل\nليكسورا غسول فوم للمناطق الحميميه 200 مل6193\nليكسورا فيس ماسك الوفيرا150 مل6162\nليكسورا كلينسر وايتنج200مل6292\nليكسورا ماسك للعناية بالشعر250مل\nليكسورا ماسك للوجه هيالويورينيك اسيد 150 مل155\nليكسورا مزيل مكياج 200ملى\nليكسورا هاند اويل 40 ملى\nليكسورا هير سيرم 50مل\nليكسورا هير شامبو مغذى 250مل6070\nليكسورا وايتنج كريم 50مل\nليكوسيد ار مرهم 30 جم\nليكوفن ار كريم 30 جم سعر جديد\nليكيستين شراب 100 مل\nليكيلايت محلول بنكهة البرتقال 360 مل\nليلافرى 10 مجم 30 قرص س ج\nليليبل 10 مجم 20 قرص س جديد\nليمتليس لاكتيز 12000 (30 ) قرص\nليمتليس الزايم ماكس 20 قرص س ج\nليمتليس ام اس ام يو سي تي 2 ( 30 ) قرص\nليمتليس ان اسيتيل سيستايين بلاس 10 كيس\nليمتليس اوسوفورتين د3 ( 5000 وحده ) 30 قرص\nليمتليس اوميجا 3 فيش اويل 30 كبسوله س ج\nليمتليس اوميجا 3 كارديو 30 كبسولة\nليمتليس باور ماكس 30 قرص س ج\nليمتليس بروستانورم ماكس 30 قرص س ج\nليمتليس بريناتال اوريجينال 30 كبسولة\nليمتليس بي اي ايه بلس 20 قرص\nليمتليس بيبى دى دروبس 15مل س ج\nليمتليس تورميريك 500 مجم 60 كبسوله\nليمتليس جلو هير 30 قرص س ج\nليمتليس جوينت ايفو بلاس 30 قرص\nليمتليس دايجست ناو اوريجينال 30 قرص\nليمتليس ديوزمين كومبلكس 30 قرص\nليمتليس رجالى (+50) 60 قرص\nليمتليس رينوكس 6 كيس\nليمتليس ستيفيا 50 كيس س ج\nليمتليس سي زنك استحلاب 30 قرص\nليمتليس سيدات (+50) 60 قرص\nليمتليس فريز جيل 50 جم\nليمتليس فورتاليز اورجينال شرب 80 مل س ج\nليمتليس كروماكس ايه سي فى 60 ق\nليمتليس كروماكس كت 30 كيس س ج\nليمتليس كوكيو (10 ) 100 مجم 30 كبسوله\nليمتليس كونسيف كيو اوريجينال 30 كبسوله\nليمتليس كيدز مالتى فيتامين 140 مل شراب\nليمتليس كيدز مالتى فيتامين 250 مل شراب س ج\nليمتليس ماغنسيوم150 مجم 30 قرص س ج\nليمتليس مان ماكس 100 كبسولة\nليمتليس مان ماكس 30 كبسوله س ج\nليمتليس مان مالتي جاميز 90 ق\nليمتليس ميثيل فوليت 1000 مكجم 30 قرص\nليمتليس هيدرات فوكاس مشمش 6 كيس\nليمتليس هيدريت جلو 6 كيس\nليمتليس وومان ماكس 100 كبسولة\nليمتليس وومان ماكس 30 قرص س ج\nليناجليفلوزين 25 / 5 مجم 30 قرص\nليناجليفلوزين10 / 5 مجم 30 قرص\nليناجينتا بلاس 10 مجم / 5 مجم 30 قرص\nليناجينتا بلاس 25 مجم / 5 مجم 30 قرص\nلينترا 14 كيس\nلينترا بلس 20 كبسولة\nلينتوجيستون 250 مجم /1 مل 1 أمبول س ج\nلينجوستا مكمل غذائى 30 قرص تحت اللسان\nليندو سبراي 250 مل\nلينكس كبار 14 كبسولة س ج\nلينكس كريم مساج50 جم س ق\nلينو بار بروتين مشكل بالعلبة 12ق\nلينوكاب كريم 50 جم\nليوباث 600 مجم كومب 30 قرص\nماء نونو شرب س ج\nمابوزينك زنك اوكسيد كريم 75 جم\nمابوساج مساج جل 75 جم\nمابوستين كالسيوم 20 قرص\nمابوفينيكس شراب للكحة 120 مل\nمابي 20 قرص\nماتراسكين تى ار فايف 50مل كريم\nماتراسكين سي ار 7 كريم 75مل\nماتراسكين فيتامين سى سيرم 30مل\nماتراسكين كولاجين سيرم ام بى 30مل\nماتراسكين هيدرا بيور ماسك 50مل\nماتركس طوفى 20 قطعه\nماتريكس كريم مرطب75جم س ج\nماتيكا جل مرطب للبشرة 50 مل\nماتيكا ديب كلينسر للبشرة 200 مل\nماج وايتس 30قرص\nماج وايتس 60 قرص س ج\nماج وايتس بلس 30 قرص\nماجماتونين 30 كبسولة\nماجماسيتول 15 كيس\nماجماسيتول 30 كيس\nماجنيزول 6 امبول\nماجيك اويل 120 مل\nماجيك اويل 60 مل\nماجيك شامبو للشعر 250 مل\nماجيك كريم 100 مل\nماجيك لوك كريم 40 جم\nماجينتو 12 قرص\nماراجو 15 كيس\nماراجو 30 كيس\nماربالين 30 جم كريم سعر جديد\nمارتافيفا 2 مجم 21 قرص لمنع الحمل\nمارتونيميا 30 كبسولة\nمارسالاز 500مجم 30قرص\nمارشملو رول اون تفتيح 50 مل\nمارشملو غسول منظف ومرطب للبشرة 200 مل\nمارشملو كريم مرطب 50 جم\nمارشملو لوشن للشعر 100 مل\nمارفى دى نقط 15 مل\nمارفيتنس 12.5/5/20مجم 30قرص س ج\nمارفيتنس 12.5/5/40مجم 30قرص س ج\nمارفيتنس 25/10/40مجم 30قرص س ج\nماركا بيوتى كريم محيط العين 20 مل\nماركال 700 مجم 30 كبسوله\nماركال بلاس 30 قرص\nماركريزا 2 % مرهم 20 جم\nمارنيز ارتروهيلب 60 كبسوله\nمارنيز ال اوميجا 3 - 30 قرص\nمارنيز ال كارنتين 2000 مجم 10 انبوب س ج\nمارنيز بروتكت شرب 125 مل س ج\nمارنيز رويال بروفيت 5000 شرب 10 امبوله\nمارنيز نوبليتيل 10 فيال 11 مل\nمارنيز نيوكاربون 30 كبسوله س ج\nمارياجون 30 قرص\nمارينا لولب س ج\nمازورا سليم ستيفيا 100كيس\nمازورا اوميجا 3 30 كبسوله\nمازورا اوميجا 3 60 كبسوله\nمازورا سليم اكسبريس 60 كبسوله\nمازورا سليم بلوك 60 كبسوله\nمازورا سليم زيرو بيلي 30 كبسوله\nمازورا سليم ستيفيا 10كيس\nمازورا سليم ستيفيا 50كيس\nمازورا سليم فايبر 60 كبسوله\nمازورا سليم كت 84 كبسوله\nمازورا فات برنر 30كبسولة\nمازورا مالتى فيتامين 30قرص\nماسا كريم مساج50جم س ج\nماساتونيك فشيال كلينسر 200 مل س ج\nماساتونيك وايتيننج كلينسر 200 مل س ج\nماسيرا مساج جل 50 جرام\nماغنسيوم بلس 30 قرص س ج\nمافو 400 مجم 30 قرص س ج\nمافو شرب 100 مل\nمافيلور 2.5 مجم 30 قرص س.ج\nمافيلور 5 مجم 30 قرص س ج\nمافيلور بلاس 5 / 12.5 مجم\nمافيلور بلاس 5 / 25 مجم\nمافيلور10 مجم 30 قرص سعر جديدد\nماكروفيوران 100 مجم 30 قرص س ج\nماكروفيوران 50 مجم 30كبسولة\nماكروليز شراب 100 مل\nماكسانجين شامبو 200 مل\nماكسانجين شامبو ضد القشرة 100 مل\nماكسانجين لوشن 125مل025\nماكسانجين ماسك 200جم كريم094\nماكسدينير 250 مجم شراب 60 مل س ج\nماكسدينير 300 مجم 10 كبسوله س ج\nماكسدينير125 مجم / 5 مللى 60 مل\nماكسرون مساج جل 50جم\nماكسن 75جم كريم ملطف للجلد س ج\nماكسى كير مساج كريم 75 جم س.ج\nماكسيبيم 500 مجم 1 فيال\nماكسيكال 600 مجم 30 قرص س ج\nماكسيكال بلس 30 قرص\nماكسيكال د شراب 120 مل س ج\nماكسيلايت برتقال240 ملى س ج\nمالتفيتونك سبراى 120 مل\nمالتفيتونك شامبو للشعر 200 مل\nمالتى ريلاكس 10 مجم 20 قرص س ج\nمالتى ريلاكس 5 مجم اقراص\nمالتى كير بى 12 /30 فيلم\nمالتى كير د3+ك2/ 30 فيلم\nمالتى كير دريمى 30 فيلم\nمالتى كير دى3 / 30 فيلم\nمالتى كير فيت بى كومبليكس 30 فيلم\nماليندا ايه اتش ايه غسول جل 250مل س.ج\nماليندا عرض جل250مل + كريم 120جرام 1+1\nماليندا عرض كريم120جرام + ليب بالم 15جرام1+1\nماليندا كريم 120 مل\nماليندا ليب بالم 15 جم\nمامي ميلك 20 كبسوله س ج\nماندوجيست شراب 120 مل\nمانزافيدا 30 كبسولة621\nمانوفيبركين بلاس سبراي 15 مل س ج\nماى جواشا سيرم تفتيح الوجه 30 مل\nماى جواشا سيرم للوجه 30 مل\nماى جواشا سيكا سيراميد كريم جل 30 جم\nماى سميل بلوبيرى رول اون رجالى 50 جم\nماى فيرو شراب 120 مل\nماى كيدز شامبو 90 مل\nماى كيدز لوشن للشعر 110 مل\nماي فورتيك 180 مجم120 قرص لا ترد\nماي فورتيك 360 مجم 120 قرص سعر جديد\nمايتونكس 30 قرص\nمايفي مكمل غذائي اطفال 60ق 742\nمايفي مكمل غذائي انيرجي 60ق 698\nمايفي مكمل غذائي بيوتي 60ق 674\nمايفي مكمل غذائي رجال 60ق 728\nمايفي مكمل غذائي سيدات 60ق 735\nمايفي مكمل غذائي فوكس 60ق 766\nمايفي مكمل غذائي كالم 60ق 759\nمايفي مكمل غذائي لدعم صحة العظام 60ق 711\nمايفي مكمل غذائي مقوي للمناعة 60ق 681\nمايفي مكمل غذائي يساعد على النوم 60ق 704\nمايكا كالسيوم 20قرص س ج\nمايواينوسيتول 60 كبسولة\nمايوسيلا شراب 150 مل\nمايوكول كريم 100 جم كبير س.ج\nمايوكول كريم 60 جم صغير س ج\nمايوكول كولد مساج جل 60جرام\nمايوكول مساج جل 60 جرام\nمايوكول مساج سبراي 200مل\nمجليفان ماغسيوم 30 قرص\nمحلول ملح 9 % المتحدون بدون كاب 20 ع500 مل\nمروكان 10اكياس\nمزاجوتون اف 30قرص للنساء\nمزاجوتون ام 30قرص للرجال\nمزاجوتون انرجى 30 قرص\nمستال جل مساج 50 جم كبيير\nمستر بيبى كريم مطلف للجلد 200 جم\nمستر بير عصيرمانجا شرب 160 مل\nمستر جامى 60قطعه مالتى فيتامين +زنك\nمستر جامى اوميجا 3 +فيتامين دى3 60قطعه\nمستر جامى فيتا اميون فيتامين سى 14 ق\nمستر جامى كولاجين 100قطعه\nمستينون 60 مجم 150 قرص سعر جديد\nمكستارد 100 وحده 1 فيال س ج\nمكسيدرم كريم 15 جم سعر جديد\nمكسيدرم كريم 30 جم سعر جديد\nملكة الجمال شامبو 200مل\nملكة الجمال لوشن 120مل\nمنبروستا 30 قرص\nمنسبرم مكمل غذائى 30 كيس\nموبيتيل لبوس س.ج*\nموبيتيل 15 مجم 10 قرص سعر جديد\nموبيتيل 3 امبول سعر جديدد\nموبيتيل 7.5 مجم 10قرص س ج\nموتيليوم 10 مجم 40 قرص س جديد\nموتينورم شراب 125 مل س ج\nمودابكس 100 مجم 30 قرص\nمودابكس 50 مجم 30 قرص س ج\nمودازار 25/100 مجم 8 قرص\nموديكسان وايتنج سيرم\nموديورتيك 30 قرص س ج\nمورا لاكت لادرار اللبن 20 كبسولة\nموراكران 20كبسولة\nمورالين 10 اكياس س ج\nمورانسيوم ماغنسيوم 10 كبسولة\nمورلا لادرار اللبن 10 كيس\nمورنيجاج 10 مجم /10 مجم 30 قرص\nموزابرايد 5 مجم 30 قرص س ج\nموزانجليك 21 قرص ( منع حمل ) = ياسمينا\nموستيلا ستيلا توبيا كريم 40مل\nموستيلا سكن فريشنر هير&بادى 200 مل\nموستيلا سيكا ستيلا كريم 40مل\nموستيلا فوم شامبو حديثي الولاده (قبعة المهد)150 مل\nموستيلا فيتامين بارير 123 كريم تغيير الحفاضة 50 مل\nموستيلا فيتامين بارير123 كريم تغيير الحفاضة 100 مل\nموسيدين 20 قرص س ج\nموشو فيت 20 قرص\nموفاريو مساج سبراي 120مل\nموفكسير 50 /500 مجم 20 قرص\nموفلوكس 400 مجم 10 قرص\nموفيزى 10مجم 30قرص\nموفيزى 5مجم 30قرص س جديد\nموفيليكس ادفانس 30 كبسولة193\nموفيليكس الترا 30 قرص353\nموفيليكس فووم 200 مل\nموفينتور ادفانس 20 كبسولة\nموفينتور مكمل غذائي 20 قرص س ج\nموكسافيدكس 400 مجم 10 قرص س ج\nموكسن 15 مجم20 قرص س.ج\nموكسيسيارو بلس نقط للعين 5 مل\nموكسيسيارو نقط للعين 10 مل\nموكسيفلوكس 400 مجم 10 قرص\nموكسيفلوكس نقط عين 5مل س جديد\nموكسين 7.5 مجم 20 قرص س.ج\nمول صن +50 كريم حماية من الشمس 75مل\nمول صن كيدز لوشن +50\nمولنوبرافير 200 مجم 40 قرص س ج\nمومنتا كريم 30 جم كبير س ج\nمون شاين سيرم غسول للبشرة 250 مل\nمون شاين سيرم للبشرة 30 مل\nمون لايت كريم 30 جم صغير س ج\nمونتا منظف للبشرة 250مل\nمونتيلوساب 10 مجم 30 قرص\nمونتيلوساب 4 مجم 14 قرص\nمونتيلوساب 5 مجم 14 قرص\nمونجارو كويكبن 10 مجم / دوز 1 قلم\nمونجارو كويكبن 15 مجم / دوز 1 قلم\nمونجارو كويكبن 5 مجم / دوز 1 قلم\nمونجارو كويكبن 7.5 مجم / دوز 1 قلم\nموندو كريم 50جم س ج\nمونوماك 40 اقراص س ج\nمونوهيكسال شراب 130 مل س ج\nمونيكيور 400 لبوس مهبلى 3 قرص سعر جديد\nمونيوريل 3 جم 1 كيس\nمووف مساج كريم 40 جم روتموف روتكس\nمويست صن سكرين اس بى اف (+50) سبراى 200 مل\nمويست صن سكرين لوشن 120مل 1+1\nمويست كريم 50 جم + سيكا كريم عرض\nمويست كريم+كلينسر+تونر للبشرة الجافة عرض\nمويست وان اكنى برون جيل\nمويست وان بدى ميلك لوشن 300 جم\nمويست وان تونر 200 مل\nمويست وان سنتيلا سيرم 30 مل\nمويست وان سيكا كريم 50 جم\nمويست وان فوم غسول للبشرة الدهنية 150 مل\nمويست وان كريم 100 سعر جديد\nمويست وان كريم جل 100 جم\nمويست وان كريم للاطفال 150 جم\nمويست وان مرطب شفاه 15 جم\nمويست وان ميلكي كلنسر 200مل\nمويست وان هاند كريم 60 جم\nمويست وان هايرولونيك سيرم 30 مل\nمويست وان يوريا كريم\nمويستريزا كريم مرطب 50 جرام\nمويسنيب كريم 50 جم\nميبافاج 1000 مجم اكس ار اقراص س ج\nميبافلوكسين750مجم 5 قرص\nميبافوران 100 جم 20 كبسوله س ج\nميبافوران 50جرام كبسول س ج\nميباكو جرين تى 20 قرص\nميبرازول 40 مجم 7 قرص\nميتابسين بلس 10 اقراص\nميتابسين10اقرص س ج\nميتاكارديا 1م ار 35 مجم 30 قرص سعر جديد\nميتاكارديا 30 قرص س ج\nميتروفلاج 5 مجم / 1 مل وريد 1 فيال 100 مل\nميتفورمين 750 مجم اكس ار ايفا 30 قرص س ق\nميتفورمين اكس ار1000 مجم 30 قرص ايفا س ج\nميتفيلدازون 50/1000 مجم 30 قرص\nميثافارون2 مل 1 امبول\nميثايلتكنو سريع الذوبان 30 كيس س ج\nميثوكويك 30 قرص سعر جديد\nميثيترال سوفت جل 50جرام\nميثيترال كريم الحلمة 30جم078\nميثيترال كريم ايستاتيك 50جم054\nميثيترال نانو سبراي 100مل\nميثيترال هيالو انتى سكار جل 50\nميثيل فولات 30 كبسوله س ج\nميثيل فولات اورا 30 كبسولة\nميثيل فولات اورا 60 كبسولة\nميثيل نيرف 30 قرص تحت اللسان\nميج سبراى 140 جرعة 15 مل\nميجافين 30 قرص س ج\nميجافين ان شراب 120 مل س.ج\nميجاليز 3000 وحدة 30 قرص س ج\nميجاليز شرب 125 مل س ج\nميجاموكس 1جم 14 قرص س جديد\nميجاموكس 228 مجم شراب س ج\nميجاموكس 457 ملجم / 5 مللي بودره 70 مل\nميجاموكس 642.9 مجم شرب 100 مل س ج\nميجاموكس625 مجم 14 قرص س ج\nميدالجيسك محلول وريدي 10 مجم/1 مل1فيال10 مل\nميدميليزين شراب 100 مل\nميدودرين 1 % نقط 10 مل س ج 20\nميدودرين 20 قرص س ج\nميديكسافلام 15 مجم 12لبوسة س ج\nميديكسافلام 15 مجم 30 قرص س ج\nميديهيالو كريم 30 جم\nمير كيو 30 كبسولة\nميرابرونتك بخاخ للفم 60 مل\nميراج كريم 50جم\nميرالجو 20 كبسوله\nميرتوفيوتال 30 مجم 20 قرص\nميرتى 30 كبسولة س ج\nميرتيماش 30 مجم 30 قرص\nميرفا د 3 مكمل غذائي 30 قرص س ق\nميركافا 30 كيس\nميروبينيم اراكس 1 جم 1 فيال\nميروجيسيا 10 مجم 30 قرص\nميروجيسيا 2.5 مجم 30 قرص\nميروجيسيا 5 مجم 30 قرص\nميروستاركيل 1 جم 1 فيال\nميروكسنوريك 10 مجم 10 قرص س ج\nميروكسنوريك 15 جم 10 قرص\nميريوفيرت 150 وحدة 1 فيال س ج\nميزوكساتين 20 كبسولة\nميفوكسين 500 مجم 10 اقراص\nميكارديس بلاس80 مجم/12.5 مجم 28 قرص\nميكروجينيست ( تنظيم حمل ) 21 قرص\nميكس اند مير بخاخه للانف 30مل\nميكسترا 20 قرص س ج\nميكسمازيل 28/10 مجم 28 كبسوله\nميكليزيجو 25 مجم 20 قرص س ج\nميكوناز كريم 20جم سعر جديد*\nميكوناز اورال جيل 20 جم سعر جديد\nميلاتو وايت 5مجم 20 قرص\nميلاتوريست 3 مجم 30 قرص\nميلاتوسوفا مكمل غذائى 30 قرص\nميلاتونين 2 مجم قطرة 30 مل\nميلاتونين 3 مجم 20كبسولة (وين تكنو)\nميلاتونين 5 مجم 20 فيلم\nميلاتونين كوباد 30 قرص س جديد\nميلاسنوز شراب 120 مل\nميلاكريست 3 مجم 20 فيلم س ج\nميلاكنى صابونة 100 جم\nميلاكين غسول للوجه 200 مل\nميلانثينول جيل 40 جرام\nميلانثينول كريم 40 جرام\nميلانو اكنى غسول للبشرة 200 مل\nميلانو الفا اكسترا كريم 30 جم\nميلانو انتيمت غسول للسيدات 200 مل\nميلانو جينسنج لاين هيرتونيك 5 امبول\nميلانو ستريتش مارك كريم 175 مل\nميلانو سنيل صابونة 100 جم\nميلانو سيبانوين صابونة 100 جم\nميلانو سيبانوين غسول للبشرة 150 مل\nميلانو كول كريم للوجه 60 جم\nميلانو مساج كريم بلس 40 جم\nميلانو ميلاكنى سيرم 50 مل\nميلانو ميلو مرهم 30جرام\nميلانو يوريمل 10% كريم 100 مل\nميلانو يوريمل اكسترا 20% كريم 100 مل\nميلانورين كريم 30 جم\nميلانوفرى صابونة 100 جم\nميلانوفرى فيشال غسول كريم 150 مل\nميلانوفرى كريم 30 جم س ج\nميلانوفرى لوشن 200 مل\nميلانوكسيديل 5% محلول 60مل\nميلجا 40 قرص\nميلجا ادفانس 30 قرص س.ج\nميلجا ماكس 30 قرص ثلاثى الطبقة\nميلكوهيرب مكمل غذائى 30 كبسولة\nميلوباك 10مجم 20قرص س ج\nميلوباك25مج 20 قرص س ج\nميلوسكار جل 30 جم\nميلوسكار كريم 50 جم\nميلوكام 15 مجم 30 قرص س ج\nميلوكام 7.5 مجم 20 قرص\nميلوكسيكام 15 مجم 10 قرص\nميلوكين كريم تفتيح بشرة 20 جم س ج\nميليتوفكس 10 مجم 30 قرص س جديد\nميليتوفكس 25 مجم 30 قرص س جديد\nميليتوفكس تريو 1000/5/10 مجم 30 قرص\nميليتوفكس تريو 1000/5/25 مجم 30 قرص\nميليتوفكس مت 12.5 / 1000 مجم30 قرص س ج\nميليتوفكس مت 12.5 / 500 مجم 30 قرص\nميليتوفكس مت 5 / 1000 مجم 30 قرص\nميمكسا 10 مجم 30 قرص س ج\nميمكسا نقط بالفم 15 مل سعر جديد\nميموسيتو بلس 30 كبسولة\nميموسيتو شراب 120 مل س ج\nميموسيتو كالم اكياس\nميمونتكس 60 كبسوله س ج\nميموندو شراب 150مل\nمينت فريش سبراى روتكس\nمينزوفليك لصحه الرجال 30 قرص\nمينفيتروس 30قرص\nمينوفيللين اس ار 30 قرص\nمينوكسيلوك 5% محلول 100مل\nمينى جوافة نقط س ج\nمينيمورا شامبو&بلسم&غسول للاطفال 15مل\nمينيمورا شامبو&بلسم&غسول للاطفال 300مل\nميوبريسين ساجا مرهم 20 جم\nميوبيراكس 2 % مرهم 10 جم صغير سعر جديد\nميوبيراكس مرهم 30جم كبير\nميوجريل 30 قرص\nميوجريل بلس 30 قرص\nميوفلكس 10 قرص\nميوفين 30 كبسولة س ج\nميوكو اس ار 20 كبسوله س ج\nميوكوبراف 600 مجم 10 كيس س ج\nميوكوبكت شرب س جديد\nميوكوتك300 مجم20 كبسوله سعر جديد\nميوكوستا 100 مجم 20 قرص سعر جدبد\nميوكوسول 20 كبسول س.ج*\nميوكوسول شراب كبار 120مل س ج\nميوكوسول شرب اطفال120مل س ج\nميوكوفللين شراب 125 مل سعر جديد\nميوكيمى 300 مجم 10 كبسولة\nنابليت 5 مجم 14 قرص لا يرد\nنابى فيت 4 قرص 2شريط س جديد\nنابيبرادين 5 مجم 30 قرص س جديد\nنابيبرادين 7.5 مجم 30 قرص\nنابيزول 20 مجم 14 كبسولة س جديد\nنابيزول 40 مجم 14 كبسولة س ج\nناتاريا كريم 50 جم س ج\nناترليكس اس ار 30 قرص س ج\nناتريكسام 1.5 / 10 مجم 28 قرص س ج\nناتشر واى حديد شراب 480 مل\nناتشر واى زنك 60 قرص\nناتشر واى فينوجريك 100 كبسولة\nناتشربل جلوكوزامين ام اس ام 240 كبسولة\nناتشربل سى او كيو 10(400) مجم + اوميجا3 240 كبسولة\nناتشربل ميثيليتد ب كومبلكس 240 كبسولة\nناجابيا 30 كبسولة\nنادو ايست 30 كبسولة\nنازوبيكترا بخاخ للانف 120 جرعه\nنازوستوب نقط كبار سعر جديد\nنافكوزول محلول معقم للعين 10 ملليلتر\nنافوبروكسين بلاس 20 قرص س جديد\nنافيلبين 20 مجم 1 كبسولة\nنافيلوكا 100 مجم 50 مل 1 فيال\nنافيلوكا 200 مجم 1 فيال 100 مل\nنافيلوكا 200 مجم 7 كبسولة\nنان ( برى نان ) لبن 400 جم\nنان ال اف لبن 400 مجم\nنان اوبتي برو 1 لبن 400 جم صغير\nنان اوبتي برو 2 لبن 400 جم صغير\nنان اوبتي برو 3 لبن 400 جم صغير\nنان كومفورت لبن 400 جم\nنانازوكسيد 500 مجم 18 قرص سعر جديد\nنانازوكسيد شراب 60 مل سعر جديد\nنانوكير ليبوسومال جلوتاثيون 500مجم 30قرص\nنانوكير مالتى كولاجين 10 اكياس\nناو (اى - 400 ) 100 كبسولة\nناو ادم 90 كبسولة\nناو ادم ميل مالتى 60 كبسولة\nناو ارجينين 500جم+سترولين 250 مجم كبسول س ج\nناو اكيناسيا 400 مجم 100 كبسوله\nناو ام اس ام 1000 مجم 120 كبسولة\nناو ايف ومن 120 كبسولة\nناو بوسيليم هيسك500مجم200 كبسوله\nناو بيوتين 10000 ميكرو 120 كبسوله\nناو بيوتين 5000 ميكرو 60 كبسوله س ج\nناو تريبولاس 1000 مجم 90 قرص\nناو جلوكومانان 180 كبسوله\nناو دي اتش ايه 500 مجم 90 كبسوله\nناو ديلي فيتس 30 كبسوله\nناو سى ال ايه 800 مجم 90 كبسوله\nناو سي 1000 مجم 30 كبسولة\nناو سيبرولينا 100 مجم 120 كبسوله\nناو سيلينيوم 200ميكرو 90 كبسولة\nناو فيتامين د3 ( 2000 ) 120 كبسوله\nناو ماغنسيوم ستريت 120 كبسوله\nناو ماكا 750 مجم 90 كبسوله\nناو ميثيل فولات 1000 مجم 90 قرص\nناو ميلاتونين 3 مجم 60 قرص\nنايمبروف سبراى 30 مل\nنبرى فيت 30 كبسولة\nنت كلين 100 مجم شرب 100 مل\nنت كلين500 مجم 30 قرص صص\nنت لوك 10 مجم 20 كبسول س ج\nنت لوك 20 مجم 20 كبسولة س ج\nنت لوك 40 مجم س ج\nنتالوابالم 30 كبسولة س ج\nنرهافلكس 40 مجم 20 فيلم\nنستوجين 1 لبن 400 جم\nنستوجين 2 لبن 400 مجم\nنستوجين 3 غذاء حليب ( سيريلاك) 200 جرام\nنستوجين كومفورت لبن 380 جم\nنكتاليا 1 لبن 400 جم س ج\nنكتاليا 2 لبن 400 جم س ج\nنكسيم 40 مجم 28 قرص سعر جديد\nنو ميجران 30 قرص س ج\nنوبير كريم مرطب للجلد 50 جم\nنوترااورامينتا سبراي 60 مل\nنوتراكف شرب 120 مل\nنوتوسيل شرب 120 مل سعر جديد\nنوجرافيد لبوس مهبلي 20 قمع\nنودب 10 مجم 30 قرص\nنودى بخاخ مرطب 30مل\nنوراش كريم 100 جم انبوبة\nنوراش كريم 20 كيس س ج\nنورجيسك 20 قرص سعر جديدد\nنورس لوسيون125مل لحشرات الرأس س ج\nنورفاسك 10 مجم 10 قرص\nنورفاسك 10 مجم 15 قرص\nنورفاسك 5 مجم 3 شريط سعر جديدد\nنورفاسك فال 10/160 مجم 30 قرص\nنوركي بونز 30 قرص\nنوركي بونز شرب 120 مل\nنوركي ميل شرب 120 مل س ج\nنوركيسول دي 3 نقط 25 مل س ج\nنوركيليز مكمل غذائى 120 مل\nنورموتيرز نقط عين 15 مل س ج\nنورموكارد 10 مجم 30 قرص\nنورموكارد 2.5 مجم 30 قرص\nنورموكارد 5 مجم 30 قرص\nنورميفرين بخاخ اطفال اكبرمن 12سنه 20 مل\nنوريديس بي اس كريم 60 جم\nنورينوز بخاخ للأنف 120 جرعه س ج\nنوزميس 120 مل بخاخ\nنوسبازم 3 أمبول\nنوسبازم 20 قرص س ج\nنوستامين قطره 15 مل\nنوستيفيكس 0.5 مجم 2 قرص سعر جديدد\nنوفاجريك مدر للبن 14 كيس\nنوفاسى ان 20 قرص س ج\nنوفاكتام 1500 مجم 1 فيال\nنوفاليز شراب 120 مللي\nنوفوبن 4 ( فور ) قلم حقن انسولين\nنوفوجين واى بروتين ايزولات 1كجم شيوكولاته\nنوفوجين واى بروتين ايزولات 1كجم فانيليا\nنوفوجين واى بروتين ايزولات 1كجم فراولة\nنوفوجين واى بروتين ايزولات 33جم شيوكولاته\nنوفوجين واى بروتين ايزولات 33جم فانيليا\nنوفورابيد فلكس بن 5 قلم س ج\nنوفوفاين بلاس شكاكة 100 قطعة\nنوفوفاين شكاكة 100 قطعة\nنوفومكس 30 فلكس بن 5 قلم لايرد 3/27\nنوفونورم 1 جم 30 قرص س ج\nنوفونورم 2 مجم 30 قرص س ج\nنوفونورم 5و مجم 30 قرص\nنوفيستوريك 10 مجم 14 قرص سعر ج\nنوفيستوريك 20 مجم 14 قرص سعر جديد\nنولافير ترياك مرهم 40جم بديل ميبو 500\nنولافير كريم حروق 50 جم\nنولفادكس 10 مجم 30 قرص س ج\nنويوريك 100 مجم 50 قرص س ج\nنويوريك 300 مجم 20 قرص س جديد\nنيبوجين30 جرعة للحقن 0.5 مل 1 سرنجة\nنيتازود 100مجم شراب 60مل س ج\nنيتروماك 5 مجم 30 كبسوله\nنيدو وان بلاس 288 جم\nنيدو وان بلاس 576 جم\nنيرامار غسول سيدات 250 مل للل\nنيرفالتا 60 مجم 10 كبسولة س ق\nنيرفكسال 30 قرص س ج\nنيرفوسيتيك 30 قرص\nنيرفى بيوبوتس 60 كبسولة\nنيرفيزام 30 كبسوله س جديد\nنيركاردو 2.5 مجم 30 فيلم س ج\nنيرماك هير شامبو 250 مل\nنيرها اوميجا 30 كبسولة\nنيرها د3 / 30 كبسولة\nنيرهاسيلدا 75 مجم 8 كيس سعر جديد\nنيروتونكس 20 كبسولة\nنيزابيكس شامبو 80 مل\nنيستاتين محلول ( نقط بالفم) 30 مل س ج\nنيفر هولد باك جيل 30 جم\nنيفروميد 100 قرص\nنيفروميد ادفانس 14 كيس\nنيفكسال فورت 5مل قطرة\nنيفكسال قطرة سعر جديد\nنيفيلوب 5 مجم 21 قرص سعر جديد\nنيفيلوب املو5/ 10 مجم 30 قرص\nنيفيلوب املو5/ 5 مجم 30 قرص\nنيفيلوب بلس 12.5/5مجم 20 قرص سعر جديد\nنيفيلوب بلس 25/5 مجم 20 قرص س ج\nنيفيلوب فالسارتان 5 / 80 مجم 30 قرص\nنيفيوروكس 200 مجم معلق 100 مل\nنيفيونال 200 مجم 14 قرص\nنيكساتيك 6 كيس س ج\nنيكساتيك نقط\nنيكسيروزوفا 20 مجم 28قرص س ج\nنيكسيكيور 10 مجم 14 كيس\nنيكسيكيور 2.5 مجم 28 كيس\nنيكسيكيور 20 مجم 14 قرص س ج\nنيكسيكيور 40 مجم 20 قرص س.ج\nنيكسيكيور 5 مجم 28 كيس\nنيكسيكيور بلس 20 / 1680 مجم 14 كيس\nنيكسيكيور بلس 40 / 1100 مجم 14 كبسولة\nنيكسيكيور بلس 40 / 1680 مجم 14 كيس\nنيكسيليكو بودرة 7 كيس س ج\nنيكسيماش 40 مجم 28 كبسولة\nنيكوريت 2 مجم علكة بالنعناع 30 قطعة\nنيكوريت انفيزى 10 مجم 7 لصقات\nنيكوريت انفيزى 15 مجم 7 لصقات\nنيكوريت انفيزى 25 مجم 7 لصقات\nنيكوريت بخاخ بالفم 1 مجم 13 مل\nنيل سيتا محلول اظافر 10مل س ج\nنيل محلول اظافر 15 مل س ق\nنيمبوس بلسم ضد القشرة 250 مل\nنيمبوس شامبو ضد القشرة 250 مل\nنيموفيت اوميجا 3 حلوى 50 قطعة للمضغ\nنيموفيت حديد 60 قطعة جامى\nنينو سيرينو سوزينج سبراي 60مل\nنيو اكيم زيت للشعر 120 مل\nنيو اكيم زيت للشعر 60 مل\nنيو اكيم شامبو 120 مل\nنيو مووف اون سبراي 200 مل\nنيو مووف اون فريز سبراي 200 مل\nنيو مووف فريز جل 50 جم\nنيو مووف كريم اون 100 جم\nنيو مووف كريم اون 50 جم\nنيوبريشن 1 مجم 10 قرص س ج\nنيوبريشن 2 مجم 20 قرص س ج\nنيوبريشن 4 مجم 20 قرص\nنيوبيزيم 30 قرص سعر جديد\nنيوترى نورش صن سكرين كريم (+50)30 جم\nنيوترى نورش صن سكرين كريم جل (+50)30 جم\nنيوتريشن بروبيوتيكس 14 كبسولة 360\nنيوتريفام ادفانسيد هير للصلع الوراثى 30كبسوله\nنيوتريفام اورجانيك بروبوليس بخاخ 20 مل س ج\nنيوتريفام بدى ميلك 135 مل\nنيوتريفام سيكافام اى اتش كريم 40 مل\nنيوتريفام سيكافام بوست بى5 لايت كريم 40 جم\nنيوتريفام سيكافام بوستر سيرم 30 مل\nنيوتريفام سيكافام كيدز بلس 50 جم\nنيوتريفام شامبو للشعر الخفيف والمتساقط 400 مل\nنيوتريفام كليرفام سيرم 20 مل\nنيوتريفام كليرفام كلينسر جل للبشرة 300 مل\nنيوتريفام كيدز بروبوليس سبراى 20 مل\nنيوتريفام لوشن يوريا 10% للبشرة 100 مل\nنيوتريفل اوميجا 3 زيت السمك 30 قرص لصحة القلب 705\nنيوتريفل بي كومبلكس 30 قرص فيتامين بي 306\nنيوتريفل سليمينج 30 قرص للتحكم بالوزن 804\nنيوتريفل مكمل غذائي رجالي 30 قرص\nنيوتريفل مكمل غذائي سيدات 30 قرص\nنيوتريفيل اشواجاندا 600 مجم 30 قرص\nنيوتريكس كريم شعر 150 جم\nنيورا وايت اقراص تحت اللسان 30قرص\nنيورازين 100 مجم 20 قرص س ج\nنيوروفيت 30 قرص س ج\nنيوروفيت باور 30 قرص\nنيوريماكس ادفانس 30 قرص\nنيوريماكس بلس 30 قرص س ج\nنيوزوليد 600مجم اقراص\nنيوسيل بيوتى بيلدر هير&سكين&نيل 60 قطعة\nنيوسيل بيوتين 1000 جامي 30ق\nنيوسيل بيوتين 10000 مجم 180 قرص\nنيوسيل جوينت كومبليكس كولاجين 120 كبسولة\nنيوسيل كولاجين بايو بيبيتدس بروتين 283 جم\nنيوسيل كولاجين بيبتدات هير سكين نيلز 200 جم\nنيوسيل كولاجين بيبتيدات 90 قرص\nنيوسيل كولاجين بيبتيدات فيتامين سى 250 قرص\nنيوسيل كولاجين بيبتيدات هير توت وليمون 190 جم900\nنيوسيل كولاجين بيوتى بيرستس حلوى 60قطعة\nنيوسيل كولاجين بيوتى بيلدر 150 قرص\nنيوسيل كولاجين سائل 473مل\nنيوسيل كولاجين فيتامين 120 قرص\nنيوسيل كولاجين فيتامين سى 180 قرص\nنيوسيل كولاجين فيتامين سى+بيوتين 270 قرص\nنيوسيل كيراتين+مالتى كولاجين بروتين 285جم\nنيوسيل مارين كولاجين بيبتيدات 200 جم\nنيوسيل مالتى كولاجين 120 قرص\nنيوسيل مالتى كولاجين 60 قرص\nنيوكلاف 457 مج شراب 80 مل\nنيوكلاف اكسترا 642.9 مجم 50 مل شرب *\nنيوكور فورت 20 كبسولة\nنيومكسيدين قطرة\nهارا ويل هير سيروم 50 مل\nهاراويل شامبو 200 مل س ج\nهاراويل شامبو ضد القشرة 100 مل\nهاراويل هير اويل 120 مل\nهارفى كريم 60جم س ج\nهالونيز 5 مجم 10 قرص س ج\nهامر شي 30 كبسولة\nهانتر كريم سعر جديد\nهانزا بريث شراب 150 مل\nهانزا جينك 90 مجم 30 قرص\nهانزا كال 30 قرص\nهانزاتاب 30 قرص\nهانزو 10 كيس س ج\nهاى بانتين بلاس كريم 60 جم\nهاى بوتنسى 30 كبسولة س.ج\nهاى بيوتك 312 مجم شراب 60 مل سعر جديد\nهاى بيوتك 375 مجم 20 قرص\nهاى بيوتك 625 مجم 16 قرص س ج\nهاى بيوتك ان 228 مجم شراب س ج\nهاى بيوتك ان 457 شراب س.ج\nهاى بيوتك ان 600 مجم شرب س ج\nهاى بيوتك1 جم 16 قرص سعر جديد\nهاى جليتازون 15 ملجم 30قرص\nهاى جليتازون 30 مج 30قرص\nهاى ديرم صابون 75 جم س.ج\nهاى ديرم كريم 50 جم\nهاى كال شراب 100 مل\nهاى كول كريم مساج 100 جم\nهاي بير جيل 30مل\nهاي بير غسول للبشرة 150مل\nهاي فريش قطرة س ج\nهايبوثايرونور 100 مكجم 100 قرص\nهايبوثايرونور 50 مكجم 100 قرص\nهايبولاكت 5و مجم 2 قرص\nهايكوكسيا 120 مجم 7 قرص\nهايكوكسيا 60 مجم 30 قرص\nهايليز 2و % قطرة عين\nهايوسينيل 20 مجم محلول 6 امبول\nهكسيتول غرغرة 100مل س ج\nهولست شامبو 250 مل س ج\nهولست شامبو ضد القشرة الازرق 250 مل\nهياكيرينول 10مل قطرة للعين سعر جديد\nهيالجان 20 مل/2 مل 1 سرنجة س ج\nهيالو 4 سكين جل 30 جم سعر جديد\nهيالو 4 سكين كريم 25 جم س ج\nهيالو 4 كونترول كريم 25 جم س ج\nهيالو سولو جل 30 جم س ج\nهيالو فورت كريم للندبات 30 جم\nهيالو فيم غسول نسائى 250 مل\nهيالو وان 60 مجم /4 ملي 1 سرنجه لا يرد 9 - 027\nهيالوكونيكس سكين سيروم 40 مل\nهيالوكونيكس غسول 200 مل\nهيبارين 5000 وحدة 3 أمبولة سعر جديد\nهيبامارين 140 مجم 30 كبسولة س ج\nهيباماكس 20 كبسولة س ج\nهيباماكس بلاس 20 كبسوله س جديد\nهيبتا بانثينول بلس كرباميد 50 جم س ج\nهيبتا بانثينول بلس كرباميد لوشن 120 مل\nهيبتا بانثينول بلسم للشعر 300 مل\nهيبتا بانثينول جل استحمام 300 مل\nهيبتا بانثينول ريتش لوشن 100 مل\nهيبتا بانثينول ريتش لوشن 250 مل\nهيبتا بانثينول زيت للشعر 120 مل\nهيبتا بانثينول سيرم للشعر 100 مل\nهيبتا بانثينول سيرم للوجه 40 مل\nهيبتا بانثينول شامبو للشعر 300 مل\nهيبتا بانثينول كريم شعر 100 جم\nهيبتا بانثينول كريم شعر للاطفال 100 جم س ج\nهيبتا بانثينول لايت لوشن 100 مل\nهيبتا بانثينول لايت لوشن 250 مل\nهيبتا بانثينول منظف للوجه 200 مل\nهيبتا بيتا بانثينول كريم 50 جم\nهيبتا كارباميد كريم يوريا 50 جم\nهيبتا كارباميد لوشن 120 مل\nهيبتا كاربميد 4*1غسول للجسم 300 مل\nهيبتا ماسك للشعر 300جم\nهيبتا ماكس لوشن 200 مل\nهيبو كريم 50 جم\nهيبو مرهم 30 جم\nهيدرا باك 4 اكياس\nهيدرافيت كريم 60جم\nهيدروسيف املاح 10 كيس س ج\nهيدروفيوسيديك كريم 20 جم\nهيدروكورت كريم 20 جم\nهيدروكورتيزون 100 مجم 1 فيال س ج\nهيدروكورتيزون مرهم/شركة مصر\nهيدروكين 200 مجم 20 قرص سعر جديد\nهيربالاند اوميجا 3 فيجان اطفال 60 قرص\nهيربالاند اوميجا 3 كيدز 60 قطعة\nهيربالاند فيجن ب 12&دى 3 كبار قرص\nهيربالاند كالسيوم اطفال 60قرص\nهيربالاند مالتى فيتامين اطفال 60قرص\nهيربالاند مالتى فيتامين كبار 60قرص\nهيرباميكس بلس سيرم سبراى 120مل س ج\nهيربانا 30 قرص س ج\nهيربولين 14 كيس\nهيرتونيك 60 قرص س ج\nهيرسكينو 30 كبسولة\nهيرفوجين 30 كبسوله س ج\nهيرموبرو 10 مجم 20 قرص س ج\nهيرو برقوق مهروس125جم\nهيرو برو نقط بالفم 7.5 مل\nهيرو بيبى 1 لبن 400 جم\nهيرو بيبى 2 لبن 400 جم س ج\nهيرو بيبى اتش ايه لبن 400جم\nهيرو بيبى ال اف لبن 400 جم\nهيرو بيبى ايه ار لبن 400 جم س ج\nهيرو بيبى بسكوت ايطالى 180 جم\nهيرو بيبى ديجست لبن 400 جم س ج\nهيرو بيبى نيوترا ديفنس بلس 2 لبن 400 جم\nهيرو بيبى نيوترا ديفنس بلس 3 لبن 400جم\nهيرو بيبى نيوترا ديفنس بلس1 لبن 400 جم\nهيرو بيبى نيوترا سينس 1 لبن 400 جم\nهيرو بيبى نيوترا سينس2 لبن400 جم\nهيرو بيبى نيوترا سينس3 لبن 400 جم\nهيرو بيبي اف اي اتش\nهيرو تصبح على خير 8حبوب وفاكهة بالحليب\nهيرو تصبح على خيرقمح وشوفان\nهيرو جرو 400جم\nهيرو خضروات مشكل برطمان 120جم\nهيرو في د 3 نقط بالفم 15 مل\nهيرودكس كريم 100جم س ج\nهيروديكس شامبو 250 مل\nهيروديكس شامبو ضد القشرة 100مل\nهيروديكس هير سيرم 120 ملى\nهيساتروب 10 مجم 30 قرص س ج\nهيستازين 20 قرص\nهيستازين شراب اطفال سعر جديدد\nهيستافرى 120 ملى 10 قرص\nهيستاكلاش 30 قرص\nهيستاميدزين 30 مجم شراب 100 مل\nهيستوتك 16 مجم 20 قرص\nهيستوتك 24 مجم 20 قرص\nهيستوتك 8 مجم 20 قرص\nهيكسال غسول للمناطق الحساسة 200 مل\nهيلاريم كريم 15 جم صغير س ج\nهيلثفيرول 30قرص\nهيلثي بي سي 30 قرص\nهيلثيليز شراب 90 مل\nهيلسك 20 مم 14كبسولة سعر جديد\nهيلوسول سبرى 150 مل\nهيليان اشواجندا 20 كبسولة\nهيليكيور 14 كبسوله س ج\nهيم هيلثي 20 كبسول\nهيمريمارت جل 25 جم س ق\nهيموجيت شراب 100مل س.ج\nهيموجين نقط 10 مل\nهيموستوب 500 مجم 20 قرص\nهيموكلار كريم 30 جم\nهيوماكسين رابيد 5 خرطوش\nهيومان البيومين200جم/1مل فيال50مل جريفولس\nوادى اجيل سبراى 100 مل\nوان الفا 10 امبولات 7 - 027\nوان الفا 0.25 ميكروجرام30 قرص س جديد\nوان الفا 1 ميكروجرام 30 قرص س ج\nوان الفا 5و ميكرو جرام 30 قرص لا يرد\nوان الفا نقط 2 مجم / مل 10 مل\nوان اند هاف 30 قرص\nوان تو ثري كف&كولد شراب 125 مل\nوجدة زيت طبيعي ارجان 50مل931\nوجدة زيت طبيعي بالجوجوبا 50مل022\nوجدة زيت طبيعي بالحبة السوداء 50مل986\nوجدة زيت طبيعي بالخروع 50مل955\nوجدة زيت طبيعي بالشاي 50مل114\nوجدة زيت طبيعي باللوز الحلو 50مل107\nوجدة زيت طبيعي بالنعناع 50مل091\nوجدة زيت طبيعي ببذور العنب 50مل979\nوجدة زيت طبيعي ببذور اليقطين 50مل060\nوجدة زيت طبيعي جرجير 50مل015\nوجدة زيت طبيعي جوز الهند 50مل962\nوجدة زيت طبيعي روزماري 50مل077\nوجدة زيت طبيعي لافندر 50مل039\nوجدة زيت طبيعي ليمون حمضي 50مل008\nوجدة صابون مغربي عكر فاسي 250جم\nوجدة صابون مغربي لافندر وارجان 250جم\nوجدة صابون مغربي نيلة زرقاء 250جم\nوصايا زيت الشعر 200 مل\nوصايا كيدز زيت للشعر 120 مل\nويتنينو شراب 120 مل\nويتنينو نقط بالفم 30مل\nويتو 10 اكياس\nويجوفي 1.7 مجم 1 قلم\nويجوفي 2.4 مجم 1 قلم\nويديبركس 100 مجم / 5 مللي شرب 60 مل س ج\nويديبركس 400 مجم 5 كبسوله\nويست اير 4 مجم 14 كيس س ج\nويستريكتا 10 مجم 4 قرص\nويستوكسيتين 30 مجم 3 قرص\nويل مان 30 قرص س ج\nويل ومان 60 قرص س ج\nويلميتازون كريم 40 جم\nويلنيرف 20 قرص\nويلي د 3 15 مل نقط\nويلينتا اس ار 150 مجم 30 قرص س ق\nوين سيستين 30 قرص\nوينبينيم 1 جم 1 فيال\nوينبينيم 500 مجم 1 فيال\nوينزوكسيب 120 مجم 7 قرص\nوينزوكسيب 60 مجم 30 قرص\nوينزوكسيب 90 مجم 20 قرص س ج\nياسمينا 21 قرص س ج\nيانج د نقط بالفم 15 مل\nيانج لاين سبراى مساج 120 مل\nيتروكير 100 مجم 30 كبسولة س.ج\nيو بي ام اميون 30 كبسول س ج\nيو بي ام اميون اطفال 180 مل شراب\nيو جى سى دى3/ 4000 وحدة 30 قرص\nيوتا لايف كريم تفتيح للجلد الحساس 50 جم\nيوترو كريم 30جم تفتيح محيط العين 081\nيوثيروكس 100 مجم 100 قرص س ج\nيوثيروكس50 مجم 100 قرص س ج\nيوروزول 500 مجم كبسول سعر جديد\nيوروسولفين ان فوار 12 كيس س ق\nيوروكوكس 200 مجم 10 قرص س ج\nيورونيميا 100 مجم/ 5مللى 5أمبول س جديد\nيوريا اكت كريم للقدم 75 جم\nيوريا اكت لوشن للجسم 200 جم\nيورياج ايو ثيرمال وتر 150مل اسبراى\nيورياج باري صن زيت دراي 200مل\nيورياج باريدرم ليفرز سيكا كريم 15 مل\nيورياج بير صن +50بيرفم 50مل\nيورياج بيرصن +50ميلك 100مل\nيورياج ديبيدرم كوريكتيف اكلات سيرم 30 مل\nيورياج ديبيدرم اس بى اف50 كريم 30مل\nيورياج ديبيدرم كريم دارك سبوت 30مل761\nيورياج ديبيدرم كلينسينج فوم موس 100مل\nيورياج رول اون بويسانس باور 50مل\nيورياج زيموس كريم 200 مل4841\nيورياج زيموس كلينسنج جل سيدنت 200مل171\nيورياج زيموس ليب ستيك 4جم\nيورياج سيرم هيدريتنج فيس بوستر30مل\nيورياج شامبو دي اس قشرة 200مل\nيورياج شامبو دي اس هير علاجي 150مل\nيورياج لوشن دي اس هير 100مل\nيورياج ميسيلار اكستراكت اخضر250مل\nيورياج ميسيلار سينستيف سكين احمر250مل\nيورياج هيسياك جل نيتويانت (كلينسينج جل) 150 مل\nيورياج هيسياك كريم جلوبال انتي بليميش 40مل\nيورياج هيسياك كريم حراري 15جم\nيورياج هيسياك كلينسينج جيل 500مل\nيورياج هيسياك هيدرا كريم 40مل\nيوريبان 30 قرص س ج\nيوريبان اكس ار 30 قرص س ج\nيوريبان شراب 120مل س ج\nيوريفين فوار 10 كيس س جديد\nيوريكودروب 120 مجم 10 قرص سعر جديد\nيوريكودروب 40 مجم 20 قرص\nيوريكودروب 80 مجم 30 قرص سعر جديد\nيوريكول بلاس ان فوار 12 كيس\nيوريكير كريم 30 جم سعر جديد\nيورينكس 36 كبسوله س ج\nيوسيرين بيج بريفكت حماية 30 كريم نهارى 50 مل\nيوسيرين بيج بريفكت كريم ليلى50 مل\nيوسيرين بيج بيرفكتور اي كونتور 15مل\nيوسيرين بيج مينت ديوال سيرم 30 مل\nيوسيرين بيجمنت بيرفكت كلنسنج جيل 200 مل\nيوسيرين بيجمنت بيرفكتورليوميتنج سيرم 30 مل\nيوسيرين ديرمو بيور بيوريفينج كلينسنج جل 200 مل\nيوسيرين ديرمو بيور كوريكت كلينسر 150مل527\nيوسيرين ديرمو بيور هيدرا 40مل\nيوسيرين ديرمو بيوريفاير+30بروتيكتيف فلويد50 مل\nيوسيرين ديرمو بيوريفير اويل كونترول تونر 200 مل\nيوسيرين ديرمو بيوريفير تريبل اكشن كريم 40مل\nيوسيرين صن اويل كونترول دراي تاتش+50جل كريم\nيوسيرين صن بروتكت+50 سنيستيف كريم 50مل533\nيوسيرين صن بيج مينت كونترول+50فلويد50 مل\nيوسيرين صن فوتوايج +50فلويد50 مل\nيوسيرين هالورين فيلر الترا لايت موستر 30 مل\nيوسيرين هيالورين فيلر ابيسيلين سيرم 30مل897\nيوسيرين هيلوراين فيلر كريم تحت العين 15مل\nيوسيرين هيلوراين فيلر كريم ليل 50مل\nيوسيرين هيلوراين فيلر كريم نهار 50مل\nيوفى بلوك كريم +50اورجينال فارما 75 جم س ج\nيوماتون اسبترو 30كيس\nيونايتد فيت 30 قرص س ج\nيونى بيوتك 500 مجم 5 قرص\nيونى فركتوز بودرة 450 جم\nيونيتريكسات 50 مجم / 2 مل 5 فيال 2 مل\nيونيترين 25 مجم 30 كبسوله\nيونيزيثرين 100مجم شراب 30 مل س ج\nيونيزيثرين 500 مجم 3 كبسولة س ج\nيونيفرسال كريم مساج 100جم\nيونيفنجاي 150 مجم 2 قرص س ج\nيونيك ان جل 75 مل اناناس\nيونيك ان جل 75 مل جوز هند\nيونيك ان جل 75 مل خوخ\nيونيك ان جل 75 مل شيكولاته\nيونيك ان جل 75 مل فراولة\nيونيك ان جل 75 مل كراميل\nيونيك ان جل 75 مل مانجا\nيونيك ان سبراي 30 مل\nيونيكتام 750 مجم 1 فيال\nيونيلوكسام 500 مجم 10 قرص\nيونيلوكسام 750 مجم 10 قرص";
  function normKey(e) {
    return String(e == null ? "" : e)
      .replace(/\u0640/g, "")
      .replace(/[\u064B-\u0652]/g, "")
      .replace(/[\u0623\u0625\u0622]/g, "\u0627")
      .replace(/\u0649/g, "\u064A")
      .replace(/\u0629/g, "\u0647")
      .replace(/\u0624/g, "\u0648")
      .replace(/\u0626/g, "\u064A")
      .replace(/[^\w\u0600-\u06FF ]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }
  function editDist(a, b) {
    if (a === b) return 0;
    let n = a.length,
      m = b.length;
    if (!n) return m;
    if (!m) return n;
    if (Math.abs(n - m) > 3) return 99;
    let prev = [],
      cur = [],
      i,
      j;
    for (j = 0; j <= m; j++) prev[j] = j;
    for (i = 1; i <= n; i++) {
      cur[0] = i;
      for (j = 1; j <= m; j++)
        cur[j] = Math.min(
          prev[j] + 1,
          cur[j - 1] + 1,
          prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1),
        );
      for (j = 0; j <= m; j++) prev[j] = cur[j];
    }
    return prev[m];
  }
  var CAT_NAMES = CATALOGUE_TEXT ? CATALOGUE_TEXT.split("\n") : [],
    CAT_KEYS = CAT_NAMES.map(normKey);
  function suggestFor(e, t) {
    let n = normKey(e),
      lim = t || 5;
    if (n.length < 2) return [];
    let exact = [],
      starts = [],
      inc = [],
      fuzzy = [];
    for (let r = 0; r < CAT_KEYS.length; r++) {
      let l = CAT_KEYS[r];
      if (l === n) exact.push(r);
      else if (l.indexOf(n) === 0) starts.push(r);
      else if (l.indexOf(n) > 0) inc.push(r);
      else if (
        n.length >= 4 &&
        Math.abs(l.length - n.length) <= 3 &&
        l.slice(0, 2) === n.slice(0, 2) &&
        editDist(l, n) <= 2
      )
        fuzzy.push(r);
      if (exact.length >= lim) break;
    }
    return exact
      .concat(starts, inc, fuzzy)
      .slice(0, lim)
      .map((r) => CAT_NAMES[r]);
  }
  var UNIT_WORDS = {
      علبه: 1, علب: 1, شريط: 1, شرايط: 1, امبول: 1, امبولات: 1, زجاجه: 1,
      زجاجات: 1, كرتونه: 1, كراتين: 1, انبوبه: 1, انابيب: 1, كيس: 1,
      اكياس: 1, قرص: 1, اقراص: 1, لبوس: 1, مرهم: 1, بخاخه: 1, فايل: 1,
      فيال: 1, قطاره: 1, عبوه: 1, برطمان: 1, سرنجه: 1, سرنجات: 1, باكو: 1,
    },
    NUM_WORDS = {
      واحد: 1, واحده: 1, اتنين: 2, اثنين: 2, تنين: 2, تلاته: 3, ثلاثه: 3,
      تلات: 3, اربعه: 4, اربع: 4, خمسه: 5, خمس: 5, سته: 6, سبعه: 7,
      تمانيه: 8, ثمانيه: 8, تسعه: 9, عشره: 10,
    };
  function parseSpoken(e) {
    let t = String(e == null ? "" : e)
        .replace(/[\u0660-\u0669]/g, (n) => String("٠١٢٣٤٥٦٧٨٩".indexOf(n)))
        .trim(),
      n = t.split(/\s+/).filter(Boolean),
      r = null,
      l = [];
    for (let o = 0; o < n.length; o++) {
      let i = n[o].replace(/[^\w\u0600-\u06FF]/g, ""),
        a = normKey(i);
      if (r === null && /^[0-9]+$/.test(i)) {
        r = Number(i);
        continue;
      }
      if (r === null && NUM_WORDS[a]) {
        r = NUM_WORDS[a];
        continue;
      }
      if (r === null && /تين$/.test(a) && UNIT_WORDS[a.replace(/تين$/, "ه")]) {
        r = 2;
        continue;
      }
      if (r === null && /ين$/.test(a) && UNIT_WORDS[a.replace(/ين$/, "")]) {
        r = 2;
        continue;
      }
      if (UNIT_WORDS[a]) continue;
      l.push(n[o]);
    }
    return { qty: r, name: l.join(" ").trim() };
  }
  function toNum(e) {
    let t = String(e == null ? "" : e)
      .replace(/[\u0660-\u0669]/g, (n) => String("٠١٢٣٤٥٦٧٨٩".indexOf(n)))
      .replace(/[^0-9]/g, "");
    if (!t) return NaN;
    let n = Number(t);
    return isFinite(n) ? n : NaN;
  }
  function toPrice(e) {
    let t = String(e == null ? "" : e)
      .replace(/[\u0660-\u0669]/g, (n) => String("٠١٢٣٤٥٦٧٨٩".indexOf(n)))
      .replace(/[^0-9.]/g, "")
      .replace(/^\./, "0.")
      .replace(/\.(?=.*\.)/g, "");
    if (!t) return NaN;
    let n = Number(t);
    return isFinite(n) ? n : NaN;
  }
  function numClean(e) {
    return String(e == null ? "" : e)
      .replace(/[\u0660-\u0669]/g, (n) => String("٠١٢٣٤٥٦٧٨٩".indexOf(n)))
      .replace(/[^0-9.]/g, "")
      .replace(/^\./, "0.")
      .replace(/\.(?=.*\.)/g, "");
  }
  function fprice(e) {
    let t = Number(e);
    if (!isFinite(t)) return "";
    return String(Math.round(t * 100) / 100);
  }
  function Vg(e) {
    return Math.max(1, Math.floor((Date.now() - e) / (1440 * 60 * 1e3)));
  }
  function Vo(e) {
    let t = new Date(e),
      n =
        t.getFullYear() === new Date().getFullYear()
          ? ""
          : ` ${t.getFullYear()}`;
    return `${t.getDate()} ${Ho[t.getMonth()]}${n}`;
  }
  function fp(e) {
    let t = Math.floor((Date.now() - e) / 6e4);
    if (t < 60) return "من شوية";
    let n = Math.floor(t / 60);
    if (n < 24)
      return n === 1 ? "من ساعة" : n === 2 ? "من ساعتين" : `من ${n} ساعات`;
    let r = Math.floor(n / 24);
    if (r === 1) return "من يوم";
    if (r === 2) return "من يومين";
    if (r < 7) return `من ${r} أيام`;
    let l = Math.floor(r / 7);
    return l === 1 ? "من أسبوع" : l === 2 ? "من أسبوعين" : `من ${l} أسابيع`;
  }
  function Hg() {
    let e = new Date(),
      t = new Date(e.getFullYear(), e.getMonth(), e.getDate(), mp, 0, 0, 0);
    return (t.getTime() <= e.getTime() && t.setDate(t.getDate() + 1), t);
  }
  function pp(e) {
    let t = new Date(e);
    return `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}`;
  }
  function Wg() {
    try {
      if (typeof window == "undefined") return !1;
      let e = document.permissionsPolicy || document.featurePolicy,
        t = !0;
      try {
        t =
          e && typeof e.allowsFeature == "function"
            ? !!e.allowsFeature("microphone")
            : !0;
      } catch (r) {
        t = !0;
      }
      let n = window.SpeechRecognition || window.webkitSpeechRecognition;
      return !!(t && n);
    } catch (e) {
      return !1;
    }
  }
  var js = class extends C.default.Component {
    constructor() {
      super(...arguments);
      ka(this, "state", { failed: !1, reason: "" });
    }
    static getDerivedStateFromError(n) {
      return {
        failed: !0,
        reason:
          n && (n.message || String(n))
            ? String(n.message || n).slice(0, 220)
            : "",
      };
    }
    componentDidCatch(n) {
      var r;
      try {
        (r = window.__shdiag) == null || r.call(window, "render", n);
      } catch (l) {}
    }
    render() {
      return this.state.failed
        ? (0, a.jsxs)("div", {
            className: "sh-crash",
            children: [
              (0, a.jsx)("p", {
                className: "sh-crash-title",
                children: "حصلت مشكلة في الصفحة",
              }),
              (0, a.jsx)("p", {
                className: "sh-crash-text",
                children:
                  "اللستة المحفوظة زي ما هي. اقفل الصفحة وافتح اللينك تاني، ولو رجعت المشكلة ابعتلي الصورة دي.",
              }),
              this.state.reason
                ? (0, a.jsx)("p", {
                    className: "sh-crash-reason",
                    dir: "ltr",
                    children: this.state.reason,
                  })
                : null,
              (0, a.jsxs)("p", {
                className: "sh-crash-ver",
                dir: "ltr",
                children: [
                  "ver ",
                  (typeof window != "undefined" && window.__shver) || "?",
                  " \xB7 ",
                  typeof navigator != "undefined"
                    ? String(navigator.userAgent).slice(0, 70)
                    : "",
                ],
              }),
              (0, a.jsx)("button", {
                type: "button",
                className: "sh-crash-btn",
                onClick: () => window.location.reload(),
                children: "حمّل الصفحة تاني",
              }),
            ],
          })
        : this.props.children;
    }
  };
  function hp() {
    return (0, a.jsx)(js, { children: (0, a.jsx)(Qg, {}) });
  }
  function Qg() {
    let [e, t, n] = Nn("shortages.v2", []),
      [r, l] = Nn("shortages.names.v1", []),
      [o, i] = (0, C.useState)("list"),
      [s, c] = (0, C.useState)(""),
      [f, v] = (0, C.useState)(null),
      [w, y] = (0, C.useState)(!1),
      [E, _] = (0, C.useState)(""),
      [z, V] = (0, C.useState)(""),
      p = (0, C.useRef)(!1),
      [d, h] = Nn("shortages.section.v1", "meds"),
      [S, T] = (0, C.useState)("idle"),
      [R, D] = (0, C.useState)(!1),
      [M, X] = (0, C.useState)(""),
      [I, Oe] = (0, C.useState)(!1),
      [Ie, Qo] = (0, C.useState)(null),
      [J, et] = (0, C.useState)(ol),
      [Us, He] = (0, C.useState)(""),
      [We, en] = (0, C.useState)("all"),
      [Ko, wp] = (0, C.useState)(""),
      [tn, Yo] = (0, C.useState)("new"),
      [Xo, Go] = (0, C.useState)(null),
      [As, Bs] = (0, C.useState)(!1),
      [Vs, Hs] = (0, C.useState)(!1),
      [ue, _t] = (0, C.useState)(null),
      [lr, Pt] = (0, C.useState)(null),
      [Ws, Qs] = (0, C.useState)(!1),
      [Ks, qo] = (0, C.useState)(!1),
      [Zo, Ys] = (0, C.useState)(""),
      [Jo, ul] = (0, C.useState)(""),
      [Xs, dt] = (0, C.useState)(""),
      [kp, or] = (0, C.useState)(!1),
      [Gs, qs] = (0, C.useState)(!1),
      [bo, Sp] = (0, C.useState)(""),
      [ei, xn] = (0, C.useState)(!1),
      [ti, _n] = (0, C.useState)(!1),
      [ni, ir] = (0, C.useState)(0),
      [ri, Np] = (0, C.useState)(!1),
      [ur, li] = (0, C.useState)(null),
      [Zs, Cp] = (0, C.useState)([]),
      [tt, oi] = (0, C.useState)(!1),
      [nn, sl] = (0, C.useState)([]),
      [ii, Ep] = Nn("shortages.theme.v1", "system"),
      [xp, _p] = Nn("shortages.type.v1", "normal"),
      [ui, al] = Nn("shortages.nudge.v1", { on: !1, last: 0 }),
      [Js, bs] = (0, C.useState)(!1),
      [ea, nt] = (0, C.useState)(""),
      [Pp, Tp] = (0, C.useState)(!0),
      [haveItem, setHaveItem] = (0, C.useState)(null),
      [haveVal, setHaveVal] = (0, C.useState)(""),
      [arriveItem, setArriveItem] = (0, C.useState)(null),
      [arriveVal, setArriveVal] = (0, C.useState)("1"),
      [screen, setScreen] = (0, C.useState)("short"),
      [St, setSt] = Nn("shortages.stock.v1", []),
      [cnt, setCnt] = Nn("shortages.count.v1", null),
      [snaps, setSnaps] = Nn("shortages.snaps.v1", []),
      [stockOpen, setStockOpen] = (0, C.useState)(!1),
      [stockName, setStockName] = (0, C.useState)(""),
      [stockQty, setStockQty] = (0, C.useState)("1"),
      [stockErr, setStockErr] = (0, C.useState)(""),
      [stockPrice, setStockPrice] = (0, C.useState)(""),
      [editId, setEditId] = (0, C.useState)(null),
      [editName, setEditName] = (0, C.useState)(""),
      [editQty, setEditQty] = (0, C.useState)("0"),
      [editPrice, setEditPrice] = (0, C.useState)(""),
      [editErr, setEditErr] = (0, C.useState)(""),
      [editDel, setEditDel] = (0, C.useState)(!1),
      [stockQ, setStockQ] = (0, C.useState)(""),
      [orderOpen, setOrderOpen] = (0, C.useState)(!1),
      [orderSel, setOrderSel] = (0, C.useState)([]),
      [cntOn, setCntOn] = (0, C.useState)(!1),
      [cntVal, setCntVal] = (0, C.useState)(""),
      [scanOn, setScanOn] = (0, C.useState)(!1),
      [scanWhere, setScanWhere] = (0, C.useState)("stock"),
      [scanErr, setScanErr] = (0, C.useState)(""),
      [scanOffer, setScanOffer] = (0, C.useState)(null),
      [stockBarcode, setStockBarcode] = (0, C.useState)(""),
      [aboutOpen, setAboutOpen] = (0, C.useState)(!1),
      [snapAsk, setSnapAsk] = (0, C.useState)(null),
      [stockAsk, setStockAsk] = (0, C.useState)(null),
      [impOpen, setImpOpen] = (0, C.useState)(!1),
      [impBusy, setImpBusy] = (0, C.useState)(!1),
      [impErr, setImpErr] = (0, C.useState)(""),
      [impPrev, setImpPrev] = (0, C.useState)(null),
      [impHead, setImpHead] = (0, C.useState)([]),
      [impHeadAt, setImpHeadAt] = (0, C.useState)(0),
      [impRows, setImpRows] = (0, C.useState)([]),
      [impCols, setImpCols] = (0, C.useState)({ name: -1, qty: -1, price: -1, code: -1 }),
      [impFile, setImpFile] = (0, C.useState)(null),
      [cart, setCart] = (0, C.useState)([]),
      [cartOpen, setCartOpen] = (0, C.useState)(!1),
      [sellQ, setSellQ] = (0, C.useState)(""),
      [saleOk, setSaleOk] = (0, C.useState)(null),
      [sellWarn, setSellWarn] = (0, C.useState)(null),
      [revAsk, setRevAsk] = (0, C.useState)(null),
      [cashOpen, setCashOpen] = (0, C.useState)(!1),
      [sales, setSales] = Nn("shortages.sales.v1", []),
      [seedNote, setSeedNote] = (0, C.useState)(null),
      [dataBroken, setDataBroken] = (0, C.useState)(!1),
      [delShort, setDelShort] = (0, C.useState)(null),
      [cntAskDel, setCntAskDel] = (0, C.useState)(!1),
      scanVideo = (0, C.useRef)(null),
      scanStream = (0, C.useRef)(null),
      plForce = (0, C.useRef)(!1),
      impInput = (0, C.useRef)(null),
      seedRun = (0, C.useRef)(!1),
      scanTimer = (0, C.useRef)(null),
      [haveName, setHaveName] = (0, C.useState)(""),
      sr = (0, C.useRef)(null),
      cl = (0, C.useRef)(null);
    (0, C.useEffect)(() => {
      try {
        D(Wg());
      } catch (u) {
        D(!1);
      }
    }, []);
    let ar = ii === "light" || ii === "dark" ? ii : "system",
      si = xp === "big" ? "big" : "normal",
      dl = !!(ui && ui.on),
      Lp = (() => {
        try {
          return typeof window != "undefined" && "Notification" in window;
        } catch (u) {
          return !1;
        }
      })();
    ((0, C.useEffect)(() => {
      document.documentElement.dataset.type = si;
    }, [si]),
      (0, C.useEffect)(() => {
        let u = () => Tp(navigator.onLine !== !1);
        return (
          u(),
          window.addEventListener("online", u),
          window.addEventListener("offline", u),
          () => {
            (window.removeEventListener("online", u),
              window.removeEventListener("offline", u));
          }
        );
      }, []),
      (0, C.useEffect)(() => {
        let u = window.matchMedia
            ? window.matchMedia("(prefers-color-scheme: dark)")
            : null,
          m = () => {
            let k = ar === "dark" || (ar === "system" && !!(u && u.matches));
            document.documentElement.dataset.theme = k ? "dark" : "light";
          };
        if ((m(), ar !== "system" || !u)) return;
        let g = () => m();
        return (
          typeof u.addEventListener == "function"
            ? u.addEventListener("change", g)
            : typeof u.addListener == "function" && u.addListener(g),
          () => {
            typeof u.removeEventListener == "function"
              ? u.removeEventListener("change", g)
              : typeof u.removeListener == "function" && u.removeListener(g);
          }
        );
      }, [ar]),
      (0, C.useEffect)(() => {
        if (!lr) return;
        let u = window.setTimeout(() => Pt(null), 1e4);
        return () => window.clearTimeout(u);
      }, [lr]),
      (0, C.useEffect)(() => {
        if (!ue) return;
        let u = window.setTimeout(() => _t(null), 1e4);
        return () => window.clearTimeout(u);
      }, [ue]),
      (0, C.useEffect)(() => {
        if (!f) return;
        let u = window.setTimeout(() => v(null), 2e4);
        return () => window.clearTimeout(u);
      }, [f]));
    let ft = (Array.isArray(e) ? e : []).filter(
      (u) => u && u.state !== "received",
    ).length;
    ((0, C.useEffect)(() => {
      let u = typeof navigator == "undefined" ? null : navigator;
      if (u)
        try {
          ft > 0 && typeof u.setAppBadge == "function"
            ? u.setAppBadge(ft)
            : ft === 0 &&
              typeof u.clearAppBadge == "function" &&
              u.clearAppBadge();
        } catch (m) {}
    }, [ft]),
      (0, C.useEffect)(() => {
        if (!dl) return;
        let u = window.Notification;
        if (!u || u.permission !== "granted") return;
        let m = () => {
            let B =
              ft > 0 ? `فيه ${ft} صنف ناقص في اللستة.` : "اللستة كلها تمام.";
            try {
              new u("نواقص الصيدلية", { body: B, tag: "shortages-morning" });
            } catch (ln) {}
          },
          g = Hg().getTime(),
          k = window.TimestampTrigger;
        if (typeof k == "function")
          try {
            new u("نواقص الصيدلية", {
              body: "بص على النواقص.",
              tag: "shortages-morning",
              showTrigger: new k(g),
            });
          } catch (B) {}
        let P = Date.now();
        P >= g - 1440 * 60 * 1e3 &&
          pp(P) !== pp(ui.last || 0) &&
          new Date().getHours() >= mp &&
          ft > 0 &&
          (m(), al({ on: !0, last: P }));
        let x = Math.max(1e3, Math.min(g - Date.now(), 360 * 60 * 1e3)),
          A = window.setTimeout(() => {
            ft > 0 && (m(), al({ on: !0, last: Date.now() }));
          }, x);
        return () => window.clearTimeout(A);
      }, [dl, ft]));
    let U = (Array.isArray(e) ? e : [])
        .filter(
          (u) => u && typeof u.name == "string" && typeof u.state == "string",
        )
        .map((u) =>
          ye(ve({}, u), {
            code: u.code || "",
            supplier: u.supplier || "",
            note: typeof u.note == "string" ? u.note : "",
            alt: typeof u.alt == "string" ? u.alt : "",
            urgent: u.urgent === !0,
            orderedAt: typeof u.orderedAt == "number" ? u.orderedAt : 0,
          }),
        ),
      Tt = U.filter((u) => Fs(u) === d),
      j = Tt.filter((u) => u.state !== "received"),
      ai = Array.isArray(r) ? r : [],
      rt = Tt.filter((u) => u.state === "received");
    (0, C.useEffect)(() => {
      if (n.ready !== !0) return;
      let u = Array.isArray(St) ? St : [],
        m = u.filter((g) => (Number(g.have) || 0) <= 0),
        k = new Set(m.map((g) => normKey(g.name))),
        P = m.filter((g) => !U.some((x) => normKey(x.name) === normKey(g.name))),
        x = U.filter(
          (g) => g.auto === !0 && g.state === "needed" && !k.has(normKey(g.name)),
        );
      if (!P.length && !x.length) return;
      let A = x.length ? U.filter((g) => !x.some((B) => B.id === g.id)) : U.slice();
      (P.forEach((g) =>
        A.unshift({
          id: Cn(),
          name: g.name,
          code: "",
          supplier: "",
          note: "",
          alt: "",
          urgent: !1,
          qty: 1,
          section: "meds",
          orderedAt: 0,
          state: "needed",
          at: Date.now(),
          auto: !0,
        }),
      ),
        t(A));
    }, [St, U, n.ready]);
    (0, C.useEffect)(() => {
      if (!dp || p.current || n.ready !== !0) return;
      p.current = !0;
      let u = dp.names
        .map((g) => g.trim().replace(/\s+/g, " "))
        .filter((g) => g.length > 0)
        .filter((g) => !U.some((k) => be(k.name, g)));
      if (!u.length) return;
      let m = u.map((g) => ({
        id: Cn(),
        name: g,
        code: "",
        supplier: "",
        state: "needed",
        at: Date.now(),
      }));
      (t([...m, ...U]), v({ count: m.length, ids: m.map((g) => g.id) }));
    }, [n.ready, U]);
    let zp = () => {
        let u = E.split(/[\n,،;]+/)
            .map((k) =>
              k
                .replace(/^[•\-*\s]+/, "")
                .trim()
                .replace(/\s+/g, " "),
            )
            .filter((k) => k.length > 0 && k.length <= 80),
          m = [];
        if (
          (u.forEach((k) => {
            U.some((P) => be(P.name, k)) ||
              m.some((P) => be(P, k)) ||
              m.push(k);
          }),
          !m.length)
        ) {
          V(
            u.length
              ? "الأسماء دي موجودة في اللستة خلاص."
              : "الصق أسماء الأصناف الأول، كل اسم في سطر.",
          );
          return;
        }
        let g = m.map((k) => ({
          id: Cn(),
          name: k,
          code: "",
          supplier: "",
          state: "needed",
          at: Date.now(),
        }));
        (t([...g, ...U]),
          v({ count: g.length, ids: g.map((k) => k.id) }),
          _(""),
          V(""),
          y(!1));
      },
      Rp = () => {
        f && (t(U.filter((u) => !f.ids.includes(u.id))), v(null));
      },
      Lt = (0, C.useMemo)(
        () => ({
          all: j.length,
          needed: j.filter((u) => u.state === "needed").length,
          ordered: j.filter((u) => u.state === "ordered").length,
          received: j.filter((u) => u.state === "received").length,
        }),
        [j],
      ),
      ta = (0, C.useMemo)(() => {
        let u = J.name.trim().toLowerCase();
        if (!u) return [];
        let m = new Set(),
          g = [];
        for (let k of ai) {
          let P = k.name.trim().toLowerCase();
          if (
            !(!P || m.has(P)) &&
            !be(k.name, J.name) &&
            P.includes(u) &&
            !j.some((x) => be(x.name, k.name)) &&
            (m.add(P), g.push(k), g.length === 5)
          )
            break;
        }
        return g;
      }, [ai, j, J.name]),
      ci = (0, C.useMemo)(() => {
        let u = Ko.trim().toLowerCase();
        return j
          .filter((m) => We === "all" || m.state === We)
          .filter((m) => !u || m.name.toLowerCase().includes(u))
          .slice()
          .sort((m, g) => {
            if (We === "ordered")
              return (m.orderedAt || m.at) - (g.orderedAt || g.at);
            let k = +!!g.urgent - +!!m.urgent;
            if (k !== 0) return k;
            let P = tn === "alpha" ? 0 : Number(il(g)) - Number(il(m));
            return P !== 0
              ? P
              : tn === "alpha"
                ? m.name.localeCompare(g.name, "ar")
                : tn === "new"
                  ? g.at - m.at
                  : m.at - g.at;
          });
      }, [j, We, Ko, tn]),
      cr = (0, C.useMemo)(
        () => j.filter((u) => u.state === "needed").sort((u, m) => u.at - m.at),
        [j],
      ),
      na = (0, C.useMemo)(() => j.filter((u) => u.urgent).length, [j]),
      di = cr.length ? cr[0] : null,
      ra = (0, C.useMemo)(
        () =>
          j.filter((u) => u.state === "ordered").sort((u, m) => u.at - m.at),
        [j],
      ),
      rn = (0, C.useMemo)(() => {
        let u = [...cr, ...ra];
        if (!u.length) return "";
        let m = u.slice().sort((P, x) => +!!x.urgent - +!!P.urgent),
          g = new Date();
        return [
          d === "acc"
            ? `نواقص اكسسوارات ${g.getDate()} ${Ho[g.getMonth()]}`
            : `نواقص صيدلية ${g.getDate()} ${Ho[g.getMonth()]}`,
          m.map((P) => (En(P) > 1 ? `${P.name} \xD7 ${En(P)}` : P.name)).join(`
`),
        ].join(`

`);
      }, [cr, ra, d]),
      la = (0, C.useMemo)(() => {
        let u = s.trim().toLowerCase(),
          m = new Map();
        return (
          rt.forEach((g) => {
            let k = g.name.trim().toLowerCase();
            if (!k || (u && !k.includes(u))) return;
            let P = m.get(k);
            P
              ? m.set(
                  k,
                  ye(ve({}, P), {
                    last: Math.max(P.last, g.at),
                    count: P.count + 1,
                  }),
                )
              : m.set(k, { name: g.name, last: g.at, count: 1 });
          }),
          [...m.values()].sort((g, k) => k.last - g.last)
        );
      }, [rt, s]),
      oa = () => {
        var u;
        try {
          (u = cl.current) == null || u.stop();
        } catch (m) {}
        ((cl.current = null), T("idle"));
      },
      Dp = () => {
        if (!R) {
          X("الإدخال بالصوت مش متاح جوه الصفحة دي. اكتب الاسم.");
          return;
        }
        let u = window.SpeechRecognition || window.webkitSpeechRecognition;
        try {
          oa();
          let m = new u();
          ((m.lang = "ar-EG"),
            (m.interimResults = !0),
            (m.continuous = !1),
            (m.maxAlternatives = 1),
            (m.onresult = (g) => {
              let k = "";
              for (let x = g.resultIndex; x < g.results.length; x += 1)
                k += g.results[x][0].transcript;
              let P = k.trim();
              P && (et((x) => ye(ve({}, x), { name: P })), He(""));
            }),
            (m.onerror = (g) => {
              var vcode = (g == null ? void 0 : g.error) || "";
              T("idle");
              X(
                vcode === "not-allowed"
                  ? "المتصفح رفض المايك. اسمح بالمايك للموقع من إعدادات كروم وجرّب تاني، أو اكتب الاسم."
                  : vcode === "service-not-allowed"
                    ? "خدمة الصوت مش متاحة على الموبايل ده. اكتب الاسم."
                    : vcode === "network"
                      ? "الصوت محتاج نت. اتأكد إن فيه إنترنت وجرّب تاني، أو اكتب الاسم."
                      : vcode === "audio-capture"
                        ? "مفيش مايك شغال. اتأكد إن المايك شغال واسمح بيه، أو اكتب الاسم."
                        : vcode === "no-speech"
                          ? "مسمعتش حاجة. دوس واتكلم تاني، أو اكتب الاسم."
                          : vcode === "aborted"
                            ? ""
                            : "مقدرتش أسمعك. جرّب تاني أو اكتب الاسم.",
              );
            }),
            (m.onend = () => {
              ((cl.current = null), T("idle"));
            }),
            (cl.current = m),
            X(""),
            m.start(),
            T("listening"));
        } catch (m) {
          (X("الإدخال بالصوت مش متاح جوه الصفحة دي. اكتب الاسم."), T("idle"));
        }
      },
      Mp = () => {
        (Qo(null),
          et(ol),
          He(""),
          xn(!1),
          _n(!1),
          ir(0),
          Oe(!0),
          window.setTimeout(() => {
            var u;
            return (u = sr.current) == null ? void 0 : u.focus();
          }, 60));
      },
      ia = (u) => {
        (Qo(u.id),
          et({
            name: u.name,
            code: u.code || "",
            supplier: u.supplier || "",
            note: u.note || "",
            alt: u.alt || "",
          }),
          He(""),
          xn(!!u.note),
          _n(!!u.alt),
          ir(0),
          Oe(!0));
      },
      fl = () => {
        (Oe(!1), Qo(null), et(ol), He(""), xn(!1), _n(!1), ir(0));
      },
      fi = (u, m) => {
        let g = ai.filter((k) => !be(k.name, u));
        l([{ name: u, code: m, at: Date.now() }, ...g].slice(0, 300));
      },
      pl = () => {
        var A;
        if (!n.ready) {
          He("اللستة لسه بتفتح. جرّب تاني بعد لحظة.");
          return;
        }
        let u = J.name.trim().replace(/\s+/g, " ");
        if (!u) {
          (He("اكتب اسم الصنف الأول."), (A = sr.current) == null || A.focus());
          return;
        }
        let m = j.find((B) => be(B.name, u) && B.id !== Ie);
        if (m) {
          He(
            `\xAB${m.name}\xBB في اللستة بالفعل — افتحه وزوّد عليه، أو ضيفه كصنف تاني.`,
          );
          return;
        }
        if (!Ie && !plForce.current) {
          let hv = haveOf(u);
          if (hv > 0) {
            (He(""), setStockAsk({ name: u, have: hv, where: "form" }));
            return;
          }
        }
        let g = J.code.trim(),
          k = J.supplier.trim().replace(/\s+/g, " "),
          P = J.note.trim().replace(/\s+/g, " "),
          x = J.alt.trim().replace(/\s+/g, " ");
        if (Ie) {
          (t(
            U.map((B) =>
              B.id === Ie
                ? ye(ve({}, B), {
                    name: u,
                    code: g,
                    supplier: k,
                    note: P,
                    alt: x,
                  })
                : B,
            ),
          ),
            fi(u, g),
            fl());
          return;
        }
        (t([
          {
            id: Cn(),
            name: u,
            code: g,
            supplier: k,
            note: P,
            alt: x,
            state: "needed",
            at: Date.now(),
            qty: 1,
            section: d,
          },
          ...U,
        ]),
          We !== "all" && We !== "needed" && en("all"),
          Yo("new"),
          fi(u, g),
          ir((B) => B + 1),
          et(ol),
          xn(!1),
          _n(!1),
          He(""),
          window.setTimeout(() => {
            var B;
            return (B = sr.current) == null ? void 0 : B.focus();
          }, 60));
      },
      Op = () => {
        let u = J.name.trim().replace(/\s+/g, " ");
        if (!u || !n.ready) return;
        let m = {
          id: Cn(),
          name: u,
          code: J.code.trim(),
          supplier: J.supplier.trim().replace(/\s+/g, " "),
          note: J.note.trim().replace(/\s+/g, " "),
          alt: J.alt.trim().replace(/\s+/g, " "),
          state: "needed",
          at: Date.now(),
          qty: 1,
          section: d,
        };
        (t([m, ...U]),
          fi(u, m.code),
          et(ol),
          xn(!1),
          _n(!1),
          He(""),
          ir((g) => g + 1));
      },
      ua = (u) => {
        t(
          U.map((m) =>
            m.id === u.id ? ye(ve({}, m), { urgent: !m.urgent }) : m,
          ),
        );
      },
      sa = (u) => {
        sl((m) => (m.includes(u) ? m.filter((g) => g !== u) : [...m, u]));
      },
      Ip = () => {
        (ee(), i("list"), oi(!0), sl([]));
      },
      Fp = () => {
        if (!nn.length) return;
        let u = U,
          m = Date.now(),
          g = nn.length;
        (t(
          U.map((k) =>
            nn.includes(k.id) ? ye(ve({}, k), { state: "received", at: m }) : k,
          ),
        ),
          sl([]),
          oi(!1),
          Pt({ text: `اتعلّم ${g} كوصل`, undo: () => t(u) }));
      },
      jp = (u, m) => {
        let g = U.findIndex((k) => k.id === u.id);
        (g >= 0 && _t({ item: u, index: g, kind: m }),
          t(U.filter((k) => k.id !== u.id)));
      },
      aa = (u, m) => {
        let g = Math.max(1, Math.min(99, Math.round(m)));
        t(U.map((k) => (k.id === u.id ? ye(ve({}, k), { qty: g }) : k)));
      },
      ca = (u) => {
        if (u.state === "ordered") {
          (setArriveVal("1"), setArriveItem(u));
          return;
        }
        t(
          U.map((m) =>
            m.id === u.id
              ? ye(ve({}, m), {
                  state: ap[m.state],
                  orderedAt: ap[m.state] === "ordered" ? Date.now() : 0,
                })
              : m,
          ),
        );
      },
      openHave = (u) => {
        (setHaveVal(
          typeof haveOf(u.name) == "number" ? String(haveOf(u.name)) : "",
        ),
          setHaveItem(u));
      },
      saveHave = () => {
        if (!haveItem) return;
        let u = haveVal.trim(),
          m = u === "" ? 0 : toNum(u);
        if (u !== "" && isNaN(m)) return;
        (setStockValue(haveItem.name, Math.max(0, m)),
          setHaveItem(null),
          setHaveVal(""));
      },
      confirmArrive = () => {
        if (!arriveItem) return;
        let u = toNum(arriveVal),
          m = isNaN(u) ? 1 : Math.max(0, Math.round(u)),
          g = arriveItem;
        (t(
          U.map((k) =>
            k.id === g.id
              ? ye(ve({}, k), {
                  state: "received",
                  at: Date.now(),
                  have: (typeof k.have == "number" ? k.have : 0) + m,
                })
              : k,
          ),
        ),
          _t({ item: g, index: 0, kind: "done" }),
          setArriveItem(null),
          setArriveVal("1"),
          bumpStock(g.name, m));
      },
      stockArr = Array.isArray(St) ? St : [],
      neededArr = U.filter((x) => (x.state || "needed") === "needed"),
      stockShown = stockArr
        .slice()
        .sort((x, y) => normKey(x.name).localeCompare(normKey(y.name), "ar"))
        .filter((x) => !stockQ.trim() || normKey(x.name).includes(normKey(stockQ))),
      stockZero = stockArr.filter((x) => (Number(x.have) || 0) <= 0).length,
      stockValue = stockArr.reduce(
        (x, y) => x + (Number(y.price) || 0) * (Number(y.have) || 0),
        0,
      ),
      orderItems = neededArr.filter((x) => orderSel.indexOf(x.id) >= 0),
      toggleOrder = (x) => {
        setOrderSel(
          orderSel.indexOf(x) >= 0
            ? orderSel.filter((y) => y !== x)
            : orderSel.concat([x]),
        );
      },
      openOrder = () => {
        (setOrderSel(neededArr.map((x) => x.id)), setOrderOpen(!0));
      },
      buildOrderText = () => {
        let x = orderItems.map(
          (y) =>
            `• ${y.name} × ${Math.max(1, Math.round(Number(y.qty) || 1))}`,
        );
        return [`نواقص الصيدلية — ${Vo(Date.now())}`, ""].concat(x).join("\n");
      },
      sendOrder = () => {
        let x = buildOrderText();
        try {
          window.open(
            "https://wa.me/?text=" + encodeURIComponent(x),
            "_blank",
          );
        } catch (y) {
          Pt({ text: "واتساب مفتحش. انسخ النص من الكادر." });
        }
      },
      cntQueue = cnt && Array.isArray(cnt.ids) ? cnt.ids : [],
      cntStats =
        cnt && cnt.st && typeof cnt.st == "object"
          ? cnt.st
          : { done: 0, avail: 0, zero: 0, skip: 0 },
      cntFrom = cnt && typeof cnt.i == "number" ? cnt.i : 0,
      cntItem =
        cntQueue
          .slice(cntFrom)
          .filter((x) => U.some((y) => y.id === x))
          .map((x) => U.find((y) => y.id === x))
          .filter(Boolean)[0] || null,
      cntGone = cntQueue.filter(
        (x) => !U.some((y) => y.id === x && y.state !== "received"),
      ).length,
      cntStillShort = j.filter((x) => (x.state || "needed") === "needed").length,
      startCnt = () => {
        let x = j.map((y) => y.id);
        if (!x.length) {
          Pt({ text: "مفيش حاجة تعدّها." });
          return;
        }
        (setCnt({
          ids: x,
          i: 0,
          at: Date.now(),
          st: { done: 0, avail: 0, zero: 0, skip: 0 },
        }),
          setCntVal(""),
          setCntOn(!0));
      },
      nextCnt = () => {
        if (!cntItem) return;
        let x = cntVal.trim(),
          y = x === "" ? NaN : toNum(x);
        if (x !== "" && !isNaN(y)) {
          let m = Math.max(0, Math.round(y));
          (setStockValue(cntItem.name, m),
            m > 0 &&
              ((cntItem.state || "needed") === "ordered"
                ? t(
                    U.map((g) =>
                      g.id === cntItem.id
                        ? ye(ve({}, g), { state: "received", at: Date.now() })
                        : g,
                    ),
                  )
                : t(U.filter((g) => g.id !== cntItem.id))));
          (setCntVal(""),
            setCnt(
              ye(ve({}, cnt), {
                i: cntFrom + 1,
                st: ye(ve({}, cntStats), {
                  done: cntStats.done + 1,
                  avail: cntStats.avail + (m > 0 ? 1 : 0),
                  zero: cntStats.zero + (m > 0 ? 0 : 1),
                }),
              }),
            ));
        } else {
          (setCntVal(""),
            setCnt(
              ye(ve({}, cnt), {
                i: cntFrom + 1,
                st: ye(ve({}, cntStats), { skip: cntStats.skip + 1 }),
              }),
            ));
        }
      },
      skipCnt = () => {
        (setCntVal(""),
          setCnt(
            ye(ve({}, cnt), {
              i: cntFrom + 1,
              st: ye(ve({}, cntStats), { skip: cntStats.skip + 1 }),
            }),
          ));
      },
      closeCnt = () => {
        (setCnt(null), setCntOn(!1), setCntVal(""));
      },
      editRow = stockArr.find((x) => x.id === editId) || null,
      stopScan = () => {
        scanTimer.current &&
          (clearTimeout(scanTimer.current), (scanTimer.current = null));
        scanStream.current &&
          (scanStream.current.getTracks().forEach((x) => x.stop()),
          (scanStream.current = null));
      },
      openScan = (x) => {
        (setScanWhere(x), setScanErr(""), setScanOffer(null), setScanOn(!0));
      },
      handleScan = (x) => {
        let y = String(x == null ? "" : x).replace(/[^0-9A-Za-z]/g, "");
        if (!y) return;
        (setScanOn(!1), stopScan());
        let g = stockArr.find((A) => String(A.barcode || "") === y);
        if (scanWhere === "count") {
          if (!g) {
            Pt({ text: `الباركود ${y} مش متسجل. اكتب الاسم بإيدك.` });
            return;
          }
          let A = normKey(g.name),
            B = cntQueue.findIndex((C) => {
              let D = U.find((E) => E.id === C);
              return D && normKey(D.name) === A;
            });
          if (B < 0) {
            setScanOffer({ name: g.name, code: y });
            return;
          }
          (setCnt(ye(ve({}, cnt), { i: B })),
            Pt({
              text:
                B === cntFrom ? "ده الصنف اللي قدامك." : `رحت لـ ${g.name}`,
            }));
          return;
        }
        if (scanWhere === "sell") {
          if (g) {
            (setScreen("sell"), addToCart(g));
            return;
          }
          (Pt({ text: `الباركود ${y} مش متسجل. ضيفه من المخزون الأول.` }));
          return;
        }
        if (scanWhere === "short") {
          if (g) {
            let same = U.find((A) => normKey(A.name) === normKey(g.name));
            if (same) {
              (ia(same), Pt({ text: `\xAB${g.name}\xBB في اللستة بالفعل` }));
              return;
            }
            let hv = Number(g.have) || 0;
            if (hv > 0) {
              (He(""),
                setStockAsk({
                  name: g.name,
                  have: hv,
                  where: "short",
                  code: y,
                }));
              return;
            }
            (addShortQuick(g.name, ""), Pt({ text: `اتضاف ${g.name}` }));
            return;
          }
          (Pt({ text: `الباركود ${y} مش متسجل. ضيفه من المخزون الأول.` }));
          return;
        }
        if (g) {
          openEdit(g);
          return;
        }
        (setStockBarcode(y),
          setStockName(""),
          setStockQty("1"),
          setStockPrice(""),
          setStockErr(""),
          setStockOpen(!0));
      },
      runScan = async () => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          setScanErr(
            "المتصفح ده مش بيسمح بالكاميرا من هنا. اكتب الاسم زي ما إنت بتعمل.",
          );
          return;
        }
        let x = null;
        try {
          x = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: "environment" } },
          });
        } catch (y) {
          setScanErr(
            "محتاج إذن الكاميرا. من إعدادات كروم اسمح للكاميرا وجرّب تاني.",
          );
          return;
        }
        scanStream.current = x;
        let y = scanVideo.current;
        if (!y) {
          stopScan();
          return;
        }
        y.srcObject = x;
        try {
          await y.play();
        } catch (A) {}
        let g = null,
          k = null;
        try {
          "BarcodeDetector" in window && (g = new window.BarcodeDetector());
        } catch (A) {
          g = null;
        }
        if (!g)
          try {
            window.ZXing && (k = new window.ZXing.MultiFormatReader());
          } catch (A) {
            k = null;
          }
        if (!g && !k) {
          setScanErr(
            "الكاميرا بتفتح بس قراية الباركود مش متاحة على المتصفح ده. اكتب الاسم زي ما إنت بتعمل.",
          );
          return;
        }
        let P = document.createElement("canvas"),
          A = P.getContext("2d");
        if (!A) {
          setScanErr("الكاميرا بتفتح بس مش عارف أقرا الصورة. اكتب الاسم.");
          return;
        }
        let B = async () => {
            if (!scanStream.current) return;
            let C = scanVideo.current;
            if (!C) return;
            if (C.videoWidth && C.videoHeight) {
              (P.width = C.videoWidth, P.height = C.videoHeight);
              A.drawImage(C, 0, 0, P.width, P.height);
              try {
                if (g) {
                  let D = await g.detect(P);
                  if (D && D.length) {
                    handleScan(D[0].rawValue);
                    return;
                  }
                } else if (k) {
                  let D = new window.ZXing.BinaryBitmap(
                      new window.ZXing.HybridBinarizer(
                        new window.ZXing.HTMLCanvasElementLuminanceSource(P),
                      ),
                    ),
                    E = k.decode(D);
                  if (E) {
                    handleScan(E.getText());
                    return;
                  }
                }
              } catch (D) {}
            }
            scanTimer.current = setTimeout(B, 260);
          };
        B();
      },
      addShortQuick = (u, bc) => {
        t([
          {
            id: Cn(),
            name: u,
            code: bc || "",
            supplier: "",
            note: "",
            alt: "",
            urgent: !1,
            qty: 1,
            section: d,
            orderedAt: 0,
            state: "needed",
            at: Date.now(),
            auto: !1,
          },
          ...U,
        ]);
      },
      addScanOfferToCount = (u) => {
        let m = Cn(),
          g = cntQueue.concat([m]);
        (t([
          {
            id: m,
            name: u,
            code: "",
            supplier: "",
            note: "",
            alt: "",
            urgent: !1,
            qty: 1,
            section: d,
            orderedAt: 0,
            state: "needed",
            at: Date.now(),
            auto: !1,
          },
          ...U,
        ]),
          setCnt(ye(ve({}, cnt), { ids: g, i: g.length - 1 })),
          setScanOffer(null),
          Pt({ text: "اتضاف للنواقص" }));
      },
      impClose = () => {
        (setImpOpen(!1),
          setImpBusy(!1),
          setImpErr(""),
          setImpPrev(null),
          setImpFile(null),
          setImpHead([]));
      },
      impPrevFor = (built, cols) => {
        let cur = {};
        (Array.isArray(St) ? St : []).forEach((x) => (cur[normKey(x.name)] = 1));
        let added = 0,
          updated = 0;
        built.items.forEach((x) =>
          cur[normKey(x.name)] ? updated++ : added++,
        );
        let inFile = {};
        built.items.forEach((x) => (inFile[normKey(x.name)] = 1));
        let unmatched = U.filter(
          (x) => x.state !== "received" && !inFile[normKey(x.name)],
        ).map((x) => x.name);
        return {
          count: built.items.length,
          sample: built.items.slice(0, 5).map((x) => x.name),
          removed: (Array.isArray(St) ? St : []).length,
          added: added,
          updated: updated,
          unmatched: unmatched,
          dupes: built.dupes,
          skipped: built.skipped,
          noQty: built.noQty,
          read: built.read,
          needsMap: !cols || cols.name < 0,
          qtyMissing: !cols || cols.qty < 0,
          items: built.items,
        };
      },
      impRead = (file) => {
        (setImpBusy(!0), setImpErr(""), setImpPrev(null));
        window.setTimeout(async () => {
          try {
            let buf = await file.arrayBuffer(),
              rows;
            let sig = new Uint8Array(buf, 0, Math.min(4, buf.byteLength)),
              isXls = sig[0] === 208 && sig[1] === 207,
              isZip = sig[0] === 80 && sig[1] === 75;
            if (/\.csv$/i.test(file.name) || /csv/.test(String(file.type || "")))
              rows = impCsv(new TextDecoder("utf-8").decode(buf));
            else if (isXls) rows = impXlsRows(buf);
            else if (isZip) rows = impXlsxRows(buf);
            else if (/\.xls$/i.test(file.name)) rows = impXlsRows(buf);
            else rows = impXlsxRows(buf);
            if (!rows || !rows.length) throw new Error("empty");
            let f = impFindHeader(rows),
              built = impBuild(rows, f.head, f.map);
            (setImpRows(rows),
              setImpHeadAt(f.head),
              setImpCols(f.map),
              setImpHead((rows[f.head] || []).map((x) => String(x || ""))),
              setImpPrev(impPrevFor(built, f.map)),
              setImpBusy(!1));
          } catch (e) {
            (setImpBusy(!1),
              setImpErr(
                "مقدرتش أقرا الملف ده. لو ملف Excel قديم جرّب تحفظه xlsx أو csv، واتأكد إن فيه عمود اسم الصنف.",
              ));
          }
        }, 30);
      },
      impPickCol = (which, idx) => {
        let cols = ye(ve({}, impCols), {});
        (cols[which] = idx),
          setImpCols(cols),
          setImpPrev(impPrevFor(impBuild(impRows, impHeadAt, cols), cols));
      },
      impPick = () => {
        (ee(),
          setImpErr(""),
          setImpPrev(null),
          setImpBusy(!1),
          setImpOpen(!0));
        window.setTimeout(() => {
          let el = impInput.current;
          el && el.click();
        }, 80);
      },
      impApply = () => {
        let p = impPrev;
        if (!p || !p.items) return;
        let now = Date.now(),
          keep = {};
        (Array.isArray(St) ? St : []).forEach((x) => (keep[normKey(x.name)] = x));
        let next = p.items.map((x) => {
          let old = keep[normKey(x.name)];
          return {
            id: old && old.id ? old.id : Cn(),
            name: x.name,
            have: x.have,
            at: now,
            price:
              x.price === null
                ? old && typeof old.price == "number"
                  ? old.price
                  : null
                : x.price,
            barcode: x.barcode
              ? x.barcode
              : old && old.barcode
                ? old.barcode
                : null,
          };
        });
        (setSnaps(
          [{ at: now, items: U, stock: St, note: "قبل الاستيراد" }]
            .concat(snaps || [])
            .slice(0, 7),
        ),
          setSt(next),
          setImpOpen(!1),
          setImpPrev(null),
          setImpFile(null),
          setImpBusy(!1),
          Pt({ text: `اتظبط المخزون: ${next.length} صنف` }));
      },
      sellRows = (0, C.useMemo)(() => {
        let q = normKey(sellQ.trim()),
          base = stockArr.filter(
            (u) => (Number(u.have) || 0) > 0 || sLoose(u.loose) > 0,
          );
        if (!q) return base.slice(0, 20);
        let starts = [],
          inc = [];
        base.forEach((u) => {
          let k = normKey(u.name);
          if (k.indexOf(q) === 0) starts.push(u);
          else if (k.indexOf(q) > 0) inc.push(u);
        });
        return starts.concat(inc).slice(0, 30);
      }, [stockArr, sellQ]),
      cartTotal = sRound2(
        (Array.isArray(cart) ? cart : []).reduce(
          (n, u) => n + sRound2(u.qty * u.price),
          0,
        ),
      ),
      sellToday = (0, C.useMemo)(() => {
        let key = sDayKey(Date.now()),
          list = (Array.isArray(sales) ? sales : []).filter(
            (u) => sDayKey(u.at) === key,
          ),
          live = list.filter((u) => !u.reversed);
        return {
          list: list.slice().sort((a, b) => b.at - a.at),
          count: live.length,
          total: sRound2(live.reduce((n, u) => n + u.total, 0)),
        };
      }, [sales]),
      sellAll = (0, C.useMemo)(() => {
        let all = (Array.isArray(sales) ? sales : []).filter((u) => !u.reversed);
        return {
          total: sRound2(all.reduce((n, u) => n + u.total, 0)),
          count: all.length,
        };
      }, [sales]),
      addToCart = (u) => {
        let key = u.id + "|pack";
        setCart((prev) => {
          let i = prev.findIndex((x) => x.key === key);
          if (i >= 0) {
            let next = prev.slice();
            next[i] = ye(ve({}, next[i]), { qty: next[i].qty + 1 });
            return next;
          }
          let pr = sUnitPrice(u, "pack");
          return prev.concat([
            {
              key: key,
              stockId: u.id,
              name: u.name,
              unit: "pack",
              qty: 1,
              pack: sPack(u.pack),
              price: pr,
              priceText: String(pr),
              keep: !1,
            },
          ]);
        });
        (setSellQ(""), setSaleOk(null));
      },
      setLineQty = (i, v) => {
        let q = Math.max(1, Math.min(999, Math.round(Number(v) || 1)));
        setCart((prev) =>
          prev.map((x, j) => (j === i ? ye(ve({}, x), { qty: q }) : x)),
        );
      },
      setLineUnit = (i, unit) => {
        setCart((prev) =>
          prev.map((x, j) => {
            if (j !== i) return x;
            let it = stockArr.find((g) => g.id === x.stockId),
              pr = it ? sUnitPrice(it, unit) : x.price;
            return ye(ve({}, x), {
              unit: unit,
              price: pr,
              priceText: String(pr),
              key: x.stockId + "|" + unit,
            });
          }),
        );
      },
      setLinePrice = (i, text) => {
        let clean = String(text == null ? "" : text).replace(/[^0-9.]/g, ""),
          n = parseFloat(clean);
        setCart((prev) =>
          prev.map((x, j) =>
            j === i
              ? ye(ve({}, x), {
                  priceText: clean,
                  price: isNaN(n) ? 0 : sRound2(n),
                })
              : x,
          ),
        );
      },
      toggleKeep = (i) => {
        setCart((prev) =>
          prev.map((x, j) => (j === i ? ye(ve({}, x), { keep: !x.keep }) : x)),
        );
      },
      removeLine = (i) => {
        setCart((prev) => prev.filter((x, j) => j !== i));
      },
      commitSale = (force, onlyKey) => {
        let list = Array.isArray(cart) ? cart : [];
        if (!list.length) return;
        if (!force) {
          for (let u of list) {
            let it = stockArr.find((x) => x.id === u.stockId),
              avail = it ? sAvail(it, u.unit) : 0;
            if (u.qty > avail) {
              (setCartOpen(!1),
                setSellWarn({
                  key: u.key,
                  name: u.name,
                  want: u.qty,
                  avail: avail,
                }));
              return;
            }
          }
        }
        let now = Date.now(),
          lines = list.map((u) => ({
            stockId: u.stockId,
            name: u.name,
            unit: u.unit,
            qty: u.qty,
            pack: u.pack,
            unitPrice: sRound2(u.price),
            total: sRound2(u.qty * u.price),
            keep: !!u.keep,
          })),
          total = sRound2(lines.reduce((n, l) => n + l.total, 0)),
          st = (Array.isArray(St) ? St : []).slice();
        lines.forEach((l) => {
          let i = st.findIndex((x) => x.id === l.stockId);
          if (i < 0) return;
          let it = ye(ve({}, st[i]), {}),
            pack = sPack(it.pack);
          if (l.unit === "strip") {
            let tot = sStrips(it) - l.qty;
            tot < 0 && (tot = 0);
            ((it.have = Math.floor(tot / pack)), (it.loose = tot - it.have * pack));
          } else it.have = Math.max(0, (Number(it.have) || 0) - l.qty);
          if (l.keep) {
            l.unit === "strip" ? (it.stripPrice = l.unitPrice) : (it.price = l.unitPrice);
          }
          it.at = now;
          st[i] = it;
        });
        let sale = { id: Cn(), at: now, lines: lines, total: total, reversed: !1 };
        (setSt(st),
          setSales([sale].concat(Array.isArray(sales) ? sales : []).slice(0, 2000)),
          setCart([]),
          setCartOpen(!1),
          setSellWarn(null),
          setSaleOk({ id: sale.id, total: total, count: lines.length }));
      },
      undoSale = (id) => {
        let list = Array.isArray(sales) ? sales : [],
          i = list.findIndex((x) => x.id === id);
        if (i < 0 || list[i].reversed) return;
        let sale = list[i],
          st = (Array.isArray(St) ? St : []).slice();
        sale.lines.forEach((l) => {
          let j = st.findIndex((x) => x.id === l.stockId);
          if (j < 0)
            j = st.findIndex((x) => normKey(x.name) === normKey(l.name));
          if (j < 0) return;
          let it = ye(ve({}, st[j]), {}),
            pack = sPack(it.pack);
          if (l.unit === "strip") {
            let tot = sStrips(it) + l.qty;
            ((it.have = Math.floor(tot / pack)), (it.loose = tot - it.have * pack));
          } else it.have = (Number(it.have) || 0) + l.qty;
          it.at = Date.now();
          st[j] = it;
        });
        let next = list.slice();
        next[i] = ye(ve({}, sale), { reversed: !0, reversedAt: Date.now() });
        (setSt(st),
          setSales(next),
          setRevAsk(null),
          setSaleOk(null),
          setCartOpen(!1),
          Pt({ text: "اترجّع البيع" }));
      },
      haveOf = (u) => {
        let m = normKey(u);
        for (let g of stockArr)
          if (normKey(g.name) === m) return Number(g.have) || 0;
        return void 0;
      },
      setStockValue = (u, m) => {
        let g = normKey(u),
          P = (Array.isArray(St) ? St : []).slice(),
          x = P.findIndex((A) => normKey(A.name) === g);
        (x >= 0
          ? (P[x] = ye(ve({}, P[x]), { have: m, at: Date.now() }))
          : m > 0 && P.push({ id: Cn(), name: u, have: m, at: Date.now() }),
          setSt(P));
      },
      bumpStock = (u, m, pr, bc) => {
        let g = normKey(u),
          P = (Array.isArray(St) ? St : []).slice(),
          x = P.findIndex((A) => normKey(A.name) === g);
        if (x >= 0) {
          let A = ye(ve({}, P[x]), {
            have: Math.max(0, (Number(P[x].have) || 0) + m),
            at: Date.now(),
          });
          pr !== void 0 && (A.price = pr);
          bc !== void 0 && (A.barcode = bc);
          P[x] = A;
        } else if (m > 0) {
          P.push({
            id: Cn(),
            name: u,
            have: m,
            at: Date.now(),
            price: pr === void 0 ? null : pr,
            barcode: bc === void 0 ? null : bc,
          });
        }
        setSt(P);
      },
      resolveName = (u) => {
        let m = normKey(u),
          g = stockArr.find((x) => normKey(x.name) === m);
        if (g) return g.name;
        for (let k = 0; k < CAT_KEYS.length; k++)
          if (CAT_KEYS[k] === m) return CAT_NAMES[k];
        return String(u).trim();
      },
      stockSug = (0, C.useMemo)(() => suggestFor(stockName, 5), [stockName]),
      dymSug = (0, C.useMemo)(() => {
        let u = J.name.trim();
        if (Ie || u.length < 2) return [];
        let key = normKey(u);
        if (stockArr.some((m) => normKey(m.name) === key)) return [];
        if (j.some((m) => normKey(m.name) === key)) return [];
        let out = [];
        stockArr.forEach((m) => {
          let k = normKey(m.name),
            sc = -1;
          if (k.indexOf(key) === 0) sc = 0;
          else if (k.indexOf(key) > 0) sc = 1;
          else if (
            key.length >= 4 &&
            Math.abs(k.length - key.length) <= 3 &&
            k.slice(0, 2) === key.slice(0, 2) &&
            editDist(k, key) <= 2
          )
            sc = 2;
          sc >= 0 && out.push({ name: m.name, have: Number(m.have) || 0, sc });
        });
        out.sort((a, b) => a.sc - b.sc || b.have - a.have);
        let seen = {};
        out.forEach((x) => (seen[normKey(x.name)] = 1));
        suggestFor(u, 8).forEach((c) => {
          let k = normKey(c);
          if (seen[k] || out.length >= 3) return;
          (seen[k] = 1), out.push({ name: c, have: void 0, sc: 3 });
        });
        return out.slice(0, 3);
      }, [stockArr, j, J.name, Ie]),
      saveStock = () => {
        let u = stockName.trim();
        if (!u) {
          setStockErr("اكتب اسم الصنف أو قوله بالصوت.");
          return;
        }
        let m = toNum(stockQty);
        if (isNaN(m) || m <= 0) {
          setStockErr("اكتب الكمية الأول.");
          return;
        }
        let pr = stockPrice.trim() === "" ? null : toPrice(stockPrice);
        if (pr !== null && (isNaN(pr) || pr < 0)) {
          setStockErr("السعر لازم يكون رقم.");
          return;
        }
        (bumpStock(resolveName(u), m, pr, stockBarcode || null),
          setStockOpen(!1),
          setStockName(""),
          setStockQty("1"),
          setStockPrice(""),
          setStockBarcode(""),
          setStockErr(""),
          Pt({ text: `اتضاف ${m} · ${resolveName(u)}` }));
      },
      openEdit = (u) => {
        (setEditId(u.id),
          setEditName(u.name),
          setEditQty(String(Number(u.have) || 0)),
          setEditPrice(typeof u.price == "number" ? String(u.price) : ""),
          setEditErr(""),
          setEditDel(!1));
      },
      saveEdit = () => {
        let u = editName.trim();
        if (!u) {
          setEditErr("اكتب اسم الصنف.");
          return;
        }
        let m = editQty.trim() === "" ? 0 : toNum(editQty);
        if (isNaN(m) || m < 0) {
          setEditErr("الكمية لازم تكون رقم.");
          return;
        }
        let pr = editPrice.trim() === "" ? null : toPrice(editPrice);
        if (pr !== null && (isNaN(pr) || pr < 0)) {
          setEditErr("السعر لازم يكون رقم.");
          return;
        }
        let g = normKey(u),
          P = (Array.isArray(St) ? St : []).slice();
        if (P.some((A) => A.id !== editId && normKey(A.name) === g)) {
          setEditErr("الاسم ده موجود في المخزون بالفعل.");
          return;
        }
        let x = P.findIndex((A) => A.id === editId);
        if (x < 0) {
          setEditId(null);
          return;
        }
        (P[x] = ye(ve({}, P[x]), {
          name: u,
          have: Math.max(0, Math.round(m)),
          price: pr,
          at: Date.now(),
        }),
          setSt(P),
          setEditId(null),
          setEditErr(""),
          Pt({ text: "اتحفظ التعديل" }));
      },
      deleteStockItem = () => {
        (setSt((Array.isArray(St) ? St : []).filter((A) => A.id !== editId)),
          setEditId(null),
          setEditDel(!1),
          Pt({ text: "اتشال من المخزون" }));
      },
      startStockVoice = () => {
        if (!R) {
          setStockErr("الإدخال بالصوت مش متاح جوه الصفحة دي. اكتب الاسم.");
          return;
        }
        let u = window.SpeechRecognition || window.webkitSpeechRecognition;
        try {
          oa();
          let m = new u();
          ((m.lang = "ar-EG"),
            (m.interimResults = !0),
            (m.continuous = !1),
            (m.maxAlternatives = 1),
            (m.onresult = (g) => {
              let k = "";
              for (let P = g.resultIndex; P < g.results.length; P += 1)
                k += g.results[P][0].transcript;
              let x = parseSpoken(k);
              (x.name && setStockName(x.name),
                x.qty && setStockQty(String(x.qty)),
                setStockErr(""));
            }),
            (m.onerror = (g) => {
              var k;
              let P = (g == null ? void 0 : g.error) || "";
              (T("idle"),
                setStockErr(
                  P === "not-allowed"
                    ? "المتصفح رفض المايك. اسمح بالمايك من إعدادات كروم."
                    : P === "service-not-allowed"
                      ? "خدمة الصوت مش متاحة على الموبايل ده."
                      : P === "network"
                        ? "الصوت محتاج نت."
                        : P === "audio-capture"
                          ? "مفيش مايك شغال."
                          : P === "no-speech"
                            ? "مسمعتش حاجة. جرّب تاني."
                            : P === "aborted"
                              ? ""
                              : "مقدرتش أسمعك. جرّب تاني.",
                ));
            }),
            (m.onend = () => {
              ((cl.current = null), T("idle"));
            }),
            (cl.current = m),
            setStockErr(""),
            m.start(),
            T("listening"));
        } catch (m) {
          (setStockErr("الإدخال بالصوت مش متاح جوه الصفحة دي. اكتب الاسم."),
            T("idle"));
        }
      },
      $p = (u) => {
        let m = U.find((g) => g.id === u);
        (m && jp(m, "deleted"), Go(null));
      },
      Up = () => {
        if (ue) {
          if (ue.kind === "added") {
            (t(U.filter((u) => u.id !== ue.item.id)), _t(null));
            return;
          }
          if (ue.kind === "deleted") {
            let u = U.slice();
            (u.splice(Math.min(ue.index, u.length), 0, ue.item), t(u));
          } else t(U.map((u) => (u.id === ue.item.id ? ue.item : u)));
          _t(null);
        }
      },
      Kg = Lt.needed > 0 ? `${Lt.needed} ناقص` : "مفيش نواقص",
      Ap = j.length
        ? `${j.length} في اللستة \xB7 ${Lt.ordered} في الطريق`
        : "ابدأ بأول صنف",
      zt = lr
        ? { text: lr.text, index: 0, onUndo: lr.undo }
        : f
          ? { text: `اتضاف ${f.count} صنف`, index: 0, onUndo: Rp }
          : ue
            ? {
                text:
                  ue.kind === "done"
                    ? `علّمت \xAB${ue.item.name}\xBB كوصل`
                    : ue.kind === "added"
                      ? `اتضاف \xAB${ue.item.name}\xBB`
                      : `امسح \xAB${ue.item.name}\xBB`,
                index: ue.index,
                onUndo: Up,
              }
            : null,
      da = zt
        ? (0, a.jsx)("li", {
            className: "toast-row",
            children: (0, a.jsxs)("div", {
              className: "toast",
              role: "status",
              children: [
                (0, a.jsx)("span", { children: zt.text }),
                zt.onUndo
                  ? (0, a.jsx)("button", {
                      type: "button",
                      className: "toast-btn",
                      onClick: zt.onUndo,
                      children: "رجّع",
                    })
                  : null,
              ],
            }),
          })
        : null,
      ee = () => {
        (Bs(!1),
          Hs(!1),
          y(!1),
          Qs(!1),
          qo(!1),
          qs(!1),
          bs(!1),
          Go(null),
          li(null),
          or(!1),
          dt(""));
      },
      Bp = () => {
        (ee(), Bs(!0));
      },
      Vp = (u) => {
        (ee(), Go(u.id));
      },
      Hp = () => {
        (ee(), Hs(!0));
      },
      Wp = () => {
        (ee(), y(!0));
      },
      fa = () => {
        (ee(), Mp());
      },
      Qp = (u) => {
        (ee(), li(u));
      },
      Kp = (u) => {
        if (!n.ready) return;
        if (j.some((g) => be(g.name, u))) {
          (ee(), i("list"), Pt({ text: "الصنف ده في اللستة خلاص" }));
          return;
        }
        let m = {
          id: Cn(),
          name: u,
          code: "",
          supplier: "",
          note: "",
          alt: "",
          state: "needed",
          at: Date.now(),
          orderedAt: 0,
          qty: 1,
          section: d,
        };
        (t([m, ...U]),
          Pt(null),
          v(null),
          _t({ item: m, index: 0, kind: "added" }),
          We !== "all" && We !== "needed" && en("all"),
          i("list"),
          ee());
      },
      pa = (0, C.useMemo)(() => {
        let u = new Map();
        return (
          rt.forEach((m) => {
            let g = m.name.trim().toLowerCase();
            if (!g) return;
            let k = u.get(g);
            k
              ? u.set(g, { last: Math.max(k.last, m.at), count: k.count + 1 })
              : u.set(g, { last: m.at, count: 1 });
          }),
          u
        );
      }, [rt]),
      de = Xo ? j.find((u) => u.id === Xo) : null,
      ml = de ? pa.get(de.name.trim().toLowerCase()) : null,
      Yp =
        I || As || Vs || w || Ws || Ks || Gs || Js || !!Xo || !!ur ||
        !!haveItem ||
        !!arriveItem ||
        stockOpen ||
        orderOpen ||
        cntOn ||
        !!editId,
      lt = () => {
        (I && fl(),
          ee(),
          V(""),
          setHaveItem(null),
          setArriveItem(null),
          setStockOpen(!1),
          setStockPrice(""),
          setEditId(null),
          setEditDel(!1),
          setOrderOpen(!1),
          setOrderSel([]),
          setCntOn(!1),
          setStockErr(""));
      },
      hl = (0, C.useMemo)(() => {
        let u = new Map();
        return (
          Tt.forEach((m) => {
            let g = m.name.trim().toLowerCase();
            if (!g) return;
            let k = u.get(g);
            k
              ? ((k.count += 1), (k.last = Math.max(k.last, m.at)))
              : u.set(g, { name: m.name, count: 1, last: m.at });
          }),
          [...u.values()]
        );
      }, [Tt]),
      ma = (0, C.useMemo)(
        () =>
          hl
            .filter((u) => u.count >= 2)
            .filter((u) => !j.some((m) => be(m.name, u.name)))
            .sort((u, m) => m.count - u.count || m.last - u.last)
            .slice(0, 5),
        [hl, j],
      ),
      pt = (0, C.useMemo)(() => {
        let u = new Date(),
          m = new Date(u.getFullYear(), u.getMonth(), 1).getTime(),
          g = Tt.filter((A) => A.state === "received" && A.at >= m).length,
          k = hl
            .slice()
            .sort((A, B) => B.count - A.count || B.last - A.last)
            .slice(0, 5),
          P = new Map();
        U.forEach((A) => {
          let B = A.name.trim().toLowerCase();
          if (!B) return;
          let ln = new Date(A.at),
            dr = ln.getFullYear() * 12 + ln.getMonth(),
            Dt = P.get(B);
          Dt
            ? (Dt.months.add(dr), (Dt.count += 1))
            : P.set(B, { name: A.name, months: new Set([dr]), count: 1 });
        });
        let x = [...P.values()]
          .filter((A) => A.months.size >= 2)
          .sort((A, B) => B.months.size - A.months.size || B.count - A.count)
          .map((A) => ({ name: A.name, months: A.months.size }));
        return { needed: Lt.needed, monthCount: g, top: k, monthly: x };
      }, [Tt, hl, Lt]),
      pi = (0, C.useMemo)(() => {
        let u = Tt.filter(
          (P) =>
            P.state === "received" && P.orderedAt > 0 && P.at > P.orderedAt,
        ).map((P) => ({
          name: P.name,
          days: Math.max(1, Math.round((P.at - P.orderedAt) / 864e5)),
        }));
        if (!u.length) return { avg: 0, slow: [] };
        let m = Math.round(u.reduce((P, x) => P + x.days, 0) / u.length),
          g = new Map();
        u.forEach((P) => {
          let x = P.name.trim().toLowerCase(),
            A = g.get(x);
          (!A || P.days > A.days) && g.set(x, P);
        });
        let k = [...g.values()].sort((P, x) => x.days - P.days).slice(0, 3);
        return { avg: m, slow: k };
      }, [Tt]),
      Xp = (0, C.useMemo)(
        () =>
          j.filter((u) => u.state === "needed" && (u.urgent || il(u))).length,
        [j],
      ),
      Rt = (0, C.useMemo)(() => {
        let u = J.name.trim();
        return !u || Ie ? null : j.find((m) => be(m.name, u)) || null;
      }, [j, J.name, Ie]),
      ha = (0, C.useMemo)(() => {
        let u = new Map();
        return (
          rt.forEach((m) => {
            let g = m.name.trim().toLowerCase();
            if (!g) return;
            let k = u.get(g);
            k ? (k.count += 1) : u.set(g, { name: m.name, count: 1 });
          }),
          [...u.values()]
            .filter((m) => m.count >= 3)
            .sort((m, g) => g.count - m.count)
            .slice(0, 5)
        );
      }, [rt]),
      gl = (0, C.useMemo)(() => {
        let u = new Map();
        return (
          rt.forEach((m) => {
            let g = new Date(m.at),
              k = `${g.getFullYear()}-${String(g.getMonth() + 1).padStart(2, "0")}`,
              P = `${Ho[g.getMonth()]} ${g.getFullYear()}`,
              x = u.get(k);
            x
              ? x.items.push({ name: m.name, at: m.at })
              : u.set(k, {
                  key: k,
                  label: P,
                  items: [{ name: m.name, at: m.at }],
                });
          }),
          [...u.values()]
            .sort((m, g) => (m.key < g.key ? 1 : m.key > g.key ? -1 : 0))
            .map((m) =>
              ye(ve({}, m), {
                items: m.items.slice().sort((g, k) => k.at - g.at),
              }),
            )
        );
      }, [rt]),
      ga = (u, m) => (Zs.length === 0 ? m === 0 : Zs.includes(u)),
      Gp = (u) =>
        Cp((m) => {
          let g = m.length === 0 ? (gl[0] ? [gl[0].key] : []) : m;
          return g.includes(u) ? g.filter((k) => k !== u) : [...g, u];
        }),
      qp = (u) => {
        if (!n.ready || j.some((g) => be(g.name, u))) return;
        let m = {
          id: Cn(),
          name: u,
          code: "",
          supplier: "",
          state: "needed",
          at: Date.now(),
          qty: 1,
          section: d,
        };
        (t([m, ...U]),
          _t({ item: m, index: 0, kind: "added" }),
          Pt(null),
          v(null),
          We !== "all" && We !== "needed" && en("all"),
          Yo("new"));
      },
      Zp = () => {
        (ee(), Ys(""), Qs(!0));
      },
      Jp = () => {
        (ee(), nt(""), bs(!0));
      },
      bp = () => {
        let u = window.Notification;
        if (!u) {
          nt("المتصفح هنا مش بيدعم التنبيهات. افتح اللينك في كروم نفسه وجرّب.");
          return;
        }
        try {
          let m = u.requestPermission();
          Promise.resolve(m)
            .then((g) => {
              g === "granted"
                ? (al({ on: !0, last: 0 }),
                  nt("التنبيه اتفعّل. هيوصلك الساعة ٩ الصبح لو فيه نواقص."))
                : nt(
                    g === "denied"
                      ? "المتصفح رفض التنبيهات. لو عايزها، اسمح بالتنبيهات للموقع من إعدادات كروم."
                      : "مقدرتش أفعّل التنبيه من هنا. افتح اللينك في كروم نفسه وجرّب.",
                  );
            })
            .catch(() =>
              nt("مقدرتش أفعّل التنبيه من هنا. افتح اللينك في كروم نفسه وجرّب."),
            );
        } catch (m) {
          nt("مقدرتش أفعّل التنبيه من هنا. افتح اللينك في كروم نفسه وجرّب.");
        }
      },
      em = () => {
        let u = window.Notification;
        try {
          (new u("نواقص الصيدلية", {
            body: "ده تنبيه تجريبي — كده هيوصلك الصبح.",
            tag: "shortages-test",
          }),
            nt("اتبعت تنبيه تجريبي."));
        } catch (m) {
          nt("التنبيه مش متاح من هنا. افتح اللينك في كروم نفسه وجرّب.");
        }
      },
      tm = () => {
        (ee(), ul(""), dt(""), or(!1), qo(!0));
      },
      nm = () => {
        (ee(), Sp(im()), qs(!0));
      },
      rm = () => {
        let u = JSON.stringify(
          {
            app: "shortages",
            version: 2,
            savedAt: Date.now(),
            items: U,
            stock: stockArr,
          },
          null,
          2,
        );
        Ys(u);
        try {
          let m = new Blob([u], { type: "application/json" }),
            g = URL.createObjectURL(m),
            k = document.createElement("a");
          ((k.href = g),
            (k.download = `nawaqes-backup-${new Date().toISOString().slice(0, 10)}.json`),
            document.body.appendChild(k),
            k.click(),
            k.remove(),
            window.setTimeout(() => URL.revokeObjectURL(g), 4e3));
        } catch (m) {}
        Pt({ text: "النسخة جاهزة" });
      },
      lm = () => {
        let u = null;
        try {
          u = JSON.parse(Jo);
        } catch (x) {
          u = null;
        }
        let m = Array.isArray(u)
          ? u
          : u && Array.isArray(u.items)
            ? u.items
            : null;
        if (!m) {
          dt("النص ده مش نسخة صالحة.");
          return;
        }
        let g = m
          .filter((x) => x && typeof x.name == "string" && x.name.trim())
          .map((x) => ye(ve({}, x), {
            id: typeof x.id == "string" && x.id ? x.id : Cn(),
            name: String(x.name).trim(),
            code: typeof x.code == "string" ? x.code : "",
            supplier: typeof x.supplier == "string" ? x.supplier : "",
            note: typeof x.note == "string" ? x.note : "",
            alt: typeof x.alt == "string" ? x.alt : "",
            urgent: x.urgent === !0,
            qty: typeof x.qty == "number" && x.qty > 1 ? Math.round(x.qty) : 1,
            section: x.section === "acc" ? "acc" : "meds",
            orderedAt: typeof x.orderedAt == "number" ? x.orderedAt : 0,
            have:
              typeof x.have == "number" && isFinite(x.have) ? x.have : void 0,
            state:
              x.state === "ordered" || x.state === "received"
                ? x.state
                : "needed",
            at: typeof x.at == "number" ? x.at : Date.now(),
          }));
        if (!g.length) {
          dt("النسخة دي مفيهاش أصناف.");
          return;
        }
        let nx = Array.isArray(u && u.stock)
          ? u.stock
              .filter((x) => x && typeof x.name == "string" && x.name.trim())
              .map((x) => {
                let r = ye(ve({}, x), {
                  id: typeof x.id == "string" && x.id ? x.id : Cn(),
                  name: String(x.name).trim(),
                  have: Number(x.have) || 0,
                  at: typeof x.at == "number" ? x.at : Date.now(),
                });
                typeof r.price == "number" && isFinite(r.price) || delete r.price;
                return r;
              })
          : null;
        nx && setSt(nx);
        let k = U,
          P = new Set(g.map((x) => Fs(x)));
        (t([...g, ...U.filter((x) => !P.has(Fs(x)))]),
          v(null),
          _t(null),
          qo(!1),
          or(!1),
          ul(""),
          dt(""),
          i("list"),
          en("all"),
          Pt({ text: `رجعت النسخة (${g.length} صنف)`, undo: () => t(k) }));
      },
      om = (u) => {
        let m = u.target.files && u.target.files[0];
        if (!m) return;
        let g = new FileReader();
        ((g.onload = () => {
          (ul(String(g.result || "")), dt(""));
        }),
          (g.onerror = () => dt("مقدرتش أقرا الملف.")),
          g.readAsText(m));
      };
    function im() {
      let u = rn.split(`
`),
        m = 1080,
        g = 84,
        k = 96,
        P = document.createElement("canvas"),
        x = P.getContext("2d");
      if (!x) return "";
      let A = u.filter((Dt) => Dt.trim()).length,
        B = g * 2 + 40 + Math.max(A, 1) * k;
      ((P.width = m),
        (P.height = B),
        (x.fillStyle = "#fffdfa"),
        x.fillRect(0, 0, m, B),
        (x.direction = "rtl"),
        (x.textAlign = "right"),
        (x.textBaseline = "alphabetic"));
      let ln = g + 40,
        dr = !0;
      return (
        u.forEach((Dt) => {
          if (!Dt.trim()) {
            ln += 26;
            return;
          }
          (dr
            ? ((x.font =
                '700 62px "SF Arabic", "Segoe UI", Tahoma, "Noto Naskh Arabic", sans-serif'),
              (x.fillStyle = "#2b2320"),
              (dr = !1))
            : ((x.font =
                '400 56px "SF Arabic", "Segoe UI", Tahoma, "Noto Naskh Arabic", sans-serif'),
              (x.fillStyle = "#3a2f2a")),
            x.fillText(Dt, m - g, ln),
            (ln += k));
        }),
        P.toDataURL("image/png")
      );
    }
    (0, C.useEffect)(() => {
      try {
        let u = window.localStorage.getItem("shortages.v2"),
          m = window.localStorage.getItem("shortages.stock.v1");
        (u && u !== "null" && JSON.parse(u),
          m && m !== "null" && JSON.parse(m));
      } catch (x) {
        setDataBroken(!0);
      }
    }, []);
    (0, C.useEffect)(() => {
      if (n.ready !== !0) return;
      try {
        let u = new Date().toDateString(),
          m = snaps && snaps[0];
        let hasData = (Array.isArray(U) && U.length > 0) || (Array.isArray(St) && St.length > 0);
        if (!hasData) return;
        let mHas = m && ((Array.isArray(m.items) && m.items.length > 0) || (Array.isArray(m.stock) && m.stock.length > 0));
        if (m && mHas && new Date(m.at).toDateString() === u) return;
        setSnaps(
          [{ at: Date.now(), items: U, stock: St }].concat(snaps || []).slice(0, 7),
        );
      } catch (x) {}
    }, [U, St, snaps, n.ready]);
    (0, C.useEffect)(() => {
      if (!scanOn) return;
      runScan();
      return () => {
        stopScan();
      };
    }, [scanOn]);
    (0, C.useEffect)(() => {
      window.__shscan = (x) => handleScan(String(x));
      return () => {
        delete window.__shscan;
      };
    });
    (0, C.useEffect)(() => {
      let el = document.createElement("input");
      ((el.type = "file"),
        (el.id = "sh-imp"),
        (el.accept =
          ".xls,.xlsx,.csv,application/vnd.ms-excel,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),
        (el.style.display = "none"),
        el.addEventListener("change", () => {
          let f = el.files && el.files[0];
          (f && setImpFile(f), (el.value = ""));
        }),
        document.body.appendChild(el),
        (impInput.current = el));
      return () => {
        (el.remove(), (impInput.current = null));
      };
    }, []);
    (0, C.useEffect)(() => {
      impFile && impRead(impFile);
    }, [impFile]);
    (0, C.useEffect)(() => {
      if (n.ready !== !0 || seedRun.current) return;
      seedRun.current = !0;
      if ((Array.isArray(St) ? St : []).length > 0) return;
      let flag = "";
      try {
        flag = window.localStorage.getItem("shortages.seed.v1") || "";
      } catch (e) {}
      window.setTimeout(async () => {
        try {
          let res = await fetch("stock-seed.json", { cache: "no-store" });
          if (!res || !res.ok) return;
          let data = await res.json(),
            ver = String(data.seed_version || "1");
          if (flag === ver) return;
          let items = Array.isArray(data.items) ? data.items : [];
          if (!items.length) return;
          let now = Date.now(),
            next = items
              .map((x) => ({
                id: Cn(),
                name: String((x && x.name) || "").replace(/\s+/g, " ").trim(),
                have: Math.max(0, Math.round(Number(x && x.have) || 0)),
                at: now,
                price: typeof (x && x.price) == "number" ? x.price : null,
              }))
              .filter((x) => x.name);
          if (!next.length) return;
          (setSnaps(
            [{ at: now, items: U, stock: St, note: "\u0627\u0644\u0645\u062e\u0632\u0648\u0646 \u0627\u0644\u0623\u0635\u0644\u064a" }]
              .concat(snaps || [])
              .slice(0, 7),
          ),
            setSt(next),
            setSeedNote(`\u0627\u062a\u062d\u0645\u0644 \u0627\u0644\u0645\u062e\u0632\u0648\u0646: ${next.length} \u0635\u0646\u0641`),
            Pt({ text: `\u0627\u062a\u062d\u0645\u0644 \u0627\u0644\u0645\u062e\u0632\u0648\u0646: ${next.length} \u0635\u0646\u0641` }));
          try {
            window.localStorage.setItem("shortages.seed.v1", ver);
          } catch (e) {}
        } catch (e) {}
      }, 60);
    }, [n.ready, St]);
    let um = [
        { key: "all", label: "الكل", count: Lt.all },
        { key: "needed", label: "مطلوب", count: Lt.needed, badge: Xp },
        { key: "ordered", label: "اتطلب", count: Lt.ordered },
        { key: "log", label: "السجل" },
      ],
      va =
        o === "log"
          ? rt.length === 0
            ? "لسه مفيش حاجة وصلت. أول ما تعلّم صنف \xABوصل\xBB هيتسجل هنا بتاريخه."
            : "مفيش حاجة بالاسم ده."
          : j.length === 0
            ? "اللستة فاضية. اضغط \xABضيف\xBB واكتب اسم أول صنف ناقص."
            : We === "needed"
              ? "مفيش حاجة مطلوبة دلوقتي."
              : "مفيش حاجة في الطريق دلوقتي.";
    return (0, a.jsx)(op, {
      dir: "rtl",
      lang: "ar",
      children: (0, a.jsxs)("div", {
        className: "app",
        children: [
          (0, a.jsxs)("header", {
            className: "bar",
            children: [
              (0, a.jsxs)("div", {
                className: "bar-text",
                children: [
                  (0, a.jsx)("h1", {
                    className: "bar-title",
                    children: "صيدلية صالح الجديدة",
                  }),
                  (0, a.jsx)("p", {
                    className: "bar-sub",
                    children:
                      screen === "stock"
                        ? `المخزون \xB7 ${stockArr.length ? `${stockArr.length} صنف` : "فاضي"}`
                        : screen === "sell"
                          ? `بيع \xB7 النهارده ${sellToday.count} عملية \xB7 ${sellToday.total} ج`
                          : `النواقص \xB7 ${Ap}`,
                  }),
                ],
              }),
              (0, a.jsxs)("div", {
                className: "bar-actions",
                children: [
                  (0, a.jsx)("button", {
                    type: "button",
                    className: "icon-btn",
                    "aria-label": "خيارات أكتر",
                    onClick: Bp,
                    children: "⋯",
                  }),
                  screen !== "sell" &&
                    (0, a.jsxs)("button", {
                      type: "button",
                      className: "add-btn",
                    onClick:
                      screen === "stock"
                        ? () => {
                            (setStockErr(""), setStockBarcode(""), setStockOpen(!0));
                          }
                        : fa,
                    children: [
                      (0, a.jsx)("span", {
                        className: "add-plus",
                        "aria-hidden": "true",
                        children: "+",
                      }),
                      " ضيف",
                    ],
                  }),
                ],
              }),
            ],
          }),
          screen === "short" &&
          (0, a.jsx)("nav", {
            className: "tabbar",
            role: "tablist",
            "aria-label": "أقسام النواقص",
            children: um.map((u) => {
              let m =
                u.key === "log"
                  ? o === "log" || o === "archive"
                  : o === "list" && We === u.key;
              return (0, a.jsxs)(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": m,
                  className: m ? "tab tab-on" : "tab",
                  onClick: () => {
                    if (u.key === "log") {
                      (i("log"), c(""));
                      return;
                    }
                    (i("list"), en(u.key));
                  },
                  children: [
                    (0, a.jsx)("span", {
                      className: "tab-label",
                      children: u.label,
                    }),
                    typeof u.count == "number" && u.count > 0
                      ? (0, a.jsx)("span", {
                          className: "tab-count",
                          children: u.count,
                        })
                      : null,
                    typeof u.badge == "number" && u.badge > 0
                      ? (0, a.jsx)("span", {
                          className: "tab-badge",
                          "aria-label": `${u.badge} مستعجل أو متأخر`,
                          children: u.badge,
                        })
                      : null,
                  ],
                },
                u.key,
              );
            }),
          }),
          screen === "short" &&
          (0, a.jsxs)("div", {
            className: "sections",
            role: "tablist",
            "aria-label": "نوع النواقص",
            children: [
              (0, a.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": d === "meds",
                className:
                  d === "meds" ? "section-btn section-on" : "section-btn",
                onClick: () => {
                  (h("meds"), i("list"), en("all"));
                },
                children: "الأدوية",
              }),
              (0, a.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": d === "acc",
                className:
                  d === "acc" ? "section-btn section-on" : "section-btn",
                onClick: () => {
                  (h("acc"), i("list"), en("all"));
                },
                children: "اكسسوارات",
              }),
            ],
          }),
          screen === "short" &&
            o === "list" &&
            cntItem &&
            !cntOn &&
            (0, a.jsxs)("div", {
              className: "resume-bar",
              children: [
                (0, a.jsx)("button", {
                  type: "button",
                  className: "resume-btn",
                  onClick: () => setCntOn(!0),
                  children: `كمّل العدّ · ${cntFrom + 1} من ${cntQueue.length}`,
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: cntAskDel ? "resume-x resume-x-ask" : "resume-x",
                  "aria-label": "امسح العدّ",
                  onClick: () => {
                    cntAskDel ? (setCnt(null), setCntAskDel(!1)) : setCntAskDel(!0);
                  },
                  children: cntAskDel ? "متأكد؟" : "×",
                }),
              ],
            }),
          screen === "short" &&
            o === "list" &&
            neededArr.length > 0 &&
            (0, a.jsx)("div", {
              className: "order-bar",
              children: (0, a.jsx)("button", {
                type: "button",
                className: "order-btn",
                onClick: openOrder,
                children: `طلب من الشركة · ${neededArr.length} صنف`,
              }),
            }),
          !Pp &&
            (0, a.jsx)("p", {
              className: "offline-note",
              children:
                "مفيش نت دلوقتي — التطبيق شغال واللي بتكتبه بيتحفظ على الموبايل.",
            }),
          screen === "stock"
            ? (0, a.jsxs)("main", {
                className: "main",
                children: [
                  stockArr.length > 0 &&
                    (0, a.jsxs)("div", {
                      className: "stock-tools",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "search-row",
                          children: [
                            (0, a.jsx)("input", {
                              type: "search",
                              className: "search-input",
                              value: stockQ,
                              placeholder: "دوّر على صنف",
                              "aria-label": "بحث في المخزون",
                              autoComplete: "off",
                              onChange: (m) => setStockQ(m.target.value),
                            }),
                            (0, a.jsx)("button", {
                              type: "button",
                              className: "scan-btn",
                              onClick: () => openScan("stock"),
                              children: "باركود",
                            }),
                          ],
                        }),
                        seedNote
                          ? (0, a.jsx)("p", {
                              className: "hint seed-note",
                              children: seedNote,
                            })
                          : null,
                        (0, a.jsxs)("p", {
                          className: "stock-sum",
                          children: [
                            `${stockArr.length} صنف`,
                            " · ",
                            `${stockZero} صفر`,
                            " · ",
                            `القيمة ${fprice(stockValue)} ج.م`,
                          ],
                        }),
                      ],
                    }),
                  stockArr.length === 0
                    ? (0, a.jsxs)("div", {
                        className: "empty",
                        children: [
                          (0, a.jsx)("p", {
                            className: "empty-title",
                            children:
                              "اضغط «ضيف» واكتب اللي عندك، أو قوله بالصوت.",
                          }),
                          (0, a.jsxs)("div", {
                            className: "empty-actions",
                            children: [
                              (0, a.jsx)("button", {
                                type: "button",
                                className: "empty-btn",
                                onClick: () => {
                                  (setStockErr(""),
                                    setStockBarcode(""),
                                    setStockOpen(!0));
                                },
                                children: "ضيف صنف",
                              }),
                              (0, a.jsx)("button", {
                                type: "button",
                                className: "scan-btn",
                                onClick: () => openScan("stock"),
                                children: "باركود",
                              }),
                            ],
                          }),
                        ],
                      })
                    : stockShown.length === 0
                      ? (0, a.jsxs)("div", {
                          className: "empty",
                          children: [
                            (0, a.jsx)("p", {
                              className: "empty-title",
                              children: "مفيش صنف بالاسم ده.",
                            }),
                            (0, a.jsx)("button", {
                              type: "button",
                              className: "empty-btn",
                              onClick: () => setStockQ(""),
                              children: "امسح البحث",
                            }),
                          ],
                        })
                      : (0, a.jsx)("ul", {
                        className: "list",
                        children: stockShown.map((m) =>
                            (0, a.jsxs)(
                              "li",
                              {
                                className: "row",
                                children: [
                                  (0, a.jsxs)("button", {
                                    type: "button",
                                    className: "row-body row-body-btn",
                                    "aria-label": `تعديل ${m.name}`,
                                    onClick: () => openEdit(m),
                                    children: [
                                      (0, a.jsxs)("span", {
                                        className: "row-name",
                                        children: [
                                          (0, a.jsx)("span", {
                                            className: "row-title",
                                            children: m.name,
                                          }),
                                          typeof m.price == "number"
                                            ? (0, a.jsx)("span", {
                                                className: "row-price",
                                                children: `${fprice(m.price)} ج.م`,
                                              })
                                            : null,
                                        ],
                                      }),
                                      (0, a.jsx)("span", {
                                        className: "row-meta",
                                        children: `آخر تحديث ${fp(m.at)}`,
                                      }),
                                    ],
                                  }),
                                  (0, a.jsx)("button", {
                                    type: "button",
                                    className:
                                      (Number(m.have) || 0) <= 0
                                        ? "stock-num stock-num-low"
                                        : "stock-num",
                                    "aria-label": `تعديل ${m.name}`,
                                    onClick: () => openEdit(m),
                                    children: String(Number(m.have) || 0),
                                  }),
                                ],
                              },
                              m.id,
                            ),
                          ),
                      }),
                ],
              })
            : screen === "short" ? (0, a.jsxs)("main", {
            className: "content",
            children: [
              o === "list" &&
                ma.length > 0 &&
                (0, a.jsx)("div", {
                  className: "quick",
                  role: "group",
                  "aria-label": "أصناف بتتكرر",
                  children: ma.map((u) =>
                    (0, a.jsxs)(
                      "button",
                      {
                        type: "button",
                        className: "quick-chip",
                        onClick: () => qp(u.name),
                        children: [
                          (0, a.jsx)("span", {
                            className: "quick-plus",
                            "aria-hidden": "true",
                            children: "+",
                          }),
                          u.name,
                        ],
                      },
                      u.name,
                    ),
                  ),
                }),
              o === "list" &&
                j.length >= 3 &&
                (0, a.jsx)("input", {
                  className: "search",
                  value: Ko,
                  onChange: (u) => wp(u.target.value),
                  placeholder: "دوّر على اسم الصنف",
                  "aria-label": "دوّر على اسم الصنف",
                  autoComplete: "off",
                }),
              o === "list" &&
                tt &&
                (0, a.jsxs)("div", {
                  className: "bulk-bar",
                  children: [
                    (0, a.jsx)("button", {
                      type: "button",
                      className: "bulk-primary",
                      disabled: !nn.length,
                      onClick: Fp,
                      children: nn.length
                        ? `تم التوريد (${nn.length})`
                        : "اختار أصناف",
                    }),
                    (0, a.jsx)("button", {
                      type: "button",
                      className: "bulk-ghost",
                      onClick: () => {
                        (oi(!1), sl([]));
                      },
                      children: "إلغاء",
                    }),
                  ],
                }),
              o === "log" &&
                (0, a.jsxs)("div", {
                  className: "sum",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "sum-grid",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "sum-cell",
                          children: [
                            (0, a.jsx)("span", {
                              className: "sum-num",
                              children: pt.needed,
                            }),
                            (0, a.jsx)("span", {
                              className: "sum-label",
                              children: "ناقص دلوقتي",
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className: "sum-cell",
                          children: [
                            (0, a.jsx)("span", {
                              className: "sum-num",
                              children: pt.monthCount,
                            }),
                            (0, a.jsx)("span", {
                              className: "sum-label",
                              children: "وصل الشهر ده",
                            }),
                          ],
                        }),
                      ],
                    }),
                    pt.top.length > 0 &&
                      (0, a.jsxs)("div", {
                        className: "sum-top",
                        children: [
                          (0, a.jsx)("p", {
                            className: "sum-title",
                            children: "أكتر أصناف بتتكرر",
                          }),
                          (0, a.jsx)("div", {
                            className: "sum-chips",
                            children: pt.top.map((u) =>
                              (0, a.jsxs)(
                                "span",
                                {
                                  className: "sum-chip",
                                  children: [
                                    u.name,
                                    (0, a.jsx)("b", {
                                      children: `\xD7${u.count}`,
                                    }),
                                  ],
                                },
                                u.name,
                              ),
                            ),
                          }),
                        ],
                      }),
                    pt.monthly.length > 0 &&
                      (0, a.jsxs)("div", {
                        className: "sum-monthly",
                        children: [
                          (0, a.jsxs)("button", {
                            type: "button",
                            className: "sum-monthly-head",
                            "aria-expanded": ri,
                            onClick: () => Np((u) => !u),
                            children: [
                              (0, a.jsx)("span", {
                                className: "sum-title",
                                children: "بيخلص كل شهر",
                              }),
                              pt.monthly.length > 3 &&
                                (0, a.jsx)("span", {
                                  className: "sum-more",
                                  children: ri
                                    ? "أقل"
                                    : `شوف الكل (${pt.monthly.length})`,
                                }),
                            ],
                          }),
                          (0, a.jsx)("div", {
                            className: "sum-chips",
                            children: (ri
                              ? pt.monthly
                              : pt.monthly.slice(0, 3)
                            ).map((u) =>
                              (0, a.jsx)(
                                "span",
                                { className: "sum-chip", children: u.name },
                                u.name,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ha.length > 0 &&
                      (0, a.jsxs)("div", {
                        className: "sum-chronic",
                        children: [
                          (0, a.jsx)("p", {
                            className: "sum-title",
                            children: "أصناف بتخلص كل شوية",
                          }),
                          (0, a.jsx)("div", {
                            className: "sum-chips",
                            children: ha.map((u) =>
                              (0, a.jsxs)(
                                "span",
                                {
                                  className: "sum-chip",
                                  children: [
                                    u.name,
                                    (0, a.jsx)("b", {
                                      children: `${u.count}\xD7`,
                                    }),
                                  ],
                                },
                                u.name,
                              ),
                            ),
                          }),
                        ],
                      }),
                    pi.slow.length > 0 &&
                      (0, a.jsxs)("div", {
                        className: "sum-supply",
                        children: [
                          (0, a.jsxs)("div", {
                            className: "sum-supply-head",
                            children: [
                              (0, a.jsx)("span", {
                                className: "sum-title",
                                children: "مدة التوريد",
                              }),
                              (0, a.jsx)("span", {
                                className: "sum-more",
                                children: `المتوسط ${pi.avg} يوم`,
                              }),
                            ],
                          }),
                          (0, a.jsx)("div", {
                            className: "sum-chips",
                            children: pi.slow.map((u) =>
                              (0, a.jsxs)(
                                "span",
                                {
                                  className: "sum-chip",
                                  children: [
                                    u.name,
                                    (0, a.jsx)("b", {
                                      children: `${u.days} يوم`,
                                    }),
                                  ],
                                },
                                u.name,
                              ),
                            ),
                          }),
                        ],
                      }),
                    (0, a.jsx)("button", {
                      type: "button",
                      className: "archive-link",
                      onClick: () => {
                        (i("archive"), li(null));
                      },
                      children: "الأرشيف",
                    }),
                  ],
                }),
              o === "list" &&
                j.length > 0 &&
                (0, a.jsxs)("div", {
                  className: "peek",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "peek-stats",
                      children: [
                        (0, a.jsxs)("span", {
                          className: "peek-stat",
                          children: [
                            (0, a.jsx)("b", { children: cr.length }),
                            " مطلوب",
                          ],
                        }),
                        (0, a.jsxs)("span", {
                          className:
                            na > 0 ? "peek-stat peek-urgent" : "peek-stat",
                          children: [
                            (0, a.jsx)("b", { children: na }),
                            " مستعجل",
                          ],
                        }),
                      ],
                    }),
                    di
                      ? (0, a.jsxs)("p", {
                          className: "peek-old",
                          children: [
                            "أقدم واحد مستني: ",
                            (0, a.jsx)("b", { children: di.name }),
                            " \xB7 ",
                            fp(di.at),
                          ],
                        })
                      : null,
                  ],
                }),
              o === "log" &&
                rt.length >= 4 &&
                (0, a.jsx)("input", {
                  className: "search",
                  value: s,
                  onChange: (u) => c(u.target.value),
                  placeholder: "دوّر في السجل",
                  "aria-label": "دوّر في السجل",
                  autoComplete: "off",
                }),
              o === "archive"
                ? (0, a.jsxs)("div", {
                    className: "archive",
                    children: [
                      (0, a.jsx)("button", {
                        type: "button",
                        className: "archive-back",
                        onClick: () => i("log"),
                        children: "رجوع للسجل",
                      }),
                      gl.length === 0
                        ? (0, a.jsx)("div", {
                            className: "empty",
                            children: (0, a.jsx)("p", {
                              className: "empty-title",
                              children: "لسه مفيش حاجة وصلت، فمفيش أرشيف.",
                            }),
                          })
                        : gl.map((u, m) =>
                            (0, a.jsxs)(
                              "section",
                              {
                                className: "archive-month",
                                children: [
                                  (0, a.jsxs)("button", {
                                    type: "button",
                                    className: "archive-head",
                                    "aria-expanded": ga(u.key, m),
                                    onClick: () => Gp(u.key),
                                    children: [
                                      (0, a.jsx)("span", {
                                        className: "archive-label",
                                        children: u.label,
                                      }),
                                      (0, a.jsx)("span", {
                                        className: "sum-more",
                                        children: `${u.items.length} صنف`,
                                      }),
                                    ],
                                  }),
                                  ga(u.key, m) &&
                                    (0, a.jsx)("ul", {
                                      className: "archive-items",
                                      children: u.items.map((g, k) =>
                                        (0, a.jsxs)(
                                          "li",
                                          {
                                            className: "archive-item",
                                            children: [
                                              (0, a.jsx)("span", {
                                                className: "archive-name",
                                                children: g.name,
                                              }),
                                              (0, a.jsx)("span", {
                                                className: "archive-date",
                                                children: Vo(g.at),
                                              }),
                                            ],
                                          },
                                          `${g.name}-${k}`,
                                        ),
                                      ),
                                    }),
                                ],
                              },
                              u.key,
                            ),
                          ),
                    ],
                  })
                : o === "log"
                  ? la.length === 0
                    ? (0, a.jsx)("div", {
                        className: "empty",
                        children: (0, a.jsx)("p", {
                          className: "empty-title",
                          children: va,
                        }),
                      })
                    : (0, a.jsx)("ul", {
                        className: "list",
                        children: la.map((u) =>
                          (0, a.jsxs)(
                            "li",
                            {
                              className: "row row-log",
                              children: [
                                (0, a.jsxs)("div", {
                                  className: "row-body",
                                  children: [
                                    (0, a.jsx)("span", {
                                      className: "row-name",
                                      children: u.name,
                                    }),
                                    (0, a.jsxs)("span", {
                                      className: "row-meta",
                                      children: [
                                        "آخر مرة ",
                                        Vo(u.last),
                                        u.count > 1
                                          ? ` \xB7 ${u.count} مرات`
                                          : "",
                                      ],
                                    }),
                                  ],
                                }),
                                (0, a.jsx)("button", {
                                  type: "button",
                                  className: "more",
                                  "aria-label": `خيارات ${u.name}`,
                                  onClick: () => Qp(u.name),
                                  children: "⋯",
                                }),
                              ],
                            },
                            u.name,
                          ),
                        ),
                      })
                  : ci.length === 0
                    ? (0, a.jsxs)("div", {
                        className: "empty",
                        children: [
                          (0, a.jsx)("p", {
                            className: "empty-title",
                            children: va,
                          }),
                          j.length === 0 &&
                            (0, a.jsxs)("div", {
                              className: "empty-actions",
                              children: [
                                (0, a.jsx)("button", {
                                  type: "button",
                                  className: "empty-btn",
                                  onClick: fa,
                                  children: "ضيف صنف",
                                }),
                                (0, a.jsx)("button", {
                                  type: "button",
                                  className: "scan-btn",
                                  onClick: () => openScan("short"),
                                  children: "باركود",
                                }),
                              ],
                            }),
                        ],
                      })
                    : (0, a.jsxs)("ul", {
                        className: "list",
                        children: [
                          ci.map((u, m) => {
                            let g = nn.includes(u.id),
                              k = pa.get(u.name.trim().toLowerCase());
                            return (0, a.jsxs)(
                              C.default.Fragment,
                              {
                                children: [
                                  zt && zt.index === m ? da : null,
                                  (0, a.jsxs)("li", {
                                    className: `row${u.urgent ? " row-urgent" : ""}${il(u) ? " row-aged" : ""}${isLateOrder(u) ? " row-late" : ""}${tt ? " row-select" : ""}${g ? " row-checked" : ""}`,
                                    onClick: tt ? () => sa(u.id) : void 0,
                                    role: tt ? "checkbox" : void 0,
                                    "aria-checked": tt ? g : void 0,
                                    tabIndex: tt ? 0 : void 0,
                                    onKeyDown: tt
                                      ? (P) => {
                                          (P.key === "Enter" ||
                                            P.key === " ") &&
                                            (P.preventDefault(), sa(u.id));
                                        }
                                      : void 0,
                                    children: [
                                      tt &&
                                        (0, a.jsx)("span", {
                                          className: g
                                            ? "check check-on"
                                            : "check",
                                          "aria-hidden": "true",
                                          children: g
                                            ? (0, a.jsx)("svg", {
                                                viewBox: "0 0 24 24",
                                                children: (0, a.jsx)("path", {
                                                  d: "M9.6 17.2l-4.7-4.7 1.6-1.6 3.1 3.1 7.6-7.6 1.6 1.6z",
                                                }),
                                              })
                                            : null,
                                        }),
                                      (0, a.jsxs)("div", {
                                        className: "row-body",
                                        children: [
                                          (0, a.jsxs)("span", {
                                            className: "row-name",
                                            children: [
                                              u.urgent &&
                                                (0, a.jsx)("svg", {
                                                  className: "star",
                                                  viewBox: "0 0 24 24",
                                                  "aria-label": "مستعجل",
                                                  role: "img",
                                                  children: (0, a.jsx)("path", {
                                                    d: "M12 2.8l2.85 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.65 6.25 20.7l1.1-6.45-4.7-4.6 6.5-.95z",
                                                  }),
                                                }),
                                              (0, a.jsx)("span", {
                                                className: "row-title",
                                                children: u.name,
                                              }),
                                              u.alt
                                                ? (0, a.jsxs)("span", {
                                                    className: "row-alt",
                                                    children: ["بديل: ", u.alt],
                                                  })
                                                : null,
                                            ],
                                          }),
                                          (0, a.jsxs)("span", {
                                            className: "row-meta",
                                            children: [
                                              u.note
                                                ? (0, a.jsx)("span", {
                                                    className: "row-note",
                                                    children: u.note,
                                                  })
                                                : null,
                                              (0, a.jsx)("span", {
                                                children:
                                                  u.state === "ordered" &&
                                                  u.orderedAt > 0
                                                    ? orderAgeLabel(u)
                                                    : fp(u.at),
                                              }),
                                              isLateOrder(u) &&
                                                (0, a.jsx)("span", {
                                                  className: "late",
                                                  children: `متأخر ${orderAge(u)} يوم`,
                                                }),
                                              En(u) > 1 &&
                                                (0, a.jsx)("span", {
                                                  className: "qty-chip",
                                                  children: `\xD7 ${En(u)}`,
                                                }),
                                              il(u) &&
                                                (0, a.jsxs)("span", {
                                                  className: "late",
                                                  children: [
                                                    "متأخر ",
                                                    Vg(u.at),
                                                    " يوم",
                                                  ],
                                                }),
                                            ],
                                          }),
                                          k
                                            ? (0, a.jsx)("span", {
                                                className: "row-history",
                                                children: `اتوفر آخر مرة ${Vo(k.last)} \xB7 ناقص ${k.count === 1 ? "مرة واحدة" : `${k.count} مرات`}`,
                                              })
                                            : null,
                                        ],
                                      }),
                                      !tt &&
                                        (0, a.jsx)("button", {
                                          type: "button",
                                          className:
                                            haveOf(u.name) === 0
                                              ? "have-chip have-low"
                                              : "have-chip",
                                          "aria-label": `اللي عندي: ${u.name}`,
                                          onClick: (P) => {
                                            (P.stopPropagation(), openHave(u));
                                          },
                                          children:
                                            typeof haveOf(u.name) == "number"
                                              ? `عندي ${haveOf(u.name)}`
                                              : "عندي —",
                                        }),
                                      !tt &&
                                        (0, a.jsx)("button", {
                                          type: "button",
                                          className: "pill",
                                          onClick: () => ca(u),
                                          children: cp[u.state],
                                        }),
                                      !tt &&
                                        (0, a.jsx)("button", {
                                          type: "button",
                                          className: "more",
                                          "aria-label": `خيارات ${u.name}`,
                                          onClick: () => Vp(u),
                                          children: "⋯",
                                        }),
                                    ],
                                  }),
                                ],
                              },
                              u.id,
                            );
                          }),
                          zt && zt.index >= ci.length ? da : null,
                        ],
                      }),
            ],
          })
            : null,

          screen === "sell" &&
            (0, a.jsxs)("main", {
              className: "sell",
              children: [
                (0, a.jsxs)("div", {
                  className: "sell-search",
                  children: [
                    (0, a.jsx)("input", {
                      className: "sheet-input",
                      value: sellQ,
                      placeholder: "دوّر على صنف تبيعه",
                      "aria-label": "بحث في المخزون للبيع",
                      autoComplete: "off",
                      onChange: (u) => setSellQ(u.target.value),
                    }),
                    (0, a.jsx)("button", {
                      type: "button",
                      className: "scan-btn",
                      onClick: () => openScan("sell"),
                      children: "باركود",
                    }),
                  ],
                }),
                (0, a.jsxs)("p", {
                  className: "hint sell-today",
                  children: [
                    `النهارده: ${sellToday.count} عملية \xB7 ${sellToday.total} ج`,
                    (0, a.jsx)("button", {
                      type: "button",
                      className: "link-btn",
                      onClick: () => setCashOpen(!0),
                      children: "الخزنة",
                    }),
                  ],
                }),
                sellRows.length
                  ? (0, a.jsx)("ul", {
                      className: "list",
                      children: sellRows.map((u) =>
                        (0, a.jsxs)(
                          "li",
                          {
                            className: "row",
                            children: [
                              (0, a.jsxs)("button", {
                                type: "button",
                                className: "row-body row-body-btn",
                                onClick: () => addToCart(u),
                                children: [
                                  (0, a.jsx)("span", {
                                    className: "row-name",
                                    children: (0, a.jsx)("span", {
                                      className: "row-title",
                                      children: u.name,
                                    }),
                                  }),
                                  (0, a.jsxs)("span", {
                                    className: "row-meta",
                                    children: [
                                      sLabel(u),
                                      " \xB7 ",
                                      `${sRound2(Number(u.price) || 0)} ج`,
                                    ],
                                  }),
                                ],
                              }),
                              (0, a.jsx)("button", {
                                type: "button",
                                className: "pill",
                                onClick: () => addToCart(u),
                                children: "ضيف",
                              }),
                            ],
                          },
                          u.id,
                        ),
                      ),
                    })
                  : sellQ.trim()
                    ? (0, a.jsxs)("div", {
                      className: "empty",
                      children: [
                        (0, a.jsx)("p", {
                          className: "empty-title",
                          children: "مفيش صنف بالاسم ده.",
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "empty-btn",
                          onClick: () => setSellQ(""),
                          children: "امسح البحث",
                        }),
                      ],
                    })
                    : null,
              ],
            }),
          screen === "sell" &&
            cart.length > 0 &&
            (0, a.jsxs)("div", {
              className: "cart-bar",
              children: [
                (0, a.jsxs)("button", {
                  type: "button",
                  className: "cart-open",
                  onClick: () => setCartOpen(!0),
                  children: [
                    (0, a.jsxs)("span", {
                      className: "cart-count",
                      children: [
                        cart.length,
                        cart.length === 1 ? " صنف" : " أصناف",
                      ],
                    }),
                    (0, a.jsxs)("span", {
                      className: "cart-total",
                      children: [cartTotal, " ج"],
                    }),
                  ],
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "cart-go",
                  onClick: () => commitSale(!1),
                  children: "اتبيع",
                }),
              ],
            }),
          screen === "sell" &&
            saleOk &&
            (0, a.jsxs)("div", {
              className: "sale-strip",
              role: "status",
              children: [
                (0, a.jsxs)("span", {
                  className: "sale-strip-text",
                  children: [
                    "اتبيع ",
                    saleOk.count,
                    saleOk.count === 1 ? " صنف" : " أصناف",
                    ` \xB7 ${saleOk.total} ج`,
                  ],
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sale-strip-undo",
                  onClick: () => undoSale(saleOk.id),
                  children: "رجّع",
                }),
              ],
            }),
          cartOpen &&
            (0, a.jsx)("div", {
              className: "scrim",
              onClick: () => setCartOpen(!1),
              "aria-hidden": "true",
            }),
          cartOpen &&
            (0, a.jsxs)("section", {
              className: "sheet sheet-cart",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "البيع",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "البيع",
                }),
                cart.length === 0
                  ? (0, a.jsx)("p", {
                      className: "hint",
                      children: "مفيش حاجة في البيع.",
                    })
                  : null,
                (0, a.jsx)("div", {
                  className: "cart-lines",
                  children: cart.map((u, m) =>
                  (0, a.jsxs)(
                    "div",
                    {
                      className: "sale-line",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "sale-line-head",
                          children: [
                            (0, a.jsx)("span", {
                              className: "row-title",
                              children: u.name,
                            }),
                            (0, a.jsx)("button", {
                              type: "button",
                              className: "link-btn sale-remove",
                              onClick: () => removeLine(m),
                              children: "شيل",
                            }),
                          ],
                        }),
                        u.pack > 1
                          ? (0, a.jsxs)("div", {
                              className: "chips chips-inline",
                              children: [
                                (0, a.jsx)("button", {
                                  type: "button",
                                  className:
                                    u.unit === "pack" ? "chip chip-on" : "chip",
                                  onClick: () => setLineUnit(m, "pack"),
                                  children: "علبة",
                                }),
                                (0, a.jsx)("button", {
                                  type: "button",
                                  className:
                                    u.unit === "strip" ? "chip chip-on" : "chip",
                                  onClick: () => setLineUnit(m, "strip"),
                                  children: "شريط",
                                }),
                              ],
                            })
                          : null,
                        (0, a.jsxs)("div", {
                          className: "qty-row",
                          children: [
                            (0, a.jsx)("span", {
                              className: "qty-label",
                              children:
                                u.unit === "strip" ? "كام شريط" : "كام علبة",
                            }),
                            (0, a.jsxs)("div", {
                              className: "qty-stepper",
                              children: [
                                (0, a.jsx)("button", {
                                  type: "button",
                                  className: "qty-btn",
                                  "aria-label": "قلل الكمية",
                                  onClick: () => setLineQty(m, u.qty - 1),
                                  children: "−",
                                }),
                                (0, a.jsx)("span", {
                                  className: "qty-value",
                                  children: u.qty,
                                }),
                                (0, a.jsx)("button", {
                                  type: "button",
                                  className: "qty-btn",
                                  "aria-label": "زود الكمية",
                                  onClick: () => setLineQty(m, u.qty + 1),
                                  children: "+",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className: "qty-row",
                          children: [
                            (0, a.jsx)("span", {
                              className: "qty-label",
                              children:
                                u.unit === "strip" ? "سعر الشريط" : "سعر العلبة",
                            }),
                            (0, a.jsx)("input", {
                              className: "sheet-input sheet-input-sm sale-price",
                              value: u.priceText,
                              inputMode: "decimal",
                              "aria-label": "السعر",
                              autoComplete: "off",
                              onChange: (g) => setLinePrice(m, g.target.value),
                            }),
                          ],
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: u.keep ? "chip chip-on" : "chip",
                          onClick: () => toggleKeep(m),
                          children: "خلّي ده سعر الصنف من دلوقتي",
                        }),
                        (0, a.jsx)("p", {
                          className: "hint sale-keep-note",
                          children: u.keep
                            ? "السعر الجديد هيتحفظ للصنف."
                            : "السعر ده للبيع ده بس.",
                        }),
                        (0, a.jsxs)("p", {
                          className: "sale-line-total",
                          children: [sRound2(u.qty * u.price), " ج"],
                        }),
                      ],
                    },
                    u.key,
                  ),
                ),
                }),
                (0, a.jsxs)("p", {
                  className: "sale-total",
                  children: ["الإجمالي: ", cartTotal, " ج"],
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-primary",
                  onClick: () => commitSale(!1),
                  children: "اتبيع",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: () => setCartOpen(!1),
                  children: "رجوع",
                }),
              ],
            }),
          sellWarn &&
            (0, a.jsx)("div", {
              className: "scrim",
              onClick: () => setSellWarn(null),
              "aria-hidden": "true",
            }),
          sellWarn &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "الكمية",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: `عندك ${sellWarn.avail} بس`,
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: `\xAB${sellWarn.name}\xBB عايز تبيع ${sellWarn.want}، والمخزون فيه ${sellWarn.avail}.`,
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-primary",
                  onClick: () => {
                    let g = sellWarn;
                    (setSellWarn(null), commitSale(!0, g.key));
                  },
                  children: "بيع برضه",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: () => {
                    (setSellWarn(null), setCartOpen(!0));
                  },
                  children: "عدّل الكمية",
                }),
              ],
            }),
          cashOpen &&
            (0, a.jsx)("div", {
              className: "scrim",
              onClick: () => setCashOpen(!1),
              "aria-hidden": "true",
            }),
          cashOpen &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "الخزنة",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "الخزنة",
                }),
                (0, a.jsx)("p", {
                  className: "dup-text",
                  children: `النهارده \xB7 ${Vo(Date.now())}`,
                }),
                (0, a.jsxs)("p", {
                  className: "cash-head",
                  children: [
                    (0, a.jsx)("span", {
                      className: "cash-big",
                      children: `${sellToday.total} ج`,
                    }),
                    (0, a.jsx)("span", {
                      className: "hint",
                      children: `${sellToday.count} عملية`,
                    }),
                  ],
                }),
                (0, a.jsx)("div", {
                  className: "snap-list",
                  children: sellToday.list.map((u) =>
                    (0, a.jsxs)(
                      "div",
                      {
                        className: "sale-line",
                        children: [
                          (0, a.jsxs)("div", {
                            className: "sale-line-head",
                            children: [
                              (0, a.jsxs)("span", {
                                className: "row-title",
                                children: [
                                  sClock(u.at),
                                  ` \xB7 ${u.total} ج`,
                                  u.reversed ? " \xB7 مرتجع" : "",
                                ],
                              }),
                              u.reversed
                                ? null
                                : (0, a.jsx)("button", {
                                    type: "button",
                                    className: "link-btn sale-remove",
                                    onClick: () => setRevAsk(u),
                                    children: "رجّع",
                                  }),
                            ],
                          }),
                          (0, a.jsx)("p", {
                            className: "row-meta",
                            children: u.lines
                              .map(
                                (g) =>
                                  `${g.name} \xD7 ${g.qty} ${
                                    g.unit === "strip" ? "شريط" : "علبة"
                                  }`,
                              )
                              .join(" \xB7 "),
                          }),
                        ],
                      },
                      u.id,
                    ),
                  ),
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: `الإجمالي من البداية: ${sellAll.total} ج`,
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: () => setCashOpen(!1),
                  children: "إغلاق",
                }),
              ],
            }),
          revAsk &&
            (0, a.jsx)("div", {
              className: "scrim",
              onClick: () => setRevAsk(null),
              "aria-hidden": "true",
            }),
          revAsk &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "ترجيع بيع",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "ترجّع البيع ده؟",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: `هيرجع للصنف ويتشال ${revAsk.total} ج من الخزنة.`,
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-primary",
                  onClick: () => undoSale(revAsk.id),
                  children: "أيوه، رجّع",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: () => setRevAsk(null),
                  children: "لا، سيبه",
                }),
              ],
            }),
          (0, a.jsxs)("nav", {
            className: "bottom-nav",
            children: [
              (0, a.jsx)("button", {
                type: "button",
                className: screen === "short" ? "bn bn-on" : "bn",
                onClick: () => setScreen("short"),
                children: "النواقص",
              }),
              (0, a.jsx)("button", {
                type: "button",
                className: screen === "stock" ? "bn bn-on" : "bn",
                onClick: () => setScreen("stock"),
                children: "المخزون",
              }),
              (0, a.jsx)("button", {
                type: "button",
                className: screen === "sell" ? "bn bn-on" : "bn",
                onClick: () => setScreen("sell"),
                children: "بيع",
              }),
            ],
          }),
          scanOn &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "باركود",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "صوّر الباركود",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: "قرّب الكاميرا من الباركود وخليك ثابت لحظة.",
                }),
                (0, a.jsx)("video", {
                  ref: scanVideo,
                  className: "scan-video",
                  autoPlay: !0,
                  playsInline: !0,
                  muted: !0,
                }),
                scanErr
                  ? (0, a.jsx)("p", {
                      className: "hint hint-warn",
                      children: scanErr,
                    })
                  : null,
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: () => {
                    (stopScan(), setScanOn(!1));
                  },
                  children: "إقفال",
                }),
              ],
            }),
          cntOn &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "عدّ اللي عندك",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "عدّ اللي عندك",
                }),
                cntItem
                  ? (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)("p", {
                          className: "count-progress",
                          children: `${cntFrom + 1} من ${cntQueue.length}`,
                        }),
                        (0, a.jsxs)("div", {
                          className: "count-card",
                          children: [
                            (0, a.jsx)("span", {
                              className: "count-item-name",
                              children: cntItem.name,
                            }),
                            (0, a.jsx)("p", {
                              className: "field-label",
                              children: "عندك منه كام؟",
                            }),
                            (0, a.jsx)("input", {
                              className: "count-big",
                              value: cntVal,
                              inputMode: "numeric",
                              placeholder: "0",
                              "aria-label": "عندك منه كام",
                              autoComplete: "off",
                              onChange: (m) =>
                                setCntVal(numClean(m.target.value)),
                            }),
                          ],
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "scan-btn scan-wide",
                          onClick: () => openScan("count"),
                          children: "صوّر العلبة",
                        }),
                        scanOffer
                          ? (0, a.jsxs)("div", {
                              className: "scan-offer",
                              children: [
                                (0, a.jsx)("p", {
                                  className: "hint",
                                  children: `الباركود ده لـ ${scanOffer.name} ومش في النواقص.`,
                                }),
                                (0, a.jsx)("button", {
                                  type: "button",
                                  className: "sheet-primary",
                                  onClick: () => {
                                    let hv = haveOf(scanOffer.name);
                                    hv > 0
                                      ? setStockAsk({
                                          name: scanOffer.name,
                                          have: hv,
                                          where: "count",
                                        })
                                      : addScanOfferToCount(scanOffer.name);
                                  },
                                  children: "ضيفه للنواقص",
                                }),
                                (0, a.jsx)("button", {
                                  type: "button",
                                  className: "sheet-ghost",
                                  onClick: () => setScanOffer(null),
                                  children: "سيبه",
                                }),
                              ],
                            })
                          : null,
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "sheet-primary",
                          onClick: nextCnt,
                          children: "التالي",
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "sheet-ghost",
                          onClick: skipCnt,
                          children: "سيبها زي ما هي",
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "sheet-ghost",
                          onClick: () => setCntOn(!1),
                          children: "اقفل وكمّل بعدين",
                        }),
                      ],
                    })
                  : (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsxs)("div", {
                          className: "count-result",
                          children: [
                            (0, a.jsx)("p", {
                              className: "count-big-num",
                              children: String(cntStats.done),
                            }),
                            (0, a.jsx)("p", {
                              className: "hint",
                              children: "صنف عدّيتهم",
                            }),
                          ],
                        }),
                        (0, a.jsxs)("ul", {
                          className: "count-lines",
                          children: [
                            (0, a.jsx)("li", {
                              children: `${cntStats.avail} بقوا موجودين في المخزون`,
                            }),
                            (0, a.jsx)("li", {
                              children: `${cntGone} خرجوا من لستة النواقص`,
                            }),
                            (0, a.jsx)("li", {
                              children: `${cntStats.zero} لسه على الصفر`,
                            }),
                            (0, a.jsx)("li", {
                              children: `${cntStillShort} لسه ناقصين في اللستة`,
                            }),
                            cntStats.skip > 0
                              ? (0, a.jsx)("li", {
                                  children: `${cntStats.skip} سيبتهم زي ما هما`,
                                })
                              : null,
                          ],
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "sheet-primary",
                          onClick: closeCnt,
                          children: "تمام",
                        }),
                      ],
                    }),
              ],
            }),
          orderOpen &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "طلب من الشركة",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "طلب من الشركة",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: "شيل علامة أي صنف مش هتطلبه من الشركة دي.",
                }),
                (0, a.jsx)("ul", {
                  className: "order-list",
                  children: neededArr.map((m) => {
                    let on = orderSel.indexOf(m.id) >= 0;
                    return (0, a.jsx)(
                      "li",
                      {
                        children: (0, a.jsxs)("button", {
                          type: "button",
                          className: on ? "order-item order-on" : "order-item",
                          "aria-pressed": on,
                          onClick: () => toggleOrder(m.id),
                          children: [
                            (0, a.jsx)("span", {
                              className: on ? "check check-on" : "check",
                              "aria-hidden": "true",
                              children: on
                                ? (0, a.jsx)("svg", {
                                    viewBox: "0 0 24 24",
                                    children: (0, a.jsx)("path", {
                                      d: "M9.6 17.2l-4.7-4.7 1.6-1.6 3.1 3.1 7.6-7.6 1.6 1.6z",
                                    }),
                                  })
                                : null,
                            }),
                            (0, a.jsx)("span", {
                              className: "order-name",
                              children: m.name,
                            }),
                            (0, a.jsx)("span", {
                              className: "order-qty",
                              children: `× ${Math.max(1, Math.round(Number(m.qty) || 1))}`,
                            }),
                          ],
                        }),
                      },
                      m.id,
                    );
                  }),
                }),
                orderItems.length > 0
                  ? (0, a.jsx)("textarea", {
                      className: "sheet-textarea order-preview",
                      value: buildOrderText(),
                      readOnly: !0,
                      rows: 5,
                      "aria-label": "نص الطلب",
                    })
                  : (0, a.jsx)("p", {
                      className: "hint hint-warn",
                      children: "اختار صنف واحد على الأقل.",
                    }),
                orderItems.length > 0 &&
                  (0, a.jsx)("button", {
                    type: "button",
                    className: "sheet-primary",
                    onClick: sendOrder,
                    children: "ابعت على واتساب",
                  }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: () => setOrderOpen(!1),
                  children: "إلغاء",
                }),
              ],
            }),
          stockOpen &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "ضيف للمخزون",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "ضيف للمخزون",
                }),
                stockBarcode
                  ? (0, a.jsxs)("div", {
                      className: "bc-chip",
                      children: [
                        (0, a.jsx)("span", {
                          children: `باركود ${stockBarcode}`,
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "link-btn",
                          onClick: () => setStockBarcode(""),
                          children: "شيل",
                        }),
                      ],
                    })
                  : null,
                (0, a.jsx)("input", {
                  className: "sheet-input",
                  value: stockName,
                  placeholder: "اسم الصنف",
                  "aria-label": "اسم الصنف",
                  autoComplete: "off",
                  onChange: (m) => {
                    (setStockName(m.target.value), setStockErr(""));
                  },
                }),
                stockSug.length > 0 &&
                  (0, a.jsx)("div", {
                    className: "sug-list",
                    children: stockSug.map((m) =>
                      (0, a.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "sug",
                          onClick: () => setStockName(m),
                          children: m,
                        },
                        m,
                      ),
                    ),
                  }),
                (0, a.jsx)("button", {
                  type: "button",
                  className:
                    S === "listening"
                      ? "voice-btn voice-on"
                      : R
                        ? "voice-btn"
                        : "voice-btn voice-off",
                  onClick: () =>
                    S === "listening" ? oa() : startStockVoice(),
                  children:
                    S === "listening" ? "بسمعك… دوس خلاص" : "قوله بالصوت",
                }),
                (0, a.jsx)("input", {
                  className: "sheet-input num-input",
                  value: stockQty,
                  inputMode: "numeric",
                  placeholder: "الكمية",
                  "aria-label": "الكمية",
                  autoComplete: "off",
                  onChange: (m) =>
                    setStockQty(
                      m.target.value
                        .replace(/[\u0660-\u0669]/g, (g) =>
                          String("٠١٢٣٤٥٦٧٨٩".indexOf(g)),
                        )
                        .replace(/[^0-9]/g, ""),
                    ),
                }),
                (0, a.jsx)("p", {
                  className: "field-label",
                  children: "السعر (اختياري)",
                }),
                (0, a.jsx)("input", {
                  className: "sheet-input",
                  value: stockPrice,
                  inputMode: "decimal",
                  placeholder: "0",
                  "aria-label": "السعر",
                  autoComplete: "off",
                  onChange: (m) => {
                    (setStockPrice(numClean(m.target.value)), setStockErr(""));
                  },
                }),
                stockErr &&
                  (0, a.jsx)("p", {
                    className: "hint hint-warn",
                    children: stockErr,
                  }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "empty-btn save-wide",
                  onClick: saveStock,
                  children: "حفظ",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "link-btn cancel-wide",
                  onClick: () => {
                    (setStockOpen(!1), setStockErr(""));
                  },
                  children: "إلغاء",
                }),
              ],
            }),
          !!editId &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "تعديل الصنف",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "تعديل الصنف",
                }),
                (0, a.jsx)("input", {
                  className: "sheet-input",
                  value: editName,
                  placeholder: "اسم الصنف",
                  "aria-label": "اسم الصنف",
                  autoComplete: "off",
                  onChange: (m) => {
                    (setEditName(m.target.value), setEditErr(""));
                  },
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children:
                    editRow && editRow.barcode
                      ? `باركود ${editRow.barcode}`
                      : "مفيش باركود مربوط بالصنف ده.",
                }),
                (0, a.jsx)("p", {
                  className: "field-label",
                  children: "الكمية",
                }),
                (0, a.jsx)("input", {
                  className: "sheet-input num-input",
                  value: editQty,
                  inputMode: "numeric",
                  placeholder: "0",
                  "aria-label": "الكمية",
                  autoComplete: "off",
                  onChange: (m) => {
                    (setEditQty(numClean(m.target.value)), setEditErr(""));
                  },
                }),
                (0, a.jsx)("p", {
                  className: "field-label",
                  children: "السعر (اختياري)",
                }),
                (0, a.jsx)("input", {
                  className: "sheet-input",
                  value: editPrice,
                  inputMode: "decimal",
                  placeholder: "0",
                  "aria-label": "السعر",
                  autoComplete: "off",
                  onChange: (m) => {
                    (setEditPrice(numClean(m.target.value)), setEditErr(""));
                  },
                }),
                editErr &&
                  (0, a.jsx)("p", {
                    className: "hint hint-warn",
                    children: editErr,
                  }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "empty-btn save-wide",
                  onClick: saveEdit,
                  children: "حفظ",
                }),
                editDel
                  ? (0, a.jsx)("button", {
                      type: "button",
                      className: "empty-btn save-wide danger-wide",
                      onClick: deleteStockItem,
                      children: "متأكد؟ احذف الصنف",
                    })
                  : (0, a.jsx)("button", {
                      type: "button",
                      className: "link-btn cancel-wide sheet-danger",
                      onClick: () => setEditDel(!0),
                      children: "حذف الصنف",
                    }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "link-btn cancel-wide",
                  onClick: () => {
                    (setEditId(null), setEditErr(""), setEditDel(!1));
                  },
                  children: "إلغاء",
                }),
              ],
            }),
          !!haveItem &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "اللي عندي",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "اللي عندي في الدرج",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: haveItem ? haveItem.name : "",
                }),
                (0, a.jsx)("input", {
                  className: "sheet-input num-input",
                  value: haveVal,
                  inputMode: "numeric",
                  autoComplete: "off",
                  placeholder: "0",
                  "aria-label": "اللي عندي",
                  onChange: (u) =>
                    setHaveVal(
                      u.target.value
                        .replace(/[\u0660-\u0669]/g, (m) =>
                          String("٠١٢٣٤٥٦٧٨٩".indexOf(m)),
                        )
                        .replace(/[^0-9]/g, ""),
                    ),
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "empty-btn save-wide",
                  onClick: saveHave,
                  children: "حفظ",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "link-btn cancel-wide",
                  onClick: () => setHaveItem(null),
                  children: "إلغاء",
                }),
              ],
            }),
          !!arriveItem &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "اللي وصل",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "اللي وصل",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: arriveItem ? arriveItem.name : "",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: arriveItem
                    ? `${orderAgeLabel(arriveItem)} · عندي ${typeof haveOf(arriveItem.name) == "number" ? haveOf(arriveItem.name) : 0}`
                    : "",
                }),
                (0, a.jsx)("input", {
                  className: "sheet-input num-input",
                  value: arriveVal,
                  inputMode: "numeric",
                  autoComplete: "off",
                  placeholder: "1",
                  "aria-label": "اللي وصل",
                  onChange: (u) =>
                    setArriveVal(
                      u.target.value
                        .replace(/[\u0660-\u0669]/g, (m) =>
                          String("٠١٢٣٤٥٦٧٨٩".indexOf(m)),
                        )
                        .replace(/[^0-9]/g, ""),
                    ),
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "empty-btn save-wide",
                  onClick: confirmArrive,
                  children: "وصل",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "link-btn cancel-wide",
                  onClick: () => setArriveItem(null),
                  children: "إلغاء",
                }),
              ],
            }),
          Yp &&
            !stockAsk &&
            (0, a.jsx)("div", {
              className: "scrim",
              onClick: lt,
              "aria-hidden": "true",
            }),
          I &&
            !stockAsk &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": Ie ? "تعديل صنف" : "صنف جديد",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: Ie ? "تعديل الصنف" : "صنف جديد",
                }),
                (0, a.jsx)("input", {
                  ref: sr,
                  className: "sheet-input",
                  value: J.name,
                  onChange: (u) => {
                    (et(ye(ve({}, J), { name: u.target.value })), He(""));
                  },
                  onKeyDown: (u) => {
                    u.key === "Enter" && pl();
                  },
                  placeholder: "اسم الصنف",
                  "aria-label": "اسم الصنف",
                  autoComplete: "off",
                }),
                !R &&
                  (0, a.jsx)("p", {
                    className: "hint hint-warn",
                    children: "الصوت مش متاح على المتصفح ده — اكتب الاسم.",
                  }),
                (0, a.jsx)("button", {
                  type: "button",
                  className:
                    S === "listening"
                      ? "voice-btn voice-on"
                      : R
                        ? "voice-btn"
                        : "voice-btn voice-off",
                  onClick: () => (S === "listening" ? oa() : Dp()),
                  children:
                    S === "listening" ? "بسمعك… دوس خلاص" : "اكتبه بصوتك",
                }),
                S === "listening" &&
                  (0, a.jsx)("p", {
                    className: "hint",
                    children: "اتكلم عادي… اسم الصنف بس.",
                  }),
                M &&
                  (0, a.jsx)("p", { className: "hint hint-warn", children: M }),
                (0, a.jsxs)("div", {
                  className: "sheet-links",
                  children: [
                    (0, a.jsx)("button", {
                      type: "button",
                      className: ei ? "link-btn link-on" : "link-btn",
                      "aria-expanded": ei,
                      onClick: () => xn((u) => !u),
                      children: "ملاحظة",
                    }),
                    (0, a.jsx)("button", {
                      type: "button",
                      className: ti ? "link-btn link-on" : "link-btn",
                      "aria-expanded": ti,
                      onClick: () => _n((u) => !u),
                      children: "بديل",
                    }),
                  ],
                }),
                ei &&
                  (0, a.jsx)("input", {
                    className: "sheet-input sheet-input-sm",
                    value: J.note,
                    onChange: (u) =>
                      et(ye(ve({}, J), { note: u.target.value })),
                    onKeyDown: (u) => {
                      u.key === "Enter" && pl();
                    },
                    placeholder: "ملاحظة قصيرة (اختياري)",
                    "aria-label": "ملاحظة",
                    autoComplete: "off",
                  }),
                ti &&
                  (0, a.jsx)("input", {
                    className: "sheet-input sheet-input-sm",
                    value: J.alt,
                    onChange: (u) => et(ye(ve({}, J), { alt: u.target.value })),
                    onKeyDown: (u) => {
                      u.key === "Enter" && pl();
                    },
                    placeholder: "بديل متاح (اختياري)",
                    "aria-label": "بديل متاح",
                    autoComplete: "off",
                  }),
                ta.length > 0 &&
                  (0, a.jsx)("div", {
                    className: "chips",
                    role: "group",
                    "aria-label": "أصناف سجلتها قبل كده",
                    children: ta.map((u) =>
                      (0, a.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "chip",
                          onClick: () => {
                            var m;
                            (et(ye(ve({}, J), { name: u.name })),
                              He(""),
                              (m = sr.current) == null || m.focus());
                          },
                          children: u.name,
                        },
                        u.name,
                      ),
                    ),
                  }),
                dymSug.length > 0 &&
                  (0, a.jsxs)("div", {
                    className: "dup",
                    children: [
                      (0, a.jsx)("p", {
                        className: "dup-text",
                        children: "هل قصدك:",
                      }),
                      (0, a.jsx)("div", {
                        className: "chips chips-inline",
                        children: dymSug.map((u) =>
                          (0, a.jsx)(
                            "button",
                            {
                              type: "button",
                              className: "chip",
                              onClick: () => {
                                var m;
                                (et((x) => ye(ve({}, x), { name: u.name })),
                                  He(""),
                                  (m = sr.current) == null || m.focus());
                              },
                              children:
                                typeof u.have == "number" && u.have > 0
                                  ? `${u.name} \xB7 عندك منه ${u.have}`
                                  : u.name,
                            },
                            u.name,
                          ),
                        ),
                      }),
                    ],
                  }),
                Rt &&
                  (0, a.jsxs)("div", {
                    className: "dup",
                    children: [
                      (0, a.jsx)("p", {
                        className: "dup-text",
                        children: `\xAB${Rt.name}\xBB في اللستة بالفعل — ${Ug[Rt.state]}.`,
                      }),
                      (0, a.jsxs)("div", {
                        className: "chips chips-inline",
                        children: [
                          (0, a.jsx)("button", {
                            type: "button",
                            className: "chip chip-on",
                            onClick: () => {
                              (fl(), ia(Rt));
                            },
                            children: "افتحه وزوّد عليه",
                          }),
                          Rt.state === "needed" && !Rt.urgent
                            ? (0, a.jsx)("button", {
                                type: "button",
                                className: "chip",
                                onClick: () => {
                                  (ua(Rt),
                                    fl(),
                                    Pt({
                                      text: `علّمت \xAB${Rt.name}\xBB مستعجل`,
                                    }));
                                },
                                children: "علّمه مستعجل",
                              })
                            : null,
                          (0, a.jsx)("button", {
                            type: "button",
                            className: "chip",
                            onClick: Op,
                            children: "ضيفه كصنف تاني",
                          }),
                        ],
                      }),
                    ],
                  }),
                Us &&
                  (0, a.jsx)("p", {
                    className: "err",
                    role: "alert",
                    children: Us,
                  }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-primary",
                  onClick: pl,
                  children: Ie ? "احفظ التعديل" : "حفظ",
                }),
                !Ie &&
                  ni > 0 &&
                  (0, a.jsx)("p", {
                    className: "sheet-count",
                    children: `اتضاف ${ni}`,
                  }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: lt,
                  children: !Ie && ni > 0 ? "تم" : "إلغاء",
                }),
              ],
            }),
          As &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "خيارات",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                j.length > 0
                  ? (0, a.jsx)("button", {
                      type: "button",
                      className: "sheet-row sheet-row-center",
                      onClick: () => {
                        (ee(), startCnt());
                      },
                      children: "عدّ اللي عندك",
                    })
                  : null,
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: Hp,
                  children: "لستة للمورد",
                }),
                rn
                  ? (0, a.jsx)("a", {
                      className: "sheet-row sheet-link",
                      href: `https://wa.me/?text=${encodeURIComponent(rn)}`,
                      target: "_blank",
                      rel: "noreferrer",
                      onClick: ee,
                      children: "ابعت النواقص واتساب",
                    })
                  : null,
                j.length > 0
                  ? (0, a.jsx)("button", {
                      type: "button",
                      className: "sheet-row",
                      onClick: Ip,
                      children: "تحديد أصناف",
                    })
                  : null,
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: Wp,
                  children: "لصق أسماء من رسالة",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: Zp,
                  children: "نسخة احتياطية",
                }),
                screen === "stock"
                  ? (0, a.jsx)("button", {
                      type: "button",
                      className: "sheet-row",
                      onClick: impPick,
                      children: "استيراد المخزون من ملف",
                    })
                  : null,
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: () => {
                    (ee(), setAboutOpen(!0));
                  },
                  children: "عن التطبيق",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: Jp,
                  children: dl ? "تنبيه الصبح: مفعّل" : "تنبيه الصبح",
                }),
                (0, a.jsxs)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: () => {
                    (Yo(tn === "new" ? "old" : tn === "old" ? "alpha" : "new"),
                      ee());
                  },
                  children: ["الترتيب: ", Ag[tn]],
                }),
                (0, a.jsxs)("div", {
                  className: "theme-row",
                  children: [
                    (0, a.jsx)("span", {
                      className: "theme-label",
                      children: "الشكل",
                    }),
                    (0, a.jsx)("div", {
                      className: "chips chips-inline",
                      children: ["system", "light", "dark"].map((u) =>
                        (0, a.jsx)(
                          "button",
                          {
                            type: "button",
                            className: ar === u ? "chip chip-on" : "chip",
                            onClick: () => Ep(u),
                            children:
                              u === "system"
                                ? "حسب النظام"
                                : u === "light"
                                  ? "فاتح"
                                  : "غامق",
                          },
                          u,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "theme-row",
                  children: [
                    (0, a.jsx)("span", {
                      className: "theme-label",
                      children: "الخط",
                    }),
                    (0, a.jsx)("div", {
                      className: "chips chips-inline",
                      children: ["normal", "big"].map((u) =>
                        (0, a.jsx)(
                          "button",
                          {
                            type: "button",
                            className: si === u ? "chip chip-on" : "chip",
                            onClick: () => _p(u),
                            children: u === "normal" ? "عادي" : "كبير",
                          },
                          u,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: lt,
                  children: "إغلاق",
                }),
              ],
            }),
          de &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": `خيارات ${de.name}`,
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: de.name,
                }),
                ml
                  ? (0, a.jsx)("p", {
                      className: "hint",
                      children: `اتوفر آخر مرة ${Vo(ml.last)} \xB7 ناقص ${ml.count === 1 ? "مرة واحدة" : `${ml.count} مرات`}`,
                    })
                  : null,
                (0, a.jsxs)("div", {
                  className: "qty-row",
                  children: [
                    (0, a.jsx)("span", {
                      className: "qty-label",
                      children: "الكمية (علب)",
                    }),
                    (0, a.jsxs)("div", {
                      className: "qty-stepper",
                      children: [
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "qty-btn",
                          "aria-label": "قلل الكمية",
                          onClick: () => aa(de, En(de) - 1),
                          children: "−",
                        }),
                        (0, a.jsx)("span", {
                          className: "qty-value",
                          children: En(de),
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "qty-btn",
                          "aria-label": "زود الكمية",
                          onClick: () => aa(de, En(de) + 1),
                          children: "+",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: () => {
                    (ca(de), ee());
                  },
                  children: cp[de.state],
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: () => {
                    (ua(de), ee());
                  },
                  children: de.urgent ? "شيل المستعجل" : "علّمه مستعجل",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: () => {
                    (ee(), ia(de));
                  },
                  children: "تعديل الاسم",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row sheet-danger",
                  onClick: () => {
                    delShort === de.id
                      ? ($p(de.id), setDelShort(null), ee())
                      : setDelShort(de.id);
                  },
                  children:
                    delShort === de.id
                      ? "متأكد؟ امسح من اللستة"
                      : "حذف من اللستة",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: lt,
                  children: "إلغاء",
                }),
              ],
            }),
          ur &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": `خيارات ${ur}`,
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", { className: "sheet-title", children: ur }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: () => Kp(ur),
                  children: "رجّعه للستة",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: ee,
                  children: "إلغاء",
                }),
              ],
            }),
          Vs &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "لستة للمورد",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "لستة للمورد",
                }),
                rn
                  ? (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)("pre", {
                          className: "supplier-text",
                          children: rn,
                        }),
                        (0, a.jsx)(sp, {
                          href: `https://wa.me/?text=${encodeURIComponent(rn)}`,
                          variant: "primary",
                          compact: !0,
                          children: "ابعت على واتساب",
                        }),
                        (0, a.jsx)(Is, {
                          text: rn,
                          label: "انسخ اللستة",
                          variant: "secondary",
                          compact: !0,
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "sheet-row sheet-row-center",
                          onClick: nm,
                          children: "صورة",
                        }),
                        (0, a.jsx)("p", {
                          className: "hint",
                          children: "ده اللي بيتنسخ وبيتبعت على واتساب بالظبط.",
                        }),
                      ],
                    })
                  : (0, a.jsx)("p", {
                      className: "hint",
                      children: "مفيش حاجة تبعتها دلوقتي.",
                    }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: lt,
                  children: "إغلاق",
                }),
              ],
            }),
          w &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "لصق أسماء",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "لصق أسماء",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: "الصق الأسماء، كل اسم في سطر.",
                }),
                (0, a.jsx)("textarea", {
                  className: "sheet-textarea",
                  value: E,
                  onChange: (u) => {
                    (_(u.target.value), V(""));
                  },
                  placeholder: `كتافلام
سيتال شراب`,
                  rows: 5,
                  "aria-label": "الأسماء",
                }),
                z &&
                  (0, a.jsx)("p", {
                    className: "err",
                    role: "alert",
                    children: z,
                  }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-primary",
                  onClick: zp,
                  children: "ضيف الأسماء",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: lt,
                  children: "إلغاء",
                }),
              ],
            }),
          Gs &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "صورة الستة",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "صورة الستة",
                }),
                bo
                  ? (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)("img", {
                          className: "share-img",
                          src: bo,
                          alt: "لستة النواقص",
                        }),
                        (0, a.jsx)("a", {
                          className: "sheet-primary link-primary",
                          href: bo,
                          download: `نواقص-${new Date().toISOString().slice(0, 10)}.png`,
                          children: "احفظ الصورة",
                        }),
                        (0, a.jsx)("p", {
                          className: "hint",
                          children:
                            "لو التحميل مفتحش، اضغط مطوّل على الصورة واختار \xABتنزيل الصورة\xBB أو \xABمشاركة\xBB.",
                        }),
                      ],
                    })
                  : (0, a.jsx)("p", {
                      className: "hint",
                      children: "مفيش حاجة تبعتها دلوقتي.",
                    }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: lt,
                  children: "إغلاق",
                }),
              ],
            }),
          Js &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "تنبيه الصبح",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "تنبيه الصبح",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children:
                    "تنبيه واحد الساعة ٩ الصبح يفتكرك تبص على النواقص، وبيتبعت بس لو فيه حاجة ناقصة.",
                }),
                Lp
                  ? dl
                    ? (0, a.jsxs)(a.Fragment, {
                        children: [
                          (0, a.jsx)("button", {
                            type: "button",
                            className: "sheet-primary",
                            onClick: em,
                            children: "جرّب التنبيه دلوقتي",
                          }),
                          (0, a.jsx)("button", {
                            type: "button",
                            className: "sheet-row sheet-danger",
                            onClick: () => {
                              (al({ on: !1, last: 0 }), nt("اتقفل."));
                            },
                            children: "اقفل التنبيه",
                          }),
                        ],
                      })
                    : (0, a.jsx)("button", {
                        type: "button",
                        className: "sheet-primary",
                        onClick: bp,
                        children: "فعّل التنبيه",
                      })
                  : (0, a.jsx)("p", {
                      className: "hint hint-warn",
                      children:
                        "المتصفح اللي فاتح منه الصفحة دي مش بيدعم التنبيهات. افتح اللينك في كروم نفسه وجرّب.",
                    }),
                ea &&
                  (0, a.jsx)("p", {
                    className: "hint hint-warn",
                    children: ea,
                  }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children:
                    "لو التطبيق مقفول، التنبيه ممكن يوصلك لما تفتحه الصبح. جواه الشات مش هيشتغل.",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: lt,
                  children: "إغلاق",
                }),
              ],
            }),
          aboutOpen &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "عن التطبيق",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "صيدلية صالح الجديدة",
                }),
                (0, a.jsx)("p", {
                  className: "about-ver",
                  children: "نسخة 33",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: "بياناتك كلها محفوظة على تليفونك.",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: () => setAboutOpen(!1),
                  children: "إقفال",
                }),
              ],
            }),
          dataBroken &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "البيانات",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "البيانات المحفوظة مش مقروءة",
                }),
                (0, a.jsx)("p", {
                  className: "hint hint-warn",
                  children:
                    "اللستة فتحت فاضية عشان البيانات اللي على التليفون مش متقروءة. فيه نسخة محفوظة تقدر ترجّعها.",
                }),
                snaps && snaps.length
                  ? (0, a.jsx)("button", {
                      type: "button",
                      className: "sheet-primary",
                      onClick: () => {
                        let u = snaps[0];
                        (t(Array.isArray(u.items) ? u.items : []),
                          setSt(Array.isArray(u.stock) ? u.stock : []),
                          setDataBroken(!1),
                          Pt({ text: "رجعت أحدث نسخة" }));
                      },
                      children: `رجّع نسخة ${Vo(snaps[0].at)}`,
                    })
                  : (0, a.jsx)("p", {
                      className: "hint",
                      children: "مفيش نسخة محفوظة للأسف.",
                    }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: () => setDataBroken(!1),
                  children: "سيبها كده",
                }),
              ],
            }),
          impOpen &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "استيراد المخزون",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "استيراد المخزون",
                }),
                impBusy
                  ? (0, a.jsx)("p", {
                      className: "hint",
                      children: "بقرا الملف… استنى لحظة.",
                    })
                  : null,
                impErr
                  ? (0, a.jsx)("p", {
                      className: "hint hint-warn",
                      children: impErr,
                    })
                  : null,
                !impBusy && !impErr && !impPrev
                  ? (0, a.jsx)("p", {
                      className: "hint",
                      children: "اختار ملف Excel أو CSV فيه أسماء الأصناف والكميات.",
                    })
                  : null,
                impPrev && !impBusy
                  ? (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)("p", {
                          className: "dup-text",
                          children: `قريت ${impPrev.read + impPrev.skipped} سطر، وطلع منهم ${impPrev.count} صنف.`,
                        }),
                        impPrev.dupes
                          ? (0, a.jsx)("p", {
                              className: "hint",
                              children: `${impPrev.dupes} اسم مكرر اتجمعت كمياتهم في صنف واحد.`,
                            })
                          : null,
                        impPrev.noQty
                          ? (0, a.jsx)("p", {
                              className: "hint",
                              children: `${impPrev.noQty} صنف من غير كمية، هيتسجلوا بصفر.`,
                            })
                          : null,
                        impPrev.skipped
                          ? (0, a.jsx)("p", {
                              className: "hint",
                              children: `${impPrev.skipped} سطر اتخطى (فاضي أو عنوان).`,
                            })
                          : null,
                        (0, a.jsx)("p", {
                          className: "hint",
                          children: `هيتشال ${impPrev.removed} صنف من المخزون الحالي، وهيتضاف ${impPrev.added} جديد، وهيتحدّث ${impPrev.updated} صنف موجود.`,
                        }),
                        (0, a.jsx)("p", {
                          className: "hint",
                          children: "النواقص والسجل مش هيتغيروا خالص.",
                        }),
                        impPrev.sample.length
                          ? (0, a.jsx)("p", {
                              className: "hint",
                              children: `أول الأصناف: ${impPrev.sample.join(" \xB7 ")}`,
                            })
                          : null,
                        impPrev.needsMap
                          ? (0, a.jsxs)("div", {
                              className: "dup",
                              children: [
                                (0, a.jsx)("p", {
                                  className: "dup-text",
                                  children:
                                    "مش عارف أنهي عمود فيه اسم الصنف. اختار:",
                                }),
                                (0, a.jsx)("div", {
                                  className: "chips chips-inline",
                                  children: impHead.map((u, m) =>
                                    (0, a.jsx)(
                                      "button",
                                      {
                                        type: "button",
                                        className:
                                          impCols.name === m
                                            ? "chip chip-on"
                                            : "chip",
                                        onClick: () => impPickCol("name", m),
                                        children: String(u || `عمود ${m + 1}`),
                                      },
                                      "n" + m,
                                    ),
                                  ),
                                }),
                              ],
                            })
                          : null,
                        !impPrev.needsMap && impPrev.qtyMissing
                          ? (0, a.jsxs)("div", {
                              className: "dup",
                              children: [
                                (0, a.jsx)("p", {
                                  className: "dup-text",
                                  children:
                                    "مفيش عمود كمية واضح. كل الأصناف هتتسجل بصفر. اختار عمود الكمية لو موجود:",
                                }),
                                (0, a.jsx)("div", {
                                  className: "chips chips-inline",
                                  children: impHead.map((u, m) =>
                                    (0, a.jsx)(
                                      "button",
                                      {
                                        type: "button",
                                        className:
                                          impCols.qty === m
                                            ? "chip chip-on"
                                            : "chip",
                                        onClick: () => impPickCol("qty", m),
                                        children: String(u || `عمود ${m + 1}`),
                                      },
                                      "q" + m,
                                    ),
                                  ),
                                }),
                              ],
                            })
                          : null,
                        impPrev.unmatched.length
                          ? (0, a.jsx)("p", {
                              className: "hint hint-warn",
                              children: `${impPrev.unmatched.length} صنف في النواقص ملهمش صنف في الملف: ${impPrev.unmatched
                                .slice(0, 6)
                                .join(" \xB7 ")}${
                                impPrev.unmatched.length > 6
                                  ? ` و${impPrev.unmatched.length - 6} كمان`
                                  : ""
                              }. هيفضلوا في النواقص زي ما هم.`,
                            })
                          : null,

                      ],
                    })
                  : null,
                impPrev && !impBusy && !impPrev.needsMap
                  ? (0, a.jsx)("button", {
                      type: "button",
                      className: "sheet-primary",
                      onClick: impApply,
                      children: "استورد وغير المخزون",
                    })
                  : null,
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: impClose,
                  children: impPrev && !impBusy ? "إلغاء" : "إقفال",
                }),
              ],
            }),
          stockAsk &&
            (0, a.jsx)("div", {
              className: "scrim",
              onClick: () => {
                let w = stockAsk;
                (setStockAsk(null),
                  w.where === "count" && setScanOffer(null),
                  w.where === "form" && Mp());
              },
              "aria-hidden": "true",
            }),
          stockAsk &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "عندك منه في المخزون",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: `عندك منه ${stockAsk.have} في المخزون`,
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: `\xAB${stockAsk.name}\xBB موجود عندك. لو الكمية كفاية مش محتاج تسجله ناقص.`,
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-primary",
                  onClick: () => {
                    let w = stockAsk;
                    (setStockAsk(null),
                      w.where === "form"
                        ? ((plForce.current = !0),
                          pl(),
                          (plForce.current = !1))
                        : w.where === "short"
                          ? addShortQuick(w.name, w.code || "")
                          : addScanOfferToCount(w.name));
                  },
                  children: "ضيفه للنواقص برضه",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: () => {
                    let w = stockAsk;
                    (setStockAsk(null),
                      w.where === "count" && setScanOffer(null),
                      w.where === "form" && Mp());
                  },
                  children: "مش ناقص، سيبه",
                }),
              ],
            }),
          snapAsk &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "ترجيع نسخة",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "ترجيع نسخة",
                }),
                (0, a.jsx)("p", {
                  className: "hint hint-warn",
                  children: `هيتمسح اللي دلوقتي ويتحط مكانه نسخة ${Vo(snapAsk.at)}.`,
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-primary",
                  onClick: () => {
                    (t(Array.isArray(snapAsk.items) ? snapAsk.items : []),
                      setSt(Array.isArray(snapAsk.stock) ? snapAsk.stock : []),
                      setSnapAsk(null),
                      Qs(!1),
                      Pt({ text: "رجعت النسخة" }));
                  },
                  children: "أيوه، رجّع",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: () => setSnapAsk(null),
                  children: "إلغاء",
                }),
              ],
            }),
          Ws &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "نسخة احتياطية",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "نسخة احتياطية",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children: "النسخة فيها الأصناف والسجل كله.",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-primary",
                  onClick: rm,
                  children: "نزّل الملف على تليفونك",
                }),
                (0, a.jsx)("p", {
                  className: "hint",
                  children:
                    "الملف بينزل في التنزيلات على تليفونك، وفيه الأصناف والمخزون والسجل.",
                }),
                snaps && snaps.length
                  ? (0, a.jsxs)("div", {
                      className: "snap-block",
                      children: [
                        (0, a.jsx)("p", {
                          className: "field-label",
                          children: "نسخ تلقائية",
                        }),
                        (0, a.jsx)("div", {
                          className: "snap-list",
                          children: snaps.map((m) =>
                            (0, a.jsxs)(
                              "button",
                              {
                                type: "button",
                                className: "snap-row",
                                onClick: () => setSnapAsk(m),
                                children: [
                                  (0, a.jsx)("span", {
                                    children: m.note
                                      ? `${m.note} \xB7 ${Vo(m.at)}`
                                      : Vo(m.at),
                                  }),
                                  (0, a.jsx)("span", {
                                    className: "snap-n",
                                    children: `${
                                      Array.isArray(m.items) ? m.items.length : 0
                                    } صنف`,
                                  }),
                                ],
                              },
                              String(m.at),
                            ),
                          ),
                        }),
                      ],
                    })
                  : null,
                Zo &&
                  (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)("textarea", {
                        className: "sheet-textarea sheet-textarea-sm",
                        value: Zo,
                        readOnly: !0,
                        rows: 4,
                        "aria-label": "نص النسخة",
                      }),
                      (0, a.jsx)(Is, {
                        text: Zo,
                        label: "انسخ النسخة",
                        variant: "secondary",
                        compact: !0,
                      }),
                      (0, a.jsx)("p", {
                        className: "hint",
                        children:
                          "لو التحميل مفتحش من هنا، انسخ النص ده واحفظه في ملاحظاتك، وترجّعه من \xABرجّع من نسخة\xBB في أي وقت.",
                      }),
                    ],
                  }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-row",
                  onClick: tm,
                  children: "رجّع من نسخة",
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  className: "sheet-ghost",
                  onClick: lt,
                  children: "إغلاق",
                }),
              ],
            }),
          Ks &&
            (0, a.jsxs)("section", {
              className: "sheet",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "رجّع من نسخة",
              children: [
                (0, a.jsx)("div", {
                  className: "sheet-grip",
                  "aria-hidden": "true",
                }),
                (0, a.jsx)("h2", {
                  className: "sheet-title",
                  children: "رجّع من نسخة",
                }),
                kp
                  ? (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)("p", {
                          className: "hint hint-warn",
                          children:
                            "هيتمسح اللي في اللستة دلوقتي ويتحط مكانه اللي في النسخة.",
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "sheet-primary",
                          onClick: lm,
                          children: "أيوه، رجّع",
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "sheet-ghost",
                          onClick: () => or(!1),
                          children: "إلغاء",
                        }),
                      ],
                    })
                  : (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)("p", {
                          className: "hint",
                          children:
                            "الصق نص النسخة هنا، أو اختار الملف اللي حفظته.",
                        }),
                        (0, a.jsx)("textarea", {
                          className: "sheet-textarea",
                          value: Jo,
                          onChange: (u) => {
                            (ul(u.target.value), dt(""));
                          },
                          placeholder: '{ "items": [ ... ] }',
                          rows: 4,
                          "aria-label": "نص النسخة",
                        }),
                        (0, a.jsxs)("label", {
                          className: "file-btn",
                          children: [
                            "اختار ملف",
                            (0, a.jsx)("input", {
                              type: "file",
                              accept: "application/json,.json,.txt",
                              onChange: om,
                              hidden: !0,
                            }),
                          ],
                        }),
                        Xs &&
                          (0, a.jsx)("p", {
                            className: "err",
                            role: "alert",
                            children: Xs,
                          }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "sheet-primary",
                          onClick: () => {
                            if (!Jo.trim()) {
                              dt("الصق النسخة الأول أو اختار الملف.");
                              return;
                            }
                            or(!0);
                          },
                          children: "رجّع النسخة",
                        }),
                        (0, a.jsx)("button", {
                          type: "button",
                          className: "sheet-ghost",
                          onClick: lt,
                          children: "إلغاء",
                        }),
                      ],
                    }),
              ],
            }),
        ],
      }),
    });
  }
  var yp = ht(Sn()),
    gp = "shortages.healed.v1";
  function Wo(e, t) {
    var n;
    try {
      (n = window.__shdiag) == null || n.call(window, e, t);
    } catch (r) {}
  }
  async function $s() {
    try {
      if (sessionStorage.getItem(gp) === "1") return;
      sessionStorage.setItem(gp, "1");
    } catch (e) {
      return;
    }
    try {
      let e = await navigator.serviceWorker.getRegistrations();
      await Promise.all(e.map((t) => t.unregister()));
    } catch (e) {}
    try {
      let e = await caches.keys();
      await Promise.all(e.map((t) => caches.delete(t)));
    } catch (e) {}
    window.location.reload();
  }
  try {
    let e = document.getElementById("root");
    if (!e) throw new Error("missing #root");
    (0, vp.createRoot)(e).render((0, yp.jsx)(hp, {}));
  } catch (e) {
    throw (Wo("boot", e), e);
  }
  window.setTimeout(() => {
    var t;
    let e = document.getElementById("root");
    if (e && e.childElementCount === 0) {
      (Wo("no-mount", new Error("root still empty after 3.5s")), $s());
      return;
    }
    if (!document.querySelector(".sh-crash")) {
      try {
        sessionStorage.removeItem("shortages.diag.v1");
      } catch (n) {}
      try {
        (t = document.getElementById("sh-diag")) == null || t.remove();
      } catch (n) {}
    }
  }, 3500);
  window.addEventListener("error", (e) => {
    (Wo("error", e.error || e.message), $s());
  });
  window.addEventListener("unhandledrejection", (e) => {
    (Wo("promise", e.reason), $s());
  });
  "serviceWorker" in navigator &&
    window.addEventListener("load", () => {
      (navigator.serviceWorker.register("sw.js?v=18").catch(() => {}),
        navigator.serviceWorker
          .getRegistrations()
          .then((e) =>
            Promise.all(
              e
                .filter((t) =>
                  /\/sw\.js$/.test(t.active ? t.active.scriptURL : ""),
                )
                .map((t) => t.unregister()),
            ),
          )
          .catch(() => {}));
    });
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
