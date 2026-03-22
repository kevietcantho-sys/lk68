(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [4422],
  {
    33811: function (e, t, s) {
      Promise.resolve().then(s.bind(s, 83961));
    },
    83961: function (e, t, s) {
      'use strict';
      (s.r(t),
        s.d(t, {
          default: function () {
            return w;
          },
        }));
      var r = s(57437),
        a = s(2265),
        n = s(16463),
        i = s(73010),
        l = s(53538),
        o = s(8127),
        d = s(98755),
        c = s(76229),
        m = s(41550),
        u = s(47019),
        h = s(75733),
        x = s(6486),
        p = s(68434),
        g = s(96592),
        f = s(55153),
        b = s(23717),
        j = s(21160),
        v = s(7643);
      function w() {
        let e = (0, f.T_)(),
          t = (0, n.useRouter)(),
          { setUser: s } = (0, j.L)(),
          [w, N] = (0, a.useState)(!1),
          [y, C] = (0, a.useState)(!1),
          [_, A] = (0, a.useState)('username'),
          [L, k] = (0, a.useState)(!1),
          [S, z] = (0, a.useState)(!1),
          [E, P] = (0, a.useState)(0),
          [D, B] = (0, a.useState)({ account: '', password: '', country_code: '+84', phone: '', otp: '' }),
          U = (e) => (t) => {
            B((s) => ({ ...s, [e]: t.target.value }));
          },
          W = async () => {
            if (!D.phone) {
              g.Am.error(e('auth.resetPassword.pleaseEnterPhone'));
              return;
            }
            z(!0);
            try {
              let t = D.phone.trim();
              (await (0, x.QE)('login', t, D.country_code),
                g.Am.success(e('auth.resetPassword.verificationCodeSent')),
                P(60));
              let s = setInterval(() => {
                P((e) => (e <= 1 ? (clearInterval(s), 0) : e - 1));
              }, 1e3);
            } finally {
              z(!1);
            }
          },
          Z = async () => {
            if ('phone' === _) {
              if (!D.phone || !D.otp) {
                g.Am.error(e('auth.signin.fillAllFields'));
                return;
              }
              N(!0);
              try {
                let r = D.phone.trim(),
                  { data: a } = await (0, x.eU)(_, r, '', D.otp.trim(), D.country_code);
                ((0, p.o4)(a.token, L), s(a.user), g.Am.success(e('auth.signin.loginSuccess')), t.push('/'));
              } finally {
                N(!1);
              }
            } else {
              if (!D.account || !D.password) {
                g.Am.error(e('auth.signin.fillAllFields'));
                return;
              }
              N(!0);
              try {
                let { data: r } = await (0, x.eU)(_, D.account, D.password);
                ((0, p.o4)(r.token, L), s(r.user), g.Am.success(e('auth.signin.loginSuccess')), t.push('/'));
              } catch (e) {
              } finally {
                N(!1);
              }
            }
          };
        return (0, r.jsxs)('div', {
          className: 'min-h-[100dvh] flex flex-col items-center justify-center px-4',
          children: [
            (0, r.jsx)('img', { src: '/images/logo.png', className: 'w-[13.3125rem] h-[5.625rem]' }),
            (0, r.jsxs)('div', {
              className: 'w-[41.625rem] relative ring-1 ring-border ring-inset overflow-hidden mt-7 md:w-full md:mt-4',
              children: [
                (0, r.jsx)('img', {
                  src: '/images/box-header.png',
                  className: 'w-full absolute left-0 top-0 md:h-[4rem]',
                }),
                (0, r.jsxs)('div', {
                  className:
                    'relative mt-[1.375rem] flex justify-center items-center gap-[0.375rem] space-x-10 md:mt-[1rem] md:space-x-4',
                  children: [
                    (0, r.jsx)('img', { src: '/images/game-header-line-left.svg', className: 'flex-1 max-w-[4rem]' }),
                    (0, r.jsx)('div', {
                      className:
                        'text-xl font-bold italic px-1 font-montserrat gradient-text-tr uppercase md:text-base',
                      children: e('auth.signin.title'),
                    }),
                    (0, r.jsx)('img', { src: '/images/game-header-line-right.svg', className: 'flex-1 max-w-[4rem]' }),
                  ],
                }),
                (0, r.jsx)('div', { className: 'h-3' }),
                (0, r.jsxs)('div', {
                  className: 'space-y-2.5 w-[85%] mx-auto py-8 md:py-4',
                  children: [
                    (0, r.jsx)('div', {
                      className: 'w-full flex items-center justify-center gap-16 mb-6 md:mb-4',
                      children: ['username', 'phone'].map((t, s) =>
                        (0, r.jsxs)(
                          'button',
                          {
                            onClick: () => A(t),
                            className: 'py-3 text-center transition-all duration-300 relative md:text-sm '.concat(
                              _ === t ? 'gradient-text-tr' : 'text-white',
                            ),
                            children: [
                              'username' === t ? e('auth.signin.username') : e('auth.signin.mobileNumber'),
                              (0, r.jsxs)('div', {
                                className: 'absolute bottom-0 left-2 right-2 flex items-center transition-all '.concat(
                                  _ === t ? 'opacity-100' : 'opacity-0',
                                ),
                                children: [
                                  (0, r.jsx)('div', {
                                    className:
                                      'w-1 h-1 transform rotate-45 transition-opacity duration-200 bg-[#AE7B40]',
                                  }),
                                  (0, r.jsx)('div', { className: 'w-full flex-1 h-[0.03125rem] bg-[#AE7B40]' }),
                                  (0, r.jsx)('div', {
                                    className:
                                      'w-1 h-1 transform rotate-45 transition-opacity duration-200 bg-[#AE7B40]',
                                  }),
                                ],
                              }),
                            ],
                          },
                          s,
                        ),
                      ),
                    }),
                    (0, r.jsxs)('div', {
                      className: 'relative overflow-hidden min-h-[7.1875rem]',
                      children: [
                        (0, r.jsxs)('div', {
                          className:
                            'absolute inset-0 space-y-2.5 transition-transform duration-500 ease-in-out '.concat(
                              'username' === _ ? 'transform translate-x-0' : 'transform -translate-x-full',
                            ),
                          children: [
                            (0, r.jsx)(i.Y, {
                              placeholder: e('auth.signin.usernameLabel'),
                              size: 'sm',
                              isClearable: !0,
                              value: D.account,
                              onChange: U('account'),
                              onClear: () => B((e) => ({ ...e, account: '' })),
                              classNames: {
                                inputWrapper: 'h-11 rounded-none border border-border-light bg-[#0D141C]',
                                input: 'placeholder:text-white/50 placeholder:text-sm',
                              },
                            }),
                            (0, r.jsx)(i.Y, {
                              placeholder: e('auth.signin.passwordLabel'),
                              size: 'sm',
                              type: y ? 'text' : 'password',
                              value: D.password,
                              onChange: U('password'),
                              endContent: (0, r.jsx)('button', {
                                className: 'focus:outline-none',
                                type: 'button',
                                onClick: () => C(!y),
                                children: y
                                  ? (0, r.jsx)(u.Z, { className: 'w-5 h-5 text-default-400 pointer-events-none' })
                                  : (0, r.jsx)(h.Z, { className: 'w-5 h-5 text-default-400 pointer-events-none' }),
                              }),
                              classNames: {
                                inputWrapper: 'h-11 rounded-none border border-border-light bg-[#0D141C]',
                                input: 'placeholder:text-white/50 placeholder:text-sm',
                              },
                            }),
                          ],
                        }),
                        (0, r.jsxs)('div', {
                          className:
                            'absolute inset-0 space-y-2.5 transition-transform duration-500 ease-in-out '.concat(
                              'phone' === _ ? 'transform translate-x-0' : 'transform translate-x-full',
                            ),
                          children: [
                            (0, r.jsx)(i.Y, {
                              placeholder: e('auth.signin.phoneNumberLabel'),
                              size: 'sm',
                              isClearable: !0,
                              value: D.phone,
                              onChange: U('phone'),
                              onClear: () => B((e) => ({ ...e, phone: '' })),
                              startContent: (0, r.jsx)(l.g, {
                                size: 'sm',
                                selectedKeys: [D.country_code],
                                onChange: (e) => B((t) => ({ ...t, country_code: e.target.value })),
                                disallowEmptySelection: !0,
                                classNames: {
                                  base: 'w-[7rem]',
                                  trigger:
                                    '!bg-transparent border-0 p-0 min-h-0 h-10 data-[hover=true]:!bg-transparent data-[focus=true]:!bg-transparent data-[open=true]:!bg-transparent data-[focus-visible=true]:!bg-transparent',
                                  value: 'text-white text-xs text-center',
                                  popoverContent: 'rounded-none bg-[#0D141C] border border-border-light w-[15rem]',
                                  innerWrapper: '!bg-transparent',
                                },
                                renderValue: (e) =>
                                  e.map((e) => {
                                    let t = v.Z.find((t) => t.dial_code === e.key);
                                    return (0, r.jsxs)(
                                      'div',
                                      {
                                        className: 'flex items-center justify-center gap-1.5 w-full',
                                        children: [
                                          (0, r.jsx)('span', {
                                            className: 'fi fi-'.concat(null == t ? void 0 : t.code.toLowerCase()),
                                          }),
                                          (0, r.jsx)('span', {
                                            className: 'text-xs',
                                            children: null == t ? void 0 : t.dial_code,
                                          }),
                                        ],
                                      },
                                      e.key,
                                    );
                                  }),
                                children: v.Z.filter((e) => !e.secondary).map((e) =>
                                  (0, r.jsx)(
                                    o.R,
                                    {
                                      value: e.dial_code,
                                      textValue: ''.concat(e.dial_code, ' ').concat(e.name),
                                      children: (0, r.jsxs)('div', {
                                        className: 'flex items-center gap-2',
                                        children: [
                                          (0, r.jsx)('span', { className: 'fi fi-'.concat(e.code.toLowerCase()) }),
                                          (0, r.jsx)('span', {
                                            className: 'w-10 flex-shrink-0',
                                            children: e.dial_code,
                                          }),
                                          (0, r.jsx)('span', {
                                            className: 'flex-1 truncate max-w-[8rem]',
                                            children: e.name,
                                          }),
                                        ],
                                      }),
                                    },
                                    e.dial_code,
                                  ),
                                ),
                              }),
                              classNames: {
                                inputWrapper: 'h-11 rounded-none border border-border-light bg-[#0D141C] h-12',
                                input: 'placeholder:text-white/50 placeholder:text-sm',
                              },
                            }),
                            (0, r.jsx)('div', {
                              className: 'relative',
                              children: (0, r.jsx)(i.Y, {
                                placeholder: e('auth.signin.verificationCodeLabel'),
                                size: 'sm',
                                value: D.otp,
                                onChange: U('otp'),
                                maxLength: 6,
                                classNames: {
                                  inputWrapper: 'h-11 rounded-none border border-border-light bg-[#0D141C]',
                                  input: 'placeholder:text-white/50 placeholder:text-sm',
                                },
                                endContent: (0, r.jsx)(d.A, {
                                  size: 'sm',
                                  onPress: W,
                                  isDisabled: S || E > 0,
                                  isLoading: S,
                                  className:
                                    'bg-btn-gradient border-[0.09375rem] text-primary border-border-light relative rounded-none rounded-tl-[0.5rem] rounded-br-[0.5rem] flex items-center justify-center',
                                  children: (0, r.jsx)('span', {
                                    className: 'text-xs',
                                    children: E > 0 ? ''.concat(E, 's') : e('auth.signin.sendCode'),
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsxs)('div', {
                      className: 'flex items-center justify-center gap-24 pt-2 md:gap-0 md:justify-between',
                      children: [
                        (0, r.jsx)(c.K, {
                          isSelected: L,
                          onValueChange: k,
                          classNames: {
                            label: 'font-semibold text-sm md:text-xs',
                            wrapper: 'rounded-[0.0625rem] before:rounded-none after:rounded-none',
                            icon: 'text-[#AE7B40]',
                          },
                          color: 'warning',
                          children: e('auth.signin.rememberMe'),
                        }),
                        (0, r.jsx)(m.O, {
                          href: '/reset-password',
                          className:
                            'text-right justify-start text-[#989898] text-xs font-medium font-exo capitalize tracking-tight',
                          children: e('auth.signin.forgotPassword'),
                        }),
                      ],
                    }),
                    (0, r.jsxs)('div', {
                      className: 'flex flex-col gap-6 py-3.5 md:py-1',
                      children: [
                        (0, r.jsx)(d.A, {
                          onPress: Z,
                          disabled: w,
                          isLoading: w,
                          className:
                            'bg-btn-gradient-lg border-[0.09375rem] border-border-light w-full h-[2.6875rem] rounded-none rounded-tl-[0.625rem] rounded-br-[0.625rem] flex items-center justify-center',
                          children: (0, r.jsx)('div', {
                            className:
                              'text-center text-primary text-xl font-semibold font-montserrat leading-snug md:text-base',
                            children: w ? e('auth.signin.submitting') : e('auth.signin.submitButton'),
                          }),
                        }),
                        (0, r.jsx)(d.A, {
                          as: m.O,
                          href: '/signup',
                          className:
                            'bg-btn-gradient-lg border-[0.09375rem] border-border-light w-full h-[2.6875rem] rounded-none rounded-tl-[0.625rem] rounded-br-[0.625rem] flex items-center justify-center',
                          children: (0, r.jsx)('div', {
                            className:
                              'text-center text-primary text-xl font-semibold font-montserrat leading-snug md:text-base',
                            children: e('auth.signin.signupLink'),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, r.jsx)('div', {
              className: 'w-[41.625rem] flex justify-end mt-5 md:w-full md:mt-2',
              children: (0, r.jsx)(b.ZP, { full: !0 }),
            }),
          ],
        });
      }
    },
    21160: function (e, t, s) {
      'use strict';
      s.d(t, {
        L: function () {
          return l;
        },
      });
      var r = s(10903),
        a = s(89291),
        n = s(6486),
        i = s(68434);
      let l = (0, r.U)()(
        (0, a.tJ)(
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
          { name: 'user-storage', storage: (0, a.FL)(() => localStorage), partialize: (e) => ({ user: e.user }) },
        ),
      );
    },
  },
  function (e) {
    (e.O(0, [8497, 7232, 8755, 6127, 7136, 8011, 2961, 5574, 3429, 9508, 9017, 2971, 7023, 1744], function () {
      return e((e.s = 33811));
    }),
      (_N_E = e.O()));
  },
]);
