'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5166],
  {
    6486: function (e, t, r) {
      r.d(t, {
        Ey: function () {
          return o;
        },
        GD: function () {
          return d;
        },
        IJ: function () {
          return S;
        },
        Ip: function () {
          return I;
        },
        Lk: function () {
          return N;
        },
        N8: function () {
          return v;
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
          return i;
        },
        c0: function () {
          return u;
        },
        cO: function () {
          return f;
        },
        eU: function () {
          return s;
        },
        ek: function () {
          return x;
        },
        iL: function () {
          return p;
        },
        i_: function () {
          return y;
        },
        me: function () {
          return l;
        },
        nA: function () {
          return g;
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
      var a = r(66508);
      let i = () => (0, a.Z)({ url: '/api/user/info', method: 'get' }),
        n = (e, t, r) =>
          (0, a.Z)({ url: '/api/otp/send', method: 'post', data: { type: e, phone: t, country_code: r } }),
        o = () => (0, a.Z)({ url: '/api/banner/list', method: 'get' }),
        s = (e, t, r, i, n) =>
          (0, a.Z)({
            url: '/api/auth/login',
            method: 'post',
            data: { type: e, account: t, password: r, otp: i, country_code: n },
          }),
        l = (e, t, r, i, n, o) =>
          (0, a.Z)({
            url: '/api/auth/register',
            method: 'post',
            data: { username: e, phone: t, realname: r, password: i, referral: n, country_code: o },
          }),
        u = (e, t, r, i) =>
          (0, a.Z)({
            url: '/api/auth/reset-password',
            method: 'post',
            data: { phone: e, password: t, otp: r, country_code: i },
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
          let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : '';
          return (0, a.Z)({
            url: '/api/wallet/create-deposit-order',
            method: 'post',
            data: { payment_gateway_id: e, amount: t, return_url: r, bank_code: i },
          });
        },
        v = (e, t) => (0, a.Z)({ url: '/api/wallet/deposit-orders', method: 'get', params: { page: e, limit: t } }),
        x = (e) => (0, a.Z)({ url: '/api/wallet/deposit-order-detail', method: 'get', params: { order_no: e } }),
        b = (e) =>
          (0, a.Z)({ url: '/api/wallet/bank-accounts', method: 'get', params: e ? { payment_gateway_id: e } : void 0 }),
        w = (e) => (0, a.Z)({ url: '/api/wallet/save-bank-account', method: 'post', data: e }),
        y = (e) => (0, a.Z)({ url: '/api/wallet/delete-bank-account', method: 'post', data: { id: e } }),
        Z = (e) => (0, a.Z)({ url: '/api/wallet/create-withdraw-order', method: 'post', data: e }),
        j = (e, t) => (0, a.Z)({ url: '/api/wallet/withdraw-orders', method: 'get', params: { page: e, limit: t } }),
        N = (e) => (0, a.Z)({ url: '/api/game/tables', method: 'get', params: { type: e } }),
        k = (e) => (0, a.Z)({ url: '/api/game/user-bets', method: 'get', params: e }),
        S = function (e) {
          let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
          return (0, a.Z)({ url: '/api/game/rounds/past', method: 'get', params: { tableId: e, limit: t, page: r } });
        },
        C = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100;
          return (0, a.Z)({ url: '/api/announcement/list', method: 'get', params: { page: e, limit: t } });
        },
        E = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 50;
          return (0, a.Z)({ url: '/api/terms/list', method: 'get', params: { page: e, limit: t } });
        },
        I = () => (0, a.Z)({ url: '/api/customer-service/list', method: 'get' });
    },
    32197: function (e, t, r) {
      r.d(t, {
        Z: function () {
          return n;
        },
      });
      var a = r(57437),
        i = r(78962);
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
                (0, a.jsx)(i.iF, {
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
    64818: function (e, t, r) {
      var a = r(57437),
        i = r(63215),
        n = r(34446),
        o = r(42186),
        s = r(2265);
      let l = { visible: { opacity: 1 }, hidden: { opacity: 0 } },
        u = {
          hidden: { opacity: 0, scale: 0 },
          visible: { opacity: 1, scale: 1, transition: { type: 'Inertia' } },
          exit: { opacity: 0, scale: 0 },
        };
      t.Z = (e) => {
        let { ...t } = e,
          { title: r, onClose: d, children: c, disableCloseIcon: m, disableBackdropClose: p, className: h } = t,
          [g, f] = (0, s.useState)(t.show);
        return (
          (0, s.useEffect)(() => {
            f(t.show);
          }, [t.show]),
          (0, a.jsx)(n.M, {
            mode: 'wait',
            onExitComplete: d,
            children:
              g &&
              (0, a.jsx)(o.E.div, {
                className:
                  'fixed z-[999] top-0 left-0 w-[100vw] h-[100dvh] bg-black/70 backdrop-blur-sm flex justify-center items-center disable-body-scroll',
                variants: l,
                initial: 'hidden',
                animate: 'visible',
                exit: 'hidden',
                onClick: () => !p && f(!1),
                children: (0, a.jsxs)(o.E.div, {
                  className: (0, i.cn)(
                    'relative bg-[#2a2a2a] border border-white/10 rounded-lg flex-col justify-start items-center inline-flex',
                    h,
                  ),
                  variants: u,
                  initial: 'hidden',
                  animate: 'visible',
                  exit: 'hidden',
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    r &&
                      (0, a.jsx)('div', {
                        className: 'flex-auto text-center text-white text-xl font-medium py-2 px-4',
                        children: r,
                      }),
                    (0, a.jsx)('div', { className: 'w-full', children: c }),
                    !m &&
                      (0, a.jsx)('div', {
                        className: 'absolute p-4 right-1 top-1 cursor-pointer',
                        children: (0, a.jsx)('img', {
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
    41819: function (e, t, r) {
      var a = r(57437),
        i = r(63215),
        n = r(34446),
        o = r(42186),
        s = r(2265);
      let l = { visible: { opacity: 1 }, hidden: { opacity: 0 } },
        u = {
          hidden: { opacity: 0, y: 500 },
          visible: { opacity: 1, y: 0, transition: { type: 'Inertia' } },
          exit: { opacity: 0, y: 500 },
        };
      t.Z = (e) => {
        let { ...t } = e,
          { title: r, onClose: d, children: c, disableCloseIcon: m, disableBackdropClose: p, className: h } = t,
          [g, f] = (0, s.useState)(t.show);
        return (
          (0, s.useEffect)(() => {
            f(t.show);
          }, [t.show]),
          (0, a.jsx)(n.M, {
            mode: 'wait',
            onExitComplete: d,
            children:
              g &&
              (0, a.jsx)(o.E.div, {
                className:
                  'fixed z-[999] top-0 left-0 right-0 bottom-0 w-full h-full bg-black/70 backdrop-blur-sm disable-body-scroll',
                variants: l,
                initial: 'hidden',
                animate: 'visible',
                exit: 'hidden',
                onClick: () => !p && f(!1),
                children: (0, a.jsxs)(o.E.div, {
                  className: (0, i.cn)(
                    'absolute z-[1000] left-0 bottom-0 w-full max-h-[90dvh] bg-[#2a2a2a] border border-white/10 rounded-t-lg rounded-tr-2xl flex-col justify-start items-center inline-flex overflow-hidden',
                    h,
                  ),
                  variants: u,
                  initial: 'hidden',
                  animate: 'visible',
                  exit: 'hidden',
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    r &&
                      (0, a.jsx)('div', {
                        className: 'flex-auto text-center text-[#291505] text-lg font-medium leading-7 py-4 px-4',
                        children: r,
                      }),
                    (0, a.jsx)('div', { className: 'w-full', children: c }),
                    !m &&
                      (0, a.jsx)('div', {
                        className: 'absolute p-4 right-1 top-1 cursor-pointer',
                        children: (0, a.jsx)('img', {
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
    43216: function (e, t, r) {
      r.d(t, {
        A: function () {
          return c;
        },
      });
      var a = r(57437),
        i = r(30690),
        n = r(92940),
        o = r(71935),
        s = r(96592);
      let l = { icon: (0, a.jsx)(i.Z, { className: 'w-[1.125rem]' }), duration: 2500 },
        u = { icon: (0, a.jsx)(n.Z, { className: 'w-[1.125rem] text-green-400' }), duration: 2500 },
        d = { icon: (0, a.jsx)(o.Z, { className: 'w-[1.125rem] text-red-500' }), duration: 3500 },
        c = Object.assign(s.ZP, {
          info: (e, t) => c(e, { ...t, ...l }),
          success: (e, t) => c(e, { ...t, ...u }),
          error: (e, t) => c(e, { ...t, ...d }),
        });
    },
    68434: function (e, t, r) {
      r.d(t, {
        LP: function () {
          return n;
        },
        gy: function () {
          return s;
        },
        o4: function () {
          return o;
        },
      });
      let a = 'AccessToken',
        i = '';
      function n() {
        return i || sessionStorage.getItem(a) || localStorage.getItem(a);
      }
      function o(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return ((i = e), t) ? localStorage.setItem(a, e) : sessionStorage.setItem(a, e);
      }
      function s() {
        ((i = ''), sessionStorage.removeItem(a), localStorage.removeItem(a));
      }
    },
    5217: function (e, t, r) {
      r.d(t, {
        uf: function () {
          return i;
        },
        xG: function () {
          return n;
        },
      });
      var a = r(5626);
      (a.Z.registerLanguage({
        languageTag: 'vi-VN',
        delimiters: { thousands: '.', decimal: ',' },
        abbreviations: { thousand: 'k', million: 'm', billion: 'b', trillion: 't' },
        ordinal: () => '.',
        currency: { symbol: '', position: 'postfix', code: 'VND' },
        formats: {
          fourDigits: { totalLength: 4, spaceSeparated: !1, average: !1 },
          fullWithTwoDecimals: { output: 'currency', mantissa: 2, spaceSeparated: !0, thousandSeparated: !0 },
          fullWithTwoDecimalsNoCurrency: { mantissa: 2, thousandSeparated: !0 },
          fullWithNoDecimals: { output: 'currency', spaceSeparated: !0, thousandSeparated: !0, mantissa: 0 },
        },
      }),
        a.Z.setLanguage('vi-VN'));
      let i = (e) => (0, a.Z)(e || 0).format({ thousandSeparated: !0 }),
        n = function (e) {
          arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return e
            ? (0, a.Z)(Number(e) || 0).formatCurrency({
                mantissa: 0,
                optionalMantissa: t,
                trimMantissa: t,
                thousandSeparated: !0,
                currencySymbol: 'S',
                currencyPosition: 'postfix',
                spaceSeparatedCurrency: !0,
              })
            : 0;
        };
    },
    66508: function (e, t, r) {
      var a = r(38472),
        i = r(68434),
        n = r(43216);
      let o = a.Z.create({ baseURL: window.__APP_CONFIG__.API_URL, timeout: 3e4 });
      (o.interceptors.request.use(
        (e) => {
          let t = (0, i.LP)();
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
            var t, r, a, o, s, l, u, d;
            return (
              (null === (t = e.response) || void 0 === t ? void 0 : t.status) === 429
                ? n.A.error('Too many request.')
                : (null === (a = e.response) || void 0 === a
                    ? void 0
                    : null === (r = a.config) || void 0 === r
                      ? void 0
                      : r.disableToast) !== !0 &&
                  n.A.error(
                    (null === (d = e.response) || void 0 === d
                      ? void 0
                      : null === (u = d.data) || void 0 === u
                        ? void 0
                        : u.msg) || e.message,
                  ),
              (null === (o = e.response) || void 0 === o ? void 0 : o.status) === 401 && (0, i.gy)(),
              Promise.reject(
                (null === (l = e.response) || void 0 === l
                  ? void 0
                  : null === (s = l.data) || void 0 === s
                    ? void 0
                    : s.msg) || e.message,
              )
            );
          },
        ),
        (t.Z = o));
    },
    63215: function (e, t, r) {
      r.d(t, {
        cn: function () {
          return n;
        },
      });
      var a = r(44839),
        i = r(96164);
      function n() {
        for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
        return (0, i.m6)((0, a.W)(t));
      }
    },
  },
]);
