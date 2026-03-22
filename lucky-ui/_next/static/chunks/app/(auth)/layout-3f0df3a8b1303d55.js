(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [6695],
  {
    47975: function (e, t, n) {
      Promise.resolve().then(n.bind(n, 92988));
    },
    6486: function (e, t, n) {
      'use strict';
      n.d(t, {
        Ey: function () {
          return a;
        },
        GD: function () {
          return d;
        },
        IJ: function () {
          return P;
        },
        Ip: function () {
          return A;
        },
        Lk: function () {
          return Z;
        },
        N8: function () {
          return g;
        },
        QE: function () {
          return i;
        },
        T7: function () {
          return b;
        },
        UY: function () {
          return w;
        },
        Y5: function () {
          return y;
        },
        _G: function () {
          return p;
        },
        a4: function () {
          return N;
        },
        b9: function () {
          return u;
        },
        bG: function () {
          return s;
        },
        c0: function () {
          return c;
        },
        cO: function () {
          return f;
        },
        eU: function () {
          return o;
        },
        ek: function () {
          return v;
        },
        iL: function () {
          return h;
        },
        i_: function () {
          return j;
        },
        me: function () {
          return l;
        },
        nA: function () {
          return x;
        },
        qm: function () {
          return C;
        },
        rX: function () {
          return m;
        },
        xK: function () {
          return k;
        },
        y_: function () {
          return E;
        },
      });
      var r = n(66508);
      let s = () => (0, r.Z)({ url: '/api/user/info', method: 'get' }),
        i = (e, t, n) =>
          (0, r.Z)({ url: '/api/otp/send', method: 'post', data: { type: e, phone: t, country_code: n } }),
        a = () => (0, r.Z)({ url: '/api/banner/list', method: 'get' }),
        o = (e, t, n, s, i) =>
          (0, r.Z)({
            url: '/api/auth/login',
            method: 'post',
            data: { type: e, account: t, password: n, otp: s, country_code: i },
          }),
        l = (e, t, n, s, i, a) =>
          (0, r.Z)({
            url: '/api/auth/register',
            method: 'post',
            data: { username: e, phone: t, realname: n, password: s, referral: i, country_code: a },
          }),
        c = (e, t, n, s) =>
          (0, r.Z)({
            url: '/api/auth/reset-password',
            method: 'post',
            data: { phone: e, password: t, otp: n, country_code: s },
          }),
        d = (e, t) =>
          (0, r.Z)({
            url: '/api/user/change-login-password',
            method: 'post',
            data: { old_password: e, new_password: t },
          }),
        u = (e, t) =>
          (0, r.Z)({
            url: '/api/user/change-transaction-password',
            method: 'post',
            data: { old_password: e, new_password: t },
          }),
        m = () => (0, r.Z)({ url: '/api/user/has-transaction-password', method: 'get' }),
        h = () => (0, r.Z)({ url: '/api/wallet/info', method: 'get' }),
        p = (e, t) => (0, r.Z)({ url: '/api/wallet/logs', method: 'get', params: { page: e, limit: t } }),
        x = () => (0, r.Z)({ url: '/api/wallet/payment-gateway', method: 'get' }),
        f = function (e, t, n) {
          let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : '';
          return (0, r.Z)({
            url: '/api/wallet/create-deposit-order',
            method: 'post',
            data: { payment_gateway_id: e, amount: t, return_url: n, bank_code: s },
          });
        },
        g = (e, t) => (0, r.Z)({ url: '/api/wallet/deposit-orders', method: 'get', params: { page: e, limit: t } }),
        v = (e) => (0, r.Z)({ url: '/api/wallet/deposit-order-detail', method: 'get', params: { order_no: e } }),
        b = (e) =>
          (0, r.Z)({ url: '/api/wallet/bank-accounts', method: 'get', params: e ? { payment_gateway_id: e } : void 0 }),
        w = (e) => (0, r.Z)({ url: '/api/wallet/save-bank-account', method: 'post', data: e }),
        j = (e) => (0, r.Z)({ url: '/api/wallet/delete-bank-account', method: 'post', data: { id: e } }),
        N = (e) => (0, r.Z)({ url: '/api/wallet/create-withdraw-order', method: 'post', data: e }),
        y = (e, t) => (0, r.Z)({ url: '/api/wallet/withdraw-orders', method: 'get', params: { page: e, limit: t } }),
        Z = (e) => (0, r.Z)({ url: '/api/game/tables', method: 'get', params: { type: e } }),
        k = (e) => (0, r.Z)({ url: '/api/game/user-bets', method: 'get', params: e }),
        P = function (e) {
          let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
          return (0, r.Z)({ url: '/api/game/rounds/past', method: 'get', params: { tableId: e, limit: t, page: n } });
        },
        C = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100;
          return (0, r.Z)({ url: '/api/announcement/list', method: 'get', params: { page: e, limit: t } });
        },
        E = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 50;
          return (0, r.Z)({ url: '/api/terms/list', method: 'get', params: { page: e, limit: t } });
        },
        A = () => (0, r.Z)({ url: '/api/customer-service/list', method: 'get' });
    },
    92988: function (e, t, n) {
      'use strict';
      (n.r(t),
        n.d(t, {
          default: function () {
            return T;
          },
        }));
      var r = n(57437),
        s = n(98755),
        i = n(23717),
        a = n(16463),
        o = n(71145),
        l = n(89896),
        c = n(18832),
        d = n(2354),
        u = n(17976),
        m = n(95737),
        h = n(71568),
        p = n(54174),
        x = n(42421),
        f = n(6884),
        g = n(2265),
        v = n(43216),
        b = n(80042),
        w = n.n(b),
        j = n(68434),
        N = n(21160),
        y = n(19914),
        Z = n(55153);
      function k() {
        let [e, t] = (0, g.useState)(!1),
          [n, i] = (0, g.useState)(!1),
          b = (0, a.useRouter)(),
          { user: k, setUser: P } = (0, N.L)(),
          C = (0, Z.T_)(),
          E = [
            {
              icon: (0, r.jsx)(o.Z, { className: 'w-4' }),
              title: C('components.menuPopover.profile'),
              key: 'profile',
              description: C('components.menuPopover.profileDesc'),
              variant: 'default',
            },
            {
              icon: (0, r.jsx)(m.Z, { className: 'w-4' }),
              title: C('components.menuPopover.wallet'),
              key: 'wallet',
              description: C('components.menuPopover.walletDesc'),
              variant: 'default',
            },
            {
              icon: (0, r.jsx)(h.Z, { className: 'w-4' }),
              title: C('components.menuPopover.betHistory'),
              key: 'bet-history',
              description: C('components.menuPopover.betHistoryDesc'),
              variant: 'default',
            },
            {
              icon: (0, r.jsx)(l.Z, { className: 'w-4' }),
              title: C('components.menuPopover.logout'),
              key: 'logout',
              description: C('components.menuPopover.logoutDesc'),
              variant: 'danger',
            },
          ],
          A = (e) => {
            (w()(e), v.A.success(C('common.copied')));
          },
          S = (e) => {
            switch ((t(!1), e)) {
              case 'profile':
                b.push('/profile/');
                break;
              case 'wallet':
                b.push('/wallet');
                break;
              case 'invite':
                b.push('/invite');
                break;
              case 'bet-history':
                b.push('/bet-history');
                break;
              case 'invites':
                b.push('/invites');
                break;
              case 'logout':
                i(!0);
            }
          };
        return (0, r.jsxs)(r.Fragment, {
          children: [
            (0, r.jsx)(y.Z, {
              show: n,
              onClose: () => i(!1),
              onConfirm: () => {
                ((0, j.gy)(), P(null), i(!1));
              },
              title: C('components.menuPopover.logoutConfirmTitle'),
              content: C('components.menuPopover.logoutConfirmMessage'),
              confirmText: C('common.logout'),
              cancelText: C('common.cancel'),
            }),
            (0, r.jsxs)(c.j, {
              isOpen: e,
              onOpenChange: t,
              triggerScaleOnOpen: !1,
              placement: 'bottom-end',
              classNames: {
                content:
                  'bg-gradient-to-br from-card/95 to-slate-900/95 backdrop-blur-xl border border-white/10 rounded-xl p-2 shadow-2xl shadow-black/50 min-w-[15rem]',
              },
              children: [
                (0, r.jsx)(d.b, {
                  children: (0, r.jsxs)(s.A, {
                    className:
                      'flex-shrink-0 h-auto px-3 py-1.5 gap-2 bg-primary-gradient text-sm font-medium rounded-lg hover:scale-105 transition-all duration-200 shadow-lg md:px-3 md:py-2',
                    children: [
                      (0, r.jsxs)('div', {
                        className: 'flex items-center gap-2',
                        children: [
                          (0, r.jsx)(p.Z, { className: 'w-6 h-6 text-primary' }),
                          (0, r.jsx)('span', { className: 'font-mono', children: C('components.menuPopover.me') }),
                        ],
                      }),
                      (0, r.jsx)(x.Z, { className: 'w-4 transition-all duration-300 '.concat(e ? 'rotate-180' : '') }),
                    ],
                  }),
                }),
                (0, r.jsx)(u.g, {
                  className: 'min-w-0 bg-[#17130D]',
                  children: (0, r.jsxs)('div', {
                    className: 'flex flex-col gap-1',
                    children: [
                      (0, r.jsx)('div', {
                        className: 'px-3 py-3 border-b border-white/10',
                        children: (0, r.jsxs)('div', {
                          className: 'flex items-center gap-3',
                          children: [
                            (0, r.jsx)('img', {
                              src: '/images/user-demo.png',
                              alt: 'User avatar',
                              className: 'w-10 h-10 rounded-full object-cover ring-2 ring-white/20',
                            }),
                            (0, r.jsxs)('div', {
                              className: 'flex-1 min-w-0',
                              children: [
                                (0, r.jsx)('div', {
                                  className: 'text-sm font-medium text-white truncate',
                                  children: (null == k ? void 0 : k.username) || '--',
                                }),
                                (0, r.jsxs)('div', {
                                  className: 'text-xs text-white/60 font-mono truncate',
                                  children: [
                                    C('components.menuPopover.uidPrefix'),
                                    (null == k ? void 0 : k.id) || '--',
                                  ],
                                }),
                              ],
                            }),
                            (0, r.jsx)('button', {
                              onClick: () => A(null == k ? void 0 : k.id),
                              className: 'p-2 rounded-lg opacity-60 hover:opacity-100',
                              children: (0, r.jsx)(f.Z, { className: 'w-4' }),
                            }),
                          ],
                        }),
                      }),
                      E.map((e) =>
                        (0, r.jsxs)(
                          'div',
                          {
                            className:
                              '\n                group relative flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200\n                '.concat(
                                'danger' === e.variant
                                  ? 'text-red-300 hover:text-red-200 hover:bg-red-500/10'
                                  : 'text-white/80 hover:text-white hover:bg-white/10',
                                '\n                hover:scale-[1.02] hover:shadow-md\n              ',
                              ),
                            onClick: () => S(e.key),
                            children: [
                              (0, r.jsx)('div', {
                                className:
                                  '\n                w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200\n                '.concat(
                                    'danger' === e.variant
                                      ? 'bg-red-500/20 group-hover:bg-red-500/30'
                                      : 'bg-white/10 group-hover:bg-white/20',
                                    '\n              ',
                                  ),
                                children: e.icon,
                              }),
                              (0, r.jsxs)('div', {
                                className: 'flex-1 min-w-0',
                                children: [
                                  (0, r.jsx)('div', { className: 'text-sm font-medium', children: e.title }),
                                  (0, r.jsx)('div', {
                                    className: 'text-xs text-white/50 truncate',
                                    children: e.description,
                                  }),
                                ],
                              }),
                            ],
                          },
                          e.key,
                        ),
                      ),
                    ],
                  }),
                }),
              ],
            }),
          ],
        });
      }
      var P = n(41550),
        C = n(6486),
        E = n(59725);
      function A() {
        (0, a.useRouter)();
        let e = (0, Z.T_)(),
          [t, n] = (0, g.useState)(0),
          [i, o] = (0, g.useState)(!0);
        return (
          (0, g.useEffect)(() => {
            (async () => {
              try {
                var e;
                let t = await (0, C.iL)();
                (null == t ? void 0 : null === (e = t.data) || void 0 === e ? void 0 : e.balance) !== void 0 &&
                  n(Number(t.data.balance));
              } catch (e) {
                console.error('Failed to fetch wallet balance:', e);
              } finally {
                o(!1);
              }
            })();
          }, []),
          (0, g.useEffect)(() => {
            let e = (e) => {
              n(e || 0);
            };
            return (E.Z.on('EventBalanceChanged', e), () => E.Z.off('EventBalanceChanged', e));
          }, []),
          (0, r.jsx)('div', {
            className: 'flex items-center gap-3 px-3 md:gap-2 md:px-2',
            children: (0, r.jsxs)('div', {
              className: 'flex gap-3',
              children: [
                (0, r.jsx)(s.A, {
                  as: P.O,
                  href: '/deposit',
                  className:
                    'text-xs bg-btn-gradient border-[0.09375rem] border-border-light relative px-3 h-[1.6rem] min-w-[4rem] rounded-none rounded-tl-[0.3125rem] rounded-br-[0.3125rem] flex items-center justify-center',
                  children: e('wallet.depositButton'),
                }),
                (0, r.jsx)(s.A, {
                  as: P.O,
                  href: '/withdraw',
                  className:
                    'text-xs bg-btn-gradient border-[0.09375rem] border-border-light relative px-3 h-[1.6rem] min-w-[4rem] rounded-none rounded-tl-[0.3125rem] rounded-br-[0.3125rem] flex items-center justify-center',
                  children: e('wallet.withdrawButton'),
                }),
              ],
            }),
          })
        );
      }
      var S = n(65563);
      function _() {
        let e = (0, a.useRouter)(),
          { user: t, setUser: n } = (0, N.L)(),
          c = (0, Z.T_)();
        return (
          (0, S.Z)('(max-width: 47.9375rem)'),
          o.Z,
          c('components.nav.profile'),
          c('components.nav.profileDesc'),
          l.Z,
          c('components.nav.disconnect'),
          c('components.nav.disconnectDesc'),
          (0, r.jsx)(r.Fragment, {
            children: (0, r.jsx)('div', {
              className: 'nav-bg h-[2.6875rem] flex justify-center items-center md:h-[2.4rem]',
              children: (0, r.jsxs)('div', {
                className: 'w-[58.125rem] flex justify-between items-center md:w-full md:px-4 md:pl-2',
                children: [
                  (0, r.jsxs)('div', {
                    className: 'flex gap-2',
                    children: [
                      (0, r.jsx)('img', {
                        src: '/images/logo.png',
                        onClick: () => e.push('/'),
                        className: 'w-[4rem] h-[2rem] cursor-pointer flex md:flex',
                      }),
                      (0, r.jsx)(i.ZP, { className: 'flex md:hidden' }),
                    ],
                  }),
                  (0, r.jsxs)('div', {
                    className: 'flex justify-end items-center',
                    children: [
                      t
                        ? (0, r.jsxs)('div', {
                            className: 'flex gap-4 md:gap-0',
                            children: [(0, r.jsx)(A, {}), (0, r.jsx)(k, {})],
                          })
                        : (0, r.jsxs)('div', {
                            className: 'flex items-center justify-center gap-3',
                            children: [
                              (0, r.jsx)(s.A, {
                                onPress: () => e.push('/signin'),
                                size: 'sm',
                                className:
                                  'bg-btn-gradient font-montserrat h-[1.625rem] w-[3.9375rem] text-[0.5rem] text-primary font-semibold border-[0.046875rem] border-border-light px-4 py-2 rounded-[0.3125rem_0_0.3125rem_0]',
                                children: c('components.nav.login'),
                              }),
                              (0, r.jsx)(s.A, {
                                onPress: () => e.push('/signup'),
                                size: 'sm',
                                className:
                                  'bg-btn-gradient font-montserrat h-[1.625rem] w-[3.9375rem] text-[0.5rem] text-primary font-semibold border-[0.046875rem] border-border-light px-4 py-2 rounded-[0.3125rem_0_0.3125rem_0]',
                                children: c('components.nav.register'),
                              }),
                            ],
                          }),
                      (0, r.jsx)(i.ZP, { className: 'hidden md:flex' }),
                    ],
                  }),
                ],
              }),
            }),
          })
        );
      }
      function L(e) {
        let { children: t } = e,
          n = (0, a.useRouter)(),
          { user: s } = (0, N.L)();
        return ((0, g.useEffect)(() => {
          s || n.push('/signin');
        }, [s, n]),
        s)
          ? (0, r.jsx)(r.Fragment, { children: t })
          : null;
      }
      var I = n(70136);
      function T(e) {
        let { children: t } = e,
          { fetchUserInfo: n } = (0, N.L)(),
          { hideMenu: s } = (0, I.q)(),
          i = (0, S.Z)('(max-width: 47.9375rem)');
        return (
          (0, g.useEffect)(() => {
            n();
          }, []),
          (0, r.jsx)(L, {
            children: (0, r.jsxs)('div', {
              className: 'app-bg flex flex-col min-h-[100dvh]',
              children: [
                !(i && s) && (0, r.jsx)(_, {}),
                (0, r.jsx)('main', {
                  className: 'main-bg flex flex-1 self-stretch container mx-auto flex-grow box-border',
                  children: t,
                }),
              ],
            }),
          })
        );
      }
    },
    19914: function (e, t, n) {
      'use strict';
      var r = n(57437),
        s = n(41819),
        i = n(98755),
        a = n(64818),
        o = n(65563),
        l = n(55153);
      let c = (e) => {
        let { ...t } = e,
          n = (0, l.T_)(),
          {
            onClose: s,
            onConfirm: a,
            title: o,
            content: c,
            confirmText: d = n('common.confirm'),
            cancelText: u = n('common.cancel'),
            loading: m,
          } = t;
        return (0, r.jsxs)('div', {
          className: 'p-6',
          children: [
            (0, r.jsx)('h2', { className: 'text-xl font-bold mb-4', children: o }),
            (0, r.jsx)('p', { className: 'text-gray-600 mb-6', children: c }),
            (0, r.jsxs)('div', {
              className: 'flex gap-3',
              children: [
                (0, r.jsx)(i.A, {
                  variant: 'light',
                  onPress: s,
                  className: 'flex-1 bg-white/5',
                  isDisabled: m,
                  children: u,
                }),
                (0, r.jsx)(i.A, {
                  onPress: a,
                  className: 'flex-1 bg-btn-gradient text-primary',
                  isLoading: m,
                  children: d,
                }),
              ],
            }),
          ],
        });
      };
      t.Z = (e) => {
        let { ...t } = e,
          { show: n, onClose: i } = t;
        return (0, o.Z)('(max-width: 47.9375rem)')
          ? (0, r.jsx)(s.Z, { show: n, onClose: i, className: 'w-full', children: (0, r.jsx)(c, { ...t }) }, 'popup')
          : (0, r.jsx)(
              a.Z,
              { show: n, onClose: i, className: 'w-[31.5rem]', children: (0, r.jsx)(c, { ...t }) },
              'modal',
            );
      };
    },
    23717: function (e, t, n) {
      'use strict';
      n.d(t, {
        ZP: function () {
          return h;
        },
      });
      var r = n(57437),
        s = n(44319),
        i = n(91652),
        a = n(98755),
        o = n(98151),
        l = n(2428),
        c = n(42421),
        d = n(2265);
      let u = [
          { code: 'vi-VN', name: 'Tiếng Việt', icon: (0, r.jsx)('span', { className: 'fi fi-vn' }) },
          { code: 'en-US', name: 'English', icon: (0, r.jsx)('span', { className: 'fi fi-us' }) },
          { code: 'zh-TW', name: '繁體中文', icon: (0, r.jsx)('span', { className: 'fi fi-cn' }) },
        ],
        m = u[0].code;
      function h(e) {
        let { ...t } = e,
          { className: n, full: h } = t,
          [p, x] = (0, d.useState)(m);
        (0, d.useEffect)(() => {
          x(localStorage.getItem('locale') || m);
        }, []);
        let f = (e) => {
            (localStorage.setItem('locale', e), x(e), window.location.reload());
          },
          g = u.find((e) => e.code === p);
        return (0, r.jsx)('div', {
          className: 'flex justify-center items-center '.concat(n),
          children: (0, r.jsxs)(s.F, {
            children: [
              (0, r.jsx)(i.S, {
                children: h
                  ? (0, r.jsx)(a.A, {
                      variant: 'light',
                      size: 'sm',
                      startContent: null == g ? void 0 : g.icon,
                      endContent: (0, r.jsx)(c.Z, { className: 'w-4 flex' }),
                      children: (0, r.jsx)('span', { children: null == g ? void 0 : g.name }),
                    })
                  : (0, r.jsx)(a.A, {
                      variant: 'light',
                      size: 'sm',
                      className: 'md:p-0 md:min-w-0 md:min-h-0',
                      startContent: null == g ? void 0 : g.icon,
                      endContent: (0, r.jsx)(c.Z, { className: 'w-4 flex md:hidden' }),
                      children: (0, r.jsx)('span', {
                        className: 'flex md:hidden',
                        children: null == g ? void 0 : g.name,
                      }),
                    }),
              }),
              (0, r.jsx)(o.a, {
                'aria-label': 'Language selection',
                onAction: (e) => f(e),
                children: u.map((e) =>
                  (0, r.jsxs)(
                    l.W,
                    {
                      className: p === e.code ? 'bg-white/10 text-primary-foreground' : '',
                      children: [e.icon, (0, r.jsx)('span', { className: 'ml-2', children: e.name })],
                    },
                    e.code,
                  ),
                ),
              }),
            ],
          }),
        });
      }
    },
    64818: function (e, t, n) {
      'use strict';
      var r = n(57437),
        s = n(63215),
        i = n(34446),
        a = n(42186),
        o = n(2265);
      let l = { visible: { opacity: 1 }, hidden: { opacity: 0 } },
        c = {
          hidden: { opacity: 0, scale: 0 },
          visible: { opacity: 1, scale: 1, transition: { type: 'Inertia' } },
          exit: { opacity: 0, scale: 0 },
        };
      t.Z = (e) => {
        let { ...t } = e,
          { title: n, onClose: d, children: u, disableCloseIcon: m, disableBackdropClose: h, className: p } = t,
          [x, f] = (0, o.useState)(t.show);
        return (
          (0, o.useEffect)(() => {
            f(t.show);
          }, [t.show]),
          (0, r.jsx)(i.M, {
            mode: 'wait',
            onExitComplete: d,
            children:
              x &&
              (0, r.jsx)(a.E.div, {
                className:
                  'fixed z-[999] top-0 left-0 w-[100vw] h-[100dvh] bg-black/70 backdrop-blur-sm flex justify-center items-center disable-body-scroll',
                variants: l,
                initial: 'hidden',
                animate: 'visible',
                exit: 'hidden',
                onClick: () => !h && f(!1),
                children: (0, r.jsxs)(a.E.div, {
                  className: (0, s.cn)(
                    'relative bg-[#2a2a2a] border border-white/10 rounded-lg flex-col justify-start items-center inline-flex',
                    p,
                  ),
                  variants: c,
                  initial: 'hidden',
                  animate: 'visible',
                  exit: 'hidden',
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    n &&
                      (0, r.jsx)('div', {
                        className: 'flex-auto text-center text-white text-xl font-medium py-2 px-4',
                        children: n,
                      }),
                    (0, r.jsx)('div', { className: 'w-full', children: u }),
                    !m &&
                      (0, r.jsx)('div', {
                        className: 'absolute p-4 right-1 top-1 cursor-pointer',
                        children: (0, r.jsx)('img', {
                          src: '/images/x-close.svg',
                          className: 'w-6 h-6',
                          onClick: () => f(!1),
                        }),
                      }),
                  ],
                }),
              }),
          })
        );
      };
    },
    41819: function (e, t, n) {
      'use strict';
      var r = n(57437),
        s = n(63215),
        i = n(34446),
        a = n(42186),
        o = n(2265);
      let l = { visible: { opacity: 1 }, hidden: { opacity: 0 } },
        c = {
          hidden: { opacity: 0, y: 500 },
          visible: { opacity: 1, y: 0, transition: { type: 'Inertia' } },
          exit: { opacity: 0, y: 500 },
        };
      t.Z = (e) => {
        let { ...t } = e,
          { title: n, onClose: d, children: u, disableCloseIcon: m, disableBackdropClose: h, className: p } = t,
          [x, f] = (0, o.useState)(t.show);
        return (
          (0, o.useEffect)(() => {
            f(t.show);
          }, [t.show]),
          (0, r.jsx)(i.M, {
            mode: 'wait',
            onExitComplete: d,
            children:
              x &&
              (0, r.jsx)(a.E.div, {
                className:
                  'fixed z-[999] top-0 left-0 right-0 bottom-0 w-full h-full bg-black/70 backdrop-blur-sm disable-body-scroll',
                variants: l,
                initial: 'hidden',
                animate: 'visible',
                exit: 'hidden',
                onClick: () => !h && f(!1),
                children: (0, r.jsxs)(a.E.div, {
                  className: (0, s.cn)(
                    'absolute z-[1000] left-0 bottom-0 w-full max-h-[90dvh] bg-[#2a2a2a] border border-white/10 rounded-t-lg rounded-tr-2xl flex-col justify-start items-center inline-flex overflow-hidden',
                    p,
                  ),
                  variants: c,
                  initial: 'hidden',
                  animate: 'visible',
                  exit: 'hidden',
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    n &&
                      (0, r.jsx)('div', {
                        className: 'flex-auto text-center text-[#291505] text-lg font-medium leading-7 py-4 px-4',
                        children: n,
                      }),
                    (0, r.jsx)('div', { className: 'w-full', children: u }),
                    !m &&
                      (0, r.jsx)('div', {
                        className: 'absolute p-4 right-1 top-1 cursor-pointer',
                        children: (0, r.jsx)('img', {
                          src: '/images/x-close.svg',
                          className: 'w-6 h-6',
                          onClick: () => f(!1),
                        }),
                      }),
                  ],
                }),
              }),
          })
        );
      };
    },
    43216: function (e, t, n) {
      'use strict';
      n.d(t, {
        A: function () {
          return u;
        },
      });
      var r = n(57437),
        s = n(30690),
        i = n(92940),
        a = n(71935),
        o = n(96592);
      let l = { icon: (0, r.jsx)(s.Z, { className: 'w-[1.125rem]' }), duration: 2500 },
        c = { icon: (0, r.jsx)(i.Z, { className: 'w-[1.125rem] text-green-400' }), duration: 2500 },
        d = { icon: (0, r.jsx)(a.Z, { className: 'w-[1.125rem] text-red-500' }), duration: 3500 },
        u = Object.assign(o.ZP, {
          info: (e, t) => u(e, { ...t, ...l }),
          success: (e, t) => u(e, { ...t, ...c }),
          error: (e, t) => u(e, { ...t, ...d }),
        });
    },
    70136: function (e, t, n) {
      'use strict';
      n.d(t, {
        q: function () {
          return r;
        },
      });
      let r = (0, n(10903).U)()(() => ({ hideMenu: !1 }));
    },
    21160: function (e, t, n) {
      'use strict';
      n.d(t, {
        L: function () {
          return o;
        },
      });
      var r = n(10903),
        s = n(89291),
        i = n(6486),
        a = n(68434);
      let o = (0, r.U)()(
        (0, s.tJ)(
          (e, t) => ({
            user: null,
            initialized: !1,
            setUser: (t) => e({ user: t }),
            fetchUserInfo: async () => {
              if (!t().initialized && (0, a.LP)())
                try {
                  let { data: t } = await (0, i.bG)();
                  t && e({ user: t, initialized: !0 });
                } catch (e) {
                  console.error('Failed to fetch user info:', e);
                }
            },
          }),
          { name: 'user-storage', storage: (0, s.FL)(() => localStorage), partialize: (e) => ({ user: e.user }) },
        ),
      );
    },
    68434: function (e, t, n) {
      'use strict';
      n.d(t, {
        LP: function () {
          return i;
        },
        gy: function () {
          return o;
        },
        o4: function () {
          return a;
        },
      });
      let r = 'AccessToken',
        s = '';
      function i() {
        return s || sessionStorage.getItem(r) || localStorage.getItem(r);
      }
      function a(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return ((s = e), t) ? localStorage.setItem(r, e) : sessionStorage.setItem(r, e);
      }
      function o() {
        ((s = ''), sessionStorage.removeItem(r), localStorage.removeItem(r));
      }
    },
    59725: function (e, t, n) {
      'use strict';
      let r = (0, n(55304).Z)();
      t.Z = r;
    },
    66508: function (e, t, n) {
      'use strict';
      var r = n(38472),
        s = n(68434),
        i = n(43216);
      let a = r.Z.create({ baseURL: window.__APP_CONFIG__.API_URL, timeout: 3e4 });
      (a.interceptors.request.use(
        (e) => {
          let t = (0, s.LP)();
          t && (e.headers.Authorization = 'Bearer '.concat(t));
          let n = localStorage.getItem('locale') || 'vi-VN';
          return ((e.headers.lang = n), e);
        },
        (e) => Promise.reject(e),
      ),
        a.interceptors.response.use(
          (e) => {
            let t = e.data.code;
            return 401 === t
              ? (i.A.error(e.data.msg),
                setTimeout(() => {
                  window.location.href = '/signin';
                }, 500),
                Promise.reject(e.data.msg))
              : 0 !== t
                ? (i.A.error(e.data.msg), Promise.reject(e.data.msg))
                : e.data;
          },
          (e) => {
            var t, n, r, a, o, l, c, d;
            return (
              (null === (t = e.response) || void 0 === t ? void 0 : t.status) === 429
                ? i.A.error('Too many request.')
                : (null === (r = e.response) || void 0 === r
                    ? void 0
                    : null === (n = r.config) || void 0 === n
                      ? void 0
                      : n.disableToast) !== !0 &&
                  i.A.error(
                    (null === (d = e.response) || void 0 === d
                      ? void 0
                      : null === (c = d.data) || void 0 === c
                        ? void 0
                        : c.msg) || e.message,
                  ),
              (null === (a = e.response) || void 0 === a ? void 0 : a.status) === 401 && (0, s.gy)(),
              Promise.reject(
                (null === (l = e.response) || void 0 === l
                  ? void 0
                  : null === (o = l.data) || void 0 === o
                    ? void 0
                    : o.msg) || e.message,
              )
            );
          },
        ),
        (t.Z = a));
    },
    63215: function (e, t, n) {
      'use strict';
      n.d(t, {
        cn: function () {
          return i;
        },
      });
      var r = n(44839),
        s = n(96164);
      function i() {
        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
        return (0, s.m6)((0, r.W)(t));
      }
    },
  },
  function (e) {
    (e.O(0, [8497, 7232, 8755, 6127, 226, 2961, 2602, 3429, 4259, 2971, 7023, 1744], function () {
      return e((e.s = 47975));
    }),
      (_N_E = e.O()));
  },
]);
