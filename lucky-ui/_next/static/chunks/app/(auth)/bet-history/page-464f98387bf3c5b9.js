(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1068],
  {
    24492: function (e, t, r) {
      Promise.resolve().then(r.bind(r, 32300));
    },
    62737: function (e) {
      var t;
      ((t = function () {
        'use strict';
        var e = 'millisecond',
          t = 'second',
          r = 'minute',
          a = 'hour',
          s = 'week',
          n = 'month',
          i = 'quarter',
          o = 'year',
          c = 'date',
          l = 'Invalid Date',
          d = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
          u = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
          m = function (e, t, r) {
            var a = String(e);
            return !a || a.length >= t ? e : '' + Array(t + 1 - a.length).join(r) + e;
          },
          h = 'en',
          p = {};
        p[h] = {
          name: 'en',
          weekdays: 'Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday'.split('_'),
          months: 'January_February_March_April_May_June_July_August_September_October_November_December'.split('_'),
          ordinal: function (e) {
            var t = ['th', 'st', 'nd', 'rd'],
              r = e % 100;
            return '[' + e + (t[(r - 20) % 10] || t[r] || 'th') + ']';
          },
        };
        var f = '$isDayjsObject',
          x = function (e) {
            return e instanceof v || !(!e || !e[f]);
          },
          g = function e(t, r, a) {
            var s;
            if (!t) return h;
            if ('string' == typeof t) {
              var n = t.toLowerCase();
              (p[n] && (s = n), r && ((p[n] = r), (s = n)));
              var i = t.split('-');
              if (!s && i.length > 1) return e(i[0]);
            } else {
              var o = t.name;
              ((p[o] = t), (s = o));
            }
            return (!a && s && (h = s), s || (!a && h));
          },
          y = function (e, t) {
            if (x(e)) return e.clone();
            var r = 'object' == typeof t ? t : {};
            return ((r.date = e), (r.args = arguments), new v(r));
          },
          b = {
            s: m,
            z: function (e) {
              var t = -e.utcOffset(),
                r = Math.abs(t);
              return (t <= 0 ? '+' : '-') + m(Math.floor(r / 60), 2, '0') + ':' + m(r % 60, 2, '0');
            },
            m: function e(t, r) {
              if (t.date() < r.date()) return -e(r, t);
              var a = 12 * (r.year() - t.year()) + (r.month() - t.month()),
                s = t.clone().add(a, n),
                i = r - s < 0,
                o = t.clone().add(a + (i ? -1 : 1), n);
              return +(-(a + (r - s) / (i ? s - o : o - s)) || 0);
            },
            a: function (e) {
              return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
            },
            p: function (l) {
              return (
                { M: n, y: o, w: s, d: 'day', D: c, h: a, m: r, s: t, ms: e, Q: i }[l] ||
                String(l || '')
                  .toLowerCase()
                  .replace(/s$/, '')
              );
            },
            u: function (e) {
              return void 0 === e;
            },
          };
        ((b.l = g),
          (b.i = x),
          (b.w = function (e, t) {
            return y(e, { locale: t.$L, utc: t.$u, x: t.$x, $offset: t.$offset });
          }));
        var v = (function () {
            function m(e) {
              ((this.$L = g(e.locale, null, !0)), this.parse(e), (this.$x = this.$x || e.x || {}), (this[f] = !0));
            }
            var h = m.prototype;
            return (
              (h.parse = function (e) {
                ((this.$d = (function (e) {
                  var t = e.date,
                    r = e.utc;
                  if (null === t) return new Date(NaN);
                  if (b.u(t)) return new Date();
                  if (t instanceof Date) return new Date(t);
                  if ('string' == typeof t && !/Z$/i.test(t)) {
                    var a = t.match(d);
                    if (a) {
                      var s = a[2] - 1 || 0,
                        n = (a[7] || '0').substring(0, 3);
                      return r
                        ? new Date(Date.UTC(a[1], s, a[3] || 1, a[4] || 0, a[5] || 0, a[6] || 0, n))
                        : new Date(a[1], s, a[3] || 1, a[4] || 0, a[5] || 0, a[6] || 0, n);
                    }
                  }
                  return new Date(t);
                })(e)),
                  this.init());
              }),
              (h.init = function () {
                var e = this.$d;
                ((this.$y = e.getFullYear()),
                  (this.$M = e.getMonth()),
                  (this.$D = e.getDate()),
                  (this.$W = e.getDay()),
                  (this.$H = e.getHours()),
                  (this.$m = e.getMinutes()),
                  (this.$s = e.getSeconds()),
                  (this.$ms = e.getMilliseconds()));
              }),
              (h.$utils = function () {
                return b;
              }),
              (h.isValid = function () {
                return this.$d.toString() !== l;
              }),
              (h.isSame = function (e, t) {
                var r = y(e);
                return this.startOf(t) <= r && r <= this.endOf(t);
              }),
              (h.isAfter = function (e, t) {
                return y(e) < this.startOf(t);
              }),
              (h.isBefore = function (e, t) {
                return this.endOf(t) < y(e);
              }),
              (h.$g = function (e, t, r) {
                return b.u(e) ? this[t] : this.set(r, e);
              }),
              (h.unix = function () {
                return Math.floor(this.valueOf() / 1e3);
              }),
              (h.valueOf = function () {
                return this.$d.getTime();
              }),
              (h.startOf = function (e, i) {
                var l = this,
                  d = !!b.u(i) || i,
                  u = b.p(e),
                  m = function (e, t) {
                    var r = b.w(l.$u ? Date.UTC(l.$y, t, e) : new Date(l.$y, t, e), l);
                    return d ? r : r.endOf('day');
                  },
                  h = function (e, t) {
                    return b.w(l.toDate()[e].apply(l.toDate('s'), (d ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(t)), l);
                  },
                  p = this.$W,
                  f = this.$M,
                  x = this.$D,
                  g = 'set' + (this.$u ? 'UTC' : '');
                switch (u) {
                  case o:
                    return d ? m(1, 0) : m(31, 11);
                  case n:
                    return d ? m(1, f) : m(0, f + 1);
                  case s:
                    var y = this.$locale().weekStart || 0,
                      v = (p < y ? p + 7 : p) - y;
                    return m(d ? x - v : x + (6 - v), f);
                  case 'day':
                  case c:
                    return h(g + 'Hours', 0);
                  case a:
                    return h(g + 'Minutes', 1);
                  case r:
                    return h(g + 'Seconds', 2);
                  case t:
                    return h(g + 'Milliseconds', 3);
                  default:
                    return this.clone();
                }
              }),
              (h.endOf = function (e) {
                return this.startOf(e, !1);
              }),
              (h.$set = function (s, i) {
                var l,
                  d = b.p(s),
                  u = 'set' + (this.$u ? 'UTC' : ''),
                  m = (((l = {}).day = u + 'Date'),
                  (l[c] = u + 'Date'),
                  (l[n] = u + 'Month'),
                  (l[o] = u + 'FullYear'),
                  (l[a] = u + 'Hours'),
                  (l[r] = u + 'Minutes'),
                  (l[t] = u + 'Seconds'),
                  (l[e] = u + 'Milliseconds'),
                  l)[d],
                  h = 'day' === d ? this.$D + (i - this.$W) : i;
                if (d === n || d === o) {
                  var p = this.clone().set(c, 1);
                  (p.$d[m](h), p.init(), (this.$d = p.set(c, Math.min(this.$D, p.daysInMonth())).$d));
                } else m && this.$d[m](h);
                return (this.init(), this);
              }),
              (h.set = function (e, t) {
                return this.clone().$set(e, t);
              }),
              (h.get = function (e) {
                return this[b.p(e)]();
              }),
              (h.add = function (e, i) {
                var c,
                  l = this;
                e = Number(e);
                var d = b.p(i),
                  u = function (t) {
                    var r = y(l);
                    return b.w(r.date(r.date() + Math.round(t * e)), l);
                  };
                if (d === n) return this.set(n, this.$M + e);
                if (d === o) return this.set(o, this.$y + e);
                if ('day' === d) return u(1);
                if (d === s) return u(7);
                var m = (((c = {})[r] = 6e4), (c[a] = 36e5), (c[t] = 1e3), c)[d] || 1,
                  h = this.$d.getTime() + e * m;
                return b.w(h, this);
              }),
              (h.subtract = function (e, t) {
                return this.add(-1 * e, t);
              }),
              (h.format = function (e) {
                var t = this,
                  r = this.$locale();
                if (!this.isValid()) return r.invalidDate || l;
                var a = e || 'YYYY-MM-DDTHH:mm:ssZ',
                  s = b.z(this),
                  n = this.$H,
                  i = this.$m,
                  o = this.$M,
                  c = r.weekdays,
                  d = r.months,
                  m = r.meridiem,
                  h = function (e, r, s, n) {
                    return (e && (e[r] || e(t, a))) || s[r].slice(0, n);
                  },
                  p = function (e) {
                    return b.s(n % 12 || 12, e, '0');
                  },
                  f =
                    m ||
                    function (e, t, r) {
                      var a = e < 12 ? 'AM' : 'PM';
                      return r ? a.toLowerCase() : a;
                    };
                return a.replace(u, function (e, a) {
                  return (
                    a ||
                    (function (e) {
                      switch (e) {
                        case 'YY':
                          return String(t.$y).slice(-2);
                        case 'YYYY':
                          return b.s(t.$y, 4, '0');
                        case 'M':
                          return o + 1;
                        case 'MM':
                          return b.s(o + 1, 2, '0');
                        case 'MMM':
                          return h(r.monthsShort, o, d, 3);
                        case 'MMMM':
                          return h(d, o);
                        case 'D':
                          return t.$D;
                        case 'DD':
                          return b.s(t.$D, 2, '0');
                        case 'd':
                          return String(t.$W);
                        case 'dd':
                          return h(r.weekdaysMin, t.$W, c, 2);
                        case 'ddd':
                          return h(r.weekdaysShort, t.$W, c, 3);
                        case 'dddd':
                          return c[t.$W];
                        case 'H':
                          return String(n);
                        case 'HH':
                          return b.s(n, 2, '0');
                        case 'h':
                          return p(1);
                        case 'hh':
                          return p(2);
                        case 'a':
                          return f(n, i, !0);
                        case 'A':
                          return f(n, i, !1);
                        case 'm':
                          return String(i);
                        case 'mm':
                          return b.s(i, 2, '0');
                        case 's':
                          return String(t.$s);
                        case 'ss':
                          return b.s(t.$s, 2, '0');
                        case 'SSS':
                          return b.s(t.$ms, 3, '0');
                        case 'Z':
                          return s;
                      }
                      return null;
                    })(e) ||
                    s.replace(':', '')
                  );
                });
              }),
              (h.utcOffset = function () {
                return -(15 * Math.round(this.$d.getTimezoneOffset() / 15));
              }),
              (h.diff = function (e, c, l) {
                var d,
                  u = this,
                  m = b.p(c),
                  h = y(e),
                  p = (h.utcOffset() - this.utcOffset()) * 6e4,
                  f = this - h,
                  x = function () {
                    return b.m(u, h);
                  };
                switch (m) {
                  case o:
                    d = x() / 12;
                    break;
                  case n:
                    d = x();
                    break;
                  case i:
                    d = x() / 3;
                    break;
                  case s:
                    d = (f - p) / 6048e5;
                    break;
                  case 'day':
                    d = (f - p) / 864e5;
                    break;
                  case a:
                    d = f / 36e5;
                    break;
                  case r:
                    d = f / 6e4;
                    break;
                  case t:
                    d = f / 1e3;
                    break;
                  default:
                    d = f;
                }
                return l ? d : b.a(d);
              }),
              (h.daysInMonth = function () {
                return this.endOf(n).$D;
              }),
              (h.$locale = function () {
                return p[this.$L];
              }),
              (h.locale = function (e, t) {
                if (!e) return this.$L;
                var r = this.clone(),
                  a = g(e, t, !0);
                return (a && (r.$L = a), r);
              }),
              (h.clone = function () {
                return b.w(this.$d, this);
              }),
              (h.toDate = function () {
                return new Date(this.valueOf());
              }),
              (h.toJSON = function () {
                return this.isValid() ? this.toISOString() : null;
              }),
              (h.toISOString = function () {
                return this.$d.toISOString();
              }),
              (h.toString = function () {
                return this.$d.toUTCString();
              }),
              m
            );
          })(),
          w = v.prototype;
        return (
          (y.prototype = w),
          [
            ['$ms', e],
            ['$s', t],
            ['$m', r],
            ['$H', a],
            ['$W', 'day'],
            ['$M', n],
            ['$y', o],
            ['$D', c],
          ].forEach(function (e) {
            w[e[1]] = function (t) {
              return this.$g(t, e[0], e[1]);
            };
          }),
          (y.extend = function (e, t) {
            return (e.$i || (e(t, v, y), (e.$i = !0)), y);
          }),
          (y.locale = g),
          (y.isDayjs = x),
          (y.unix = function (e) {
            return y(1e3 * e);
          }),
          (y.en = p[h]),
          (y.Ls = p),
          (y.p = {}),
          y
        );
      }),
        (e.exports = t()));
    },
    96454: function (e) {
      var t;
      ((t = function () {
        return function (e, t) {
          t.prototype.isSameOrAfter = function (e, t) {
            return this.isSame(e, t) || this.isAfter(e, t);
          };
        };
      }),
        (e.exports = t()));
    },
    90748: function (e) {
      var t;
      ((t = function () {
        return function (e, t) {
          t.prototype.isSameOrBefore = function (e, t) {
            return this.isSame(e, t) || this.isBefore(e, t);
          };
        };
      }),
        (e.exports = t()));
    },
    29056: function (e, t, r) {
      'use strict';
      r.d(t, {
        Z: function () {
          return a;
        },
      });
      let a = (0, r(78030).Z)('text-search', [
        ['path', { d: 'M21 6H3', key: '1jwq7v' }],
        ['path', { d: 'M10 12H3', key: '1ulcyk' }],
        ['path', { d: 'M10 18H3', key: '13769t' }],
        ['circle', { cx: '17', cy: '15', r: '3', key: '1upz2a' }],
        ['path', { d: 'm21 19-1.9-1.9', key: 'dwi7p8' }],
      ]);
    },
    6486: function (e, t, r) {
      'use strict';
      r.d(t, {
        Ey: function () {
          return i;
        },
        GD: function () {
          return d;
        },
        IJ: function () {
          return S;
        },
        Ip: function () {
          return H;
        },
        Lk: function () {
          return $;
        },
        N8: function () {
          return g;
        },
        QE: function () {
          return n;
        },
        T7: function () {
          return b;
        },
        UY: function () {
          return v;
        },
        Y5: function () {
          return N;
        },
        _G: function () {
          return p;
        },
        a4: function () {
          return j;
        },
        b9: function () {
          return u;
        },
        bG: function () {
          return s;
        },
        c0: function () {
          return l;
        },
        cO: function () {
          return x;
        },
        eU: function () {
          return o;
        },
        ek: function () {
          return y;
        },
        iL: function () {
          return h;
        },
        i_: function () {
          return w;
        },
        me: function () {
          return c;
        },
        nA: function () {
          return f;
        },
        qm: function () {
          return M;
        },
        rX: function () {
          return m;
        },
        xK: function () {
          return _;
        },
        y_: function () {
          return D;
        },
      });
      var a = r(66508);
      let s = () => (0, a.Z)({ url: '/api/user/info', method: 'get' }),
        n = (e, t, r) =>
          (0, a.Z)({ url: '/api/otp/send', method: 'post', data: { type: e, phone: t, country_code: r } }),
        i = () => (0, a.Z)({ url: '/api/banner/list', method: 'get' }),
        o = (e, t, r, s, n) =>
          (0, a.Z)({
            url: '/api/auth/login',
            method: 'post',
            data: { type: e, account: t, password: r, otp: s, country_code: n },
          }),
        c = (e, t, r, s, n, i) =>
          (0, a.Z)({
            url: '/api/auth/register',
            method: 'post',
            data: { username: e, phone: t, realname: r, password: s, referral: n, country_code: i },
          }),
        l = (e, t, r, s) =>
          (0, a.Z)({
            url: '/api/auth/reset-password',
            method: 'post',
            data: { phone: e, password: t, otp: r, country_code: s },
          }),
        d = (e, t) =>
          (0, a.Z)({
            url: '/api/user/change-login-password',
            method: 'post',
            data: { old_password: e, new_password: t },
          }),
        u = (e, t) =>
          (0, a.Z)({
            url: '/api/user/change-transaction-password',
            method: 'post',
            data: { old_password: e, new_password: t },
          }),
        m = () => (0, a.Z)({ url: '/api/user/has-transaction-password', method: 'get' }),
        h = () => (0, a.Z)({ url: '/api/wallet/info', method: 'get' }),
        p = (e, t) => (0, a.Z)({ url: '/api/wallet/logs', method: 'get', params: { page: e, limit: t } }),
        f = () => (0, a.Z)({ url: '/api/wallet/payment-gateway', method: 'get' }),
        x = function (e, t, r) {
          let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : '';
          return (0, a.Z)({
            url: '/api/wallet/create-deposit-order',
            method: 'post',
            data: { payment_gateway_id: e, amount: t, return_url: r, bank_code: s },
          });
        },
        g = (e, t) => (0, a.Z)({ url: '/api/wallet/deposit-orders', method: 'get', params: { page: e, limit: t } }),
        y = (e) => (0, a.Z)({ url: '/api/wallet/deposit-order-detail', method: 'get', params: { order_no: e } }),
        b = (e) =>
          (0, a.Z)({ url: '/api/wallet/bank-accounts', method: 'get', params: e ? { payment_gateway_id: e } : void 0 }),
        v = (e) => (0, a.Z)({ url: '/api/wallet/save-bank-account', method: 'post', data: e }),
        w = (e) => (0, a.Z)({ url: '/api/wallet/delete-bank-account', method: 'post', data: { id: e } }),
        j = (e) => (0, a.Z)({ url: '/api/wallet/create-withdraw-order', method: 'post', data: e }),
        N = (e, t) => (0, a.Z)({ url: '/api/wallet/withdraw-orders', method: 'get', params: { page: e, limit: t } }),
        $ = (e) => (0, a.Z)({ url: '/api/game/tables', method: 'get', params: { type: e } }),
        _ = (e) => (0, a.Z)({ url: '/api/game/user-bets', method: 'get', params: e }),
        S = function (e) {
          let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
          return (0, a.Z)({ url: '/api/game/rounds/past', method: 'get', params: { tableId: e, limit: t, page: r } });
        },
        M = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100;
          return (0, a.Z)({ url: '/api/announcement/list', method: 'get', params: { page: e, limit: t } });
        },
        D = function () {
          let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 50;
          return (0, a.Z)({ url: '/api/terms/list', method: 'get', params: { page: e, limit: t } });
        },
        H = () => (0, a.Z)({ url: '/api/customer-service/list', method: 'get' });
    },
    32300: function (e, t, r) {
      'use strict';
      (r.r(t),
        r.d(t, {
          default: function () {
            return v;
          },
        }));
      var a = r(57437),
        s = r(2265),
        n = r(53538),
        i = r(8127),
        o = r(64673),
        c = r(47606),
        l = r(62737),
        d = r.n(l),
        u = r(96454),
        m = r.n(u),
        h = r(90748),
        p = r.n(h),
        f = r(6486),
        x = r(55153),
        g = r(32197),
        y = r(29056),
        b = r(5217);
      function v() {
        let e = (0, x.T_)(),
          [t, r] = (0, s.useState)([]),
          [l, u] = (0, s.useState)(!1),
          [m, h] = (0, s.useState)(1),
          [p, v] = (0, s.useState)(0),
          [w, j] = (0, s.useState)('all'),
          [N, $] = (0, s.useState)('all'),
          [_, S] = (0, s.useState)('all'),
          [M, D] = (0, s.useState)({
            today_bet_count: 0,
            today_win_count: 0,
            today_lose_count: 0,
            today_wagered: 0,
            today_pnl: 0,
            today_win_rate: 0,
          });
        ((0, s.useEffect)(() => {
          H();
        }, [m]),
          (0, s.useEffect)(() => {
            1 === m ? H() : h(1);
          }, [w, N, _]));
        let H = async () => {
          try {
            u(!0);
            let e = { page: m, limit: 6 };
            ('all' !== w && (e.game_type_code = w), 'all' !== _ && (e.status = _), 'all' !== N && (e.time_range = N));
            let { data: t } = await (0, f.xK)(e);
            (r(t.list), v(t.total), t.today_stats && D(t.today_stats));
          } finally {
            u(!1);
          }
        };
        return (0, a.jsx)('div', {
          className: 'w-full max-w-4xl mx-auto py-8 px-4 space-y-8 md:py-4 md:space-y-4',
          children: (0, a.jsx)(g.Z, {
            title: e('betHistory.title'),
            children: (0, a.jsxs)('div', {
              className: 'p-8 space-y-6 md:px-4 md:space-y-4',
              children: [
                (0, a.jsxs)('div', {
                  className: 'grid grid-cols-2 gap-3 md:gap-2',
                  children: [
                    (0, a.jsxs)('div', {
                      className:
                        'bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg p-4 md:p-3',
                      children: [
                        (0, a.jsx)('div', {
                          className: 'text-xs text-primary/50 mb-1 md:text-2xs',
                          children: e('betHistory.todaysBets'),
                        }),
                        (0, a.jsx)('div', {
                          className: 'text-xl font-bold text-primary md:text-lg',
                          children: M.today_bet_count,
                        }),
                        (0, a.jsxs)('div', {
                          className: 'text-xs text-primary/50 mt-1 md:text-2xs',
                          children: [
                            M.today_win_count,
                            ' ',
                            e('betHistory.win'),
                            ' / ',
                            M.today_lose_count,
                            ' ',
                            e('betHistory.lose'),
                          ],
                        }),
                      ],
                    }),
                    (0, a.jsxs)('div', {
                      className:
                        'bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg p-4 md:p-3',
                      children: [
                        (0, a.jsx)('div', {
                          className: 'text-xs text-primary/50 mb-1 md:text-2xs',
                          children: e('betHistory.todayWagered'),
                        }),
                        (0, a.jsxs)('div', {
                          className: 'text-xl font-bold text-primary flex items-center gap-1 md:text-lg',
                          children: [
                            (0, a.jsx)('img', { src: '/images/chip3.png', className: 'w-5 h-5 md:w-4 md:h-4' }),
                            (0, b.xG)(M.today_wagered),
                          ],
                        }),
                      ],
                    }),
                    (0, a.jsxs)('div', {
                      className:
                        'bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg p-4 md:p-3',
                      children: [
                        (0, a.jsx)('div', {
                          className: 'text-xs text-primary/50 mb-1 md:text-2xs',
                          children: e('betHistory.todayPL'),
                        }),
                        (0, a.jsxs)('div', {
                          className: 'text-xl font-bold md:text-lg '.concat(
                            M.today_pnl > 0 ? 'text-green-500' : M.today_pnl < 0 ? 'text-red-500' : 'text-primary/50',
                          ),
                          children: [M.today_pnl > 0 ? '+' : '-', (0, b.xG)(Math.abs(M.today_pnl))],
                        }),
                      ],
                    }),
                    (0, a.jsxs)('div', {
                      className:
                        'bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg p-4 md:p-3',
                      children: [
                        (0, a.jsx)('div', {
                          className: 'text-xs text-primary/50 mb-1 md:text-2xs',
                          children: e('betHistory.winRate'),
                        }),
                        (0, a.jsxs)('div', {
                          className: 'text-xl font-bold text-primary md:text-lg',
                          children: [M.today_win_rate.toFixed(1), '%'],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsxs)('div', {
                  className: 'grid grid-cols-3 md:grid-cols-3 gap-3 md:gap-2',
                  children: [
                    (0, a.jsxs)(n.g, {
                      label: e('betHistory.gameType'),
                      placeholder: e('betHistory.selectGameType'),
                      selectedKeys: [w],
                      onChange: (e) => j(e.target.value),
                      size: 'sm',
                      classNames: {
                        trigger: 'bg-white/5 rounded-md md:min-h-12',
                        value: '!text-primary md:text-xs',
                        label: '!text-primary/50 md:text-2xs',
                        popoverContent: '!bg-[#17130D]',
                      },
                      children: [
                        (0, a.jsx)(
                          i.R,
                          {
                            value: 'all',
                            classNames: {
                              base: '!text-primary hover:!bg-primary/10 data-[hover=true]:!bg-primary/10 data-[selected=true]:!bg-primary/20',
                            },
                            children: e('betHistory.allGames'),
                          },
                          'all',
                        ),
                        (0, a.jsx)(
                          i.R,
                          {
                            value: 'sicbo',
                            classNames: {
                              base: '!text-primary hover:!bg-primary/10 data-[hover=true]:!bg-primary/10 data-[selected=true]:!bg-primary/20',
                            },
                            children: e('betHistory.sicbo'),
                          },
                          'sicbo',
                        ),
                        (0, a.jsx)(
                          i.R,
                          {
                            value: 'cockfight',
                            classNames: {
                              base: '!text-primary hover:!bg-primary/10 data-[hover=true]:!bg-primary/10 data-[selected=true]:!bg-primary/20',
                            },
                            children: e('betHistory.cockfight'),
                          },
                          'cockfight',
                        ),
                      ],
                    }),
                    (0, a.jsx)(n.g, {
                      label: e('betHistory.timeRange'),
                      placeholder: e('betHistory.selectTimeRange'),
                      selectedKeys: [N],
                      onChange: (e) => $(e.target.value),
                      size: 'sm',
                      classNames: {
                        trigger: 'bg-white/5 rounded-md md:min-h-12',
                        value: '!text-primary md:text-xs',
                        label: '!text-primary/50 md:text-2xs',
                        popoverContent: '!bg-[#17130D]',
                      },
                      children: (0, a.jsx)(
                        i.R,
                        {
                          value: 'week',
                          classNames: {
                            base: '!text-primary hover:!bg-primary/10 data-[hover=true]:!bg-primary/10 data-[selected=true]:!bg-primary/20',
                          },
                          children: e('betHistory.last7Days'),
                        },
                        'week',
                      ),
                    }),
                    (0, a.jsxs)(n.g, {
                      label: e('betHistory.status'),
                      placeholder: e('betHistory.selectStatus'),
                      selectedKeys: [_],
                      onChange: (e) => S(e.target.value),
                      size: 'sm',
                      classNames: {
                        trigger: 'bg-white/5 rounded-md md:min-h-12',
                        value: '!text-primary md:text-xs',
                        label: '!text-primary/50 md:text-2xs',
                        popoverContent: '!bg-[#17130D]',
                      },
                      children: [
                        (0, a.jsx)(
                          i.R,
                          {
                            value: 'all',
                            classNames: {
                              base: '!text-primary hover:!bg-primary/10 data-[hover=true]:!bg-primary/10 data-[selected=true]:!bg-primary/20',
                            },
                            children: e('betHistory.allStatus'),
                          },
                          'all',
                        ),
                        (0, a.jsx)(
                          i.R,
                          {
                            value: 'pending',
                            classNames: {
                              base: '!text-primary hover:!bg-primary/10 data-[hover=true]:!bg-primary/10 data-[selected=true]:!bg-primary/20',
                            },
                            children: e('betHistory.pending'),
                          },
                          'pending',
                        ),
                        (0, a.jsx)(
                          i.R,
                          {
                            value: 'win',
                            classNames: {
                              base: '!text-primary hover:!bg-primary/10 data-[hover=true]:!bg-primary/10 data-[selected=true]:!bg-primary/20',
                            },
                            children: e('betHistory.win'),
                          },
                          'win',
                        ),
                        (0, a.jsx)(
                          i.R,
                          {
                            value: 'lose',
                            classNames: {
                              base: '!text-primary hover:!bg-primary/10 data-[hover=true]:!bg-primary/10 data-[selected=true]:!bg-primary/20',
                            },
                            children: e('betHistory.lose'),
                          },
                          'lose',
                        ),
                        (0, a.jsx)(
                          i.R,
                          {
                            value: 'cancelled',
                            classNames: {
                              base: '!text-primary hover:!bg-primary/10 data-[hover=true]:!bg-primary/10 data-[selected=true]:!bg-primary/20',
                            },
                            children: e('betHistory.cancelled'),
                          },
                          'cancelled',
                        ),
                        (0, a.jsx)(
                          i.R,
                          {
                            value: 'refund',
                            classNames: {
                              base: '!text-primary hover:!bg-primary/10 data-[hover=true]:!bg-primary/10 data-[selected=true]:!bg-primary/20',
                            },
                            children: e('betHistory.refund'),
                          },
                          'refund',
                        ),
                      ],
                    }),
                  ],
                }),
                l
                  ? (0, a.jsx)('div', {
                      className: 'w-full flex flex-col justify-center items-center py-8 md:py-5',
                      children: (0, a.jsx)(o.c, { size: 'sm' }),
                    })
                  : 0 === t.length
                    ? (0, a.jsxs)('div', {
                        className: 'w-full flex flex-col justify-center items-center py-8 md:py-5',
                        children: [
                          (0, a.jsx)(y.Z, { strokeWidth: 1.5, className: 'w-16 h-16 text-primary/50 md:w-12 md:h-12' }),
                          (0, a.jsx)('p', {
                            className: 'text-primary/50 md:text-sm',
                            children: e('betHistory.noBettingHistory'),
                          }),
                        ],
                      })
                    : (0, a.jsxs)(a.Fragment, {
                        children: [
                          (0, a.jsx)('div', {
                            className: 'space-y-3 md:space-y-2',
                            children: t.map((t) => {
                              let r = t.round.game_type_code,
                                s = t.round,
                                n = '--';
                              if ('cancelled' === s.status) n = 'Cancelled';
                              else if ('sicbo' === r) {
                                let e = s.sicboResult;
                                e &&
                                  (n = ''
                                    .concat(e.dice1, '-')
                                    .concat(e.dice2, '-')
                                    .concat(e.dice3, ' (')
                                    .concat(e.total_points, ')'));
                              } else if ('cockfight' === r) {
                                let e = s.cockfightResult;
                                (null == e ? void 0 : e.winner) && (n = e.winner);
                              }
                              let i = t.betOption.name,
                                o = 'win' === t.status,
                                c = 'refund' === t.status,
                                l = 'pending' === t.status,
                                u = l ? 0 : o ? parseFloat(t.actual_win) : -parseFloat(t.actual_loss);
                              return (0, a.jsx)(
                                'div',
                                {
                                  className:
                                    'bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg p-3 hover:border-white/20 transition-all md:p-2',
                                  children: (0, a.jsxs)('div', {
                                    className: 'flex items-start justify-between gap-4 md:gap-2',
                                    children: [
                                      (0, a.jsxs)('div', {
                                        className: 'flex-1 space-y-1.5 md:space-y-1',
                                        children: [
                                          (0, a.jsxs)('div', {
                                            className: 'flex items-center gap-2 md:gap-1 flex-wrap',
                                            children: [
                                              (0, a.jsxs)('span', {
                                                className: 'text-xs text-primary font-mono md:text-2xs',
                                                children: [
                                                  'cockfight' === t.table.game_type_code &&
                                                    e('betHistory.gameTypes.cockfight'),
                                                  'sicbo' === t.table.game_type_code && e('betHistory.gameTypes.sicbo'),
                                                  ' |',
                                                ],
                                              }),
                                              (0, a.jsxs)('span', {
                                                className: 'text-xs text-primary font-mono md:text-2xs',
                                                children: [t.table.name, ' #', t.round.round_number],
                                              }),
                                              (0, a.jsx)('span', {
                                                className: 'text-xs text-primary/50 md:text-2xs',
                                                children: '•',
                                              }),
                                              (0, a.jsx)('span', {
                                                className: 'text-xs text-primary/50 md:text-2xs',
                                                children: d()(t.bet_time).format('MMM DD, HH:mm:ss'),
                                              }),
                                            ],
                                          }),
                                          (0, a.jsxs)('div', {
                                            className: 'flex items-center gap-2 md:gap-1 flex-wrap',
                                            children: [
                                              (0, a.jsx)('span', {
                                                className: 'text-sm font-semibold text-primary md:text-xs',
                                                children: i,
                                              }),
                                              (0, a.jsx)('span', {
                                                className: 'text-xl text-primary/50 md:text-base',
                                                children: '•',
                                              }),
                                              (0, a.jsxs)('div', {
                                                className:
                                                  'text-sm font-semibold text-primary flex items-center gap-1 md:text-xs',
                                                children: [
                                                  (0, a.jsx)('img', {
                                                    src: '/images/chip3.png',
                                                    className: 'w-4 h-4 md:w-3 md:h-3',
                                                  }),
                                                  (0, b.xG)(t.bet_amount),
                                                ],
                                              }),
                                              (0, a.jsx)('span', {
                                                className: 'text-xl text-primary/50 md:text-base',
                                                children: '•',
                                              }),
                                              (0, a.jsxs)('span', {
                                                className: 'text-sm font-semibold text-primary md:text-xs',
                                                children: [parseFloat(t.odds).toFixed(2), 'x'],
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, a.jsxs)('div', {
                                        className: 'flex flex-col items-end justify-center space-y-1 md:space-y-0.5',
                                        children: [
                                          (0, a.jsx)('div', {
                                            className: 'text-sm font-bold md:text-xs '.concat(
                                              l ? 'text-primary/50' : o ? 'text-green-500' : 'text-red-500',
                                            ),
                                            children: n,
                                          }),
                                          (0, a.jsx)('div', {
                                            className: 'text-base font-bold md:text-sm '.concat(
                                              l ? 'text-primary/50' : u > 0 ? 'text-green-500' : 'text-red-500',
                                            ),
                                            children: l
                                              ? e('game.cockfight.betHistoryPopup.betting')
                                              : c
                                                ? e('betHistory.refund')
                                                : ''.concat(u > 0 ? '+' : '-', ' ').concat((0, b.xG)(Math.abs(u))),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                },
                                t.id,
                              );
                            }),
                          }),
                          p > 6 &&
                            (0, a.jsx)('div', {
                              className: 'flex justify-center mt-4 md:mt-3',
                              children: (0, a.jsx)(c.g, {
                                total: Math.ceil(p / 6),
                                page: m,
                                onChange: h,
                                classNames: {
                                  item: 'bg-transparent hover:bg-white/10 text-primary md:text-xs md:min-w-8 md:h-8',
                                  cursor: 'bg-white/10 text-primary md:text-xs md:min-w-8 md:h-8',
                                },
                              }),
                            }),
                        ],
                      }),
              ],
            }),
          }),
        });
      }
      (d().extend(m()), d().extend(p()));
    },
    32197: function (e, t, r) {
      'use strict';
      r.d(t, {
        Z: function () {
          return n;
        },
      });
      var a = r(57437),
        s = r(78962);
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
                (0, a.jsx)(s.iF, {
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
    43216: function (e, t, r) {
      'use strict';
      r.d(t, {
        A: function () {
          return u;
        },
      });
      var a = r(57437),
        s = r(30690),
        n = r(92940),
        i = r(71935),
        o = r(96592);
      let c = { icon: (0, a.jsx)(s.Z, { className: 'w-[1.125rem]' }), duration: 2500 },
        l = { icon: (0, a.jsx)(n.Z, { className: 'w-[1.125rem] text-green-400' }), duration: 2500 },
        d = { icon: (0, a.jsx)(i.Z, { className: 'w-[1.125rem] text-red-500' }), duration: 3500 },
        u = Object.assign(o.ZP, {
          info: (e, t) => u(e, { ...t, ...c }),
          success: (e, t) => u(e, { ...t, ...l }),
          error: (e, t) => u(e, { ...t, ...d }),
        });
    },
    68434: function (e, t, r) {
      'use strict';
      r.d(t, {
        LP: function () {
          return n;
        },
        gy: function () {
          return o;
        },
        o4: function () {
          return i;
        },
      });
      let a = 'AccessToken',
        s = '';
      function n() {
        return s || sessionStorage.getItem(a) || localStorage.getItem(a);
      }
      function i(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return ((s = e), t) ? localStorage.setItem(a, e) : sessionStorage.setItem(a, e);
      }
      function o() {
        ((s = ''), sessionStorage.removeItem(a), localStorage.removeItem(a));
      }
    },
    5217: function (e, t, r) {
      'use strict';
      r.d(t, {
        uf: function () {
          return s;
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
      let s = (e) => (0, a.Z)(e || 0).format({ thousandSeparated: !0 }),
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
      'use strict';
      var a = r(38472),
        s = r(68434),
        n = r(43216);
      let i = a.Z.create({ baseURL: window.__APP_CONFIG__.API_URL, timeout: 3e4 });
      (i.interceptors.request.use(
        (e) => {
          let t = (0, s.LP)();
          t && (e.headers.Authorization = 'Bearer '.concat(t));
          let r = localStorage.getItem('locale') || 'vi-VN';
          return ((e.headers.lang = r), e);
        },
        (e) => Promise.reject(e),
      ),
        i.interceptors.response.use(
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
            var t, r, a, i, o, c, l, d;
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
                      : null === (l = d.data) || void 0 === l
                        ? void 0
                        : l.msg) || e.message,
                  ),
              (null === (i = e.response) || void 0 === i ? void 0 : i.status) === 401 && (0, s.gy)(),
              Promise.reject(
                (null === (c = e.response) || void 0 === c
                  ? void 0
                  : null === (o = c.data) || void 0 === o
                    ? void 0
                    : o.msg) || e.message,
              )
            );
          },
        ),
        (t.Z = i));
    },
  },
  function (e) {
    (e.O(0, [5349, 8497, 7232, 6127, 7136, 8962, 2961, 5574, 7606, 2971, 7023, 1744], function () {
      return e((e.s = 24492));
    }),
      (_N_E = e.O()));
  },
]);
