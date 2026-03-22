(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [9361],
  {
    49700: function (e, t, s) {
      Promise.resolve().then(s.bind(s, 577));
    },
    577: function (e, t, s) {
      'use strict';
      (s.r(t),
        s.d(t, {
          default: function () {
            return A;
          },
        }));
      var r = s(57437),
        a = s(20734),
        l = s(98755),
        i = s(41550),
        n = s(2265),
        m = s(6486),
        c = s(70518),
        o = s(87592),
        d = s(65563);
      function x(e) {
        let {
            items: t,
            itemsPerPage: s = 3,
            renderItem: a,
            containerWidth: i = '51.875rem',
            showIndicators: m = !0,
            showArrows: x = !0,
            className: h = '',
          } = e,
          [f, g] = (0, n.useState)(0),
          u = (0, d.Z)('(max-width: 47.9375rem)'),
          p = Math.ceil(t.length / s),
          j = (e) => {
            g(e);
          };
        return (0, r.jsxs)('div', {
          className: 'relative w-full flex flex-col items-center '.concat(h),
          children: [
            (0, r.jsxs)('div', {
              className: 'relative w-full flex justify-center items-center gap-2.5',
              children: [
                x &&
                  !u &&
                  (0, r.jsx)(l.A, {
                    isIconOnly: !0,
                    className:
                      'bg-btn-gradient border-[0.09375rem] border-border-light w-[2.125rem] h-[2.125rem] min-w-0 min-h-0 rounded-none rounded-tl rounded-br',
                    onPress: () => {
                      g((e) => (e - 1 + p) % p);
                    },
                    children: (0, r.jsx)(c.Z, { className: 'text-white w-4' }),
                  }),
                (0, r.jsx)('div', {
                  className: u ? 'overflow-x-auto overflow-y-hidden w-full scrollbar-hide' : 'overflow-hidden',
                  style: u ? void 0 : { width: i },
                  children: (0, r.jsxs)('div', {
                    className: 'flex gap-2.5 '.concat(u ? 'pl-5' : 'transition-transform duration-300 ease-in-out'),
                    style: u ? void 0 : { transform: 'translateX(-'.concat(100 * f, '%)') },
                    children: [
                      t.map((e, t) => (0, r.jsx)('div', { className: 'flex-shrink-0', children: a(e, t) }, t)),
                      u && (0, r.jsx)('div', { className: 'w-5 flex-shrink-0' }),
                    ],
                  }),
                }),
                x &&
                  !u &&
                  (0, r.jsx)(l.A, {
                    isIconOnly: !0,
                    className:
                      'bg-btn-gradient border-[0.09375rem] border-border-light w-[2.125rem] h-[2.125rem] min-w-0 min-h-0 rounded-none rounded-tl rounded-br',
                    onPress: () => {
                      g((e) => (e + 1) % p);
                    },
                    children: (0, r.jsx)(o.Z, { className: 'text-white w-4' }),
                  }),
              ],
            }),
            m &&
              !u &&
              (0, r.jsx)('div', {
                className: 'flex gap-2 mt-6',
                children: Array.from({ length: p }, (e, t) =>
                  (0, r.jsx)(
                    'button',
                    {
                      onClick: () => j(t),
                      className:
                        'w-[0.38725rem] h-[0.38725rem] transform rotate-45 transition-opacity duration-200 '.concat(
                          f === t ? 'opacity-100' : 'opacity-20',
                        ),
                      style: { background: 'linear-gradient(112deg, #E6D495 10.5%, #B47E42 89.18%)' },
                    },
                    t,
                  ),
                ),
              }),
          ],
        });
      }
      var h = s(62737),
        f = s.n(h),
        g = s(55153);
      function u() {
        let [e, t] = (0, n.useState)([]),
          s = (0, g.T_)();
        (0, n.useEffect)(() => {
          (async () => {
            let { data: e } = await (0, m.Lk)('cockfight');
            t(e || []);
          })();
        }, []);
        let a = (0, n.useMemo)(() => e, [e]),
          c = (e, t) =>
            (0, r.jsxs)(
              'div',
              {
                className:
                  'w-[16.8125rem] h-[7.5625rem] relative flex justify-center items-center md:w-[10.8125rem] md:h-[7.5625rem] '.concat(
                    e.isPlaceholder ? 'opacity-40 pointer-events-none' : '',
                  ),
                children: [
                  (0, r.jsx)('div', {
                    className:
                      'bg-btn-gradient border-[0.09375rem] border-border-light absolute z-[1] top-0 px-3 h-[1.75rem] rounded-b-[0.625rem] flex items-center justify-center md:px-2 md:h-[1.55rem]',
                    children: (0, r.jsx)('div', {
                      className:
                        'text-center text-white text-base font-bold font-montserrat uppercase leading-snug md:text-xs',
                      children: e.name || '--',
                    }),
                  }),
                  (0, r.jsxs)('div', {
                    className: 'game-banner w-full h-[5.875rem] relative flex rounded-xl overflow-hidden',
                    children: [
                      (0, r.jsx)('img', {
                        src: '/images/main-bg.jpg',
                        className:
                          'w-[18.6875rem] h-[12.5rem] absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2',
                      }),
                      (0, r.jsx)('div', { className: 'game-banner-mask w-full h-full absolute inset-0' }),
                      (0, r.jsxs)('div', {
                        className: 'absolute left-[1.1875rem] top-[0.9375rem] flex flex-col items-center',
                        children: [
                          (0, r.jsx)('img', { src: '/images/meron.png', className: 'w-[2.875rem] h-[3.9375rem]' }),
                          (0, r.jsx)('div', {
                            className: 'text-white text-xs font-semibold font-montserrat uppercase leading-snug -mt-5',
                            children: s('home.cockfight.meron'),
                          }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        className: 'relative w-full h-full flex flex-col justify-center items-center',
                        children: [
                          (0, r.jsx)('div', {
                            className:
                              'text-center justify-center text-white text-xs font-medium font-montserrat uppercase leading-snug md:hidden',
                            children: e.started_at ? f()(e.started_at).format('DD MMM, HH:mm') : '--',
                          }),
                          (0, r.jsx)('div', {
                            className:
                              'text-center justify-center text-white text-base font-bold font-montserrat uppercase leading-snug',
                            children: 'VS',
                          }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        className: 'absolute right-[1.1875rem] top-[0.9375rem] flex flex-col items-center',
                        children: [
                          (0, r.jsx)('img', { src: '/images/wala.png', className: 'w-[2.875rem] h-[3.9375rem]' }),
                          (0, r.jsx)('div', {
                            className: 'text-white text-xs font-semibold font-montserrat uppercase leading-snug -mt-5',
                            children: s('home.cockfight.wala'),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsx)(l.A, {
                    as: i.O,
                    href: '/game?game_type=cockfight&table_id='.concat(e.id),
                    className:
                      'bg-btn-gradient border-[0.09375rem] border-border-light absolute z-[1] bottom-0 w-[7.875rem] h-[2.125rem] rounded-none rounded-t-[0.625rem] flex items-center justify-center data-[hover=true]:!opacity-100 active:!opacity-100 md:w-[6.3875rem] md:h-[1.725rem]',
                    children: (0, r.jsx)('div', {
                      className: 'text-center text-primary text-xs font-bold font-montserrat leading-snug',
                      children: 1 == e.status ? s('common.playNow') : '--',
                    }),
                  }),
                ],
              },
              t,
            );
        return (0, r.jsx)('div', {
          className: 'w-screen flex justify-center items-center mt-10 md:mt-0',
          children: (0, r.jsxs)('div', {
            className: 'w-[58.125rem] relative md:w-full',
            children: [
              (0, r.jsx)('img', {
                src: '/images/game-header.png',
                className: 'w-full absolute left-0 top-0 md:h-[6rem] md:w-[calc(100vw-1rem)] md:left-[0.5rem]',
              }),
              (0, r.jsxs)('div', {
                className: 'relative mt-[1.75rem] flex justify-center items-center gap-[0.375rem]',
                children: [
                  (0, r.jsx)('img', {
                    src: '/images/game-header-line-left.svg',
                    className: 'flex-1 max-w-[4rem] mr-1.5',
                  }),
                  (0, r.jsx)('img', { src: '/images/game-header-fire.svg', className: 'w-[1.0625rem]' }),
                  (0, r.jsx)('div', {
                    className: 'text-[1.25rem] font-bold italic px-1 font-montserrat gradient-text-tr',
                    children: s('home.cockfight.title'),
                  }),
                  (0, r.jsx)('img', {
                    src: '/images/game-header-line-right.svg',
                    className: 'flex-1 max-w-[4rem] ml-1.5',
                  }),
                ],
              }),
              (0, r.jsx)('div', { className: 'h-10 md:h-6' }),
              (0, r.jsxs)('div', {
                className: 'px-[0.875rem] md:px-0',
                children: [
                  (0, r.jsx)(x, {
                    items: a,
                    itemsPerPage: 3,
                    containerWidth: '51.875rem',
                    showIndicators: !0,
                    showArrows: !0,
                    renderItem: c,
                    className: 'flex md:hidden',
                  }),
                  (0, r.jsx)('div', { className: 'hidden grid-cols-2 gap-4 px-4 md:grid', children: a.map(c) }),
                ],
              }),
            ],
          }),
        });
      }
      function p() {
        let [e, t] = (0, n.useState)([]),
          s = (0, g.T_)();
        (0, n.useEffect)(() => {
          (async () => {
            let { data: e } = await (0, m.Lk)('sicbo');
            t(e || []);
          })();
        }, []);
        let a = (0, n.useMemo)(() => e, [e]),
          c = (e, t) =>
            (0, r.jsxs)(
              'div',
              {
                className:
                  'w-[16.8125rem] h-[7.5625rem] relative flex justify-center items-center md:w-[10.8125rem] '.concat(
                    e.isPlaceholder ? 'opacity-40 pointer-events-none' : '',
                  ),
                children: [
                  (0, r.jsx)('div', {
                    className:
                      'bg-btn-gradient border-[0.09375rem] border-border-light absolute z-[1] top-0 px-3 h-[1.75rem] rounded-b-[0.625rem] flex items-center justify-center md:px-2 md:h-[1.55rem]',
                    children: (0, r.jsx)('div', {
                      className:
                        'text-center text-white text-base font-bold font-montserrat uppercase leading-snug md:text-xs',
                      children: e.name || '--',
                    }),
                  }),
                  (0, r.jsxs)('div', {
                    className: 'game-banner bg-[#020100] w-full h-[5.875rem] relative flex rounded-xl overflow-hidden',
                    children: [
                      (0, r.jsx)('img', {
                        src: '/images/dice-bg.jpg',
                        className: 'w-[13.5625rem] h-[9.0625rem] absolute left-1/2 -translate-x-1/2 bottom-0',
                      }),
                      (0, r.jsx)('div', { className: 'game-banner-mask w-full h-full absolute inset-0' }),
                      (0, r.jsxs)('div', {
                        className: 'relative w-full h-full flex flex-col justify-center items-center',
                        children: [
                          (0, r.jsx)('div', {
                            className:
                              'text-center justify-center text-white text-xs font-medium font-montserrat uppercase leading-snug md:hidden',
                            children: e.started_at ? f()(e.started_at).format('DD MMM, HH:mm') : '--',
                          }),
                          (0, r.jsx)('div', {
                            className:
                              'text-center justify-center text-white text-base font-bold font-montserrat uppercase leading-snug',
                            children: 'VS',
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsx)(l.A, {
                    as: i.O,
                    href: '/game?game_type=sicbo&table_id='.concat(e.id),
                    className:
                      'bg-btn-gradient border-[0.09375rem] border-border-light absolute z-[1] bottom-0 w-[7.875rem] h-[2.125rem] rounded-none rounded-t-[0.625rem] flex items-center justify-center  data-[hover=true]:!opacity-100 active:!opacity-100 md:w-[6.3875rem] md:h-[1.725rem]',
                    children: (0, r.jsx)('div', {
                      className: 'text-center text-primary text-xs font-bold font-montserrat leading-snug',
                      children: 1 == e.status ? s('common.playNow') : '--',
                    }),
                  }),
                ],
              },
              t,
            );
        return (0, r.jsx)('div', {
          className: 'w-screen flex justify-center items-center mt-10 md:mt-6',
          children: (0, r.jsxs)('div', {
            className: 'w-[58.125rem] relative md:w-full',
            children: [
              (0, r.jsx)('img', {
                src: '/images/game-header.png',
                className: 'w-full absolute left-0 top-0 md:h-[6rem] md:w-[calc(100vw-1rem)] md:left-[0.5rem]',
              }),
              (0, r.jsxs)('div', {
                className: 'relative mt-[1.75rem] flex justify-center items-center gap-[0.375rem]',
                children: [
                  (0, r.jsx)('img', {
                    src: '/images/game-header-line-left.svg',
                    className: 'flex-1 max-w-[4rem] mr-1.5',
                  }),
                  (0, r.jsx)('img', { src: '/images/game-header-fire.svg', className: 'w-[1.0625rem]' }),
                  (0, r.jsx)('div', {
                    className: 'text-[1.25rem] font-bold italic px-1 font-montserrat gradient-text-tr',
                    children: s('home.sicbo.title'),
                  }),
                  (0, r.jsx)('img', {
                    src: '/images/game-header-line-right.svg',
                    className: 'flex-1 max-w-[4rem] ml-1.5',
                  }),
                ],
              }),
              (0, r.jsx)('div', { className: 'h-10 md:h-6' }),
              (0, r.jsxs)('div', {
                className: 'px-[0.875rem] md:px-0',
                children: [
                  (0, r.jsx)(x, {
                    items: a,
                    itemsPerPage: 3,
                    containerWidth: '51.875rem',
                    showIndicators: !0,
                    showArrows: !0,
                    renderItem: c,
                    className: 'flex md:hidden',
                  }),
                  (0, r.jsx)('div', { className: 'hidden grid-cols-2 gap-4 px-4 md:grid', children: a.map(c) }),
                ],
              }),
            ],
          }),
        });
      }
      let j = [
          { title: 'WBet', icon: '/images/company-wbet.png' },
          { title: 'WBet', icon: '/images/company-wbet.png' },
          { title: 'WBet', icon: '/images/company-wbet.png' },
          { title: 'WBet', icon: '/images/company-wbet.png' },
          { title: 'WBet', icon: '/images/company-wbet.png' },
          { title: 'WBet', icon: '/images/company-wbet.png' },
          { title: 'WBet', icon: '/images/company-wbet.png' },
          { title: 'WBet', icon: '/images/company-wbet.png' },
        ],
        b = [
          { title: 'AE Sexy', icon: '/images/sport-game-dealer-1.png' },
          { title: 'Via Casino', icon: '/images/sport-game-dealer-2.png' },
          { title: 'SA', icon: '/images/sport-game-dealer-3.png' },
        ];
      function w() {
        let e = (0, g.T_)();
        return (0, r.jsx)('div', {
          className: 'w-screen flex justify-center items-center mt-10 md:mt-6 md:px-2 md:hidden',
          children: (0, r.jsxs)('div', {
            className: 'w-[58.125rem] relative md:w-full',
            children: [
              (0, r.jsx)('img', {
                src: '/images/game-header.png',
                className: 'w-full absolute left-0 top-0 md:h-[6rem]',
              }),
              (0, r.jsxs)('div', {
                className: 'relative mt-[1.75rem] flex justify-center items-center gap-[0.375rem]',
                children: [
                  (0, r.jsx)('img', {
                    src: '/images/game-header-line-left.svg',
                    className: 'flex-1 max-w-[4rem] mr-1.5',
                  }),
                  (0, r.jsx)('img', { src: '/images/game-header-poker.png', className: 'w-[1.625rem]' }),
                  (0, r.jsx)('div', {
                    className: 'text-[1.25rem] font-bold italic px-1 font-montserrat gradient-text-tr',
                    children: e('home.hotGames.title'),
                  }),
                  (0, r.jsx)('img', {
                    src: '/images/game-header-line-right.svg',
                    className: 'flex-1 max-w-[4rem] ml-1.5',
                  }),
                ],
              }),
              (0, r.jsx)('div', { className: 'h-10 md:h-6' }),
              (0, r.jsxs)('div', {
                className: 'relative flex gap-2 px-[0.875rem] md:flex-col',
                children: [
                  (0, r.jsxs)('div', {
                    className: 'w-full flex-1 flex flex-col gap-4',
                    children: [
                      (0, r.jsxs)('div', {
                        className: 'w-full flex-1 flex justify-between pl-1 pr-6',
                        children: [
                          (0, r.jsxs)('div', {
                            className: 'flex items-center gap-3',
                            children: [
                              (0, r.jsx)('img', { src: '/images/sport-ball.png', className: 'w-[2.125rem] h-[2rem]' }),
                              (0, r.jsx)('div', {
                                className: 'gradient-text-tr text-xl font-bold font-nunito capitalize tracking-tight',
                                children: e('home.hotGames.sportLabel'),
                              }),
                            ],
                          }),
                          (0, r.jsx)('div', { className: 'flex items-center' }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        className:
                          'relative h-[24.3125rem] border-[0.075rem] border-border rounded-[1.0625rem] overflow-hidden',
                        children: [
                          (0, r.jsx)('img', {
                            src: '/images/sport-table-bg.png',
                            className: 'absolute w-full h-full inset-0',
                          }),
                          (0, r.jsx)('img', {
                            src: '/images/football-man.png',
                            className: 'absolute left-0 top-0 bottom-0',
                          }),
                          (0, r.jsxs)('div', {
                            className: 'relative pl-[12.1875rem] pt-10',
                            children: [
                              (0, r.jsxs)('div', {
                                className: 'flex items-center gap-4',
                                children: [
                                  (0, r.jsx)('img', {
                                    src: '/images/sport-ball-cup.png',
                                    className: 'w-[3.5rem] h-[3.0625rem]',
                                  }),
                                  (0, r.jsx)('div', {
                                    className:
                                      'gradient-text-tr text-[3.125rem] font-bold font-montserrat italic leading-tight',
                                    children: e('home.hotGames.headline'),
                                  }),
                                ],
                              }),
                              (0, r.jsx)('div', {
                                className:
                                  'gradient-text-tr w-[23.25rem] text-xs italic font-bold font-montserrat pl-3.5 mt-12 leading-tight',
                                children: e('home.hotGames.description'),
                              }),
                              (0, r.jsx)('div', {
                                className: 'pl-3.5 mt-4 w-[21.875rem] flex flex-wrap gap-5',
                                children: j.map((e, t) =>
                                  (0, r.jsxs)(
                                    'div',
                                    {
                                      className: 'w-16 h-[3.75rem] text-center',
                                      children: [
                                        (0, r.jsx)('img', { src: e.icon, className: 'w-16 h-10' }),
                                        (0, r.jsx)('span', {
                                          className:
                                            'gradient-text-tr text-[0.625rem] font-bold font-nunito capitalize tracking-tight',
                                          children: e.title,
                                        }),
                                      ],
                                    },
                                    t,
                                  ),
                                ),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsxs)('div', {
                    className: 'w-[17.5rem] flex flex-col gap-4',
                    children: [
                      (0, r.jsxs)('div', {
                        className: 'w-full flex-1 flex justify-between pl-0 pr-0',
                        children: [
                          (0, r.jsxs)('div', {
                            className: 'flex items-center gap-3',
                            children: [
                              (0, r.jsx)('img', { src: '/images/sport-poker.png', className: 'w-[2.125rem] h-[2rem]' }),
                              (0, r.jsx)('div', {
                                className: 'gradient-text-tr text-xl font-bold font-nunito capitalize tracking-tight',
                                children: e('home.hotGames.sportLabel'),
                              }),
                            ],
                          }),
                          (0, r.jsx)('div', { className: 'flex items-center' }),
                        ],
                      }),
                      (0, r.jsx)('div', {
                        className: 'flex flex-col gap-2.5',
                        children: b.map((t, s) =>
                          (0, r.jsxs)(
                            'div',
                            {
                              className:
                                'relative h-[7.6875rem] px-[1.125rem] py-3 border-[0.075rem] border-border rounded-[1.0625rem] overflow-hidden',
                              children: [
                                (0, r.jsx)('img', {
                                  src: '/images/sport-table-bg.png',
                                  className: 'absolute w-full h-full inset-0',
                                }),
                                (0, r.jsx)('img', {
                                  src: t.icon,
                                  className: 'absolute h-[7.5625rem] right-0 top-0 bottom-0',
                                }),
                                (0, r.jsx)('div', {
                                  className: 'relative gradient-text-tr text-3xl font-bold font-montserrat italic',
                                  children: t.title,
                                }),
                                (0, r.jsx)(l.A, {
                                  className:
                                    'bg-btn-gradient border-[0.09375rem] border-border-light relative w-[5.9375rem] h-[1.8125rem] rounded-none rounded-tl-[0.3125rem] rounded-br-[0.3125rem] flex items-center justify-center mt-5',
                                  children: (0, r.jsx)('div', {
                                    className:
                                      'text-center text-primary text-xs font-semibold font-montserrat leading-tight',
                                    children: e('home.hotGames.comingsoon'),
                                  }),
                                }),
                              ],
                            },
                            s,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }
      var v = s(74300),
        N = s(16463),
        y = s(63215);
      let k = {
        id: 0,
        title: 'Lucky Banner',
        image: '/images/banner-fallback.jpg',
        link: '/game?game_type=cockfight',
        type: 'app',
      };
      function _() {
        let e = (0, N.useRouter)(),
          [t, s] = (0, n.useState)([]),
          [a, l] = (0, n.useState)(0),
          i = (0, n.useRef)(null),
          d = (0, n.useMemo)(() => (t.length ? t : [k]), [t]),
          x = d.length > 1,
          [h, f] = (0, v.Z)({ loop: x, skipSnaps: !1 });
        (0, n.useEffect)(() => {
          (async () => {
            try {
              let e = await (0, m.Ey)();
              Array.isArray(null == e ? void 0 : e.data) && s(e.data);
            } catch (e) {
              console.error('Failed to fetch banners', e);
            }
          })();
        }, []);
        let g = (0, n.useCallback)(() => {
            i.current && (clearTimeout(i.current), (i.current = null));
          }, []),
          u = (0, n.useCallback)(() => {
            (g(),
              f &&
                x &&
                (i.current = setTimeout(() => {
                  f && f.scrollNext();
                }, 5e3)));
          }, [f, x, g]);
        ((0, n.useEffect)(() => (u(), g), [u, g]),
          (0, n.useEffect)(() => {
            if (!f) return;
            let e = () => {
              (l(f.selectedScrollSnap() || 0), u());
            };
            return (
              f.on('select', e),
              f.on('reInit', e),
              e(),
              () => {
                (f.off('select', e), f.off('reInit', e));
              }
            );
          }, [f, u]),
          (0, n.useEffect)(() => {
            if (f && x)
              return (
                f.on('pointerDown', g),
                f.on('pointerUp', u),
                () => {
                  (f.off('pointerDown', g), f.off('pointerUp', u));
                }
              );
          }, [f, x, g, u]),
          (0, n.useEffect)(() => {
            f && f.reInit();
          }, [f, d.length]),
          (0, n.useEffect)(() => {
            x || l(0);
          }, [x]));
        let p = (t) => {
            t.link && ('external' === t.type ? window.open(t.link, '_blank', 'noopener,noreferrer') : e.push(t.link));
          },
          j = (e) =>
            (0, r.jsx)('img', {
              src: e.image,
              alt: e.title || 'banner',
              className: (0, y.cn)('w-full'),
              style: { objectPosition: '50% 40%' },
            });
        return (0, r.jsx)('div', {
          className: 'w-screen mx-auto',
          children: (0, r.jsxs)('div', {
            className: 'relative overflow-hidden group',
            children: [
              (0, r.jsx)('div', {
                className: 'overflow-hidden',
                ref: h,
                children: (0, r.jsx)('div', {
                  className: 'flex',
                  children: d.map((e, t) =>
                    (0, r.jsx)(
                      'div',
                      {
                        className: 'flex-[0_0_100%]',
                        'data-active': t === a,
                        children: e.link
                          ? 'external' === e.type
                            ? (0, r.jsx)('a', {
                                href: e.link,
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                className: 'block',
                                children: j(e),
                              })
                            : (0, r.jsx)('button', {
                                type: 'button',
                                className: 'block w-full focus:outline-none',
                                onClick: () => p(e),
                                children: j(e),
                              })
                          : j(e),
                      },
                      ''.concat(e.id, '-').concat(t),
                    ),
                  ),
                }),
              }),
              x &&
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsx)('button', {
                      'aria-label': 'Previous banner',
                      className:
                        'absolute left-6 top-1/2 -translate-y-1/2 text-white bg-black/30 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/50 transition-opacity duration-200 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto md:left-2 md:w-8 md:h-8',
                      onClick: () => {
                        f && x && (f.scrollPrev(), u());
                      },
                      children: (0, r.jsx)(c.Z, { className: 'w-5 h-5' }),
                    }),
                    (0, r.jsx)('button', {
                      'aria-label': 'Next banner',
                      className:
                        'absolute right-6 top-1/2 -translate-y-1/2 text-white bg-black/30 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/50 transition-opacity duration-200 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto md:right-2 md:w-8 md:h-8',
                      onClick: () => {
                        f && x && (f.scrollNext(), u());
                      },
                      children: (0, r.jsx)(o.Z, { className: 'w-5 h-5' }),
                    }),
                  ],
                }),
            ],
          }),
        });
      }
      let S = () => {
        let e = (0, g.T_)();
        return (0, r.jsx)('footer', {
          className: 'w-screen flex flex-col items-center pt-20 pb-20 md:pt-6 md:pb-6',
          children: (0, r.jsx)('div', {
            className:
              'text-center justify-start text-white text-[0.625rem] font-normal font-exo leading-3 tracking-wide mt-8',
            children: e('components.footer.copyright'),
          }),
        });
      };
      var E = s(40089),
        C = s(70136);
      function A() {
        (0, d.Z)('(max-width: 47.9375rem)');
        let { hideMenu: e } = (0, C.q)();
        return (0, r.jsxs)('div', {
          className: 'w-screen home-bg mx-auto relative',
          children: [
            (0, r.jsx)('img', {
              src: '/images/main-bg.jpg',
              className: 'absolute w-full top-[25rem] left-0 right-0 opacity-20 md:hidden',
            }),
            (0, r.jsx)(_, {}),
            (0, r.jsx)(a.Z, {}),
            (0, r.jsx)(u, {}),
            (0, r.jsx)(p, {}),
            (0, r.jsx)(w, {}),
            (0, r.jsx)(S, {}),
            (0, r.jsx)(E.v, {}),
          ],
        });
      }
    },
    40089: function (e, t, s) {
      'use strict';
      s.d(t, {
        v: function () {
          return b;
        },
      });
      var r = s(57437),
        a = s(98755),
        l = s(55153),
        i = s(2265),
        n = s(41819),
        m = s(64818),
        c = s(65563),
        o = s(6486),
        d = s(41942),
        x = s(35233),
        h = s(17583),
        f = s(87592),
        g = s(64673);
      let u = () => {
        let e = (0, l.T_)(),
          [t, s] = (0, i.useState)([]),
          [a, n] = (0, i.useState)(!0);
        (0, i.useEffect)(() => {
          m();
        }, []);
        let m = async () => {
            n(!0);
            let { data: e } = await (0, o.Ip)();
            (s(e || []), n(!1));
          },
          c = (e, t) => {
            'phone' === t.toLowerCase() ? (window.location.href = 'tel:'.concat(e)) : window.open(e, '_blank');
          },
          u = (e) => {
            switch (e.toLowerCase()) {
              case 'telegram':
                return (0, r.jsx)(d.Ww5, { className: 'w-5 h-5 text-primary' });
              case 'whatsapp':
                return (0, r.jsx)(d.xpo, { className: 'w-5 h-5 text-primary' });
              case 'zalo':
                return (0, r.jsx)(x.DwO, { className: 'w-5 h-5 text-primary' });
              case 'phone':
                return (0, r.jsx)(d.I7T, { className: 'w-5 h-5 text-primary' });
              default:
                return (0, r.jsx)(h.Z, { className: 'w-5 text-primary' });
            }
          };
        return (0, r.jsxs)('div', {
          className: 'p-6',
          children: [
            (0, r.jsx)('h2', {
              className: 'text-xl gradient-text-t font-bold mb-4',
              children: e('components.customerService.title'),
            }),
            (0, r.jsx)('p', {
              className: 'text-sm text-primary/50 mb-4',
              children: e('components.customerService.description'),
            }),
            a
              ? (0, r.jsx)('div', {
                  className: 'flex justify-center items-center min- ',
                  children: (0, r.jsx)(g.c, { size: 'sm' }),
                })
              : 0 === t.length
                ? (0, r.jsx)('div', {
                    className: 'flex justify-center items-center py-8',
                    children: (0, r.jsx)('div', { className: 'text-primary/50', children: e('common.noData') }),
                  })
                : (0, r.jsx)('div', {
                    className: 'flex flex-col gap-3',
                    children: t.map((e) =>
                      (0, r.jsxs)(
                        'div',
                        {
                          onClick: () => c(e.link, e.type),
                          className:
                            'flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10 cursor-pointer hover:bg-white/10 transition-all',
                          children: [
                            (0, r.jsx)('div', {
                              className:
                                'flex-shrink-0 w-10 h-10 flex items-center justify-center bg-white/10 rounded-full text-white',
                              children: u(e.type),
                            }),
                            (0, r.jsxs)('div', {
                              className: 'flex-1',
                              children: [
                                (0, r.jsx)('div', {
                                  className: 'gradient-text-tl font-semibold mb-1',
                                  children: e.name,
                                }),
                                e.remark &&
                                  (0, r.jsx)('div', { className: 'text-xs text-primary/50', children: e.remark }),
                              ],
                            }),
                            (0, r.jsx)('div', {
                              className: 'text-gray-400',
                              children: (0, r.jsx)(f.Z, { className: 'w-5 text-primary' }),
                            }),
                          ],
                        },
                        e.id,
                      ),
                    ),
                  }),
          ],
        });
      };
      var p = (e) => {
          let { ...t } = e,
            { show: s, onClose: a } = t;
          return (0, c.Z)('(max-width: 47.9375rem)')
            ? (0, r.jsx)(n.Z, { show: s, onClose: a, className: 'w-full', children: (0, r.jsx)(u, { ...t }) }, 'popup')
            : (0, r.jsx)(
                m.Z,
                { show: s, onClose: a, className: 'w-[31.5rem]', children: (0, r.jsx)(u, { ...t }) },
                'modal',
              );
        },
        j = s(63872);
      let b = () => {
        let e = (0, l.T_)(),
          [t, s] = (0, i.useState)(!1);
        return (0, r.jsxs)(r.Fragment, {
          children: [
            (0, r.jsx)('div', {
              className:
                'fixed z-50 -left-2 bottom-[5%] transition-all duration-200 ease-out cursor-grab active:cursor-grabbing',
              children: (0, r.jsx)(a.A, {
                className:
                  'bg-white/5 w-[9.3125rem] h-[9.3125rem] rounded-md border-[0.021875rem] backdrop-blur-sm border-border-light min-w-0 md:w-[4rem] md:h-[4rem]',
                onPress: () => s(!0),
                children: (0, r.jsxs)('div', {
                  className: 'absolute flex flex-col gap-2.5 items-center',
                  children: [
                    (0, r.jsx)('div', {
                      className: 'w-14 h-14 bg-green-500 rounded-full flex justify-center items-center md:w-10 md:h-10',
                      children: (0, r.jsx)(j.gLB, { className: 'w-7 h-7 md:w-5 md:h-5' }),
                    }),
                    (0, r.jsx)('div', {
                      className:
                        'w-[6.875rem] gradient-text-tr text-center text-xs font-semibold font-exo truncate md:hidden',
                      children: e('components.customerService.contact'),
                    }),
                  ],
                }),
              }),
            }),
            (0, r.jsx)(p, { show: t, onClose: () => s(!1) }),
          ],
        });
      };
    },
  },
  function (e) {
    (e.O(0, [5957, 7240, 7699, 8497, 7232, 8755, 6127, 226, 2602, 7269, 2396, 2971, 7023, 1744], function () {
      return e((e.s = 49700));
    }),
      (_N_E = e.O()));
  },
]);
