(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7367],
  {
    34007: function (e, r, t) {
      Promise.resolve().then(t.bind(t, 40712));
    },
    78030: function (e, r, t) {
      'use strict';
      t.d(r, {
        Z: function () {
          return c;
        },
      });
      var a = t(2265);
      /**
       * @license lucide-react v0.525.0 - ISC
       *
       * This source code is licensed under the ISC license.
       * See the LICENSE file in the root directory of this source tree.
       */ let s = (e) => e.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase(),
        o = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, r, t) => (t ? t.toUpperCase() : r.toLowerCase())),
        l = (e) => {
          let r = o(e);
          return r.charAt(0).toUpperCase() + r.slice(1);
        },
        n = function () {
          for (var e = arguments.length, r = Array(e), t = 0; t < e; t++) r[t] = arguments[t];
          return r
            .filter((e, r, t) => !!e && '' !== e.trim() && t.indexOf(e) === r)
            .join(' ')
            .trim();
        },
        i = (e) => {
          for (let r in e) if (r.startsWith('aria-') || 'role' === r || 'title' === r) return !0;
        };
      /**
       * @license lucide-react v0.525.0 - ISC
       *
       * This source code is licensed under the ISC license.
       * See the LICENSE file in the root directory of this source tree.
       */ var d = {
        xmlns: 'http://www.w3.org/2000/svg',
        width: 24,
        height: 24,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      };
      /**
       * @license lucide-react v0.525.0 - ISC
       *
       * This source code is licensed under the ISC license.
       * See the LICENSE file in the root directory of this source tree.
       */ let u = (0, a.forwardRef)((e, r) => {
          let {
            color: t = 'currentColor',
            size: s = 24,
            strokeWidth: o = 2,
            absoluteStrokeWidth: l,
            className: u = '',
            children: c,
            iconNode: b,
            ...f
          } = e;
          return (0, a.createElement)(
            'svg',
            {
              ref: r,
              ...d,
              width: s,
              height: s,
              stroke: t,
              strokeWidth: l ? (24 * Number(o)) / Number(s) : o,
              className: n('lucide', u),
              ...(!c && !i(f) && { 'aria-hidden': 'true' }),
              ...f,
            },
            [
              ...b.map((e) => {
                let [r, t] = e;
                return (0, a.createElement)(r, t);
              }),
              ...(Array.isArray(c) ? c : [c]),
            ],
          );
        }),
        c = (e, r) => {
          let t = (0, a.forwardRef)((t, o) => {
            let { className: i, ...d } = t;
            return (0, a.createElement)(u, {
              ref: o,
              iconNode: r,
              className: n('lucide-'.concat(s(l(e))), 'lucide-'.concat(e), i),
              ...d,
            });
          });
          return ((t.displayName = l(e)), t);
        };
    },
    92940: function (e, r, t) {
      'use strict';
      t.d(r, {
        Z: function () {
          return a;
        },
      });
      let a = (0, t(78030).Z)('circle-check-big', [
        ['path', { d: 'M21.801 10A10 10 0 1 1 17 3.335', key: 'yps3ct' }],
        ['path', { d: 'm9 11 3 3L22 4', key: '1pflzl' }],
      ]);
    },
    16463: function (e, r, t) {
      'use strict';
      var a = t(71169);
      (t.o(a, 'useRouter') &&
        t.d(r, {
          useRouter: function () {
            return a.useRouter;
          },
        }),
        t.o(a, 'useSearchParams') &&
          t.d(r, {
            useSearchParams: function () {
              return a.useSearchParams;
            },
          }));
    },
    40712: function (e, r, t) {
      'use strict';
      (t.r(r),
        t.d(r, {
          default: function () {
            return c;
          },
        }));
      var a = t(57437),
        s = t(16463),
        o = t(98901),
        l = t(55448),
        n = t(98755),
        i = t(92940);
      let d = (0, t(78030).Z)('house', [
        ['path', { d: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8', key: '5wwlr5' }],
        [
          'path',
          {
            d: 'M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
            key: '1d0kgt',
          },
        ],
      ]);
      var u = t(55153);
      function c() {
        let e = (0, s.useRouter)(),
          r = (0, u.T_)();
        return (0, a.jsx)('div', {
          className: 'w-full max-w-5xl mx-auto py-8 px-4',
          children: (0, a.jsx)(o.w, {
            className: 'bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg',
            children: (0, a.jsx)(l.G, {
              className: 'p-12',
              children: (0, a.jsxs)('div', {
                className: 'flex flex-col items-center text-center',
                children: [
                  (0, a.jsx)('div', {
                    className: 'mb-6',
                    children: (0, a.jsx)(i.Z, { className: 'w-24 h-24 text-green-500' }),
                  }),
                  (0, a.jsx)('h1', { className: 'text-3xl font-bold mb-3', children: r('depositSuccess.title') }),
                  (0, a.jsx)('p', { className: 'text-gray-400 text-lg mb-8', children: r('depositSuccess.message') }),
                  (0, a.jsx)(n.A, {
                    color: 'secondary',
                    size: 'lg',
                    className: 'font-semibold min-w-[200px]',
                    startContent: (0, a.jsx)(d, { className: 'w-5 h-5' }),
                    onPress: () => e.push('/'),
                    children: r('depositSuccess.backToHome'),
                  }),
                ],
              }),
            }),
          }),
        });
      }
    },
    98901: function (e, r, t) {
      'use strict';
      t.d(r, {
        w: function () {
          return P;
        },
      });
      var a = t(66265),
        s = t(75760),
        o = t(92481),
        l = (0, s.tv)({
          slots: {
            base: [
              'flex',
              'flex-col',
              'relative',
              'overflow-hidden',
              'h-auto',
              'outline-none',
              'text-foreground',
              'box-border',
              'bg-content1',
              ...o.Dh,
            ],
            header: [
              'flex',
              'p-3',
              'z-10',
              'w-full',
              'justify-start',
              'items-center',
              'shrink-0',
              'overflow-inherit',
              'color-inherit',
              'subpixel-antialiased',
            ],
            body: [
              'relative',
              'flex',
              'flex-1',
              'w-full',
              'p-3',
              'flex-auto',
              'flex-col',
              'place-content-inherit',
              'align-items-inherit',
              'h-auto',
              'break-words',
              'text-left',
              'overflow-y-auto',
              'subpixel-antialiased',
            ],
            footer: [
              'p-3',
              'h-auto',
              'flex',
              'w-full',
              'items-center',
              'overflow-hidden',
              'color-inherit',
              'subpixel-antialiased',
            ],
          },
          variants: {
            shadow: {
              none: { base: 'shadow-none' },
              sm: { base: 'shadow-small' },
              md: { base: 'shadow-medium' },
              lg: { base: 'shadow-large' },
            },
            radius: {
              none: { base: 'rounded-none', header: 'rounded-none', footer: 'rounded-none' },
              sm: { base: 'rounded-small', header: 'rounded-t-small', footer: 'rounded-b-small' },
              md: { base: 'rounded-medium', header: 'rounded-t-medium', footer: 'rounded-b-medium' },
              lg: { base: 'rounded-large', header: 'rounded-t-large', footer: 'rounded-b-large' },
            },
            fullWidth: { true: { base: 'w-full' } },
            isHoverable: { true: { base: 'data-[hover=true]:bg-content2 dark:data-[hover=true]:bg-content2' } },
            isPressable: { true: { base: 'cursor-pointer' } },
            isBlurred: {
              true: {
                base: ['bg-background/80', 'dark:bg-background/20', 'backdrop-blur-md', 'backdrop-saturate-150'],
              },
            },
            isFooterBlurred: { true: { footer: ['bg-background/10', 'backdrop-blur', 'backdrop-saturate-150'] } },
            isDisabled: { true: { base: 'opacity-disabled cursor-not-allowed' } },
            disableAnimation: {
              true: '',
              false: { base: 'transition-transform-background motion-reduce:transition-none' },
            },
          },
          compoundVariants: [{ isPressable: !0, class: 'data-[pressed=true]:scale-[0.97] tap-highlight-transparent' }],
          defaultVariants: {
            radius: 'lg',
            shadow: 'md',
            fullWidth: !1,
            isHoverable: !1,
            isPressable: !1,
            isDisabled: !1,
            isFooterBlurred: !1,
          },
        }),
        n = t(2265),
        i = t(5722),
        d = t(277),
        u = t(13389),
        c = t(83892),
        b = t(5150),
        f = t(12094),
        h = t(55971),
        m = t(65263),
        p = t(2285),
        v = t(53640),
        x = t(75300),
        g = t(26242),
        w = t(9790),
        k = t(47926),
        y = t(57437),
        N = (0, h.Gp)((e, r) => {
          let {
            children: t,
            context: s,
            Component: o,
            isPressable: N,
            disableAnimation: P,
            disableRipple: C,
            getCardProps: j,
            getRippleProps: B,
          } = (function (e) {
            var r, t, a, s;
            let o = (0, f.w)(),
              [k, y] = (0, h.oe)(e, l.variantKeys),
              {
                ref: N,
                as: P,
                children: C,
                onClick: j,
                onPress: B,
                autoFocus: A,
                className: D,
                classNames: R,
                allowTextSelectionOnPress: W = !0,
                ..._
              } = k,
              H = (0, g.gy)(N),
              z = P || (e.isPressable ? 'button' : 'div'),
              E = 'string' == typeof z,
              S = null != (t = null != (r = e.disableAnimation) ? r : null == o ? void 0 : o.disableAnimation) && t,
              Z = null != (s = null != (a = e.disableRipple) ? a : null == o ? void 0 : o.disableRipple) && s,
              F = (0, m.W)(null == R ? void 0 : R.base, D),
              { onClear: L, onPress: M, ripples: G } = (0, w.i)(),
              T = (0, n.useCallback)(
                (e) => {
                  Z || S || !H.current || M(e);
                },
                [Z, S, H, M],
              ),
              { buttonProps: U, isPressed: I } = (0, b.j)(
                {
                  onPress: (0, i.t)(B, T),
                  elementType: P,
                  isDisabled: !e.isPressable,
                  onClick: j,
                  allowTextSelectionOnPress: W,
                  ..._,
                },
                H,
              ),
              { hoverProps: O, isHovered: V } = (0, c.X)({ isDisabled: !e.isHoverable, ..._ }),
              { isFocusVisible: X, isFocused: $, focusProps: K } = (0, u.F)({ autoFocus: A }),
              q = (0, n.useMemo)(() => l({ ...y, disableAnimation: S }), [(0, p.Xx)(y), S]),
              J = (0, n.useMemo)(
                () => ({
                  slots: q,
                  classNames: R,
                  disableAnimation: S,
                  isDisabled: e.isDisabled,
                  isFooterBlurred: e.isFooterBlurred,
                  fullWidth: e.fullWidth,
                }),
                [q, R, e.isDisabled, e.isFooterBlurred, S, e.fullWidth],
              ),
              Q = (0, n.useCallback)(
                function () {
                  let r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                  return {
                    ref: H,
                    className: q.base({ class: F }),
                    tabIndex: e.isPressable ? 0 : -1,
                    'data-hover': (0, v.PB)(V),
                    'data-pressed': (0, v.PB)(I),
                    'data-focus': (0, v.PB)($),
                    'data-focus-visible': (0, v.PB)(X),
                    'data-disabled': (0, v.PB)(e.isDisabled),
                    ...(0, d.d)(
                      e.isPressable ? { ...U, ...K, role: 'button' } : {},
                      e.isHoverable ? O : {},
                      (0, x.z)(_, { enabled: E }),
                      (0, x.z)(r),
                    ),
                  };
                },
                [H, q, F, E, e.isPressable, e.isHoverable, e.isDisabled, V, I, X, U, K, O, _],
              ),
              Y = (0, n.useCallback)(() => ({ ripples: G, onClear: L }), [G, L]);
            return {
              context: J,
              domRef: H,
              Component: z,
              classNames: R,
              children: C,
              isHovered: V,
              isPressed: I,
              disableAnimation: S,
              isPressable: e.isPressable,
              isHoverable: e.isHoverable,
              disableRipple: Z,
              handlePress: T,
              isFocusVisible: X,
              getCardProps: Q,
              getRippleProps: Y,
            };
          })({ ...e, ref: r });
          return (0, y.jsxs)(o, {
            ...j(),
            children: [(0, y.jsx)(a.k, { value: s, children: t }), N && !P && !C && (0, y.jsx)(k.L, { ...B() })],
          });
        });
      N.displayName = 'NextUI.Card';
      var P = N;
    },
    55448: function (e, r, t) {
      'use strict';
      t.d(r, {
        G: function () {
          return d;
        },
      });
      var a = t(66265),
        s = t(55971),
        o = t(26242),
        l = t(65263),
        n = t(57437),
        i = (0, s.Gp)((e, r) => {
          var t;
          let { as: s, className: i, children: d, ...u } = e,
            c = (0, o.gy)(r),
            { slots: b, classNames: f } = (0, a.R)(),
            h = (0, l.W)(null == f ? void 0 : f.body, i);
          return (0, n.jsx)(s || 'div', {
            ref: c,
            className: null == (t = b.body) ? void 0 : t.call(b, { class: h }),
            ...u,
            children: d,
          });
        });
      i.displayName = 'NextUI.CardBody';
      var d = i;
    },
    66265: function (e, r, t) {
      'use strict';
      t.d(r, {
        R: function () {
          return s;
        },
        k: function () {
          return a;
        },
      });
      var [a, s] = (0, t(37561).k)({
        name: 'CardContext',
        strict: !0,
        errorMessage: 'useCardContext: `context` is undefined. Seems you forgot to wrap component within <Card />',
      });
    },
    55153: function (e, r, t) {
      'use strict';
      t.d(r, {
        T_: function () {
          return o;
        },
      });
      var a = t(57232);
      function s(e, r) {
        return (...e) => {
          try {
            return r(...e);
          } catch {
            throw Error(void 0);
          }
        };
      }
      let o = s(0, a.T_);
      s(0, a.Gb);
    },
  },
  function (e) {
    (e.O(0, [8497, 7232, 8755, 2971, 7023, 1744], function () {
      return e((e.s = 34007));
    }),
      (_N_E = e.O()));
  },
]);
