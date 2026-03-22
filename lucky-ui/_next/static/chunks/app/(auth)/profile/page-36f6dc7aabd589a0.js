(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7200],
  {
    27350: function (e, t, r) {
      Promise.resolve().then(r.bind(r, 68559));
    },
    29178: function (e, t, r) {
      'use strict';
      r.d(t, {
        Z: function () {
          return a;
        },
      });
      let a = (0, r(78030).Z)('key-round', [
        [
          'path',
          {
            d: 'M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z',
            key: '1s6t7t',
          },
        ],
        ['circle', { cx: '16.5', cy: '7.5', r: '.5', fill: 'currentColor', key: 'w0ekpg' }],
      ]);
    },
    16463: function (e, t, r) {
      'use strict';
      var a = r(71169);
      (r.o(a, 'useRouter') &&
        r.d(t, {
          useRouter: function () {
            return a.useRouter;
          },
        }),
        r.o(a, 'useSearchParams') &&
          r.d(t, {
            useSearchParams: function () {
              return a.useSearchParams;
            },
          }));
    },
    6486: function (e, t, r) {
      'use strict';
      r.d(t, {
        Ey: function () {
          return l;
        },
        GD: function () {
          return u;
        },
        IJ: function () {
          return C;
        },
        Ip: function () {
          return A;
        },
        Lk: function () {
          return Z;
        },
        N8: function () {
          return x;
        },
        QE: function () {
          return n;
        },
        T7: function () {
          return b;
        },
        UY: function () {
          return w;
        },
        Y5: function () {
          return N;
        },
        _G: function () {
          return p;
        },
        a4: function () {
          return j;
        },
        b9: function () {
          return c;
        },
        bG: function () {
          return s;
        },
        c0: function () {
          return d;
        },
        cO: function () {
          return g;
        },
        eU: function () {
          return i;
        },
        ek: function () {
          return v;
        },
        iL: function () {
          return f;
        },
        i_: function () {
          return y;
        },
        me: function () {
          return o;
        },
        nA: function () {
          return h;
        },
        qm: function () {
          return P;
        },
        rX: function () {
          return m;
        },
        xK: function () {
          return k;
        },
        y_: function () {
          return G;
        },
      });
      var a = r(66508);
      let s = () => (0, a.Z)({ url: '/api/user/info', method: 'get' }),
        n = (e, t, r) =>
          (0, a.Z)({ url: '/api/otp/send', method: 'post', data: { type: e, phone: t, country_code: r } }),
        l = () => (0, a.Z)({ url: '/api/banner/list', method: 'get' }),
        i = (e, t, r, s, n) =>
          (0, a.Z)({
            url: '/api/auth/login',
            method: 'post',
            data: { type: e, account: t, password: r, otp: s, country_code: n },
          }),
        o = (e, t, r, s, n, l) =>
          (0, a.Z)({
            url: '/api/auth/register',
            method: 'post',
            data: { username: e, phone: t, realname: r, password: s, referral: n, country_code: l },
          }),
        d = (e, t, r, s) =>
          (0, a.Z)({
            url: '/api/auth/reset-password',
            method: 'post',
            data: { phone: e, password: t, otp: r, country_code: s },
          }),
        u = (e, t) =>
          (0, a.Z)({
            url: '/api/user/change-login-password',
            method: 'post',
            data: { old_password: e, new_password: t },
          }),
        c = (e, t) =>
          (0, a.Z)({
            url: '/api/user/change-transaction-password',
            method: 'post',
            data: { old_password: e, new_password: t },
          }),
        m = () => (0, a.Z)({ url: '/api/user/has-transaction-password', method: 'get' }),
        f = () => (0, a.Z)({ url: '/api/wallet/info', method: 'get' }),
        p = (e, t) => (0, a.Z)({ url: '/api/wallet/logs', method: 'get', params: { page: e, limit: t } }),
        h = () => (0, a.Z)({ url: '/api/wallet/payment-gateway', method: 'get' }),
        g = function (e, t, r) {
          let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : '';
          return (0, a.Z)({
            url: '/api/wallet/create-deposit-order',
            method: 'post',
            data: { payment_gateway_id: e, amount: t, return_url: r, bank_code: s },
          });
        },
        x = (e, t) => (0, a.Z)({ url: '/api/wallet/deposit-orders', method: 'get', params: { page: e, limit: t } }),
        v = (e) => (0, a.Z)({ url: '/api/wallet/deposit-order-detail', method: 'get', params: { order_no: e } }),
        b = (e) =>
          (0, a.Z)({ url: '/api/wallet/bank-accounts', method: 'get', params: e ? { payment_gateway_id: e } : void 0 }),
        w = (e) => (0, a.Z)({ url: '/api/wallet/save-bank-account', method: 'post', data: e }),
        y = (e) => (0, a.Z)({ url: '/api/wallet/delete-bank-account', method: 'post', data: { id: e } }),
        j = (e) => (0, a.Z)({ url: '/api/wallet/create-withdraw-order', method: 'post', data: e }),
        N = (e, t) => (0, a.Z)({ url: '/api/wallet/withdraw-orders', method: 'get', params: { page: e, limit: t } }),
        Z = (e) => (0, a.Z)({ url: '/api/game/tables', method: 'get', params: { type: e } }),
        k = (e) => (0, a.Z)({ url: '/api/game/user-bets', method: 'get', params: e }),
        C = function (e) {
          let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
          return (0, a.Z)({ url: '/api/game/rounds/past', method: 'get', params: { tableId: e, limit: t, page: r } });
        },
        P = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100;
          return (0, a.Z)({ url: '/api/announcement/list', method: 'get', params: { page: e, limit: t } });
        },
        G = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 50;
          return (0, a.Z)({ url: '/api/terms/list', method: 'get', params: { page: e, limit: t } });
        },
        A = () => (0, a.Z)({ url: '/api/customer-service/list', method: 'get' });
    },
    68559: function (e, t, r) {
      'use strict';
      (r.r(t),
        r.d(t, {
          default: function () {
            return S;
          },
        }));
      var a = r(57437),
        s = r(2265),
        n = r(16463),
        l = r(64673),
        i = () =>
          (0, a.jsxs)('svg', {
            'aria-hidden': 'true',
            fill: 'none',
            height: '80%',
            role: 'presentation',
            viewBox: '0 0 24 24',
            width: '80%',
            children: [
              (0, a.jsx)('path', {
                d: 'M12 2C9.38 2 7.25 4.13 7.25 6.75C7.25 9.32 9.26 11.4 11.88 11.49C11.96 11.48 12.04 11.48 12.1 11.49C12.12 11.49 12.13 11.49 12.15 11.49C12.16 11.49 12.16 11.49 12.17 11.49C14.73 11.4 16.74 9.32 16.75 6.75C16.75 4.13 14.62 2 12 2Z',
                fill: 'currentColor',
              }),
              (0, a.jsx)('path', {
                d: 'M17.0809 14.1489C14.2909 12.2889 9.74094 12.2889 6.93094 14.1489C5.66094 14.9989 4.96094 16.1489 4.96094 17.3789C4.96094 18.6089 5.66094 19.7489 6.92094 20.5889C8.32094 21.5289 10.1609 21.9989 12.0009 21.9989C13.8409 21.9989 15.6809 21.5289 17.0809 20.5889C18.3409 19.7389 19.0409 18.5989 19.0409 17.3589C19.0309 16.1289 18.3409 14.9889 17.0809 14.1489Z',
                fill: 'currentColor',
              }),
            ],
          }),
        [o, d] = (0, r(37561).k)({ name: 'AvatarGroupContext', strict: !1 }),
        u = r(34629),
        c = r(75760),
        m = r(92481),
        f = (0, c.tv)({
          slots: {
            base: [
              'flex',
              'relative',
              'justify-center',
              'items-center',
              'box-border',
              'overflow-hidden',
              'align-middle',
              'text-white',
              'z-0',
              ...m.Dh,
            ],
            img: [
              'flex',
              'object-cover',
              'w-full',
              'h-full',
              'transition-opacity',
              '!duration-500',
              'opacity-0',
              'data-[loaded=true]:opacity-100',
            ],
            fallback: [...m.z6, 'flex', 'items-center', 'justify-center'],
            name: [...m.z6, 'font-normal', 'text-center', 'text-inherit'],
            icon: [...m.z6, 'flex', 'items-center', 'justify-center', 'text-inherit', 'w-full', 'h-full'],
          },
          variants: {
            size: {
              sm: { base: 'w-8 h-8 text-tiny' },
              md: { base: 'w-10 h-10 text-tiny' },
              lg: { base: 'w-14 h-14 text-small' },
            },
            color: {
              default: { base: u.J.solid.default },
              primary: { base: u.J.solid.primary },
              secondary: { base: u.J.solid.secondary },
              success: { base: u.J.solid.success },
              warning: { base: u.J.solid.warning },
              danger: { base: u.J.solid.danger },
            },
            radius: {
              none: { base: 'rounded-none' },
              sm: { base: 'rounded-small' },
              md: { base: 'rounded-medium' },
              lg: { base: 'rounded-large' },
              full: { base: 'rounded-full' },
            },
            isBordered: {
              true: { base: 'ring-2 ring-offset-2 ring-offset-background dark:ring-offset-background-dark' },
            },
            isDisabled: { true: { base: 'opacity-disabled' } },
            isInGroup: {
              true: {
                base: [
                  '-ms-2 data-[hover=true]:-translate-x-3 rtl:data-[hover=true]:translate-x-3 transition-transform',
                  'data-[focus-visible=true]:-translate-x-3 rtl:data-[focus-visible=true]:translate-x-3',
                ],
              },
            },
            isInGridGroup: { true: { base: 'm-0 data-[hover=true]:translate-x-0' } },
            disableAnimation: { true: { base: 'transition-none', img: 'transition-none' }, false: {} },
          },
          defaultVariants: { size: 'md', color: 'default', radius: 'full' },
          compoundVariants: [
            { color: 'default', isBordered: !0, class: { base: 'ring-default' } },
            { color: 'primary', isBordered: !0, class: { base: 'ring-primary' } },
            { color: 'secondary', isBordered: !0, class: { base: 'ring-secondary' } },
            { color: 'success', isBordered: !0, class: { base: 'ring-success' } },
            { color: 'warning', isBordered: !0, class: { base: 'ring-warning' } },
            { color: 'danger', isBordered: !0, class: { base: 'ring-danger' } },
          ],
        });
      (0, c.tv)({
        slots: { base: 'flex items-center justify-center h-auto w-max', count: 'hover:-translate-x-0' },
        variants: { isGrid: { true: 'inline-grid grid-cols-4 gap-3' } },
      });
      var p = r(12094),
        h = r(277),
        g = r(26242),
        x = r(75300),
        v = r(31887),
        b = r(65263),
        w = r(53640),
        y = r(13389),
        j = r(46896),
        N = r(83892),
        Z = (0, r(55971).Gp)((e, t) => {
          let {
              Component: r,
              ImgComponent: n,
              src: l,
              icon: o = (0, a.jsx)(i, {}),
              alt: u,
              classNames: c,
              slots: m,
              name: Z,
              showFallback: k,
              fallback: C,
              getInitials: P,
              getAvatarProps: G,
              getImageProps: A,
            } = (function () {
              var e, t, r, a, n, l;
              let i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                o = (0, p.w)(),
                u = d(),
                c = !!u,
                {
                  as: m,
                  ref: Z,
                  src: k,
                  name: C,
                  icon: P,
                  classNames: G,
                  fallback: A,
                  alt: I = C || 'avatar',
                  imgRef: S,
                  color: B = null != (e = null == u ? void 0 : u.color) ? e : 'default',
                  radius: _ = null != (t = null == u ? void 0 : u.radius) ? t : 'full',
                  size: z = null != (r = null == u ? void 0 : u.size) ? r : 'md',
                  isBordered: T = null != (a = null == u ? void 0 : u.isBordered) && a,
                  isDisabled: E = null != (n = null == u ? void 0 : u.isDisabled) && n,
                  isFocusable: L = !1,
                  getInitials: D = v.e,
                  ignoreFallback: J = !1,
                  showFallback: M = !1,
                  ImgComponent: R = 'img',
                  imgProps: O,
                  className: V,
                  onError: F,
                  disableAnimation: U,
                  ...q
                } = i,
                W = m || 'span',
                X = (0, g.gy)(Z),
                Y = (0, g.gy)(S),
                { isFocusVisible: K, isFocused: Q, focusProps: H } = (0, y.F)(),
                { isHovered: $, hoverProps: ee } = (0, N.X)({ isDisabled: E }),
                et = null != (l = null != U ? U : null == o ? void 0 : o.disableAnimation) && l,
                er =
                  'loaded' ===
                  (function (e = {}) {
                    let { onLoad: t, onError: r, ignoreFallback: a } = e,
                      n = s.useSyncExternalStore(
                        () => () => {},
                        () => !0,
                        () => !1,
                      ),
                      l = (0, s.useRef)(n ? new Image() : null),
                      [i, o] = (0, s.useState)('pending');
                    (0, s.useEffect)(() => {
                      l.current &&
                        ((l.current.onload = (e) => {
                          (d(), o('loaded'), null == t || t(e));
                        }),
                        (l.current.onerror = (e) => {
                          (d(), o('failed'), null == r || r(e));
                        }));
                    }, [l.current]);
                    let d = () => {
                      l.current && ((l.current.onload = null), (l.current.onerror = null), (l.current = null));
                    };
                    return (
                      (0, j.G)(() => {
                        n &&
                          o(
                            (function (e, t) {
                              let { loading: r, src: a, srcSet: s, crossOrigin: n, sizes: l, ignoreFallback: i } = e;
                              if (!a) return 'pending';
                              if (i) return 'loaded';
                              let o = new Image();
                              return ((o.src = a),
                              n && (o.crossOrigin = n),
                              s && (o.srcset = s),
                              l && (o.sizes = l),
                              r && (o.loading = r),
                              (t.current = o),
                              o.complete && o.naturalWidth)
                                ? 'loaded'
                                : 'loading';
                            })(e, l),
                          );
                      }, [n]),
                      a ? 'loaded' : i
                    );
                  })({ src: k, onError: F, ignoreFallback: J }),
                ea = 'string' == typeof R,
                es = (!k || !er) && M,
                en = (0, s.useMemo)(() => {
                  var e;
                  return f({
                    color: B,
                    radius: _,
                    size: z,
                    isBordered: T,
                    isDisabled: E,
                    isInGroup: c,
                    disableAnimation: et,
                    isInGridGroup: null != (e = null == u ? void 0 : u.isGrid) && e,
                  });
                }, [B, _, z, T, E, et, c, null == u ? void 0 : u.isGrid]),
                el = (0, b.W)(null == G ? void 0 : G.base, V),
                ei = (0, s.useMemo)(() => L || 'button' === m, [L, m]),
                eo = (0, s.useCallback)(
                  function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return {
                      ref: X,
                      tabIndex: ei ? 0 : -1,
                      'data-hover': (0, w.PB)($),
                      'data-focus': (0, w.PB)(Q),
                      'data-focus-visible': (0, w.PB)(K),
                      className: en.base({ class: (0, b.W)(el, null == e ? void 0 : e.className) }),
                      ...(0, h.d)(q, ee, ei ? H : {}),
                    };
                  },
                  [ei, en, el, H, q],
                ),
                ed = (0, s.useCallback)(
                  function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return {
                      ref: Y,
                      src: k,
                      'data-loaded': (0, w.PB)(er),
                      className: en.img({ class: null == G ? void 0 : G.img }),
                      ...(0, h.d)(O, e, (0, x.z)({ disableAnimation: et }, { enabled: ea })),
                    };
                  },
                  [en, er, O, et, k, Y, ea],
                );
              return {
                Component: W,
                ImgComponent: R,
                src: k,
                alt: I,
                icon: P,
                name: C,
                imgRef: Y,
                slots: en,
                classNames: G,
                fallback: A,
                isImgLoaded: er,
                showFallback: es,
                ignoreFallback: J,
                getInitials: D,
                getAvatarProps: eo,
                getImageProps: ed,
              };
            })({ ...e, ref: t }),
            I = (0, s.useMemo)(
              () =>
                !k && l
                  ? null
                  : C
                    ? (0, a.jsx)('div', {
                        'aria-label': u,
                        className: m.fallback({ class: null == c ? void 0 : c.fallback }),
                        role: 'img',
                        children: C,
                      })
                    : Z
                      ? (0, a.jsx)('span', {
                          'aria-label': u,
                          className: m.name({ class: null == c ? void 0 : c.name }),
                          role: 'img',
                          children: P(Z),
                        })
                      : (0, a.jsx)('span', {
                          'aria-label': u,
                          className: m.icon({ class: null == c ? void 0 : c.icon }),
                          role: 'img',
                          children: o,
                        }),
              [k, l, C, Z, c],
            );
          return (0, a.jsxs)(r, { ...G(), children: [l && (0, a.jsx)(n, { ...A(), alt: u }), I] });
        });
      Z.displayName = 'NextUI.Avatar';
      var k = r(98755),
        C = r(6486);
      let P = (0, r(78030).Z)('lock', [
        ['rect', { width: '18', height: '11', x: '3', y: '11', rx: '2', ry: '2', key: '1w4ew1' }],
        ['path', { d: 'M7 11V7a5 5 0 0 1 10 0v4', key: 'fwvmzm' }],
      ]);
      var G = r(29178),
        A = r(55153),
        I = r(32197);
      function S() {
        let e = (0, A.T_)(),
          t = (0, n.useRouter)(),
          [r, i] = (0, s.useState)(null),
          [o, d] = (0, s.useState)(!0);
        (0, s.useEffect)(() => {
          u();
        }, []);
        let u = async () => {
          try {
            let e = await (0, C.bG)();
            (null == e ? void 0 : e.data) && i(e.data);
          } catch (e) {
            console.error('Failed to fetch user info:', e);
          } finally {
            d(!1);
          }
        };
        return o
          ? (0, a.jsx)('div', {
              className: 'w-full flex justify-center items-center min-h-[25rem]',
              children: (0, a.jsx)(l.c, { size: 'sm' }),
            })
          : (0, a.jsxs)('div', {
              className: 'w-full max-w-4xl mx-auto py-8 px-4 space-y-8 md:py-4 md:space-y-4',
              children: [
                (0, a.jsx)(I.Z, {
                  title: e('profile.title'),
                  children: (0, a.jsxs)('div', {
                    className: 'p-8 space-y-6 md:px-4 md:space-y-4',
                    children: [
                      (0, a.jsxs)('div', {
                        className: 'flex flex-col items-center',
                        children: [
                          (0, a.jsx)(Z, {
                            src: '/images/user-demo.png',
                            className: 'w-24 h-24 mb-4 md:w-20 md:h-20 md:mb-3',
                            name: null == r ? void 0 : r.username,
                          }),
                          (0, a.jsx)('h2', {
                            className: 'text-xl font-bold text-primary md:text-lg',
                            children: null == r ? void 0 : r.username,
                          }),
                        ],
                      }),
                      (0, a.jsxs)('div', {
                        className: 'grid grid-cols-2 gap-4 md:gap-3',
                        children: [
                          (0, a.jsxs)('div', {
                            className: 'p-4 bg-white/5 rounded-lg md:p-3',
                            children: [
                              (0, a.jsx)('p', {
                                className: 'text-sm text-primary/50 mb-1 md:text-xs',
                                children: e('profile.uid'),
                              }),
                              (0, a.jsx)('p', {
                                className: 'font-semibold text-primary md:text-sm',
                                children: null == r ? void 0 : r.id,
                              }),
                            ],
                          }),
                          (0, a.jsxs)('div', {
                            className: 'p-4 bg-white/5 rounded-lg md:p-3',
                            children: [
                              (0, a.jsx)('p', {
                                className: 'text-sm text-primary/50 mb-1 md:text-xs',
                                children: e('profile.username'),
                              }),
                              (0, a.jsx)('p', {
                                className: 'font-semibold text-primary md:text-sm',
                                children: null == r ? void 0 : r.username,
                              }),
                            ],
                          }),
                          (0, a.jsxs)('div', {
                            className: 'p-4 bg-white/5 rounded-lg md:p-3',
                            children: [
                              (0, a.jsx)('p', {
                                className: 'text-sm text-primary/50 mb-1 md:text-xs',
                                children: e('profile.realName'),
                              }),
                              (0, a.jsx)('p', {
                                className: 'font-semibold text-primary md:text-sm',
                                children: null == r ? void 0 : r.realname,
                              }),
                            ],
                          }),
                          (0, a.jsxs)('div', {
                            className: 'p-4 bg-white/5 rounded-lg md:p-3',
                            children: [
                              (0, a.jsx)('p', {
                                className: 'text-sm text-primary/50 mb-1 md:text-xs',
                                children: e('profile.phone'),
                              }),
                              (0, a.jsxs)('p', {
                                className: 'font-semibold text-primary md:text-sm',
                                children: [null == r ? void 0 : r.country_code, ' ', null == r ? void 0 : r.phone],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                (0, a.jsx)(I.Z, {
                  title: e('profile.securitySettings'),
                  children: (0, a.jsxs)('div', {
                    className: 'p-8 space-y-3 md:px-4 md:space-y-2',
                    children: [
                      (0, a.jsx)(k.A, {
                        variant: 'flat',
                        className:
                          'w-full justify-between h-auto py-4 md:py-3 bg-white/5 text-primary hover:bg-white/10',
                        startContent: (0, a.jsxs)('div', {
                          className: 'flex items-center gap-3 md:gap-2',
                          children: [
                            (0, a.jsx)(P, { className: 'w-5 h-5 md:w-4 md:h-4' }),
                            (0, a.jsxs)('div', {
                              className: 'text-left',
                              children: [
                                (0, a.jsx)('p', {
                                  className: 'font-semibold md:text-sm',
                                  children: e('profile.changeLoginPassword'),
                                }),
                                (0, a.jsx)('p', {
                                  className: 'text-xs text-primary/50 md:text-2xs',
                                  children: e('profile.changeLoginPasswordDesc'),
                                }),
                              ],
                            }),
                          ],
                        }),
                        onPress: () => t.push('/change-login-password'),
                        children: (0, a.jsx)('span', { className: 'text-primary/50', children: '›' }),
                      }),
                      (0, a.jsx)(k.A, {
                        variant: 'flat',
                        className:
                          'w-full justify-between h-auto py-4 md:py-3 bg-white/5 text-primary hover:bg-white/10',
                        startContent: (0, a.jsxs)('div', {
                          className: 'flex items-center gap-3 md:gap-2',
                          children: [
                            (0, a.jsx)(G.Z, { className: 'w-5 h-5 md:w-4 md:h-4' }),
                            (0, a.jsxs)('div', {
                              className: 'text-left',
                              children: [
                                (0, a.jsx)('p', {
                                  className: 'font-semibold md:text-sm',
                                  children: e('profile.changeTransactionPassword'),
                                }),
                                (0, a.jsx)('p', {
                                  className: 'text-xs text-primary/50 md:text-2xs',
                                  children: e('profile.changeTransactionPasswordDesc'),
                                }),
                              ],
                            }),
                          ],
                        }),
                        onPress: () => t.push('/change-transaction-password'),
                        children: (0, a.jsx)('span', { className: 'text-primary/50', children: '›' }),
                      }),
                    ],
                  }),
                }),
              ],
            });
      }
    },
    32197: function (e, t, r) {
      'use strict';
      r.d(t, {
        Z: function () {
          return n;
        },
      });
      var a = r(57437),
        s = r(78962);
      function n(e) {
        let { children: t, className: r, title: n } = e;
        return (0, a.jsxs)('div', {
          className:
            'w-4xl relative ring-1 ring-border ring-inset overflow-hidden bg-[#17130D] md:w-full md:mt-4 '.concat(
              r || '',
            ),
          children: [
            (0, a.jsx)('img', {
              src: '/images/box-header.png',
              className: 'w-full absolute left-0 top-0.5 md:h-[4rem]',
            }),
            (0, a.jsxs)('div', {
              className:
                'relative pt-[2.25rem] flex justify-center items-center gap-[0.375rem] space-x-10 md:pt-[1.2rem] md:space-x-4',
              children: [
                (0, a.jsx)('img', { src: '/images/game-header-line-left.svg', className: 'flex-1 max-w-[4rem]' }),
                (0, a.jsx)(s.iF, {
                  className:
                    'h-[1.75rem] text-xl font-bold italic px-1 font-montserrat gradient-text-tr uppercase text-center md:text-base md:h-[1.5rem]',
                  children: n,
                }),
                (0, a.jsx)('img', { src: '/images/game-header-line-right.svg', className: 'flex-1 max-w-[4rem]' }),
              ],
            }),
            (0, a.jsx)('div', { className: 'h-4 md:h-0' }),
            (0, a.jsx)('div', { className: 'relative', children: t }),
          ],
        });
      }
    },
    43216: function (e, t, r) {
      'use strict';
      r.d(t, {
        A: function () {
          return c;
        },
      });
      var a = r(57437),
        s = r(30690),
        n = r(92940),
        l = r(71935),
        i = r(96592);
      let o = { icon: (0, a.jsx)(s.Z, { className: 'w-[1.125rem]' }), duration: 2500 },
        d = { icon: (0, a.jsx)(n.Z, { className: 'w-[1.125rem] text-green-400' }), duration: 2500 },
        u = { icon: (0, a.jsx)(l.Z, { className: 'w-[1.125rem] text-red-500' }), duration: 3500 },
        c = Object.assign(i.ZP, {
          info: (e, t) => c(e, { ...t, ...o }),
          success: (e, t) => c(e, { ...t, ...d }),
          error: (e, t) => c(e, { ...t, ...u }),
        });
    },
    68434: function (e, t, r) {
      'use strict';
      r.d(t, {
        LP: function () {
          return n;
        },
        gy: function () {
          return i;
        },
        o4: function () {
          return l;
        },
      });
      let a = 'AccessToken',
        s = '';
      function n() {
        return s || sessionStorage.getItem(a) || localStorage.getItem(a);
      }
      function l(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return ((s = e), t) ? localStorage.setItem(a, e) : sessionStorage.setItem(a, e);
      }
      function i() {
        ((s = ''), sessionStorage.removeItem(a), localStorage.removeItem(a));
      }
    },
    66508: function (e, t, r) {
      'use strict';
      var a = r(38472),
        s = r(68434),
        n = r(43216);
      let l = a.Z.create({ baseURL: window.__APP_CONFIG__.API_URL, timeout: 3e4 });
      (l.interceptors.request.use(
        (e) => {
          let t = (0, s.LP)();
          t && (e.headers.Authorization = 'Bearer '.concat(t));
          let r = localStorage.getItem('locale') || 'vi-VN';
          return ((e.headers.lang = r), e);
        },
        (e) => Promise.reject(e),
      ),
        l.interceptors.response.use(
          (e) => {
            let t = e.data.code;
            return 401 === t
              ? (n.A.error(e.data.msg),
                setTimeout(() => {
                  window.location.href = '/signin';
                }, 500),
                Promise.reject(e.data.msg))
              : 0 !== t
                ? (n.A.error(e.data.msg), Promise.reject(e.data.msg))
                : e.data;
          },
          (e) => {
            var t, r, a, l, i, o, d, u;
            return (
              (null === (t = e.response) || void 0 === t ? void 0 : t.status) === 429
                ? n.A.error('Too many request.')
                : (null === (a = e.response) || void 0 === a
                    ? void 0
                    : null === (r = a.config) || void 0 === r
                      ? void 0
                      : r.disableToast) !== !0 &&
                  n.A.error(
                    (null === (u = e.response) || void 0 === u
                      ? void 0
                      : null === (d = u.data) || void 0 === d
                        ? void 0
                        : d.msg) || e.message,
                  ),
              (null === (l = e.response) || void 0 === l ? void 0 : l.status) === 401 && (0, s.gy)(),
              Promise.reject(
                (null === (o = e.response) || void 0 === o
                  ? void 0
                  : null === (i = o.data) || void 0 === i
                    ? void 0
                    : i.msg) || e.message,
              )
            );
          },
        ),
        (t.Z = l));
    },
    31887: function (e, t, r) {
      'use strict';
      r.d(t, {
        e: function () {
          return a;
        },
        x: function () {
          return s;
        },
      });
      var a = (e) => ((null == e ? void 0 : e.length) <= 4 ? e : null == e ? void 0 : e.slice(0, 3)),
        s = (...e) => {
          let t = ' ';
          for (let r of e)
            if ('string' == typeof r && r.length > 0) {
              t = r;
              break;
            }
          return t;
        };
    },
    46896: function (e, t, r) {
      'use strict';
      r.d(t, {
        G: function () {
          return s;
        },
      });
      var a = r(2265),
        s = (null == globalThis ? void 0 : globalThis.document) ? a.useLayoutEffect : a.useEffect;
    },
    55153: function (e, t, r) {
      'use strict';
      r.d(t, {
        T_: function () {
          return n;
        },
      });
      var a = r(57232);
      function s(e, t) {
        return (...e) => {
          try {
            return t(...e);
          } catch {
            throw Error(void 0);
          }
        };
      }
      let n = s(0, a.T_);
      s(0, a.Gb);
    },
  },
  function (e) {
    (e.O(0, [8497, 7232, 8755, 6127, 8962, 2971, 7023, 1744], function () {
      return e((e.s = 27350));
    }),
      (_N_E = e.O()));
  },
]);
