(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [8589],
  {
    73689: function (e, t, s) {
      Promise.resolve().then(s.bind(s, 7811));
    },
    7811: function (e, t, s) {
      'use strict';
      (s.r(t),
        s.d(t, {
          default: function () {
            return z;
          },
        }));
      var a = s(57437),
        r = s(2265),
        n = s(16463),
        l = s(64673),
        i = s(98901),
        c = s(55448),
        d = s(73010),
        o = s(98755),
        m = s(66429),
        x = s(47606),
        u = s(6486),
        p = s(56935),
        h = s(22468),
        f = s(29056),
        g = s(78030);
      let y = (0, g.Z)('arrow-down-left', [
          ['path', { d: 'M17 7 7 17', key: '15tmo1' }],
          ['path', { d: 'M17 17H7V7', key: '1org7z' }],
        ]),
        j = (0, g.Z)('external-link', [
          ['path', { d: 'M15 3h6v6', key: '1q9fwt' }],
          ['path', { d: 'M10 14 21 3', key: 'gplh6r' }],
          ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6', key: 'a6xqqp' }],
        ]);
      var v = s(5217),
        w = s(55153),
        N = s(32197),
        b = s(43216),
        S = s(41819),
        k = s(64818),
        _ = s(65563);
      let A = (e) => {
        let { ...t } = e,
          { onClose: s, paymentUrl: r, loading: n } = t,
          i = (0, w.T_)();
        return (0, a.jsxs)('div', {
          className: 'w-full p-6 md:p-4',
          children: [
            (0, a.jsx)('h2', {
              className: 'text-xl font-bold mb-6 gradient-text-t md:mb-4',
              children: i('deposit.title'),
            }),
            (0, a.jsx)('div', {
              className: 'flex flex-col items-center gap-4 py-8 mb-6',
              children:
                n &&
                (0, a.jsx)('div', {
                  className: 'flex items-center gap-3',
                  children: (0, a.jsx)(l.c, { className: 'text-white' }),
                }),
            }),
            (0, a.jsxs)('div', {
              className: 'flex gap-3 md:pb-8',
              children: [
                (0, a.jsx)(o.A, {
                  variant: 'light',
                  onPress: s,
                  className: 'flex-1 bg-white/5',
                  children: i('common.cancel'),
                }),
                (0, a.jsxs)(o.A, {
                  onPress: () => {
                    window.open(r, '_blank');
                  },
                  className: 'flex-1 bg-btn-gradient text-primary',
                  children: [
                    (0, a.jsx)('span', { children: i('deposit.goPayment') }),
                    (0, a.jsx)(j, { className: 'w-4 h-4' }),
                  ],
                }),
              ],
            }),
          ],
        });
      };
      var P = (e) => {
        let { ...t } = e,
          { show: s, onClose: r } = t;
        return (0, _.Z)('(max-width: 47.9375rem)')
          ? (0, a.jsx)(S.Z, { show: s, onClose: r, className: 'w-full', children: (0, a.jsx)(A, { ...t }) }, 'popup')
          : (0, a.jsx)(
              k.Z,
              { show: s, onClose: r, className: 'w-[31.5rem]', children: (0, a.jsx)(A, { ...t }) },
              'modal',
            );
      };
      function z() {
        (0, n.useRouter)();
        let e = (0, w.T_)(),
          [t, s] = (0, r.useState)([]),
          [g, S] = (0, r.useState)(''),
          [k, _] = (0, r.useState)(''),
          [A, z] = (0, r.useState)(''),
          [C, E] = (0, r.useState)(!0),
          [I, M] = (0, r.useState)(!1),
          [Z, L] = (0, r.useState)([]),
          [T, q] = (0, r.useState)(!0),
          [G, F] = (0, r.useState)(1),
          [H, O] = (0, r.useState)(0),
          R = (0, r.useRef)(null),
          [U, D] = (0, r.useState)(!1),
          [V, W] = (0, r.useState)(''),
          [Y, $] = (0, r.useState)(!0);
        ((0, r.useEffect)(() => {
          B();
        }, []),
          (0, r.useEffect)(() => {
            J(G);
          }, [G]),
          (0, r.useEffect)(
            () => () => {
              R.current && clearInterval(R.current);
            },
            [],
          ),
          (0, r.useEffect)(
            () => (
              K(),
              () => {
                R.current && clearInterval(R.current);
              }
            ),
            [Z],
          ));
        let B = async () => {
            try {
              let { data: e } = await (0, u.nA)();
              (s(e), e.length > 0 && S(e[0].id.toString()));
            } finally {
              E(!1);
            }
          },
          J = async (e) => {
            q(!0);
            try {
              let { data: t } = await (0, u.N8)(e, 6);
              (L(t.list || []), O(t.total || 0));
            } finally {
              q(!1);
            }
          },
          K = () => {
            if (
              (R.current && (clearInterval(R.current), (R.current = null)), Z.length > 0 && 'pending' === Z[0].status)
            ) {
              let t = Z[0];
              R.current = setInterval(async () => {
                try {
                  let { data: s } = await (0, u.ek)(t.order_no);
                  'pending' !== s.status &&
                    (await J(G),
                    'success' === s.status && (b.A.success(e('deposit.depositSuccessfully')), D(!1), $(!0)),
                    R.current && (clearInterval(R.current), (R.current = null)));
                } catch (e) {
                  console.error('Failed to fetch deposit order detail:', e);
                }
              }, 3e3);
            }
          },
          Q = (e) => {
            (W(e),
              D(!0),
              $(!0),
              setTimeout(() => {
                window.open(e, '_blank') || console.log('Automatic popup blocked, user needs to click manually');
              }, 1200));
          },
          X = (e) => {
            z(e.toString());
          },
          ee = async () => {
            if (!g || !A || 0 >= Number(A)) {
              alert(e('deposit.selectGatewayAndAmount'));
              return;
            }
            M(!0);
            try {
              let e = ''.concat(window.location.origin, '/deposit-success'),
                { data: t } = await (0, u.cO)(Number(g), Number(A), e, k);
              (J(1), F(1), Q(t.pay_url));
            } finally {
              M(!1);
            }
          },
          et = (e) =>
            ({ pending: 'warning', success: 'success', failed: 'danger', expired: 'default' })[e] || 'default',
          es = (e) => new Date(e).toLocaleString();
        return C
          ? (0, a.jsx)('div', {
              className: 'w-full flex justify-center items-center min-h-[25rem]',
              children: (0, a.jsx)(l.c, { size: 'sm' }),
            })
          : (0, a.jsxs)('div', {
              className: 'w-full max-w-5xl mx-auto py-8 px-4 space-y-8 md:py-4',
              children: [
                (0, a.jsx)(N.Z, {
                  title: e('deposit.title'),
                  children: (0, a.jsxs)('div', {
                    className: 'p-8 space-y-8 md:space-y-6 md:px-4',
                    children: [
                      (0, a.jsxs)('div', {
                        children: [
                          (0, a.jsx)('div', {
                            className: 'text-sm font-semibold mb-3 gradient-text-t',
                            children: e('deposit.selectPaymentGateway'),
                          }),
                          (0, a.jsx)('div', {
                            className: 'grid grid-cols-2 gap-4 md:grid-cols-1 md:gap-2',
                            children: t.map((e) =>
                              (0, a.jsx)(
                                i.w,
                                {
                                  isPressable: !0,
                                  onPress: () => {
                                    (S(e.id.toString()), _(''));
                                  },
                                  className: 'cursor-pointer transition-all text-primary '.concat(
                                    g === e.id.toString()
                                      ? 'border-1 bg-primary/10 rounded border-primary'
                                      : 'border-1 bg-primary/0 rounded border-primary/50 hover:border-primary/80',
                                  ),
                                  children: (0, a.jsx)(c.G, {
                                    className: 'p-4',
                                    children: (0, a.jsxs)('div', {
                                      className: 'flex items-center justify-between',
                                      children: [
                                        (0, a.jsxs)('div', {
                                          className: 'flex items-center gap-3',
                                          children: [
                                            (0, a.jsx)(p.Z, { className: 'w-5 h-5' }),
                                            (0, a.jsx)('span', { className: 'font-semibold', children: e.name }),
                                          ],
                                        }),
                                        g === e.id.toString() &&
                                          (0, a.jsx)('div', {
                                            className:
                                              'w-6 h-6 rounded-full bg-secondary flex items-center justify-center',
                                            children: (0, a.jsx)(h.Z, { className: 'w-4' }),
                                          }),
                                      ],
                                    }),
                                  }),
                                },
                                e.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                      (0, a.jsxs)('div', {
                        children: [
                          (0, a.jsx)('div', {
                            className: 'text-sm font-semibold mb-3 gradient-text-t',
                            children: e('deposit.depositAmount'),
                          }),
                          (0, a.jsx)(d.Y, {
                            type: 'text',
                            inputMode: 'decimal',
                            placeholder: e('deposit.amountPlaceholder'),
                            value: A,
                            onValueChange: (e) => {
                              ('' === e || /^\d*\.?\d*$/.test(e)) && z(e);
                            },
                            size: 'lg',
                            classNames: {
                              inputWrapper: 'bg-white/5 rounded-md',
                              input: '!text-primary placeholder:!text-primary/50',
                            },
                            startContent: (0, a.jsx)('div', {
                              className: 'pointer-events-none flex items-center px-2',
                              children: (0, a.jsx)('span', { className: 'text-primary/50 text-lg', children: 'S' }),
                            }),
                          }),
                          (0, a.jsx)('div', {
                            className: 'grid grid-cols-4 gap-2 mt-3',
                            children: [100, 500, 1e3, 2e3].map((e) =>
                              (0, a.jsx)(
                                o.A,
                                {
                                  variant: 'faded',
                                  color: A === e.toString() ? 'secondary' : 'default',
                                  size: 'sm',
                                  onPress: () => X(e),
                                  className: 'font-semibold h-10 border text-primary md:h-auto md:py-2 md:text-3xs',
                                  children: (0, v.xG)(e, 0),
                                },
                                e,
                              ),
                            ),
                          }),
                        ],
                      }),
                      (0, a.jsx)(o.A, {
                        size: 'lg',
                        className: 'bg-btn-gradient-lg text-primary w-full font-semibold rounded-md',
                        onPress: ee,
                        isLoading: I,
                        isDisabled: !g || !A || 0 >= Number(A),
                        children: e('deposit.proceedToPayment'),
                      }),
                    ],
                  }),
                }),
                (0, a.jsx)(N.Z, {
                  title: e('deposit.depositHistory'),
                  children: (0, a.jsx)('div', {
                    className: 'p-8 space-y-8 md:space-y-6 md:px-4',
                    children: T
                      ? (0, a.jsx)('div', {
                          className: 'flex justify-center py-8',
                          children: (0, a.jsx)(l.c, { size: 'sm' }),
                        })
                      : 0 === Z.length
                        ? (0, a.jsxs)('div', {
                            className: 'w-full flex flex-col justify-center items-center py-8 md:py-5',
                            children: [
                              (0, a.jsx)(f.Z, {
                                strokeWidth: 1.5,
                                className: 'w-16 h-16 text-primary/50 md:w-12 md:h-12',
                              }),
                              (0, a.jsx)('p', {
                                className: 'text-primary/50 md:text-sm',
                                children: e('deposit.noRecordsFound'),
                              }),
                            ],
                          })
                        : (0, a.jsxs)(a.Fragment, {
                            children: [
                              (0, a.jsx)('div', {
                                children: Z.map((t, s) =>
                                  (0, a.jsxs)(
                                    'div',
                                    {
                                      children: [
                                        (0, a.jsx)('div', {
                                          className: 'py-4 md:py-2',
                                          children: (0, a.jsxs)('div', {
                                            className: 'flex items-start justify-between gap-4',
                                            children: [
                                              (0, a.jsxs)('div', {
                                                className: 'flex items-start gap-3 flex-1',
                                                children: [
                                                  (0, a.jsx)('div', {
                                                    className: 'flex-shrink-0 mt-0.5',
                                                    children: (0, a.jsx)(y, { className: 'w-5 h-5 text-green-500' }),
                                                  }),
                                                  (0, a.jsxs)('div', {
                                                    className: 'flex-1 min-w-0',
                                                    children: [
                                                      (0, a.jsxs)('div', {
                                                        className: 'flex items-center gap-2 mb-1 flex-wrap',
                                                        children: [
                                                          (0, a.jsxs)('span', {
                                                            className:
                                                              'text-sm font-medium gradient-text-tr md:text-2xs',
                                                            children: ['#', t.order_no],
                                                          }),
                                                          (0, a.jsx)(m.z, {
                                                            color: et(t.status),
                                                            variant: 'flat',
                                                            size: 'sm',
                                                            className: 'md:text-2xs',
                                                            children: e('deposit.status.'.concat(t.status)),
                                                          }),
                                                        ],
                                                      }),
                                                      (0, a.jsx)('div', {
                                                        className: 'text-sm text-primary/50 md:text-2xs',
                                                        children: t.payment_gateway ? t.payment_gateway.name : '--',
                                                      }),
                                                      (0, a.jsx)('div', {
                                                        className: 'text-xs text-primary/50 mt-0.5 md:text-2xs',
                                                        children: es(t.created_at),
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              (0, a.jsxs)('div', {
                                                className: 'flex flex-col items-end gap-2 flex-shrink-0',
                                                children: [
                                                  (0, a.jsx)('div', {
                                                    className: 'text-2xl font-bold text-green-500 md:text-base',
                                                    children: (0, v.xG)(t.amount, 3, !0),
                                                  }),
                                                  'pending' === t.status &&
                                                    (0, a.jsxs)('div', {
                                                      className:
                                                        'flex items-center gap-1 cursor-pointer text-secondary hover:text-secondary/80 transition-colors md:text-2xs',
                                                      onClick: () => {
                                                        window.open(t.pay_url, '_blank');
                                                      },
                                                      children: [
                                                        (0, a.jsx)('span', {
                                                          className: 'font-semibold',
                                                          children: e('deposit.goPayment'),
                                                        }),
                                                        (0, a.jsx)(j, { className: 'w-4 h-4' }),
                                                      ],
                                                    }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        }),
                                        s < Z.length - 1 && (0, a.jsx)('div', { className: 'border-b border-divider' }),
                                      ],
                                    },
                                    t.id,
                                  ),
                                ),
                              }),
                              H > 6 &&
                                (0, a.jsx)('div', {
                                  className: 'flex justify-center mt-4',
                                  children: (0, a.jsx)(x.g, {
                                    total: Math.ceil(H / 6),
                                    page: G,
                                    onChange: F,
                                    classNames: {
                                      item: 'bg-transparent hover:bg-white/10 text-primary',
                                      cursor: 'bg-white/10 text-primary',
                                    },
                                  }),
                                }),
                            ],
                          }),
                  }),
                }),
                (0, a.jsx)(P, {
                  show: U,
                  onClose: () => {
                    (D(!1), $(!0));
                  },
                  paymentUrl: V,
                  loading: Y,
                }),
              ],
            });
      }
    },
    34909: function (e, t, s) {
      'use strict';
      s.d(t, {
        b: function () {
          return h;
        },
        j: function () {
          return f;
        },
      });
      let a = new Set(['Arab', 'Syrc', 'Samr', 'Mand', 'Thaa', 'Mend', 'Nkoo', 'Adlm', 'Rohg', 'Hebr']),
        r = new Set([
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
      function n(e) {
        if (Intl.Locale) {
          let t = new Intl.Locale(e).maximize(),
            s = 'function' == typeof t.getTextInfo ? t.getTextInfo() : t.textInfo;
          if (s) return 'rtl' === s.direction;
          if (t.script) return a.has(t.script);
        }
        let t = e.split('-')[0];
        return r.has(t);
      }
      var l = s(2265),
        i = s(73165);
      let c = Symbol.for('react-aria.i18n.locale');
      function d() {
        let e =
          ('undefined' != typeof window && window[c]) ||
          ('undefined' != typeof navigator && (navigator.language || navigator.userLanguage)) ||
          'en-US';
        try {
          Intl.DateTimeFormat.supportedLocalesOf([e]);
        } catch {
          e = 'en-US';
        }
        return { locale: e, direction: n(e) ? 'rtl' : 'ltr' };
      }
      let o = d(),
        m = new Set();
      function x() {
        for (let e of ((o = d()), m)) e(o);
      }
      function u() {
        let e = (0, i.Av)(),
          [t, s] = (0, l.useState)(o);
        return ((0, l.useEffect)(
          () => (
            0 === m.size && window.addEventListener('languagechange', x),
            m.add(s),
            () => {
              (m.delete(s), 0 === m.size && window.removeEventListener('languagechange', x));
            }
          ),
          [],
        ),
        e)
          ? { locale: 'en-US', direction: 'ltr' }
          : t;
      }
      let p = l.createContext(null);
      function h(e) {
        let { locale: t, children: s } = e,
          a = u(),
          r = l.useMemo(() => (t ? { locale: t, direction: n(t) ? 'rtl' : 'ltr' } : a), [a, t]);
        return l.createElement(p.Provider, { value: r }, s);
      }
      function f() {
        let e = u();
        return (0, l.useContext)(p) || e;
      }
    },
  },
  function (e) {
    (e.O(
      0,
      [5349, 8497, 7232, 8755, 6127, 7136, 226, 8011, 8962, 2602, 7606, 8865, 5166, 2971, 7023, 1744],
      function () {
        return e((e.s = 73689));
      },
    ),
      (_N_E = e.O()));
  },
]);
