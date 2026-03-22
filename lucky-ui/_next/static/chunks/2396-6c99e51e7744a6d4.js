'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2396],
  {
    6486: function (e, t, i) {
      i.d(t, {
        Ey: function () {
          return a;
        },
        GD: function () {
          return d;
        },
        IJ: function () {
          return C;
        },
        Ip: function () {
          return _;
        },
        Lk: function () {
          return Z;
        },
        N8: function () {
          return g;
        },
        QE: function () {
          return s;
        },
        T7: function () {
          return w;
        },
        UY: function () {
          return j;
        },
        Y5: function () {
          return N;
        },
        _G: function () {
          return p;
        },
        a4: function () {
          return y;
        },
        b9: function () {
          return m;
        },
        bG: function () {
          return n;
        },
        c0: function () {
          return c;
        },
        cO: function () {
          return f;
        },
        eU: function () {
          return l;
        },
        ek: function () {
          return v;
        },
        iL: function () {
          return h;
        },
        i_: function () {
          return b;
        },
        me: function () {
          return o;
        },
        nA: function () {
          return x;
        },
        qm: function () {
          return S;
        },
        rX: function () {
          return u;
        },
        xK: function () {
          return k;
        },
        y_: function () {
          return I;
        },
      });
      var r = i(66508);
      let n = () => (0, r.Z)({ url: '/api/user/info', method: 'get' }),
        s = (e, t, i) =>
          (0, r.Z)({ url: '/api/otp/send', method: 'post', data: { type: e, phone: t, country_code: i } }),
        a = () => (0, r.Z)({ url: '/api/banner/list', method: 'get' }),
        l = (e, t, i, n, s) =>
          (0, r.Z)({
            url: '/api/auth/login',
            method: 'post',
            data: { type: e, account: t, password: i, otp: n, country_code: s },
          }),
        o = (e, t, i, n, s, a) =>
          (0, r.Z)({
            url: '/api/auth/register',
            method: 'post',
            data: { username: e, phone: t, realname: i, password: n, referral: s, country_code: a },
          }),
        c = (e, t, i, n) =>
          (0, r.Z)({
            url: '/api/auth/reset-password',
            method: 'post',
            data: { phone: e, password: t, otp: i, country_code: n },
          }),
        d = (e, t) =>
          (0, r.Z)({
            url: '/api/user/change-login-password',
            method: 'post',
            data: { old_password: e, new_password: t },
          }),
        m = (e, t) =>
          (0, r.Z)({
            url: '/api/user/change-transaction-password',
            method: 'post',
            data: { old_password: e, new_password: t },
          }),
        u = () => (0, r.Z)({ url: '/api/user/has-transaction-password', method: 'get' }),
        h = () => (0, r.Z)({ url: '/api/wallet/info', method: 'get' }),
        p = (e, t) => (0, r.Z)({ url: '/api/wallet/logs', method: 'get', params: { page: e, limit: t } }),
        x = () => (0, r.Z)({ url: '/api/wallet/payment-gateway', method: 'get' }),
        f = function (e, t, i) {
          let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : '';
          return (0, r.Z)({
            url: '/api/wallet/create-deposit-order',
            method: 'post',
            data: { payment_gateway_id: e, amount: t, return_url: i, bank_code: n },
          });
        },
        g = (e, t) => (0, r.Z)({ url: '/api/wallet/deposit-orders', method: 'get', params: { page: e, limit: t } }),
        v = (e) => (0, r.Z)({ url: '/api/wallet/deposit-order-detail', method: 'get', params: { order_no: e } }),
        w = (e) =>
          (0, r.Z)({ url: '/api/wallet/bank-accounts', method: 'get', params: e ? { payment_gateway_id: e } : void 0 }),
        j = (e) => (0, r.Z)({ url: '/api/wallet/save-bank-account', method: 'post', data: e }),
        b = (e) => (0, r.Z)({ url: '/api/wallet/delete-bank-account', method: 'post', data: { id: e } }),
        y = (e) => (0, r.Z)({ url: '/api/wallet/create-withdraw-order', method: 'post', data: e }),
        N = (e, t) => (0, r.Z)({ url: '/api/wallet/withdraw-orders', method: 'get', params: { page: e, limit: t } }),
        Z = (e) => (0, r.Z)({ url: '/api/game/tables', method: 'get', params: { type: e } }),
        k = (e) => (0, r.Z)({ url: '/api/game/user-bets', method: 'get', params: e }),
        C = function (e) {
          let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
          return (0, r.Z)({ url: '/api/game/rounds/past', method: 'get', params: { tableId: e, limit: t, page: i } });
        },
        S = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100;
          return (0, r.Z)({ url: '/api/announcement/list', method: 'get', params: { page: e, limit: t } });
        },
        I = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 50;
          return (0, r.Z)({ url: '/api/terms/list', method: 'get', params: { page: e, limit: t } });
        },
        _ = () => (0, r.Z)({ url: '/api/customer-service/list', method: 'get' });
    },
    20734: function (e, t, i) {
      i.d(t, {
        Z: function () {
          return l;
        },
      });
      var r = i(57437),
        n = i(2265),
        s = i(6486),
        a = i(37548);
      function l() {
        let [e, t] = (0, n.useState)(null),
          [i, l] = (0, n.useState)(!1);
        (0, n.useEffect)(() => {
          o();
        }, []);
        let o = async () => {
          let { data: e } = await (0, s.qm)();
          e && e.list && t(e.list[0]);
        };
        return (
          e &&
          (0, r.jsxs)(r.Fragment, {
            children: [
              (0, r.jsx)('div', {
                className: 'w-screen flex justify-center items-center bg-announcement cursor-pointer',
                onClick: () => l(!0),
                children: (0, r.jsxs)('div', {
                  className:
                    'w-[58.125rem] h-6 flex justify-center items-center gap-2 overflow-hidden md:w-full md:px-4',
                  children: [
                    (0, r.jsx)('img', { src: '/images/ico-announcement.svg', className: 'w-2.5 flex-shrink-0' }),
                    (0, r.jsx)('div', {
                      className: 'font-outfit text-[#877b51] text-[0.625rem] font-medium overflow-hidden',
                      children: (0, r.jsx)('div', {
                        className: 'animate-marquee whitespace-nowrap',
                        children: e.title,
                      }),
                    }),
                  ],
                }),
              }),
              (0, r.jsx)(a.Z, { show: i, onClose: () => l(!1) }),
            ],
          })
        );
      }
    },
    37548: function (e, t, i) {
      i.d(t, {
        Z: function () {
          return u;
        },
      });
      var r = i(57437),
        n = i(2265),
        s = i(41819),
        a = i(64818),
        l = i(6486),
        o = i(65563),
        c = i(64673),
        d = i(55153),
        m = i(42421);
      function u(e) {
        let { show: t, onClose: i } = e;
        return (0, o.Z)('(max-width: 47.9375rem)')
          ? (0, r.jsx)(
              s.Z,
              {
                show: t,
                onClose: i,
                disableCloseIcon: !0,
                className: 'w-full',
                children: (0, r.jsx)(h, { show: t, onClose: i }),
              },
              'popup',
            )
          : (0, r.jsx)(
              a.Z,
              {
                show: t,
                onClose: i,
                disableCloseIcon: !0,
                className: 'w-[56rem]',
                children: (0, r.jsx)(h, { show: t, onClose: i }),
              },
              'modal',
            );
      }
      let h = (e) => {
        let { show: t, onClose: i } = e,
          s = (0, d.T_)(),
          a = (0, o.Z)('(max-width: 47.9375rem)'),
          [u, h] = (0, n.useState)([]),
          [p, x] = (0, n.useState)(null),
          [f, g] = (0, n.useState)(!1),
          [v, w] = (0, n.useState)(null);
        (0, n.useEffect)(() => {
          t && j();
        }, [t]);
        let j = async () => {
            g(!0);
            try {
              let { data: e } = await (0, l.qm)();
              e && e.list && (h(e.list), x(e.list[0]));
            } finally {
              g(!1);
            }
          },
          b = (e) => new Date(e).toLocaleString(),
          y = (e) => {
            (x(e), a && w(v === e.id ? null : e.id));
          };
        return (0, r.jsxs)('div', {
          className: 'w-full relative ring-1 ring-border ring-inset h-full flex flex-col md:pb-4 md:bg-[#17130D]',
          children: [
            (0, r.jsx)('img', {
              src: '/images/modal-header.png',
              draggable: !1,
              className: 'w-full absolute left-0 -top-1 md:h-[4.5rem]',
            }),
            (0, r.jsxs)('div', {
              className:
                'relative pt-[1.65rem] flex justify-center items-center gap-[0.375rem] space-x-10 md:space-x-4 md:pt-[1rem]',
              children: [
                (0, r.jsx)('img', {
                  src: '/images/game-header-line-left.svg',
                  className: 'flex-1 max-w-[4rem] md:w-[3rem]',
                }),
                (0, r.jsx)('div', {
                  className:
                    'text-[1.25rem] font-bold italic px-1 font-montserrat gradient-text-tr uppercase md:text-base',
                  children: s('home.announcement.title'),
                }),
                (0, r.jsx)('img', {
                  src: '/images/game-header-line-right.svg',
                  className: 'flex-1 max-w-[4rem] md:w-[3rem]',
                }),
              ],
            }),
            (0, r.jsx)('div', { className: 'h-5 md:h-3' }),
            (0, r.jsxs)('div', {
              className: 'relative flex-1 self-stretch flex p-4 bg-[#17130D] overflow-visible md:flex-col md:p-2',
              children: [
                !a &&
                  (0, r.jsx)('div', {
                    className: 'w-64 self-stretch overflow-y-auto px-4 relative rounded-sm scrollbar-hide',
                    children: (0, r.jsx)('div', {
                      className: 'bg-[#2F261D] self-stretch h-full',
                      children: f
                        ? (0, r.jsx)('div', {
                            className: 'w-full flex items-center justify-center min-h-full py-32',
                            children: (0, r.jsx)(c.c, { size: 'sm' }),
                          })
                        : 0 === u.length
                          ? (0, r.jsx)('div', {
                              className: 'flex items-center justify-center h-full text-primary',
                              children: s('common.noData'),
                            })
                          : u.map((e) =>
                              (0, r.jsxs)(
                                'div',
                                {
                                  onClick: () => y(e),
                                  className:
                                    'relative p-4 bg-[#2F261D] cursor-pointer ring-[1px] ring-inset transition-colors '.concat(
                                      (null == p ? void 0 : p.id) === e.id ? 'ring-primary/70' : 'ring-transparent',
                                    ),
                                  children: [
                                    (0, r.jsx)('div', {
                                      className: 'text-sm font-medium text-primary line-clamp-2',
                                      children: e.title,
                                    }),
                                    (null == p ? void 0 : p.id) === e.id &&
                                      (0, r.jsx)('img', {
                                        src: '/images/ico-announcement-next.png',
                                        className: 'w-[2.3rem] absolute -right-[1rem] top-1/2 -translate-y-1/2 z-10',
                                      }),
                                  ],
                                },
                                e.id,
                              ),
                            ),
                    }),
                  }),
                a &&
                  (0, r.jsx)('div', {
                    className: 'w-full overflow-y-auto min-h-[30dvh] max-h-[80dvh]',
                    children: (0, r.jsx)('div', {
                      className: 'bg-[#2F261D] self-stretch rounded overflow-hidden',
                      children: f
                        ? (0, r.jsx)('div', {
                            className: 'w-full flex items-center justify-center min-h-[10rem]',
                            children: (0, r.jsx)(c.c, { size: 'sm' }),
                          })
                        : 0 === u.length
                          ? (0, r.jsx)('div', {
                              className: 'flex items-center justify-center min-h-[10rem] text-primary',
                              children: s('common.noData'),
                            })
                          : u.map((e) =>
                              (0, r.jsxs)(
                                'div',
                                {
                                  className: 'border-b border-white/5',
                                  children: [
                                    (0, r.jsxs)('div', {
                                      onClick: () => y(e),
                                      className:
                                        'relative p-3 bg-[#2F261D] cursor-pointer flex items-center justify-between '.concat(
                                          v === e.id ? 'ring-1 ring-primary/70 ring-inset' : '',
                                        ),
                                      children: [
                                        (0, r.jsx)('div', {
                                          className: 'text-xs font-medium text-primary flex-1 pr-2',
                                          children: e.title,
                                        }),
                                        (0, r.jsx)(m.Z, {
                                          className: 'w-4 h-4 text-primary transition-transform duration-300 '.concat(
                                            v === e.id ? 'rotate-180' : '',
                                          ),
                                        }),
                                      ],
                                    }),
                                    (0, r.jsx)('div', {
                                      className: 'overflow-hidden transition-all duration-300 ease-in-out '.concat(
                                        v === e.id ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0',
                                      ),
                                      children: (0, r.jsxs)('div', {
                                        className: 'p-3 bg-[#17130D]',
                                        children: [
                                          (0, r.jsx)('h2', {
                                            className: 'text-base font-bold text-primary mb-2',
                                            children: e.title,
                                          }),
                                          (0, r.jsx)('div', {
                                            className: 'text-xs text-primary mb-3',
                                            children: b(e.created_at),
                                          }),
                                          (0, r.jsx)('div', {
                                            className: 'prose prose-invert max-w-none text-primary text-xs',
                                            dangerouslySetInnerHTML: { __html: e.content },
                                          }),
                                        ],
                                      }),
                                    }),
                                  ],
                                },
                                e.id,
                              ),
                            ),
                    }),
                  }),
                !a &&
                  (0, r.jsx)('div', {
                    className: 'flex-1 overflow-y-auto px-6',
                    children:
                      p &&
                      (0, r.jsxs)('div', {
                        children: [
                          (0, r.jsx)('h2', { className: 'text-2xl font-bold text-primary mb-2', children: p.title }),
                          (0, r.jsx)('div', { className: 'text-sm text-primary mb-6', children: b(p.created_at) }),
                          (0, r.jsx)('div', {
                            className: 'prose prose-invert max-w-none text-primary',
                            dangerouslySetInnerHTML: { __html: p.content },
                          }),
                        ],
                      }),
                  }),
              ],
            }),
          ],
        });
      };
    },
    64818: function (e, t, i) {
      var r = i(57437),
        n = i(63215),
        s = i(34446),
        a = i(42186),
        l = i(2265);
      let o = { visible: { opacity: 1 }, hidden: { opacity: 0 } },
        c = {
          hidden: { opacity: 0, scale: 0 },
          visible: { opacity: 1, scale: 1, transition: { type: 'Inertia' } },
          exit: { opacity: 0, scale: 0 },
        };
      t.Z = (e) => {
        let { ...t } = e,
          { title: i, onClose: d, children: m, disableCloseIcon: u, disableBackdropClose: h, className: p } = t,
          [x, f] = (0, l.useState)(t.show);
        return (
          (0, l.useEffect)(() => {
            f(t.show);
          }, [t.show]),
          (0, r.jsx)(s.M, {
            mode: 'wait',
            onExitComplete: d,
            children:
              x &&
              (0, r.jsx)(a.E.div, {
                className:
                  'fixed z-[999] top-0 left-0 w-[100vw] h-[100dvh] bg-black/70 backdrop-blur-sm flex justify-center items-center disable-body-scroll',
                variants: o,
                initial: 'hidden',
                animate: 'visible',
                exit: 'hidden',
                onClick: () => !h && f(!1),
                children: (0, r.jsxs)(a.E.div, {
                  className: (0, n.cn)(
                    'relative bg-[#2a2a2a] border border-white/10 rounded-lg flex-col justify-start items-center inline-flex',
                    p,
                  ),
                  variants: c,
                  initial: 'hidden',
                  animate: 'visible',
                  exit: 'hidden',
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    i &&
                      (0, r.jsx)('div', {
                        className: 'flex-auto text-center text-white text-xl font-medium py-2 px-4',
                        children: i,
                      }),
                    (0, r.jsx)('div', { className: 'w-full', children: m }),
                    !u &&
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
    41819: function (e, t, i) {
      var r = i(57437),
        n = i(63215),
        s = i(34446),
        a = i(42186),
        l = i(2265);
      let o = { visible: { opacity: 1 }, hidden: { opacity: 0 } },
        c = {
          hidden: { opacity: 0, y: 500 },
          visible: { opacity: 1, y: 0, transition: { type: 'Inertia' } },
          exit: { opacity: 0, y: 500 },
        };
      t.Z = (e) => {
        let { ...t } = e,
          { title: i, onClose: d, children: m, disableCloseIcon: u, disableBackdropClose: h, className: p } = t,
          [x, f] = (0, l.useState)(t.show);
        return (
          (0, l.useEffect)(() => {
            f(t.show);
          }, [t.show]),
          (0, r.jsx)(s.M, {
            mode: 'wait',
            onExitComplete: d,
            children:
              x &&
              (0, r.jsx)(a.E.div, {
                className:
                  'fixed z-[999] top-0 left-0 right-0 bottom-0 w-full h-full bg-black/70 backdrop-blur-sm disable-body-scroll',
                variants: o,
                initial: 'hidden',
                animate: 'visible',
                exit: 'hidden',
                onClick: () => !h && f(!1),
                children: (0, r.jsxs)(a.E.div, {
                  className: (0, n.cn)(
                    'absolute z-[1000] left-0 bottom-0 w-full max-h-[90dvh] bg-[#2a2a2a] border border-white/10 rounded-t-lg rounded-tr-2xl flex-col justify-start items-center inline-flex overflow-hidden',
                    p,
                  ),
                  variants: c,
                  initial: 'hidden',
                  animate: 'visible',
                  exit: 'hidden',
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    i &&
                      (0, r.jsx)('div', {
                        className: 'flex-auto text-center text-[#291505] text-lg font-medium leading-7 py-4 px-4',
                        children: i,
                      }),
                    (0, r.jsx)('div', { className: 'w-full', children: m }),
                    !u &&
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
    43216: function (e, t, i) {
      i.d(t, {
        A: function () {
          return m;
        },
      });
      var r = i(57437),
        n = i(30690),
        s = i(92940),
        a = i(71935),
        l = i(96592);
      let o = { icon: (0, r.jsx)(n.Z, { className: 'w-[1.125rem]' }), duration: 2500 },
        c = { icon: (0, r.jsx)(s.Z, { className: 'w-[1.125rem] text-green-400' }), duration: 2500 },
        d = { icon: (0, r.jsx)(a.Z, { className: 'w-[1.125rem] text-red-500' }), duration: 3500 },
        m = Object.assign(l.ZP, {
          info: (e, t) => m(e, { ...t, ...o }),
          success: (e, t) => m(e, { ...t, ...c }),
          error: (e, t) => m(e, { ...t, ...d }),
        });
    },
    70136: function (e, t, i) {
      i.d(t, {
        q: function () {
          return r;
        },
      });
      let r = (0, i(10903).U)()(() => ({ hideMenu: !1 }));
    },
    68434: function (e, t, i) {
      i.d(t, {
        LP: function () {
          return s;
        },
        gy: function () {
          return l;
        },
        o4: function () {
          return a;
        },
      });
      let r = 'AccessToken',
        n = '';
      function s() {
        return n || sessionStorage.getItem(r) || localStorage.getItem(r);
      }
      function a(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return ((n = e), t) ? localStorage.setItem(r, e) : sessionStorage.setItem(r, e);
      }
      function l() {
        ((n = ''), sessionStorage.removeItem(r), localStorage.removeItem(r));
      }
    },
    66508: function (e, t, i) {
      var r = i(38472),
        n = i(68434),
        s = i(43216);
      let a = r.Z.create({ baseURL: window.__APP_CONFIG__.API_URL, timeout: 3e4 });
      (a.interceptors.request.use(
        (e) => {
          let t = (0, n.LP)();
          t && (e.headers.Authorization = 'Bearer '.concat(t));
          let i = localStorage.getItem('locale') || 'vi-VN';
          return ((e.headers.lang = i), e);
        },
        (e) => Promise.reject(e),
      ),
        a.interceptors.response.use(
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
            var t, i, r, a, l, o, c, d;
            return (
              (null === (t = e.response) || void 0 === t ? void 0 : t.status) === 429
                ? s.A.error('Too many request.')
                : (null === (r = e.response) || void 0 === r
                    ? void 0
                    : null === (i = r.config) || void 0 === i
                      ? void 0
                      : i.disableToast) !== !0 &&
                  s.A.error(
                    (null === (d = e.response) || void 0 === d
                      ? void 0
                      : null === (c = d.data) || void 0 === c
                        ? void 0
                        : c.msg) || e.message,
                  ),
              (null === (a = e.response) || void 0 === a ? void 0 : a.status) === 401 && (0, n.gy)(),
              Promise.reject(
                (null === (o = e.response) || void 0 === o
                  ? void 0
                  : null === (l = o.data) || void 0 === l
                    ? void 0
                    : l.msg) || e.message,
              )
            );
          },
        ),
        (t.Z = a));
    },
    63215: function (e, t, i) {
      i.d(t, {
        cn: function () {
          return s;
        },
      });
      var r = i(44839),
        n = i(96164);
      function s() {
        for (var e = arguments.length, t = Array(e), i = 0; i < e; i++) t[i] = arguments[i];
        return (0, n.m6)((0, r.W)(t));
      }
    },
  },
]);
