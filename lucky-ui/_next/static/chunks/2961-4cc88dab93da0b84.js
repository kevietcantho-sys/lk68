'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2961],
  {
    22947: function (e, t, n) {
      n.d(t, {
        J: function () {
          return r;
        },
      });
      var r = (e, t, n) => {
        let r = null == t ? void 0 : t.current;
        if (!r || !r.contains(e)) {
          let e = document.querySelectorAll('body > span[data-focus-scope-start]'),
            t = [];
          if (
            (e.forEach((e) => {
              t.push(e.nextElementSibling);
            }),
            1 === t.length)
          )
            return (n.close(), !1);
        }
        return !r || !r.contains(e);
      };
    },
    23663: function (e, t, n) {
      n.d(t, {
        VS: function () {
          return r;
        },
        Yv: function () {
          return l;
        },
        Yx: function () {
          return o;
        },
        sK: function () {
          return i;
        },
      });
      var r = (e) => {
          let t = {
            top: { originY: 1 },
            bottom: { originY: 0 },
            left: { originX: 1 },
            right: { originX: 0 },
            'top-start': { originX: 0, originY: 1 },
            'top-end': { originX: 1, originY: 1 },
            'bottom-start': { originX: 0, originY: 0 },
            'bottom-end': { originX: 1, originY: 0 },
            'right-start': { originX: 0, originY: 0 },
            'right-end': { originX: 0, originY: 1 },
            'left-start': { originX: 1, originY: 0 },
            'left-end': { originX: 1, originY: 1 },
          };
          return (null == t ? void 0 : t[e]) || {};
        },
        o = (e) =>
          ({
            top: 'top',
            bottom: 'bottom',
            left: 'left',
            right: 'right',
            'top-start': 'top start',
            'top-end': 'top end',
            'bottom-start': 'bottom start',
            'bottom-end': 'bottom end',
            'left-start': 'left top',
            'left-end': 'left bottom',
            'right-start': 'right top',
            'right-end': 'right bottom',
          })[e],
        l = (e, t) => {
          if (t.includes('-')) {
            let [n] = t.split('-');
            if (n.includes(e)) return !1;
          }
          return !0;
        },
        i = (e, t) => {
          if (t.includes('-')) {
            let [, n] = t.split('-');
            return ''.concat(e, '-').concat(n);
          }
          return e;
        };
    },
    57511: function (e, t, n) {
      n.d(t, {
        j: function () {
          return u;
        },
      });
      var r = n(75300),
        o = (0, n(75760).tv)({
          base: 'shrink-0 bg-divider border-none',
          variants: { orientation: { horizontal: 'w-full h-divider', vertical: 'h-full w-divider' } },
          defaultVariants: { orientation: 'horizontal' },
        }),
        l = n(2265),
        i = n(55971),
        a = n(57437),
        s = (0, i.Gp)((e, t) => {
          let { Component: n, getDividerProps: i } = (function (e) {
            var t;
            let n, i;
            let { as: a, className: s, orientation: u, ...c } = e,
              d = a || 'hr';
            'hr' === d && 'vertical' === u && (d = 'div');
            let { separatorProps: f } =
                ((t = { elementType: 'string' == typeof d ? d : 'hr', orientation: u }),
                (i = (0, r.z)(t, { enabled: 'string' == typeof t.elementType })),
                ('vertical' === t.orientation && (n = 'vertical'), 'hr' !== t.elementType)
                  ? { separatorProps: { ...i, role: 'separator', 'aria-orientation': n } }
                  : { separatorProps: i }),
              p = (0, l.useMemo)(() => o({ orientation: u, className: s }), [u, s]);
            return {
              Component: d,
              getDividerProps: (0, l.useCallback)(
                (e = {}) => ({ className: p, role: 'separator', 'data-orientation': u, ...f, ...c, ...e }),
                [p, u, f, c],
              ),
            };
          })({ ...e });
          return (0, a.jsx)(n, { ref: t, ...i() });
        });
      s.displayName = 'NextUI.Divider';
      var u = s;
    },
    79046: function (e, t, n) {
      n.d(t, {
        y7: function () {
          return o;
        },
      });
      var r = [0.36, 0.66, 0.4, 1],
        o = {
          scaleSpring: {
            enter: { transform: 'scale(1)', opacity: 1, transition: { type: 'spring', bounce: 0, duration: 0.2 } },
            exit: { transform: 'scale(0.85)', opacity: 0, transition: { type: 'easeOut', duration: 0.15 } },
          },
          scaleSpringOpacity: {
            initial: { opacity: 0, transform: 'scale(0.8)' },
            enter: { opacity: 1, transform: 'scale(1)', transition: { type: 'spring', bounce: 0, duration: 0.3 } },
            exit: { opacity: 0, transform: 'scale(0.96)', transition: { type: 'easeOut', bounce: 0, duration: 0.15 } },
          },
          scale: { enter: { scale: 1 }, exit: { scale: 0.95 } },
          scaleFadeIn: {
            enter: { transform: 'scale(1)', opacity: 1, transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } },
            exit: { transform: 'scale(0.95)', opacity: 0, transition: { duration: 0.2, ease: [0, 0, 0.2, 1] } },
          },
          scaleInOut: {
            enter: { transform: 'scale(1)', opacity: 1, transition: { duration: 0.4, ease: r } },
            exit: { transform: 'scale(1.03)', opacity: 0, transition: { duration: 0.3, ease: r } },
          },
          fade: {
            enter: { opacity: 1, transition: { duration: 0.4, ease: r } },
            exit: { opacity: 0, transition: { duration: 0.3, ease: r } },
          },
          collapse: {
            enter: {
              opacity: 1,
              height: 'auto',
              transition: {
                height: { type: 'spring', bounce: 0, duration: 0.3 },
                opacity: { easings: 'ease', duration: 0.4 },
              },
            },
            exit: { opacity: 0, height: 0, transition: { easings: 'ease', duration: 0.3 } },
          },
        };
    },
    90546: function (e, t, n) {
      let r;
      n.d(t, {
        S: function () {
          return ec;
        },
      });
      var o = n(2265),
        l = n(27546),
        i = n(7353),
        a = n(57854);
      function s(e, t) {
        if (e.button > 0) return !1;
        if (e.target) {
          let t = e.target.ownerDocument;
          if (!t || !t.documentElement.contains(e.target) || e.target.closest('[data-react-aria-top-layer]')) return !1;
        }
        return t.current && !t.current.contains(e.target);
      }
      var u = n(8381);
      let c = [];
      var d = n(40541);
      function f(e, t = -1 / 0, n = 1 / 0) {
        return Math.min(Math.max(e, t), n);
      }
      let p = { top: 'top', bottom: 'top', left: 'left', right: 'left' },
        g = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' },
        h = { top: 'left', left: 'top' },
        v = { top: 'height', left: 'width' },
        m = { width: 'totalWidth', height: 'totalHeight' },
        y = {},
        b = 'undefined' != typeof document ? window.visualViewport : null;
      function w(e) {
        var t, n, r, o, l;
        let i = 0,
          a = 0,
          s = 0,
          u = 0,
          c = 0,
          f = 0,
          p = {},
          g = (null !== (t = null == b ? void 0 : b.scale) && void 0 !== t ? t : 1) > 1;
        if ('BODY' === e.tagName) {
          let t = document.documentElement;
          ((s = t.clientWidth),
            (u = t.clientHeight),
            (i = null !== (n = null == b ? void 0 : b.width) && void 0 !== n ? n : s),
            (a = null !== (r = null == b ? void 0 : b.height) && void 0 !== r ? r : u),
            (p.top = t.scrollTop || e.scrollTop),
            (p.left = t.scrollLeft || e.scrollLeft),
            b && ((c = b.offsetTop), (f = b.offsetLeft)));
        } else
          (({ width: i, height: a, top: c, left: f } = D(e)),
            (p.top = e.scrollTop),
            (p.left = e.scrollLeft),
            (s = i),
            (u = a));
        return (
          (0, d.Pf)() &&
            ('BODY' === e.tagName || 'HTML' === e.tagName) &&
            g &&
            ((p.top = 0),
            (p.left = 0),
            (c = null !== (o = null == b ? void 0 : b.pageTop) && void 0 !== o ? o : 0),
            (f = null !== (l = null == b ? void 0 : b.pageLeft) && void 0 !== l ? l : 0)),
          { width: i, height: a, totalWidth: s, totalHeight: u, scroll: p, top: c, left: f }
        );
      }
      function x(e, t, n, r, o, l, i) {
        var a;
        let s = null !== (a = o.scroll[e]) && void 0 !== a ? a : 0,
          u = r[v[e]],
          c = r.scroll[p[e]] + l,
          d = u + r.scroll[p[e]] - l,
          f = t - s + i[e] - r[p[e]],
          g = t - s + n + i[e] - r[p[e]];
        return f < c ? c - f : g > d ? Math.max(d - g, c - f) : 0;
      }
      function E(e) {
        if (y[e]) return y[e];
        let [t, n] = e.split(' '),
          r = p[t] || 'right',
          o = h[r];
        p[n] || (n = 'center');
        let l = v[r],
          i = v[o];
        return ((y[e] = { placement: t, crossPlacement: n, axis: r, crossAxis: o, size: l, crossSize: i }), y[e]);
      }
      function K(e, t, n, r, o, l, i, a, s, u) {
        var c, d, p, h, v;
        let { placement: y, crossPlacement: b, axis: w, crossAxis: x, size: E, crossSize: K } = r,
          S = {};
        ((S[x] = null !== (c = e[x]) && void 0 !== c ? c : 0),
          'center' === b
            ? (S[x] +=
                ((null !== (d = e[K]) && void 0 !== d ? d : 0) - (null !== (p = n[K]) && void 0 !== p ? p : 0)) / 2)
            : b !== x &&
              (S[x] += (null !== (h = e[K]) && void 0 !== h ? h : 0) - (null !== (v = n[K]) && void 0 !== v ? v : 0)),
          (S[x] += l));
        let D = e[x] - n[K] + s + u,
          C = e[x] + e[K] - s - u;
        if (((S[x] = f(S[x], D, C)), y === w)) {
          let n = a ? i[E] : t[m[E]];
          S[g[w]] = Math.floor(n - e[w] + o);
        } else S[w] = Math.floor(e[w] + e[E] + o);
        return S;
      }
      function S(e, t, n, r, o, l) {
        var i, a, s;
        let { placement: u, axis: c, size: d } = l;
        return u === c
          ? Math.max(
              0,
              n[c] -
                e[c] -
                (null !== (i = e.scroll[c]) && void 0 !== i ? i : 0) +
                t[c] -
                (null !== (a = r[c]) && void 0 !== a ? a : 0) -
                r[g[c]] -
                o,
            )
          : Math.max(
              0,
              e[d] +
                e[c] +
                e.scroll[c] -
                t[c] -
                n[c] -
                n[d] -
                (null !== (s = r[c]) && void 0 !== s ? s : 0) -
                r[g[c]] -
                o,
            );
      }
      function D(e) {
        let { top: t, left: n, width: r, height: o } = e.getBoundingClientRect(),
          { scrollTop: l, scrollLeft: i, clientTop: a, clientLeft: s } = document.documentElement;
        return { top: t + l - a, left: n + i - s, width: r, height: o };
      }
      function C(e, t) {
        let n,
          r = window.getComputedStyle(e);
        if ('fixed' === r.position) {
          let { top: t, left: r, width: o, height: l } = e.getBoundingClientRect();
          n = { top: t, left: r, width: o, height: l };
        } else {
          n = D(e);
          let r = D(t),
            o = window.getComputedStyle(t);
          ((r.top += (parseInt(o.borderTopWidth, 10) || 0) - t.scrollTop),
            (r.left += (parseInt(o.borderLeftWidth, 10) || 0) - t.scrollLeft),
            (n.top -= r.top),
            (n.left -= r.left));
        }
        return ((n.top -= parseInt(r.marginTop, 10) || 0), (n.left -= parseInt(r.marginLeft, 10) || 0), n);
      }
      function k(e) {
        let t = window.getComputedStyle(e);
        return (
          'none' !== t.transform ||
          /transform|perspective/.test(t.willChange) ||
          'none' !== t.filter ||
          'paint' === t.contain ||
          ('backdropFilter' in t && 'none' !== t.backdropFilter) ||
          ('WebkitBackdropFilter' in t && 'none' !== t.WebkitBackdropFilter)
        );
      }
      var T = n(64292),
        P = n(79248);
      function L(e) {
        let { ref: t, box: n, onResize: r } = e;
        (0, o.useEffect)(() => {
          let e = null == t ? void 0 : t.current;
          if (e) {
            if (!(void 0 !== window.ResizeObserver))
              return (
                window.addEventListener('resize', r, !1),
                () => {
                  window.removeEventListener('resize', r, !1);
                }
              );
            {
              let t = new window.ResizeObserver((e) => {
                e.length && r();
              });
              return (
                t.observe(e, { box: n }),
                () => {
                  e && t.unobserve(e);
                }
              );
            }
          }
        }, [r, t, n]);
      }
      var N = n(34909);
      let A = 'undefined' != typeof document ? window.visualViewport : null;
      var R = n(22947),
        F = n(23663),
        M = new WeakMap(),
        B = [],
        I = n(277),
        O = n(46896),
        z = n(26242),
        _ = n(89259),
        W = n(13389),
        H = n(48741),
        j = n(5722),
        V = n(90731);
      function Y(e, t) {
        let n = e;
        for ((0, V.a)(n, t) && (n = n.parentElement); n && !(0, V.a)(n, t); ) n = n.parentElement;
        return n || document.scrollingElement || document.documentElement;
      }
      let U = 'undefined' != typeof document && window.visualViewport,
        $ = new Set(['checkbox', 'radio', 'range', 'color', 'file', 'image', 'button', 'submit', 'reset']),
        q = 0;
      function J(e, t, n) {
        let r = e.style[t];
        return (
          (e.style[t] = n),
          () => {
            e.style[t] = r;
          }
        );
      }
      function G(e, t, n, r) {
        return (
          e.addEventListener(t, n, r),
          () => {
            e.removeEventListener(t, n, r);
          }
        );
      }
      function X(e) {
        let t = document.scrollingElement || document.documentElement,
          n = e;
        for (; n && n !== t; ) {
          let e = Y(n);
          if (e !== document.documentElement && e !== document.body && e !== n) {
            let t = e.getBoundingClientRect().top,
              r = n.getBoundingClientRect().top;
            r > t + n.clientHeight && (e.scrollTop += r - t);
          }
          n = e.parentElement;
        }
      }
      function Z(e) {
        return (
          (e instanceof HTMLInputElement && !$.has(e.type)) ||
          e instanceof HTMLTextAreaElement ||
          (e instanceof HTMLElement && e.isContentEditable)
        );
      }
      let Q = new WeakMap(),
        ee = [];
      var et = n(12094),
        en = n(55971),
        er = n(34629),
        eo = n(75760),
        el = n(92481),
        ei = (0, eo.tv)({
          slots: {
            base: [
              'z-0',
              'relative',
              'bg-transparent',
              "before:content-['']",
              'before:hidden',
              'before:z-[-1]',
              'before:absolute',
              'before:rotate-45',
              'before:w-2.5',
              'before:h-2.5',
              'before:rounded-sm',
              'data-[arrow=true]:before:block',
              'data-[placement=top]:before:-bottom-[calc(theme(spacing.5)/4_-_1.5px)]',
              'data-[placement=top]:before:left-1/2',
              'data-[placement=top]:before:-translate-x-1/2',
              'data-[placement=top-start]:before:-bottom-[calc(theme(spacing.5)/4_-_1.5px)]',
              'data-[placement=top-start]:before:left-3',
              'data-[placement=top-end]:before:-bottom-[calc(theme(spacing.5)/4_-_1.5px)]',
              'data-[placement=top-end]:before:right-3',
              'data-[placement=bottom]:before:-top-[calc(theme(spacing.5)/4_-_1.5px)]',
              'data-[placement=bottom]:before:left-1/2',
              'data-[placement=bottom]:before:-translate-x-1/2',
              'data-[placement=bottom-start]:before:-top-[calc(theme(spacing.5)/4_-_1.5px)]',
              'data-[placement=bottom-start]:before:left-3',
              'data-[placement=bottom-end]:before:-top-[calc(theme(spacing.5)/4_-_1.5px)]',
              'data-[placement=bottom-end]:before:right-3',
              'data-[placement=left]:before:-right-[calc(theme(spacing.5)/4_-_2px)]',
              'data-[placement=left]:before:top-1/2',
              'data-[placement=left]:before:-translate-y-1/2',
              'data-[placement=left-start]:before:-right-[calc(theme(spacing.5)/4_-_3px)]',
              'data-[placement=left-start]:before:top-1/4',
              'data-[placement=left-end]:before:-right-[calc(theme(spacing.5)/4_-_3px)]',
              'data-[placement=left-end]:before:bottom-1/4',
              'data-[placement=right]:before:-left-[calc(theme(spacing.5)/4_-_2px)]',
              'data-[placement=right]:before:top-1/2',
              'data-[placement=right]:before:-translate-y-1/2',
              'data-[placement=right-start]:before:-left-[calc(theme(spacing.5)/4_-_3px)]',
              'data-[placement=right-start]:before:top-1/4',
              'data-[placement=right-end]:before:-left-[calc(theme(spacing.5)/4_-_3px)]',
              'data-[placement=right-end]:before:bottom-1/4',
              ...el.Dh,
            ],
            content: [
              'z-10',
              'px-2.5',
              'py-1',
              'w-full',
              'inline-flex',
              'flex-col',
              'items-center',
              'justify-center',
              'box-border',
              'subpixel-antialiased',
              'outline-none',
              'box-border',
            ],
            trigger: ['z-10'],
            backdrop: ['hidden'],
            arrow: [],
          },
          variants: {
            size: { sm: { content: 'text-tiny' }, md: { content: 'text-small' }, lg: { content: 'text-medium' } },
            color: {
              default: { base: 'before:bg-content1 before:shadow-small', content: 'bg-content1' },
              foreground: { base: 'before:bg-foreground', content: er.J.solid.foreground },
              primary: { base: 'before:bg-primary', content: er.J.solid.primary },
              secondary: { base: 'before:bg-secondary', content: er.J.solid.secondary },
              success: { base: 'before:bg-success', content: er.J.solid.success },
              warning: { base: 'before:bg-warning', content: er.J.solid.warning },
              danger: { base: 'before:bg-danger', content: er.J.solid.danger },
            },
            radius: {
              none: { content: 'rounded-none' },
              sm: { content: 'rounded-small' },
              md: { content: 'rounded-medium' },
              lg: { content: 'rounded-large' },
              full: { content: 'rounded-full' },
            },
            shadow: {
              sm: { content: 'shadow-small' },
              md: { content: 'shadow-medium' },
              lg: { content: 'shadow-large' },
            },
            backdrop: {
              transparent: {},
              opaque: { backdrop: 'bg-overlay/50 backdrop-opacity-disabled' },
              blur: { backdrop: 'backdrop-blur-sm backdrop-saturate-150 bg-overlay/30' },
            },
            triggerScaleOnOpen: {
              true: { trigger: ['aria-expanded:scale-[0.97]', 'aria-expanded:opacity-70', 'subpixel-antialiased'] },
              false: {},
            },
            disableAnimation: { true: { base: 'animate-none' } },
            isTriggerDisabled: { true: { trigger: 'opacity-disabled pointer-events-none' }, false: {} },
          },
          defaultVariants: {
            color: 'default',
            radius: 'lg',
            size: 'md',
            shadow: 'md',
            backdrop: 'transparent',
            triggerScaleOnOpen: !0,
          },
          compoundVariants: [
            { backdrop: ['opaque', 'blur'], class: { backdrop: 'block w-full h-full fixed inset-0 -z-30' } },
          ],
        }),
        ea = n(2285),
        es = n(65263),
        eu = n(53640);
      function ec(e) {
        var t, n, h;
        let v = (0, et.w)(),
          [y, b] = (0, en.oe)(e, ei.variantKeys),
          {
            as: V,
            ref: $,
            children: er,
            state: eo,
            triggerRef: el,
            scrollRef: ec,
            defaultOpen: ed,
            onOpenChange: ef,
            isOpen: ep,
            isNonModal: eg = !0,
            shouldFlip: eh = !0,
            containerPadding: ev = 12,
            shouldBlockScroll: em = !1,
            isDismissable: ey = !0,
            shouldCloseOnBlur: eb,
            portalContainer: ew,
            updatePositionDeps: ex,
            dialogProps: eE,
            placement: eK = 'top',
            triggerType: eS = 'dialog',
            showArrow: eD = !1,
            offset: eC = 7,
            crossOffset: ek = 0,
            boundaryElement: eT,
            isKeyboardDismissDisabled: eP,
            shouldCloseOnInteractOutside: eL,
            shouldCloseOnScroll: eN,
            motionProps: eA,
            className: eR,
            classNames: eF,
            onClose: eM,
            ...eB
          } = y,
          eI = (0, z.gy)($),
          eO = (0, o.useRef)(null),
          ez = (0, o.useRef)(!1),
          e_ = el || eO,
          eW = null != (n = null != (t = e.disableAnimation) ? t : null == v ? void 0 : v.disableAnimation) && n,
          eH = (0, _.d)({
            isOpen: ep,
            defaultOpen: ed,
            onOpenChange: (e) => {
              (null == ef || ef(e), e || null == eM || eM());
            },
          }),
          ej = eo || eH,
          {
            popoverProps: eV,
            underlayProps: eY,
            placement: eU,
          } = (function (e, t) {
            let {
                triggerRef: n,
                popoverRef: r,
                showArrow: d,
                offset: h = 7,
                crossOffset: v = 0,
                scrollRef: y,
                shouldFlip: b,
                boundaryElement: z,
                isDismissable: _ = !0,
                shouldCloseOnBlur: W = !0,
                shouldCloseOnScroll: H = !0,
                placement: j = 'top',
                containerPadding: V,
                shouldCloseOnInteractOutside: Y,
                isNonModal: U,
                isKeyboardDismissDisabled: $,
                updatePositionDeps: q = [],
                ...J
              } = e,
              G = null == U || U,
              { overlayProps: X, underlayProps: Z } = (function (e, t) {
                let {
                  onClose: n,
                  shouldCloseOnBlur: r,
                  isOpen: d,
                  isDismissable: f = !1,
                  isKeyboardDismissDisabled: p = !1,
                  shouldCloseOnInteractOutside: g,
                } = e;
                (0, o.useEffect)(
                  () => (
                    d && c.push(t),
                    () => {
                      let e = c.indexOf(t);
                      e >= 0 && c.splice(e, 1);
                    }
                  ),
                  [d, t],
                );
                let h = () => {
                  c[c.length - 1] === t && n && n();
                };
                !(function (e) {
                  let { ref: t, onInteractOutside: n, isDisabled: r, onInteractOutsideStart: l } = e,
                    u = (0, o.useRef)({ isPointerDown: !1, ignoreEmulatedMouseEvents: !1 }),
                    c = (0, i.i)((e) => {
                      n && s(e, t) && (l && l(e), (u.current.isPointerDown = !0));
                    }),
                    d = (0, i.i)((e) => {
                      n && n(e);
                    });
                  (0, o.useEffect)(() => {
                    let e = u.current;
                    if (r) return;
                    let n = t.current,
                      o = (0, a.r)(n);
                    if ('undefined' != typeof PointerEvent) {
                      let n = (n) => {
                        (e.isPointerDown && s(n, t) && d(n), (e.isPointerDown = !1));
                      };
                      return (
                        o.addEventListener('pointerdown', c, !0),
                        o.addEventListener('pointerup', n, !0),
                        () => {
                          (o.removeEventListener('pointerdown', c, !0), o.removeEventListener('pointerup', n, !0));
                        }
                      );
                    }
                    {
                      let n = (n) => {
                          (e.ignoreEmulatedMouseEvents
                            ? (e.ignoreEmulatedMouseEvents = !1)
                            : e.isPointerDown && s(n, t) && d(n),
                            (e.isPointerDown = !1));
                        },
                        r = (n) => {
                          ((e.ignoreEmulatedMouseEvents = !0),
                            e.isPointerDown && s(n, t) && d(n),
                            (e.isPointerDown = !1));
                        };
                      return (
                        o.addEventListener('mousedown', c, !0),
                        o.addEventListener('mouseup', n, !0),
                        o.addEventListener('touchstart', c, !0),
                        o.addEventListener('touchend', r, !0),
                        () => {
                          (o.removeEventListener('mousedown', c, !0),
                            o.removeEventListener('mouseup', n, !0),
                            o.removeEventListener('touchstart', c, !0),
                            o.removeEventListener('touchend', r, !0));
                        }
                      );
                    }
                  }, [t, r, c, d]);
                })({
                  ref: t,
                  onInteractOutside:
                    f && d
                      ? (e) => {
                          (!g || g(e.target)) &&
                            (c[c.length - 1] === t && (e.stopPropagation(), e.preventDefault()), h());
                        }
                      : void 0,
                  onInteractOutsideStart: (e) => {
                    (!g || g(e.target)) && c[c.length - 1] === t && (e.stopPropagation(), e.preventDefault());
                  },
                });
                let { focusWithinProps: v } = (0, u.L)({
                  isDisabled: !r,
                  onBlurWithin: (e) => {
                    !(!e.relatedTarget || (0, l.cW)(e.relatedTarget)) &&
                      (!g || g(e.relatedTarget)) &&
                      (null == n || n());
                  },
                });
                return {
                  overlayProps: {
                    onKeyDown: (e) => {
                      'Escape' !== e.key ||
                        p ||
                        e.nativeEvent.isComposing ||
                        (e.stopPropagation(), e.preventDefault(), h());
                    },
                    ...v,
                  },
                  underlayProps: {
                    onPointerDown: (e) => {
                      e.target === e.currentTarget && e.preventDefault();
                    },
                  },
                };
              })(
                {
                  isOpen: t.isOpen,
                  onClose: t.close,
                  shouldCloseOnBlur: W,
                  isDismissable: _,
                  isKeyboardDismissDisabled: $,
                  shouldCloseOnInteractOutside: Y || ((e) => (0, R.J)(e, n, t)),
                },
                r,
              ),
              {
                overlayProps: Q,
                arrowProps: ee,
                placement: et,
                updatePosition: en,
              } = (function (e) {
                var t, n;
                let { direction: r } = (0, N.j)(),
                  {
                    arrowSize: l = 0,
                    targetRef: i,
                    overlayRef: a,
                    scrollRef: s = a,
                    placement: u = 'bottom',
                    containerPadding: c = 12,
                    shouldFlip: d = !0,
                    boundaryElement: h = 'undefined' != typeof document ? document.body : null,
                    offset: v = 0,
                    crossOffset: y = 0,
                    shouldUpdatePosition: b = !0,
                    isOpen: R = !0,
                    onClose: F,
                    maxHeight: M,
                    arrowBoundaryOffset: B = 0,
                  } = e,
                  [I, O] = (0, o.useState)(null),
                  z = [b, u, a.current, i.current, s.current, c, d, h, v, y, R, r, M, B, l],
                  _ = (0, o.useRef)(null == A ? void 0 : A.scale);
                (0, o.useEffect)(() => {
                  R && (_.current = null == A ? void 0 : A.scale);
                }, [R]);
                let W = (0, o.useCallback)(() => {
                  var e, t, n, o, T;
                  if (!1 === b || !R || !a.current || !i.current || !h || (null == A ? void 0 : A.scale) !== _.current)
                    return;
                  let P = null;
                  if (s.current && s.current.contains(document.activeElement)) {
                    let r = null === (e = document.activeElement) || void 0 === e ? void 0 : e.getBoundingClientRect(),
                      o = s.current.getBoundingClientRect();
                    (P = {
                      type: 'top',
                      offset: (null !== (t = null == r ? void 0 : r.top) && void 0 !== t ? t : 0) - o.top,
                    }).offset >
                      o.height / 2 &&
                      ((P.type = 'bottom'),
                      (P.offset = (null !== (n = null == r ? void 0 : r.bottom) && void 0 !== n ? n : 0) - o.bottom));
                  }
                  let L = a.current;
                  !M &&
                    a.current &&
                    ((L.style.top = '0px'),
                    (L.style.bottom = ''),
                    (L.style.maxHeight =
                      (null !== (T = null === (o = window.visualViewport) || void 0 === o ? void 0 : o.height) &&
                      void 0 !== T
                        ? T
                        : window.innerHeight) + 'px'));
                  let N = (function (e) {
                    var t, n, r, o;
                    let l;
                    let {
                        placement: i,
                        targetNode: a,
                        overlayNode: s,
                        scrollNode: u,
                        padding: c,
                        shouldFlip: d,
                        boundaryElement: h,
                        offset: v,
                        crossOffset: y,
                        maxHeight: b,
                        arrowSize: T = 0,
                        arrowBoundaryOffset: P = 0,
                      } = e,
                      L =
                        s instanceof HTMLElement
                          ? (function (e) {
                              let t = e.offsetParent;
                              if (
                                (t &&
                                  t === document.body &&
                                  'static' === window.getComputedStyle(t).position &&
                                  !k(t) &&
                                  (t = document.documentElement),
                                null == t)
                              )
                                for (t = e.parentElement; t && !k(t); ) t = t.parentElement;
                              return t || document.documentElement;
                            })(s)
                          : document.documentElement,
                      N = L === document.documentElement,
                      A = window.getComputedStyle(L).position,
                      R = N ? D(a) : C(a, L);
                    if (!N) {
                      let { marginTop: e, marginLeft: t } = window.getComputedStyle(a);
                      ((R.top += parseInt(e, 10) || 0), (R.left += parseInt(t, 10) || 0));
                    }
                    let F = D(s),
                      M = {
                        top: parseInt((l = window.getComputedStyle(s)).marginTop, 10) || 0,
                        bottom: parseInt(l.marginBottom, 10) || 0,
                        left: parseInt(l.marginLeft, 10) || 0,
                        right: parseInt(l.marginRight, 10) || 0,
                      };
                    ((F.width +=
                      (null !== (t = M.left) && void 0 !== t ? t : 0) +
                      (null !== (n = M.right) && void 0 !== n ? n : 0)),
                      (F.height +=
                        (null !== (r = M.top) && void 0 !== r ? r : 0) +
                        (null !== (o = M.bottom) && void 0 !== o ? o : 0)));
                    let B = { top: u.scrollTop, left: u.scrollLeft, width: u.scrollWidth, height: u.scrollHeight },
                      I = w(h),
                      O = w(L),
                      z = 'BODY' === h.tagName ? D(L) : C(L, h);
                    return (
                      'HTML' === L.tagName && 'BODY' === h.tagName && ((O.scroll.top = 0), (O.scroll.left = 0)),
                      (function (e, t, n, r, o, l, i, a, s, u, c, d, h, v, y, b) {
                        var w, D, C, k;
                        let T = E(e),
                          { size: P, crossAxis: L, crossSize: N, placement: A, crossPlacement: R } = T,
                          F = K(t, a, n, T, c, d, u, h, y, b),
                          M = c,
                          B = S(a, u, t, o, l + c, T);
                        if (i && r[P] > B) {
                          let e = E(`${g[A]} ${R}`),
                            r = K(t, a, n, e, c, d, u, h, y, b);
                          S(a, u, t, o, l + c, e) > B && ((T = e), (F = r), (M = c));
                        }
                        let I = 'bottom';
                        'top' === T.axis
                          ? 'top' === T.placement
                            ? (I = 'top')
                            : 'bottom' === T.placement && (I = 'bottom')
                          : 'top' === T.crossAxis &&
                            ('top' === T.crossPlacement
                              ? (I = 'bottom')
                              : 'bottom' === T.crossPlacement && (I = 'top'));
                        let O = x(L, F[L], n[N], a, s, l, u);
                        F[L] += O;
                        let z = (function (e, t, n, r, o, l, i, a) {
                          var s, u, c, d, f, p, g;
                          let h = r ? n.height : t[m.height],
                            v =
                              null != e.top
                                ? n.top + e.top
                                : n.top + (h - (null !== (s = e.bottom) && void 0 !== s ? s : 0) - i),
                            y =
                              'top' !== a
                                ? Math.max(
                                    0,
                                    t.height +
                                      t.top +
                                      (null !== (u = t.scroll.top) && void 0 !== u ? u : 0) -
                                      v -
                                      ((null !== (c = o.top) && void 0 !== c ? c : 0) +
                                        (null !== (d = o.bottom) && void 0 !== d ? d : 0) +
                                        l),
                                  )
                                : Math.max(
                                    0,
                                    v +
                                      i -
                                      (t.top + (null !== (f = t.scroll.top) && void 0 !== f ? f : 0)) -
                                      ((null !== (p = o.top) && void 0 !== p ? p : 0) +
                                        (null !== (g = o.bottom) && void 0 !== g ? g : 0) +
                                        l),
                                  );
                          return Math.min(t.height - 2 * l, y);
                        })(F, a, u, h, o, l, n.height, I);
                        (v && v < z && (z = v),
                          (n.height = Math.min(n.height, z)),
                          (O = x(L, (F = K(t, a, n, T, M, d, u, h, y, b))[L], n[N], a, s, l, u)),
                          (F[L] += O));
                        let _ = {},
                          W = t[L] + 0.5 * t[N] - F[L] - o[p[L]],
                          H = y / 2 + b,
                          j =
                            'left' === p[L]
                              ? (null !== (w = o.left) && void 0 !== w ? w : 0) +
                                (null !== (D = o.right) && void 0 !== D ? D : 0)
                              : (null !== (C = o.top) && void 0 !== C ? C : 0) +
                                (null !== (k = o.bottom) && void 0 !== k ? k : 0),
                          V = n[N] - j - y / 2 - b,
                          Y = f(W, t[L] + y / 2 - (F[L] + o[p[L]]), t[L] + t[N] - y / 2 - (F[L] + o[p[L]]));
                        return (
                          (_[L] = f(Y, H, V)),
                          {
                            position: F,
                            maxHeight: z,
                            arrowOffsetLeft: _.left,
                            arrowOffsetTop: _.top,
                            placement: T.placement,
                          }
                        );
                      })(i, R, F, B, M, c, d, I, O, z, v, y, !!A && 'static' !== A, b, T, P)
                    );
                  })({
                    placement:
                      'rtl' === r
                        ? u.replace('start', 'right').replace('end', 'left')
                        : u.replace('start', 'left').replace('end', 'right'),
                    overlayNode: a.current,
                    targetNode: i.current,
                    scrollNode: s.current || a.current,
                    padding: c,
                    shouldFlip: d,
                    boundaryElement: h,
                    offset: v,
                    crossOffset: y,
                    maxHeight: M,
                    arrowSize: l,
                    arrowBoundaryOffset: B,
                  });
                  if (N.position) {
                    if (
                      ((L.style.top = ''),
                      (L.style.bottom = ''),
                      (L.style.left = ''),
                      (L.style.right = ''),
                      Object.keys(N.position).forEach((e) => (L.style[e] = N.position[e] + 'px')),
                      (L.style.maxHeight = null != N.maxHeight ? N.maxHeight + 'px' : ''),
                      P && document.activeElement && s.current)
                    ) {
                      let e = document.activeElement.getBoundingClientRect(),
                        t = s.current.getBoundingClientRect(),
                        n = e[P.type] - t[P.type];
                      s.current.scrollTop += n - P.offset;
                    }
                    O(N);
                  }
                }, z);
                ((0, P.b)(W, z),
                  (0, P.b)(
                    () => (
                      window.addEventListener('resize', W, !1),
                      () => {
                        window.removeEventListener('resize', W, !1);
                      }
                    ),
                    [W],
                  ),
                  L({ ref: a, onResize: W }),
                  L({ ref: i, onResize: W }));
                let H = (0, o.useRef)(!1);
                (0, P.b)(() => {
                  let e;
                  let t = () => {
                      ((H.current = !0),
                        clearTimeout(e),
                        (e = setTimeout(() => {
                          H.current = !1;
                        }, 500)),
                        W());
                    },
                    n = () => {
                      H.current && t();
                    };
                  return (
                    null == A || A.addEventListener('resize', t),
                    null == A || A.addEventListener('scroll', n),
                    () => {
                      (null == A || A.removeEventListener('resize', t),
                        null == A || A.removeEventListener('scroll', n));
                    }
                  );
                }, [W]);
                let j = (0, o.useCallback)(() => {
                  H.current || null == F || F();
                }, [F, H]);
                return (
                  (0, T.O)({ triggerRef: i, isOpen: R, onClose: F && j }),
                  {
                    overlayProps: {
                      style: {
                        position: 'absolute',
                        zIndex: 1e5,
                        ...(null == I ? void 0 : I.position),
                        maxHeight: null !== (t = null == I ? void 0 : I.maxHeight) && void 0 !== t ? t : '100vh',
                      },
                    },
                    placement: null !== (n = null == I ? void 0 : I.placement) && void 0 !== n ? n : null,
                    arrowProps: {
                      'aria-hidden': 'true',
                      role: 'presentation',
                      style: {
                        left: null == I ? void 0 : I.arrowOffsetLeft,
                        top: null == I ? void 0 : I.arrowOffsetTop,
                      },
                    },
                    updatePosition: W,
                  }
                );
              })({
                ...J,
                shouldFlip: b,
                crossOffset: v,
                targetRef: n,
                overlayRef: r,
                isOpen: t.isOpen,
                scrollRef: y,
                boundaryElement: z,
                containerPadding: V,
                placement: (0, F.Yx)(j),
                offset: d ? h + 3 : h,
                onClose: G && H ? t.close : () => {},
              });
            return (
              (0, O.G)(() => {
                q.length && en();
              }, q),
              (0, o.useEffect)(() => {
                if (t.isOpen && !G && r.current)
                  return (function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document.body,
                      n = new Set(e),
                      r = new Set(),
                      o = (e) => {
                        for (let t of e.querySelectorAll('[data-live-announcer], [data-react-aria-top-layer]'))
                          n.add(t);
                        let t = (e) => {
                            if (
                              n.has(e) ||
                              (e.parentElement &&
                                r.has(e.parentElement) &&
                                'row' !== e.parentElement.getAttribute('role'))
                            )
                              return NodeFilter.FILTER_REJECT;
                            for (let t of n) if (e.contains(t)) return NodeFilter.FILTER_SKIP;
                            return NodeFilter.FILTER_ACCEPT;
                          },
                          o = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: t }),
                          i = t(e);
                        if ((i === NodeFilter.FILTER_ACCEPT && l(e), i !== NodeFilter.FILTER_REJECT)) {
                          let e = o.nextNode();
                          for (; null != e; ) (l(e), (e = o.nextNode()));
                        }
                      },
                      l = (e) => {
                        var t;
                        let n = null != (t = M.get(e)) ? t : 0;
                        ('true' !== e.getAttribute('aria-hidden') || 0 !== n) &&
                          (0 === n && e.setAttribute('aria-hidden', 'true'), r.add(e), M.set(e, n + 1));
                      };
                    (B.length && B[B.length - 1].disconnect(), o(t));
                    let i = new MutationObserver((e) => {
                      for (let t of e)
                        if (
                          'childList' === t.type &&
                          0 !== t.addedNodes.length &&
                          ![...n, ...r].some((e) => e.contains(t.target))
                        ) {
                          for (let e of t.removedNodes) e instanceof Element && (n.delete(e), r.delete(e));
                          for (let e of t.addedNodes)
                            (e instanceof HTMLElement || e instanceof SVGElement) &&
                            ('true' === e.dataset.liveAnnouncer || 'true' === e.dataset.reactAriaTopLayer)
                              ? n.add(e)
                              : e instanceof Element && o(e);
                        }
                    });
                    i.observe(t, { childList: !0, subtree: !0 });
                    let a = {
                      observe() {
                        i.observe(t, { childList: !0, subtree: !0 });
                      },
                      disconnect() {
                        i.disconnect();
                      },
                    };
                    return (
                      B.push(a),
                      () => {
                        for (let e of (i.disconnect(), r)) {
                          let t = M.get(e);
                          null != t && (1 === t ? (e.removeAttribute('aria-hidden'), M.delete(e)) : M.set(e, t - 1));
                        }
                        a === B[B.length - 1]
                          ? (B.pop(), B.length && B[B.length - 1].observe())
                          : B.splice(B.indexOf(a), 1);
                      }
                    );
                  })([r.current]);
              }, [G, t.isOpen, r]),
              { popoverProps: (0, I.d)(X, Q), arrowProps: ee, underlayProps: Z, placement: et }
            );
          })(
            {
              triggerRef: e_,
              isNonModal: eg,
              popoverRef: eI,
              placement: eK,
              offset: eC,
              scrollRef: ec,
              isDismissable: ey,
              shouldCloseOnBlur: eb,
              boundaryElement: eT,
              crossOffset: ek,
              shouldFlip: eh,
              containerPadding: ev,
              updatePositionDeps: ex,
              isKeyboardDismissDisabled: eP,
              shouldCloseOnScroll: eN,
              shouldCloseOnInteractOutside: eL,
            },
            ej,
          ),
          e$ = (0, o.useMemo)(() => (eU ? ((0, F.Yv)(eU, eK) ? eU : eK) : null), [eU, eK]),
          { triggerProps: eq } = (0, H.I)({ type: eS }, ej, e_),
          { isFocusVisible: eJ, isFocused: eG, focusProps: eX } = (0, W.F)(),
          eZ = (0, o.useMemo)(() => ei({ ...b }), [(0, ea.Xx)(b)]),
          eQ = (0, es.W)(null == eF ? void 0 : eF.base, eR);
        !(function (e = {}) {
          let { isDisabled: t } = e;
          (0, P.b)(() => {
            if (!t) {
              let e, t, n, o, l;
              return (
                1 == ++q &&
                  (r = (0, d.gn)()
                    ? ((n = null),
                      (o = () => {
                        if (n) return;
                        let e = window.pageXOffset,
                          t = window.pageYOffset;
                        ((n = (0, j.t)(
                          G(window, 'scroll', () => {
                            window.scrollTo(0, 0);
                          }),
                          J(
                            document.documentElement,
                            'paddingRight',
                            `${window.innerWidth - document.documentElement.clientWidth}px`,
                          ),
                          J(document.documentElement, 'overflow', 'hidden'),
                          J(document.body, 'marginTop', `-${t}px`),
                          () => {
                            window.scrollTo(e, t);
                          },
                        )),
                          window.scrollTo(0, 0));
                      }),
                      (l = (0, j.t)(
                        G(
                          document,
                          'touchstart',
                          (n) => {
                            ((e = Y(n.target, !0)) !== document.documentElement || e !== document.body) &&
                              e instanceof HTMLElement &&
                              'auto' === window.getComputedStyle(e).overscrollBehavior &&
                              (t = J(e, 'overscrollBehavior', 'contain'));
                          },
                          { passive: !1, capture: !0 },
                        ),
                        G(
                          document,
                          'touchmove',
                          (t) => {
                            if (!e || e === document.documentElement || e === document.body) {
                              t.preventDefault();
                              return;
                            }
                            e.scrollHeight === e.clientHeight && e.scrollWidth === e.clientWidth && t.preventDefault();
                          },
                          { passive: !1, capture: !0 },
                        ),
                        G(
                          document,
                          'touchend',
                          (e) => {
                            let n = e.target;
                            (Z(n) &&
                              n !== document.activeElement &&
                              (e.preventDefault(),
                              o(),
                              (n.style.transform = 'translateY(-2000px)'),
                              n.focus(),
                              requestAnimationFrame(() => {
                                n.style.transform = '';
                              })),
                              t && t());
                          },
                          { passive: !1, capture: !0 },
                        ),
                        G(
                          document,
                          'focus',
                          (e) => {
                            let t = e.target;
                            Z(t) &&
                              (o(),
                              (t.style.transform = 'translateY(-2000px)'),
                              requestAnimationFrame(() => {
                                ((t.style.transform = ''),
                                  U &&
                                    (U.height < window.innerHeight
                                      ? requestAnimationFrame(() => {
                                          X(t);
                                        })
                                      : U.addEventListener('resize', () => X(t), { once: !0 })));
                              }));
                          },
                          !0,
                        ),
                      )),
                      () => {
                        (null == t || t(), null == n || n(), l());
                      })
                    : (0, j.t)(
                        J(
                          document.documentElement,
                          'paddingRight',
                          `${window.innerWidth - document.documentElement.clientWidth}px`,
                        ),
                        J(document.documentElement, 'overflow', 'hidden'),
                      )),
                () => {
                  0 == --q && r();
                }
              );
            }
          }, [t]);
        })({ isDisabled: !(em && ej.isOpen) });
        let e0 = (0, o.useCallback)(
            function () {
              let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              return {
                'data-slot': 'content',
                'data-open': (0, eu.PB)(ej.isOpen),
                'data-arrow': (0, eu.PB)(eD),
                'data-placement': eU ? (0, F.sK)(eU, eK) : void 0,
                className: eZ.content({ class: (0, es.W)(null == eF ? void 0 : eF.content, e.className) }),
              };
            },
            [eZ, ej.isOpen, eD, e$, eK, eF, eU],
          ),
          e4 = (0, o.useCallback)(
            (t) => {
              var n;
              let r;
              return (
                'touch' === t.pointerType &&
                ((null == e ? void 0 : e.backdrop) === 'blur' || (null == e ? void 0 : e.backdrop) === 'opaque')
                  ? (r = setTimeout(() => {
                      ez.current = !0;
                    }, 100))
                  : (ez.current = !0),
                null == (n = eq.onPress) || n.call(eq, t),
                () => {
                  clearTimeout(r);
                }
              );
            },
            [null == eq ? void 0 : eq.onPress],
          ),
          e1 = (0, o.useCallback)(
            function () {
              let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                { isDisabled: n, ...r } = e;
              return {
                'data-slot': 'trigger',
                ...(0, I.d)({ 'aria-haspopup': 'dialog' }, eq, r),
                onPress: e4,
                isDisabled: n,
                className: eZ.trigger({
                  class: (0, es.W)(null == eF ? void 0 : eF.trigger, e.className),
                  isTriggerDisabled: n,
                }),
                ref: (function (...e) {
                  return 1 === e.length && e[0]
                    ? e[0]
                    : (t) => {
                        for (let n of e) 'function' == typeof n ? n(t) : null != n && (n.current = t);
                      };
                })(t, e_),
              };
            },
            [ej, eq, e4, e_],
          ),
          e3 = (0, o.useCallback)(
            function () {
              let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              return {
                'data-slot': 'backdrop',
                className: eZ.backdrop({ class: null == eF ? void 0 : eF.backdrop }),
                onClick: (e) => {
                  if (!ez.current) {
                    e.preventDefault();
                    return;
                  }
                  (ej.close(), (ez.current = !1));
                },
                ...eY,
                ...e,
              };
            },
            [eZ, ej.isOpen, eF, eY],
          );
        return (
          (0, o.useEffect)(() => {
            if (ej.isOpen && (null == eI ? void 0 : eI.current))
              return (function (e, t = document.body) {
                let n = new Set(e),
                  r = new Set(),
                  o = (e) => {
                    for (let t of e.querySelectorAll('[data-live-announcer], [data-react-aria-top-layer]')) n.add(t);
                    let t = (e) => {
                        if (
                          n.has(e) ||
                          (e.parentElement && r.has(e.parentElement) && 'row' !== e.parentElement.getAttribute('role'))
                        )
                          return NodeFilter.FILTER_REJECT;
                        for (let t of n) if (e.contains(t)) return NodeFilter.FILTER_SKIP;
                        return NodeFilter.FILTER_ACCEPT;
                      },
                      o = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: t }),
                      i = t(e);
                    if ((i === NodeFilter.FILTER_ACCEPT && l(e), i !== NodeFilter.FILTER_REJECT)) {
                      let e = o.nextNode();
                      for (; null != e; ) (l(e), (e = o.nextNode()));
                    }
                  },
                  l = (e) => {
                    var t;
                    let n = null !== (t = Q.get(e)) && void 0 !== t ? t : 0;
                    ('true' !== e.getAttribute('aria-hidden') || 0 !== n) &&
                      (0 === n && e.setAttribute('aria-hidden', 'true'), r.add(e), Q.set(e, n + 1));
                  };
                (ee.length && ee[ee.length - 1].disconnect(), o(t));
                let i = new MutationObserver((e) => {
                  for (let t of e)
                    if (
                      'childList' === t.type &&
                      0 !== t.addedNodes.length &&
                      ![...n, ...r].some((e) => e.contains(t.target))
                    ) {
                      for (let e of t.removedNodes) e instanceof Element && (n.delete(e), r.delete(e));
                      for (let e of t.addedNodes)
                        (e instanceof HTMLElement || e instanceof SVGElement) &&
                        ('true' === e.dataset.liveAnnouncer || 'true' === e.dataset.reactAriaTopLayer)
                          ? n.add(e)
                          : e instanceof Element && o(e);
                    }
                });
                i.observe(t, { childList: !0, subtree: !0 });
                let a = {
                  observe() {
                    i.observe(t, { childList: !0, subtree: !0 });
                  },
                  disconnect() {
                    i.disconnect();
                  },
                };
                return (
                  ee.push(a),
                  () => {
                    for (let e of (i.disconnect(), r)) {
                      let t = Q.get(e);
                      null != t && (1 === t ? (e.removeAttribute('aria-hidden'), Q.delete(e)) : Q.set(e, t - 1));
                    }
                    a === ee[ee.length - 1]
                      ? (ee.pop(), ee.length && ee[ee.length - 1].observe())
                      : ee.splice(ee.indexOf(a), 1);
                  }
                );
              })([null == eI ? void 0 : eI.current]);
          }, [ej.isOpen, eI]),
          {
            state: ej,
            Component: V || 'div',
            children: er,
            classNames: eF,
            showArrow: eD,
            triggerRef: e_,
            placement: e$,
            isNonModal: eg,
            popoverRef: eI,
            portalContainer: ew,
            isOpen: ej.isOpen,
            onClose: ej.close,
            disableAnimation: eW,
            shouldBlockScroll: em,
            backdrop: null != (h = e.backdrop) ? h : 'transparent',
            motionProps: eA,
            getBackdropProps: e3,
            getPopoverProps: function () {
              let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              return { ref: eI, ...(0, I.d)(eV, eB, e), style: (0, I.d)(eV.style, eB.style, e.style) };
            },
            getTriggerProps: e1,
            getDialogProps: function () {
              let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              return {
                'data-slot': 'base',
                'data-open': (0, eu.PB)(ej.isOpen),
                'data-focus': (0, eu.PB)(eG),
                'data-arrow': (0, eu.PB)(eD),
                'data-focus-visible': (0, eu.PB)(eJ),
                'data-placement': eU ? (0, F.sK)(eU, eK) : void 0,
                ...(0, I.d)(eX, eE, e),
                className: eZ.base({ class: (0, es.W)(eQ) }),
                style: { outline: 'none' },
              };
            },
            getContentProps: e0,
          }
        );
      }
    },
    28764: function (e, t, n) {
      n.d(t, {
        D9: function () {
          return i;
        },
        Dk: function () {
          return a;
        },
        GI: function () {
          return l;
        },
      });
      var r = n(75760),
        o = n(92481),
        l = (0, r.tv)({
          slots: {
            base: 'w-full relative flex flex-col gap-1 p-1 overflow-clip',
            list: 'w-full flex flex-col gap-0.5 outline-none',
            emptyContent: ['h-10', 'px-2', 'py-1.5', 'w-full', 'h-full', 'text-foreground-400', 'text-start'],
          },
        }),
        i = (0, r.tv)({
          slots: {
            base: [
              'flex',
              'group',
              'gap-2',
              'items-center',
              'justify-between',
              'relative',
              'px-2',
              'py-1.5',
              'w-full',
              'h-full',
              'box-border',
              'rounded-small',
              'subpixel-antialiased',
              'outline-none',
              'cursor-pointer',
              'tap-highlight-transparent',
              ...o.Dh,
              'data-[focus-visible=true]:dark:ring-offset-background-content1',
            ],
            wrapper: 'w-full flex flex-col items-start justify-center',
            title: 'flex-1 text-small font-normal',
            description: ['w-full', 'text-tiny', 'text-foreground-500', 'group-hover:text-current'],
            selectedIcon: ['text-inherit', 'w-3', 'h-3', 'flex-shrink-0'],
            shortcut: [
              'px-1',
              'py-0.5',
              'rounded',
              'font-sans',
              'text-foreground-500',
              'text-tiny',
              'border-small',
              'border-default-300',
              'group-hover:border-current',
            ],
          },
          variants: {
            variant: {
              solid: { base: '' },
              bordered: { base: 'border-medium border-transparent bg-transparent' },
              light: { base: 'bg-transparent' },
              faded: {
                base: [
                  'border-small border-transparent hover:border-default data-[hover=true]:bg-default-100',
                  'data-[selectable=true]:focus:border-default data-[selectable=true]:focus:bg-default-100',
                ],
              },
              flat: { base: '' },
              shadow: { base: 'data-[hover=true]:shadow-lg' },
            },
            color: { default: {}, primary: {}, secondary: {}, success: {}, warning: {}, danger: {} },
            showDivider: {
              true: {
                base: [
                  'mb-1.5',
                  "after:content-['']",
                  'after:absolute',
                  'after:-bottom-1',
                  'after:left-0',
                  'after:right-0',
                  'after:h-divider',
                  'after:bg-divider',
                ],
              },
              false: {},
            },
            isDisabled: { true: { base: 'opacity-disabled pointer-events-none' } },
            disableAnimation: { true: {}, false: { base: 'data-[hover=true]:transition-colors' } },
            hasTitleTextChild: { true: { title: 'truncate' } },
            hasDescriptionTextChild: { true: { description: 'truncate' } },
          },
          defaultVariants: { variant: 'solid', color: 'default', showDivider: !1 },
          compoundVariants: [
            {
              variant: 'solid',
              color: 'default',
              class: {
                base: [
                  'data-[hover=true]:bg-default',
                  'data-[hover=true]:text-default-foreground',
                  'data-[selectable=true]:focus:bg-default',
                  'data-[selectable=true]:focus:text-default-foreground',
                ],
              },
            },
            {
              variant: 'solid',
              color: 'primary',
              class: {
                base: [
                  'data-[hover=true]:bg-primary data-[hover=true]:text-primary-foreground',
                  'data-[selectable=true]:focus:bg-primary data-[selectable=true]:focus:text-primary-foreground',
                ],
              },
            },
            {
              variant: 'solid',
              color: 'secondary',
              class: {
                base: [
                  'data-[hover=true]:bg-secondary data-[hover=true]:text-secondary-foreground',
                  'data-[selectable=true]:focus:bg-secondary data-[selectable=true]:focus:text-secondary-foreground',
                ],
              },
            },
            {
              variant: 'solid',
              color: 'success',
              class: {
                base: [
                  'data-[hover=true]:bg-success data-[hover=true]:text-success-foreground',
                  'data-[selectable=true]:focus:bg-success data-[selectable=true]:focus:text-success-foreground',
                ],
              },
            },
            {
              variant: 'solid',
              color: 'warning',
              class: {
                base: [
                  'data-[hover=true]:bg-warning data-[hover=true]:text-warning-foreground',
                  'data-[selectable=true]:focus:bg-warning data-[selectable=true]:focus:text-warning-foreground',
                ],
              },
            },
            {
              variant: 'solid',
              color: 'danger',
              class: {
                base: [
                  'data-[hover=true]:bg-danger data-[hover=true]:text-danger-foreground',
                  'data-[selectable=true]:focus:bg-danger data-[selectable=true]:focus:text-danger-foreground',
                ],
              },
            },
            {
              variant: 'shadow',
              color: 'default',
              class: {
                base: [
                  'data-[hover=true]:shadow-default/50 data-[hover=true]:bg-default data-[hover=true]:text-default-foreground',
                  'data-[selectable=true]:focus:shadow-default/50 data-[selectable=true]:focus:bg-default data-[selectable=true]:focus:text-default-foreground',
                ],
              },
            },
            {
              variant: 'shadow',
              color: 'primary',
              class: {
                base: [
                  'data-[hover=true]:shadow-primary/30 data-[hover=true]:bg-primary data-[hover=true]:text-primary-foreground',
                  'data-[selectable=true]:focus:shadow-primary/30 data-[selectable=true]:focus:bg-primary data-[selectable=true]:focus:text-primary-foreground',
                ],
              },
            },
            {
              variant: 'shadow',
              color: 'secondary',
              class: {
                base: [
                  'data-[hover=true]:shadow-secondary/30 data-[hover=true]:bg-secondary data-[hover=true]:text-secondary-foreground',
                  'data-[selectable=true]:focus:shadow-secondary/30 data-[selectable=true]:focus:bg-secondary data-[selectable=true]:focus:text-secondary-foreground',
                ],
              },
            },
            {
              variant: 'shadow',
              color: 'success',
              class: {
                base: [
                  'data-[hover=true]:shadow-success/30 data-[hover=true]:bg-success data-[hover=true]:text-success-foreground',
                  'data-[selectable=true]:focus:shadow-success/30 data-[selectable=true]:focus:bg-success data-[selectable=true]:focus:text-success-foreground',
                ],
              },
            },
            {
              variant: 'shadow',
              color: 'warning',
              class: {
                base: [
                  'data-[hover=true]:shadow-warning/30 data-[hover=true]:bg-warning data-[hover=true]:text-warning-foreground',
                  'data-[selectable=true]:focus:shadow-warning/30 data-[selectable=true]:focus:bg-warning data-[selectable=true]:focus:text-warning-foreground',
                ],
              },
            },
            {
              variant: 'shadow',
              color: 'danger',
              class: {
                base: [
                  'data-[hover=true]:shadow-danger/30 data-[hover=true]:bg-danger data-[hover=true]:text-danger-foreground',
                  'data-[selectable=true]:focus:shadow-danger/30 data-[selectable=true]:focus:bg-danger data-[selectable=true]:focus:text-danger-foreground',
                ],
              },
            },
            {
              variant: 'bordered',
              color: 'default',
              class: { base: ['data-[hover=true]:border-default', 'data-[selectable=true]:focus:border-default'] },
            },
            {
              variant: 'bordered',
              color: 'primary',
              class: {
                base: [
                  'data-[hover=true]:border-primary data-[hover=true]:text-primary',
                  'data-[selectable=true]:focus:border-primary data-[selectable=true]:focus:text-primary',
                ],
              },
            },
            {
              variant: 'bordered',
              color: 'secondary',
              class: {
                base: [
                  'data-[hover=true]:border-secondary data-[hover=true]:text-secondary',
                  'data-[selectable=true]:focus:border-secondary data-[selectable=true]:focus:text-secondary',
                ],
              },
            },
            {
              variant: 'bordered',
              color: 'success',
              class: {
                base: [
                  'data-[hover=true]:border-success data-[hover=true]:text-success',
                  'data-[selectable=true]:focus:border-success data-[selectable=true]:focus:text-success',
                ],
              },
            },
            {
              variant: 'bordered',
              color: 'warning',
              class: {
                base: [
                  'data-[hover=true]:border-warning data-[hover=true]:text-warning',
                  'data-[selectable=true]:focus:border-warning data-[selectable=true]:focus:text-warning',
                ],
              },
            },
            {
              variant: 'bordered',
              color: 'danger',
              class: {
                base: [
                  'data-[hover=true]:border-danger data-[hover=true]:text-danger',
                  'data-[selectable=true]:focus:border-danger data-[selectable=true]:focus:text-danger',
                ],
              },
            },
            {
              variant: 'flat',
              color: 'default',
              class: {
                base: [
                  'data-[hover=true]:bg-default/40',
                  'data-[hover=true]:text-default-foreground',
                  'data-[selectable=true]:focus:bg-default/40',
                  'data-[selectable=true]:focus:text-default-foreground',
                ],
              },
            },
            {
              variant: 'flat',
              color: 'primary',
              class: {
                base: [
                  'data-[hover=true]:bg-primary/20 data-[hover=true]:text-primary',
                  'data-[selectable=true]:focus:bg-primary/20 data-[selectable=true]:focus:text-primary',
                ],
              },
            },
            {
              variant: 'flat',
              color: 'secondary',
              class: {
                base: [
                  'data-[hover=true]:bg-secondary/20 data-[hover=true]:text-secondary',
                  'data-[selectable=true]:focus:bg-secondary/20 data-[selectable=true]:focus:text-secondary',
                ],
              },
            },
            {
              variant: 'flat',
              color: 'success',
              class: {
                base: [
                  'data-[hover=true]:bg-success/20 data-[hover=true]:text-success',
                  'data-[selectable=true]:focus:bg-success/20 data-[selectable=true]:focus:text-success',
                ],
              },
            },
            {
              variant: 'flat',
              color: 'warning',
              class: {
                base: [
                  'data-[hover=true]:bg-warning/20 data-[hover=true]:text-warning',
                  'data-[selectable=true]:focus:bg-warning/20 data-[selectable=true]:focus:text-warning',
                ],
              },
            },
            {
              variant: 'flat',
              color: 'danger',
              class: {
                base: [
                  'data-[hover=true]:bg-danger/20 data-[hover=true]:text-danger',
                  'data-[selectable=true]:focus:bg-danger/20 data-[selectable=true]:focus:text-danger',
                ],
              },
            },
            {
              variant: 'faded',
              color: 'default',
              class: {
                base: [
                  'data-[hover=true]:text-default-foreground',
                  'data-[selectable=true]:focus:text-default-foreground',
                ],
              },
            },
            {
              variant: 'faded',
              color: 'primary',
              class: { base: ['data-[hover=true]:text-primary', 'data-[selectable=true]:focus:text-primary'] },
            },
            {
              variant: 'faded',
              color: 'secondary',
              class: { base: ['data-[hover=true]:text-secondary', 'data-[selectable=true]:focus:text-secondary'] },
            },
            {
              variant: 'faded',
              color: 'success',
              class: { base: ['data-[hover=true]:text-success', 'data-[selectable=true]:focus:text-success'] },
            },
            {
              variant: 'faded',
              color: 'warning',
              class: { base: ['data-[hover=true]:text-warning', 'data-[selectable=true]:focus:text-warning'] },
            },
            {
              variant: 'faded',
              color: 'danger',
              class: { base: ['data-[hover=true]:text-danger', 'data-[selectable=true]:focus:text-danger'] },
            },
            {
              variant: 'light',
              color: 'default',
              class: { base: ['data-[hover=true]:text-default-500', 'data-[selectable=true]:focus:text-default-500'] },
            },
            {
              variant: 'light',
              color: 'primary',
              class: { base: ['data-[hover=true]:text-primary', 'data-[selectable=true]:focus:text-primary'] },
            },
            {
              variant: 'light',
              color: 'secondary',
              class: { base: ['data-[hover=true]:text-secondary', 'data-[selectable=true]:focus:text-secondary'] },
            },
            {
              variant: 'light',
              color: 'success',
              class: { base: ['data-[hover=true]:text-success', 'data-[selectable=true]:focus:text-success'] },
            },
            {
              variant: 'light',
              color: 'warning',
              class: { base: ['data-[hover=true]:text-warning', 'data-[selectable=true]:focus:text-warning'] },
            },
            {
              variant: 'light',
              color: 'danger',
              class: { base: ['data-[hover=true]:text-danger', 'data-[selectable=true]:focus:text-danger'] },
            },
          ],
        }),
        a = (0, r.tv)({
          slots: {
            base: 'relative mb-2',
            heading: 'pl-1 text-tiny text-foreground-500',
            group: 'data-[has-title=true]:pt-1',
            divider: 'mt-2',
          },
        });
    },
    66669: function (e, t, n) {
      n.d(t, {
        d: function () {
          return o;
        },
      });
      var r = n(73165);
      function o() {
        return !(0, r.Av)() && 'undefined' != typeof window && window.screen.width <= 700;
      }
    },
    6511: function (e, t, n) {
      n.d(t, {
        R: function () {
          return s;
        },
      });
      var r = n(80612),
        o = n(60357),
        l = n(87603),
        i = n(2265),
        a = n(71368);
      function s(e, t) {
        let { role: n = 'dialog' } = e,
          s = (0, r.mp)();
        s = e['aria-label'] ? void 0 : s;
        let u = (0, i.useRef)(!1);
        return (
          (0, i.useEffect)(() => {
            if (t.current && !t.current.contains(document.activeElement)) {
              (0, l.e)(t.current);
              let e = setTimeout(() => {
                document.activeElement === t.current &&
                  ((u.current = !0), t.current && (t.current.blur(), (0, l.e)(t.current)), (u.current = !1));
              }, 500);
              return () => {
                clearTimeout(e);
              };
            }
          }, [t]),
          (0, a.Bq)(),
          {
            dialogProps: {
              ...(0, o.z)(e, { labelable: !0 }),
              role: n,
              tabIndex: -1,
              'aria-labelledby': e['aria-labelledby'] || s,
              onBlur: (e) => {
                u.current && e.stopPropagation();
              },
            },
            titleProps: { id: s },
          }
        );
      }
    },
    27546: function (e, t, n) {
      n.d(t, {
        MT: function () {
          return c;
        },
        QL: function () {
          return D;
        },
        cW: function () {
          return y;
        },
      });
      var r = n(87603),
        o = n(57854),
        l = n(79248),
        i = n(2265);
      let a = i.createContext(null),
        s = 'react-aria-focus-scope-restore',
        u = null;
      function c(e) {
        let t,
          n,
          { children: r, contain: c, restoreFocus: d, autoFocus: f } = e,
          p = (0, i.useRef)(null),
          y = (0, i.useRef)(null),
          C = (0, i.useRef)([]),
          { parentNode: P } = (0, i.useContext)(a) || {},
          L = (0, i.useMemo)(() => new k({ scopeRef: C }), [C]);
        ((0, l.b)(() => {
          let e = P || T.root;
          if (T.getTreeNode(e.scopeRef) && u && !b(u, e.scopeRef)) {
            let t = T.getTreeNode(u);
            t && (e = t);
          }
          (e.addChild(L), T.addNode(L));
        }, [L, P]),
          (0, l.b)(() => {
            let e = T.getTreeNode(C);
            e && (e.contain = !!c);
          }, [c]),
          (0, l.b)(() => {
            var e;
            let t = null === (e = p.current) || void 0 === e ? void 0 : e.nextSibling,
              n = [],
              r = (e) => e.stopPropagation();
            for (; t && t !== y.current; ) (n.push(t), t.addEventListener(s, r), (t = t.nextSibling));
            return (
              (C.current = n),
              () => {
                for (let e of n) e.removeEventListener(s, r);
              }
            );
          }, [r]),
          (0, l.b)(() => {
            if (d || c) return;
            let e = C.current,
              t = (0, o.r)(e ? e[0] : void 0),
              n = (e) => {
                let t = e.target;
                v(t, C.current) ? (u = C) : m(t) || (u = null);
              };
            return (
              t.addEventListener('focusin', n, !1),
              null == e || e.forEach((e) => e.addEventListener('focusin', n, !1)),
              () => {
                (t.removeEventListener('focusin', n, !1),
                  null == e || e.forEach((e) => e.removeEventListener('focusin', n, !1)));
              }
            );
          }, [C, d, c]),
          (t = (0, i.useRef)(void 0)),
          (n = (0, i.useRef)(void 0)),
          (0, l.b)(() => {
            let e = C.current;
            if (!c) {
              n.current && (cancelAnimationFrame(n.current), (n.current = void 0));
              return;
            }
            let r = (0, o.r)(e ? e[0] : void 0),
              l = (e) => {
                if ('Tab' !== e.key || e.altKey || e.ctrlKey || e.metaKey || !h(C) || e.isComposing) return;
                let t = r.activeElement,
                  n = C.current;
                if (!n || !v(t, n)) return;
                let o = D(g(n), { tabbable: !0 }, n);
                if (!t) return;
                o.currentNode = t;
                let l = e.shiftKey ? o.previousNode() : o.nextNode();
                (l ||
                  ((o.currentNode = e.shiftKey ? n[n.length - 1].nextElementSibling : n[0].previousElementSibling),
                  (l = e.shiftKey ? o.previousNode() : o.nextNode())),
                  e.preventDefault(),
                  l && w(l, !0));
              },
              i = (e) => {
                (!u || b(u, C)) && v(e.target, C.current)
                  ? ((u = C), (t.current = e.target))
                  : h(C) && !m(e.target, C)
                    ? t.current
                      ? t.current.focus()
                      : u && u.current && E(u.current)
                    : h(C) && (t.current = e.target);
              },
              a = (e) => {
                (n.current && cancelAnimationFrame(n.current),
                  (n.current = requestAnimationFrame(() => {
                    if (r.activeElement && h(C) && !m(r.activeElement, C)) {
                      if (((u = C), r.body.contains(e.target))) {
                        var n;
                        ((t.current = e.target), null === (n = t.current) || void 0 === n || n.focus());
                      } else u.current && E(u.current);
                    }
                  })));
              };
            return (
              r.addEventListener('keydown', l, !1),
              r.addEventListener('focusin', i, !1),
              null == e || e.forEach((e) => e.addEventListener('focusin', i, !1)),
              null == e || e.forEach((e) => e.addEventListener('focusout', a, !1)),
              () => {
                (r.removeEventListener('keydown', l, !1),
                  r.removeEventListener('focusin', i, !1),
                  null == e || e.forEach((e) => e.removeEventListener('focusin', i, !1)),
                  null == e || e.forEach((e) => e.removeEventListener('focusout', a, !1)));
              }
            );
          }, [C, c]),
          (0, l.b)(
            () => () => {
              n.current && cancelAnimationFrame(n.current);
            },
            [n],
          ),
          (function (e, t, n) {
            let r = (0, i.useRef)(
              'undefined' != typeof document ? (0, o.r)(e.current ? e.current[0] : void 0).activeElement : null,
            );
            ((0, l.b)(() => {
              let r = e.current,
                l = (0, o.r)(r ? r[0] : void 0);
              if (!t || n) return;
              let i = () => {
                (!u || b(u, e)) && v(l.activeElement, e.current) && (u = e);
              };
              return (
                l.addEventListener('focusin', i, !1),
                null == r || r.forEach((e) => e.addEventListener('focusin', i, !1)),
                () => {
                  (l.removeEventListener('focusin', i, !1),
                    null == r || r.forEach((e) => e.removeEventListener('focusin', i, !1)));
                }
              );
            }, [e, n]),
              (0, l.b)(() => {
                let r = (0, o.r)(e.current ? e.current[0] : void 0);
                if (!t) return;
                let l = (t) => {
                  if ('Tab' !== t.key || t.altKey || t.ctrlKey || t.metaKey || !h(e) || t.isComposing) return;
                  let n = r.activeElement;
                  if (!m(n, e) || !K(e)) return;
                  let o = T.getTreeNode(e);
                  if (!o) return;
                  let l = o.nodeToRestore,
                    i = D(r.body, { tabbable: !0 });
                  i.currentNode = n;
                  let a = t.shiftKey ? i.previousNode() : i.nextNode();
                  if (
                    ((l && r.body.contains(l) && l !== r.body) || ((l = void 0), (o.nodeToRestore = void 0)),
                    (!a || !m(a, e)) && l)
                  ) {
                    i.currentNode = l;
                    do a = t.shiftKey ? i.previousNode() : i.nextNode();
                    while (m(a, e));
                    (t.preventDefault(), t.stopPropagation(), a) ? w(a, !0) : m(l) ? w(l, !0) : n.blur();
                  }
                };
                return (
                  n || r.addEventListener('keydown', l, !0),
                  () => {
                    n || r.removeEventListener('keydown', l, !0);
                  }
                );
              }, [e, t, n]),
              (0, l.b)(() => {
                var n;
                let l = (0, o.r)(e.current ? e.current[0] : void 0);
                if (!t) return;
                let i = T.getTreeNode(e);
                if (i)
                  return (
                    (i.nodeToRestore = null !== (n = r.current) && void 0 !== n ? n : void 0),
                    () => {
                      let n = T.getTreeNode(e);
                      if (!n) return;
                      let r = n.nodeToRestore;
                      if (
                        t &&
                        r &&
                        ((l.activeElement && m(l.activeElement, e)) || (l.activeElement === l.body && K(e)))
                      ) {
                        let t = T.clone();
                        requestAnimationFrame(() => {
                          if (l.activeElement === l.body) {
                            let n = t.getTreeNode(e);
                            for (; n; ) {
                              if (n.nodeToRestore && n.nodeToRestore.isConnected) {
                                S(n.nodeToRestore);
                                return;
                              }
                              n = n.parent;
                            }
                            for (n = t.getTreeNode(e); n; ) {
                              if (n.scopeRef && n.scopeRef.current && T.getTreeNode(n.scopeRef)) {
                                S(x(n.scopeRef.current, !0));
                                return;
                              }
                              n = n.parent;
                            }
                          }
                        });
                      }
                    }
                  );
              }, [e, t]));
          })(C, d, c),
          (function (e, t) {
            let n = i.useRef(t);
            (0, i.useEffect)(() => {
              (n.current &&
                ((u = e),
                !v((0, o.r)(e.current ? e.current[0] : void 0).activeElement, u.current) && e.current && E(e.current)),
                (n.current = !1));
            }, [e]);
          })(C, f),
          (0, i.useEffect)(() => {
            let e = (0, o.r)(C.current ? C.current[0] : void 0).activeElement,
              t = null;
            if (v(e, C.current)) {
              for (let n of T.traverse()) n.scopeRef && v(e, n.scopeRef.current) && (t = n);
              t === T.getTreeNode(C) && (u = t.scopeRef);
            }
          }, [C]),
          (0, l.b)(
            () => () => {
              var e, t, n;
              let r =
                null !==
                  (n =
                    null === (t = T.getTreeNode(C)) || void 0 === t
                      ? void 0
                      : null === (e = t.parent) || void 0 === e
                        ? void 0
                        : e.scopeRef) && void 0 !== n
                  ? n
                  : null;
              ((C === u || b(C, u)) && (!r || T.getTreeNode(r)) && (u = r), T.removeTreeNode(C));
            },
            [C],
          ));
        let N = (0, i.useMemo)(
            () => ({
              focusNext(e = {}) {
                let t = C.current,
                  { from: n, tabbable: r, wrap: l, accept: i } = e,
                  a = n || (0, o.r)(t[0]).activeElement,
                  s = t[0].previousElementSibling,
                  u = D(g(t), { tabbable: r, accept: i }, t);
                u.currentNode = v(a, t) ? a : s;
                let c = u.nextNode();
                return (!c && l && ((u.currentNode = s), (c = u.nextNode())), c && w(c, !0), c);
              },
              focusPrevious(e = {}) {
                let t = C.current,
                  { from: n, tabbable: r, wrap: l, accept: i } = e,
                  a = n || (0, o.r)(t[0]).activeElement,
                  s = t[t.length - 1].nextElementSibling,
                  u = D(g(t), { tabbable: r, accept: i }, t);
                u.currentNode = v(a, t) ? a : s;
                let c = u.previousNode();
                return (!c && l && ((u.currentNode = s), (c = u.previousNode())), c && w(c, !0), c);
              },
              focusFirst(e = {}) {
                let t = C.current,
                  { tabbable: n, accept: r } = e,
                  o = D(g(t), { tabbable: n, accept: r }, t);
                o.currentNode = t[0].previousElementSibling;
                let l = o.nextNode();
                return (l && w(l, !0), l);
              },
              focusLast(e = {}) {
                let t = C.current,
                  { tabbable: n, accept: r } = e,
                  o = D(g(t), { tabbable: n, accept: r }, t);
                o.currentNode = t[t.length - 1].nextElementSibling;
                let l = o.previousNode();
                return (l && w(l, !0), l);
              },
            }),
            [],
          ),
          A = (0, i.useMemo)(() => ({ focusManager: N, parentNode: L }), [L, N]);
        return i.createElement(
          a.Provider,
          { value: A },
          i.createElement('span', { 'data-focus-scope-start': !0, hidden: !0, ref: p }),
          r,
          i.createElement('span', { 'data-focus-scope-end': !0, hidden: !0, ref: y }),
        );
      }
      let d = [
          'input:not([disabled]):not([type=hidden])',
          'select:not([disabled])',
          'textarea:not([disabled])',
          'button:not([disabled])',
          'a[href]',
          'area[href]',
          'summary',
          'iframe',
          'object',
          'embed',
          'audio[controls]',
          'video[controls]',
          '[contenteditable]',
        ],
        f = d.join(':not([hidden]),') + ',[tabindex]:not([disabled]):not([hidden])';
      d.push('[tabindex]:not([tabindex="-1"]):not([disabled])');
      let p = d.join(':not([hidden]):not([tabindex="-1"]),');
      function g(e) {
        return e[0].parentElement;
      }
      function h(e) {
        let t = T.getTreeNode(u);
        for (; t && t.scopeRef !== e; ) {
          if (t.contain) return !1;
          t = t.parent;
        }
        return !0;
      }
      function v(e, t) {
        return !!e && !!t && t.some((t) => t.contains(e));
      }
      function m(e, t = null) {
        if (e instanceof Element && e.closest('[data-react-aria-top-layer]')) return !0;
        for (let { scopeRef: n } of T.traverse(T.getTreeNode(t))) if (n && v(e, n.current)) return !0;
        return !1;
      }
      function y(e) {
        return m(e, u);
      }
      function b(e, t) {
        var n;
        let r = null === (n = T.getTreeNode(t)) || void 0 === n ? void 0 : n.parent;
        for (; r; ) {
          if (r.scopeRef === e) return !0;
          r = r.parent;
        }
        return !1;
      }
      function w(e, t = !1) {
        if (null == e || t) {
          if (null != e)
            try {
              e.focus();
            } catch {}
        } else
          try {
            (0, r.e)(e);
          } catch {}
      }
      function x(e, t = !0) {
        let n = e[0].previousElementSibling,
          r = g(e),
          o = D(r, { tabbable: t }, e);
        o.currentNode = n;
        let l = o.nextNode();
        return (t && !l && (((o = D((r = g(e)), { tabbable: !1 }, e)).currentNode = n), (l = o.nextNode())), l);
      }
      function E(e, t = !0) {
        w(x(e, t));
      }
      function K(e) {
        let t = T.getTreeNode(u);
        for (; t && t.scopeRef !== e; ) {
          if (t.nodeToRestore) return !1;
          t = t.parent;
        }
        return (null == t ? void 0 : t.scopeRef) === e;
      }
      function S(e) {
        e.dispatchEvent(new CustomEvent(s, { bubbles: !0, cancelable: !0 })) && w(e);
      }
      function D(e, t, n) {
        let r = (null == t ? void 0 : t.tabbable) ? p : f,
          l = (0, o.r)(e).createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode(e) {
              var l;
              return (null == t ? void 0 : null === (l = t.from) || void 0 === l ? void 0 : l.contains(e))
                ? NodeFilter.FILTER_REJECT
                : e.matches(r) &&
                    (function e(t, n) {
                      return (
                        '#comment' !== t.nodeName &&
                        (function (e) {
                          let t = (0, o.k)(e);
                          if (!(e instanceof t.HTMLElement) && !(e instanceof t.SVGElement)) return !1;
                          let { display: n, visibility: r } = e.style,
                            l = 'none' !== n && 'hidden' !== r && 'collapse' !== r;
                          if (l) {
                            let { getComputedStyle: t } = e.ownerDocument.defaultView,
                              { display: n, visibility: r } = t(e);
                            l = 'none' !== n && 'hidden' !== r && 'collapse' !== r;
                          }
                          return l;
                        })(t) &&
                        !t.hasAttribute('hidden') &&
                        !t.hasAttribute('data-react-aria-prevent-focus') &&
                        ('DETAILS' !== t.nodeName || !n || 'SUMMARY' === n.nodeName || t.hasAttribute('open')) &&
                        (!t.parentElement || e(t.parentElement, t))
                      );
                    })(e) &&
                    (!n || v(e, n)) &&
                    (!(null == t ? void 0 : t.accept) || t.accept(e))
                  ? NodeFilter.FILTER_ACCEPT
                  : NodeFilter.FILTER_SKIP;
            },
          });
        return ((null == t ? void 0 : t.from) && (l.currentNode = t.from), l);
      }
      class C {
        get size() {
          return this.fastMap.size;
        }
        getTreeNode(e) {
          return this.fastMap.get(e);
        }
        addTreeNode(e, t, n) {
          let r = this.fastMap.get(null != t ? t : null);
          if (!r) return;
          let o = new k({ scopeRef: e });
          (r.addChild(o), (o.parent = r), this.fastMap.set(e, o), n && (o.nodeToRestore = n));
        }
        addNode(e) {
          this.fastMap.set(e.scopeRef, e);
        }
        removeTreeNode(e) {
          if (null === e) return;
          let t = this.fastMap.get(e);
          if (!t) return;
          let n = t.parent;
          for (let e of this.traverse())
            e !== t &&
              t.nodeToRestore &&
              e.nodeToRestore &&
              t.scopeRef &&
              t.scopeRef.current &&
              v(e.nodeToRestore, t.scopeRef.current) &&
              (e.nodeToRestore = t.nodeToRestore);
          let r = t.children;
          (n && (n.removeChild(t), r.size > 0 && r.forEach((e) => n && n.addChild(e))),
            this.fastMap.delete(t.scopeRef));
        }
        *traverse(e = this.root) {
          if ((null != e.scopeRef && (yield e), e.children.size > 0)) for (let t of e.children) yield* this.traverse(t);
        }
        clone() {
          var e, t;
          let n = new C();
          for (let r of this.traverse())
            n.addTreeNode(
              r.scopeRef,
              null !== (t = null === (e = r.parent) || void 0 === e ? void 0 : e.scopeRef) && void 0 !== t ? t : null,
              r.nodeToRestore,
            );
          return n;
        }
        constructor() {
          ((this.fastMap = new Map()), (this.root = new k({ scopeRef: null })), this.fastMap.set(null, this.root));
        }
      }
      class k {
        addChild(e) {
          (this.children.add(e), (e.parent = this));
        }
        removeChild(e) {
          (this.children.delete(e), (e.parent = void 0));
        }
        constructor(e) {
          ((this.children = new Set()), (this.contain = !1), (this.scopeRef = e.scopeRef));
        }
      }
      let T = new C();
    },
    34909: function (e, t, n) {
      n.d(t, {
        b: function () {
          return h;
        },
        j: function () {
          return v;
        },
      });
      let r = new Set(['Arab', 'Syrc', 'Samr', 'Mand', 'Thaa', 'Mend', 'Nkoo', 'Adlm', 'Rohg', 'Hebr']),
        o = new Set([
          'ae',
          'ar',
          'arc',
          'bcc',
          'bqi',
          'ckb',
          'dv',
          'fa',
          'glk',
          'he',
          'ku',
          'mzn',
          'nqo',
          'pnb',
          'ps',
          'sd',
          'ug',
          'ur',
          'yi',
        ]);
      function l(e) {
        if (Intl.Locale) {
          let t = new Intl.Locale(e).maximize(),
            n = 'function' == typeof t.getTextInfo ? t.getTextInfo() : t.textInfo;
          if (n) return 'rtl' === n.direction;
          if (t.script) return r.has(t.script);
        }
        let t = e.split('-')[0];
        return o.has(t);
      }
      var i = n(2265),
        a = n(73165);
      let s = Symbol.for('react-aria.i18n.locale');
      function u() {
        let e =
          ('undefined' != typeof window && window[s]) ||
          ('undefined' != typeof navigator && (navigator.language || navigator.userLanguage)) ||
          'en-US';
        try {
          Intl.DateTimeFormat.supportedLocalesOf([e]);
        } catch {
          e = 'en-US';
        }
        return { locale: e, direction: l(e) ? 'rtl' : 'ltr' };
      }
      let c = u(),
        d = new Set();
      function f() {
        for (let e of ((c = u()), d)) e(c);
      }
      function p() {
        let e = (0, a.Av)(),
          [t, n] = (0, i.useState)(c);
        return ((0, i.useEffect)(
          () => (
            0 === d.size && window.addEventListener('languagechange', f),
            d.add(n),
            () => {
              (d.delete(n), 0 === d.size && window.removeEventListener('languagechange', f));
            }
          ),
          [],
        ),
        e)
          ? { locale: 'en-US', direction: 'ltr' }
          : t;
      }
      let g = i.createContext(null);
      function h(e) {
        let { locale: t, children: n } = e,
          r = p(),
          o = i.useMemo(() => (t ? { locale: t, direction: l(t) ? 'rtl' : 'ltr' } : r), [r, t]);
        return i.createElement(g.Provider, { value: o }, n);
      }
      function v() {
        let e = p();
        return (0, i.useContext)(g) || e;
      }
    },
    15795: function (e, t, n) {
      n.d(t, {
        X: function () {
          return l;
        },
      });
      var r = n(34909);
      let o = new Map();
      function l(e) {
        let { locale: t } = (0, r.j)(),
          n =
            t +
            (e
              ? Object.entries(e)
                  .sort((e, t) => (e[0] < t[0] ? -1 : 1))
                  .join()
              : '');
        if (o.has(n)) return o.get(n);
        let l = new Intl.Collator(t, e);
        return (o.set(n, l), l);
      }
    },
    79822: function (e, t, n) {
      let r;
      n.d(t, {
        q: function () {
          return p;
        },
      });
      var o = n(34909);
      let l = Symbol.for('react-aria.i18n.locale'),
        i = Symbol.for('react-aria.i18n.strings');
      class a {
        getStringForLocale(e, t) {
          let n = this.getStringsForLocale(t)[e];
          if (!n) throw Error(`Could not find intl message ${e} in ${t} locale`);
          return n;
        }
        getStringsForLocale(e) {
          let t = this.strings[e];
          return (
            t ||
              ((t = (function (e, t, n = 'en-US') {
                if (t[e]) return t[e];
                let r = Intl.Locale ? new Intl.Locale(e).language : e.split('-')[0];
                if (t[r]) return t[r];
                for (let e in t) if (e.startsWith(r + '-')) return t[e];
                return t[n];
              })(e, this.strings, this.defaultLocale)),
              (this.strings[e] = t)),
            t
          );
        }
        static getGlobalDictionaryForPackage(e) {
          if ('undefined' == typeof window) return null;
          let t = window[l];
          if (void 0 === r) {
            let e = window[i];
            if (!e) return null;
            for (let n in ((r = {}), e)) r[n] = new a({ [t]: e[n] }, t);
          }
          let n = null == r ? void 0 : r[e];
          if (!n)
            throw Error(
              `Strings for package "${e}" were not included by LocalizedStringProvider. Please add it to the list passed to createLocalizedStringDictionary.`,
            );
          return n;
        }
        constructor(e, t = 'en-US') {
          ((this.strings = Object.fromEntries(Object.entries(e).filter(([, e]) => e))), (this.defaultLocale = t));
        }
      }
      let s = new Map(),
        u = new Map();
      class c {
        format(e, t) {
          let n = this.strings.getStringForLocale(e, this.locale);
          return 'function' == typeof n ? n(t, this) : n;
        }
        plural(e, t, n = 'cardinal') {
          let r = t['=' + e];
          if (r) return 'function' == typeof r ? r() : r;
          let o = this.locale + ':' + n,
            l = s.get(o);
          return (
            l || ((l = new Intl.PluralRules(this.locale, { type: n })), s.set(o, l)),
            'function' == typeof (r = t[l.select(e)] || t.other) ? r() : r
          );
        }
        number(e) {
          let t = u.get(this.locale);
          return (t || ((t = new Intl.NumberFormat(this.locale)), u.set(this.locale, t)), t.format(e));
        }
        select(e, t) {
          let n = e[t] || e.other;
          return 'function' == typeof n ? n() : n;
        }
        constructor(e, t) {
          ((this.locale = e), (this.strings = t));
        }
      }
      var d = n(2265);
      let f = new WeakMap();
      function p(e, t) {
        let n,
          { locale: r } = (0, o.j)(),
          l = (t && a.getGlobalDictionaryForPackage(t)) || ((n = f.get(e)) || ((n = new a(e)), f.set(e, n)), n);
        return (0, d.useMemo)(() => new c(r, l), [r, l]);
      }
    },
    86110: function (e, t, n) {
      n.d(t, {
        T: function () {
          return c;
        },
      });
      var r = n(67756),
        o = n(61507),
        l = n(79248),
        i = n(2265);
      let a = 0,
        s = new Map();
      var u = n(277);
      function c(e) {
        let {
            isDisabled: t,
            onLongPressStart: n,
            onLongPressEnd: c,
            onLongPress: d,
            threshold: f = 500,
            accessibilityDescription: p,
          } = e,
          g = (0, i.useRef)(void 0),
          { addGlobalListener: h, removeGlobalListener: v } = (0, o.x)(),
          { pressProps: m } = (0, r.r)({
            isDisabled: t,
            onPressStart(e) {
              if (
                (e.continuePropagation(),
                ('mouse' === e.pointerType || 'touch' === e.pointerType) &&
                  (n && n({ ...e, type: 'longpressstart' }),
                  (g.current = setTimeout(() => {
                    (e.target.dispatchEvent(new PointerEvent('pointercancel', { bubbles: !0 })),
                      d && d({ ...e, type: 'longpress' }),
                      (g.current = void 0));
                  }, f)),
                  'touch' === e.pointerType))
              ) {
                let t = (e) => {
                  e.preventDefault();
                };
                (h(e.target, 'contextmenu', t, { once: !0 }),
                  h(
                    window,
                    'pointerup',
                    () => {
                      setTimeout(() => {
                        v(e.target, 'contextmenu', t);
                      }, 30);
                    },
                    { once: !0 },
                  ));
              }
            },
            onPressEnd(e) {
              (g.current && clearTimeout(g.current),
                c && ('mouse' === e.pointerType || 'touch' === e.pointerType) && c({ ...e, type: 'longpressend' }));
            },
          }),
          y = (function (e) {
            let [t, n] = (0, i.useState)();
            return (
              (0, l.b)(() => {
                if (!e) return;
                let t = s.get(e);
                if (t) n(t.element.id);
                else {
                  let r = `react-aria-description-${a++}`;
                  n(r);
                  let o = document.createElement('div');
                  ((o.id = r),
                    (o.style.display = 'none'),
                    (o.textContent = e),
                    document.body.appendChild(o),
                    (t = { refCount: 0, element: o }),
                    s.set(e, t));
                }
                return (
                  t.refCount++,
                  () => {
                    t && 0 == --t.refCount && (t.element.remove(), s.delete(e));
                  }
                );
              }, [e]),
              { 'aria-describedby': e ? t : void 0 }
            );
          })(d && !t ? p : void 0);
        return { longPressProps: (0, u.d)(m, y) };
      }
    },
    91051: function (e, t, n) {
      n.d(t, {
        u: function () {
          return s;
        },
      });
      var r = {};
      r = {
        'ar-AE': {
          longPressMessage: `\u{627}\u{636}\u{63A}\u{637} \u{645}\u{637}\u{648}\u{644}\u{627}\u{64B} \u{623}\u{648} \u{627}\u{636}\u{63A}\u{637} \u{639}\u{644}\u{649} Alt + \u{627}\u{644}\u{633}\u{647}\u{645} \u{644}\u{623}\u{633}\u{641}\u{644} \u{644}\u{641}\u{62A}\u{62D} \u{627}\u{644}\u{642}\u{627}\u{626}\u{645}\u{629}`,
        },
        'bg-BG': {
          longPressMessage: `\u{41D}\u{430}\u{442}\u{438}\u{441}\u{43D}\u{435}\u{442}\u{435} \u{43F}\u{440}\u{43E}\u{434}\u{44A}\u{43B}\u{436}\u{438}\u{442}\u{435}\u{43B}\u{43D}\u{43E} \u{438}\u{43B}\u{438} \u{43D}\u{430}\u{442}\u{438}\u{441}\u{43D}\u{435}\u{442}\u{435} Alt+ \u{441}\u{442}\u{440}\u{435}\u{43B}\u{43A}\u{430} \u{43D}\u{430}\u{434}\u{43E}\u{43B}\u{443}, \u{437}\u{430} \u{434}\u{430} \u{43E}\u{442}\u{432}\u{43E}\u{440}\u{438}\u{442}\u{435} \u{43C}\u{435}\u{43D}\u{44E}\u{442}\u{43E}`,
        },
        'cs-CZ': {
          longPressMessage: `Dlouh\xfdm stiskem nebo stisknut\xedm kl\xe1ves Alt + \u{161}ipka dol\u{16F} otev\u{159}ete nab\xeddku`,
        },
        'da-DK': { longPressMessage: `Langt tryk eller tryk p\xe5 Alt + pil ned for at \xe5bne menuen` },
        'de-DE': {
          longPressMessage: `Dr\xfccken Sie lange oder dr\xfccken Sie Alt + Nach-unten, um das Men\xfc zu \xf6ffnen`,
        },
        'el-GR': {
          longPressMessage: `\u{3A0}\u{3B9}\u{3AD}\u{3C3}\u{3C4}\u{3B5} \u{3C0}\u{3B1}\u{3C1}\u{3B1}\u{3C4}\u{3B5}\u{3C4}\u{3B1}\u{3BC}\u{3AD}\u{3BD}\u{3B1} \u{3AE} \u{3C0}\u{3B1}\u{3C4}\u{3AE}\u{3C3}\u{3C4}\u{3B5} Alt + \u{3BA}\u{3AC}\u{3C4}\u{3C9} \u{3B2}\u{3AD}\u{3BB}\u{3BF}\u{3C2} \u{3B3}\u{3B9}\u{3B1} \u{3BD}\u{3B1} \u{3B1}\u{3BD}\u{3BF}\u{3AF}\u{3BE}\u{3B5}\u{3C4}\u{3B5} \u{3C4}\u{3BF} \u{3BC}\u{3B5}\u{3BD}\u{3BF}\u{3CD}`,
        },
        'en-US': { longPressMessage: 'Long press or press Alt + ArrowDown to open menu' },
        'es-ES': { longPressMessage: `Mantenga pulsado o pulse Alt + flecha abajo para abrir el men\xfa` },
        'et-EE': { longPressMessage: `Men\xfc\xfc avamiseks vajutage pikalt v\xf5i vajutage klahve Alt + allanool` },
        'fi-FI': {
          longPressMessage: `Avaa valikko painamalla pohjassa tai n\xe4pp\xe4inyhdistelm\xe4ll\xe4 Alt + Alanuoli`,
        },
        'fr-FR': {
          longPressMessage: `Appuyez de mani\xe8re prolong\xe9e ou appuyez sur Alt\xa0+\xa0Fl\xe8che vers le bas pour ouvrir le menu.`,
        },
        'he-IL': {
          longPressMessage: `\u{5DC}\u{5D7}\u{5E5} \u{5DC}\u{5D7}\u{5D9}\u{5E6}\u{5D4} \u{5D0}\u{5E8}\u{5D5}\u{5DB}\u{5D4} \u{5D0}\u{5D5} \u{5D4}\u{5E7}\u{5E9} Alt + ArrowDown \u{5DB}\u{5D3}\u{5D9} \u{5DC}\u{5E4}\u{5EA}\u{5D5}\u{5D7} \u{5D0}\u{5EA} \u{5D4}\u{5EA}\u{5E4}\u{5E8}\u{5D9}\u{5D8}`,
        },
        'hr-HR': {
          longPressMessage: 'Dugo pritisnite ili pritisnite Alt + strelicu prema dolje za otvaranje izbornika',
        },
        'hu-HU': {
          longPressMessage: `Nyomja meg hosszan, vagy nyomja meg az Alt + lefele ny\xedl gombot a men\xfc megnyit\xe1s\xe1hoz`,
        },
        'it-IT': { longPressMessage: `Premere a lungo o premere Alt + Freccia gi\xf9 per aprire il menu` },
        'ja-JP': {
          longPressMessage: `\u{9577}\u{62BC}\u{3057}\u{307E}\u{305F}\u{306F} Alt+\u{4E0B}\u{77E2}\u{5370}\u{30AD}\u{30FC}\u{3067}\u{30E1}\u{30CB}\u{30E5}\u{30FC}\u{3092}\u{958B}\u{304F}`,
        },
        'ko-KR': {
          longPressMessage: `\u{AE38}\u{AC8C} \u{B204}\u{B974}\u{AC70}\u{B098} Alt + \u{C544}\u{B798}\u{CABD} \u{D654}\u{C0B4}\u{D45C}\u{B97C} \u{B20C}\u{B7EC} \u{BA54}\u{B274} \u{C5F4}\u{AE30}`,
        },
        'lt-LT': {
          longPressMessage: `Nor\u{117}dami atidaryti meniu, nuspaud\u{119} palaikykite arba paspauskite \u{201E}Alt + ArrowDown\u{201C}.`,
        },
        'lv-LV': {
          longPressMessage: `Lai atv\u{113}rtu izv\u{113}lni, turiet nospiestu vai nospiediet tausti\u{146}u kombin\u{101}ciju Alt + lejupv\u{113}rst\u{101} bulti\u{146}a`,
        },
        'nb-NO': { longPressMessage: `Langt trykk eller trykk Alt + PilNed for \xe5 \xe5pne menyen` },
        'nl-NL': { longPressMessage: 'Druk lang op Alt + pijl-omlaag of druk op Alt om het menu te openen' },
        'pl-PL': {
          longPressMessage: `Naci\u{15B}nij i przytrzymaj lub naci\u{15B}nij klawisze Alt + Strza\u{142}ka w d\xf3\u{142}, aby otworzy\u{107} menu`,
        },
        'pt-BR': { longPressMessage: 'Pressione e segure ou pressione Alt + Seta para baixo para abrir o menu' },
        'pt-PT': { longPressMessage: 'Prima continuamente ou prima Alt + Seta Para Baixo para abrir o menu' },
        'ro-RO': {
          longPressMessage: `Ap\u{103}sa\u{21B}i lung sau ap\u{103}sa\u{21B}i pe Alt + s\u{103}geat\u{103} \xeen jos pentru a deschide meniul`,
        },
        'ru-RU': {
          longPressMessage: `\u{41D}\u{430}\u{436}\u{43C}\u{438}\u{442}\u{435} \u{438} \u{443}\u{434}\u{435}\u{440}\u{436}\u{438}\u{432}\u{430}\u{439}\u{442}\u{435} \u{438}\u{43B}\u{438} \u{43D}\u{430}\u{436}\u{43C}\u{438}\u{442}\u{435} Alt + \u{421}\u{442}\u{440}\u{435}\u{43B}\u{43A}\u{430} \u{432}\u{43D}\u{438}\u{437}, \u{447}\u{442}\u{43E}\u{431}\u{44B} \u{43E}\u{442}\u{43A}\u{440}\u{44B}\u{442}\u{44C} \u{43C}\u{435}\u{43D}\u{44E}`,
        },
        'sk-SK': {
          longPressMessage: `Ponuku otvor\xedte dlh\xfdm stla\u{10D}en\xedm alebo stla\u{10D}en\xedm kl\xe1vesu Alt + kl\xe1vesu so \u{161}\xedpkou nadol`,
        },
        'sl-SI': {
          longPressMessage: `Za odprtje menija pritisnite in dr\u{17E}ite gumb ali pritisnite Alt+pu\u{161}\u{10D}ica navzdol`,
        },
        'sr-SP': { longPressMessage: 'Dugo pritisnite ili pritisnite Alt + strelicu prema dole da otvorite meni' },
        'sv-SE': {
          longPressMessage: `H\xe5ll nedtryckt eller tryck p\xe5 Alt + pil ned\xe5t f\xf6r att \xf6ppna menyn`,
        },
        'tr-TR': {
          longPressMessage: `Men\xfcy\xfc a\xe7mak i\xe7in uzun bas\u{131}n veya Alt + A\u{15F}a\u{11F}\u{131} Ok tu\u{15F}una bas\u{131}n`,
        },
        'uk-UA': {
          longPressMessage: `\u{414}\u{43E}\u{432}\u{433}\u{43E} \u{430}\u{431}\u{43E} \u{437}\u{432}\u{438}\u{447}\u{430}\u{439}\u{43D}\u{43E} \u{43D}\u{430}\u{442}\u{438}\u{441}\u{43D}\u{456}\u{442}\u{44C} \u{43A}\u{43E}\u{43C}\u{431}\u{456}\u{43D}\u{430}\u{446}\u{456}\u{44E} \u{43A}\u{43B}\u{430}\u{432}\u{456}\u{448} Alt \u{456} \u{441}\u{442}\u{440}\u{456}\u{43B}\u{43A}\u{430} \u{432}\u{43D}\u{438}\u{437}, \u{449}\u{43E}\u{431} \u{432}\u{456}\u{434}\u{43A}\u{440}\u{438}\u{442}\u{438} \u{43C}\u{435}\u{43D}\u{44E}`,
        },
        'zh-CN': {
          longPressMessage: `\u{957F}\u{6309}\u{6216}\u{6309} Alt + \u{5411}\u{4E0B}\u{65B9}\u{5411}\u{952E}\u{4EE5}\u{6253}\u{5F00}\u{83DC}\u{5355}`,
        },
        'zh-TW': {
          longPressMessage: `\u{9577}\u{6309}\u{6216}\u{6309} Alt+\u{5411}\u{4E0B}\u{9375}\u{4EE5}\u{958B}\u{555F}\u{529F}\u{80FD}\u{8868}`,
        },
      };
      var o = n(80612),
        l = n(79822),
        i = n(86110),
        a = n(48741);
      function s(e, t, n) {
        var s;
        let { type: u = 'menu', isDisabled: c, trigger: d = 'press' } = e,
          f = (0, o.Me)(),
          { triggerProps: p, overlayProps: g } = (0, a.I)({ type: u }, t, n),
          h = (0, l.q)((s = r) && s.__esModule ? s.default : s, '@react-aria/menu'),
          { longPressProps: v } = (0, i.T)({
            isDisabled: c || 'longPress' !== d,
            accessibilityDescription: h.format('longPressMessage'),
            onLongPressStart() {
              t.close();
            },
            onLongPress() {
              t.open('first');
            },
          });
        return (
          delete p.onPress,
          {
            menuTriggerProps: {
              ...p,
              ...('press' === d
                ? {
                    onPressStart(e) {
                      'touch' === e.pointerType ||
                        'keyboard' === e.pointerType ||
                        c ||
                        t.open('virtual' === e.pointerType ? 'first' : null);
                    },
                    onPress(e) {
                      'touch' !== e.pointerType || c || t.toggle();
                    },
                  }
                : v),
              id: f,
              onKeyDown: (e) => {
                if (!c && ('longPress' !== d || e.altKey) && n && n.current)
                  switch (e.key) {
                    case 'Enter':
                    case ' ':
                      if ('longPress' === d) return;
                    case 'ArrowDown':
                      ('continuePropagation' in e || e.stopPropagation(), e.preventDefault(), t.toggle('first'));
                      break;
                    case 'ArrowUp':
                      ('continuePropagation' in e || e.stopPropagation(), e.preventDefault(), t.toggle('last'));
                      break;
                    default:
                      'continuePropagation' in e && e.continuePropagation();
                  }
              },
            },
            menuProps: { ...g, 'aria-labelledby': f, autoFocus: t.focusStrategy || !0, onClose: t.close },
          }
        );
      }
    },
    97965: function (e, t, n) {
      n.d(t, {
        U: function () {
          return s;
        },
      });
      var r = {};
      r = {
        'ar-AE': { dismiss: `\u{62A}\u{62C}\u{627}\u{647}\u{644}` },
        'bg-BG': { dismiss: `\u{41E}\u{442}\u{445}\u{432}\u{44A}\u{440}\u{43B}\u{44F}\u{43D}\u{435}` },
        'cs-CZ': { dismiss: 'Odstranit' },
        'da-DK': { dismiss: 'Luk' },
        'de-DE': { dismiss: `Schlie\xdfen` },
        'el-GR': { dismiss: `\u{391}\u{3C0}\u{3CC}\u{3C1}\u{3C1}\u{3B9}\u{3C8}\u{3B7}` },
        'en-US': { dismiss: 'Dismiss' },
        'es-ES': { dismiss: 'Descartar' },
        'et-EE': { dismiss: `L\xf5peta` },
        'fi-FI': { dismiss: `Hylk\xe4\xe4` },
        'fr-FR': { dismiss: 'Rejeter' },
        'he-IL': { dismiss: `\u{5D4}\u{5EA}\u{5E2}\u{5DC}\u{5DD}` },
        'hr-HR': { dismiss: 'Odbaci' },
        'hu-HU': { dismiss: `Elutas\xedt\xe1s` },
        'it-IT': { dismiss: 'Ignora' },
        'ja-JP': { dismiss: `\u{9589}\u{3058}\u{308B}` },
        'ko-KR': { dismiss: `\u{BB34}\u{C2DC}` },
        'lt-LT': { dismiss: 'Atmesti' },
        'lv-LV': { dismiss: `Ner\u{101}d\u{12B}t` },
        'nb-NO': { dismiss: 'Lukk' },
        'nl-NL': { dismiss: 'Negeren' },
        'pl-PL': { dismiss: 'Zignoruj' },
        'pt-BR': { dismiss: 'Descartar' },
        'pt-PT': { dismiss: 'Dispensar' },
        'ro-RO': { dismiss: 'Revocare' },
        'ru-RU': { dismiss: `\u{41F}\u{440}\u{43E}\u{43F}\u{443}\u{441}\u{442}\u{438}\u{442}\u{44C}` },
        'sk-SK': { dismiss: `Zru\u{161}i\u{165}` },
        'sl-SI': { dismiss: 'Opusti' },
        'sr-SP': { dismiss: 'Odbaci' },
        'sv-SE': { dismiss: 'Avvisa' },
        'tr-TR': { dismiss: 'Kapat' },
        'uk-UA': { dismiss: `\u{421}\u{43A}\u{430}\u{441}\u{443}\u{432}\u{430}\u{442}\u{438}` },
        'zh-CN': { dismiss: `\u{53D6}\u{6D88}` },
        'zh-TW': { dismiss: `\u{95DC}\u{9589}` },
      };
      var o = n(2265),
        l = n(37408),
        i = n(79822),
        a = n(13354);
      function s(e) {
        var t;
        let { onDismiss: n, ...s } = e,
          u = (0, i.q)((t = r) && t.__esModule ? t.default : t, '@react-aria/overlays'),
          c = (0, l.b)(s, u.format('dismiss'));
        return o.createElement(
          a.T,
          null,
          o.createElement('button', {
            ...c,
            tabIndex: -1,
            onClick: () => {
              n && n();
            },
            style: { width: 1, height: 1 },
          }),
        );
      }
    },
    71368: function (e, t, n) {
      n.d(t, {
        aV: function () {
          return f;
        },
        Bq: function () {
          return p;
        },
      });
      var r = n(2265);
      let o = (0, r.createContext)({});
      var l = n(18526);
      function i({ children: e }) {
        let t = (0, r.useMemo)(() => ({ register: () => {} }), []);
        return r.createElement(l.O.Provider, { value: t }, e);
      }
      var a = n(27546),
        s = n(54887),
        u = n(73165),
        c = n(79248);
      let d = r.createContext(null);
      function f(e) {
        var t;
        let n = (0, u.Av)(),
          { portalContainer: l = n ? null : document.body, isExiting: c } = e,
          [f, p] = (0, r.useState)(!1),
          g = (0, r.useMemo)(() => ({ contain: f, setContain: p }), [f, p]),
          { getContainer: h } = null !== (t = (0, r.useContext)(o)) && void 0 !== t ? t : {};
        if ((!e.portalContainer && h && (l = h()), !l)) return null;
        let v = e.children;
        return (
          e.disableFocusManagement || (v = r.createElement(a.MT, { restoreFocus: !0, contain: f && !c }, v)),
          (v = r.createElement(d.Provider, { value: g }, r.createElement(i, null, v))),
          s.createPortal(v, l)
        );
      }
      function p() {
        let e = (0, r.useContext)(d),
          t = null == e ? void 0 : e.setContain;
        (0, c.b)(() => {
          null == t || t(!0);
        }, [t]);
      }
    },
    64292: function (e, t, n) {
      n.d(t, {
        O: function () {
          return l;
        },
        v: function () {
          return o;
        },
      });
      var r = n(2265);
      let o = new WeakMap();
      function l(e) {
        let { triggerRef: t, isOpen: n, onClose: l } = e;
        (0, r.useEffect)(() => {
          if (!n || null === l) return;
          let e = (e) => {
            let n = e.target;
            if (
              !t.current ||
              (n instanceof Node && !n.contains(t.current)) ||
              e.target instanceof HTMLInputElement ||
              e.target instanceof HTMLTextAreaElement
            )
              return;
            let r = l || o.get(t.current);
            r && r();
          };
          return (
            window.addEventListener('scroll', e, !0),
            () => {
              window.removeEventListener('scroll', e, !0);
            }
          );
        }, [n, l, t]);
      }
    },
    48741: function (e, t, n) {
      n.d(t, {
        I: function () {
          return i;
        },
      });
      var r = n(64292),
        o = n(2265),
        l = n(80612);
      function i(e, t, n) {
        let i,
          { type: a } = e,
          { isOpen: s } = t;
        ((0, o.useEffect)(() => {
          n && n.current && (0, r.v).set(n.current, t.close);
        }),
          'menu' === a ? (i = !0) : 'listbox' === a && (i = 'listbox'));
        let u = (0, l.Me)();
        return {
          triggerProps: { 'aria-haspopup': i, 'aria-expanded': s, 'aria-controls': s ? u : void 0, onPress: t.toggle },
          overlayProps: { id: u },
        };
      }
    },
    74603: function (e, t, n) {
      n.d(t, {
        d: function () {
          return l;
        },
      });
      class r {
        getItemRect(e) {
          let t = this.ref.current;
          if (!t) return null;
          let n = null != e ? t.querySelector(`[data-key="${CSS.escape(e.toString())}"]`) : null;
          if (!n) return null;
          let r = t.getBoundingClientRect(),
            o = n.getBoundingClientRect();
          return {
            x: o.left - r.left + t.scrollLeft,
            y: o.top - r.top + t.scrollTop,
            width: o.width,
            height: o.height,
          };
        }
        getContentSize() {
          var e, t;
          let n = this.ref.current;
          return {
            width: null !== (e = null == n ? void 0 : n.scrollWidth) && void 0 !== e ? e : 0,
            height: null !== (t = null == n ? void 0 : n.scrollHeight) && void 0 !== t ? t : 0,
          };
        }
        getVisibleRect() {
          var e, t, n, r;
          let o = this.ref.current;
          return {
            x: null !== (e = null == o ? void 0 : o.scrollLeft) && void 0 !== e ? e : 0,
            y: null !== (t = null == o ? void 0 : o.scrollTop) && void 0 !== t ? t : 0,
            width: null !== (n = null == o ? void 0 : o.offsetWidth) && void 0 !== n ? n : 0,
            height: null !== (r = null == o ? void 0 : o.offsetHeight) && void 0 !== r ? r : 0,
          };
        }
        constructor(e) {
          this.ref = e;
        }
      }
      var o = n(90731);
      class l {
        isDisabled(e) {
          var t;
          return (
            'all' === this.disabledBehavior &&
            ((null === (t = e.props) || void 0 === t ? void 0 : t.isDisabled) || this.disabledKeys.has(e.key))
          );
        }
        findNextNonDisabled(e, t) {
          let n = e;
          for (; null != n; ) {
            let e = this.collection.getItem(n);
            if ((null == e ? void 0 : e.type) === 'item' && !this.isDisabled(e)) return n;
            n = t(n);
          }
          return null;
        }
        getNextKey(e) {
          let t = e;
          return (
            (t = this.collection.getKeyAfter(t)),
            this.findNextNonDisabled(t, (e) => this.collection.getKeyAfter(e))
          );
        }
        getPreviousKey(e) {
          let t = e;
          return (
            (t = this.collection.getKeyBefore(t)),
            this.findNextNonDisabled(t, (e) => this.collection.getKeyBefore(e))
          );
        }
        findKey(e, t, n) {
          let r = e,
            o = this.layoutDelegate.getItemRect(r);
          if (!o || null == r) return null;
          let l = o;
          do {
            if (null == (r = t(r))) break;
            o = this.layoutDelegate.getItemRect(r);
          } while (o && n(l, o) && null != r);
          return r;
        }
        isSameRow(e, t) {
          return e.y === t.y || e.x !== t.x;
        }
        isSameColumn(e, t) {
          return e.x === t.x || e.y !== t.y;
        }
        getKeyBelow(e) {
          return 'grid' === this.layout && 'vertical' === this.orientation
            ? this.findKey(e, (e) => this.getNextKey(e), this.isSameRow)
            : this.getNextKey(e);
        }
        getKeyAbove(e) {
          return 'grid' === this.layout && 'vertical' === this.orientation
            ? this.findKey(e, (e) => this.getPreviousKey(e), this.isSameRow)
            : this.getPreviousKey(e);
        }
        getNextColumn(e, t) {
          return t ? this.getPreviousKey(e) : this.getNextKey(e);
        }
        getKeyRightOf(e) {
          let t = 'ltr' === this.direction ? 'getKeyRightOf' : 'getKeyLeftOf';
          return this.layoutDelegate[t]
            ? ((e = this.layoutDelegate[t](e)), this.findNextNonDisabled(e, (e) => this.layoutDelegate[t](e)))
            : 'grid' === this.layout
              ? 'vertical' === this.orientation
                ? this.getNextColumn(e, 'rtl' === this.direction)
                : this.findKey(e, (e) => this.getNextColumn(e, 'rtl' === this.direction), this.isSameColumn)
              : 'horizontal' === this.orientation
                ? this.getNextColumn(e, 'rtl' === this.direction)
                : null;
        }
        getKeyLeftOf(e) {
          let t = 'ltr' === this.direction ? 'getKeyLeftOf' : 'getKeyRightOf';
          return this.layoutDelegate[t]
            ? ((e = this.layoutDelegate[t](e)), this.findNextNonDisabled(e, (e) => this.layoutDelegate[t](e)))
            : 'grid' === this.layout
              ? 'vertical' === this.orientation
                ? this.getNextColumn(e, 'ltr' === this.direction)
                : this.findKey(e, (e) => this.getNextColumn(e, 'ltr' === this.direction), this.isSameColumn)
              : 'horizontal' === this.orientation
                ? this.getNextColumn(e, 'ltr' === this.direction)
                : null;
        }
        getFirstKey() {
          let e = this.collection.getFirstKey();
          return this.findNextNonDisabled(e, (e) => this.collection.getKeyAfter(e));
        }
        getLastKey() {
          let e = this.collection.getLastKey();
          return this.findNextNonDisabled(e, (e) => this.collection.getKeyBefore(e));
        }
        getKeyPageAbove(e) {
          let t = this.ref.current,
            n = this.layoutDelegate.getItemRect(e);
          if (!n) return null;
          if (t && !(0, o.a)(t)) return this.getFirstKey();
          let r = e;
          if ('horizontal' === this.orientation) {
            let e = Math.max(0, n.x + n.width - this.layoutDelegate.getVisibleRect().width);
            for (; n && n.x > e && null != r; )
              n = null == (r = this.getKeyAbove(r)) ? null : this.layoutDelegate.getItemRect(r);
          } else {
            let e = Math.max(0, n.y + n.height - this.layoutDelegate.getVisibleRect().height);
            for (; n && n.y > e && null != r; )
              n = null == (r = this.getKeyAbove(r)) ? null : this.layoutDelegate.getItemRect(r);
          }
          return null != r ? r : this.getFirstKey();
        }
        getKeyPageBelow(e) {
          let t = this.ref.current,
            n = this.layoutDelegate.getItemRect(e);
          if (!n) return null;
          if (t && !(0, o.a)(t)) return this.getLastKey();
          let r = e;
          if ('horizontal' === this.orientation) {
            let e = Math.min(
              this.layoutDelegate.getContentSize().width,
              n.y - n.width + this.layoutDelegate.getVisibleRect().width,
            );
            for (; n && n.x < e && null != r; )
              n = null == (r = this.getKeyBelow(r)) ? null : this.layoutDelegate.getItemRect(r);
          } else {
            let e = Math.min(
              this.layoutDelegate.getContentSize().height,
              n.y - n.height + this.layoutDelegate.getVisibleRect().height,
            );
            for (; n && n.y < e && null != r; )
              n = null == (r = this.getKeyBelow(r)) ? null : this.layoutDelegate.getItemRect(r);
          }
          return null != r ? r : this.getLastKey();
        }
        getKeyForSearch(e, t) {
          if (!this.collator) return null;
          let n = this.collection,
            r = t || this.getFirstKey();
          for (; null != r; ) {
            let t = n.getItem(r);
            if (!t) break;
            let o = t.textValue.slice(0, e.length);
            if (t.textValue && 0 === this.collator.compare(o, e)) return r;
            r = this.getNextKey(r);
          }
          return null;
        }
        constructor(...e) {
          if (1 === e.length) {
            let t = e[0];
            ((this.collection = t.collection),
              (this.ref = t.ref),
              (this.collator = t.collator),
              (this.disabledKeys = t.disabledKeys || new Set()),
              (this.disabledBehavior = t.disabledBehavior || 'all'),
              (this.orientation = t.orientation || 'vertical'),
              (this.direction = t.direction),
              (this.layout = t.layout || 'stack'),
              (this.layoutDelegate = t.layoutDelegate || new r(t.ref)));
          } else
            ((this.collection = e[0]),
              (this.disabledKeys = e[1]),
              (this.ref = e[2]),
              (this.collator = e[3]),
              (this.layout = 'stack'),
              (this.orientation = 'vertical'),
              (this.disabledBehavior = 'all'),
              (this.layoutDelegate = new r(this.ref)));
          'stack' === this.layout &&
            'vertical' === this.orientation &&
            ((this.getKeyLeftOf = void 0), (this.getKeyRightOf = void 0));
        }
      }
    },
    59375: function (e, t, n) {
      n.d(t, {
        C: function () {
          return c;
        },
      });
      var r = n(64913),
        o = n(87603),
        l = n(46671),
        i = n(277),
        a = n(67756),
        s = n(86110),
        u = n(2265);
      function c(e) {
        let {
            selectionManager: t,
            key: n,
            ref: c,
            shouldSelectOnPressUp: p,
            shouldUseVirtualFocus: g,
            focus: h,
            isDisabled: v,
            onAction: m,
            allowsDifferentPressOrigin: y,
            linkBehavior: b = 'action',
          } = e,
          w = (0, l.tv)(),
          x = (e) => {
            if ('keyboard' === e.pointerType && (0, r.F)(e)) t.toggleSelection(n);
            else {
              if ('none' === t.selectionMode) return;
              if (t.isLink(n)) {
                if ('selection' === b && c.current) {
                  let r = t.getItemProps(n);
                  (w.open(c.current, e, r.href, r.routerOptions), t.setSelectedKeys(t.selectedKeys));
                  return;
                }
                if ('override' === b || 'none' === b) return;
              }
              'single' === t.selectionMode
                ? t.isSelected(n) && !t.disallowEmptySelection
                  ? t.toggleSelection(n)
                  : t.replaceSelection(n)
                : e && e.shiftKey
                  ? t.extendSelection(n)
                  : 'toggle' === t.selectionBehavior ||
                      (e && ((0, r.y)(e) || 'touch' === e.pointerType || 'virtual' === e.pointerType))
                    ? t.toggleSelection(n)
                    : t.replaceSelection(n);
            }
          };
        ((0, u.useEffect)(() => {
          n === t.focusedKey &&
            t.isFocused &&
            !g &&
            (h ? h() : document.activeElement !== c.current && c.current && (0, o.e)(c.current));
        }, [c, n, t.focusedKey, t.childFocusStrategy, t.isFocused, g]),
          (v = v || t.isDisabled(n)));
        let E = {};
        g || v
          ? v &&
            (E.onMouseDown = (e) => {
              e.preventDefault();
            })
          : (E = {
              tabIndex: n === t.focusedKey ? 0 : -1,
              onFocus(e) {
                e.target === c.current && t.setFocusedKey(n);
              },
            });
        let K = t.isLink(n) && 'override' === b,
          S = t.isLink(n) && 'selection' !== b && 'none' !== b,
          D = !v && t.canSelectItem(n) && !K,
          C = (m || S) && !v,
          k = C && ('replace' === t.selectionBehavior ? !D : !D || t.isEmpty),
          T = C && D && 'replace' === t.selectionBehavior,
          P = k || T,
          L = (0, u.useRef)(null),
          N = P && D,
          A = (0, u.useRef)(!1),
          R = (0, u.useRef)(!1),
          F = (e) => {
            if ((m && m(), S && c.current)) {
              let r = t.getItemProps(n);
              w.open(c.current, e, r.href, r.routerOptions);
            }
          },
          M = {};
        (p
          ? ((M.onPressStart = (e) => {
              ((L.current = e.pointerType), (A.current = N), 'keyboard' === e.pointerType && (!P || f()) && x(e));
            }),
            y
              ? ((M.onPressUp = k
                  ? void 0
                  : (e) => {
                      'keyboard' !== e.pointerType && D && x(e);
                    }),
                (M.onPress = k ? F : void 0))
              : (M.onPress = (e) => {
                  k || (T && 'mouse' !== e.pointerType)
                    ? ('keyboard' !== e.pointerType || d()) && F(e)
                    : 'keyboard' !== e.pointerType && D && x(e);
                }))
          : ((M.onPressStart = (e) => {
              ((L.current = e.pointerType),
                (A.current = N),
                (R.current = k),
                D && (('mouse' === e.pointerType && !k) || ('keyboard' === e.pointerType && (!C || f()))) && x(e));
            }),
            (M.onPress = (e) => {
              ('touch' === e.pointerType ||
                'pen' === e.pointerType ||
                'virtual' === e.pointerType ||
                ('keyboard' === e.pointerType && P && d()) ||
                ('mouse' === e.pointerType && R.current)) &&
                (P ? F(e) : D && x(e));
            })),
          (E['data-key'] = n),
          (M.preventFocusOnPress = g));
        let { pressProps: B, isPressed: I } = (0, a.r)(M),
          O = T
            ? (e) => {
                'mouse' === L.current && (e.stopPropagation(), e.preventDefault(), F(e));
              }
            : void 0,
          { longPressProps: z } = (0, s.T)({
            isDisabled: !N,
            onLongPress(e) {
              'touch' === e.pointerType && (x(e), t.setSelectionBehavior('toggle'));
            },
          }),
          _ = t.isLink(n)
            ? (e) => {
                l.nG.isOpening || e.preventDefault();
              }
            : void 0;
        return {
          itemProps: (0, i.d)(E, D || k ? B : {}, N ? z : {}, {
            onDoubleClick: O,
            onDragStartCapture: (e) => {
              'touch' === L.current && A.current && e.preventDefault();
            },
            onClick: _,
          }),
          isPressed: I,
          isSelected: t.isSelected(n),
          isFocused: t.isFocused && t.focusedKey === n,
          isDisabled: v,
          allowsSelection: D,
          hasAction: P,
        };
      }
      function d() {
        let e = window.event;
        return (null == e ? void 0 : e.key) === 'Enter';
      }
      function f() {
        let e = window.event;
        return (null == e ? void 0 : e.key) === ' ' || (null == e ? void 0 : e.code) === 'Space';
      }
    },
    33954: function (e, t, n) {
      n.d(t, {
        _: function () {
          return E;
        },
      });
      var r = n(64913),
        o = n(80112),
        l = n(54887),
        i = n(2265),
        a = n(27546),
        s = n(87603),
        u = n(46671),
        c = n(250),
        d = n(7353);
      function f(e, t, n, r) {
        let o = (0, d.i)(n),
          l = null == n;
        (0, i.useEffect)(() => {
          if (l || !e.current) return;
          let n = e.current;
          return (
            n.addEventListener(t, o, r),
            () => {
              n.removeEventListener(t, o, r);
            }
          );
        }, [e, t, r, l, o]);
      }
      var p = n(90731);
      function g(e, t) {
        let n = h(e, t, 'left'),
          r = h(e, t, 'top'),
          o = t.offsetWidth,
          l = t.offsetHeight,
          i = e.scrollLeft,
          a = e.scrollTop,
          { borderTopWidth: s, borderLeftWidth: u } = getComputedStyle(e),
          c = e.scrollLeft + parseInt(u, 10),
          d = e.scrollTop + parseInt(s, 10),
          f = c + e.clientWidth,
          p = d + e.clientHeight;
        (n <= i ? (i = n - parseInt(u, 10)) : n + o > f && (i += n + o - f),
          r <= d ? (a = r - parseInt(s, 10)) : r + l > p && (a += r + l - p),
          (e.scrollLeft = i),
          (e.scrollTop = a));
      }
      function h(e, t, n) {
        let r = 'left' === n ? 'offsetLeft' : 'offsetTop',
          o = 0;
        for (; t.offsetParent && ((o += t[r]), t.offsetParent !== e); ) {
          if (t.offsetParent.contains(e)) {
            o -= e[r];
            break;
          }
          t = t.offsetParent;
        }
        return o;
      }
      function v(e, t) {
        if (e && document.contains(e)) {
          let i = document.scrollingElement || document.documentElement;
          if ('hidden' === window.getComputedStyle(i).overflow)
            for (let t of (function (e, t) {
              let n = [];
              for (; e && e !== document.documentElement; ) ((0, p.a)(e, void 0) && n.push(e), (e = e.parentElement));
              return n;
            })(e))
              g(t, e);
          else {
            var n, r, o, l;
            let { left: i, top: a } = e.getBoundingClientRect();
            null == e || null === (n = e.scrollIntoView) || void 0 === n || n.call(e, { block: 'nearest' });
            let { left: s, top: u } = e.getBoundingClientRect();
            (Math.abs(i - s) > 1 || Math.abs(a - u) > 1) &&
              (null == t ||
                null === (o = t.containingElement) ||
                void 0 === o ||
                null === (r = o.scrollIntoView) ||
                void 0 === r ||
                r.call(o, { block: 'center', inline: 'center' }),
              null === (l = e.scrollIntoView) || void 0 === l || l.call(e, { block: 'nearest' }));
          }
        }
      }
      var m = n(277),
        y = n(95729),
        b = n(34909),
        w = n(74603),
        x = n(15795);
      function E(e) {
        let { selectionManager: t, collection: n, disabledKeys: d, ref: p, keyboardDelegate: h, layoutDelegate: E } = e,
          K = (0, x.X)({ usage: 'search', sensitivity: 'base' }),
          S = t.disabledBehavior,
          D = (0, i.useMemo)(
            () =>
              h ||
              new w.d({ collection: n, disabledKeys: d, disabledBehavior: S, ref: p, collator: K, layoutDelegate: E }),
            [h, E, n, d, p, K, S],
          ),
          { collectionProps: C } = (function (e) {
            let t,
              {
                selectionManager: n,
                keyboardDelegate: d,
                ref: p,
                autoFocus: h = !1,
                shouldFocusWrap: w = !1,
                disallowEmptySelection: x = !1,
                disallowSelectAll: E = !1,
                selectOnFocus: K = 'replace' === n.selectionBehavior,
                disallowTypeAhead: S = !1,
                shouldUseVirtualFocus: D,
                allowsTabNavigation: C = !1,
                isVirtualized: k,
                scrollRef: T = p,
                linkBehavior: P = 'action',
              } = e,
              { direction: L } = (0, b.j)(),
              N = (0, u.tv)(),
              A = (0, i.useRef)({ top: 0, left: 0 });
            f(
              T,
              'scroll',
              k
                ? void 0
                : () => {
                    var e, t, n, r;
                    A.current = {
                      top:
                        null !== (n = null === (e = T.current) || void 0 === e ? void 0 : e.scrollTop) && void 0 !== n
                          ? n
                          : 0,
                      left:
                        null !== (r = null === (t = T.current) || void 0 === t ? void 0 : t.scrollLeft) && void 0 !== r
                          ? r
                          : 0,
                    };
                  },
            );
            let R = (0, i.useRef)(h);
            (0, i.useEffect)(() => {
              if (R.current) {
                var e, t, r, o;
                let l = null;
                ('first' === h &&
                  (l =
                    null !== (r = null === (e = d.getFirstKey) || void 0 === e ? void 0 : e.call(d)) && void 0 !== r
                      ? r
                      : null),
                  'last' === h &&
                    (l =
                      null !== (o = null === (t = d.getLastKey) || void 0 === t ? void 0 : t.call(d)) && void 0 !== o
                        ? o
                        : null));
                let i = n.selectedKeys;
                if (i.size) {
                  for (let e of i)
                    if (n.canSelectItem(e)) {
                      l = e;
                      break;
                    }
                }
                (n.setFocused(!0), n.setFocusedKey(l), null == l && !D && p.current && (0, s.e)(p.current));
              }
            }, []);
            let F = (0, i.useRef)(n.focusedKey);
            ((0, i.useEffect)(() => {
              if (
                n.isFocused &&
                null != n.focusedKey &&
                (n.focusedKey !== F.current || R.current) &&
                T.current &&
                p.current
              ) {
                let e = (0, y.Jz)(),
                  t = p.current.querySelector(`[data-key="${CSS.escape(n.focusedKey.toString())}"]`);
                if (!t) return;
                ('keyboard' === e || R.current) &&
                  (g(T.current, t), 'virtual' !== e && v(t, { containingElement: p.current }));
              }
              (!D && n.isFocused && null == n.focusedKey && null != F.current && p.current && (0, s.e)(p.current),
                (F.current = n.focusedKey),
                (R.current = !1));
            }),
              f(p, 'react-aria-focus-scope-restore', (e) => {
                (e.preventDefault(), n.setFocused(!0));
              }));
            let M = {
                onKeyDown: (e) => {
                  var t, o, i, s, u, f, g, h, v, m, y, b, S;
                  if (
                    (e.altKey && 'Tab' === e.key && e.preventDefault(),
                    !(null === (t = p.current) || void 0 === t ? void 0 : t.contains(e.target)))
                  )
                    return;
                  let D = (t, o) => {
                    if (null != t) {
                      if (n.isLink(t) && 'selection' === P && K && !(0, r.F)(e)) {
                        var i;
                        (0, l.flushSync)(() => {
                          n.setFocusedKey(t, o);
                        });
                        let r =
                            null === (i = T.current) || void 0 === i
                              ? void 0
                              : i.querySelector(`[data-key="${CSS.escape(t.toString())}"]`),
                          a = n.getItemProps(t);
                        r && N.open(r, e, a.href, a.routerOptions);
                        return;
                      }
                      (n.setFocusedKey(t, o),
                        (n.isLink(t) && 'override' === P) ||
                          (e.shiftKey && 'multiple' === n.selectionMode
                            ? n.extendSelection(t)
                            : K && !(0, r.F)(e) && n.replaceSelection(t)));
                    }
                  };
                  switch (e.key) {
                    case 'ArrowDown':
                      if (d.getKeyBelow) {
                        let t =
                          null != n.focusedKey
                            ? null === (o = d.getKeyBelow) || void 0 === o
                              ? void 0
                              : o.call(d, n.focusedKey)
                            : null === (i = d.getFirstKey) || void 0 === i
                              ? void 0
                              : i.call(d);
                        (null == t &&
                          w &&
                          (t = null === (s = d.getFirstKey) || void 0 === s ? void 0 : s.call(d, n.focusedKey)),
                          null != t && (e.preventDefault(), D(t)));
                      }
                      break;
                    case 'ArrowUp':
                      if (d.getKeyAbove) {
                        let t =
                          null != n.focusedKey
                            ? null === (u = d.getKeyAbove) || void 0 === u
                              ? void 0
                              : u.call(d, n.focusedKey)
                            : null === (f = d.getLastKey) || void 0 === f
                              ? void 0
                              : f.call(d);
                        (null == t &&
                          w &&
                          (t = null === (g = d.getLastKey) || void 0 === g ? void 0 : g.call(d, n.focusedKey)),
                          null != t && (e.preventDefault(), D(t)));
                      }
                      break;
                    case 'ArrowLeft':
                      if (d.getKeyLeftOf) {
                        let t =
                          null != n.focusedKey
                            ? null === (h = d.getKeyLeftOf) || void 0 === h
                              ? void 0
                              : h.call(d, n.focusedKey)
                            : null;
                        (null == t &&
                          w &&
                          (t =
                            'rtl' === L
                              ? null === (v = d.getFirstKey) || void 0 === v
                                ? void 0
                                : v.call(d, n.focusedKey)
                              : null === (m = d.getLastKey) || void 0 === m
                                ? void 0
                                : m.call(d, n.focusedKey)),
                          null != t && (e.preventDefault(), D(t, 'rtl' === L ? 'first' : 'last')));
                      }
                      break;
                    case 'ArrowRight':
                      if (d.getKeyRightOf) {
                        let t =
                          null != n.focusedKey
                            ? null === (y = d.getKeyRightOf) || void 0 === y
                              ? void 0
                              : y.call(d, n.focusedKey)
                            : null;
                        (null == t &&
                          w &&
                          (t =
                            'rtl' === L
                              ? null === (b = d.getLastKey) || void 0 === b
                                ? void 0
                                : b.call(d, n.focusedKey)
                              : null === (S = d.getFirstKey) || void 0 === S
                                ? void 0
                                : S.call(d, n.focusedKey)),
                          null != t && (e.preventDefault(), D(t, 'rtl' === L ? 'last' : 'first')));
                      }
                      break;
                    case 'Home':
                      if (d.getFirstKey) {
                        e.preventDefault();
                        let t = d.getFirstKey(n.focusedKey, (0, r.y)(e));
                        (n.setFocusedKey(t),
                          null != t &&
                            ((0, r.y)(e) && e.shiftKey && 'multiple' === n.selectionMode
                              ? n.extendSelection(t)
                              : K && n.replaceSelection(t)));
                      }
                      break;
                    case 'End':
                      if (d.getLastKey) {
                        e.preventDefault();
                        let t = d.getLastKey(n.focusedKey, (0, r.y)(e));
                        (n.setFocusedKey(t),
                          null != t &&
                            ((0, r.y)(e) && e.shiftKey && 'multiple' === n.selectionMode
                              ? n.extendSelection(t)
                              : K && n.replaceSelection(t)));
                      }
                      break;
                    case 'PageDown':
                      if (d.getKeyPageBelow && null != n.focusedKey) {
                        let t = d.getKeyPageBelow(n.focusedKey);
                        null != t && (e.preventDefault(), D(t));
                      }
                      break;
                    case 'PageUp':
                      if (d.getKeyPageAbove && null != n.focusedKey) {
                        let t = d.getKeyPageAbove(n.focusedKey);
                        null != t && (e.preventDefault(), D(t));
                      }
                      break;
                    case 'a':
                      (0, r.y)(e) && 'multiple' === n.selectionMode && !0 !== E && (e.preventDefault(), n.selectAll());
                      break;
                    case 'Escape':
                      x || 0 === n.selectedKeys.size || (e.stopPropagation(), e.preventDefault(), n.clearSelection());
                      break;
                    case 'Tab':
                      if (!C) {
                        if (e.shiftKey) p.current.focus();
                        else {
                          let e,
                            t,
                            n = (0, a.QL)(p.current, { tabbable: !0 });
                          do (t = n.lastChild()) && (e = t);
                          while (t);
                          e && !e.contains(document.activeElement) && (0, c.A)(e);
                        }
                      }
                  }
                },
                onFocus: (e) => {
                  if (n.isFocused) {
                    e.currentTarget.contains(e.target) || n.setFocused(!1);
                    return;
                  }
                  if (e.currentTarget.contains(e.target)) {
                    if ((n.setFocused(!0), null == n.focusedKey)) {
                      var t, r, o, l;
                      let i = (e) => {
                          null != e && (n.setFocusedKey(e), K && n.replaceSelection(e));
                        },
                        a = e.relatedTarget;
                      a && e.currentTarget.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING
                        ? i(
                            null !== (o = n.lastSelectedKey) && void 0 !== o
                              ? o
                              : null === (t = d.getLastKey) || void 0 === t
                                ? void 0
                                : t.call(d),
                          )
                        : i(
                            null !== (l = n.firstSelectedKey) && void 0 !== l
                              ? l
                              : null === (r = d.getFirstKey) || void 0 === r
                                ? void 0
                                : r.call(d),
                          );
                    } else
                      !k &&
                        T.current &&
                        ((T.current.scrollTop = A.current.top), (T.current.scrollLeft = A.current.left));
                    if (null != n.focusedKey && T.current) {
                      let e = T.current.querySelector(`[data-key="${CSS.escape(n.focusedKey.toString())}"]`);
                      e &&
                        (e.contains(document.activeElement) || (0, c.A)(e),
                        'keyboard' === (0, y.Jz)() && v(e, { containingElement: p.current }));
                    }
                  }
                },
                onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || n.setFocused(!1);
                },
                onMouseDown(e) {
                  T.current === e.target && e.preventDefault();
                },
              },
              { typeSelectProps: B } = (0, o.i)({ keyboardDelegate: d, selectionManager: n });
            return (
              S || (M = (0, m.d)(B, M)),
              D || (t = null == n.focusedKey ? 0 : -1),
              { collectionProps: { ...M, tabIndex: t } }
            );
          })({ ...e, ref: p, selectionManager: t, keyboardDelegate: D });
        return { listProps: C };
      }
    },
    80112: function (e, t, n) {
      n.d(t, {
        i: function () {
          return o;
        },
      });
      var r = n(2265);
      function o(e) {
        let { keyboardDelegate: t, selectionManager: n, onTypeSelect: o } = e,
          l = (0, r.useRef)({ search: '', timeout: void 0 }).current;
        return {
          typeSelectProps: {
            onKeyDownCapture: t.getKeyForSearch
              ? (e) => {
                  var r;
                  let i = 1 !== (r = e.key).length && /^[A-Z]/i.test(r) ? '' : r;
                  if (i && !e.ctrlKey && !e.metaKey && e.currentTarget.contains(e.target)) {
                    if (
                      (' ' !== i ||
                        !(l.search.trim().length > 0) ||
                        (e.preventDefault(), 'continuePropagation' in e || e.stopPropagation()),
                      (l.search += i),
                      null != t.getKeyForSearch)
                    ) {
                      let e = t.getKeyForSearch(l.search, n.focusedKey);
                      (null == e && (e = t.getKeyForSearch(l.search)), null != e && (n.setFocusedKey(e), o && o(e)));
                    }
                    (clearTimeout(l.timeout),
                      (l.timeout = setTimeout(() => {
                        l.search = '';
                      }, 1e3)));
                  }
                }
              : void 0,
          },
        };
      }
    },
    64913: function (e, t, n) {
      n.d(t, {
        F: function () {
          return o;
        },
        y: function () {
          return l;
        },
      });
      var r = n(40541);
      function o(e) {
        return (0, r.ad)() ? e.altKey : e.ctrlKey;
      }
      function l(e) {
        return (0, r.V5)() ? e.metaKey : e.ctrlKey;
      }
    },
    90731: function (e, t, n) {
      n.d(t, {
        a: function () {
          return r;
        },
      });
      function r(e, t) {
        if (!e) return !1;
        let n = window.getComputedStyle(e),
          r = /(auto|scroll)/.test(n.overflow + n.overflowX + n.overflowY);
        return (r && t && (r = e.scrollHeight !== e.clientHeight || e.scrollWidth !== e.clientWidth), r);
      }
    },
    13354: function (e, t, n) {
      n.d(t, {
        S: function () {
          return a;
        },
        T: function () {
          return s;
        },
      });
      var r = n(277),
        o = n(2265),
        l = n(8381);
      let i = {
        border: 0,
        clip: 'rect(0 0 0 0)',
        clipPath: 'inset(50%)',
        height: '1px',
        margin: '-1px',
        overflow: 'hidden',
        padding: 0,
        position: 'absolute',
        width: '1px',
        whiteSpace: 'nowrap',
      };
      function a(e = {}) {
        let { style: t, isFocusable: n } = e,
          [r, a] = (0, o.useState)(!1),
          { focusWithinProps: s } = (0, l.L)({ isDisabled: !n, onFocusWithinChange: (e) => a(e) }),
          u = (0, o.useMemo)(() => (r ? t : t ? { ...i, ...t } : i), [r]);
        return { visuallyHiddenProps: { ...s, style: u } };
      }
      function s(e) {
        let { children: t, elementType: n = 'div', isFocusable: l, style: i, ...s } = e,
          { visuallyHiddenProps: u } = a(e);
        return o.createElement(n, (0, r.d)(s, u), t);
      }
    },
    82563: function (e, t, n) {
      n.d(t, {
        c: function () {
          return l;
        },
      });
      var r = n(2265);
      function o(e) {
        return null;
      }
      o.getCollectionNode = function* (e, t) {
        let { childItems: n, title: o, children: l } = e,
          i = e.title || e.children,
          a = e.textValue || ('string' == typeof i ? i : '') || e['aria-label'] || '';
        (a ||
          (null == t ? void 0 : t.suppressTextValueWarning) ||
          console.warn(
            '<Item> with non-plain text contents is unsupported by type to select for accessibility. Please add a `textValue` prop.',
          ),
          yield {
            type: 'item',
            props: e,
            rendered: i,
            textValue: a,
            'aria-label': e['aria-label'],
            hasChildNodes:
              null != e.hasChildItems
                ? e.hasChildItems
                : !!(e.childItems || (e.title && r.Children.count(e.children) > 0)),
            *childNodes() {
              if (n) for (let e of n) yield { type: 'item', value: e };
              else if (o) {
                let e = [];
                (r.Children.forEach(l, (t) => {
                  e.push({ type: 'item', element: t });
                }),
                  yield* e);
              }
            },
          });
      };
      let l = o;
    },
    87661: function (e, t, n) {
      n.d(t, {
        i: function () {
          return o;
        },
      });
      let r = new WeakMap();
      function o(e) {
        let t = r.get(e);
        if (null != t) return t;
        let n = 0,
          o = (t) => {
            for (let r of t)
              'section' === r.type ? o('function' == typeof e.getChildren ? e.getChildren(r.key) : r.childNodes) : n++;
          };
        return (o(e), r.set(e, n), n);
      }
    },
    34921: function (e, t, n) {
      n.d(t, {
        K: function () {
          return a;
        },
      });
      var r = n(2265);
      class o {
        build(e, t) {
          return ((this.context = t), l(() => this.iterateCollection(e)));
        }
        *iterateCollection(e) {
          let { children: t, items: n } = e;
          if (r.isValidElement(t) && t.type === r.Fragment)
            yield* this.iterateCollection({ children: t.props.children, items: n });
          else if ('function' == typeof t) {
            if (!n) throw Error('props.children was a function but props.items is missing');
            let e = 0;
            for (let r of n) (yield* this.getFullNode({ value: r, index: e }, { renderer: t }), e++);
          } else {
            let e = [];
            r.Children.forEach(t, (t) => {
              t && e.push(t);
            });
            let n = 0;
            for (let t of e) for (let e of this.getFullNode({ element: t, index: n }, {})) (n++, yield e);
          }
        }
        getKey(e, t, n, r) {
          if (null != e.key) return e.key;
          if ('cell' === t.type && null != t.key) return `${r}${t.key}`;
          let o = t.value;
          if (null != o) {
            var l;
            let e = null !== (l = o.key) && void 0 !== l ? l : o.id;
            if (null == e) throw Error('No key found for item');
            return e;
          }
          return r ? `${r}.${t.index}` : `$.${t.index}`;
        }
        getChildState(e, t) {
          return { renderer: t.renderer || e.renderer };
        }
        *getFullNode(e, t, n, o) {
          var a, s, u, c, d, f, p, g;
          if (r.isValidElement(e.element) && e.element.type === r.Fragment) {
            let l = [];
            r.Children.forEach(e.element.props.children, (e) => {
              l.push(e);
            });
            let i = null !== (a = e.index) && void 0 !== a ? a : 0;
            for (let e of l) yield* this.getFullNode({ element: e, index: i++ }, t, n, o);
            return;
          }
          let h = e.element;
          if (!h && e.value && t && t.renderer) {
            let n = this.cache.get(e.value);
            if (n && (!n.shouldInvalidate || !n.shouldInvalidate(this.context))) {
              ((n.index = e.index), (n.parentKey = o ? o.key : null), yield n);
              return;
            }
            h = t.renderer(e.value);
          }
          if (r.isValidElement(h)) {
            let r = h.type;
            if ('function' != typeof r && 'function' != typeof r.getCollectionNode) {
              let e = h.type;
              throw Error(`Unknown element <${e}> in collection.`);
            }
            let l = r.getCollectionNode(h.props, this.context),
              a = null !== (s = e.index) && void 0 !== s ? s : 0,
              p = l.next();
            for (; !p.done && p.value; ) {
              let r = p.value;
              e.index = a;
              let s = null !== (u = r.key) && void 0 !== u ? u : null;
              null == s && (s = r.element ? null : this.getKey(h, e, t, n));
              let g = [
                ...this.getFullNode(
                  {
                    ...r,
                    key: s,
                    index: a,
                    wrapper: (function (e, t) {
                      return e && t ? (n) => e(t(n)) : e || t || void 0;
                    })(e.wrapper, r.wrapper),
                  },
                  this.getChildState(t, r),
                  n ? `${n}${h.key}` : h.key,
                  o,
                ),
              ];
              for (let t of g) {
                if (
                  ((t.value =
                    null !== (d = null !== (c = r.value) && void 0 !== c ? c : e.value) && void 0 !== d ? d : null),
                  t.value && this.cache.set(t.value, t),
                  e.type && t.type !== e.type)
                )
                  throw Error(
                    `Unsupported type <${i(t.type)}> in <${i(null !== (f = null == o ? void 0 : o.type) && void 0 !== f ? f : 'unknown parent type')}>. Only <${i(e.type)}> is supported.`,
                  );
                (a++, yield t);
              }
              p = l.next(g);
            }
            return;
          }
          if (null == e.key || null == e.type) return;
          let v = this,
            m = {
              type: e.type,
              props: e.props,
              key: e.key,
              parentKey: o ? o.key : null,
              value: null !== (p = e.value) && void 0 !== p ? p : null,
              level: o ? o.level + 1 : 0,
              index: e.index,
              rendered: e.rendered,
              textValue: null !== (g = e.textValue) && void 0 !== g ? g : '',
              'aria-label': e['aria-label'],
              wrapper: e.wrapper,
              shouldInvalidate: e.shouldInvalidate,
              hasChildNodes: e.hasChildNodes || !1,
              childNodes: l(function* () {
                if (!e.hasChildNodes || !e.childNodes) return;
                let n = 0;
                for (let r of e.childNodes())
                  for (let e of (null != r.key && (r.key = `${m.key}${r.key}`),
                  v.getFullNode({ ...r, index: n }, v.getChildState(t, r), m.key, m)))
                    (n++, yield e);
              }),
            };
          yield m;
        }
        constructor() {
          this.cache = new WeakMap();
        }
      }
      function l(e) {
        let t = [],
          n = null;
        return {
          *[Symbol.iterator]() {
            for (let e of t) yield e;
            for (let r of (n || (n = e()), n)) (t.push(r), yield r);
          },
        };
      }
      function i(e) {
        return e[0].toUpperCase() + e.slice(1);
      }
      function a(e, t, n) {
        let l = (0, r.useMemo)(() => new o(), []),
          { children: i, items: a, collection: s } = e;
        return (0, r.useMemo)(() => s || t(l.build({ children: i, items: a }, n)), [l, i, a, s, n, t]);
      }
    },
    75699: function (e, t, n) {
      n.d(t, {
        W: function () {
          return l;
        },
      });
      var r = n(89259),
        o = n(2265);
      function l(e) {
        let t = (0, r.d)(e),
          [n, l] = (0, o.useState)(null),
          [i, a] = (0, o.useState)([]),
          s = () => {
            (a([]), t.close());
          };
        return {
          focusStrategy: n,
          ...t,
          open(e = null) {
            (l(e), t.open());
          },
          toggle(e = null) {
            (l(e), t.toggle());
          },
          close() {
            s();
          },
          expandedKeysStack: i,
          openSubmenu: (e, t) => {
            a((n) => (t > n.length ? n : [...n.slice(0, t), e]));
          },
          closeSubmenu: (e, t) => {
            a((n) => (n[t] === e ? n.slice(0, t) : n));
          },
        };
      }
    },
    89259: function (e, t, n) {
      n.d(t, {
        d: function () {
          return l;
        },
      });
      var r = n(2265),
        o = n(41821);
      function l(e) {
        let [t, n] = (0, o.z)(e.isOpen, e.defaultOpen || !1, e.onOpenChange),
          l = (0, r.useCallback)(() => {
            n(!0);
          }, [n]),
          i = (0, r.useCallback)(() => {
            n(!1);
          }, [n]),
          a = (0, r.useCallback)(() => {
            n(!t);
          }, [n, t]);
        return { isOpen: t, setOpen: n, open: l, close: i, toggle: a };
      }
    },
    91980: function (e, t, n) {
      n.d(t, {
        Y: function () {
          return r;
        },
      });
      class r extends Set {
        constructor(e, t, n) {
          (super(e),
            e instanceof r
              ? ((this.anchorKey = null != t ? t : e.anchorKey), (this.currentKey = null != n ? n : e.currentKey))
              : ((this.anchorKey = null != t ? t : null), (this.currentKey = null != n ? n : null)));
        }
      }
    },
    12187: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return i;
        },
      });
      var r = n(91980);
      function o(e, t, n) {
        if (t.parentKey === n.parentKey) return t.index - n.index;
        let r = [...l(e, t), t],
          o = [...l(e, n), n],
          i = r.slice(0, o.length).findIndex((e, t) => e !== o[t]);
        return -1 !== i
          ? ((t = r[i]), (n = o[i]), t.index - n.index)
          : r.findIndex((e) => e === n) >= 0
            ? 1
            : (o.findIndex((e) => e === t), -1);
      }
      function l(e, t) {
        let n = [],
          r = t;
        for (; (null == r ? void 0 : r.parentKey) != null; ) (r = e.getItem(r.parentKey)) && n.unshift(r);
        return n;
      }
      class i {
        get selectionMode() {
          return this.state.selectionMode;
        }
        get disallowEmptySelection() {
          return this.state.disallowEmptySelection;
        }
        get selectionBehavior() {
          return this.state.selectionBehavior;
        }
        setSelectionBehavior(e) {
          this.state.setSelectionBehavior(e);
        }
        get isFocused() {
          return this.state.isFocused;
        }
        setFocused(e) {
          this.state.setFocused(e);
        }
        get focusedKey() {
          return this.state.focusedKey;
        }
        get childFocusStrategy() {
          return this.state.childFocusStrategy;
        }
        setFocusedKey(e, t) {
          (null == e || this.collection.getItem(e)) && this.state.setFocusedKey(e, t);
        }
        get selectedKeys() {
          return 'all' === this.state.selectedKeys ? new Set(this.getSelectAllKeys()) : this.state.selectedKeys;
        }
        get rawSelection() {
          return this.state.selectedKeys;
        }
        isSelected(e) {
          if ('none' === this.state.selectionMode) return !1;
          let t = this.getKey(e);
          return (
            null != t && ('all' === this.state.selectedKeys ? this.canSelectItem(t) : this.state.selectedKeys.has(t))
          );
        }
        get isEmpty() {
          return 'all' !== this.state.selectedKeys && 0 === this.state.selectedKeys.size;
        }
        get isSelectAll() {
          if (this.isEmpty) return !1;
          if ('all' === this.state.selectedKeys) return !0;
          if (null != this._isSelectAll) return this._isSelectAll;
          let e = this.getSelectAllKeys(),
            t = this.state.selectedKeys;
          return ((this._isSelectAll = e.every((e) => t.has(e))), this._isSelectAll);
        }
        get firstSelectedKey() {
          var e;
          let t = null;
          for (let e of this.state.selectedKeys) {
            let n = this.collection.getItem(e);
            (!t || (n && 0 > o(this.collection, n, t))) && (t = n);
          }
          return null !== (e = null == t ? void 0 : t.key) && void 0 !== e ? e : null;
        }
        get lastSelectedKey() {
          var e;
          let t = null;
          for (let e of this.state.selectedKeys) {
            let n = this.collection.getItem(e);
            (!t || (n && o(this.collection, n, t) > 0)) && (t = n);
          }
          return null !== (e = null == t ? void 0 : t.key) && void 0 !== e ? e : null;
        }
        get disabledKeys() {
          return this.state.disabledKeys;
        }
        get disabledBehavior() {
          return this.state.disabledBehavior;
        }
        extendSelection(e) {
          let t;
          if ('none' === this.selectionMode) return;
          if ('single' === this.selectionMode) {
            this.replaceSelection(e);
            return;
          }
          let n = this.getKey(e);
          if (null != n) {
            if ('all' === this.state.selectedKeys) t = new r.Y([n], n, n);
            else {
              var o, l;
              let e = this.state.selectedKeys,
                i = null !== (o = e.anchorKey) && void 0 !== o ? o : n;
              for (let o of ((t = new r.Y(e, i, n)),
              this.getKeyRange(i, null !== (l = e.currentKey) && void 0 !== l ? l : n)))
                t.delete(o);
              for (let e of this.getKeyRange(n, i)) this.canSelectItem(e) && t.add(e);
            }
            this.state.setSelectedKeys(t);
          }
        }
        getKeyRange(e, t) {
          let n = this.collection.getItem(e),
            r = this.collection.getItem(t);
          return n && r
            ? 0 >= o(this.collection, n, r)
              ? this.getKeyRangeInternal(e, t)
              : this.getKeyRangeInternal(t, e)
            : [];
        }
        getKeyRangeInternal(e, t) {
          var n;
          if (null === (n = this.layoutDelegate) || void 0 === n ? void 0 : n.getKeyRange)
            return this.layoutDelegate.getKeyRange(e, t);
          let r = [],
            o = e;
          for (; null != o; ) {
            let e = this.collection.getItem(o);
            if ((e && ('item' === e.type || ('cell' === e.type && this.allowsCellSelection)) && r.push(o), o === t))
              return r;
            o = this.collection.getKeyAfter(o);
          }
          return [];
        }
        getKey(e) {
          let t = this.collection.getItem(e);
          if (!t || ('cell' === t.type && this.allowsCellSelection)) return e;
          for (; t && 'item' !== t.type && null != t.parentKey; ) t = this.collection.getItem(t.parentKey);
          return t && 'item' === t.type ? t.key : null;
        }
        toggleSelection(e) {
          if ('none' === this.selectionMode) return;
          if ('single' === this.selectionMode && !this.isSelected(e)) {
            this.replaceSelection(e);
            return;
          }
          let t = this.getKey(e);
          if (null == t) return;
          let n = new r.Y('all' === this.state.selectedKeys ? this.getSelectAllKeys() : this.state.selectedKeys);
          (n.has(t) ? n.delete(t) : this.canSelectItem(t) && (n.add(t), (n.anchorKey = t), (n.currentKey = t)),
            (this.disallowEmptySelection && 0 === n.size) || this.state.setSelectedKeys(n));
        }
        replaceSelection(e) {
          if ('none' === this.selectionMode) return;
          let t = this.getKey(e);
          if (null == t) return;
          let n = this.canSelectItem(t) ? new r.Y([t], t, t) : new r.Y();
          this.state.setSelectedKeys(n);
        }
        setSelectedKeys(e) {
          if ('none' === this.selectionMode) return;
          let t = new r.Y();
          for (let n of e) {
            let e = this.getKey(n);
            if (null != e && (t.add(e), 'single' === this.selectionMode)) break;
          }
          this.state.setSelectedKeys(t);
        }
        getSelectAllKeys() {
          let e = [],
            t = (n) => {
              for (; null != n; ) {
                if (this.canSelectItem(n)) {
                  var r, o, l;
                  let i = this.collection.getItem(n);
                  ((null == i ? void 0 : i.type) === 'item' && e.push(n),
                    (null == i ? void 0 : i.hasChildNodes) &&
                      (this.allowsCellSelection || 'item' !== i.type) &&
                      t(
                        null !==
                          (o =
                            null ===
                              (r = (function (e, t) {
                                let n = 0;
                                for (let t of e) {
                                  if (0 === n) return t;
                                  n++;
                                }
                              })(
                                'function' == typeof (l = this.collection).getChildren
                                  ? l.getChildren(i.key)
                                  : i.childNodes,
                                0,
                              )) || void 0 === r
                              ? void 0
                              : r.key) && void 0 !== o
                          ? o
                          : null,
                      ));
                }
                n = this.collection.getKeyAfter(n);
              }
            };
          return (t(this.collection.getFirstKey()), e);
        }
        selectAll() {
          this.isSelectAll || 'multiple' !== this.selectionMode || this.state.setSelectedKeys('all');
        }
        clearSelection() {
          !this.disallowEmptySelection &&
            ('all' === this.state.selectedKeys || this.state.selectedKeys.size > 0) &&
            this.state.setSelectedKeys(new r.Y());
        }
        toggleSelectAll() {
          this.isSelectAll ? this.clearSelection() : this.selectAll();
        }
        select(e, t) {
          'none' !== this.selectionMode &&
            ('single' === this.selectionMode
              ? this.isSelected(e) && !this.disallowEmptySelection
                ? this.toggleSelection(e)
                : this.replaceSelection(e)
              : 'toggle' === this.selectionBehavior || (t && ('touch' === t.pointerType || 'virtual' === t.pointerType))
                ? this.toggleSelection(e)
                : this.replaceSelection(e));
        }
        isSelectionEqual(e) {
          if (e === this.state.selectedKeys) return !0;
          let t = this.selectedKeys;
          if (e.size !== t.size) return !1;
          for (let n of e) if (!t.has(n)) return !1;
          for (let n of t) if (!e.has(n)) return !1;
          return !0;
        }
        canSelectItem(e) {
          var t;
          if ('none' === this.state.selectionMode || this.state.disabledKeys.has(e)) return !1;
          let n = this.collection.getItem(e);
          return (
            !!n &&
            (null == n || null === (t = n.props) || void 0 === t || !t.isDisabled) &&
            ('cell' !== n.type || !!this.allowsCellSelection)
          );
        }
        isDisabled(e) {
          var t, n;
          return (
            'all' === this.state.disabledBehavior &&
            (this.state.disabledKeys.has(e) ||
              !!(null === (n = this.collection.getItem(e)) || void 0 === n
                ? void 0
                : null === (t = n.props) || void 0 === t
                  ? void 0
                  : t.isDisabled))
          );
        }
        isLink(e) {
          var t, n;
          return !!(null === (n = this.collection.getItem(e)) || void 0 === n
            ? void 0
            : null === (t = n.props) || void 0 === t
              ? void 0
              : t.href);
        }
        getItemProps(e) {
          var t;
          return null === (t = this.collection.getItem(e)) || void 0 === t ? void 0 : t.props;
        }
        withCollection(e) {
          return new i(e, this.state, {
            allowsCellSelection: this.allowsCellSelection,
            layoutDelegate: this.layoutDelegate || void 0,
          });
        }
        constructor(e, t, n) {
          var r;
          ((this.collection = e),
            (this.state = t),
            (this.allowsCellSelection = null !== (r = null == n ? void 0 : n.allowsCellSelection) && void 0 !== r && r),
            (this._isSelectAll = null),
            (this.layoutDelegate = (null == n ? void 0 : n.layoutDelegate) || null));
        }
      }
    },
    18926: function (e, t, n) {
      n.d(t, {
        q: function () {
          return l;
        },
      });
      var r = n(91980),
        o = n(2265);
      function l(e) {
        let {
            selectionMode: t = 'none',
            disallowEmptySelection: n = !1,
            allowDuplicateSelectionEvents: l,
            selectionBehavior: a = 'toggle',
            disabledBehavior: s = 'all',
          } = e,
          u = (0, o.useRef)(!1),
          [, c] = (0, o.useState)(!1),
          d = (0, o.useRef)(null),
          f = (0, o.useRef)(null),
          [, p] = (0, o.useState)(null),
          [g, h] = (function (e, t, n) {
            let [r, l] = (0, o.useState)(e || t),
              i = (0, o.useRef)(void 0 !== e),
              a = void 0 !== e;
            (0, o.useEffect)(() => {
              (i.current, (i.current = a));
            }, [a]);
            let s = a ? e : r,
              u = (0, o.useCallback)(
                (e, ...t) => {
                  let r = (e, ...t) => {
                    (n && !Object.is(s, e) && n(e, ...t), a || (s = e));
                  };
                  'function' == typeof e
                    ? l((n, ...o) => {
                        let l = e(a ? s : n, ...o);
                        return (r(l, ...t), a) ? n : l;
                      })
                    : (a || l(e), r(e, ...t));
                },
                [a, s, n],
              );
            return [s, u];
          })(
            (0, o.useMemo)(() => i(e.selectedKeys), [e.selectedKeys]),
            (0, o.useMemo)(() => i(e.defaultSelectedKeys, new r.Y()), [e.defaultSelectedKeys]),
            e.onSelectionChange,
          ),
          v = (0, o.useMemo)(() => (e.disabledKeys ? new Set(e.disabledKeys) : new Set()), [e.disabledKeys]),
          [m, y] = (0, o.useState)(a);
        'replace' === a && 'toggle' === m && 'object' == typeof g && 0 === g.size && y('replace');
        let b = (0, o.useRef)(a);
        return (
          (0, o.useEffect)(() => {
            a !== b.current && (y(a), (b.current = a));
          }, [a]),
          {
            selectionMode: t,
            disallowEmptySelection: n,
            selectionBehavior: m,
            setSelectionBehavior: y,
            get isFocused() {
              return u.current;
            },
            setFocused(e) {
              ((u.current = e), c(e));
            },
            get focusedKey() {
              return d.current;
            },
            get childFocusStrategy() {
              return f.current;
            },
            setFocusedKey(e, t = 'first') {
              ((d.current = e), (f.current = t), p(e));
            },
            selectedKeys: g,
            setSelectedKeys(e) {
              (l ||
                !(function (e, t) {
                  if (e.size !== t.size) return !1;
                  for (let n of e) if (!t.has(n)) return !1;
                  return !0;
                })(e, g)) &&
                h(e);
            },
            disabledKeys: v,
            disabledBehavior: s,
          }
        );
      }
      function i(e, t) {
        return e ? ('all' === e ? 'all' : new r.Y(e)) : t;
      }
    },
  },
]);
