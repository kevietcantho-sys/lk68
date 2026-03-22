(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1919],
  {
    70211: function (e, r, n) {
      Promise.resolve().then(n.bind(n, 20093));
    },
    20093: function (e, r, n) {
      'use strict';
      (n.r(r),
        n.d(r, {
          default: function () {
            return i;
          },
        }));
      var t = n(57437),
        o = n(2265),
        c = n(98755),
        s = n(55153);
      function i(e) {
        let { error: r, reset: n } = e,
          i = (0, s.T_)();
        return (
          (0, o.useEffect)(() => {
            console.error('Game page error:', r);
          }, [r]),
          (0, t.jsx)('div', {
            className: 'flex flex-col items-center justify-center min-h-screen bg-[#15161B] text-white p-4',
            children: (0, t.jsxs)('div', {
              className: 'text-center max-w-md',
              children: [
                (0, t.jsx)('h2', {
                  className: 'text-2xl font-bold mb-4',
                  children: i('components.errorBoundary.gameError'),
                }),
                (0, t.jsx)('p', {
                  className: 'text-gray-400 mb-6',
                  children: i('components.errorBoundary.gameErrorDescription'),
                }),
                !1,
                (0, t.jsxs)('div', {
                  className: 'flex gap-4 justify-center',
                  children: [
                    (0, t.jsx)(c.A, { color: 'primary', onPress: n, children: i('common.retry') }),
                    (0, t.jsx)(c.A, {
                      variant: 'bordered',
                      onPress: () => (window.location.href = '/'),
                      children: i('common.backToHome'),
                    }),
                  ],
                }),
              ],
            }),
          })
        );
      }
    },
    55153: function (e, r, n) {
      'use strict';
      n.d(r, {
        T_: function () {
          return c;
        },
      });
      var t = n(57232);
      function o(e, r) {
        return (...e) => {
          try {
            return r(...e);
          } catch {
            throw Error(void 0);
          }
        };
      }
      let c = o(0, t.T_);
      o(0, t.Gb);
    },
  },
  function (e) {
    (e.O(0, [8497, 7232, 8755, 2971, 7023, 1744], function () {
      return e((e.s = 70211));
    }),
      (_N_E = e.O()));
  },
]);
