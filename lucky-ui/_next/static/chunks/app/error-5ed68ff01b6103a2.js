(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7601],
  {
    50253: function (e, t, n) {
      Promise.resolve().then(n.bind(n, 34845));
    },
    34845: function (e, t, n) {
      'use strict';
      (n.r(t),
        n.d(t, {
          default: function () {
            return a;
          },
        }));
      var r = n(57437),
        i = n(2265),
        s = n(98755);
      let l = {
        en: {
          title: 'Application Error',
          description: 'The application encountered a critical error. Please refresh the page and try again.',
          refresh: 'Refresh Page',
        },
        zh: {
          title: '應用程序出錯了',
          description: '應用程序遇到了一個嚴重錯誤，請刷新頁面重試。',
          refresh: '刷新頁面',
        },
        vi: {
          title: 'Lỗi ứng dụng',
          description: 'Ứng dụng gặp lỗi nghi\xeam trọng. Vui l\xf2ng l\xe0m mới trang v\xe0 thử lại.',
          refresh: 'L\xe0m mới',
        },
      };
      function a(e) {
        let { error: t, reset: n } = e;
        (0, i.useEffect)(() => {
          console.error('Global Error:', t);
        }, [t]);
        let a = navigator.language.startsWith('zh') ? 'zh' : navigator.language.startsWith('vi') ? 'vi' : 'en',
          c = l[a];
        return (0, r.jsx)('html', {
          lang: a,
          children: (0, r.jsx)('body', {
            className: 'bg-[#15161B] text-white',
            children: (0, r.jsx)('div', {
              className: 'flex flex-col items-center justify-center min-h-screen p-4',
              children: (0, r.jsxs)('div', {
                className: 'text-center max-w-md',
                children: [
                  (0, r.jsx)('h2', { className: 'text-2xl font-bold mb-4', children: c.title }),
                  (0, r.jsx)('p', { className: 'text-gray-400 mb-6', children: c.description }),
                  (0, r.jsx)(s.A, {
                    className: 'text-white bg-white/20',
                    onPress: () => window.location.reload(),
                    children: c.refresh,
                  }),
                ],
              }),
            }),
          }),
        });
      }
    },
  },
  function (e) {
    (e.O(0, [8497, 8755, 2971, 7023, 1744], function () {
      return e((e.s = 50253));
    }),
      (_N_E = e.O()));
  },
]);
