(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3664],
  {
    78467: function (e, t, r) {
      Promise.resolve().then(r.bind(r, 34976));
    },
    47019: function (e, t, r) {
      'use strict';
      r.d(t, {
        Z: function () {
          return a;
        },
      });
      let a = (0, r(78030).Z)('eye-off', [
        [
          'path',
          {
            d: 'M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49',
            key: 'ct8e1f',
          },
        ],
        ['path', { d: 'M14.084 14.158a3 3 0 0 1-4.242-4.242', key: '151rxh' }],
        [
          'path',
          {
            d: 'M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143',
            key: '13bj9a',
          },
        ],
        ['path', { d: 'm2 2 20 20', key: '1ooewy' }],
      ]);
    },
    75733: function (e, t, r) {
      'use strict';
      r.d(t, {
        Z: function () {
          return a;
        },
      });
      let a = (0, r(78030).Z)('eye', [
        [
          'path',
          {
            d: 'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0',
            key: '1nclc0',
          },
        ],
        ['circle', { cx: '12', cy: '12', r: '3', key: '1v7zrd' }],
      ]);
    },
    6486: function (e, t, r) {
      'use strict';
      r.d(t, {
        Ey: function () {
          return o;
        },
        GD: function () {
          return d;
        },
        IJ: function () {
          return L;
        },
        Ip: function () {
          return A;
        },
        Lk: function () {
          return N;
        },
        N8: function () {
          return w;
        },
        QE: function () {
          return s;
        },
        T7: function () {
          return v;
        },
        UY: function () {
          return y;
        },
        Y5: function () {
          return j;
        },
        _G: function () {
          return h;
        },
        a4: function () {
          return Z;
        },
        b9: function () {
          return c;
        },
        bG: function () {
          return n;
        },
        c0: function () {
          return u;
        },
        cO: function () {
          return f;
        },
        eU: function () {
          return i;
        },
        ek: function () {
          return x;
        },
        iL: function () {
          return p;
        },
        i_: function () {
          return b;
        },
        me: function () {
          return l;
        },
        nA: function () {
          return g;
        },
        qm: function () {
          return k;
        },
        rX: function () {
          return m;
        },
        xK: function () {
          return P;
        },
        y_: function () {
          return S;
        },
      });
      var a = r(66508);
      let n = () => (0, a.Z)({ url: '/api/user/info', method: 'get' }),
        s = (e, t, r) =>
          (0, a.Z)({ url: '/api/otp/send', method: 'post', data: { type: e, phone: t, country_code: r } }),
        o = () => (0, a.Z)({ url: '/api/banner/list', method: 'get' }),
        i = (e, t, r, n, s) =>
          (0, a.Z)({
            url: '/api/auth/login',
            method: 'post',
            data: { type: e, account: t, password: r, otp: n, country_code: s },
          }),
        l = (e, t, r, n, s, o) =>
          (0, a.Z)({
            url: '/api/auth/register',
            method: 'post',
            data: { username: e, phone: t, realname: r, password: n, referral: s, country_code: o },
          }),
        u = (e, t, r, n) =>
          (0, a.Z)({
            url: '/api/auth/reset-password',
            method: 'post',
            data: { phone: e, password: t, otp: r, country_code: n },
          }),
        d = (e, t) =>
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
        p = () => (0, a.Z)({ url: '/api/wallet/info', method: 'get' }),
        h = (e, t) => (0, a.Z)({ url: '/api/wallet/logs', method: 'get', params: { page: e, limit: t } }),
        g = () => (0, a.Z)({ url: '/api/wallet/payment-gateway', method: 'get' }),
        f = function (e, t, r) {
          let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : '';
          return (0, a.Z)({
            url: '/api/wallet/create-deposit-order',
            method: 'post',
            data: { payment_gateway_id: e, amount: t, return_url: r, bank_code: n },
          });
        },
        w = (e, t) => (0, a.Z)({ url: '/api/wallet/deposit-orders', method: 'get', params: { page: e, limit: t } }),
        x = (e) => (0, a.Z)({ url: '/api/wallet/deposit-order-detail', method: 'get', params: { order_no: e } }),
        v = (e) =>
          (0, a.Z)({ url: '/api/wallet/bank-accounts', method: 'get', params: e ? { payment_gateway_id: e } : void 0 }),
        y = (e) => (0, a.Z)({ url: '/api/wallet/save-bank-account', method: 'post', data: e }),
        b = (e) => (0, a.Z)({ url: '/api/wallet/delete-bank-account', method: 'post', data: { id: e } }),
        Z = (e) => (0, a.Z)({ url: '/api/wallet/create-withdraw-order', method: 'post', data: e }),
        j = (e, t) => (0, a.Z)({ url: '/api/wallet/withdraw-orders', method: 'get', params: { page: e, limit: t } }),
        N = (e) => (0, a.Z)({ url: '/api/game/tables', method: 'get', params: { type: e } }),
        P = (e) => (0, a.Z)({ url: '/api/game/user-bets', method: 'get', params: e }),
        L = function (e) {
          let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
          return (0, a.Z)({ url: '/api/game/rounds/past', method: 'get', params: { tableId: e, limit: t, page: r } });
        },
        k = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100;
          return (0, a.Z)({ url: '/api/announcement/list', method: 'get', params: { page: e, limit: t } });
        },
        S = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 50;
          return (0, a.Z)({ url: '/api/terms/list', method: 'get', params: { page: e, limit: t } });
        },
        A = () => (0, a.Z)({ url: '/api/customer-service/list', method: 'get' });
    },
    34976: function (e, t, r) {
      'use strict';
      (r.r(t),
        r.d(t, {
          default: function () {
            return g;
          },
        }));
      var a = r(57437),
        n = r(2265),
        s = r(16463),
        o = r(73010),
        i = r(98755),
        l = r(6486),
        u = r(47019),
        d = r(75733),
        c = r(43216),
        m = r(55153),
        p = r(32197),
        h = r(83222);
      function g() {
        (0, s.useRouter)();
        let e = (0, m.T_)(),
          [t, r] = (0, n.useState)(''),
          [g, f] = (0, n.useState)(''),
          [w, x] = (0, n.useState)(''),
          [v, y] = (0, n.useState)(!1),
          [b, Z] = (0, n.useState)(!1),
          [j, N] = (0, n.useState)(!1),
          [P, L] = (0, n.useState)(!1),
          k = (0, h.E)(),
          S = async () => {
            if (!t || !g || !w) {
              c.A.error(e('changeLoginPassword.fillAllFields'));
              return;
            }
            if (g !== w) {
              c.A.error(e('changeLoginPassword.passwordMismatch'));
              return;
            }
            if (g.length < 6) {
              c.A.error(e('changeLoginPassword.passwordTooShort'));
              return;
            }
            y(!0);
            try {
              (await (0, l.GD)(t, g),
                c.A.success(e('changeLoginPassword.changeSuccess')),
                setTimeout(() => {
                  k();
                }, 1500));
            } finally {
              y(!1);
            }
          };
        return (0, a.jsx)('div', {
          className: 'w-full max-w-4xl mx-auto py-8 px-4 space-y-8 md:py-4 md:space-y-4',
          children: (0, a.jsx)(p.Z, {
            title: e('changeLoginPassword.title'),
            children: (0, a.jsxs)('div', {
              className: 'p-8 space-y-6 md:px-4 md:space-y-4',
              children: [
                (0, a.jsx)(o.Y, {
                  type: b ? 'text' : 'password',
                  label: e('changeLoginPassword.oldPasswordLabel'),
                  placeholder: e('changeLoginPassword.oldPasswordPlaceholder'),
                  value: t,
                  onValueChange: r,
                  size: 'lg',
                  isRequired: !0,
                  classNames: {
                    inputWrapper: 'bg-white/5 rounded-md',
                    input: '!text-primary placeholder:!text-primary/50',
                    label: '!text-primary/50',
                  },
                  endContent: (0, a.jsx)('button', {
                    className: 'focus:outline-none',
                    type: 'button',
                    onClick: () => Z(!b),
                    children: b
                      ? (0, a.jsx)(u.Z, { className: 'w-5 h-5 text-primary/50 md:w-4 md:h-4' })
                      : (0, a.jsx)(d.Z, { className: 'w-5 h-5 text-primary/50 md:w-4 md:h-4' }),
                  }),
                }),
                (0, a.jsx)(o.Y, {
                  type: j ? 'text' : 'password',
                  label: e('changeLoginPassword.newPasswordLabel'),
                  placeholder: e('changeLoginPassword.newPasswordPlaceholder'),
                  value: g,
                  onValueChange: f,
                  size: 'lg',
                  isRequired: !0,
                  classNames: {
                    inputWrapper: 'bg-white/5 rounded-md',
                    input: '!text-primary placeholder:!text-primary/50',
                    label: '!text-primary/50',
                  },
                  endContent: (0, a.jsx)('button', {
                    className: 'focus:outline-none',
                    type: 'button',
                    onClick: () => N(!j),
                    children: j
                      ? (0, a.jsx)(u.Z, { className: 'w-5 h-5 text-primary/50 md:w-4 md:h-4' })
                      : (0, a.jsx)(d.Z, { className: 'w-5 h-5 text-primary/50 md:w-4 md:h-4' }),
                  }),
                }),
                (0, a.jsx)(o.Y, {
                  type: P ? 'text' : 'password',
                  label: e('changeLoginPassword.confirmPasswordLabel'),
                  placeholder: e('changeLoginPassword.confirmPasswordPlaceholder'),
                  value: w,
                  onValueChange: x,
                  size: 'lg',
                  isRequired: !0,
                  classNames: {
                    inputWrapper: 'bg-white/5 rounded-md',
                    input: '!text-primary placeholder:!text-primary/50',
                    label: '!text-primary/50',
                  },
                  endContent: (0, a.jsx)('button', {
                    className: 'focus:outline-none',
                    type: 'button',
                    onClick: () => L(!P),
                    children: P
                      ? (0, a.jsx)(u.Z, { className: 'w-5 h-5 text-primary/50 md:w-4 md:h-4' })
                      : (0, a.jsx)(d.Z, { className: 'w-5 h-5 text-primary/50 md:w-4 md:h-4' }),
                  }),
                }),
                (0, a.jsx)(i.A, {
                  size: 'lg',
                  className: 'bg-btn-gradient-lg text-primary w-full font-semibold rounded-md',
                  onPress: S,
                  isLoading: v,
                  isDisabled: !t || !g || !w,
                  children: e('changeLoginPassword.submitButton'),
                }),
              ],
            }),
          }),
        });
      }
    },
    32197: function (e, t, r) {
      'use strict';
      r.d(t, {
        Z: function () {
          return s;
        },
      });
      var a = r(57437),
        n = r(78962);
      function s(e) {
        let { children: t, className: r, title: s } = e;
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
                (0, a.jsx)(n.iF, {
                  className:
                    'h-[1.75rem] text-xl font-bold italic px-1 font-montserrat gradient-text-tr uppercase text-center md:text-base md:h-[1.5rem]',
                  children: s,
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
        n = r(30690),
        s = r(92940),
        o = r(71935),
        i = r(96592);
      let l = { icon: (0, a.jsx)(n.Z, { className: 'w-[1.125rem]' }), duration: 2500 },
        u = { icon: (0, a.jsx)(s.Z, { className: 'w-[1.125rem] text-green-400' }), duration: 2500 },
        d = { icon: (0, a.jsx)(o.Z, { className: 'w-[1.125rem] text-red-500' }), duration: 3500 },
        c = Object.assign(i.ZP, {
          info: (e, t) => c(e, { ...t, ...l }),
          success: (e, t) => c(e, { ...t, ...u }),
          error: (e, t) => c(e, { ...t, ...d }),
        });
    },
    83222: function (e, t, r) {
      'use strict';
      r.d(t, {
        E: function () {
          return n;
        },
      });
      var a = r(16463);
      function n() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '/',
          t = (0, a.useRouter)();
        return () => {
          window.history.length > 1 && document.referrer && new URL(document.referrer).origin === window.location.origin
            ? t.back()
            : t.replace(e);
        };
      }
    },
    68434: function (e, t, r) {
      'use strict';
      r.d(t, {
        LP: function () {
          return s;
        },
        gy: function () {
          return i;
        },
        o4: function () {
          return o;
        },
      });
      let a = 'AccessToken',
        n = '';
      function s() {
        return n || sessionStorage.getItem(a) || localStorage.getItem(a);
      }
      function o(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return ((n = e), t) ? localStorage.setItem(a, e) : sessionStorage.setItem(a, e);
      }
      function i() {
        ((n = ''), sessionStorage.removeItem(a), localStorage.removeItem(a));
      }
    },
    66508: function (e, t, r) {
      'use strict';
      var a = r(38472),
        n = r(68434),
        s = r(43216);
      let o = a.Z.create({ baseURL: window.__APP_CONFIG__.API_URL, timeout: 3e4 });
      (o.interceptors.request.use(
        (e) => {
          let t = (0, n.LP)();
          t && (e.headers.Authorization = 'Bearer '.concat(t));
          let r = localStorage.getItem('locale') || 'vi-VN';
          return ((e.headers.lang = r), e);
        },
        (e) => Promise.reject(e),
      ),
        o.interceptors.response.use(
          (e) => {
            let t = e.data.code;
            return 401 === t
              ? (s.A.error(e.data.msg),
                setTimeout(() => {
                  window.location.href = '/signin';
                }, 500),
                Promise.reject(e.data.msg))
              : 0 !== t
                ? (s.A.error(e.data.msg), Promise.reject(e.data.msg))
                : e.data;
          },
          (e) => {
            var t, r, a, o, i, l, u, d;
            return (
              (null === (t = e.response) || void 0 === t ? void 0 : t.status) === 429
                ? s.A.error('Too many request.')
                : (null === (a = e.response) || void 0 === a
                    ? void 0
                    : null === (r = a.config) || void 0 === r
                      ? void 0
                      : r.disableToast) !== !0 &&
                  s.A.error(
                    (null === (d = e.response) || void 0 === d
                      ? void 0
                      : null === (u = d.data) || void 0 === u
                        ? void 0
                        : u.msg) || e.message,
                  ),
              (null === (o = e.response) || void 0 === o ? void 0 : o.status) === 401 && (0, n.gy)(),
              Promise.reject(
                (null === (l = e.response) || void 0 === l
                  ? void 0
                  : null === (i = l.data) || void 0 === i
                    ? void 0
                    : i.msg) || e.message,
              )
            );
          },
        ),
        (t.Z = o));
    },
  },
  function (e) {
    (e.O(0, [8497, 7232, 8755, 6127, 7136, 8011, 8962, 2971, 7023, 1744], function () {
      return e((e.s = 78467));
    }),
      (_N_E = e.O()));
  },
]);
