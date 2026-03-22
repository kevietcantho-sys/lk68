(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3080],
  {
    55406: function (e, t, s) {
      Promise.resolve().then(s.bind(s, 14416));
    },
    14416: function (e, t, s) {
      'use strict';
      (s.r(t),
        s.d(t, {
          default: function () {
            return eR;
          },
        }));
      var r = s(57437),
        l = s(64673),
        a = s(98755),
        i = s(74697),
        n = s(95737),
        o = s(2265),
        c = s(6486),
        d = s(59725);
      let m = {
        bankerInsight: (e, t) => {
          let s = t.rows * t.minColumns,
            r = e.slice(-s),
            l = Array.from({ length: t.rows }, () => Array(t.minColumns).fill(null));
          return (
            r.forEach((e, s) => {
              let r = Math.floor(s / t.rows),
                a = s % t.rows;
              r < t.minColumns && a < t.rows && (l[a][r] = e);
            }),
            l
          );
        },
        normal: (e, t) => {
          if (0 === e.length) return Array.from({ length: t.rows }, () => Array(t.minColumns).fill(null));
          let s = [],
            r = 0,
            l = 0,
            a = null,
            i = null;
          s[0] = Array(t.rows).fill(null);
          for (let n = 0; n < e.length; n++) {
            let o = e[n];
            if (0 === n) ((s[0][0] = o), 'bdd' !== o && 'cancelled' !== o && (a = o), (l = 0), (r = 0));
            else {
              if ('bdd' === o || 'cancelled' === o || o === a)
                l < t.rows - 1
                  ? (l++, (s[r][l] = o))
                  : (null === i && (i = r + 1),
                    s[++r] || (s[r] = Array(t.rows).fill(null)),
                    (s[r][t.rows - 1] = o),
                    (l = t.rows - 1));
              else if (null !== i) {
                let e = !1;
                for (let a = i; a <= r; a++) {
                  s[a] || (s[a] = Array(t.rows).fill(null));
                  for (let i = 0; i < t.rows; i++)
                    if (null === s[a][i]) {
                      ((s[a][i] = o), (r = a), (l = i), (e = !0));
                      break;
                    }
                  if (e) break;
                }
                (e || (s[++r] || (s[r] = Array(t.rows).fill(null)), (s[r][0] = o), (l = 0)), (i = null));
              } else (s[++r] || (s[r] = Array(t.rows).fill(null)), (s[r][0] = o), (l = 0));
              'bdd' !== o && 'cancelled' !== o && (a = o);
            }
          }
          let n = Math.max(s.length, t.minColumns),
            o = [];
          for (let e = 0; e < n; e++) e < s.length ? o.push(s[e]) : o.push(Array(t.rows).fill(null));
          let c = Array.from({ length: t.rows }, () => Array(n).fill(null));
          return (
            o.forEach((e, t) => {
              e.forEach((e, s) => {
                c[s][t] = e;
              });
            }),
            c
          );
        },
      };
      function u(e) {
        let { value: t, bankerInsight: s } = e;
        return t
          ? 'cancelled' === t
            ? (0, r.jsxs)('div', {
                className: 'w-5 h-5 rounded-full border-3 border-red-500 relative md:w-4 md:h-4 md:border-2',
                children: [
                  (0, r.jsx)('div', {
                    className: 'absolute inset-0 flex items-center justify-center',
                    children: (0, r.jsx)('div', {
                      className: 'w-full h-[0.1875rem] bg-red-500 -rotate-45 origin-center md:h-[0.125rem]',
                    }),
                  }),
                  (0, r.jsx)('div', {
                    className: 'absolute inset-0 flex items-center justify-center',
                    children: (0, r.jsx)('div', {
                      className: 'w-full h-[0.1875rem] bg-red-500 rotate-45 origin-center md:h-[0.125rem]',
                    }),
                  }),
                ],
              })
            : s
              ? (0, r.jsx)('div', {
                  className: 'w-5 h-5 rounded-full flex items-center justify-center md:w-4 md:h-4 '.concat(
                    'meron' === t
                      ? 'bg-red-500'
                      : 'wala' === t
                        ? 'bg-blue-500'
                        : 'bdd' === t
                          ? 'bg-green-500'
                          : 'bg-gray-400',
                  ),
                  children: (0, r.jsx)('span', {
                    className: 'text-xs font-bold text-white',
                    children: 'meron' === t ? 'B' : 'wala' === t ? 'P' : '',
                  }),
                })
              : (0, r.jsx)('div', {
                  className: 'w-5 h-5 rounded-full border-3 relative md:w-4 md:h-4 md:border-2 '.concat(
                    'meron' === t
                      ? 'border-red-500'
                      : 'wala' === t
                        ? 'border-blue-500'
                        : 'bdd' === t
                          ? 'border-green-500'
                          : 'border-gray-400',
                  ),
                  children:
                    'bdd' === t &&
                    (0, r.jsx)('div', {
                      className: 'absolute inset-0 flex items-center justify-center',
                      children: (0, r.jsx)('div', {
                        className: 'w-full h-[0.1875rem] bg-green-500 -rotate-45 origin-center md:h-[0.125rem]',
                      }),
                    }),
                })
          : null;
      }
      function x(e) {
        let { tableId: t, latestResult: s, rows: l = 6, minColumns: a = 11 } = e,
          [i, n] = (0, o.useState)([]),
          [x, b] = (0, o.useState)(!1),
          f = (0, o.useRef)(null),
          [p, h] = (0, o.useState)(0),
          g = (0, o.useRef)({ isDragging: !1, startX: 0, scrollLeft: 0 }),
          v = (0, o.useCallback)((e) => {
            f.current &&
              ((g.current.isDragging = !0),
              (g.current.startX = e.pageX - f.current.offsetLeft),
              (g.current.scrollLeft = f.current.scrollLeft),
              (f.current.style.cursor = 'grabbing'));
          }, []),
          j = (0, o.useCallback)((e) => {
            if (!g.current.isDragging || !f.current) return;
            e.preventDefault();
            let t = (e.pageX - f.current.offsetLeft - g.current.startX) * 2;
            f.current.scrollLeft = g.current.scrollLeft - t;
          }, []),
          w = (0, o.useCallback)(() => {
            ((g.current.isDragging = !1), f.current && (f.current.style.cursor = 'grab'));
          }, []),
          y = (0, o.useCallback)(() => {
            ((g.current.isDragging = !1), f.current && (f.current.style.cursor = 'grab'));
          }, []),
          N = (0, o.useCallback)(async () => {
            let { data: e } = await (0, c.IJ)(t, 100);
            n(
              e.list
                .reverse()
                .map((e) => {
                  var t;
                  return 'cancelled' === e.status
                    ? 'cancelled'
                    : null === (t = e.cockfightResult) || void 0 === t
                      ? void 0
                      : t.winner;
                })
                .filter((e) => e),
            );
          }, [t]);
        ((0, o.useEffect)(() => {
          t && N();
        }, [t, N]),
          (0, o.useEffect)(() => {
            let e = () => {
              N();
            };
            return (
              d.Z.on('EventUpdatePastRound', e),
              () => {
                d.Z.off('EventUpdatePastRound', e);
              }
            );
          }, [N]),
          (0, o.useEffect)(() => {
            s && n((e) => [...e, s]);
          }, [s]));
        let _ = (0, o.useMemo)(() => (x ? m.bankerInsight : m.normal)(i, { rows: l, minColumns: a }), [i, x, l, a]);
        return (
          (0, o.useEffect)(() => {
            let e = () => {
              f.current && h(f.current.clientWidth / a);
            };
            return (
              e(),
              window.addEventListener('resize', e),
              () => {
                window.removeEventListener('resize', e);
              }
            );
          }, [a]),
          (0, o.useEffect)(() => {
            f.current && (f.current.scrollLeft = f.current.scrollWidth);
          }, [_]),
          (0, r.jsxs)('div', {
            className: 'flex min-w-0',
            children: [
              (0, r.jsxs)('div', {
                className: 'bg-bg w-[5.2rem] flex-none py-2 px-1 rounded-md space-y-1.5 md:w-[4.2rem]',
                children: [
                  (0, r.jsx)('div', {
                    onClick: () => b(!x),
                    className: 'bg-white rounded-full text-red-500 flex justify-center items-center cursor-pointer',
                    children: x
                      ? (0, r.jsx)('div', {
                          className:
                            'flex justify-center items-center w-6 h-6 ring-[0.1875rem] ring-red-500 ring-inset rounded-full font-bold md:w-4 md:h-4',
                        })
                      : (0, r.jsx)('div', {
                          className:
                            'flex justify-center items-center w-6 h-6 bg-red-500 text-white text-[1.25rem] rounded-full font-bold md:w-4 md:h-4 md:text-base',
                          children: 'B',
                        }),
                  }),
                  (0, r.jsxs)('div', {
                    className: 'flex justify-between items-center px-1',
                    children: [
                      (0, r.jsx)('div', { className: 'w-4 h-4 bg-red-500 rounded-full md:w-3 md:h-3' }),
                      (0, r.jsx)('div', {
                        className: 'text-base font-semibold md:text-sm',
                        children: i.filter((e) => 'meron' === e).length,
                      }),
                    ],
                  }),
                  (0, r.jsxs)('div', {
                    className: 'flex justify-between items-center px-1',
                    children: [
                      (0, r.jsx)('div', { className: 'w-4 h-4 bg-green-500 rounded-full md:w-3 md:h-3' }),
                      (0, r.jsx)('div', {
                        className: 'text-base font-semibold md:text-sm',
                        children: i.filter((e) => 'bdd' === e).length,
                      }),
                    ],
                  }),
                  (0, r.jsxs)('div', {
                    className: 'flex justify-between items-center px-1',
                    children: [
                      (0, r.jsx)('div', { className: 'w-4 h-4 bg-blue-500 rounded-full md:w-3 md:h-3' }),
                      (0, r.jsx)('div', {
                        className: 'text-base font-semibold md:text-sm',
                        children: i.filter((e) => 'wala' === e).length,
                      }),
                    ],
                  }),
                ],
              }),
              (0, r.jsx)('div', {
                className: 'flex-1 min-w-0 ml-2 bg-white h-[8rem] rounded-md border border-black/10 md:h-[7rem]',
                children: (0, r.jsx)('div', {
                  ref: f,
                  className: 'w-full h-full overflow-x-auto cursor-grab select-none',
                  onMouseDown: v,
                  onMouseMove: j,
                  onMouseUp: w,
                  onMouseLeave: y,
                  children: (0, r.jsx)('div', {
                    className: 'flex flex-col h-full min-w-max',
                    children: _.map((e, t) =>
                      (0, r.jsx)(
                        'div',
                        {
                          className: 'flex flex-1 border-b border-black/10 last:border-b-0',
                          children: e.map((e, t) =>
                            (0, r.jsx)(
                              'div',
                              {
                                style: { width: p > 0 ? ''.concat(p, 'px') : void 0 },
                                className:
                                  'h-full flex items-center justify-center border-r border-black/10 last:border-r-0 flex-shrink-0',
                                children: (0, r.jsx)(u, { value: e, bankerInsight: x }),
                              },
                              t,
                            ),
                          ),
                        },
                        t,
                      ),
                    ),
                  }),
                }),
              }),
            ],
          })
        );
      }
      var b = s(10903);
      let f = (0, b.U)()((e, t) => ({
        cockfightChips: [200, 500, 1e3, 2e3],
        sicboChips: [200, 500, 1e3, 2e3],
        setSelectedChips: (t, s) => e('cockfight' === t ? { cockfightChips: s } : { sicboChips: s }),
        getSelectedChips: (e) => ('cockfight' === e ? t().cockfightChips : t().sicboChips),
      }));
      var p = s(55153);
      let h = (0, b.U)()(() => ({
        isDoubleColumnMode: !0,
        tables: [],
        tableIndexes: [],
        authenticated: !1,
        showDefaultChipsPopup: !1,
        showBetHistoryPopup: !1,
        showAddChipPopup: !1,
        popupTableId: null,
        showInfoOptionsPopup: !1,
        showMatchHistoryPopup: !1,
        showTermsPopup: !1,
        showAnnouncementInfoPopup: !1,
        infoTableId: null,
        infoGameType: null,
        allGameStatus: {},
      }));
      var g = s(63215);
      function v(e) {
        let { onChipSelect: t, disabled: s = !1 } = e,
          { cockfightChips: l } = f();
        (0, p.T_)();
        let a = [
            '/images/chip1.png',
            '/images/chip2.png',
            '/images/chip3.png',
            '/images/chip4.png',
            '/images/chip5.png',
          ],
          i = [
            ...l.map((e, t) => ({ amount: e.toString(), icon: a[t] })),
            { amount: '+', icon: '/images/chip5.png' },
          ].splice(0, 5),
          [n, c] = (0, o.useState)(0);
        (0, o.useEffect)(() => {
          var e, s;
          t(
            (null === (e = i[0]) || void 0 === e ? void 0 : e.amount) === 'max'
              ? 1 / 0
              : Number((null === (s = i[0]) || void 0 === s ? void 0 : s.amount) || 0),
          );
        }, [l]);
        let d = (e) => {
          var r, l, a;
          if ((null === (r = i[e]) || void 0 === r ? void 0 : r.amount) === '+' || (n === e && e === i.length - 1)) {
            h.setState({ showAddChipPopup: !0 });
            return;
          }
          s ||
            (c(e),
            t(
              (null === (l = i[e]) || void 0 === l ? void 0 : l.amount) === 'max'
                ? 1 / 0
                : Number((null === (a = i[e]) || void 0 === a ? void 0 : a.amount) || 0),
            ));
        };
        return (0, r.jsx)(r.Fragment, {
          children: (0, r.jsx)('div', {
            className: 'w-full flex justify-center gap-4 items-center select-none pb-1.5 md:gap-2.5 md:pb-1',
            children: i.map((e, t) =>
              (0, r.jsxs)(
                'div',
                {
                  onClick: () => d(t),
                  className: (0, g.cn)(
                    'z-[1] relative w-[4.4rem] h-[3.6rem] flex justify-center items-center md:w-[3.52rem] md:h-[2.88rem]',
                    s ? 'cursor-not-allowed grayscale' : 'cursor-pointer grayscale-0',
                    n === t ? 'drop-shadow-[0_0_8px_#EFDEAA]' : '',
                  ),
                  children: [
                    (0, r.jsx)('img', { src: e.icon, className: 'absolute inset-0' }),
                    (0, r.jsx)('div', {
                      className:
                        'relative text-2xl font-anton text-black font-bold uppercase leading-10 select-none pointer-events-none mb-1 text-stroke-white-3 rounded-md px-1 md:text-lg md:tracking-tighter',
                      children: '+' === e.amount ? '+' : e.amount,
                    }),
                  ],
                },
                t,
              ),
            ),
          }),
        });
      }
      function j(e) {
        let { tableIndex: t, className: s } = e,
          { tables: l, tableIndexes: a, allGameStatus: i } = h(),
          n = (0, o.useMemo)(() => {
            if (l.length < 6) {
              let e = Array(6 - l.length).fill({ id: null });
              return [...l, ...e];
            }
            return l;
          }, [l]),
          c = (0, o.useCallback)(
            (e) => {
              h.setState((s) => {
                if (s.tableIndexes.includes(e)) return s;
                let r = [...s.tableIndexes];
                return ((r[r.indexOf(t)] = e), { tableIndexes: r });
              });
            },
            [a, t],
          ),
          d = (0, o.useCallback)(
            (e) => {
              if (!e) return '';
              let t = i[e];
              return t
                ? 'betting' === t.status && t.stopBettingSoon
                  ? 'bg-[#F97316]'
                  : 'betting' === t.status
                    ? 'bg-[#22C55E]'
                    : 'running' === t.status
                      ? 'bg-[#EF4444]'
                      : ''
                : '';
            },
            [i],
          ),
          m = (0, o.useCallback)(
            (e) => {
              if (!e) return '';
              let t = i[e];
              return t
                ? 'betting' === t.status && t.stopBettingSoon
                  ? 'text-[#F97316]'
                  : 'betting' === t.status
                    ? 'text-[#22C55E]'
                    : 'running' === t.status
                      ? 'text-[#EF4444]'
                      : ''
                : '';
            },
            [i],
          );
        return (0, r.jsx)('div', {
          className: (0, g.cn)('w-full relative flex gap-1 overflow-x-auto scrollbar-hide', s),
          children: n.map((e, s) =>
            (0, r.jsxs)(
              'div',
              {
                onClick: () => e.id && c(s),
                className: (0, g.cn)(
                  'table-choose-item-bg relative flex-shrink-0 min-w-[3.2rem] p-[0.5px] h-[1.875rem] cursor-pointer rounded-md overflow-hidden md:h-[1.5rem]',
                ),
                children: [
                  e.id &&
                    s != t &&
                    (0, r.jsx)(
                      'span',
                      {
                        className: (0, g.cn)(
                          'absolute top-0 left-1/2 h-[3px] w-full -translate-x-1/2 rounded-full animate-pulse [animation-duration:1.2s] [animation-iteration-count:3]',
                          d(e.id),
                        ),
                      },
                      ''.concat(e.id, '-').concat(d(e.id)),
                    ),
                  (0, r.jsx)('div', {
                    className: (0, g.cn)(
                      'w-full h-full flex items-center justify-center text-center text-neutral-400 rounded-md px-1 text-2xs font-bold font-montserrat uppercase leading-snug md:text-3xs',
                      t === s ? 'bg-btn-gradient' : 'bg-[#2A2A2A]',
                      t === s && m(e.id),
                    ),
                    children: e.name || '-',
                  }),
                ],
              },
              s,
            ),
          ),
        });
      }
      var w = s(99819);
      function y() {
        let [e, t] = (0, o.useState)(!1),
          s = localStorage.getItem('locale') || 'vi-VN',
          {
            sendMessage: r,
            readyState: l,
            lastJsonMessage: a,
          } = (0, w.ZP)(window.__APP_CONFIG__.WS_URL, {
            share: !0,
            shouldReconnect: () => !0,
            reconnectInterval: 3e3,
            reconnectAttempts: 99999,
            queryParams: { lang: s },
          }),
          i = () => {
            r(JSON.stringify({ type: 'ping' }));
          };
        return (
          (0, o.useEffect)(() => {
            if ((console.log('readyState', l), l === w.kQ.OPEN)) {
              (console.log('WebSocket connected'), t(!0));
              let e = setInterval(i, 1e4);
              return () => {
                clearInterval(e);
              };
            }
            {
              (console.log('WebSocket connected'), t(!1));
              let e = setInterval(i, 1e4);
              return () => {
                clearInterval(e);
              };
            }
          }, [l]),
          { sendMessage: r, readyState: l, lastJsonMessage: a, connected: e }
        );
      }
      var N = s(62629),
        _ = s(38733),
        k = s(66706);
      let A = () => crypto.randomUUID();
      function C(e) {
        let { streamUrl: t, tcLiveLicenseUrl: s, className: l = '' } = e,
          a = (0, p.T_)(),
          i = (0, o.useRef)(null),
          n = (0, o.useRef)(null),
          [c, d] = (0, o.useState)(!1),
          [m, u] = (0, o.useState)(''),
          [x, b] = (0, o.useState)(!1),
          [f, h] = (0, o.useState)([]),
          [g, v] = (0, o.useState)(!0),
          j = (e) => {
            h((t) => [...t.slice(-9), ''.concat(new Date().toLocaleTimeString(), ': ').concat(e)]);
          },
          w = async () => {
            if (i.current)
              try {
                (d(!0),
                  u(''),
                  j('初始化TCPlayer...'),
                  n.current && (n.current.pause(), (i.current.innerHTML = ''), (n.current = null)));
                let e = 'tcplayer-'.concat(A());
                ((i.current.innerHTML = '<video id="'.concat(
                  e,
                  '" style="width:100%;height:100%;object-fit:contain;object-position:center;" preload="auto" autoplay playsinline webkit-playsinline></video>',
                )),
                  j('使用WebRTC URL: '.concat(t)));
                await new Promise((resolve) => setTimeout(resolve, 500));
                let r = new window.TCPlayer(e, {
                  sources: [{ src: t, type: 'webrtc' }],
                  licenseUrl: s,
                  autoplay: !0,
                  muted: !0,
                  poster: '',
                  width: '100%',
                  height: '100%',
                  webrtcConfig: {
                    connectRetryCount: 30,
                    connectRetryDelay: 1,
                    receiveVideo: !0,
                    receiveAudio: !0,
                    showLog: !0,
                  },
                  controls: !1,
                  language: 'en',
                });
                (r.on('error', async (e) => {
                  if (r.error() && r.error().code === 52) return;
                  console.error('error:', e);
                  let t = document.querySelector('.vjs-error-display');
                  t && (t.style.display = 'none');
                  let s = document.querySelector('.tcp-loading-spinner');
                  (s && (s.style.display = 'none'), u('Error'));
                }),
                  (n.current = r),
                  j('TCPlayer创建完成'));
              } catch (e) {
                (console.error('创建TCPlayer失败:', e), j('创建播放器失败'), u('创建播放器失败: ' + e.message), d(!1));
              }
          };
        (0, o.useEffect)(() => {
          t && s && w();
        }, [t, s]);
        let y = (e) => {
          (v(e), n.current && n.current.muted(e));
        };
        return (0, r.jsxs)('div', {
          className: 'relative '.concat(l),
          children: [
            (0, r.jsxs)('div', {
              className:
                'absolute z-[10] right-6 top-24 flex flex-col justify-center items-center gap-6 text-white md:right-4 md:top-20',
              children: [
                g
                  ? (0, r.jsx)(N.Z, {
                      onClick: () => y(!1),
                      className: 'w-6 cursor-pointer drop-shadow-[0_0_4px_rgba(0,0,0,0.6)]',
                    })
                  : (0, r.jsx)(_.Z, {
                      onClick: () => y(!0),
                      className: 'w-6 cursor-pointer drop-shadow-[0_0_4px_rgba(0,0,0,0.6)]',
                    }),
                (0, r.jsx)(k.Z, { onClick: () => w(), className: 'w-6 cursor-pointer' }),
              ],
            }),
            (0, r.jsx)('div', {
              ref: i,
              className: 'w-full h-full object-cover bg-black overflow-hidden',
              children:
                (!t || m) &&
                (0, r.jsx)('div', {
                  className: 'flex items-center justify-center h-full text-white',
                  children: (0, r.jsx)('div', {
                    className: 'text-center',
                    children: a('common.liveBroadcastUnavailable'),
                  }),
                }),
            }),
          ],
        });
      }
      var S = (0, o.memo)(
          function (e) {
            let { ...t } = e,
              { table: s } = t,
              l = (0, p.T_)(),
              [a, i] = (0, o.useState)(''),
              [n, c] = (0, o.useState)('');
            return (console.log('[Live] Component rendered', { tableId: null == s ? void 0 : s.id }),
            (0, o.useEffect)(
              () => (
                console.log('[Live] Component mounted'),
                () => {
                  console.log('[Live] Component unmounted');
                }
              ),
              [],
            ),
            (0, o.useEffect)(() => {
              s && s.liveRooms && s.liveRooms.length > 0
                ? (i(s.liveRooms[0].pull_url), c(s.liveRooms[0].tc_live_license_url))
                : i('');
            }, [s]),
            0 === s.online_status)
              ? (0, r.jsx)('div', {
                  className: 'flex flex-1 self-stretch justify-center items-center',
                  children: (0, r.jsx)('div', {
                    className: 'relative w-full aspect-[16/9] max-w-[64rem] max-h-[36rem]',
                    children: s.annc_img
                      ? (0, r.jsxs)(r.Fragment, {
                          children: [
                            (0, r.jsx)('img', {
                              src: s.annc_img,
                              alt: 'Offline',
                              className: 'w-full h-full object-cover',
                            }),
                            s.annc_text &&
                              (0, r.jsx)('div', {
                                className:
                                  'absolute bottom-0 left-0 right-0 flex justify-center items-center p-4 pt-16 bg-gradient-to-t from-black/80 to-transparent',
                                children: (0, r.jsx)('p', {
                                  className:
                                    'text-xl text-white font-semibold text-center text-stroke-2 whitespace-pre-line',
                                  children: s.annc_text,
                                }),
                              }),
                          ],
                        })
                      : (0, r.jsx)('div', {
                          className:
                            'absolute top-0 bottom-0 left-0 right-0 flex justify-center items-center p-4 pt-16 bg-gradient-to-t from-black/80 to-transparent',
                          children: (0, r.jsx)('p', {
                            className: 'text-xl text-white font-semibold text-center text-stroke-2 whitespace-pre-line',
                            children: s.annc_text || l('common.tableOffline'),
                          }),
                        }),
                  }),
                })
              : (0, r.jsx)('div', {
                  className: 'flex flex-1 self-stretch justify-center items-center',
                  children: (0, r.jsx)(C, {
                    streamUrl: a,
                    tcLiveLicenseUrl: n,
                    className: 'w-full aspect-[16/9] max-w-[64rem] max-h-[36rem]',
                  }),
                });
          },
          (e, t) => {
            var s, r, l, a, i, n;
            return (
              (null === (s = e.table) || void 0 === s ? void 0 : s.id) ===
                (null === (r = t.table) || void 0 === r ? void 0 : r.id) &&
              (null === (l = e.table) || void 0 === l ? void 0 : l.online_status) ===
                (null === (a = t.table) || void 0 === a ? void 0 : a.online_status) &&
              (null === (i = e.table) || void 0 === i ? void 0 : i.status) ===
                (null === (n = t.table) || void 0 === n ? void 0 : n.status)
            );
          },
        ),
        I = s(21160),
        P = s(43216),
        E = s(41550),
        T = s(12092),
        D = s(9521);
      let M = (e) => {
        let { ...t } = e,
          { visible: s, settleMsg: l, onClose: a } = t,
          { net: i, title: n, winMessage: o, loseMessage: c, breakEvenMessage: d } = l,
          m = i > 0,
          u = 0 === i;
        return (0, r.jsxs)('div', {
          className: ''.concat(
            s ? 'animate-enter' : 'animate-leave',
            ' max-w-md w-full shadow-lg bg-black/50 backdrop-blur-md border border-white/20 rounded-xl flex items-center gap-6 px-6 py-4 md:w-9/10 md:mx-auto md:px-3 md:gap-3 md:py-2',
          ),
          children: [
            (0, r.jsx)('div', {
              className: 'flex flex-col justify-center items-center py-4 gap-4',
              children:
                m || u
                  ? (0, r.jsx)(T.Z, { className: 'w-8 h-8 text-green-500 md:w-5 md:h-5' })
                  : (0, r.jsx)(D.Z, { className: 'w-8 h-8 text-red-500 md:w-5 md:h-5' }),
            }),
            (0, r.jsxs)('div', {
              className: 'flex flex-col gap-2 flex-auto',
              children: [
                (0, r.jsx)('div', { className: 'text-white text-lg font-semibold md:text-xs', children: n }),
                (0, r.jsx)('div', { className: 'text-white text-base md:text-2xs', children: m ? o : u ? d : c }),
              ],
            }),
            (0, r.jsx)(E.O, {
              className: 'cursor-pointer',
              onPress: a,
              children: (0, r.jsx)('img', { src: '/images/x-close.svg', className: 'w-6 h-6' }),
            }),
          ],
        });
      };
      var O = s(5217),
        Z = s(78962),
        R = s(16463),
        F = s(34446),
        L = s(42186),
        H = s(83222);
      function B(e) {
        let { tableIndex: t } = e,
          s = (0, p.T_)(),
          [l, c] = (0, o.useState)({}),
          [m, u] = (0, o.useState)(!1),
          { user: b } = (0, I.L)(),
          [f, w] = (0, o.useState)(0),
          { tables: N } = h(),
          _ = N[t],
          k = _.id;
        ((0, R.useRouter)(), (0, H.E)());
        let { sendMessage: A, lastJsonMessage: C } = y(),
          E = (0, o.useRef)(''),
          T = (0, o.useRef)(null),
          [D, B] = (0, o.useState)(null),
          [U, z] = (0, o.useState)(0),
          [G, W] = (0, o.useState)(0),
          [J, X] = (0, o.useState)(!0),
          [Y, q] = (0, o.useState)(null),
          [V, K] = (0, o.useState)(!1),
          [$, Q] = (0, o.useState)(''),
          ee = (0, o.useCallback)(function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4e3;
            (T.current && clearTimeout(T.current),
              Q(e),
              (T.current = setTimeout(() => {
                (Q(''), (T.current = null));
              }, t)));
          }, []);
        ((0, o.useEffect)(() => {
          try {
            return (
              A(JSON.stringify({ type: 'subscribe', topic: 'table', data: { tableId: k } })),
              c({}),
              B(null),
              X(!1),
              q(null),
              (E.current = null),
              () => {
                (A(JSON.stringify({ type: 'unsubscribe', topic: 'table', data: { tableId: k } })),
                  T.current && clearTimeout(T.current));
              }
            );
          } catch (e) {
            console.error(e);
          }
        }, [k]),
          (0, o.useEffect)(() => {
            D && 'betting' === D.status && !D.is_paused ? X(!0) : X(!1);
          }, [D]),
          (0, o.useEffect)(() => {
            try {
              if (!C) return;
              let { type: t, topic: l, data: a } = C;
              switch (t) {
                case 'subscribed':
                  if ('table' === l && k === a.tableInfo.id) {
                    if ((z(Number(a.balance)), (E.current = C.subscriptionId), a.currentRound)) {
                      let e = a.currentRound;
                      (B(e), e.remaining_seconds && W(e.remaining_seconds));
                    }
                    let e = a.userBets;
                    if (e && Array.isArray(e) && e.length > 0) {
                      let t = {};
                      (e.forEach((e) => {
                        var s;
                        let r =
                          null == _
                            ? void 0
                            : null === (s = _.betOptions) || void 0 === s
                              ? void 0
                              : s.find((t) => t.id === e.bet_option_id);
                        if (r) {
                          let s = r.bet_value;
                          (t[s] || (t[s] = { betOptionId: e.bet_option_id, betAmount: 0, pendingAmount: 0 }),
                            (t[s].betAmount += Number(e.bet_amount || 0)));
                        }
                      }),
                        c(t));
                    } else c({});
                  }
                  break;
                case 'unsubscribed':
                  if (E.current !== C.subscriptionId) return;
                  'table' === l && (E.current = null);
                  break;
                case 'round_created':
                  if (E.current !== C.subscriptionId) return;
                  (B(a), c({}));
                  break;
                case 'odds_updated':
                case 'extend_betting_time':
                  if (E.current !== C.subscriptionId) return;
                  B(a);
                  break;
                case 'betting_started':
                  if (E.current !== C.subscriptionId) return;
                  (B(a), c({}), ee(s('game.common.notifications.bettingStarted')));
                  break;
                case 'table_bet_update':
                  if (E.current !== C.subscriptionId) return;
                  B((e) => (e ? { ...e, total_bet_amount: a.total_bet_amount } : null));
                  break;
                case 'betting_stopped_soon':
                  if (E.current !== C.subscriptionId) return;
                  ee(s('game.common.notifications.bettingStoppedSoon'));
                  break;
                case 'betting_stopped':
                  if (E.current !== C.subscriptionId) return;
                  (B(a), ee(s('game.common.notifications.bettingStopped')));
                  break;
                case 'game_result':
                  var e;
                  if (E.current !== C.subscriptionId) return;
                  (B(a),
                    (null === (e = a.cockfightResult) || void 0 === e ? void 0 : e.winner) &&
                      q(a.cockfightResult.winner),
                    ee(s('game.common.notifications.gameResult')));
                  break;
                case 'round_pause':
                  if (E.current !== C.subscriptionId) return;
                  (B((e) => (e ? { ...e, is_paused: a.isPaused } : null)),
                    a.isPaused
                      ? ee(s('game.common.notifications.bettingPaused'))
                      : ee(s('game.common.notifications.bettingResumed')));
                  break;
                case 'round_settled':
                  if (E.current !== C.subscriptionId) return;
                  (P.A.custom(
                    (e) =>
                      (0, r.jsx)(M, {
                        visible: e.visible,
                        settleMsg: {
                          net: a.net,
                          title: s('game.common.settlement.title'),
                          winMessage: s('game.common.settlement.win', { amount: (0, O.xG)(Math.abs(a.net)) }),
                          loseMessage: s('game.common.settlement.lose', { amount: (0, O.xG)(Math.abs(a.net)) }),
                          breakEvenMessage: s('game.common.settlement.breakEven'),
                        },
                        onClose: () => P.A.dismiss(e.id),
                      }),
                    { position: 'bottom-right', duration: 5e3 },
                  ),
                    d.Z.emit('EventUsetBetUpdate', Number(a.balance)));
                  break;
                case 'round_cancelled':
                  if (E.current !== C.subscriptionId) return;
                  (a.reason
                    ? P.A.error(s('game.common.notifications.roundCancelled', { reason: a.reason }))
                    : P.A.error(s('game.common.notifications.refunded')),
                    B(null),
                    d.Z.emit('EventUsetBetUpdate', Number(a.balance)),
                    d.Z.emit('EventUpdatePastRound', a.roundId));
                  break;
                case 'delete_round':
                  if (E.current !== C.subscriptionId) return;
                  (D &&
                    a.roundId === D.id &&
                    (c({}), B(null), q(null), X(!1), P.A.info(s('game.common.notifications.roundDeleted'))),
                    d.Z.emit('EventUpdatePastRound', a.roundId));
                  break;
                case 'result_adjustments':
                  if (E.current !== C.subscriptionId) return;
                  (D && a.id === D.id && B(a), d.Z.emit('EventUpdatePastRound', a.roundId));
                  break;
                case 'table_status_changed':
                  if (E.current !== C.subscriptionId) return;
                  (h.setState((e) => ({
                    tables: e.tables.map((e) =>
                      e.id === k ? { ...e, status: a.status, online_status: a.online_status } : e,
                    ),
                  })),
                    (0 === a.status || 0 === a.online_status) &&
                      P.A.error(s('game.common.notifications.tableOffline')));
                  break;
                case 'bet_placed':
                  if (E.current !== C.subscriptionId) return;
                  if ((K(!1), a && Array.isArray(a) && a.length > 0)) {
                    let e = {};
                    (a.forEach((t) => {
                      var s;
                      let r =
                        null == _
                          ? void 0
                          : null === (s = _.betOptions) || void 0 === s
                            ? void 0
                            : s.find((e) => e.id === t.bet_option_id);
                      if (r) {
                        let s = r.bet_value;
                        (e[s] || (e[s] = { betOptionId: t.bet_option_id, betAmount: 0, pendingAmount: 0 }),
                          (e[s].betAmount += Number(t.bet_amount || 0)));
                      }
                    }),
                      c(e));
                  } else c({});
                  (d.Z.emit('EventUsetBetUpdate', Number(a.balance)),
                    P.A.success(s('game.common.notifications.betPlaced')));
                  break;
                case 'bet_refunded':
                  if (E.current !== C.subscriptionId) return;
                  (c({}), d.Z.emit('EventUsetBetUpdate', Number(a.balance)));
                  break;
                case 'balance_updated':
                  (z(Number(a.balance)), d.Z.emit('EventBalanceChanged', Number(a.balance)));
                  break;
                case 'error':
                  if (E.current !== C.subscriptionId) return;
                  (K(!1),
                    P.A.error(
                      (null == a ? void 0 : a.message)
                        ? s('game.common.notifications.error', { message: a.message })
                        : s('common.error'),
                    ));
              }
            } catch (e) {
              console.error(e);
            }
          }, [C]));
        let et = (0, o.useMemo)(() => {
            let e = (null == _ ? void 0 : _.betOptions) || [];
            return D && D.roundBetOptions
              ? e.map((e) => {
                  var t;
                  let s =
                    null === (t = D.roundBetOptions) || void 0 === t ? void 0 : t.find((t) => t.bet_option_id === e.id);
                  return { ...e, odds: s ? s.odds : e.odds };
                })
              : e;
          }, [_, D]),
          es = (0, o.useCallback)(
            (e) => {
              let t = et.find((t) => t.bet_value.toLowerCase() === e.toLowerCase());
              return !t || !D || ['waiting', 'cancelled'].includes(D.status)
                ? '-'
                : 'bdd' === t.bet_value
                  ? '1:'.concat(Number(t.odds))
                  : t.odds || '0';
            },
            [D, et],
          ),
          er = (0, o.useCallback)(
            (e) => {
              try {
                if (!J || !D) return;
                let t = et.find((t) => t.bet_value.toLowerCase() === e.toLowerCase());
                if (t) {
                  let s = f === 1 / 0 ? U : f;
                  c((r) => {
                    var l, a;
                    return {
                      ...r,
                      [e]: {
                        betOptionId: t.id,
                        betAmount: (null === (l = r[e]) || void 0 === l ? void 0 : l.betAmount) || 0,
                        pendingAmount: ((null === (a = r[e]) || void 0 === a ? void 0 : a.pendingAmount) || 0) + s,
                      },
                    };
                  });
                }
              } catch (e) {
                console.error(e);
              }
            },
            [J, D, et, f, U],
          );
        ((0, o.useCallback)(
          (e, t) => {
            if ((t.stopPropagation(), !J || !D)) {
              P.A.error(s('game.common.errors.cannotBet'));
              return;
            }
            if (f <= 0) {
              P.A.error(s('game.common.errors.selectChip'));
              return;
            }
            let r = f === 1 / 0 ? U : f,
              a = l[e] || { betAmount: 0, pendingAmount: 0 };
            if (
              (a.betAmount,
              a.pendingAmount,
              Object.values(l).reduce((e, t) => e + t.betAmount + t.pendingAmount, 0) + r > U)
            ) {
              P.A.error(s('game.common.errors.insufficientBalance'));
              return;
            }
            let i = et.find((t) => t.bet_value.toLowerCase() === e.toLowerCase());
            i &&
              c((t) => ({
                ...t,
                [e]: { betOptionId: i.id, betAmount: a.betAmount, pendingAmount: a.pendingAmount + r },
              }));
          },
          [J, D, f, U, l, et, s],
        ),
          (0, o.useCallback)(
            (e, t) => {
              if ((t.stopPropagation(), !J || !D)) return;
              let s = l[e];
              if (!s || s.pendingAmount <= 0) return;
              let r = f === 1 / 0 ? U : f;
              c((t) => {
                let l = Math.max(0, s.pendingAmount - r);
                if (0 === l && 0 === s.betAmount) {
                  let { [e]: s, ...r } = t;
                  return r;
                }
                return { ...t, [e]: { ...s, pendingAmount: l } };
              });
            },
            [J, D, f, U, l],
          ));
        let el = (0, o.useCallback)(() => {
            try {
              if (!J || !D) return;
              let e = Object.entries(l)
                .filter((e) => {
                  let [t, s] = e;
                  return s.pendingAmount > 0;
                })
                .map((e) => {
                  let [t, s] = e,
                    r = '0';
                  if (!m) {
                    let e = et.find((e) => e.id === s.betOptionId);
                    r = (null == e ? void 0 : e.odds) || '0';
                  }
                  return { tableId: k, roundId: D.id, betOptionId: s.betOptionId, betAmount: s.pendingAmount, odds: r };
                });
              if (0 === e.length) {
                P.A.error(s('game.common.errors.invalidAmount'));
                return;
              }
              let t = e.reduce((e, t) => e + t.betAmount, 0);
              if (U <= 0 || t > U) {
                P.A.error(s('game.common.errors.insufficientBalance'));
                return;
              }
              (K(!0), A(JSON.stringify({ type: 'place_bet', data: e })));
            } catch (e) {
              console.error(e);
            }
          }, [J, D, l, U, m, et, A, k, s]),
          ea = (0, o.useCallback)(() => {
            c((e) => {
              let t = {};
              return (
                Object.entries(e).forEach((e) => {
                  let [s, r] = e;
                  r.betAmount > 0 && (t[s] = { ...r, pendingAmount: 0 });
                }),
                t
              );
            });
          }, []),
          ei = (0, o.useMemo)(() => Object.values(l).reduce((e, t) => e + t.betAmount, 0), [l]);
        return (
          (0, o.useMemo)(() => {
            if (J) return s('game.cockfight.status.betting');
            if (!D) return s('game.cockfight.status.nextRound');
            switch (D.status) {
              case 'cancelled':
                return s('game.cockfight.status.cancelled');
              case 'finished':
                return s('game.cockfight.status.settlement');
              case 'running':
                return s('game.cockfight.status.running');
              default:
                return s('game.cockfight.status.waiting');
            }
          }, [J, D, s]),
          _ &&
            (0, r.jsxs)('div', {
              className: 'max-w-[34rem] w-full disable-body-scroll',
              children: [
                (0, r.jsx)('div', {
                  onClick: () => (window.location.href = '/'),
                  className:
                    'absolute right-2.5 top-2 z-[10] w-8 h-8 rounded-full hidden justify-center items-center bg-black/60 border border-white/25 backdrop-blur-sm md:flex',
                  children: (0, r.jsx)(i.Z, { className: 'w-4' }),
                }),
                (0, r.jsxs)('div', {
                  className: 'w-full relative',
                  children: [
                    (0, r.jsxs)('div', {
                      className: 'relative',
                      children: [
                        (0, r.jsx)(S, { table: _ }),
                        (0, r.jsx)(F.M, {
                          children:
                            $ &&
                            (0, r.jsx)(L.E.div, {
                              initial: { y: 50, opacity: 0 },
                              animate: { y: 0, opacity: 1 },
                              exit: { y: 50, opacity: 0 },
                              transition: { duration: 0.3, ease: 'easeOut' },
                              className:
                                'absolute left-0 bottom-4 w-full text-black text-base py-1 font-semibold font-montserrat text-center flex justify-center items-center md:text-xs',
                              children: (0, r.jsx)('div', {
                                className: 'game-status-bg py-1 px-2 rounded-md',
                                children: $,
                              }),
                            }),
                        }),
                      ],
                    }),
                    (0, r.jsxs)('div', {
                      className: 'relative mx-auto ring-1 ring-border ring-inset w-full px-2 py-1',
                      children: [
                        (0, r.jsxs)('div', {
                          className: 'flex items-center gap-2 relative overflow-hidden',
                          children: [
                            (0, r.jsx)('div', {
                              className: 'w-full overflow-x-auto scrollbar-hide',
                              children: (0, r.jsx)(j, { className: 'px-1 pr-[10rem] md:pr-[6.5rem]', tableIndex: t }),
                            }),
                            (0, r.jsxs)('div', {
                              onClick: () => (window.location.href = '/game/?game_type=sicbo'),
                              className:
                                'absolute top-0 right-0 flex-none flex items-center justify-end w-[10rem] h-[2.5rem] pl-2 gap-1.5 md:w-[6.5rem] md:h-[1.6rem] md:pl-0',
                              children: [
                                (0, r.jsx)('img', {
                                  src: '/images/rectangle-casino.svg',
                                  className: 'w-full h-full object-cover object-left-top absolute inset-0',
                                }),
                                (0, r.jsx)('img', {
                                  src: '/images/big-small.png',
                                  className: 'relative w-[1.8rem] md:w-[1.42rem]',
                                }),
                                (0, r.jsx)('div', {
                                  className:
                                    'w-[5rem] relative text-white font-normal font-montserrat uppercase text-xs md:w-[3rem] md:text-4xs',
                                  children: s('components.menu.bigSmall'),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, r.jsx)('div', {
                          className: 'w-full flex gap-1 mt-2 md:mt-1',
                          children: ['meron', 'bdd', 'wala'].map((e, t) => {
                            var a, i, n, o;
                            return (0, r.jsx)(
                              'div',
                              {
                                onClick: () => er(e),
                                className: (0, g.cn)(
                                  'h-[12rem] p-0.5 rounded-lg overflow-hidden md:h-[8rem] bg-border-gradient',
                                  1 == t ? 'flex-none w-[9rem] md:w-[7.5rem]' : 'flex-1',
                                  J
                                    ? 'opacity-100 animate-pulse [animation-duration:1.2s] [animation-iteration-count:3]'
                                    : 'opacity-100 bg-border-gradient-disabled',
                                  (null == D
                                    ? void 0
                                    : null === (a = D.cockfightResult) || void 0 === a
                                      ? void 0
                                      : a.winner) === e
                                    ? 'bg-border-gradient opacity-100'
                                    : '',
                                ),
                                children: (0, r.jsx)('div', {
                                  className: 'w-full h-full rounded-lg bg-[#1C1C1C]',
                                  children: (0, r.jsxs)('div', {
                                    className: (0, g.cn)(
                                      'w-full h-full relative rounded-lg flex flex-col items-center justify-between py-2 transition-all md:py-1',
                                      'meron' == e &&
                                        ((null == D
                                          ? void 0
                                          : null === (i = D.cockfightResult) || void 0 === i
                                            ? void 0
                                            : i.winner) === e
                                          ? 'bg-red-gradient-win animate-pulse [animation-duration:1.2s]'
                                          : J
                                            ? 'bg-red-gradient'
                                            : 'bg-disabled-gradient'),
                                      'bdd' == e &&
                                        ((null == D
                                          ? void 0
                                          : null === (n = D.cockfightResult) || void 0 === n
                                            ? void 0
                                            : n.winner) === e
                                          ? 'bg-cyan-gradient-win animate-pulse [animation-duration:1.2s]'
                                          : J
                                            ? 'bg-cyan-gradient'
                                            : 'bg-disabled-gradient'),
                                      'wala' == e &&
                                        ((null == D
                                          ? void 0
                                          : null === (o = D.cockfightResult) || void 0 === o
                                            ? void 0
                                            : o.winner) === e
                                          ? 'bg-blue-gradient-win animate-pulse [animation-duration:1.2s]'
                                          : J
                                            ? 'bg-blue-gradient'
                                            : 'bg-disabled-gradient'),
                                    ),
                                    children: [
                                      (0, r.jsx)('div', {
                                        className: 'text-center text-2xl font-semibold md:text-xl',
                                        children: es(e),
                                      }),
                                      (0, r.jsx)('div', {
                                        className: 'w-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
                                        children:
                                          l[e] &&
                                          (l[e].betAmount > 0 || l[e].pendingAmount > 0) &&
                                          (0, r.jsx)('div', {
                                            className:
                                              'w-full relative flex justify-center items-center gap-2 transition-all',
                                            children: (0, r.jsxs)('div', {
                                              className:
                                                'w-[2.5rem] h-[1.9rem] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center transition-all md:w-[2rem] md:h-[1.7rem] z-10',
                                              children: [
                                                (0, r.jsx)('img', {
                                                  src: '/images/chip3.png',
                                                  className: 'absolute inset-0',
                                                  alt: '',
                                                }),
                                                (0, r.jsx)('div', {
                                                  className:
                                                    'relative w-full text-center text-3xs bg-black/70 backdrop-blur-sm rounded-full font-semibold font-montserrat text-white border border-white/70 md:text-4xs',
                                                  children: (0, O.uf)(
                                                    Number(l[e].betAmount + l[e].pendingAmount).toFixed(0),
                                                  ),
                                                }),
                                              ],
                                            }),
                                          }),
                                      }),
                                      (0, r.jsx)('div', {
                                        className: 'text-center text-2xl uppercase md:text-lg',
                                        children: s('home.cockfight.'.concat(e)),
                                      }),
                                    ],
                                  }),
                                }),
                              },
                              t,
                            );
                          }),
                        }),
                        (0, r.jsxs)('div', {
                          className: 'w-full h-[6rem] relative flex items-end justify-center -mt-3 md:h-[4.5rem]',
                          children: [
                            (0, r.jsx)('img', {
                              src: '/images/game-sicbo-bet-chips-bg.svg',
                              className: 'w-full object-cover absolute bottom-0',
                            }),
                            (0, r.jsx)(v, { onChipSelect: w, disabled: !J }),
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsxs)('div', {
                      className: 'w-full relative mx-auto border-1 border-border overflow-hidden mt-1 md:w-full',
                      children: [
                        (0, r.jsx)('img', { src: '/images/bet-option-bg.jpg', className: 'absolute w-full h-full' }),
                        (0, r.jsx)('img', {
                          src: '/images/bet-option-header.svg',
                          className: 'absolute w-full left-0 top-0 right-0 object-cover',
                        }),
                        (0, r.jsxs)('div', {
                          className:
                            'relative flex justify-between items-center px-3 py-1.5 gap-2 md:py-1 md:gap-1.5 md:px-1.5',
                          children: [
                            (0, r.jsx)('div', {
                              className:
                                'min-w-20 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded-lg px-3 py-1 md:px-2 md:py-1.5',
                              children: (0, r.jsx)('div', {
                                className: 'gradient-text-t text-base font-bold font-montserrat md:text-xs truncate',
                                children: (null == b ? void 0 : b.username) || '--',
                              }),
                            }),
                            (0, r.jsx)('div', { className: 'flex-1' }),
                            (0, r.jsx)('div', {
                              className:
                                'min-w-20 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded-lg px-3 py-1 md:px-2 md:py-1.5',
                              children: (0, r.jsxs)('div', {
                                className: 'text-base font-semibold gradient-text-t flex items-center gap-1 md:text-xs',
                                children: [
                                  (0, r.jsx)('img', { src: '/images/chip3.png', className: 'w-4 h-4 md:w-3 md:h-3' }),
                                  (0, O.xG)(ei, 0),
                                ],
                              }),
                            }),
                            (0, r.jsxs)('div', {
                              className:
                                'min-w-20 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded-lg px-3 py-1 md:px-2 md:py-1.5',
                              children: [
                                (0, r.jsx)(n.Z, { className: 'w-4 h-4 md:w-3 md:h-3 text-primary flex-shrink-0' }),
                                (0, r.jsx)('span', {
                                  className: 'gradient-text-t text-base font-bold font-montserrat md:text-xs',
                                  children: (0, O.xG)(U, 0),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, r.jsxs)('div', {
                          className: 'relative flex justify-between px-2 gap-1 md:gap-0.5',
                          children: [
                            (0, r.jsx)(a.A, {
                              isIconOnly: !0,
                              onPress: () => h.setState({ showDefaultChipsPopup: !0, popupTableId: k }),
                              className:
                                'bet-btn p-0 w-[3.6rem] h-[3.2rem] bg-[#2A2A2A] md:w-[2.8rem] md:h-[2.6rem] md:bet-btn-sm',
                              children: (0, r.jsx)('img', {
                                src: '/images/bet-choose-chip.png',
                                className: 'w-[1.8rem] md:w-[1.5rem]',
                              }),
                            }),
                            (0, r.jsxs)(a.A, {
                              className:
                                'bet-btn flex-1 p-0 px-1 gap-0.5 w-[7.8rem] h-[3.2rem] bg-[#2A2A2A] md:w-[6.3rem] md:h-[2.5rem]',
                              onPress: () => u(!m),
                              children: [
                                (0, r.jsxs)('div', {
                                  className:
                                    'flex-none w-[1.74rem] h-[1rem] relative flex items-center justify-center md:w-[1.4rem] md:h-[0.8rem]',
                                  children: [
                                    (0, r.jsx)('img', {
                                      src: '/images/any-odds-check.svg',
                                      className: 'w-full h-full absolute inset-0',
                                    }),
                                    (0, r.jsx)('img', {
                                      src: '/images/bet-check.svg',
                                      className: 'w-[1rem] transition-all md:w-[0.8rem] '.concat(
                                        m ? 'opacity-100 scale-100' : 'opacity-0 scale-0',
                                      ),
                                    }),
                                  ],
                                }),
                                (0, r.jsx)(Z.iF, {
                                  mode: 'single',
                                  className: 'font-medium text-primary max-w-[4rem]',
                                  children: s('game.common.anyOdds'),
                                }),
                              ],
                            }),
                            (0, r.jsx)(a.A, {
                              isIconOnly: !0,
                              onPress: el,
                              isDisabled: !J || !Object.values(l).some((e) => e.pendingAmount > 0),
                              isLoading: V,
                              className:
                                'bet-btn p-0 w-[8.28rem] h-[3.2rem] bg-gradient-to-t disabled:opacity-100 md:w-[6.6rem] md:h-[2.5rem] '.concat(
                                  Object.values(l).some((e) => e.pendingAmount > 0) && J
                                    ? 'from-[#F48409] to-[#F6A50D]'
                                    : 'bg-[#2A2A2A]',
                                ),
                              children: (0, r.jsx)('img', {
                                src: '/images/bet-check.svg',
                                className: 'w-[2.2rem] md:w-[1.8rem]',
                              }),
                            }),
                            (0, r.jsx)(a.A, {
                              isIconOnly: !0,
                              onPress: ea,
                              className: 'bet-btn p-0 w-[3.6rem] h-[3.2rem] bg-[#2A2A2A] md:w-[2.75rem] md:h-[2.5rem]',
                              children: (0, r.jsx)('img', { src: '/images/bet-x.svg', className: 'w-[1.3rem] md:w-4' }),
                            }),
                            (0, r.jsx)(a.A, {
                              isIconOnly: !0,
                              onPress: () => h.setState({ showBetHistoryPopup: !0, popupTableId: k }),
                              className: 'bet-btn p-0 w-[3.6rem] h-[3.2rem] bg-[#2A2A2A] md:w-[2.75rem] md:h-[2.5rem]',
                              children: (0, r.jsx)('img', {
                                src: '/images/bet-history.svg',
                                className: 'w-[1.58rem] md:w-[1.2rem]',
                              }),
                            }),
                            (0, r.jsx)(a.A, {
                              isIconOnly: !0,
                              className: 'bet-btn p-0 w-[3.6rem] h-[3.2rem] bg-[#2A2A2A] md:w-[2.75rem] md:h-[2.5rem]',
                              onPress: () => {
                                _ &&
                                  h.setState({
                                    showInfoOptionsPopup: !0,
                                    infoTableId: k,
                                    infoGameType: _.game_type_code,
                                  });
                              },
                              children: (0, r.jsx)('img', {
                                src: '/images/bet-info.svg',
                                className: 'w-[1.5rem] md:w-[1.125rem]',
                              }),
                            }),
                          ],
                        }),
                        (0, r.jsx)('div', {
                          className: 'relative my-2 px-2',
                          children: (0, r.jsx)(x, { tableId: null == _ ? void 0 : _.id, latestResult: Y }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })
        );
      }
      var U = s(70518);
      function z(e) {
        var t;
        let { number: s, className: l } = e,
          a = 1 === s || 4 === s ? 'bg-red-500' : 'bg-black';
        return (0, r.jsx)('div', {
          className: 'p-[0.0625rem] w-4 h-4 bg-white rounded border border-gray-300 '.concat(l || ''),
          children: (0, r.jsx)('div', {
            className: 'relative w-full h-full grid grid-cols-3 grid-rows-3',
            children:
              null ===
                (t = {
                  1: [[1, 1]],
                  2: [
                    [0, 0],
                    [2, 2],
                  ],
                  3: [
                    [0, 0],
                    [1, 1],
                    [2, 2],
                  ],
                  4: [
                    [0, 0],
                    [0, 2],
                    [2, 0],
                    [2, 2],
                  ],
                  5: [
                    [0, 0],
                    [0, 2],
                    [1, 1],
                    [2, 0],
                    [2, 2],
                  ],
                  6: [
                    [0, 0],
                    [0, 2],
                    [1, 0],
                    [1, 2],
                    [2, 0],
                    [2, 2],
                  ],
                }[s]) || void 0 === t
                ? void 0
                : t.map((e, t) =>
                    (0, r.jsx)(
                      'div',
                      {
                        className: 'absolute rounded-full '.concat(a),
                        style: {
                          width: '25%',
                          height: '25%',
                          top: ''.concat(33.33 * e[0] + 16.67, '%'),
                          left: ''.concat(33.33 * e[1] + 16.67, '%'),
                          transform: 'translate(-50%, -50%)',
                        },
                      },
                      t,
                    ),
                  ),
          }),
        });
      }
      let G = (e) => {
          let { amount: t, hasNew: s } = e;
          return (0, r.jsxs)('div', {
            className:
              'w-[2.5rem] h-[1.9rem] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center transition-all md:w-[2rem] md:h-[1.7rem] z-10',
            children: [
              (0, r.jsx)('img', { src: '/images/chip3.png', className: 'absolute inset-0', alt: '' }),
              (0, r.jsx)('div', {
                className:
                  'relative w-full text-center text-3xs bg-black/70 backdrop-blur-sm rounded-full font-semibold font-montserrat text-white border border-white/70 md:text-4xs',
                children: (0, O.uf)(t),
              }),
            ],
          });
        },
        W = () =>
          (0, r.jsx)('div', {
            className: 'absolute inset-0 sicbo-win-option-bg rounded-sm animate-[pulse_0.8s_ease-out_infinite]',
          }),
        J = () => (0, r.jsx)('div', { className: 'absolute inset-0 bg-black/40 rounded-sm z-[2]' });
      function X(e) {
        let { betOptions: t, totalAmount: s, newAmount: l, onSelect: a, disabled: i = !1, sicboResult: n = null } = e,
          o = (0, p.T_)(),
          c = (e) => Number(e).toString(),
          d = (e) => {
            if (!n) return !1;
            let {
                dice1: t,
                dice2: s,
                dice3: r,
                total_points: l,
                is_small: a,
                is_odd: i,
                is_triple: o,
                triple_number: c,
              } = n,
              d = [t, s, r].sort((e, t) => e - t);
            switch (e.bet_type) {
              case 'big_small':
                return ('big' === e.bet_value && !a && !o) || ('small' === e.bet_value && !!a && !o);
              case 'odd_even':
                return ('odd' === e.bet_value && !!i && !o) || ('even' === e.bet_value && !i && !o);
              case 'total_points':
                return l === parseInt(e.bet_value);
              case 'specific_triple':
                return !!o && c === parseInt(e.bet_value);
              case 'any_triple':
                return !!o;
              case 'specific_double': {
                let t = parseInt(e.bet_value);
                return d.filter((e) => e === t).length >= 2;
              }
              case 'dice_combination': {
                let [t, s] = e.bet_value.split('-').map(Number);
                return d.includes(t) && d.includes(s);
              }
              case 'single_dice': {
                let t = parseInt(e.bet_value);
                return d.includes(t);
              }
              default:
                return !1;
            }
          },
          m = (e) => t.filter((t) => t.bet_type === e),
          u = (e, s) => t.find((t) => t.bet_type === e && t.bet_value === s),
          x = m('specific_double'),
          b = m('any_triple'),
          f = m('specific_triple');
        m('dice_combination');
        let h = u('big_small', 'small'),
          g = u('big_small', 'big'),
          v = u('odd_even', 'odd'),
          j = u('odd_even', 'even');
        b[0];
        let w = (e) => {
          let t = e.sort((e, t) => parseInt(e.bet_value) - parseInt(t.bet_value));
          return [t.slice(0, 3), t.slice(3, 6)];
        };
        w(x);
        let y = w(f);
        return (0, r.jsxs)('div', {
          className: 'w-full space-y-0.5 font-montserrat relative select-none',
          children: [
            i && (0, r.jsx)(J, {}),
            (0, r.jsxs)('div', {
              className: 'w-full flex gap-[3px]',
              children: [
                (0, r.jsx)('div', {
                  className: 'flex w-[8.95rem] md:w-[7.2rem]',
                  children:
                    g &&
                    (0, r.jsxs)('div', {
                      onClick: () => !i && a(g.id),
                      className:
                        'flex-1 bg-sicbo-option-border-lg bg-sicbo-red-gradient rounded-sm pt-4 pb-3 flex flex-col items-center justify-between cursor-pointer transition-all relative overflow-hidden md:pt-4 md:pb-3 '.concat(
                          d(g) ? 'z-10' : '',
                        ),
                      children: [
                        d(g) && (0, r.jsx)(W, {}),
                        (0, r.jsx)('div', {
                          className: 'font-bold text-2xl relative md:text-xl '.concat(
                            d(g) ? 'text-black' : 'text-white',
                          ),
                          children: o('game.sicbo.betOptions.big'),
                        }),
                        (0, r.jsxs)('div', {
                          className: 'text-sm font-semibold tracking-widest relative md:text-3xs '.concat(
                            d(g) ? 'text-black' : 'text-[#FFF6D7]',
                          ),
                          children: ['1:', c(g.odds)],
                        }),
                        s(g.id) > 0 && (0, r.jsx)(G, { amount: s(g.id), hasNew: l(g.id) > 0 }),
                      ],
                    }),
                }),
                (0, r.jsx)('div', {
                  className: 'flex-3 flex flex-col gap-0.5 md:flex-2',
                  children: (0, r.jsx)('div', {
                    className:
                      'w-full flex-1 self-stretch flex justify-center items-center gap-0.5 rounded-sm overflow-hidden',
                    children: y.map((e, t) =>
                      (0, r.jsx)(
                        'div',
                        {
                          className: 'flex flex-col flex-1 gap-0.5 self-stretch relative',
                          children: e.map((e, t) =>
                            (0, r.jsxs)(
                              'div',
                              {
                                onClick: () => !i && a(e.id),
                                className:
                                  'relative flex bg-sicbo-option-border-sm bg-[#34585E] flex-col flex-1 items-center cursor-pointer overflow-hidden transition-all '.concat(
                                    d(e) ? 'z-10' : '',
                                  ),
                                children: [
                                  d(e) && (0, r.jsx)(W, {}),
                                  (0, r.jsx)('div', {
                                    className: 'bg-sicbo-odds rounded-sm self-stretch flex justify-center items-center',
                                    children: (0, r.jsxs)('div', {
                                      className: 'text-[#FFF6D7] text-3xs font-medium tracking-widest md:text-4xs',
                                      children: ['1:', c(e.odds)],
                                    }),
                                  }),
                                  (0, r.jsxs)('div', {
                                    className: 'flex items-center justify-center gap-1 py-1.5 relative md:py-0.5',
                                    children: [
                                      (0, r.jsx)(z, { number: parseInt(e.bet_value), className: 'relative !w-3 !h-3' }),
                                      (0, r.jsx)(z, { number: parseInt(e.bet_value), className: 'relative !w-3 !h-3' }),
                                      (0, r.jsx)(z, { number: parseInt(e.bet_value), className: 'relative !w-3 !h-3' }),
                                    ],
                                  }),
                                  s(e.id) > 0 && (0, r.jsx)(G, { amount: s(e.id), hasNew: l(e.id) > 0 }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                        },
                        t,
                      ),
                    ),
                  }),
                }),
                (0, r.jsx)('div', {
                  className: 'flex w-[8.95rem] md:w-[7.2rem]',
                  children:
                    h &&
                    (0, r.jsxs)('div', {
                      onClick: () => !i && a(h.id),
                      className:
                        'flex-1 bg-sicbo-option-border-lg bg-sicbo-blue-gradient rounded-sm pt-4 pb-3 flex flex-col items-center justify-between cursor-pointer transition-all relative overflow-hidden md:pt-4 md:pb-3 '.concat(
                          d(h) ? 'z-10' : '',
                        ),
                      children: [
                        d(h) && (0, r.jsx)(W, {}),
                        (0, r.jsx)('div', {
                          className: 'font-bold text-2xl relative md:text-xl '.concat(
                            d(h) ? 'text-black' : 'text-white',
                          ),
                          children: o('game.sicbo.betOptions.small'),
                        }),
                        (0, r.jsxs)('div', {
                          className: 'text-sm font-semibold tracking-widest relative md:text-3xs '.concat(
                            d(h) ? 'text-black' : 'text-[#FFF6D7]',
                          ),
                          children: ['1:', c(h.odds)],
                        }),
                        s(h.id) > 0 && (0, r.jsx)(G, { amount: s(h.id), hasNew: l(h.id) > 0 }),
                      ],
                    }),
                }),
              ],
            }),
            (0, r.jsxs)('div', {
              className: 'w-full flex gap-0.5',
              children: [
                (0, r.jsx)('div', {
                  className: 'flex-1 flex flex-col gap-0.5',
                  children: [
                    [4, 5, 6, 7, 8, 9, 10],
                    [11, 12, 13, 14, 15, 16, 17],
                  ].map((e, t) =>
                    (0, r.jsx)(
                      'div',
                      {
                        className: 'flex flex-1 gap-0.5',
                        children: e.map((e, t) => {
                          let n = u('total_points', e.toString());
                          return n
                            ? (0, r.jsxs)(
                                'div',
                                {
                                  onClick: () => !i && a(n.id),
                                  className:
                                    'flex-1 h-[3.15rem] relative p-1 bg-sicbo-option-border-sm bg-[#34585E] flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden md:h-[2.2rem] '.concat(
                                      d(n) ? 'z-10' : '',
                                    ),
                                  children: [
                                    d(n) && (0, r.jsx)(W, {}),
                                    (0, r.jsx)('div', {
                                      className: 'font-bold text-lg relative md:text-sm '.concat(
                                        d(n) ? 'text-black' : 'text-white',
                                      ),
                                      children: e,
                                    }),
                                    (0, r.jsxs)('div', {
                                      className: 'text-3xs font-semibold tracking-widest relative md:text-4xs '.concat(
                                        d(n) ? 'text-black' : 'text-[#FFF6D7]',
                                      ),
                                      children: ['1:', c(n.odds)],
                                    }),
                                    s(n.id) > 0 && (0, r.jsx)(G, { amount: s(n.id), hasNew: l(n.id) > 0 }),
                                  ],
                                },
                                e,
                              )
                            : null;
                        }),
                      },
                      t,
                    ),
                  ),
                }),
                (0, r.jsxs)('div', {
                  className: 'flex flex-col gap-0.5 w-[8.95rem] md:w-[7.2rem]',
                  children: [
                    v &&
                      (0, r.jsxs)('div', {
                        onClick: () => !i && a(v.id),
                        className:
                          'h-[3.15rem] bg-sicbo-option-border-lg bg-[#34585E] rounded-sm flex flex-col items-center justify-between cursor-pointer transition-all relative overflow-hidden p-0.5 md:h-[2.2rem] '.concat(
                            d(v) ? 'z-10' : '',
                          ),
                        children: [
                          d(v) && (0, r.jsx)(W, {}),
                          (0, r.jsx)('div', {
                            className: 'font-bold text-lg relative md:text-sm '.concat(
                              d(v) ? 'text-black' : 'text-white',
                            ),
                            children: o('game.sicbo.betOptions.odd'),
                          }),
                          (0, r.jsxs)('div', {
                            className: 'text-sm font-semibold tracking-widest relative md:text-3xs '.concat(
                              d(v) ? 'text-black' : 'text-[#FFF6D7]',
                            ),
                            children: ['1:', c(v.odds)],
                          }),
                          s(v.id) > 0 && (0, r.jsx)(G, { amount: s(v.id), hasNew: l(v.id) > 0 }),
                        ],
                      }),
                    j &&
                      (0, r.jsxs)('div', {
                        onClick: () => !i && a(j.id),
                        className:
                          'h-[3.15rem] bg-sicbo-option-border-lg bg-[#34585E] rounded-sm flex flex-col items-center justify-between cursor-pointer transition-all relative overflow-hidden p-0.5 md:h-[2.2rem] '.concat(
                            d(j) ? 'z-10' : '',
                          ),
                        children: [
                          d(j) && (0, r.jsx)(W, {}),
                          (0, r.jsx)('div', {
                            className: 'font-bold text-lg relative md:text-sm '.concat(
                              d(j) ? 'text-black' : 'text-white',
                            ),
                            children: o('game.sicbo.betOptions.even'),
                          }),
                          (0, r.jsxs)('div', {
                            className: 'text-sm font-semibold tracking-widest relative md:text-3xs '.concat(
                              d(j) ? 'text-black' : 'text-[#FFF6D7]',
                            ),
                            children: ['1:', c(j.odds)],
                          }),
                          s(j.id) > 0 && (0, r.jsx)(G, { amount: s(j.id), hasNew: l(j.id) > 0 }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
            (0, r.jsx)('div', {
              className: 'flex bg-sicbo-option-border-sm bg-[#34585E] rounded-sm overflow-hidden',
              children: [1, 2, 3, 4, 5, 6].map((e, t) => {
                let n = u('single_dice', e.toString());
                return n
                  ? (0, r.jsxs)(
                      'div',
                      {
                        onClick: () => !i && a(n.id),
                        className:
                          'relative flex-1 p-2 flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden md:p-1 '.concat(
                            d(n) ? 'z-10' : '',
                          ),
                        children: [
                          d(n) && (0, r.jsx)(W, {}),
                          (0, r.jsx)(z, { number: e, className: 'relative !w-3 !h-3' }),
                          (0, r.jsxs)('div', {
                            className: 'text-3xs font-semibold tracking-widest relative mt-1 md:text-4xs '.concat(
                              d(n) ? 'text-black' : 'text-[#FFF6D7]',
                            ),
                            children: ['1:', c(n.odds)],
                          }),
                          s(n.id) > 0 && (0, r.jsx)(G, { amount: s(n.id), hasNew: l(n.id) > 0 }),
                          t < 5 &&
                            (0, r.jsx)('div', { className: 'absolute h-[70%] border-r border-white/20 right-0' }),
                        ],
                      },
                      'bottom-single-'.concat(e),
                    )
                  : null;
              }),
            }),
          ],
        });
      }
      var Y = s(65563);
      function q(e) {
        let { onChipSelect: t, onOpenDefaultChips: s, disabled: l = !1 } = e,
          { sicboChips: i } = f(),
          n = (0, Y.Z)('(max-width: 47.9375rem)');
        (0, p.T_)();
        let c = [
            '/images/chip1.png',
            '/images/chip2.png',
            '/images/chip3.png',
            '/images/chip4.png',
            '/images/chip5.png',
          ],
          d = [
            ...i.map((e, t) => ({ amount: e.toString(), icon: c[t] })),
            { amount: '+', icon: '/images/chip5.png' },
          ].splice(0, 5),
          [m, u] = (0, o.useState)(0);
        (0, o.useEffect)(() => {
          var e, s;
          t(
            (null === (e = d[0]) || void 0 === e ? void 0 : e.amount) === 'max'
              ? 1 / 0
              : Number((null === (s = d[0]) || void 0 === s ? void 0 : s.amount) || 0),
          );
        }, [i]);
        let x = (e) => {
          var s, r, a;
          if ((null === (s = d[e]) || void 0 === s ? void 0 : s.amount) === '+' || (m === e && e === d.length - 1)) {
            h.setState({ showAddChipPopup: !0 });
            return;
          }
          l ||
            (u(e),
            t(
              (null === (r = d[e]) || void 0 === r ? void 0 : r.amount) === 'max'
                ? 1 / 0
                : Number((null === (a = d[e]) || void 0 === a ? void 0 : a.amount) || 0),
            ));
        };
        return (0, r.jsx)(r.Fragment, {
          children: (0, r.jsxs)('div', {
            className: 'w-full flex justify-center gap-4 items-center select-none pb-1.5 md:gap-2.5 md:pb-1',
            children: [
              n &&
                (0, r.jsx)(a.A, {
                  isIconOnly: !0,
                  onPress: () => h.setState({ showDefaultChipsPopup: !0 }),
                  className: 'bet-btn p-0 w-[3.6rem] h-[3.2rem] bg-[#2A2A2A] md:w-[2.8rem] md:h-[2.6rem] md:bet-btn-sm',
                  children: (0, r.jsx)('img', {
                    src: '/images/bet-choose-chip.png',
                    className: 'w-[1.8rem] md:w-[1.5rem]',
                  }),
                }),
              d.map((e, t) =>
                (0, r.jsxs)(
                  'div',
                  {
                    onClick: () => x(t),
                    className: (0, g.cn)(
                      'z-[1] relative w-[4.4rem] h-[3.6rem] flex justify-center items-center md:w-[3.08rem] md:h-[2.52rem]',
                      l ? 'cursor-not-allowed grayscale' : 'cursor-pointer grayscale-0',
                      m === t ? 'drop-shadow-[0_0_8px_#EFDEAA]' : '',
                    ),
                    children: [
                      (0, r.jsx)('img', { src: e.icon, className: 'absolute inset-0' }),
                      (0, r.jsx)('div', {
                        className:
                          'relative text-2xl font-anton text-black font-bold uppercase leading-10 select-none pointer-events-none mb-1 text-stroke-white-3 rounded-md px-1 md:text-lg md:tracking-tighter',
                        children: '+' === e.amount ? '+' : e.amount,
                      }),
                    ],
                  },
                  t,
                ),
              ),
            ],
          }),
        });
      }
      var V = s(62737),
        K = s.n(V);
      function $(e) {
        let { betStartTime: t, betEndTime: s, countdown: l } = e,
          [a, i] = (0, o.useState)(0),
          [n, c] = (0, o.useState)(0);
        if (
          ((0, o.useEffect)(() => {
            if (!s || !t || !l || l <= 0) {
              (i(0), c(0));
              return;
            }
            i(l);
            let e = K()(t),
              r = Math.floor(K()(s).diff(e) / 1e3);
            c(Math.min(100, r > 0 ? (l / r) * 100 : 0));
            let a = setInterval(() => {
              i((e) => {
                let t = Math.max(0, e - 1);
                return (c(Math.min(100, r > 0 ? (t / r) * 100 : 0)), t);
              });
            }, 1e3);
            return () => clearInterval(a);
          }, [t, s, l]),
          !l || l <= 0 || a <= 0)
        )
          return null;
        let d = 2 * Math.PI * 40;
        return (0, r.jsxs)('div', {
          className: 'relative w-16 h-16',
          children: [
            (0, r.jsxs)('svg', {
              className: 'w-full h-full -rotate-90',
              viewBox: '0 0 100 100',
              children: [
                (0, r.jsx)('circle', {
                  cx: '50',
                  cy: '50',
                  r: 40,
                  fill: 'rgba(0, 0, 0, 0.7)',
                  stroke: 'rgba(255, 255, 255, 0.2)',
                  strokeWidth: '8',
                  className: 'backdrop-blur-sm',
                }),
                (0, r.jsx)('circle', {
                  cx: '50',
                  cy: '50',
                  r: 40,
                  fill: 'none',
                  stroke: a > 5 ? '#10b981' : '#ef4444',
                  strokeWidth: '8',
                  strokeLinecap: 'round',
                  strokeDasharray: d,
                  strokeDashoffset: (1 - n / 100) * d,
                  className: 'transition-all duration-1000 ease-linear',
                }),
              ],
            }),
            (0, r.jsx)('div', {
              className: 'absolute inset-0 flex items-center justify-center',
              children: (0, r.jsx)('span', {
                className: 'text-lg font-bold '.concat(a > 5 ? 'text-green-400' : 'text-red-400'),
                children: a,
              }),
            }),
          ],
        });
      }
      let Q = (e, t) => {
        if (0 === e.length)
          return { table: Array.from({ length: t.rows }, () => Array(t.minColumns).fill(null)), columns: [] };
        let s = [],
          r = 0,
          l = 0,
          a = null,
          i = null;
        s[0] = Array(t.rows).fill(null);
        for (let n = 0; n < e.length; n++) {
          let o = e[n],
            c = o.isCancelled ? 'Cancelled' : o.isTriple ? 'Triple' : o.isBig ? 'Big' : 'Small';
          if (0 === n) ((s[0][0] = o), (a = 'Triple' === c || 'Cancelled' === c ? null : c), (l = 0), (r = 0));
          else {
            if ('Triple' === c || 'Cancelled' === c || c === a)
              l < t.rows - 1
                ? (l++, (s[r][l] = o))
                : (null === i && (i = r + 1),
                  s[++r] || (s[r] = Array(t.rows).fill(null)),
                  (s[r][t.rows - 1] = o),
                  (l = t.rows - 1));
            else if (null !== i) {
              let e = !1;
              for (let a = i; a <= r; a++) {
                s[a] || (s[a] = Array(t.rows).fill(null));
                for (let i = 0; i < t.rows; i++)
                  if (null === s[a][i]) {
                    ((s[a][i] = o), (r = a), (l = i), (e = !0));
                    break;
                  }
                if (e) break;
              }
              (e || (s[++r] || (s[r] = Array(t.rows).fill(null)), (s[r][0] = o), (l = 0)), (i = null));
            } else (s[++r] || (s[r] = Array(t.rows).fill(null)), (s[r][0] = o), (l = 0));
            'Triple' !== c && 'Cancelled' !== c && (a = c);
          }
        }
        let n = Math.max(s.length, t.minColumns),
          o = [];
        for (let e = 0; e < n; e++) e < s.length ? o.push(s[e]) : o.push(Array(t.rows).fill(null));
        let c = Array.from({ length: t.rows }, () => Array(n).fill(null));
        return (
          o.forEach((e, t) => {
            e.forEach((e, s) => {
              c[s][t] = e;
            });
          }),
          { table: c, columns: o }
        );
      };
      function ee(e) {
        let { value: t } = e;
        if (!t) return null;
        if (t.isCancelled)
          return (0, r.jsxs)('div', {
            className: 'w-5 h-5 rounded-full border-3 border-red-500 relative md:w-3.5 md:h-3.5 md:border-2',
            children: [
              (0, r.jsx)('div', {
                className: 'absolute inset-0 flex items-center justify-center',
                children: (0, r.jsx)('div', {
                  className: 'w-full h-[0.1875rem] bg-red-500 -rotate-45 origin-center md:h-[0.125rem]',
                }),
              }),
              (0, r.jsx)('div', {
                className: 'absolute inset-0 flex items-center justify-center',
                children: (0, r.jsx)('div', {
                  className: 'w-full h-[0.1875rem] bg-red-500 rotate-45 origin-center md:h-[0.125rem]',
                }),
              }),
            ],
          });
        let s = 'bg-gray-400';
        return (
          (s = t.isTriple ? 'bg-green-600' : t.isBig ? 'bg-red-600' : 'bg-blue-600'),
          (0, r.jsx)('div', {
            className: 'w-5 h-5 rounded-full '.concat(
              s,
              ' text-white font-semibold flex items-center justify-center text-sm md:w-3.5 md:h-3.5 md:text-2xs',
            ),
            children: t.sum,
          })
        );
      }
      function et(e) {
        let { tableId: t, latestResult: s, rows: a = 6, minColumns: i = 9 } = e,
          n = (0, p.T_)(),
          [m, u] = (0, o.useState)([]),
          [x, b] = (0, o.useState)(!0),
          f = (0, o.useRef)(null),
          h = (0, o.useRef)(null),
          [g, v] = (0, o.useState)(0),
          j = (0, o.useRef)({ isDragging: !1, startX: 0, scrollLeft: 0 }),
          w = (0, o.useRef)({ isDragging: !1, startY: 0, scrollTop: 0 }),
          y = (0, o.useCallback)((e) => {
            f.current &&
              ((j.current.isDragging = !0),
              (j.current.startX = e.pageX - f.current.offsetLeft),
              (j.current.scrollLeft = f.current.scrollLeft),
              (f.current.style.cursor = 'grabbing'));
          }, []),
          N = (0, o.useCallback)((e) => {
            if (!j.current.isDragging || !f.current) return;
            e.preventDefault();
            let t = (e.pageX - f.current.offsetLeft - j.current.startX) * 2;
            f.current.scrollLeft = j.current.scrollLeft - t;
          }, []),
          _ = (0, o.useCallback)(() => {
            ((j.current.isDragging = !1), f.current && (f.current.style.cursor = 'grab'));
          }, []),
          k = (0, o.useCallback)(() => {
            ((j.current.isDragging = !1), f.current && (f.current.style.cursor = 'grab'));
          }, []),
          A = (0, o.useCallback)((e) => {
            h.current &&
              ((w.current.isDragging = !0),
              (w.current.startY = e.pageY - h.current.offsetTop),
              (w.current.scrollTop = h.current.scrollTop),
              (h.current.style.cursor = 'grabbing'));
          }, []),
          C = (0, o.useCallback)((e) => {
            if (!w.current.isDragging || !h.current) return;
            e.preventDefault();
            let t = (e.pageY - h.current.offsetTop - w.current.startY) * 2;
            h.current.scrollTop = w.current.scrollTop - t;
          }, []),
          S = (0, o.useCallback)(() => {
            ((w.current.isDragging = !1), h.current && (h.current.style.cursor = 'grab'));
          }, []),
          I = (0, o.useCallback)(() => {
            ((w.current.isDragging = !1), h.current && (h.current.style.cursor = 'grab'));
          }, []),
          P = (0, o.useCallback)(async () => {
            b(!0);
            let { data: e } = await (0, c.IJ)(t, 100);
            (u(
              e.list
                .reverse()
                .map((e) => {
                  if ('cancelled' === e.status)
                    return {
                      dice1: 0,
                      dice2: 0,
                      dice3: 0,
                      sum: 0,
                      isBig: !1,
                      isOdd: !1,
                      isTriple: !1,
                      isCancelled: !0,
                    };
                  let t = e.sicboResult;
                  if (!t) return null;
                  let s = t.dice1,
                    r = t.dice2,
                    l = t.dice3,
                    a = t.total_points;
                  return {
                    dice1: s,
                    dice2: r,
                    dice3: l,
                    sum: a,
                    isBig: 0 === t.is_small && 0 === t.is_triple,
                    isOdd: 1 === t.is_odd,
                    isTriple: 1 === t.is_triple,
                    isCancelled: !1,
                  };
                })
                .filter((e) => null !== e),
            ),
              b(!1));
          }, [t]);
        ((0, o.useEffect)(() => {
          t && P();
        }, [t, P]),
          (0, o.useEffect)(() => {
            let e = () => {
              P();
            };
            return (
              d.Z.on('EventUpdatePastRound', e),
              () => {
                d.Z.off('EventUpdatePastRound', e);
              }
            );
          }, [P]),
          (0, o.useEffect)(() => {
            if (s) {
              let e = s.dice1,
                t = s.dice2,
                r = s.dice3,
                l = s.total_points,
                a = 0 === s.is_small && 0 === s.is_triple,
                i = 1 === s.is_odd && 0 === s.is_triple,
                n = 1 === s.is_triple;
              u((s) => [
                ...s,
                { dice1: e, dice2: t, dice3: r, sum: l, isBig: a, isOdd: i, isTriple: n, isCancelled: !1 },
              ]);
            }
          }, [s]));
        let { table: E } = (0, o.useMemo)(() => Q(m, { rows: a, minColumns: i }), [m, a, i]),
          T = (0, o.useMemo)(() => {
            let e = [...m].reverse(),
              t = Array(Math.max(e.length, a)).fill(null);
            return (
              e.forEach((e, s) => {
                t[s] = e;
              }),
              t
            );
          }, [m, a]);
        ((0, o.useEffect)(() => {
          !x && f.current && (f.current.scrollLeft = f.current.scrollWidth);
        }, [E, x]),
          (0, o.useEffect)(() => {
            !x && h.current && (h.current.scrollTop = 0);
          }, [T, x]));
        let D = (e) =>
          e.isCancelled
            ? '-'
            : e.isTriple
              ? n('game.sicbo.pastResult.labels.triple.short')
              : e.isBig
                ? n('game.sicbo.pastResult.labels.big.short')
                : n('game.sicbo.pastResult.labels.small.short');
        return (
          (0, o.useEffect)(() => {
            let e = () => {
              f.current && v(f.current.clientWidth / i);
            };
            return (
              e(),
              window.addEventListener('resize', e),
              () => {
                window.removeEventListener('resize', e);
              }
            );
          }, [i]),
          (0, r.jsxs)('div', {
            className: 'flex font-montserrat',
            children: [
              (0, r.jsx)('div', {
                className: 'flex-1 flex flex-col bg-bg overflow-hidden border-r rounded-tl-md rounded-bl-md',
                children: (0, r.jsx)('div', {
                  className: 'w-full h-[11rem] bg-white md:h-[6rem]',
                  children: (0, r.jsx)('div', {
                    ref: f,
                    className: 'w-full h-full bg-white border border-black/10 overflow-x-auto cursor-grab select-none',
                    onMouseDown: y,
                    onMouseMove: N,
                    onMouseUp: _,
                    onMouseLeave: k,
                    children: x
                      ? (0, r.jsx)('div', {
                          className: 'flex items-center justify-center h-full',
                          children: (0, r.jsx)(l.c, { size: 'sm' }),
                        })
                      : (0, r.jsx)('div', {
                          className: 'flex flex-col h-full min-w-max',
                          children: E.map((e, t) =>
                            (0, r.jsx)(
                              'div',
                              {
                                className: 'flex flex-1 border-b border-black/10 last:border-b-0',
                                children: e.map((e, t) =>
                                  (0, r.jsx)(
                                    'div',
                                    {
                                      style: { width: g > 0 ? ''.concat(g, 'px') : void 0 },
                                      className:
                                        'h-full flex items-center justify-center border-r border-black/10 last:border-r-0 flex-shrink-0',
                                      children: (0, r.jsx)(ee, { value: e }),
                                    },
                                    t,
                                  ),
                                ),
                              },
                              t,
                            ),
                          ),
                        }),
                  }),
                }),
              }),
              (0, r.jsx)('div', {
                ref: h,
                className:
                  'w-[8.5rem] h-[11rem] flex flex-col bg-white overflow-y-auto cursor-grab select-none rounded-tr-md rounded-br-md md:h-[6rem]',
                onMouseDown: A,
                onMouseMove: C,
                onMouseUp: S,
                onMouseLeave: I,
                children: x
                  ? (0, r.jsx)('div', {
                      className: 'flex items-center justify-center h-full',
                      children: (0, r.jsx)(l.c, { size: 'sm' }),
                    })
                  : (0, r.jsx)('div', {
                      className: 'flex flex-col',
                      children: T.map((e, t) => {
                        if (!e)
                          return (0, r.jsxs)(
                            'div',
                            {
                              className:
                                'flex min-h-[calc(11rem/6)] border-b border-black/10 last:border-b-0 text-sm md:min-h-[calc(6rem/6)] md:text-2xs',
                              children: [
                                (0, r.jsx)('div', {
                                  className:
                                    'flex-1 flex items-center justify-center font-semibold border-r border-black/10',
                                }),
                                (0, r.jsx)('div', {
                                  className:
                                    'flex-1 flex items-center justify-center font-semibold border-r border-black/10',
                                }),
                                (0, r.jsx)('div', {
                                  className:
                                    'flex-1 flex items-center justify-center font-semibold border-r border-black/10',
                                }),
                                (0, r.jsx)('div', {
                                  className:
                                    'flex-1 flex items-center justify-center font-semibold border-r border-black/10',
                                }),
                                (0, r.jsx)('div', {
                                  className: 'flex-1 flex items-center justify-center font-semibold',
                                }),
                              ],
                            },
                            t,
                          );
                        let s = 'text-black',
                          l = 'bg-transparent';
                        return (
                          e.isCancelled
                            ? ((s = 'text-red-600'), (l = 'bg-red-600/20'))
                            : e.isTriple
                              ? ((s = 'text-green-600'), (l = 'bg-green-600/20'))
                              : e.isBig
                                ? ((s = 'text-red-600'), (l = 'bg-red-600/20'))
                                : ((s = 'text-blue-600'), (l = 'bg-blue-600/20')),
                          (0, r.jsx)(
                            'div',
                            {
                              className:
                                'flex min-h-[calc(11rem/6)] border-b border-black/10 last:border-b-0 text-sm md:min-h-[calc(6rem/6)] md:text-2xs',
                              children: e.isCancelled
                                ? (0, r.jsxs)(r.Fragment, {
                                    children: [
                                      (0, r.jsx)('div', {
                                        className:
                                          'flex-1 flex items-center justify-center font-semibold border-r border-black/10 text-red-600',
                                        children: '-',
                                      }),
                                      (0, r.jsx)('div', {
                                        className:
                                          'flex-1 flex items-center justify-center font-semibold border-r border-black/10 text-red-600',
                                        children: '-',
                                      }),
                                      (0, r.jsx)('div', {
                                        className:
                                          'flex-1 flex items-center justify-center font-semibold border-r border-black/10 text-red-600',
                                        children: '-',
                                      }),
                                      (0, r.jsx)('div', {
                                        className:
                                          'flex-1 flex items-center justify-center font-semibold border-r border-black/10 text-red-600',
                                        children: '-',
                                      }),
                                      (0, r.jsx)('div', {
                                        className: 'flex-1 flex items-center justify-center font-semibold '.concat(s),
                                        children: D(e),
                                      }),
                                    ],
                                  })
                                : (0, r.jsxs)(r.Fragment, {
                                    children: [
                                      (0, r.jsx)('div', {
                                        className:
                                          'flex-1 flex items-center justify-center font-semibold border-r border-black/10 '.concat(
                                            e.dice1 <= 3 ? 'text-black' : 'text-green-500',
                                          ),
                                        children: e.dice1,
                                      }),
                                      (0, r.jsx)('div', {
                                        className:
                                          'flex-1 flex items-center justify-center font-semibold border-r border-black/10 '.concat(
                                            e.dice2 <= 3 ? 'text-black' : 'text-green-500',
                                          ),
                                        children: e.dice2,
                                      }),
                                      (0, r.jsx)('div', {
                                        className:
                                          'flex-1 flex items-center justify-center font-semibold border-r border-black/10 '.concat(
                                            e.dice3 <= 3 ? 'text-black' : 'text-green-500',
                                          ),
                                        children: e.dice3,
                                      }),
                                      (0, r.jsx)('div', {
                                        className:
                                          'flex-1 flex items-center justify-center font-semibold border-r border-black/10 '
                                            .concat(s, ' ')
                                            .concat(l),
                                        children: e.sum,
                                      }),
                                      (0, r.jsx)('div', {
                                        className: 'flex-1 flex items-center justify-center font-semibold '.concat(s),
                                        children: D(e),
                                      }),
                                    ],
                                  }),
                            },
                            t,
                          )
                        );
                      }),
                    }),
              }),
            ],
          })
        );
      }
      function es(e) {
        let { tableIndex: t } = e;
        (0, Y.Z)('(max-width: 47.9375rem)');
        let s = (0, p.T_)(),
          [l, i] = (0, o.useState)([]),
          [c, m] = (0, o.useState)([]),
          { user: u } = (0, I.L)(),
          [x, b] = (0, o.useState)(0),
          { tables: f } = h(),
          g = f[t],
          v = g.id;
        ((0, R.useRouter)(), (0, H.E)('/'));
        let { sendMessage: w, lastJsonMessage: N } = y(),
          _ = (0, o.useRef)(''),
          k = (0, o.useRef)(null),
          [A, C] = (0, o.useState)(null),
          [E, T] = (0, o.useState)(0),
          [D, B] = (0, o.useState)(!1),
          [z, G] = (0, o.useState)(!1),
          [W, J] = (0, o.useState)(!1),
          [V, K] = (0, o.useState)(''),
          Q = (0, o.useCallback)(function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4e3;
            (k.current && clearTimeout(k.current),
              K(e),
              (k.current = setTimeout(() => {
                (K(''), (k.current = null));
              }, t)));
          }, []);
        ((0, o.useEffect)(() => {
          try {
            return (
              w(JSON.stringify({ type: 'subscribe', topic: 'table', data: { tableId: v } })),
              i([]),
              m([]),
              C(null),
              B(!1),
              () => {
                (w(JSON.stringify({ type: 'unsubscribe', topic: 'table', data: { tableId: v } })),
                  k.current && clearTimeout(k.current));
              }
            );
          } catch (e) {
            console.error(e);
          }
        }, [v]),
          (0, o.useEffect)(() => {
            A && 'betting' === A.status ? B(!0) : B(!1);
          }, [A]),
          (0, o.useEffect)(() => {
            try {
              if (!N) return;
              let { type: e, topic: t, data: l } = N;
              switch (e) {
                case 'subscribed':
                  if ('table' === t && v === l.tableInfo.id) {
                    if ((T(Number(l.balance)), (_.current = N.subscriptionId), l.currentRound)) {
                      let e = l.currentRound;
                      C(e);
                    }
                    let e = l.userBets;
                    if (e && Array.isArray(e) && e.length > 0) {
                      let t = e.reduce((e, t) => {
                          let s = t.bet_option_id;
                          if (e[s]) e[s].amount += Number(t.bet_amount || 0);
                          else {
                            let r = ee.find((e) => e.id === s);
                            e[s] = {
                              betOptionId: s,
                              betValue: (null == r ? void 0 : r.bet_value) || '',
                              amount: Number(t.bet_amount || 0),
                              odds: (null == r ? void 0 : r.odds) || '0',
                            };
                          }
                          return e;
                        }, {}),
                        s = Object.values(t);
                      m(s);
                    } else m([]);
                    i([]);
                  }
                  break;
                case 'unsubscribed':
                  if (_.current !== N.subscriptionId) return;
                  'table' === t && (_.current = null);
                  break;
                case 'round_created':
                  if (_.current !== N.subscriptionId) return;
                  (C(l), i([]), m([]));
                  break;
                case 'odds_updated':
                case 'extend_betting_time':
                  if (_.current !== N.subscriptionId) return;
                  C(l);
                  break;
                case 'betting_started':
                  if (_.current !== N.subscriptionId) return;
                  (C(l), i([]), m([]), Q(s('game.common.notifications.bettingStarted')));
                  break;
                case 'table_bet_update':
                  if (_.current !== N.subscriptionId) return;
                  C((e) => (e ? { ...e, total_bet_amount: l.total_bet_amount } : null));
                  break;
                case 'betting_stopped_soon':
                  if (_.current !== N.subscriptionId) return;
                  (C(l), Q(s('game.common.notifications.bettingStoppedSoon')));
                  break;
                case 'betting_stopped':
                  if (_.current !== N.subscriptionId) return;
                  (C(l), i([]), Q(s('game.common.notifications.bettingStopped')));
                  break;
                case 'game_result':
                  if (_.current !== N.subscriptionId) return;
                  (C(l), Q(s('game.common.notifications.gameResult')));
                  break;
                case 'round_settled':
                  if (_.current !== N.subscriptionId) return;
                  (P.A.custom(
                    (e) =>
                      (0, r.jsx)(M, {
                        visible: e.visible,
                        settleMsg: {
                          net: l.net,
                          title: s('game.common.settlement.title'),
                          winMessage: s('game.common.settlement.win', { amount: (0, O.xG)(Math.abs(l.net)) }),
                          loseMessage: s('game.common.settlement.lose', { amount: (0, O.xG)(Math.abs(l.net)) }),
                          breakEvenMessage: s('game.common.settlement.breakEven'),
                        },
                        onClose: () => P.A.dismiss(e.id),
                      }),
                    { position: 'bottom-right', duration: 5e3 },
                  ),
                    d.Z.emit('EventUsetBetUpdate', Number(l.balance)));
                  break;
                case 'round_cancelled':
                  if (_.current !== N.subscriptionId) return;
                  (l.reason
                    ? P.A.error(s('game.common.notifications.roundCancelled', { reason: l.reason }))
                    : P.A.error(s('game.common.notifications.refunded')),
                    C(null),
                    d.Z.emit('EventUsetBetUpdate', Number(l.balance)),
                    d.Z.emit('EventUpdatePastRound', l.roundId));
                  break;
                case 'delete_round':
                  if (_.current !== N.subscriptionId) return;
                  (A &&
                    l.roundId === A.id &&
                    (i([]), m([]), C(null), B(!1), P.A.info(s('game.common.notifications.roundDeleted'))),
                    d.Z.emit('EventUpdatePastRound', l.roundId));
                  break;
                case 'result_adjustments':
                  if (_.current !== N.subscriptionId) return;
                  (A && l.id === A.id && C(l), d.Z.emit('EventUpdatePastRound', l.roundId));
                  break;
                case 'table_status_changed':
                  if (_.current !== N.subscriptionId) return;
                  (h.setState((e) => ({
                    tables: e.tables.map((e) =>
                      e.id === v ? { ...e, status: l.status, online_status: l.online_status } : e,
                    ),
                  })),
                    (0 === l.status || 0 === l.online_status) &&
                      P.A.error(s('game.common.notifications.tableOffline')));
                  break;
                case 'bet_placed':
                  if (_.current !== N.subscriptionId) return;
                  if ((G(!1), l && Array.isArray(l) && l.length > 0)) {
                    let e = l.reduce((e, t) => {
                        let s = t.bet_option_id;
                        if (e[s]) e[s].amount += Number(t.bet_amount || 0);
                        else {
                          let r = ee.find((e) => e.id === s);
                          e[s] = {
                            betOptionId: s,
                            betValue: (null == r ? void 0 : r.bet_value) || '',
                            amount: Number(t.bet_amount || 0),
                            odds: (null == r ? void 0 : r.odds) || '0',
                          };
                        }
                        return e;
                      }, {}),
                      t = Object.values(e);
                    m(t);
                  } else m([]);
                  (i([]),
                    d.Z.emit('EventUsetBetUpdate', Number(l.balance)),
                    P.A.success(s('game.common.notifications.betPlaced')));
                  break;
                case 'bet_refunded':
                  if (_.current !== N.subscriptionId) return;
                  (i([]), m([]), d.Z.emit('EventUsetBetUpdate', Number(l.balance)));
                  break;
                case 'balance_updated':
                  (T(Number(l.balance)), d.Z.emit('EventBalanceChanged', Number(l.balance)));
                  break;
                case 'error':
                  if (_.current !== N.subscriptionId) return;
                  (G(!1),
                    P.A.error(
                      (null == l ? void 0 : l.message)
                        ? s('game.common.notifications.error', { message: l.message })
                        : s('common.error'),
                    ));
              }
            } catch (e) {
              console.error(e);
            }
          }, [N]));
        let ee = (0, o.useMemo)(() => (null == g ? void 0 : g.betOptions) || [], [g]),
          es = (0, o.useCallback)(
            (e) => {
              try {
                if (!D || !A) return;
                let t = ee.find((t) => t.id === e);
                if (!t) return;
                for (let e of [
                  { type: 'big_small', values: ['big', 'small'] },
                  { type: 'odd_even', values: ['odd', 'even'] },
                ])
                  if (t.bet_type === e.type) {
                    let r = e.values.find((e) => e !== t.bet_value);
                    if (
                      [...l, ...c].some((t) => {
                        let s = ee.find((e) => e.id === t.betOptionId);
                        return (null == s ? void 0 : s.bet_type) === e.type && (null == s ? void 0 : s.bet_value) === r;
                      })
                    ) {
                      P.A.error(s('game.common.errors.hedgingNotAllowed'));
                      return;
                    }
                  }
                let r = 0;
                if ((r = x === 1 / 0 ? E : x) <= 0) {
                  P.A.error(s('game.common.errors.invalidAmount'));
                  return;
                }
                r > E && (r = E);
                let a = l.findIndex((e) => e.betOptionId === t.id);
                if (a >= 0) {
                  let e = [...l];
                  ((e[a].amount += r), i(e));
                } else i([...l, { betOptionId: t.id, betValue: t.bet_value, amount: r, odds: t.odds }]);
              } catch (e) {
                console.error(e);
              }
            },
            [D, A, ee, x, E, l, c],
          ),
          er = (0, o.useCallback)(() => {
            try {
              if (!D || !A) {
                P.A.error(s('game.common.errors.cannotBet'));
                return;
              }
              if (0 === l.length) {
                P.A.error(s('game.common.errors.selectOption'));
                return;
              }
              let e = l.reduce((e, t) => e + t.amount, 0);
              if (E <= 0 || e > E) {
                P.A.error(s('game.common.errors.insufficientBalance'));
                return;
              }
              let t = l.map((e) => ({
                tableId: v,
                roundId: A.id,
                betOptionId: e.betOptionId,
                betAmount: e.amount,
                odds: '0',
              }));
              (G(!0), w(JSON.stringify({ type: 'place_bet', data: t })));
            } catch (e) {
              console.error(e);
            }
          }, [D, A, l, E, w]),
          el = (0, o.useCallback)(() => {
            i([]);
          }, []);
        (0, o.useCallback)(() => {
          if (!D || !A) {
            P.A.error(s('game.common.errors.cannotBet'));
            return;
          }
          if (0 === l.length) {
            P.A.error(s('game.common.errors.noBetsToRepeat'));
            return;
          }
          let e = l.map((e) => ({ ...e, amount: 2 * e.amount }));
          if (e.reduce((e, t) => e + t.amount, 0) > E) {
            P.A.error(s('game.common.errors.insufficientBalance'));
            return;
          }
          i(e);
        }, [D, A, l, E]);
        let ea = (0, o.useCallback)(() => {
            g && h.setState({ showInfoOptionsPopup: !0, infoTableId: v, infoGameType: g.game_type_code });
          }, [g, v]),
          ei = (0, o.useCallback)(
            (e) => {
              let t = c.find((t) => t.betOptionId === e),
                s = l.find((t) => t.betOptionId === e);
              return ((null == t ? void 0 : t.amount) || 0) + ((null == s ? void 0 : s.amount) || 0);
            },
            [l, c],
          ),
          en = (0, o.useCallback)(
            (e) => {
              let t = l.find((t) => t.betOptionId === e);
              return (null == t ? void 0 : t.amount) || 0;
            },
            [l],
          ),
          eo = (0, o.useMemo)(() => c.reduce((e, t) => e + t.amount, 0), [c]);
        return (
          (0, o.useMemo)(
            () =>
              D
                ? s('game.sicbo.boardMessages.betting')
                : A
                  ? s('game.sicbo.boardMessages.settlement')
                  : s('game.sicbo.boardMessages.nextRound'),
            [D, A, s],
          ),
          g &&
            (0, r.jsxs)('div', {
              className: 'max-w-[34rem] w-full disable-body-scroll',
              children: [
                (0, r.jsxs)('div', {
                  className: 'hidden justify-between items-center gap-2 px-2 py-1 md:flex',
                  children: [
                    (0, r.jsx)('div', {
                      onClick: () => (window.location.href = '/'),
                      className: 'rounded-full hidden justify-center items-center md:flex',
                      children: (0, r.jsx)(U.Z, { className: 'w-5' }),
                    }),
                    (0, r.jsx)('div', {
                      className:
                        'w-20 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded-lg px-3 py-1 md:px-2 md:py-1.5',
                      children: (0, r.jsx)('div', {
                        className: 'gradient-text-t text-base font-bold font-montserrat md:text-xs truncate',
                        children: (null == u ? void 0 : u.username) || '--',
                      }),
                    }),
                    (0, r.jsx)('div', { className: 'flex-1' }),
                    (0, r.jsx)('div', {
                      className:
                        'min-w-20 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded-lg px-3 py-1 md:px-2 md:py-1.5',
                      children: (0, r.jsxs)('div', {
                        className: 'text-base font-semibold gradient-text-t flex items-center gap-1 md:text-xs',
                        children: [
                          (0, r.jsx)('img', { src: '/images/chip3.png', className: 'w-4 h-4 md:w-3 md:h-3' }),
                          (0, O.xG)(eo, 0),
                        ],
                      }),
                    }),
                    (0, r.jsxs)('div', {
                      className:
                        'min-w-20 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded-lg px-3 py-1 md:px-2 md:py-1.5',
                      children: [
                        (0, r.jsx)(n.Z, { className: 'w-4 h-4 md:w-3 md:h-3 text-primary flex-shrink-0' }),
                        (0, r.jsx)('span', {
                          className: 'gradient-text-t text-base font-bold font-montserrat md:text-xs',
                          children: (0, O.xG)(E, 0),
                        }),
                      ],
                    }),
                    (0, r.jsx)(a.A, {
                      isIconOnly: !0,
                      onPress: () => h.setState({ showBetHistoryPopup: !0, popupTableId: v }),
                      className: 'p-0 min-w-0 min-h-0 w-[3.6rem] h-[3.2rem] bg-transparent md:w-[1.8rem] md:h-[1.8rem]',
                      children: (0, r.jsx)('img', {
                        src: '/images/bet-history.svg',
                        className: 'w-[1.58rem] md:w-[1.2rem]',
                      }),
                    }),
                  ],
                }),
                (0, r.jsxs)('div', {
                  className: 'relative w-full mx-auto flex flex-col',
                  children: [
                    (0, r.jsxs)('div', {
                      className: 'relative',
                      children: [
                        (0, r.jsx)(S, { table: g }),
                        A &&
                          'sicbo' === A.game_type_code &&
                          (0, r.jsxs)('div', {
                            className:
                              'absolute bottom-1 right-1 bg-black bg-opacity-50 backdrop-blur-sm text-white font-semibold text-2xs px-3 py-1 rounded-full',
                            children: ['#', null == A ? void 0 : A.round_number],
                          }),
                        (0, r.jsx)(F.M, {
                          children:
                            V &&
                            (0, r.jsx)(L.E.div, {
                              initial: { y: 50, opacity: 0 },
                              animate: { y: 0, opacity: 1 },
                              exit: { y: 50, opacity: 0 },
                              transition: { duration: 0.3, ease: 'easeOut' },
                              className:
                                'absolute left-0 bottom-4 w-full text-black text-base py-1 font-semibold font-montserrat text-center flex justify-center items-center md:text-xs',
                              children: (0, r.jsx)('div', {
                                className: 'game-status-bg py-1 px-2 rounded-md',
                                children: V,
                              }),
                            }),
                        }),
                      ],
                    }),
                    (0, r.jsx)('div', {
                      className: 'absolute top-4 right-4 z-10 md:top-2 md:right-2',
                      children: (0, r.jsx)($, {
                        betStartTime: (null == A ? void 0 : A.bet_start_time) || null,
                        betEndTime: (null == A ? void 0 : A.bet_end_time) || null,
                        countdown: (null == A ? void 0 : A.bet_countdown) || null,
                      }),
                    }),
                    (0, r.jsxs)('div', {
                      className: 'w-full relative bg-[#999] flex-2 overflow-hidden flex flex-col gap-0.5',
                      children: [
                        (0, r.jsx)('img', {
                          src: '/images/game-sicbo-bet-board-bg.svg',
                          className:
                            'w-full h-[21.5rem] object-cover object-center absolute top-0 md:h-[16rem] md:-top-4',
                        }),
                        (0, r.jsxs)('div', {
                          className: 'flex items-center gap-2 relative overflow-hidden',
                          children: [
                            (0, r.jsx)('div', {
                              className: 'w-full relative overflow-x-auto scrollbar-hide',
                              children: (0, r.jsx)(j, { className: 'px-1 pr-[10rem] md:pr-[6.5rem]', tableIndex: t }),
                            }),
                            (0, r.jsxs)('div', {
                              onClick: () => (window.location.href = '/game/?game_type=cockfight'),
                              className:
                                'absolute top-0 right-0 flex-none flex items-center justify-end w-[10rem] h-[2.5rem] pl-2 gap-1.5 md:w-[6.5rem] md:h-[1.6rem] md:pl-0',
                              children: [
                                (0, r.jsx)('img', {
                                  src: '/images/rectangle-casino.svg',
                                  className: 'w-full h-full object-cover object-left-top absolute inset-0',
                                }),
                                (0, r.jsx)('img', {
                                  src: '/images/cock.png',
                                  className: 'relative w-[1.8rem] md:w-[1.42rem]',
                                }),
                                (0, r.jsx)('div', {
                                  className:
                                    'w-[5rem] relative text-white font-normal font-montserrat uppercase text-xs md:w-[3rem] md:text-4xs',
                                  children: s('components.menu.cockfight'),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, r.jsx)(X, {
                          betOptions: ee,
                          totalAmount: ei,
                          newAmount: en,
                          onSelect: es,
                          disabled: !D,
                          sicboResult: null == A ? void 0 : A.sicboResult,
                        }),
                        (0, r.jsxs)('div', {
                          className:
                            'relative flex flex-col items-center justify-end gap-3 overflow-hidden pt-3 pb-1 md:gap-1 md:pt-0.5',
                          children: [
                            (0, r.jsxs)('div', {
                              className: 'w-full flex justify-center items-center gap-4',
                              children: [
                                (0, r.jsx)(a.A, {
                                  onPress: er,
                                  isDisabled: !D || 0 === l.length,
                                  isLoading: z,
                                  size: 'sm',
                                  className:
                                    'bg-btn-gradient font-montserrat h-[2.2rem] w-[6rem] text-primary font-semibold border-[1.5px] border-border-light rounded-[0.65rem_0_0.65rem_0] md:h-[1.98rem] md:w-[5.4rem]',
                                  children: z ? '' : s('game.sicbo.buttons.bet'),
                                }),
                                (0, r.jsx)(a.A, {
                                  onPress: el,
                                  isDisabled: !D || 0 === l.length,
                                  size: 'sm',
                                  className:
                                    'btn-red-gradient font-montserrat h-[2.2rem] w-[6rem] text-primary font-semibold border-[1.5px] border-border-light rounded-[0.65rem_0_0.65rem_0] md:h-[1.98rem] md:w-[5.4rem]',
                                  children: s('game.sicbo.buttons.cancel'),
                                }),
                              ],
                            }),
                            (0, r.jsx)(q, {
                              onChipSelect: b,
                              onOpenDefaultChips: () => h.setState({ showDefaultChipsPopup: !0, popupTableId: v }),
                              disabled: !D,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsx)('div', {
                      className: 'w-full bg-[#999] px-3 pb-2 md:pb-1',
                      children: (0, r.jsxs)('div', {
                        className:
                          'w-full relative sicbo-bet-result-border overflow-hidden md:sicbo-bet-result-border-off',
                        children: [
                          (0, r.jsx)('img', {
                            src: '/images/bet-option-header.svg',
                            className: 'absolute w-full left-0 top-0 right-0 object-cover md:hidden',
                          }),
                          (0, r.jsxs)('div', {
                            className:
                              'relative flex justify-between items-center px-3 py-1.5 gap-2 md:py-1 md:gap-1.5 md:px-1.5 md:hidden',
                            children: [
                              (0, r.jsx)('div', {
                                className:
                                  'min-w-20 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded-lg px-3 py-1 md:px-2 md:py-1.5',
                                children: (0, r.jsx)('div', {
                                  className: 'gradient-text-t text-base font-bold font-montserrat md:text-xs truncate',
                                  children: (null == u ? void 0 : u.username) || '--',
                                }),
                              }),
                              (0, r.jsx)('div', { className: 'flex-1' }),
                              (0, r.jsx)('div', {
                                className:
                                  'min-w-20 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded-lg px-3 py-1 md:px-2 md:py-1.5',
                                children: (0, r.jsxs)('div', {
                                  className:
                                    'text-base font-semibold gradient-text-t flex items-center gap-1 md:text-xs',
                                  children: [
                                    (0, r.jsx)('img', { src: '/images/chip3.png', className: 'w-4 h-4 md:w-3 md:h-3' }),
                                    (0, O.xG)(eo, 0),
                                  ],
                                }),
                              }),
                              (0, r.jsxs)('div', {
                                className:
                                  'min-w-20 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded-lg px-3 py-1 md:px-2 md:py-1.5',
                                children: [
                                  (0, r.jsx)(n.Z, { className: 'w-4 h-4 md:w-3 md:h-3 text-primary flex-shrink-0' }),
                                  (0, r.jsx)('span', {
                                    className: 'gradient-text-t text-base font-bold font-montserrat md:text-xs',
                                    children: (0, O.xG)(E, 0),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, r.jsxs)('div', {
                            className: 'relative flex justify-between px-2 gap-1 mt-3 md:gap-0.5 md:mt-0 md:hidden',
                            children: [
                              (0, r.jsx)(a.A, {
                                isIconOnly: !0,
                                onPress: () => h.setState({ showDefaultChipsPopup: !0, popupTableId: v }),
                                className:
                                  'bet-btn p-0 w-[3.6rem] h-[3.2rem] bg-[#2A2A2A] md:w-[2.8rem] md:h-[2.6rem] md:bet-btn-sm',
                                children: (0, r.jsx)('img', {
                                  src: '/images/bet-choose-chip.png',
                                  className: 'w-[1.8rem] md:w-[1.5rem]',
                                }),
                              }),
                              (0, r.jsxs)(a.A, {
                                className:
                                  'bet-btn flex-1 p-0 px-1 gap-0.5 w-[7.8rem] h-[3.2rem] bg-[#2A2A2A] md:w-[6.3rem] md:h-[2.5rem]',
                                onPress: () => J(!W),
                                children: [
                                  (0, r.jsxs)('div', {
                                    className:
                                      'flex-none w-[1.74rem] h-[1rem] relative flex items-center justify-center md:w-[1.4rem] md:h-[0.8rem]',
                                    children: [
                                      (0, r.jsx)('img', {
                                        src: '/images/any-odds-check.svg',
                                        className: 'w-full h-full absolute inset-0',
                                      }),
                                      (0, r.jsx)('img', {
                                        src: '/images/bet-check.svg',
                                        className: 'w-[1rem] transition-all md:w-[0.8rem] '.concat(
                                          W ? 'opacity-100 scale-100' : 'opacity-0 scale-0',
                                        ),
                                      }),
                                    ],
                                  }),
                                  (0, r.jsx)(Z.iF, {
                                    mode: 'single',
                                    className: 'font-medium text-primary max-w-[5.5rem] md:max-w-[5rem]',
                                    children: s('game.common.anyOdds'),
                                  }),
                                ],
                              }),
                              (0, r.jsx)(a.A, {
                                onPress: er,
                                isDisabled: !D || 0 === l.length,
                                isLoading: z,
                                className:
                                  'bet-btn p-0 w-[8.28rem] h-[3.2rem] bg-gradient-to-t disabled:opacity-100 md:w-[6.6rem] md:h-[2.5rem] '.concat(
                                    l.length > 0 && D ? 'from-[#F48409] to-[#F6A50D]' : 'bg-[#2A2A2A]',
                                  ),
                                children:
                                  !z &&
                                  (0, r.jsx)('img', {
                                    src: '/images/bet-check.svg',
                                    className: 'w-[2.2rem] md:w-[1.8rem]',
                                  }),
                              }),
                              (0, r.jsx)(a.A, {
                                isIconOnly: !0,
                                onPress: el,
                                className:
                                  'bet-btn p-0 w-[3.6rem] h-[3.2rem] bg-[#2A2A2A] md:w-[2.75rem] md:h-[2.5rem]',
                                children: (0, r.jsx)('img', {
                                  src: '/images/bet-x.svg',
                                  className: 'w-[1.3rem] md:w-4',
                                }),
                              }),
                              (0, r.jsx)(a.A, {
                                isIconOnly: !0,
                                onPress: () => h.setState({ showBetHistoryPopup: !0, popupTableId: v }),
                                className:
                                  'bet-btn p-0 w-[3.6rem] h-[3.2rem] bg-[#2A2A2A] md:w-[2.75rem] md:h-[2.5rem]',
                                children: (0, r.jsx)('img', {
                                  src: '/images/bet-history.svg',
                                  className: 'w-[1.58rem] md:w-[1.2rem]',
                                }),
                              }),
                              (0, r.jsx)(a.A, {
                                isIconOnly: !0,
                                className:
                                  'bet-btn p-0 w-[3.6rem] h-[3.2rem] bg-[#2A2A2A] md:w-[2.75rem] md:h-[2.5rem]',
                                onPress: ea,
                                children: (0, r.jsx)('img', {
                                  src: '/images/bet-info.svg',
                                  className: 'w-[1.5rem] md:w-[1.125rem]',
                                }),
                              }),
                            ],
                          }),
                          (0, r.jsx)('div', {
                            className: 'relative my-2 px-2 md:px-0 md:my-0',
                            children: (0, r.jsx)(et, {
                              tableId: null == g ? void 0 : g.id,
                              latestResult: null == A ? void 0 : A.sicboResult,
                            }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            })
        );
      }
      var er = s(20734),
        el = s(68434);
      let ea = (e) => {
        let { children: t, style: s, baseWidth: l, baseHeight: a, ...i } = e,
          n = (0, o.useRef)(null),
          [c, d] = (0, o.useState)(1),
          m = (0, Y.Z)('(max-width: 47.9375rem)');
        return (
          (0, o.useEffect)(() => {
            let e = () => {
              if (!n.current) return;
              let e = n.current.offsetWidth;
              d(Math.min(e / l, n.current.offsetHeight / a));
            };
            (e(), window.addEventListener('resize', e));
            let t = new ResizeObserver(() => {
              e();
            });
            return (
              n.current && t.observe(n.current),
              () => {
                (window.removeEventListener('resize', e), t.disconnect());
              }
            );
          }, [l, a]),
          (0, r.jsx)('div', {
            ref: n,
            className: 'w-full h-full flex flex-1 overflow-hidden',
            style: { minHeight: 0, position: 'relative' },
            ...i,
            children: (0, r.jsx)('div', {
              className: 'flex justify-center gap-1 flex-1',
              style: m
                ? { width: '100%' }
                : {
                    position: 'absolute',
                    top: '0',
                    left: '50%',
                    width: l,
                    height: a,
                    transform: 'translateX(-50%) scale('.concat(c, ')'),
                    transformOrigin: 'top center',
                    ...s,
                  },
              children: t,
            }),
          })
        );
      };
      var ei = (e) => {
        let { bet: t } = e,
          s = (0, p.T_)(),
          l = t.round.game_type_code,
          a = t.round,
          i = '--';
        if ('cancelled' === a.status) i = 'Cancelled';
        else if ('sicbo' === l) {
          let e = a.sicboResult;
          e && (i = ''.concat(e.dice1, '-').concat(e.dice2, '-').concat(e.dice3, ' (').concat(e.total_points, ')'));
        } else if ('cockfight' === l) {
          let e = a.cockfightResult;
          (null == e ? void 0 : e.winner) && (i = e.winner);
        }
        let n = t.betOption.name,
          o = 'win' === t.status,
          c = 'refund' === t.status,
          d = 'pending' === t.status,
          m = d ? 0 : o ? parseFloat(t.actual_win) : -parseFloat(t.actual_loss);
        return (0, r.jsx)('div', {
          className:
            'bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg p-3 hover:border-white/20 transition-all md:p-2',
          children: (0, r.jsxs)('div', {
            className: 'flex items-start justify-between gap-4 md:gap-2',
            children: [
              (0, r.jsxs)('div', {
                className: 'flex-1 space-y-1.5 md:space-y-1',
                children: [
                  (0, r.jsxs)('div', {
                    className: 'flex items-center gap-2 md:gap-1 flex-wrap',
                    children: [
                      (0, r.jsxs)('span', {
                        className: 'text-xs text-primary font-mono md:text-2xs',
                        children: [t.table.name, ' #', t.round.round_number],
                      }),
                      (0, r.jsx)('span', { className: 'text-xs text-primary/50 md:text-2xs', children: '•' }),
                      (0, r.jsx)('span', {
                        className: 'text-xs text-primary/50 md:text-2xs',
                        children: K()(t.bet_time).format('MMM DD, HH:mm:ss'),
                      }),
                    ],
                  }),
                  (0, r.jsxs)('div', {
                    className: 'flex items-center gap-2 md:gap-1 flex-wrap',
                    children: [
                      (0, r.jsx)('span', { className: 'text-sm font-semibold text-primary md:text-xs', children: n }),
                      (0, r.jsx)('span', { className: 'text-xl text-primary/50 md:text-base', children: '•' }),
                      (0, r.jsxs)('div', {
                        className: 'text-sm font-semibold text-primary flex items-center gap-1 md:text-xs',
                        children: [
                          (0, r.jsx)('img', { src: '/images/chip3.png', className: 'w-4 h-4 md:w-3 md:h-3' }),
                          (0, O.xG)(t.bet_amount),
                        ],
                      }),
                      (0, r.jsx)('span', { className: 'text-xl text-primary/50 md:text-base', children: '•' }),
                      (0, r.jsxs)('span', {
                        className: 'text-sm font-semibold text-primary md:text-xs',
                        children: [parseFloat(t.odds).toFixed(2), 'x'],
                      }),
                    ],
                  }),
                ],
              }),
              (0, r.jsxs)('div', {
                className: 'flex flex-col items-end justify-center space-y-1 md:space-y-0.5',
                children: [
                  (0, r.jsx)('div', {
                    className: 'text-sm font-bold md:text-xs '.concat(
                      d ? 'text-primary/50' : o ? 'text-green-500' : 'text-red-500',
                    ),
                    children: i,
                  }),
                  (0, r.jsx)('div', {
                    className: 'text-base font-bold md:text-sm '.concat(
                      d ? 'text-primary/50' : m > 0 ? 'text-green-500' : 'text-red-500',
                    ),
                    children: d
                      ? s('game.cockfight.betHistoryPopup.betting')
                      : c
                        ? s('betHistory.refund')
                        : ''.concat(m > 0 ? '+' : '-', ' ').concat((0, O.xG)(Math.abs(m))),
                  }),
                ],
              }),
            ],
          }),
        });
      };
      function en(e) {
        let { ...t } = e,
          s = (0, p.T_)(),
          a = [
            { label: s('game.common.currentBets'), value: 'current' },
            { label: s('game.common.todayReport'), value: 'today' },
          ],
          [i, n] = (0, o.useState)(0),
          { isDoubleColumnMode: m, tables: u, tableIndexes: x } = h(),
          [b, f] = (0, o.useState)([]),
          [g, v] = (0, o.useState)(!1),
          [j, w] = (0, o.useState)({
            today_bet_count: 0,
            today_win_count: 0,
            today_lose_count: 0,
            today_wagered: 0,
            today_pnl: 0,
            today_win_rate: 0,
          });
        ((0, o.useEffect)(() => {
          y();
        }, [u, x]),
          (0, o.useEffect)(() => (d.Z.on('EventUsetBetUpdate', y), () => d.Z.off('EventUsetBetUpdate', y)), []));
        let y = (0, o.useCallback)(async () => {
          if (u && 0 !== u.length)
            try {
              v(!0);
              let e = { page: 1, limit: 100, time_range: 'today' },
                t = x.map((e) => u[e].id).join(',');
              e.table_ids = t;
              let { data: s } = await (0, c.xK)(e);
              (f(s.list), s.today_stats && w(s.today_stats));
            } finally {
              v(!1);
            }
        }, [u, x]);
        return (0, r.jsxs)('div', {
          className: 'relative w-[400px] h-full flex flex-col bg-[#2A2A2A] border border-[#925200] overflow-hidden',
          children: [
            (0, r.jsxs)('div', {
              className: 'flex justify-between items-center bg-[#41260C]',
              children: [
                (0, r.jsx)('div', {}),
                (0, r.jsxs)('div', {
                  className: 'px-2 flex items-center gap-2 cursor-pointer py-1.5',
                  onClick: () => h.setState({ isDoubleColumnMode: !m }),
                  children: [
                    (0, r.jsx)('div', { className: 'text-primary font-medium', children: s('game.common.mode') }),
                    m
                      ? (0, r.jsx)('img', { src: '/images/column-mode-2.svg', className: 'w-5 h-5' })
                      : (0, r.jsx)('img', { src: '/images/column-mode-1.svg', className: 'w-5 h-5' }),
                  ],
                }),
              ],
            }),
            (0, r.jsx)('div', {
              className: 'flex py-2 px-2 gap-2',
              children: a.map((e, t) =>
                (0, r.jsx)(
                  'div',
                  {
                    onClick: () => n(t),
                    className: 'flex-1 text-center py-2 text-sm font-semibold bg-sicbo-option-border-md '.concat(
                      i == t ? 'bg-btn-gradient' : 'bg-[#2A2A2A]',
                    ),
                    children: e.label,
                  },
                  e.value,
                ),
              ),
            }),
            0 == i &&
              (0, r.jsx)('div', {
                className: 'p-2 h-full flex-1',
                children: g
                  ? (0, r.jsx)('div', {
                      className: 'flex justify-center items-center py-8',
                      children: (0, r.jsx)(l.c, { size: 'sm' }),
                    })
                  : 0 === b.filter((e) => 'pending' === e.status).length
                    ? (0, r.jsxs)('div', {
                        className: 'text-center py-8',
                        children: [
                          (0, r.jsx)('img', {
                            src: '/images/bet-history.svg',
                            className: 'w-16 h-16 mx-auto mb-3 opacity-30',
                          }),
                          (0, r.jsx)('p', { className: 'text-primary/50 text-sm', children: 'No bets yet' }),
                        ],
                      })
                    : (0, r.jsx)('div', {
                        className: 'space-y-2 h-full flex-1 overflow-y-auto scrollbar-hide',
                        children: b.filter((e) => 'pending' === e.status).map((e) => (0, r.jsx)(ei, { bet: e }, e.id)),
                      }),
              }),
            1 == i &&
              (0, r.jsxs)('div', {
                className: 'p-2 h-full flex-1 flex flex-col overflow-hidden',
                children: [
                  (0, r.jsxs)('div', {
                    className: 'grid grid-cols-2 gap-3 md:gap-2 mb-4',
                    children: [
                      (0, r.jsxs)('div', {
                        className:
                          'bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg p-4 md:p-3',
                        children: [
                          (0, r.jsx)('div', {
                            className: 'text-xs text-primary/50 mb-1 md:text-2xs',
                            children: s('betHistory.todaysBets'),
                          }),
                          (0, r.jsx)('div', {
                            className: 'text-xl font-bold text-primary md:text-lg',
                            children: j.today_bet_count,
                          }),
                          (0, r.jsxs)('div', {
                            className: 'text-xs text-primary/50 mt-1 md:text-2xs',
                            children: [
                              j.today_win_count,
                              ' ',
                              s('betHistory.win'),
                              ' / ',
                              j.today_lose_count,
                              ' ',
                              s('betHistory.lose'),
                            ],
                          }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        className:
                          'bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg p-4 md:p-3',
                        children: [
                          (0, r.jsx)('div', {
                            className: 'text-xs text-primary/50 mb-1 md:text-2xs',
                            children: s('betHistory.todayWagered'),
                          }),
                          (0, r.jsxs)('div', {
                            className: 'text-xl font-bold text-primary flex items-center gap-1 md:text-lg',
                            children: [
                              (0, r.jsx)('img', { src: '/images/chip3.png', className: 'w-5 h-5 md:w-4 md:h-4' }),
                              (0, O.xG)(j.today_wagered),
                            ],
                          }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        className:
                          'bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg p-4 md:p-3',
                        children: [
                          (0, r.jsx)('div', {
                            className: 'text-xs text-primary/50 mb-1 md:text-2xs',
                            children: s('betHistory.todayPL'),
                          }),
                          (0, r.jsxs)('div', {
                            className: 'text-xl font-bold md:text-lg '.concat(
                              j.today_pnl > 0 ? 'text-green-500' : j.today_pnl < 0 ? 'text-red-500' : 'text-primary/50',
                            ),
                            children: [j.today_pnl > 0 ? '+' : '-', (0, O.xG)(Math.abs(j.today_pnl))],
                          }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        className:
                          'bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg p-4 md:p-3',
                        children: [
                          (0, r.jsx)('div', {
                            className: 'text-xs text-primary/50 mb-1 md:text-2xs',
                            children: s('betHistory.winRate'),
                          }),
                          (0, r.jsxs)('div', {
                            className: 'text-xl font-bold text-primary md:text-lg',
                            children: [j.today_win_rate.toFixed(1), '%'],
                          }),
                        ],
                      }),
                    ],
                  }),
                  g
                    ? (0, r.jsx)('div', {
                        className: 'flex justify-center items-center py-8',
                        children: (0, r.jsx)(l.c, { size: 'sm' }),
                      })
                    : 0 === b.filter((e) => 'pending' !== e.status).length
                      ? (0, r.jsxs)('div', {
                          className: 'text-center py-8',
                          children: [
                            (0, r.jsx)('img', {
                              src: '/images/bet-history.svg',
                              className: 'w-16 h-16 mx-auto mb-3 opacity-30',
                            }),
                            (0, r.jsx)('p', { className: 'text-primary/50 text-sm', children: 'No bets yet' }),
                          ],
                        })
                      : (0, r.jsx)('div', {
                          className: 'space-y-2 flex-1 overflow-y-auto scrollbar-hide',
                          children: b
                            .filter((e) => 'pending' !== e.status)
                            .map((e) => (0, r.jsx)(ei, { bet: e }, e.id)),
                        }),
                ],
              }),
          ],
        });
      }
      var eo = s(41819),
        ec = s(64818);
      let ed = (e) => {
        let { ...t } = e,
          { onClose: s, onSuccess: l } = t,
          i = (0, p.T_)(),
          { getSelectedChips: n, setSelectedChips: c } = f(),
          d = n('cockfight'),
          [m, u] = (0, o.useState)([]),
          x = [50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4];
        (0, o.useEffect)(() => {
          d.some((e) => !x.includes(e)) || 0 === d.length
            ? (u(x.slice(0, 4)), c('cockfight', x.slice(0, 4)))
            : u([...d]);
        }, [d]);
        let b = (e) => {
          if (m.includes(e)) u(m.filter((t) => t !== e));
          else {
            if (m.length >= 4) {
              P.A.error(i('game.cockfight.chipsPopup.maxChipsError', { count: 4 }));
              return;
            }
            u([...m, e]);
          }
        };
        return (0, r.jsxs)('div', {
          className: 'w-full p-6 md:p-4',
          children: [
            (0, r.jsx)('h2', {
              className: 'text-xl font-bold mb-6 gradient-text-t md:mb-2',
              children: i('game.cockfight.chipsPopup.title'),
            }),
            (0, r.jsx)('p', {
              className: 'text-sm text-primary/50 mb-4',
              children: i('game.cockfight.chipsPopup.description', { count: 4 }),
            }),
            (0, r.jsx)('div', {
              className: 'w-full grid grid-cols-4 gap-4 mb-6 p-4',
              children: x.map((e) =>
                (0, r.jsx)(
                  'div',
                  {
                    onClick: () => b(e),
                    className: 'relative cursor-pointer transition-all '.concat(
                      m.includes(e) ? 'drop-shadow-[0_0_1.25rem_#EFDEAA]' : 'opacity-60',
                    ),
                    children: (0, r.jsxs)('div', {
                      className: 'relative w-full aspect-square flex justify-center items-center',
                      children: [
                        (0, r.jsx)('img', {
                          src: '/images/chip3.png',
                          alt: ''.concat(e),
                          className: 'w-full h-full flex-1 object-contain',
                        }),
                        (0, r.jsx)('div', {
                          className:
                            'absolute text-xl font-anton font-semibold pb-2 uppercase text-black text-stroke-white-3 tracking-tighter drop-shadow-[0_0_1px_#FFFFFF] md:text-lg',
                          children: e,
                        }),
                      ],
                    }),
                  },
                  e,
                ),
              ),
            }),
            (0, r.jsxs)('div', {
              className: 'flex gap-3',
              children: [
                (0, r.jsx)(a.A, {
                  variant: 'light',
                  onPress: s,
                  className: 'flex-1 bg-white/5',
                  children: i('common.cancel'),
                }),
                (0, r.jsx)(a.A, {
                  onPress: () => {
                    if (4 !== m.length) {
                      P.A.error(i('game.cockfight.chipsPopup.exactChipsError', { count: 4 }));
                      return;
                    }
                    (c(
                      'cockfight',
                      m.sort((e, t) => e - t),
                    ),
                      P.A.success(i('game.cockfight.chipsPopup.success')),
                      s(),
                      null == l || l());
                  },
                  isDisabled: 4 !== m.length,
                  className: 'flex-1 bg-btn-gradient text-primary',
                  children: i('game.cockfight.chipsPopup.confirmButton', { selected: m.length, total: 4 }),
                }),
              ],
            }),
          ],
        });
      };
      var em = (e) => {
        let { ...t } = e,
          { show: s, onClose: l } = t;
        return (0, Y.Z)('(max-width: 47.9375rem)')
          ? (0, r.jsx)(eo.Z, { show: s, onClose: l, className: 'w-full', children: (0, r.jsx)(ed, { ...t }) }, 'popup')
          : (0, r.jsx)(
              ec.Z,
              { show: s, onClose: l, className: 'w-[31.5rem]', children: (0, r.jsx)(ed, { ...t }) },
              'modal',
            );
      };
      let eu = (e) => {
        let { ...t } = e,
          { onClose: s, onSuccess: l } = t,
          i = (0, p.T_)(),
          { getSelectedChips: n, setSelectedChips: c } = f(),
          d = n('sicbo'),
          [m, u] = (0, o.useState)([]),
          x = [50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4];
        (0, o.useEffect)(() => {
          d.some((e) => !x.includes(e)) || 0 === d.length ? (u(x.slice(0, 4)), c('sicbo', x.slice(0, 4))) : u([...d]);
        }, [d]);
        let b = (e) => {
          if (m.includes(e)) u(m.filter((t) => t !== e));
          else {
            if (m.length >= 4) {
              P.A.error(i('game.sicbo.chipsPopup.maxChipsError', { count: 4 }));
              return;
            }
            u([...m, e]);
          }
        };
        return (0, r.jsxs)('div', {
          className: 'p-6',
          children: [
            (0, r.jsx)('h2', { className: 'text-xl font-bold mb-6', children: i('game.sicbo.chipsPopup.title') }),
            (0, r.jsx)('p', {
              className: 'text-sm text-gray-400 mb-4',
              children: i('game.sicbo.chipsPopup.description', { count: 4 }),
            }),
            (0, r.jsx)('div', {
              className: 'grid grid-cols-5 gap-4 mb-6',
              children: x.map((e) =>
                (0, r.jsx)(
                  'div',
                  {
                    onClick: () => b(e),
                    className: 'relative cursor-pointer transition-all '.concat(
                      m.includes(e) ? 'drop-shadow-[0_0_1.25rem_#EFDEAA]' : 'opacity-60',
                    ),
                    children: (0, r.jsxs)('div', {
                      className: 'relative w-full aspect-square flex justify-center items-center',
                      children: [
                        (0, r.jsx)('img', {
                          src: '/images/chip3.png',
                          alt: ''.concat(e),
                          className: 'w-full h-full object-contain',
                        }),
                        (0, r.jsx)('div', {
                          className:
                            'absolute text-xl font-anton font-semibold pb-2 uppercase text-black text-stroke-white-3 tracking-tighter drop-shadow-[0_0_1px_#FFFFFF] md:text-lg',
                          children: e,
                        }),
                      ],
                    }),
                  },
                  e,
                ),
              ),
            }),
            (0, r.jsxs)('div', {
              className: 'flex gap-3',
              children: [
                (0, r.jsx)(a.A, { variant: 'light', onPress: s, className: 'flex-1', children: i('common.cancel') }),
                (0, r.jsx)(a.A, {
                  onPress: () => {
                    if (4 !== m.length) {
                      P.A.error(i('game.sicbo.chipsPopup.exactChipsError', { count: 4 }));
                      return;
                    }
                    (c(
                      'sicbo',
                      m.sort((e, t) => e - t),
                    ),
                      P.A.success(i('game.sicbo.chipsPopup.success')),
                      s(),
                      null == l || l());
                  },
                  isDisabled: 4 !== m.length,
                  className: 'flex-1 bg-btn-gradient',
                  children: i('game.sicbo.chipsPopup.confirmButton', { selected: m.length, total: 4 }),
                }),
              ],
            }),
          ],
        });
      };
      var ex = (e) => {
          let { ...t } = e,
            { show: s, onClose: l } = t;
          return (0, Y.Z)('(max-width: 47.9375rem)')
            ? (0, r.jsx)(
                eo.Z,
                { show: s, onClose: l, className: 'w-full', children: (0, r.jsx)(eu, { ...t }) },
                'popup',
              )
            : (0, r.jsx)(
                ec.Z,
                { show: s, onClose: l, className: 'w-[31.5rem]', children: (0, r.jsx)(eu, { ...t }) },
                'modal',
              );
        },
        eb = s(47606);
      let ef = (e) => {
        let { ...t } = e,
          { onClose: s, tableId: a } = t,
          i = (0, p.T_)(),
          [n, d] = (0, o.useState)([]),
          [m, u] = (0, o.useState)(!1),
          [x, b] = (0, o.useState)(1),
          [f, h] = (0, o.useState)(0);
        (0, o.useEffect)(() => {
          a && g();
        }, [a, x]);
        let g = async () => {
          try {
            u(!0);
            let { data: e } = await (0, c.xK)({ page: x, limit: 10, table_id: a });
            (d(e.list), h(e.total));
          } finally {
            u(!1);
          }
        };
        return (0, r.jsxs)('div', {
          className: 'p-6 md:p-4',
          children: [
            (0, r.jsx)('h2', {
              className: 'text-xl font-bold mb-6 text-primary md:text-lg md:mb-4',
              children: i('game.cockfight.betHistoryPopup.title'),
            }),
            m
              ? (0, r.jsx)('div', {
                  className: 'flex justify-center items-center py-12 md:py-8',
                  children: (0, r.jsx)(l.c, { size: 'sm' }),
                })
              : 0 === n.length
                ? (0, r.jsxs)('div', {
                    className: 'text-center py-12 md:py-8',
                    children: [
                      (0, r.jsx)('img', {
                        src: '/images/bet-history.svg',
                        className: 'w-20 h-20 mx-auto mb-4 opacity-30 md:w-16 md:h-16',
                      }),
                      (0, r.jsx)('p', {
                        className: 'text-primary/50 md:text-sm',
                        children: i('game.cockfight.betHistoryPopup.noBets'),
                      }),
                    ],
                  })
                : (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)('div', {
                        className:
                          'space-y-3 max-h-[37.5rem] overflow-y-auto scrollbar-hide md:space-y-2 md:max-h-[50vh]',
                        children: n.map((e) => (0, r.jsx)(ei, { bet: e }, e.id)),
                      }),
                      f > 10 &&
                        (0, r.jsx)('div', {
                          className: 'flex justify-center mt-4 md:mt-3',
                          children: (0, r.jsx)(eb.g, {
                            total: Math.ceil(f / 10),
                            page: x,
                            onChange: b,
                            classNames: {
                              item: 'bg-transparent hover:bg-white/10 text-primary md:text-xs md:min-w-8 md:h-8',
                              cursor: 'bg-white/10 text-primary md:text-xs md:min-w-8 md:h-8',
                            },
                          }),
                        }),
                    ],
                  }),
          ],
        });
      };
      var ep = (e) => {
        let { ...t } = e,
          { show: s, onClose: l } = t;
        return (0, Y.Z)('(max-width: 47.9375rem)')
          ? (0, r.jsx)(eo.Z, { show: s, onClose: l, className: 'w-full', children: (0, r.jsx)(ef, { ...t }) }, 'popup')
          : (0, r.jsx)(
              ec.Z,
              { show: s, onClose: l, className: 'w-[37.5rem]', children: (0, r.jsx)(ef, { ...t }) },
              'modal',
            );
      };
      let eh = (e) => {
        let { ...t } = e,
          { onClose: s, onSuccess: l } = t,
          i = (0, p.T_)(),
          { getSelectedChips: n, setSelectedChips: c } = f(),
          d = n('cockfight'),
          [m, u] = (0, o.useState)('');
        return (0, r.jsxs)('div', {
          className: 'w-full p-6 md:p-4',
          children: [
            (0, r.jsx)('h2', {
              className: 'text-xl font-bold mb-6 gradient-text-t md:mb-2',
              children: i('game.cockfight.addChipPopup.title'),
            }),
            (0, r.jsx)('p', {
              className: 'text-sm text-primary/50 mb-4',
              children: i('game.cockfight.addChipPopup.description'),
            }),
            (0, r.jsxs)('div', {
              className: 'mb-6',
              children: [
                (0, r.jsx)('label', {
                  className: 'block text-sm font-medium mb-2 text-primary/70',
                  children: i('game.cockfight.addChipPopup.amountLabel'),
                }),
                (0, r.jsx)('input', {
                  type: 'text',
                  inputMode: 'numeric',
                  value: m,
                  onChange: (e) => {
                    let t = e.target.value;
                    ('' === t || /^\d+$/.test(t)) && u(t);
                  },
                  placeholder: i('game.cockfight.addChipPopup.placeholder'),
                  className:
                    'w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-primary focus:outline-none focus:border-[#EFDEAA]/50 transition-colors',
                  autoFocus: !0,
                }),
              ],
            }),
            (0, r.jsxs)('div', {
              className: 'flex gap-3',
              children: [
                (0, r.jsx)(a.A, {
                  variant: 'light',
                  onPress: s,
                  className: 'flex-1 bg-white/5',
                  children: i('common.cancel'),
                }),
                (0, r.jsx)(a.A, {
                  onPress: () => {
                    let e = Number(m);
                    if (!m || e < 1) {
                      P.A.error(i('game.cockfight.addChipPopup.minAmountError'));
                      return;
                    }
                    (c('cockfight', [...d.slice(0, 4).filter((t) => t !== e), e].slice(0, 5)),
                      P.A.success(i('game.cockfight.addChipPopup.success', { amount: (0, O.xG)(e) })),
                      s(),
                      null == l || l());
                  },
                  isDisabled: !m || 1 > Number(m),
                  className: 'flex-1 bg-btn-gradient text-primary',
                  children: i('game.cockfight.addChipPopup.confirmButton'),
                }),
              ],
            }),
          ],
        });
      };
      var eg = (e) => {
        let { ...t } = e,
          { show: s, onClose: l } = t;
        return (0, Y.Z)('(max-width: 47.9375rem)')
          ? (0, r.jsx)(eo.Z, { show: s, onClose: l, className: 'w-full', children: (0, r.jsx)(eh, { ...t }) }, 'popup')
          : (0, r.jsx)(
              ec.Z,
              { show: s, onClose: l, className: 'w-[31.5rem]', children: (0, r.jsx)(eh, { ...t }) },
              'modal',
            );
      };
      let ev = (e) => {
        let { ...t } = e,
          { onClose: s, onSuccess: l } = t,
          i = (0, p.T_)(),
          { getSelectedChips: n, setSelectedChips: c } = f(),
          d = n('sicbo'),
          [m, u] = (0, o.useState)('');
        return (0, r.jsxs)('div', {
          className: 'w-full p-6 md:p-4',
          children: [
            (0, r.jsx)('h2', {
              className: 'text-xl font-bold mb-6 gradient-text-t md:mb-2',
              children: i('game.sicbo.addChipPopup.title'),
            }),
            (0, r.jsx)('p', {
              className: 'text-sm text-primary/50 mb-4',
              children: i('game.sicbo.addChipPopup.description'),
            }),
            (0, r.jsxs)('div', {
              className: 'mb-6',
              children: [
                (0, r.jsx)('label', {
                  className: 'block text-sm font-medium mb-2 text-primary/70',
                  children: i('game.sicbo.addChipPopup.amountLabel'),
                }),
                (0, r.jsx)('input', {
                  type: 'text',
                  inputMode: 'numeric',
                  value: m,
                  onChange: (e) => {
                    let t = e.target.value;
                    ('' === t || /^\d+$/.test(t)) && u(t);
                  },
                  placeholder: i('game.sicbo.addChipPopup.placeholder'),
                  className:
                    'w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-primary focus:outline-none focus:border-[#EFDEAA]/50 transition-colors',
                  autoFocus: !0,
                }),
              ],
            }),
            (0, r.jsxs)('div', {
              className: 'flex gap-3',
              children: [
                (0, r.jsx)(a.A, {
                  variant: 'light',
                  onPress: s,
                  className: 'flex-1 bg-white/5',
                  children: i('common.cancel'),
                }),
                (0, r.jsx)(a.A, {
                  onPress: () => {
                    let e = Number(m);
                    if (!m || e < 1) {
                      P.A.error(i('game.sicbo.addChipPopup.minAmountError'));
                      return;
                    }
                    (c('sicbo', [...d.slice(0, 4).filter((t) => t !== e), e].slice(0, 5)),
                      P.A.success(i('game.sicbo.addChipPopup.success', { amount: (0, O.xG)(e) })),
                      s(),
                      null == l || l());
                  },
                  isDisabled: !m || 1 > Number(m),
                  className: 'flex-1 bg-btn-gradient text-primary',
                  children: i('game.sicbo.addChipPopup.confirmButton'),
                }),
              ],
            }),
          ],
        });
      };
      var ej = (e) => {
          let { ...t } = e,
            { show: s, onClose: l } = t;
          return (0, Y.Z)('(max-width: 47.9375rem)')
            ? (0, r.jsx)(
                eo.Z,
                { show: s, onClose: l, className: 'w-full', children: (0, r.jsx)(ev, { ...t }) },
                'popup',
              )
            : (0, r.jsx)(
                ec.Z,
                { show: s, onClose: l, className: 'w-[31.5rem]', children: (0, r.jsx)(ev, { ...t }) },
                'modal',
              );
        },
        ew = s(70136),
        ey = s(71568),
        eN = s(56143),
        e_ = s(51432);
      function ek(e) {
        let { show: t, onClose: s } = e,
          l = (0, Y.Z)('(max-width: 47.9375rem)');
        return t
          ? l
            ? (0, r.jsx)(
                eo.Z,
                { show: t, onClose: s, className: 'w-full', children: (0, r.jsx)(eA, { onClose: s }) },
                'popup',
              )
            : (0, r.jsx)(
                ec.Z,
                { show: t, onClose: s, className: 'w-[26rem]', children: (0, r.jsx)(eA, { onClose: s }) },
                'modal',
              )
          : null;
      }
      let eA = (e) => {
        let { onClose: t } = e,
          s = (0, p.T_)(),
          { infoTableId: l } = h(),
          i = (e) => {
            if ((t(), 'history' === e)) {
              if (!l) {
                P.A.error(s('game.common.matchHistoryPopup.noTable'));
                return;
              }
              h.setState({ showMatchHistoryPopup: !0 });
              return;
            }
            if ('announcement' === e) {
              h.setState({ showAnnouncementInfoPopup: !0 });
              return;
            }
            h.setState({ showTermsPopup: !0 });
          },
          n = [
            {
              key: 'history',
              title: s('game.common.infoActions.matchHistory'),
              icon: ey.Z,
              accent: 'from-rose-500/25 border-rose-400/30 hover:border-rose-300/60',
              textClass: 'text-rose-100',
            },
            {
              key: 'announcement',
              title: s('game.common.infoActions.announcement'),
              icon: eN.Z,
              accent: 'from-amber-400/25 border-amber-400/30 hover:border-amber-300/60',
              textClass: 'text-amber-100',
            },
            {
              key: 'terms',
              title: s('game.common.infoActions.terms'),
              icon: e_.Z,
              accent: 'from-sky-400/25 border-sky-400/30 hover:border-sky-300/60',
              textClass: 'text-sky-100',
            },
          ];
        return (0, r.jsxs)('div', {
          className: 'w-full h-full flex flex-col gap-5 p-6',
          children: [
            (0, r.jsx)('div', {
              className: 'text-[1.6rem] font-bold uppercase tracking-wide gradient-text-tr font-montserrat text-center',
              children: s('game.common.infoActions.title'),
            }),
            (0, r.jsx)('div', {
              className: 'grid grid-cols-1 gap-3',
              children: n.map((e) => {
                let t = e.icon;
                return (0, r.jsx)(
                  'button',
                  {
                    onClick: () => i(e.key),
                    className: 'w-full rounded-2xl border bg-gradient-to-r '.concat(
                      e.accent,
                      ' transition-all duration-300 hover:-translate-y-0.5 focus:outline-none',
                    ),
                    children: (0, r.jsxs)('div', {
                      className: 'flex items-center gap-4 px-5 py-3',
                      children: [
                        (0, r.jsx)('div', {
                          className:
                            'w-10 h-10 rounded-full bg-black/40 flex items-center justify-center border border-white/10',
                          children: (0, r.jsx)(t, { className: 'w-5 h-5 text-white', strokeWidth: 1.75 }),
                        }),
                        (0, r.jsx)('div', {
                          className: 'flex-1 text-left',
                          children: (0, r.jsx)('div', {
                            className: 'text-lg font-semibold '.concat(e.textClass),
                            children: e.title,
                          }),
                        }),
                        (0, r.jsx)('div', {
                          className: 'text-white/70 text-sm font-semibold uppercase tracking-wide',
                          children: '↗',
                        }),
                      ],
                    }),
                  },
                  e.key,
                );
              }),
            }),
            (0, r.jsx)(a.A, {
              className: 'mt-auto bg-white/10 text-white hover:bg-white/15 border border-white/20',
              onPress: t,
              children: s('common.cancel'),
            }),
          ],
        });
      };
      var eC = s(40472),
        eS = s(21812);
      function eI(e) {
        let { show: t, onClose: s, src: l, title: a } = e,
          i = (0, Y.Z)('(max-width: 47.9375rem)');
        return t
          ? i
            ? (0, r.jsx)(
                eo.Z,
                {
                  show: t,
                  onClose: s,
                  className: 'w-full',
                  children: (0, r.jsx)(eP, { src: l, title: a, onClose: s }),
                },
                'popup',
              )
            : (0, r.jsx)(
                ec.Z,
                {
                  show: t,
                  onClose: s,
                  className: 'w-[40rem]',
                  children: (0, r.jsx)(eP, { src: l, title: a, onClose: s }),
                },
                'modal',
              )
          : null;
      }
      let eP = (e) => {
        let { src: t, title: s, onClose: l } = e,
          a = (0, p.T_)();
        return (0, r.jsxs)('div', {
          className: 'w-full h-full flex flex-col bg-[#17130D] rounded-lg overflow-hidden md:pb-10',
          children: [
            (0, r.jsx)('div', {
              className: 'flex items-center justify-between px-4 py-3 border-b border-white/5',
              children: (0, r.jsx)('div', { className: 'text-lg font-semibold text-primary', children: s }),
            }),
            (0, r.jsx)('div', {
              className: 'flex-1 flex flex-col items-center justify-center p-4 gap-4',
              children: t
                ? (0, r.jsx)(
                    'video',
                    {
                      src: t,
                      className: 'w-full max-h-[24rem] bg-black rounded-md',
                      controls: !0,
                      playsInline: !0,
                      controlsList: 'nodownload',
                    },
                    t,
                  )
                : (0, r.jsx)('div', {
                    className: 'text-primary/70 text-center',
                    children: a('game.common.matchHistoryPopup.pending'),
                  }),
            }),
          ],
        });
      };
      function eE(e) {
        let { show: t, onClose: s, tableId: l, gameType: a } = e,
          i = (0, Y.Z)('(max-width: 47.9375rem)');
        return t
          ? i
            ? (0, r.jsx)(
                eo.Z,
                {
                  show: t,
                  onClose: s,
                  className: 'w-full',
                  children: (0, r.jsx)(eT, { tableId: l, onClose: s, gameType: a, show: t }),
                },
                'popup',
              )
            : (0, r.jsx)(
                ec.Z,
                {
                  show: t,
                  onClose: s,
                  className: 'w-[48rem]',
                  children: (0, r.jsx)(eT, { tableId: l, onClose: s, gameType: a, show: t }),
                },
                'modal',
              )
          : null;
      }
      let eT = (e) => {
        let { tableId: t, onClose: s, gameType: a, show: i } = e,
          n = (0, p.T_)(),
          [d, m] = (0, o.useState)([]),
          [u, x] = (0, o.useState)(!1),
          [b, f] = (0, o.useState)(null),
          [h, g] = (0, o.useState)(1),
          [v, j] = (0, o.useState)(0);
        ((0, o.useEffect)(() => {
          i && t && g(1);
        }, [i, t]),
          (0, o.useEffect)(() => {
            i && t && w();
          }, [i, t, h]));
        let w = async () => {
            if (t) {
              x(!0);
              try {
                let { data: e } = await (0, c.IJ)(t, 8, h),
                  s = e.list;
                (m(s), j(e.total));
              } finally {
                x(!1);
              }
            }
          },
          y = (0, o.useMemo)(() => {
            var e, t;
            return null === (t = d[0]) || void 0 === t
              ? void 0
              : null === (e = t.table) || void 0 === e
                ? void 0
                : e.name;
          }, [d]),
          N = (e) => {
            var t;
            if ('sicbo' === (a || e.game_type_code)) {
              let t = e.sicboResult;
              if (!t) return n('game.common.matchHistoryPopup.pending');
              let s = n('game.common.matchHistoryResults.sicbo.total', { points: t.total_points }),
                r = t.is_small
                  ? n('game.common.matchHistoryResults.sicbo.small')
                  : n('game.common.matchHistoryResults.sicbo.big'),
                l = t.is_odd
                  ? n('game.common.matchHistoryResults.sicbo.odd')
                  : n('game.common.matchHistoryResults.sicbo.even');
              return ''
                .concat(t.dice1, '-')
                .concat(t.dice2, '-')
                .concat(t.dice3, ' \xb7 ')
                .concat(s, ' \xb7 ')
                .concat(r, ' \xb7 ')
                .concat(l);
            }
            let s = null === (t = e.cockfightResult) || void 0 === t ? void 0 : t.winner;
            return s
              ? n('game.common.matchHistoryResults.cockfight.'.concat(s))
              : n('game.common.matchHistoryPopup.pending');
          },
          _ = (e) => (e ? K()(e).format('YYYY-MM-DD HH:mm:ss') : '-');
        return (0, r.jsxs)('div', {
          className: 'w-full h-full flex flex-col p-6 md:p-4 gap-4 min-h-[40dvh] max-h-[80dvh]',
          children: [
            (0, r.jsx)('div', {
              className: 'flex justify-between items-center',
              children: (0, r.jsxs)('div', {
                children: [
                  (0, r.jsx)('div', {
                    className: 'text-2xl font-bold text-primary md:text-lg',
                    children: n('game.common.matchHistoryPopup.title'),
                  }),
                  y &&
                    (0, r.jsxs)('div', {
                      className: 'text-sm text-primary/70 md:text-xs',
                      children: [n('game.common.matchHistoryPopup.tableLabel'), ': ', y],
                    }),
                ],
              }),
            }),
            t
              ? u
                ? (0, r.jsx)('div', {
                    className: 'flex-1 flex items-center justify-center',
                    children: (0, r.jsx)(l.c, { size: 'sm' }),
                  })
                : 0 === d.length
                  ? (0, r.jsx)('div', {
                      className: 'flex-1 flex items-center justify-center text-primary/70',
                      children: n('game.common.matchHistoryPopup.noData'),
                    })
                  : (0, r.jsxs)(r.Fragment, {
                      children: [
                        (0, r.jsxs)('div', {
                          className: 'flex-1 overflow-y-auto',
                          children: [
                            (0, r.jsxs)('div', {
                              className:
                                'grid grid-cols-4 text-xs text-primary/70 border-b border-white/5 pb-2 gap-2 md:text-[0.7rem]',
                              children: [
                                (0, r.jsx)('div', { children: n('game.common.matchHistoryPopup.round') }),
                                (0, r.jsx)('div', { children: n('game.common.matchHistoryPopup.time') }),
                                (0, r.jsx)('div', { children: n('game.common.matchHistoryPopup.result') }),
                                (0, r.jsx)('div', { children: n('game.common.matchHistoryPopup.video') }),
                              ],
                            }),
                            (0, r.jsx)('div', {
                              className: 'divide-y divide-white/5',
                              children: d.map((e) =>
                                (0, r.jsxs)(
                                  'div',
                                  {
                                    className:
                                      'grid grid-cols-4 py-3 text-sm text-primary items-center gap-2 md:text-xs',
                                    children: [
                                      (0, r.jsxs)('div', {
                                        className: 'font-semibold',
                                        children: ['#', e.round_number],
                                      }),
                                      (0, r.jsx)('div', {
                                        className: 'text-primary/80',
                                        children: _(e.game_end_time || e.finish_time || e.created_at),
                                      }),
                                      (0, r.jsx)('div', { className: 'text-primary', children: N(e) }),
                                      (0, r.jsx)('div', {
                                        className: 'flex items-center',
                                        children: e.video_url
                                          ? (0, r.jsxs)('button', {
                                              className: 'flex justify-center items-center gap-1',
                                              onClick: () => f(e.video_url),
                                              children: [
                                                (0, r.jsx)(eC.Z, { className: 'w-4 h-4' }),
                                                n('game.common.matchHistoryPopup.watch'),
                                              ],
                                            })
                                          : (0, r.jsxs)('div', {
                                              className: 'flex justify-center items-center gap-1 text-primary/40',
                                              children: [
                                                (0, r.jsx)(eS.Z, { className: 'w-4 h-4' }),
                                                (0, r.jsx)('span', {
                                                  className: 'text-xs',
                                                  children: n('game.common.matchHistoryPopup.pending'),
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
                          ],
                        }),
                        v > 8 &&
                          (0, r.jsx)('div', {
                            className: 'flex justify-center mt-4 md:mt-3',
                            children: (0, r.jsx)(eb.g, {
                              total: Math.max(1, Math.ceil(v / 8)),
                              page: h,
                              onChange: g,
                              classNames: {
                                item: 'bg-transparent hover:bg-white/10 text-primary md:text-xs md:min-w-8 md:h-8',
                                cursor: 'bg-white/10 text-primary md:text-xs md:min-w-8 md:h-8',
                              },
                            }),
                          }),
                      ],
                    })
              : (0, r.jsx)('div', {
                  className: 'flex-1 flex items-center justify-center text-primary/70',
                  children: n('game.common.matchHistoryPopup.noTable'),
                }),
            (0, r.jsx)(eI, {
              show: !!b,
              src: b,
              title: n('game.common.matchHistoryPopup.video'),
              onClose: () => f(null),
            }),
          ],
        });
      };
      var eD = s(42421);
      function eM(e) {
        let { show: t, onClose: s } = e,
          l = (0, Y.Z)('(max-width: 47.9375rem)');
        return t
          ? l
            ? (0, r.jsx)(
                eo.Z,
                {
                  show: t,
                  onClose: s,
                  disableCloseIcon: !0,
                  className: 'w-full',
                  children: (0, r.jsx)(eO, { show: t, onClose: s }),
                },
                'popup',
              )
            : (0, r.jsx)(
                ec.Z,
                {
                  show: t,
                  onClose: s,
                  disableCloseIcon: !0,
                  className: 'w-[56rem]',
                  children: (0, r.jsx)(eO, { show: t, onClose: s }),
                },
                'modal',
              )
          : null;
      }
      let eO = (e) => {
        let { show: t, onClose: s } = e,
          a = (0, p.T_)(),
          i = (0, Y.Z)('(max-width: 47.9375rem)'),
          [n, d] = (0, o.useState)([]),
          [m, u] = (0, o.useState)(null),
          [x, b] = (0, o.useState)(!1),
          [f, h] = (0, o.useState)(null);
        (0, o.useEffect)(() => {
          t && g();
        }, [t]);
        let g = async () => {
            b(!0);
            try {
              let { data: t } = await (0, c.y_)(1, 100);
              if (null == t ? void 0 : t.list) {
                var e;
                (d(t.list), u(null !== (e = t.list[0]) && void 0 !== e ? e : null));
              } else (d([]), u(null));
            } finally {
              b(!1);
            }
          },
          v = (e) => {
            (u(e), i && h(f === e.id ? null : e.id));
          },
          j = (e) => (e ? new Date(e).toLocaleString() : '');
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
                  children: a('game.common.termsPopup.title'),
                }),
                (0, r.jsx)('img', {
                  src: '/images/game-header-line-right.svg',
                  className: 'flex-1 max-w-[4rem] md:w-[3rem]',
                }),
                (0, r.jsx)('img', {
                  onClick: s,
                  src: '/images/ico-close.png',
                  className:
                    'w-[2.375rem] h-[2.8rem] absolute -right-[1rem] -top-[1.2rem] cursor-pointer md:w-[1.875rem] md:h-[2.2rem] md:right-[0.5rem] md:top-[0.5rem]',
                }),
              ],
            }),
            (0, r.jsx)('div', { className: 'h-5 md:h-3' }),
            (0, r.jsxs)('div', {
              className: 'relative flex-1 self-stretch flex p-4 bg-[#17130D] overflow-visible md:flex-col md:p-2',
              children: [
                !i &&
                  (0, r.jsx)('div', {
                    className: 'w-64 self-stretch overflow-y-auto px-4 relative rounded-sm scrollbar-hide',
                    children: (0, r.jsx)('div', {
                      className: 'bg-[#2F261D] self-stretch h-full',
                      children: x
                        ? (0, r.jsx)('div', {
                            className: 'w-full flex items-center justify-center min-h-full py-32',
                            children: (0, r.jsx)(l.c, { size: 'sm' }),
                          })
                        : 0 === n.length
                          ? (0, r.jsx)('div', {
                              className: 'flex items-center justify-center h-full text-primary',
                              children: a('game.common.termsPopup.noData'),
                            })
                          : n.map((e) =>
                              (0, r.jsx)(
                                'div',
                                {
                                  onClick: () => v(e),
                                  className:
                                    'relative p-4 cursor-pointer ring-[1px] ring-inset transition-colors '.concat(
                                      (null == m ? void 0 : m.id) === e.id
                                        ? 'ring-primary/70 bg-[#3A2F23]'
                                        : 'bg-[#2F261D]',
                                    ),
                                  children: (0, r.jsx)('div', {
                                    className: 'text-sm font-medium text-primary line-clamp-2',
                                    children:
                                      e.title ||
                                      e.version ||
                                      ''.concat(a('game.common.matchHistoryPopup.round'), ' ').concat(e.id),
                                  }),
                                },
                                e.id,
                              ),
                            ),
                    }),
                  }),
                i &&
                  (0, r.jsx)('div', {
                    className: 'w-full overflow-y-auto min-h-[30dvh] max-h-[80dvh]',
                    children: (0, r.jsx)('div', {
                      className: 'bg-[#2F261D] self-stretch rounded overflow-hidden',
                      children: x
                        ? (0, r.jsx)('div', {
                            className: 'w-full flex items-center justify-center min-h-[10rem]',
                            children: (0, r.jsx)(l.c, { size: 'sm' }),
                          })
                        : 0 === n.length
                          ? (0, r.jsx)('div', {
                              className: 'flex items-center justify-center min-h-[10rem] text-primary',
                              children: a('game.common.termsPopup.noData'),
                            })
                          : n.map((e) =>
                              (0, r.jsxs)(
                                'div',
                                {
                                  className: 'border-b border-white/5',
                                  children: [
                                    (0, r.jsxs)('div', {
                                      onClick: () => v(e),
                                      className:
                                        'relative p-3 bg-[#2F261D] cursor-pointer flex items-center justify-between '.concat(
                                          f === e.id ? 'ring-1 ring-primary/70 ring-inset' : '',
                                        ),
                                      children: [
                                        (0, r.jsx)('div', {
                                          className: 'text-xs font-medium text-primary flex-1 pr-2',
                                          children: e.title || e.version || '#'.concat(e.id),
                                        }),
                                        (0, r.jsx)(eD.Z, {
                                          className: 'w-4 h-4 text-primary transition-transform duration-300 '.concat(
                                            f === e.id ? 'rotate-180' : '',
                                          ),
                                        }),
                                      ],
                                    }),
                                    (0, r.jsx)('div', {
                                      className: 'overflow-hidden transition-all duration-300 ease-in-out '.concat(
                                        f === e.id ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0',
                                      ),
                                      children: (0, r.jsxs)('div', {
                                        className: 'p-3 bg-[#17130D] space-y-2',
                                        children: [
                                          (0, r.jsx)('h2', {
                                            className: 'text-base font-bold text-primary',
                                            children: e.title || e.version || '#'.concat(e.id),
                                          }),
                                          (0, r.jsx)('div', {
                                            className: 'text-xs text-primary/70',
                                            children: a('game.common.termsPopup.updatedAt', {
                                              date: j(e.updated_at || e.created_at),
                                            }),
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
                !i &&
                  (0, r.jsx)('div', {
                    className: 'flex-1 overflow-y-auto px-6',
                    children: x
                      ? (0, r.jsx)('div', {
                          className: 'w-full flex items-center justify-center min-h-full py-32',
                          children: (0, r.jsx)(l.c, { size: 'sm' }),
                        })
                      : m
                        ? (0, r.jsxs)('div', {
                            className: 'space-y-3',
                            children: [
                              (0, r.jsx)('h2', {
                                className: 'text-2xl font-bold text-primary',
                                children: m.title || m.version || '#'.concat(m.id),
                              }),
                              (0, r.jsx)('div', {
                                className: 'text-sm text-primary/80',
                                children: a('game.common.termsPopup.updatedAt', {
                                  date: j(m.updated_at || m.created_at),
                                }),
                              }),
                              (0, r.jsx)('div', {
                                className: 'prose prose-invert max-w-none text-primary',
                                dangerouslySetInnerHTML: { __html: m.content },
                              }),
                            ],
                          })
                        : (0, r.jsx)('div', {
                            className: 'flex items-center justify-center h-full text-primary',
                            children: a('game.common.termsPopup.noData'),
                          }),
                  }),
              ],
            }),
          ],
        });
      };
      var eZ = s(37548);
      function eR() {
        let e = (0, R.useSearchParams)(),
          t = e.get('game_type'),
          s = e.get('table_id'),
          { hideMenu: a } = (0, ew.q)();
        (0, R.useRouter)();
        let i = (0, p.T_)(),
          n = (0, Y.Z)('(max-width: 47.9375rem)'),
          {
            tables: d,
            tableIndexes: m,
            isDoubleColumnMode: u,
            authenticated: x,
            showDefaultChipsPopup: b,
            showBetHistoryPopup: f,
            showAddChipPopup: g,
            popupTableId: v,
            showInfoOptionsPopup: j,
            showMatchHistoryPopup: w,
            showTermsPopup: N,
            showAnnouncementInfoPopup: _,
            infoTableId: k,
            infoGameType: A,
          } = h(),
          [C, S] = (0, o.useState)(!0),
          { sendMessage: I, lastJsonMessage: E, connected: T } = y();
        return (
          (0, o.useEffect)(() => {
            if (E)
              try {
                let { type: e, topic: t, data: s } = E;
                switch (e) {
                  case 'login_success':
                    (console.log('Login success, balance:', null == s ? void 0 : s.balance),
                      h.setState({ authenticated: !0 }));
                    break;
                  case 'all_game_status': {
                    let e = (null == s ? void 0 : s.table_id) ? Number(s.table_id) : null;
                    if (!e || !(null == s ? void 0 : s.status)) return;
                    h.setState((t) => ({
                      allGameStatus: {
                        ...t.allGameStatus,
                        [e]: { status: s.status, stopBettingSoon: !!s.stopBettingSoon },
                      },
                    }));
                    break;
                  }
                  case 'rate_limit_error':
                    P.A.error(
                      (null == s ? void 0 : s.message)
                        ? i('game.common.notifications.error', { message: s.message })
                        : i('common.error'),
                    );
                }
              } catch (e) {
                console.error('Error handling WebSocket message:', e);
              }
          }, [E]),
          (0, o.useEffect)(() => {
            try {
              if (T) {
                if (!x) {
                  let e = (0, el.LP)();
                  e && I(JSON.stringify({ type: 'login', data: { token: e } }));
                }
              } else h.setState({ authenticated: !1 });
            } catch (e) {
              console.error('Error in WebSocket authentication:', e);
            }
          }, [T, x, I]),
          (0, o.useEffect)(() => {
            t &&
              (async () => {
                try {
                  S(!0);
                  let { data: e } = await (0, c.Lk)(t),
                    s = Array.isArray(e) ? e : [],
                    r = s.reduce((e, t) => {
                      var s;
                      let r = null == t ? void 0 : null === (s = t.latestRound) || void 0 === s ? void 0 : s.status;
                      return ((null == t ? void 0 : t.id) && r && (e[t.id] = { status: r, stopBettingSoon: !1 }), e);
                    }, {});
                  h.setState({ tables: s, allGameStatus: r });
                } catch (e) {
                  console.error('Failed to fetch tables:', e);
                } finally {
                  S(!1);
                }
              })();
          }, [t]),
          (0, o.useEffect)(() => {
            if (!(d.length <= 0))
              try {
                let e = [];
                if (s) {
                  let t = d.findIndex((e) => (null == e ? void 0 : e.id) === Number(s));
                  if (-1 !== t) {
                    if (d.length <= 1 || n || !u) e = [t];
                    else {
                      e = [t];
                      let s = d.findIndex((e, s) => s !== t);
                      -1 !== s && e.push(s);
                    }
                  } else e = d.length <= 1 || n || !u ? [0] : [0, 1];
                } else e = d.length <= 1 || n || !u ? [0] : [0, 1];
                h.setState({ tableIndexes: e });
              } catch (e) {
                console.error('Error initializing table indexes:', e);
              }
          }, [n, d, u, s]),
          (0, o.useEffect)(() => {
            n && h.setState({ isDoubleColumnMode: !1 });
          }, [n]),
          (0, o.useEffect)(() => (ew.q.setState({ hideMenu: !0 }), () => ew.q.setState({ hideMenu: !1 })), []),
          (0, r.jsxs)('div', {
            className: 'w-screen flex flex-col self-stretch home-bg mx-auto relative',
            children: [
              !(n && a) && (0, r.jsx)(er.Z, {}),
              (0, r.jsxs)('div', {
                className: 'w-full h-full flex flex-1 items-center justify-center overflow-hidden',
                children: [
                  (C || !x) &&
                    (0, r.jsx)('div', {
                      className: 'w-full h-[30rem] flex items-center justify-center',
                      children: (0, r.jsx)(l.c, { size: 'sm' }),
                    }),
                  !C &&
                    0 === d.length &&
                    (0, r.jsx)('div', {
                      className: 'w-full h-[30rem] flex items-center justify-center',
                      children: (0, r.jsx)('div', {
                        className: 'text-white text-2xl font-semibold text-center',
                        children: i('game.common.errors.tableUnavailable'),
                      }),
                    }),
                  'cockfight' === t &&
                    (0, r.jsxs)(ea, {
                      baseWidth: n ? 390 : u ? 1500 : 1e3,
                      baseHeight: n ? 685 : 888,
                      children: [
                        x && !n && m.length > 0 && (0, r.jsx)(en, {}),
                        x && m.map((e) => (0, r.jsx)(B, { tableIndex: e }, e)),
                      ],
                    }),
                  'sicbo' === t &&
                    (0, r.jsxs)(ea, {
                      baseWidth: n ? 390 : u ? 1500 : 1e3,
                      baseHeight: n ? 895 : 1040,
                      children: [
                        x && !n && m.length > 0 && (0, r.jsx)(en, {}),
                        x && m.map((e) => (0, r.jsx)(es, { tableIndex: e }, e)),
                      ],
                    }),
                ],
              }),
              'cockfight' === t &&
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsx)(em, {
                      show: b,
                      onClose: () => h.setState({ showDefaultChipsPopup: !1, popupTableId: null }),
                    }),
                    (0, r.jsx)(eg, { show: g, onClose: () => h.setState({ showAddChipPopup: !1 }) }),
                  ],
                }),
              'sicbo' === t &&
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsx)(ex, {
                      show: b,
                      onClose: () => h.setState({ showDefaultChipsPopup: !1, popupTableId: null }),
                    }),
                    (0, r.jsx)(ej, { show: g, onClose: () => h.setState({ showAddChipPopup: !1 }) }),
                  ],
                }),
              (0, r.jsx)(ep, {
                tableId: null != v ? v : void 0,
                show: f,
                onClose: () => h.setState({ showBetHistoryPopup: !1, popupTableId: null }),
              }),
              (0, r.jsx)(ek, { show: j, onClose: () => h.setState({ showInfoOptionsPopup: !1 }) }),
              (0, r.jsx)(eE, {
                show: w,
                tableId: null != k ? k : void 0,
                gameType: A,
                onClose: () => h.setState({ showMatchHistoryPopup: !1, infoTableId: null, infoGameType: null }),
              }),
              (0, r.jsx)(eZ.Z, { show: _, onClose: () => h.setState({ showAnnouncementInfoPopup: !1 }) }),
              (0, r.jsx)(eM, { show: N, onClose: () => h.setState({ showTermsPopup: !1 }) }),
            ],
          })
        );
      }
    },
    83222: function (e, t, s) {
      'use strict';
      s.d(t, {
        E: function () {
          return l;
        },
      });
      var r = s(16463);
      function l() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '/',
          t = (0, r.useRouter)();
        return () => {
          window.history.length > 1 && document.referrer && new URL(document.referrer).origin === window.location.origin
            ? t.back()
            : t.replace(e);
        };
      }
    },
    21160: function (e, t, s) {
      'use strict';
      s.d(t, {
        L: function () {
          return n;
        },
      });
      var r = s(10903),
        l = s(89291),
        a = s(6486),
        i = s(68434);
      let n = (0, r.U)()(
        (0, l.tJ)(
          (e, t) => ({
            user: null,
            initialized: !1,
            setUser: (t) => e({ user: t }),
            fetchUserInfo: async () => {
              if (!t().initialized && (0, i.LP)())
                try {
                  let { data: t } = await (0, a.bG)();
                  t && e({ user: t, initialized: !0 });
                } catch (e) {
                  console.error('Failed to fetch user info:', e);
                }
            },
          }),
          { name: 'user-storage', storage: (0, l.FL)(() => localStorage), partialize: (e) => ({ user: e.user }) },
        ),
      );
    },
    59725: function (e, t, s) {
      'use strict';
      let r = (0, s(55304).Z)();
      t.Z = r;
    },
    5217: function (e, t, s) {
      'use strict';
      s.d(t, {
        uf: function () {
          return l;
        },
        xG: function () {
          return a;
        },
      });
      var r = s(5626);
      (r.Z.registerLanguage({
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
        r.Z.setLanguage('vi-VN'));
      let l = (e) => (0, r.Z)(e || 0).format({ thousandSeparated: !0 }),
        a = function (e) {
          arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return e
            ? (0, r.Z)(Number(e) || 0).formatCurrency({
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
  },
  function (e) {
    (e.O(0, [5349, 8497, 7232, 8755, 6127, 226, 8962, 2602, 7606, 9495, 2396, 2971, 7023, 1744], function () {
      return e((e.s = 55406));
    }),
      (_N_E = e.O()));
  },
]);
