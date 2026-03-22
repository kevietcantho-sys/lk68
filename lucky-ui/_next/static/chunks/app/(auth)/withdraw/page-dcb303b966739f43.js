(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [4485],
  {
    98250: function (e, t, a) {
      Promise.resolve().then(a.bind(a, 32e3));
    },
    32e3: function (e, t, a) {
      'use strict';
      (a.r(t),
        a.d(t, {
          default: function () {
            return B;
          },
        }));
      var r = a(57437),
        s = a(2265),
        n = a(16463),
        i = a(64673),
        l = a(98901),
        d = a(55448),
        c = a(66429),
        o = a(98755),
        m = a(73010),
        u = a(47606),
        x = a(6486),
        h = a(56935),
        p = a(22468),
        w = a(78030);
      let f = (0, w.Z)('trash-2', [
          ['path', { d: 'M3 6h18', key: 'd0wm0j' }],
          ['path', { d: 'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6', key: '4alrt4' }],
          ['path', { d: 'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2', key: 'v07s0e' }],
          ['line', { x1: '10', x2: '10', y1: '11', y2: '17', key: '1uufr5' }],
          ['line', { x1: '14', x2: '14', y1: '11', y2: '17', key: 'xtxkd' }],
        ]),
        b = (0, w.Z)('plus', [
          ['path', { d: 'M5 12h14', key: '1ays0h' }],
          ['path', { d: 'M12 5v14', key: 's699le' }],
        ]);
      var y = a(29056),
        g = a(41819),
        v = a(53538),
        j = a(8127),
        N = a(64818),
        S = a(65563),
        _ = a(43216),
        k = a(55153);
      let A = (e) => {
        let { ...t } = e,
          { onClose: a, onSuccess: n, paymentGateway: i } = t,
          l = (0, k.T_)(),
          [d, c] = (0, s.useState)(''),
          [u, h] = (0, s.useState)(''),
          [p, w] = (0, s.useState)(''),
          [f, b] = (0, s.useState)(''),
          [y, g] = (0, s.useState)(''),
          [N, S] = (0, s.useState)(!1),
          A = (null == i ? void 0 : i.withdraw_banks) || [],
          P = A.find((e) => e.bank_code === d),
          C = async () => {
            if (d && u && p) {
              S(!0);
              try {
                (await (0, x.UY)({
                  bank_name: (null == P ? void 0 : P.bank_name) || '',
                  bank_code: d,
                  account_name: u,
                  account_number: p,
                  ifsc_code: f,
                  branch_name: y,
                  payment_gateway_id: null == i ? void 0 : i.id,
                }),
                  _.A.success(l('addBankAccount.success')),
                  a(),
                  null == n || n());
              } finally {
                S(!1);
              }
            }
          };
        return (0, r.jsxs)('div', {
          className: 'p-6',
          children: [
            (0, r.jsx)('h2', {
              className: 'text-xl font-bold mb-6 gradient-text-t',
              children: l('addBankAccount.title'),
            }),
            (0, r.jsxs)('div', {
              className: 'space-y-4',
              children: [
                (0, r.jsx)(v.g, {
                  label: l('addBankAccount.bankName'),
                  placeholder: l('addBankAccount.selectBank'),
                  selectedKeys: d ? [d] : [],
                  onSelectionChange: (e) => {
                    c(Array.from(e)[0]);
                  },
                  isRequired: !0,
                  classNames: {
                    trigger: 'rounded-none border border-primary text-primary',
                    value: 'text-primary',
                    label: 'text-primary',
                  },
                  itemHeight: 60,
                  children: A.map((e) =>
                    (0, r.jsx)(
                      j.R,
                      {
                        value: e.bank_code,
                        textValue: e.bank_name,
                        className: 'border-b border-white/10 rounded-none',
                        children: (0, r.jsxs)('div', {
                          className: 'w-full flex flex-col gap-0.5',
                          children: [
                            (0, r.jsxs)('div', {
                              className: 'w-full text-xs text-primary',
                              children: [e.display_name, ' '],
                            }),
                            (0, r.jsx)('div', { className: 'w-full text-3xs text-primary/30', children: e.bank_name }),
                          ],
                        }),
                      },
                      e.bank_code,
                    ),
                  ),
                }),
                (0, r.jsx)(m.Y, {
                  label: l('addBankAccount.accountName'),
                  placeholder: l('addBankAccount.accountNamePlaceholder'),
                  value: u,
                  onValueChange: h,
                  isRequired: !0,
                  classNames: {
                    input: 'text-primary placeholder:text-primary/50',
                    label: 'text-primary',
                    inputWrapper: 'rounded-none border border-primary',
                  },
                }),
                (0, r.jsx)(m.Y, {
                  label: l('addBankAccount.accountNumber'),
                  placeholder: l('addBankAccount.accountNumberPlaceholder'),
                  value: p,
                  onValueChange: w,
                  isRequired: !0,
                  classNames: {
                    input: 'text-primary placeholder:text-primary/50',
                    label: 'text-primary',
                    inputWrapper: 'rounded-none border border-primary',
                  },
                }),
              ],
            }),
            (0, r.jsxs)('div', {
              className: 'flex gap-3 mt-6',
              children: [
                (0, r.jsx)(o.A, {
                  variant: 'light',
                  onPress: a,
                  className: 'flex-1 bg-white/5',
                  children: l('common.cancel'),
                }),
                (0, r.jsx)(o.A, {
                  onPress: C,
                  isLoading: N,
                  isDisabled: !d || !u || !p,
                  className: 'flex-1 bg-btn-gradient text-primary',
                  children: l('common.submit'),
                }),
              ],
            }),
          ],
        });
      };
      var P = (e) => {
          let { ...t } = e,
            { show: a, onClose: s } = t;
          return (0, S.Z)('(max-width: 47.9375rem)')
            ? (0, r.jsx)(g.Z, { show: a, onClose: s, className: 'w-full', children: (0, r.jsx)(A, { ...t }) }, 'popup')
            : (0, r.jsx)(
                N.Z,
                { show: a, onClose: s, className: 'w-[31.5rem]', children: (0, r.jsx)(A, { ...t }) },
                'modal',
              );
        },
        C = a(19914),
        z = a(21160),
        I = a(5217),
        Z = a(32197);
      function B() {
        let e = (0, n.useRouter)(),
          t = (0, k.T_)(),
          { user: a } = (0, z.L)(),
          [w, g] = (0, s.useState)(!1),
          [v, j] = (0, s.useState)(!1),
          [N, S] = (0, s.useState)(null),
          [A, B] = (0, s.useState)([]),
          [E, L] = (0, s.useState)(''),
          [T, O] = (0, s.useState)([]),
          [V, F] = (0, s.useState)(''),
          [G, M] = (0, s.useState)(''),
          [R, D] = (0, s.useState)(''),
          [H, Y] = (0, s.useState)(''),
          [U, W] = (0, s.useState)('transaction_password'),
          [J, q] = (0, s.useState)(null),
          [$, K] = (0, s.useState)(!1),
          [Q, X] = (0, s.useState)(0),
          [ee, et] = (0, s.useState)(!0),
          [ea, er] = (0, s.useState)(!1),
          es = (0, s.useRef)(null),
          [en, ei] = (0, s.useState)([]),
          [el, ed] = (0, s.useState)(!0),
          [ec, eo] = (0, s.useState)(1),
          [em, eu] = (0, s.useState)(0);
        ((0, s.useEffect)(() => {
          (async () => {
            et(!0);
            try {
              await Promise.all([ex(), ep()]);
            } finally {
              et(!1);
            }
          })();
        }, []),
          (0, s.useEffect)(() => {
            E && eh(Number(E));
          }, [E]),
          (0, s.useEffect)(() => {
            ew(ec);
          }, [ec]),
          (0, s.useEffect)(
            () => () => {
              es.current && clearInterval(es.current);
            },
            [],
          ),
          (0, s.useEffect)(() => {
            'otp' === U ? D('') : (Y(''), X(0), es.current && (clearInterval(es.current), (es.current = null)), K(!1));
          }, [U]));
        let ex = async () => {
            try {
              let e = await (0, x.nA)();
              (null == e ? void 0 : e.data) && (B(e.data), e.data.length > 0 && L(e.data[0].id.toString()));
            } catch (e) {
              console.error('Failed to fetch payment gateways:', e);
            }
          },
          eh = async (e) => {
            try {
              let t = await (0, x.T7)(e);
              (null == t ? void 0 : t.data) && (O(t.data), t.data.length > 0 ? F(t.data[0].id.toString()) : F(''));
            } catch (e) {
              console.error('Failed to fetch bank accounts:', e);
            }
          },
          ep = async () => {
            try {
              let { data: e } = await (0, x.rX)();
              q(!!e);
            } catch (e) {
              (console.error('Failed to check transaction password:', e), q(!1));
            }
          },
          ew = async (e) => {
            ed(!0);
            try {
              let t = await (0, x.Y5)(e, 6);
              (null == t ? void 0 : t.data) && (ei(t.data.list || []), eu(t.data.total || 0));
            } catch (e) {
              console.error('Failed to fetch withdraw orders:', e);
            } finally {
              ed(!1);
            }
          },
          ef = async () => {
            if (!(null == a ? void 0 : a.phone) || !(null == a ? void 0 : a.country_code)) {
              _.A.error(t('withdraw.phoneNotAvailable'));
              return;
            }
            K(!0);
            try {
              (await (0, x.QE)('withdraw'),
                _.A.success(t('withdraw.verificationCodeSent')),
                X(60),
                es.current && clearInterval(es.current),
                (es.current = setInterval(() => {
                  X((e) => (e <= 1 ? (es.current && (clearInterval(es.current), (es.current = null)), 0) : e - 1));
                }, 1e3)));
            } finally {
              K(!1);
            }
          },
          eb = async () => {
            if (!V || !G || 0 >= Number(G)) {
              _.A.error(t('withdraw.selectBankAndAmount'));
              return;
            }
            if ('transaction_password' === U && !0 !== J) {
              _.A.error(t('withdraw.needTransactionPassword'));
              return;
            }
            if ('transaction_password' === U && !R) {
              _.A.error(t('withdraw.enterTransactionPassword'));
              return;
            }
            if ('otp' === U && !H) {
              _.A.error(t('withdraw.enterVerificationCode'));
              return;
            }
            er(!0);
            try {
              (await (0, x.a4)({
                bank_account_id: Number(V),
                amount: Number(G),
                security_type: U,
                transaction_password: 'transaction_password' === U ? R.trim() : void 0,
                otp: 'otp' === U ? H.trim() : void 0,
              }),
                _.A.success(t('withdraw.withdrawSuccess')),
                M(''),
                D(''),
                Y(''),
                ew(1),
                eo(1));
            } finally {
              er(!1);
            }
          },
          ey = async (e) => {
            (S(e), j(!0));
          },
          eg = async () => {
            N &&
              (await (0, x.i_)(N), _.A.success(t('withdraw.bankAccountDeleted')), j(!1), S(null), E && eh(Number(E)));
          },
          ev = (e) =>
            ({
              pending: 'warning',
              reviewing: 'primary',
              processing: 'secondary',
              success: 'success',
              failed: 'danger',
              canceled: 'default',
            })[e] || 'default',
          ej = (e) => new Date(e).toLocaleString();
        return ee
          ? (0, r.jsx)('div', {
              className: 'w-full flex justify-center items-center min-h-[25rem]',
              children: (0, r.jsx)(i.c, { size: 'sm' }),
            })
          : (0, r.jsxs)('div', {
              className: 'w-full max-w-5xl mx-auto py-8 px-4 space-y-8 md:py-4 md:space-y-4',
              children: [
                (0, r.jsx)(Z.Z, {
                  title: t('withdraw.title'),
                  children: (0, r.jsxs)('div', {
                    className: 'p-8 space-y-8 md:px-4 md:space-y-6 md:py-6',
                    children: [
                      (0, r.jsxs)('div', {
                        className: '',
                        children: [
                          (0, r.jsx)('div', {
                            className: 'text-sm font-semibold mb-3 gradient-text-t',
                            children: t('withdraw.selectPaymentGateway'),
                          }),
                          (0, r.jsx)('div', {
                            className: 'grid grid-cols-2 gap-4 md:grid-cols-1 md:gap-2',
                            children: A.map((e) =>
                              (0, r.jsx)(
                                l.w,
                                {
                                  isPressable: !0,
                                  onPress: () => L(e.id.toString()),
                                  className: 'cursor-pointer transition-all text-primary '.concat(
                                    E === e.id.toString()
                                      ? 'border-1 bg-primary/10 rounded border-primary'
                                      : 'border-1 bg-primary/0 rounded border-primary/50 hover:border-primary/80',
                                  ),
                                  children: (0, r.jsx)(d.G, {
                                    className: 'p-4',
                                    children: (0, r.jsxs)('div', {
                                      className: 'flex items-center justify-between',
                                      children: [
                                        (0, r.jsxs)('div', {
                                          className: 'flex items-center gap-3',
                                          children: [
                                            (0, r.jsx)(h.Z, { className: 'w-5 h-5' }),
                                            (0, r.jsx)('span', { className: 'font-semibold', children: e.name }),
                                          ],
                                        }),
                                        E === e.id.toString() &&
                                          (0, r.jsx)('div', {
                                            className:
                                              'w-6 h-6 rounded-full bg-secondary flex items-center justify-center',
                                            children: (0, r.jsx)(p.Z, { className: 'w-4' }),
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
                      (0, r.jsxs)('div', {
                        className: '',
                        children: [
                          (0, r.jsx)('div', {
                            className: 'flex items-center justify-between mb-3',
                            children: (0, r.jsx)('div', {
                              className: 'text-sm font-semibold gradient-text-t',
                              children: t('withdraw.selectBankAccount'),
                            }),
                          }),
                          (0, r.jsxs)('div', {
                            className: 'flex flex-wrap gap-3 md:flex-col',
                            children: [
                              T.map((e) =>
                                (0, r.jsxs)(
                                  l.w,
                                  {
                                    isPressable: !0,
                                    onPress: () => F(e.id.toString()),
                                    className: 'cursor-pointer transition-all w-[18.75rem] relative md:w-full '.concat(
                                      V === e.id.toString()
                                        ? 'border-1 bg-primary/10 rounded border-primary'
                                        : 'border-1 bg-primary/0 rounded border-primary/50 hover:border-primary/80',
                                    ),
                                    children: [
                                      (0, r.jsx)(d.G, {
                                        className: 'p-4',
                                        children: (0, r.jsxs)('div', {
                                          className: 'flex items-start justify-between',
                                          children: [
                                            (0, r.jsxs)('div', {
                                              className: 'flex items-start gap-3 flex-1',
                                              children: [
                                                (0, r.jsx)(h.Z, { className: 'w-5 h-5 mt-1 flex-none text-primary' }),
                                                (0, r.jsxs)('div', {
                                                  children: [
                                                    (0, r.jsx)('p', {
                                                      className: 'font-semibold text-primary md:text-xs',
                                                      children: e.bank_name,
                                                    }),
                                                    (0, r.jsx)('p', {
                                                      className: 'text-sm text-primary/50 md:text-xs',
                                                      children: e.account_name,
                                                    }),
                                                    (0, r.jsx)('p', {
                                                      className: 'text-sm text-primary/50 md:text-xs',
                                                      children: e.account_number,
                                                    }),
                                                    e.ifsc_code &&
                                                      (0, r.jsxs)('p', {
                                                        className: 'text-xs text-primary',
                                                        children: [t('withdraw.ifscPrefix'), e.ifsc_code],
                                                      }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            (0, r.jsx)('div', {
                                              className: 'flex flex-col items-end gap-2',
                                              children:
                                                1 === e.is_default &&
                                                (0, r.jsx)(c.z, {
                                                  size: 'sm',
                                                  color: 'secondary',
                                                  variant: 'flat',
                                                  children: t('withdraw.defaultLabel'),
                                                }),
                                            }),
                                          ],
                                        }),
                                      }),
                                      (0, r.jsx)(o.A, {
                                        isIconOnly: !0,
                                        onPress: () => ey(e.id),
                                        className:
                                          'absolute bottom-2 right-2 p-1 hover:bg-red-100/20 rounded-full transition-colors shadow-sm',
                                        children: (0, r.jsx)(f, { className: 'w-4 h-4 text-red-500' }),
                                      }),
                                    ],
                                  },
                                  e.id,
                                ),
                              ),
                              (0, r.jsx)(l.w, {
                                isPressable: !0,
                                onPress: () => g(!0),
                                className:
                                  'cursor-pointer transition-all w-[18.75rem] bg-white/0 border border-dashed border-white/20 text-white/20 hover:border-white/50 hover:text-white/50 md:w-full',
                                children: (0, r.jsx)(d.G, {
                                  className: 'p-4 flex items-center justify-center h-full',
                                  children: (0, r.jsxs)('div', {
                                    className: 'flex flex-col items-center gap-2',
                                    children: [
                                      (0, r.jsx)(b, { className: 'w-8 h-8' }),
                                      (0, r.jsx)('span', {
                                        className: 'font-semibold text-sm',
                                        children: t('withdraw.addBankAccount'),
                                      }),
                                    ],
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        className: '',
                        children: [
                          (0, r.jsx)('div', {
                            className: 'text-sm font-semibold mb-3 gradient-text-t',
                            children: t('withdraw.withdrawAmount'),
                          }),
                          (0, r.jsx)(m.Y, {
                            type: 'text',
                            inputMode: 'decimal',
                            placeholder: t('withdraw.amountPlaceholder'),
                            value: G,
                            onValueChange: (e) => {
                              ('' === e || /^\d*\.?\d*$/.test(e)) && M(e);
                            },
                            size: 'lg',
                            classNames: {
                              inputWrapper: 'bg-white/5 rounded-md',
                              input: '!text-primary placeholder:!text-primary/50',
                            },
                            startContent: (0, r.jsx)('div', {
                              className: 'pointer-events-none flex items-center px-2',
                              children: (0, r.jsx)('span', { className: 'text-primary/50 text-lg', children: 'S' }),
                            }),
                          }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        className: 'space-y-3',
                        children: [
                          (0, r.jsx)('div', {
                            className: 'text-sm font-semibold gradient-text-t',
                            children: t('withdraw.securityVerification'),
                          }),
                          (0, r.jsxs)('div', {
                            className: 'flex flex-wrap gap-3',
                            children: [
                              (0, r.jsx)(o.A, {
                                variant: 'transaction_password' === U ? 'solid' : 'bordered',
                                color: 'transaction_password' === U ? 'secondary' : 'default',
                                onPress: () => W('transaction_password'),
                                className: 'rounded-md '.concat(
                                  'transaction_password' === U
                                    ? 'bg-btn-gradient-lg text-primary border-0'
                                    : 'border border-white/10 text-primary',
                                ),
                                children: t('withdraw.securityTypeTransactionPassword'),
                              }),
                              (0, r.jsx)(o.A, {
                                variant: 'otp' === U ? 'solid' : 'bordered',
                                color: 'otp' === U ? 'secondary' : 'default',
                                onPress: () => W('otp'),
                                className: 'rounded-md '.concat(
                                  'otp' === U
                                    ? 'bg-btn-gradient-lg text-primary border-0'
                                    : 'border border-white/10 text-primary',
                                ),
                                children: t('withdraw.securityTypeOtp'),
                              }),
                            ],
                          }),
                        ],
                      }),
                      'transaction_password' === U &&
                        (!0 === J
                          ? (0, r.jsxs)('div', {
                              children: [
                                (0, r.jsx)('div', {
                                  className: 'text-sm font-semibold mb-3 gradient-text-t',
                                  children: t('withdraw.transactionPassword'),
                                }),
                                (0, r.jsx)(m.Y, {
                                  type: 'password',
                                  value: R,
                                  onValueChange: D,
                                  size: 'lg',
                                  classNames: {
                                    inputWrapper: 'bg-white/5 rounded-md',
                                    input: '!text-primary placeholder:!text-primary/50',
                                  },
                                  placeholder: t('withdraw.transactionPasswordPlaceholder'),
                                }),
                              ],
                            })
                          : (0, r.jsx)(l.w, {
                              className: 'border border-red-500/50 bg-red-500/5 rounded-md',
                              children: (0, r.jsxs)(d.G, {
                                className: 'flex flex-col gap-4 md:gap-2 md:p-4',
                                children: [
                                  (0, r.jsx)('p', {
                                    className: 'text-sm text-red-500 md:text-xs',
                                    children: t('withdraw.transactionPasswordNotice'),
                                  }),
                                  (0, r.jsx)(o.A, {
                                    size: 'sm',
                                    className: 'self-start bg-btn-gradient text-primary font-semibold',
                                    onPress: () => {
                                      e.push('/change-transaction-password');
                                    },
                                    children: t('withdraw.setTransactionPasswordButton'),
                                  }),
                                ],
                              }),
                            })),
                      'otp' === U &&
                        (0, r.jsxs)('div', {
                          children: [
                            (0, r.jsxs)('div', {
                              className: 'text-sm font-semibold mb-3 gradient-text-t',
                              children: [
                                t('withdraw.verificationCodeLabel'),
                                ' (',
                                (null == a ? void 0 : a.country_code) || '',
                                ' ',
                                (null == a ? void 0 : a.phone) || '',
                                ')',
                              ],
                            }),
                            (0, r.jsx)('div', {
                              className: 'relative',
                              children: (0, r.jsx)(m.Y, {
                                value: H,
                                onValueChange: Y,
                                maxLength: 6,
                                size: 'lg',
                                classNames: {
                                  inputWrapper: 'bg-white/5 rounded-md',
                                  input: '!text-primary placeholder:!text-primary/50',
                                },
                                placeholder: t('withdraw.verificationCodePlaceholder'),
                                endContent: (0, r.jsx)(o.A, {
                                  size: 'sm',
                                  onPress: ef,
                                  isDisabled: $ || Q > 0,
                                  isLoading: $,
                                  className:
                                    'bg-btn-gradient border-[0.09375rem] text-primary border-border-light relative rounded-none rounded-tl-[0.5rem] rounded-br-[0.5rem] flex items-center justify-center',
                                  children: (0, r.jsx)('span', {
                                    className: 'text-xs',
                                    children: Q > 0 ? ''.concat(Q, 's') : t('withdraw.sendCode'),
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      (0, r.jsx)(o.A, {
                        color: 'secondary',
                        size: 'lg',
                        className: 'bg-btn-gradient-lg text-primary w-full font-semibold rounded-md',
                        onPress: eb,
                        isLoading: ea,
                        isDisabled:
                          !G ||
                          0 >= Number(G) ||
                          0 === T.length ||
                          ('transaction_password' === U && (!0 !== J || !R)) ||
                          ('otp' === U && !H),
                        children: t('withdraw.submitButton'),
                      }),
                    ],
                  }),
                }),
                (0, r.jsx)(Z.Z, {
                  title: t('withdraw.withdrawHistory'),
                  children: (0, r.jsx)('div', {
                    className: 'p-8 space-y-8 md:px-4 md:space-y-6 md:py-6',
                    children: el
                      ? (0, r.jsx)('div', {
                          className: 'flex justify-center py-8',
                          children: (0, r.jsx)(i.c, { size: 'sm' }),
                        })
                      : 0 === en.length
                        ? (0, r.jsxs)('div', {
                            className: 'w-full flex flex-col justify-center items-center py-8 md:py-4',
                            children: [
                              (0, r.jsx)(y.Z, {
                                strokeWidth: 1.5,
                                className: 'w-16 h-16 text-primary/50 md:w-12 md:h-12',
                              }),
                              (0, r.jsx)('p', {
                                className: 'text-primary/50 md:text-sm',
                                children: t('withdraw.noRecordsFound'),
                              }),
                            ],
                          })
                        : (0, r.jsxs)(r.Fragment, {
                            children: [
                              (0, r.jsx)('div', {
                                children: en.map((e, a) =>
                                  (0, r.jsxs)(
                                    'div',
                                    {
                                      children: [
                                        (0, r.jsx)('div', {
                                          className: 'py-4 md:py-2',
                                          children: (0, r.jsxs)('div', {
                                            className: 'flex items-center justify-between',
                                            children: [
                                              (0, r.jsxs)('div', {
                                                className: 'flex items-start gap-3',
                                                children: [
                                                  (0, r.jsx)('div', {
                                                    className: 'flex-shrink-0 mt-0.5',
                                                    children: (0, r.jsx)(h.Z, { className: 'w-5 h-5 text-primary/50' }),
                                                  }),
                                                  (0, r.jsxs)('div', {
                                                    children: [
                                                      (0, r.jsxs)('div', {
                                                        className: 'flex items-center gap-2 mb-1',
                                                        children: [
                                                          (0, r.jsxs)('span', {
                                                            className:
                                                              'text-sm font-medium gradient-text-tr md:text-2xs',
                                                            children: ['#', e.order_no],
                                                          }),
                                                          (0, r.jsx)(c.z, {
                                                            color: ev(e.status),
                                                            variant: 'flat',
                                                            size: 'sm',
                                                            className: 'md:text-2xs',
                                                            children: t('withdraw.status.'.concat(e.status)),
                                                          }),
                                                        ],
                                                      }),
                                                      (0, r.jsx)('div', {
                                                        className: 'text-sm text-primary/50 md:text-2xs',
                                                        children: e.bank_account
                                                          ? ''
                                                              .concat(e.bank_account.bank_name, ' • ')
                                                              .concat(e.bank_account.account_number)
                                                          : '--',
                                                      }),
                                                      (0, r.jsx)('div', {
                                                        className: 'text-xs text-primary/50 mt-0.5 md:text-2xs',
                                                        children: ej(e.created_at),
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              (0, r.jsxs)('div', {
                                                className:
                                                  'text-2xl font-bold text-red-500 flex-shrink-0 ml-4 md:text-base',
                                                children: ['-', (0, I.xG)(e.amount, 3, !0)],
                                              }),
                                            ],
                                          }),
                                        }),
                                        a < en.length - 1 &&
                                          (0, r.jsx)('div', { className: 'border-b border-divider' }),
                                      ],
                                    },
                                    e.id,
                                  ),
                                ),
                              }),
                              em > 6 &&
                                (0, r.jsx)('div', {
                                  className: 'flex justify-center mt-4',
                                  children: (0, r.jsx)(u.g, {
                                    total: Math.ceil(em / 6),
                                    page: ec,
                                    onChange: eo,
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
                (0, r.jsx)(P, {
                  show: w,
                  onClose: () => g(!1),
                  onSuccess: () => E && eh(Number(E)),
                  paymentGateway: A.find((e) => e.id.toString() === E),
                }),
                (0, r.jsx)(C.Z, {
                  show: v,
                  onClose: () => {
                    (j(!1), S(null));
                  },
                  onConfirm: eg,
                  title: t('withdraw.deleteBankAccountTitle'),
                  content: t('withdraw.deleteBankAccountMessage'),
                  confirmText: t('common.delete'),
                  cancelText: t('common.cancel'),
                }),
              ],
            });
      }
    },
    19914: function (e, t, a) {
      'use strict';
      var r = a(57437),
        s = a(41819),
        n = a(98755),
        i = a(64818),
        l = a(65563),
        d = a(55153);
      let c = (e) => {
        let { ...t } = e,
          a = (0, d.T_)(),
          {
            onClose: s,
            onConfirm: i,
            title: l,
            content: c,
            confirmText: o = a('common.confirm'),
            cancelText: m = a('common.cancel'),
            loading: u,
          } = t;
        return (0, r.jsxs)('div', {
          className: 'p-6',
          children: [
            (0, r.jsx)('h2', { className: 'text-xl font-bold mb-4', children: l }),
            (0, r.jsx)('p', { className: 'text-gray-600 mb-6', children: c }),
            (0, r.jsxs)('div', {
              className: 'flex gap-3',
              children: [
                (0, r.jsx)(n.A, {
                  variant: 'light',
                  onPress: s,
                  className: 'flex-1 bg-white/5',
                  isDisabled: u,
                  children: m,
                }),
                (0, r.jsx)(n.A, {
                  onPress: i,
                  className: 'flex-1 bg-btn-gradient text-primary',
                  isLoading: u,
                  children: o,
                }),
              ],
            }),
          ],
        });
      };
      t.Z = (e) => {
        let { ...t } = e,
          { show: a, onClose: n } = t;
        return (0, l.Z)('(max-width: 47.9375rem)')
          ? (0, r.jsx)(s.Z, { show: a, onClose: n, className: 'w-full', children: (0, r.jsx)(c, { ...t }) }, 'popup')
          : (0, r.jsx)(
              i.Z,
              { show: a, onClose: n, className: 'w-[31.5rem]', children: (0, r.jsx)(c, { ...t }) },
              'modal',
            );
      };
    },
    21160: function (e, t, a) {
      'use strict';
      a.d(t, {
        L: function () {
          return l;
        },
      });
      var r = a(10903),
        s = a(89291),
        n = a(6486),
        i = a(68434);
      let l = (0, r.U)()(
        (0, s.tJ)(
          (e, t) => ({
            user: null,
            initialized: !1,
            setUser: (t) => e({ user: t }),
            fetchUserInfo: async () => {
              if (!t().initialized && (0, i.LP)())
                try {
                  let { data: t } = await (0, n.bG)();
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
    89291: function (e, t, a) {
      'use strict';
      function r(e, t) {
        let a;
        try {
          a = e();
        } catch (e) {
          return;
        }
        return {
          getItem: (e) => {
            var r;
            let s = (e) => (null === e ? null : JSON.parse(e, null == t ? void 0 : t.reviver)),
              n = null != (r = a.getItem(e)) ? r : null;
            return n instanceof Promise ? n.then(s) : s(n);
          },
          setItem: (e, r) => a.setItem(e, JSON.stringify(r, null == t ? void 0 : t.replacer)),
          removeItem: (e) => a.removeItem(e),
        };
      }
      a.d(t, {
        FL: function () {
          return r;
        },
        tJ: function () {
          return n;
        },
      });
      let s = (e) => (t) => {
          try {
            let a = e(t);
            if (a instanceof Promise) return a;
            return {
              then: (e) => s(e)(a),
              catch(e) {
                return this;
              },
            };
          } catch (e) {
            return {
              then(e) {
                return this;
              },
              catch: (t) => s(t)(e),
            };
          }
        },
        n = (e, t) => (a, n, i) => {
          let l,
            d = {
              storage: r(() => localStorage),
              partialize: (e) => e,
              version: 0,
              merge: (e, t) => ({ ...t, ...e }),
              ...t,
            },
            c = !1,
            o = new Set(),
            m = new Set(),
            u = d.storage;
          if (!u)
            return e(
              (...e) => {
                (console.warn(
                  `[zustand persist middleware] Unable to update item '${d.name}', the given storage is currently unavailable.`,
                ),
                  a(...e));
              },
              n,
              i,
            );
          let x = () => {
              let e = d.partialize({ ...n() });
              return u.setItem(d.name, { state: e, version: d.version });
            },
            h = i.setState;
          i.setState = (e, t) => (h(e, t), x());
          let p = e((...e) => (a(...e), x()), n, i);
          i.getInitialState = () => p;
          let w = () => {
            var e, t;
            if (!u) return;
            ((c = !1),
              o.forEach((e) => {
                var t;
                return e(null != (t = n()) ? t : p);
              }));
            let r = (null == (t = d.onRehydrateStorage) ? void 0 : t.call(d, null != (e = n()) ? e : p)) || void 0;
            return s(u.getItem.bind(u))(d.name)
              .then((e) => {
                if (e) {
                  if ('number' != typeof e.version || e.version === d.version) return [!1, e.state];
                  if (d.migrate) {
                    let t = d.migrate(e.state, e.version);
                    return t instanceof Promise ? t.then((e) => [!0, e]) : [!0, t];
                  }
                  console.error(
                    "State loaded from storage couldn't be migrated since no migrate function was provided",
                  );
                }
                return [!1, void 0];
              })
              .then((e) => {
                var t;
                let [r, s] = e;
                if ((a((l = d.merge(s, null != (t = n()) ? t : p)), !0), r)) return x();
              })
              .then(() => {
                (null == r || r(l, void 0), (l = n()), (c = !0), m.forEach((e) => e(l)));
              })
              .catch((e) => {
                null == r || r(void 0, e);
              });
          };
          return (
            (i.persist = {
              setOptions: (e) => {
                ((d = { ...d, ...e }), e.storage && (u = e.storage));
              },
              clearStorage: () => {
                null == u || u.removeItem(d.name);
              },
              getOptions: () => d,
              rehydrate: () => w(),
              hasHydrated: () => c,
              onHydrate: (e) => (
                o.add(e),
                () => {
                  o.delete(e);
                }
              ),
              onFinishHydration: (e) => (
                m.add(e),
                () => {
                  m.delete(e);
                }
              ),
            }),
            d.skipHydration || w(),
            l || p
          );
        };
    },
    10903: function (e, t, a) {
      'use strict';
      a.d(t, {
        U: function () {
          return d;
        },
      });
      var r = a(2265);
      let s = (e) => {
          let t;
          let a = new Set(),
            r = (e, r) => {
              let s = 'function' == typeof e ? e(t) : e;
              if (!Object.is(s, t)) {
                let e = t;
                ((t = (null != r ? r : 'object' != typeof s || null === s) ? s : Object.assign({}, t, s)),
                  a.forEach((a) => a(t, e)));
              }
            },
            s = () => t,
            n = { setState: r, getState: s, getInitialState: () => i, subscribe: (e) => (a.add(e), () => a.delete(e)) },
            i = (t = e(r, s, n));
          return n;
        },
        n = (e) => (e ? s(e) : s),
        i = (e) => e,
        l = (e) => {
          let t = n(e),
            a = (e) =>
              (function (e, t = i) {
                let a = r.useSyncExternalStore(
                  e.subscribe,
                  r.useCallback(() => t(e.getState()), [e, t]),
                  r.useCallback(() => t(e.getInitialState()), [e, t]),
                );
                return (r.useDebugValue(a), a);
              })(t, e);
          return (Object.assign(a, t), a);
        },
        d = (e) => (e ? l(e) : l);
    },
  },
  function (e) {
    (e.O(
      0,
      [5349, 8497, 7232, 8755, 6127, 7136, 226, 8011, 8962, 2961, 2602, 5574, 7606, 8865, 5166, 2971, 7023, 1744],
      function () {
        return e((e.s = 98250));
      },
    ),
      (_N_E = e.O()));
  },
]);
