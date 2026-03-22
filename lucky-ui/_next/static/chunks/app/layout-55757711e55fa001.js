(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3185],
  {
    18621: function (t, e, n) {
      var r = { './en-US.json': [26013, 6013], './vi-VN.json': [84027, 4027], './zh-TW.json': [22874, 2874] };
      function s(t) {
        if (!n.o(r, t))
          return Promise.resolve().then(function () {
            var e = Error("Cannot find module '" + t + "'");
            throw ((e.code = 'MODULE_NOT_FOUND'), e);
          });
        var e = r[t],
          s = e[0];
        return n.e(e[1]).then(function () {
          return n.t(s, 19);
        });
      }
      ((s.keys = function () {
        return Object.keys(r);
      }),
        (s.id = 18621),
        (t.exports = s));
    },
    59680: function (t, e, n) {
      Promise.resolve().then(n.bind(n, 8973));
    },
    62737: function (t) {
      var e;
      ((e = function () {
        'use strict';
        var t = 'millisecond',
          e = 'second',
          n = 'minute',
          r = 'hour',
          s = 'week',
          i = 'month',
          a = 'quarter',
          o = 'year',
          c = 'date',
          u = 'Invalid Date',
          l = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
          d = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
          h = function (t, e, n) {
            var r = String(t);
            return !r || r.length >= e ? t : '' + Array(e + 1 - r.length).join(n) + t;
          },
          f = 'en',
          m = {};
        m[f] = {
          name: 'en',
          weekdays: 'Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday'.split('_'),
          months: 'January_February_March_April_May_June_July_August_September_October_November_December'.split('_'),
          ordinal: function (t) {
            var e = ['th', 'st', 'nd', 'rd'],
              n = t % 100;
            return '[' + t + (e[(n - 20) % 10] || e[n] || 'th') + ']';
          },
        };
        var v = '$isDayjsObject',
          g = function (t) {
            return t instanceof w || !(!t || !t[v]);
          },
          p = function t(e, n, r) {
            var s;
            if (!e) return f;
            if ('string' == typeof e) {
              var i = e.toLowerCase();
              (m[i] && (s = i), n && ((m[i] = n), (s = i)));
              var a = e.split('-');
              if (!s && a.length > 1) return t(a[0]);
            } else {
              var o = e.name;
              ((m[o] = e), (s = o));
            }
            return (!r && s && (f = s), s || (!r && f));
          },
          y = function (t, e) {
            if (g(t)) return t.clone();
            var n = 'object' == typeof e ? e : {};
            return ((n.date = t), (n.args = arguments), new w(n));
          },
          $ = {
            s: h,
            z: function (t) {
              var e = -t.utcOffset(),
                n = Math.abs(e);
              return (e <= 0 ? '+' : '-') + h(Math.floor(n / 60), 2, '0') + ':' + h(n % 60, 2, '0');
            },
            m: function t(e, n) {
              if (e.date() < n.date()) return -t(n, e);
              var r = 12 * (n.year() - e.year()) + (n.month() - e.month()),
                s = e.clone().add(r, i),
                a = n - s < 0,
                o = e.clone().add(r + (a ? -1 : 1), i);
              return +(-(r + (n - s) / (a ? s - o : o - s)) || 0);
            },
            a: function (t) {
              return t < 0 ? Math.ceil(t) || 0 : Math.floor(t);
            },
            p: function (u) {
              return (
                { M: i, y: o, w: s, d: 'day', D: c, h: r, m: n, s: e, ms: t, Q: a }[u] ||
                String(u || '')
                  .toLowerCase()
                  .replace(/s$/, '')
              );
            },
            u: function (t) {
              return void 0 === t;
            },
          };
        (($.l = p),
          ($.i = g),
          ($.w = function (t, e) {
            return y(t, { locale: e.$L, utc: e.$u, x: e.$x, $offset: e.$offset });
          }));
        var w = (function () {
            function h(t) {
              ((this.$L = p(t.locale, null, !0)), this.parse(t), (this.$x = this.$x || t.x || {}), (this[v] = !0));
            }
            var f = h.prototype;
            return (
              (f.parse = function (t) {
                ((this.$d = (function (t) {
                  var e = t.date,
                    n = t.utc;
                  if (null === e) return new Date(NaN);
                  if ($.u(e)) return new Date();
                  if (e instanceof Date) return new Date(e);
                  if ('string' == typeof e && !/Z$/i.test(e)) {
                    var r = e.match(l);
                    if (r) {
                      var s = r[2] - 1 || 0,
                        i = (r[7] || '0').substring(0, 3);
                      return n
                        ? new Date(Date.UTC(r[1], s, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, i))
                        : new Date(r[1], s, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, i);
                    }
                  }
                  return new Date(e);
                })(t)),
                  this.init());
              }),
              (f.init = function () {
                var t = this.$d;
                ((this.$y = t.getFullYear()),
                  (this.$M = t.getMonth()),
                  (this.$D = t.getDate()),
                  (this.$W = t.getDay()),
                  (this.$H = t.getHours()),
                  (this.$m = t.getMinutes()),
                  (this.$s = t.getSeconds()),
                  (this.$ms = t.getMilliseconds()));
              }),
              (f.$utils = function () {
                return $;
              }),
              (f.isValid = function () {
                return this.$d.toString() !== u;
              }),
              (f.isSame = function (t, e) {
                var n = y(t);
                return this.startOf(e) <= n && n <= this.endOf(e);
              }),
              (f.isAfter = function (t, e) {
                return y(t) < this.startOf(e);
              }),
              (f.isBefore = function (t, e) {
                return this.endOf(e) < y(t);
              }),
              (f.$g = function (t, e, n) {
                return $.u(t) ? this[e] : this.set(n, t);
              }),
              (f.unix = function () {
                return Math.floor(this.valueOf() / 1e3);
              }),
              (f.valueOf = function () {
                return this.$d.getTime();
              }),
              (f.startOf = function (t, a) {
                var u = this,
                  l = !!$.u(a) || a,
                  d = $.p(t),
                  h = function (t, e) {
                    var n = $.w(u.$u ? Date.UTC(u.$y, e, t) : new Date(u.$y, e, t), u);
                    return l ? n : n.endOf('day');
                  },
                  f = function (t, e) {
                    return $.w(u.toDate()[t].apply(u.toDate('s'), (l ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(e)), u);
                  },
                  m = this.$W,
                  v = this.$M,
                  g = this.$D,
                  p = 'set' + (this.$u ? 'UTC' : '');
                switch (d) {
                  case o:
                    return l ? h(1, 0) : h(31, 11);
                  case i:
                    return l ? h(1, v) : h(0, v + 1);
                  case s:
                    var y = this.$locale().weekStart || 0,
                      w = (m < y ? m + 7 : m) - y;
                    return h(l ? g - w : g + (6 - w), v);
                  case 'day':
                  case c:
                    return f(p + 'Hours', 0);
                  case r:
                    return f(p + 'Minutes', 1);
                  case n:
                    return f(p + 'Seconds', 2);
                  case e:
                    return f(p + 'Milliseconds', 3);
                  default:
                    return this.clone();
                }
              }),
              (f.endOf = function (t) {
                return this.startOf(t, !1);
              }),
              (f.$set = function (s, a) {
                var u,
                  l = $.p(s),
                  d = 'set' + (this.$u ? 'UTC' : ''),
                  h = (((u = {}).day = d + 'Date'),
                  (u[c] = d + 'Date'),
                  (u[i] = d + 'Month'),
                  (u[o] = d + 'FullYear'),
                  (u[r] = d + 'Hours'),
                  (u[n] = d + 'Minutes'),
                  (u[e] = d + 'Seconds'),
                  (u[t] = d + 'Milliseconds'),
                  u)[l],
                  f = 'day' === l ? this.$D + (a - this.$W) : a;
                if (l === i || l === o) {
                  var m = this.clone().set(c, 1);
                  (m.$d[h](f), m.init(), (this.$d = m.set(c, Math.min(this.$D, m.daysInMonth())).$d));
                } else h && this.$d[h](f);
                return (this.init(), this);
              }),
              (f.set = function (t, e) {
                return this.clone().$set(t, e);
              }),
              (f.get = function (t) {
                return this[$.p(t)]();
              }),
              (f.add = function (t, a) {
                var c,
                  u = this;
                t = Number(t);
                var l = $.p(a),
                  d = function (e) {
                    var n = y(u);
                    return $.w(n.date(n.date() + Math.round(e * t)), u);
                  };
                if (l === i) return this.set(i, this.$M + t);
                if (l === o) return this.set(o, this.$y + t);
                if ('day' === l) return d(1);
                if (l === s) return d(7);
                var h = (((c = {})[n] = 6e4), (c[r] = 36e5), (c[e] = 1e3), c)[l] || 1,
                  f = this.$d.getTime() + t * h;
                return $.w(f, this);
              }),
              (f.subtract = function (t, e) {
                return this.add(-1 * t, e);
              }),
              (f.format = function (t) {
                var e = this,
                  n = this.$locale();
                if (!this.isValid()) return n.invalidDate || u;
                var r = t || 'YYYY-MM-DDTHH:mm:ssZ',
                  s = $.z(this),
                  i = this.$H,
                  a = this.$m,
                  o = this.$M,
                  c = n.weekdays,
                  l = n.months,
                  h = n.meridiem,
                  f = function (t, n, s, i) {
                    return (t && (t[n] || t(e, r))) || s[n].slice(0, i);
                  },
                  m = function (t) {
                    return $.s(i % 12 || 12, t, '0');
                  },
                  v =
                    h ||
                    function (t, e, n) {
                      var r = t < 12 ? 'AM' : 'PM';
                      return n ? r.toLowerCase() : r;
                    };
                return r.replace(d, function (t, r) {
                  return (
                    r ||
                    (function (t) {
                      switch (t) {
                        case 'YY':
                          return String(e.$y).slice(-2);
                        case 'YYYY':
                          return $.s(e.$y, 4, '0');
                        case 'M':
                          return o + 1;
                        case 'MM':
                          return $.s(o + 1, 2, '0');
                        case 'MMM':
                          return f(n.monthsShort, o, l, 3);
                        case 'MMMM':
                          return f(l, o);
                        case 'D':
                          return e.$D;
                        case 'DD':
                          return $.s(e.$D, 2, '0');
                        case 'd':
                          return String(e.$W);
                        case 'dd':
                          return f(n.weekdaysMin, e.$W, c, 2);
                        case 'ddd':
                          return f(n.weekdaysShort, e.$W, c, 3);
                        case 'dddd':
                          return c[e.$W];
                        case 'H':
                          return String(i);
                        case 'HH':
                          return $.s(i, 2, '0');
                        case 'h':
                          return m(1);
                        case 'hh':
                          return m(2);
                        case 'a':
                          return v(i, a, !0);
                        case 'A':
                          return v(i, a, !1);
                        case 'm':
                          return String(a);
                        case 'mm':
                          return $.s(a, 2, '0');
                        case 's':
                          return String(e.$s);
                        case 'ss':
                          return $.s(e.$s, 2, '0');
                        case 'SSS':
                          return $.s(e.$ms, 3, '0');
                        case 'Z':
                          return s;
                      }
                      return null;
                    })(t) ||
                    s.replace(':', '')
                  );
                });
              }),
              (f.utcOffset = function () {
                return -(15 * Math.round(this.$d.getTimezoneOffset() / 15));
              }),
              (f.diff = function (t, c, u) {
                var l,
                  d = this,
                  h = $.p(c),
                  f = y(t),
                  m = (f.utcOffset() - this.utcOffset()) * 6e4,
                  v = this - f,
                  g = function () {
                    return $.m(d, f);
                  };
                switch (h) {
                  case o:
                    l = g() / 12;
                    break;
                  case i:
                    l = g();
                    break;
                  case a:
                    l = g() / 3;
                    break;
                  case s:
                    l = (v - m) / 6048e5;
                    break;
                  case 'day':
                    l = (v - m) / 864e5;
                    break;
                  case r:
                    l = v / 36e5;
                    break;
                  case n:
                    l = v / 6e4;
                    break;
                  case e:
                    l = v / 1e3;
                    break;
                  default:
                    l = v;
                }
                return u ? l : $.a(l);
              }),
              (f.daysInMonth = function () {
                return this.endOf(i).$D;
              }),
              (f.$locale = function () {
                return m[this.$L];
              }),
              (f.locale = function (t, e) {
                if (!t) return this.$L;
                var n = this.clone(),
                  r = p(t, e, !0);
                return (r && (n.$L = r), n);
              }),
              (f.clone = function () {
                return $.w(this.$d, this);
              }),
              (f.toDate = function () {
                return new Date(this.valueOf());
              }),
              (f.toJSON = function () {
                return this.isValid() ? this.toISOString() : null;
              }),
              (f.toISOString = function () {
                return this.$d.toISOString();
              }),
              (f.toString = function () {
                return this.$d.toUTCString();
              }),
              h
            );
          })(),
          x = w.prototype;
        return (
          (y.prototype = x),
          [
            ['$ms', t],
            ['$s', e],
            ['$m', n],
            ['$H', r],
            ['$W', 'day'],
            ['$M', i],
            ['$y', o],
            ['$D', c],
          ].forEach(function (t) {
            x[t[1]] = function (e) {
              return this.$g(e, t[0], t[1]);
            };
          }),
          (y.extend = function (t, e) {
            return (t.$i || (t(e, w, y), (t.$i = !0)), y);
          }),
          (y.locale = p),
          (y.isDayjs = g),
          (y.unix = function (t) {
            return y(1e3 * t);
          }),
          (y.en = m[f]),
          (y.Ls = m),
          (y.p = {}),
          y
        );
      }),
        (t.exports = e()));
    },
    89960: function (t) {
      var e;
      ((e = function () {
        'use strict';
        var t,
          e,
          n = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
          r =
            /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/,
          s = {
            years: 31536e6,
            months: 2628e6,
            days: 864e5,
            hours: 36e5,
            minutes: 6e4,
            seconds: 1e3,
            milliseconds: 1,
            weeks: 6048e5,
          },
          i = function (t) {
            return t instanceof d;
          },
          a = function (t, e, n) {
            return new d(t, n, e.$l);
          },
          o = function (t) {
            return e.p(t) + 's';
          },
          c = function (t) {
            return t < 0;
          },
          u = function (t) {
            return c(t) ? Math.ceil(t) : Math.floor(t);
          },
          l = function (t, e) {
            return t
              ? c(t)
                ? { negative: !0, format: '' + Math.abs(t) + e }
                : { negative: !1, format: '' + t + e }
              : { negative: !1, format: '' };
          },
          d = (function () {
            function c(t, e, n) {
              var i = this;
              if (((this.$d = {}), (this.$l = n), void 0 === t && ((this.$ms = 0), this.parseFromMilliseconds()), e))
                return a(t * s[o(e)], this);
              if ('number' == typeof t) return ((this.$ms = t), this.parseFromMilliseconds(), this);
              if ('object' == typeof t)
                return (
                  Object.keys(t).forEach(function (e) {
                    i.$d[o(e)] = t[e];
                  }),
                  this.calMilliseconds(),
                  this
                );
              if ('string' == typeof t) {
                var c = t.match(r);
                if (c) {
                  var u = c.slice(2).map(function (t) {
                    return null != t ? Number(t) : 0;
                  });
                  return (
                    (this.$d.years = u[0]),
                    (this.$d.months = u[1]),
                    (this.$d.weeks = u[2]),
                    (this.$d.days = u[3]),
                    (this.$d.hours = u[4]),
                    (this.$d.minutes = u[5]),
                    (this.$d.seconds = u[6]),
                    this.calMilliseconds(),
                    this
                  );
                }
              }
              return this;
            }
            var d = c.prototype;
            return (
              (d.calMilliseconds = function () {
                var t = this;
                this.$ms = Object.keys(this.$d).reduce(function (e, n) {
                  return e + (t.$d[n] || 0) * s[n];
                }, 0);
              }),
              (d.parseFromMilliseconds = function () {
                var t = this.$ms;
                ((this.$d.years = u(t / 31536e6)),
                  (t %= 31536e6),
                  (this.$d.months = u(t / 2628e6)),
                  (t %= 2628e6),
                  (this.$d.days = u(t / 864e5)),
                  (t %= 864e5),
                  (this.$d.hours = u(t / 36e5)),
                  (t %= 36e5),
                  (this.$d.minutes = u(t / 6e4)),
                  (t %= 6e4),
                  (this.$d.seconds = u(t / 1e3)),
                  (t %= 1e3),
                  (this.$d.milliseconds = t));
              }),
              (d.toISOString = function () {
                var t = l(this.$d.years, 'Y'),
                  e = l(this.$d.months, 'M'),
                  n = +this.$d.days || 0;
                this.$d.weeks && (n += 7 * this.$d.weeks);
                var r = l(n, 'D'),
                  s = l(this.$d.hours, 'H'),
                  i = l(this.$d.minutes, 'M'),
                  a = this.$d.seconds || 0;
                this.$d.milliseconds && ((a += this.$d.milliseconds / 1e3), (a = Math.round(1e3 * a) / 1e3));
                var o = l(a, 'S'),
                  c = t.negative || e.negative || r.negative || s.negative || i.negative || o.negative,
                  u = s.format || i.format || o.format ? 'T' : '',
                  d = (c ? '-' : '') + 'P' + t.format + e.format + r.format + u + s.format + i.format + o.format;
                return 'P' === d || '-P' === d ? 'P0D' : d;
              }),
              (d.toJSON = function () {
                return this.toISOString();
              }),
              (d.format = function (t) {
                var r = {
                  Y: this.$d.years,
                  YY: e.s(this.$d.years, 2, '0'),
                  YYYY: e.s(this.$d.years, 4, '0'),
                  M: this.$d.months,
                  MM: e.s(this.$d.months, 2, '0'),
                  D: this.$d.days,
                  DD: e.s(this.$d.days, 2, '0'),
                  H: this.$d.hours,
                  HH: e.s(this.$d.hours, 2, '0'),
                  m: this.$d.minutes,
                  mm: e.s(this.$d.minutes, 2, '0'),
                  s: this.$d.seconds,
                  ss: e.s(this.$d.seconds, 2, '0'),
                  SSS: e.s(this.$d.milliseconds, 3, '0'),
                };
                return (t || 'YYYY-MM-DDTHH:mm:ss').replace(n, function (t, e) {
                  return e || String(r[t]);
                });
              }),
              (d.as = function (t) {
                return this.$ms / s[o(t)];
              }),
              (d.get = function (t) {
                var e = this.$ms,
                  n = o(t);
                return ('milliseconds' === n ? (e %= 1e3) : (e = 'weeks' === n ? u(e / s[n]) : this.$d[n]), e || 0);
              }),
              (d.add = function (t, e, n) {
                var r;
                return ((r = e ? t * s[o(e)] : i(t) ? t.$ms : a(t, this).$ms), a(this.$ms + r * (n ? -1 : 1), this));
              }),
              (d.subtract = function (t, e) {
                return this.add(t, e, !0);
              }),
              (d.locale = function (t) {
                var e = this.clone();
                return ((e.$l = t), e);
              }),
              (d.clone = function () {
                return a(this.$ms, this);
              }),
              (d.humanize = function (e) {
                return t().add(this.$ms, 'ms').locale(this.$l).fromNow(!e);
              }),
              (d.valueOf = function () {
                return this.asMilliseconds();
              }),
              (d.milliseconds = function () {
                return this.get('milliseconds');
              }),
              (d.asMilliseconds = function () {
                return this.as('milliseconds');
              }),
              (d.seconds = function () {
                return this.get('seconds');
              }),
              (d.asSeconds = function () {
                return this.as('seconds');
              }),
              (d.minutes = function () {
                return this.get('minutes');
              }),
              (d.asMinutes = function () {
                return this.as('minutes');
              }),
              (d.hours = function () {
                return this.get('hours');
              }),
              (d.asHours = function () {
                return this.as('hours');
              }),
              (d.days = function () {
                return this.get('days');
              }),
              (d.asDays = function () {
                return this.as('days');
              }),
              (d.weeks = function () {
                return this.get('weeks');
              }),
              (d.asWeeks = function () {
                return this.as('weeks');
              }),
              (d.months = function () {
                return this.get('months');
              }),
              (d.asMonths = function () {
                return this.as('months');
              }),
              (d.years = function () {
                return this.get('years');
              }),
              (d.asYears = function () {
                return this.as('years');
              }),
              c
            );
          })(),
          h = function (t, e, n) {
            return t
              .add(e.years() * n, 'y')
              .add(e.months() * n, 'M')
              .add(e.days() * n, 'd')
              .add(e.hours() * n, 'h')
              .add(e.minutes() * n, 'm')
              .add(e.seconds() * n, 's')
              .add(e.milliseconds() * n, 'ms');
          };
        return function (n, r, s) {
          ((t = s),
            (e = s().$utils()),
            (s.duration = function (t, e) {
              return a(t, { $l: s.locale() }, e);
            }),
            (s.isDuration = i));
          var o = r.prototype.add,
            c = r.prototype.subtract;
          ((r.prototype.add = function (t, e) {
            return i(t) ? h(this, t, 1) : o.bind(this)(t, e);
          }),
            (r.prototype.subtract = function (t, e) {
              return i(t) ? h(this, t, -1) : c.bind(this)(t, e);
            }));
        };
      }),
        (t.exports = e()));
    },
    88879: function (t, e, n) {
      'use strict';
      function r(t) {
        for (var e = [], n = 1; n < arguments.length; n++) e[n - 1] = arguments[n];
        t && t.addEventListener && t.addEventListener.apply(t, e);
      }
      function s(t) {
        for (var e = [], n = 1; n < arguments.length; n++) e[n - 1] = arguments[n];
        t && t.removeEventListener && t.removeEventListener.apply(t, e);
      }
      n.d(e, {
        S1: function () {
          return s;
        },
        jU: function () {
          return i;
        },
        on: function () {
          return r;
        },
      });
      var i = 'undefined' != typeof window;
    },
    8973: function (t, e, n) {
      'use strict';
      (n.r(e),
        n.d(e, {
          default: function () {
            return J;
          },
        }));
      var r = n(57437),
        s = n(14805),
        i = n.n(s),
        a = n(52339),
        o = n.n(a),
        c = n(67234),
        u = n.n(c),
        l = n(23612),
        d = n.n(l),
        h = n(71756),
        f = n.n(h);
      (n(15204), n(97694));
      var m = n(64673),
        v = n(12094),
        g = n(34909),
        p = n(46671),
        y = n(2265);
      n(54887);
      let $ = y.createContext(null);
      function w(t) {
        let { children: e } = t,
          n = (0, y.useContext)($),
          [r, s] = (0, y.useState)(0),
          i = (0, y.useMemo)(
            () => ({
              parent: n,
              modalCount: r,
              addModal() {
                (s((t) => t + 1), n && n.addModal());
              },
              removeModal() {
                (s((t) => t - 1), n && n.removeModal());
              },
            }),
            [n, r],
          );
        return y.createElement($.Provider, { value: i }, e);
      }
      function x(t) {
        let e;
        let { modalProviderProps: n } = {
          modalProviderProps: { 'aria-hidden': (!!(e = (0, y.useContext)($)) && e.modalCount > 0) || void 0 },
        };
        return y.createElement('div', { 'data-overlay-container': !0, ...t, ...n });
      }
      function b(t) {
        return y.createElement(w, null, y.createElement(x, t));
      }
      var S = n(565),
        _ = n(29791),
        M = n(42367),
        j = n(30458);
      function D(t) {
        let { children: e, isValidProp: n, ...s } = t;
        (n && (0, M.K)(n), ((s = { ...(0, y.useContext)(_._), ...s }).isStatic = (0, j.h)(() => s.isStatic)));
        let i = (0, y.useMemo)(() => s, [JSON.stringify(s.transition), s.transformPagePoint, s.reducedMotion]);
        return (0, r.jsx)(_._.Provider, { value: i, children: e });
      }
      var k = (t) => {
          let {
              children: e,
              navigate: n,
              disableAnimation: s,
              useHref: i,
              disableRipple: a = !1,
              skipFramerMotionAnimations: o = s,
              reducedMotion: c = 'never',
              validationBehavior: u,
              locale: l = 'en-US',
              defaultDates: d,
              createCalendar: h,
              ...f
            } = t,
            m = e;
          n && (m = (0, r.jsx)(p.pG, { navigate: n, useHref: i, children: m }));
          let $ = (0, y.useMemo)(
            () => (
              s && o && (S.c.skipAnimations = !0),
              { createCalendar: h, defaultDates: d, disableAnimation: s, disableRipple: a, validationBehavior: u }
            ),
            [h, null == d ? void 0 : d.maxDate, null == d ? void 0 : d.minDate, s, a, u],
          );
          return (0, r.jsx)(v.a, {
            value: $,
            children: (0, r.jsx)(g.b, {
              locale: l,
              children: (0, r.jsx)(D, { reducedMotion: c, children: (0, r.jsx)(b, { ...f, children: m }) }),
            }),
          });
        },
        N = n(57232);
      function E(t) {
        let { locale: e, ...n } = t;
        if (!e) throw Error(void 0);
        return (0, r.jsx)(N.Pj, { locale: e, ...n });
      }
      function O(t) {
        let { children: e } = t,
          [s, i] = (0, y.useState)(null),
          [a, o] = (0, y.useState)('vi-VN');
        return ((0, y.useEffect)(() => {
          let t = localStorage.getItem('locale') || 'vi-VN';
          (o(t),
            n(18621)('./'.concat(t, '.json'))
              .then((t) => {
                i(t.default);
              })
              .catch(() => {
                n.e(4027)
                  .then(n.t.bind(n, 84027, 19))
                  .then((t) => {
                    i(t.default);
                  });
              }));
        }, []),
        s)
          ? (0, r.jsx)(E, { messages: s, locale: a, children: (0, r.jsx)(k, { children: e }) })
          : (0, r.jsx)('div', {
              className: 'w-screen h-[100dvh] flex justify-center items-center',
              children: (0, r.jsx)(m.c, { color: 'white', size: 'sm' }),
            });
      }
      var F = n(96592),
        P = n(43216),
        L = () => {
          let { toasts: t } = (0, F.TB)();
          return (
            (0, y.useEffect)(() => {
              t.filter((t) => t.visible)
                .filter((t, e) => e >= 1)
                .forEach((t) => P.A.remove(t.id));
            }, [t]),
            (0, r.jsx)(F.x7, {
              position: 'top-center',
              reverseOrder: !1,
              gutter: 8,
              containerClassName: '',
              containerStyle: {},
              toastOptions: {
                className: '',
                duration: 2e3,
                style: {
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  borderRadius: '0.625rem',
                  boxShadow: '0rem 0rem 0.1rem 0rem #ffffffaa',
                  padding: '0.5rem 1rem',
                  color: '#FFFFFF',
                  background: '#2a2a2a',
                },
                success: {
                  duration: 2e3,
                  iconTheme: { primary: '#4DD580', secondary: '#FFFFFF' },
                  style: { color: '#4DD580', background: '#031D26' },
                },
                error: {
                  duration: 2e3,
                  iconTheme: { primary: '#031D26', secondary: '#FE4921' },
                  style: { color: '#FE4921', background: '#031D26' },
                },
              },
            })
          );
        },
        I = n(89960),
        T = n.n(I),
        Y = n(62737),
        A = n.n(Y),
        C = function (t) {
          (0, y.useEffect)(t, []);
        },
        H = function (t) {
          var e = (0, y.useRef)(t);
          ((e.current = t),
            C(function () {
              return function () {
                return e.current();
              };
            }));
        },
        U = function (t) {
          var e = (0, y.useRef)(0),
            n = (0, y.useState)(t),
            r = n[0],
            s = n[1],
            i = (0, y.useCallback)(function (t) {
              (cancelAnimationFrame(e.current),
                (e.current = requestAnimationFrame(function () {
                  s(t);
                })));
            }, []);
          return (
            H(function () {
              cancelAnimationFrame(e.current);
            }),
            [r, i]
          );
        },
        z = n(88879),
        W = function (t) {
          var e = void 0 === t ? {} : t,
            n = e.initialWidth,
            r = e.initialHeight,
            s = e.onChange,
            i = U({
              width: z.jU ? window.innerWidth : void 0 === n ? 1 / 0 : n,
              height: z.jU ? window.innerHeight : void 0 === r ? 1 / 0 : r,
            }),
            a = i[0],
            o = i[1];
          return (
            (0, y.useEffect)(function () {
              if (z.jU) {
                var t = function () {
                  var t = window.innerWidth,
                    e = window.innerHeight;
                  (o({ width: t, height: e }), s && s(t, e));
                };
                return (
                  (0, z.on)(window, 'resize', t),
                  function () {
                    (0, z.S1)(window, 'resize', t);
                  }
                );
              }
            }, []),
            a
          );
        };
      let V = () => {
        let { width: t } = W(),
          [e, n] = (0, y.useState)(16);
        return (
          (0, y.useEffect)(() => {
            let e = 16;
            ((e = t < 1440 ? 16 : t > 1440 ? 16 : (t / 1440) * 16),
              (document.documentElement.style.fontSize = ''.concat(e, 'px')),
              n(e));
          }, [t]),
          { width: t, fontSize: e }
        );
      };
      var Z = n(98755),
        B = n(66508);
      let K = {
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
      function R(t) {
        let { onReset: e } = t,
          n = K[navigator.language.startsWith('zh') ? 'zh' : navigator.language.startsWith('vi') ? 'vi' : 'en'];
        return (0, r.jsx)('div', {
          className: 'flex flex-col items-center justify-center min-h-screen bg-[#15161B] text-white p-4',
          children: (0, r.jsxs)('div', {
            className: 'text-center max-w-md',
            children: [
              (0, r.jsx)('h1', { className: 'text-2xl font-bold mb-4', children: n.title }),
              (0, r.jsx)('p', { className: 'text-gray-400 mb-6', children: n.description }),
              (0, r.jsx)(Z.A, { className: 'text-white bg-white/20', onPress: e, children: n.refresh }),
            ],
          }),
        });
      }
      class q extends y.Component {
        static getDerivedStateFromError(t) {
          return { hasError: !0, error: t };
        }
        componentDidCatch(t, e) {
          (console.error('ErrorBoundary caught an error:', t, e), this.reportError(t, e));
        }
        async reportError(t, e) {
          try {
            let n = 'undefined' != typeof navigator,
              r = { timestamp: new Date().toISOString() };
            ((r.path = window.location.pathname),
              (r.search = window.location.search),
              (r.hash = window.location.hash),
              (r.href = window.location.href),
              n &&
                ((r.language = navigator.language), (r.online = navigator.onLine), (r.platform = navigator.platform)),
              await B.Z.post(
                '/api/error-report',
                {
                  message: t.message || 'Unknown error',
                  name: t.name || 'Error',
                  stack: t.stack || null,
                  componentStack: (null == e ? void 0 : e.componentStack) || null,
                  url: window.location.href,
                  userAgent: n ? navigator.userAgent : null,
                  metadata: r,
                },
                { disableToast: !0 },
              ));
          } catch (t) {
            console.error('Failed to report UI error', t);
          }
        }
        render() {
          return this.state.hasError
            ? (0, r.jsx)(R, {
                onReset: () => {
                  (this.setState({ hasError: !1, error: null }), window.location.reload());
                },
              })
            : this.props.children;
        }
        constructor(t) {
          (super(t), (this.state = { hasError: !1, error: null }));
        }
      }
      function J(t) {
        let { children: e } = t;
        return (
          V(),
          (0, r.jsxs)('html', {
            lang: 'vi',
            className: ''
              .concat(i().className, ' ')
              .concat(i().variable, ' ')
              .concat(o().variable, ' ')
              .concat(u().variable, ' ')
              .concat(d().variable, ' ')
              .concat(f().variable),
            style: { backgroundColor: '#15161B' },
            children: [
              (0, r.jsxs)('head', {
                children: [
                  (0, r.jsx)('meta', { name: 'google', content: 'notranslate' }),
                  (0, r.jsx)('meta', {
                    name: 'theme-color',
                    content: '#15161B',
                    media: '(prefers-color-scheme: dark)',
                  }),
                  (0, r.jsx)('meta', {
                    name: 'theme-color',
                    content: '#15161B',
                    media: '(prefers-color-scheme: light)',
                  }),
                  (0, r.jsx)('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }),
                  (0, r.jsx)('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }),
                  (0, r.jsx)('meta', {
                    name: 'viewport',
                    content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
                  }),
                  (0, r.jsx)('link', { rel: 'icon', href: '/favicon.ico' }),
                  (0, r.jsx)('title', { children: 'LK68VIP' }),
                  (0, r.jsx)('meta', { name: 'title', content: 'LK68VIP' }),
                  (0, r.jsx)('meta', { name: 'description', content: 'LK68VIP' }),
                  (0, r.jsx)('meta', { property: 'og:type', content: 'website' }),
                  (0, r.jsx)('meta', { property: 'og:url', content: '' }),
                  (0, r.jsx)('meta', { property: 'og:title', content: 'LK68VIP' }),
                  (0, r.jsx)('meta', { property: 'og:description', content: 'LK68VIP' }),
                  (0, r.jsx)('meta', { property: 'og:image', content: '' }),
                  (0, r.jsx)('meta', { property: 'twitter:card', content: '' }),
                  (0, r.jsx)('meta', { property: 'twitter:url', content: '' }),
                  (0, r.jsx)('meta', { property: 'twitter:title', content: 'LK68VIP' }),
                  (0, r.jsx)('meta', { property: 'twitter:description', content: 'LK68VIP' }),
                  (0, r.jsx)('meta', { property: 'twitter:image', content: '' }),
                  (0, r.jsx)('link', { href: '/tcplayer/tcplayer.min.css', rel: 'stylesheet' }),
                  (0, r.jsx)('script', { src: '/tcplayer/libs/TXLivePlayer-1.3.5.min.js' }),
                  (0, r.jsx)('script', { src: '/tcplayer/tcplayer.v5.3.3.min.js' }),
                ],
              }),
              (0, r.jsx)('body', {
                className: 'relative dark',
                children: (0, r.jsxs)(q, {
                  children: [(0, r.jsx)(O, { children: (0, r.jsx)(y.Suspense, { children: e }) }), (0, r.jsx)(L, {})],
                }),
              }),
            ],
          })
        );
      }
      A().extend(T());
    },
    43216: function (t, e, n) {
      'use strict';
      n.d(e, {
        A: function () {
          return d;
        },
      });
      var r = n(57437),
        s = n(30690),
        i = n(92940),
        a = n(71935),
        o = n(96592);
      let c = { icon: (0, r.jsx)(s.Z, { className: 'w-[1.125rem]' }), duration: 2500 },
        u = { icon: (0, r.jsx)(i.Z, { className: 'w-[1.125rem] text-green-400' }), duration: 2500 },
        l = { icon: (0, r.jsx)(a.Z, { className: 'w-[1.125rem] text-red-500' }), duration: 3500 },
        d = Object.assign(o.ZP, {
          info: (t, e) => d(t, { ...e, ...c }),
          success: (t, e) => d(t, { ...e, ...u }),
          error: (t, e) => d(t, { ...e, ...l }),
        });
    },
    68434: function (t, e, n) {
      'use strict';
      n.d(e, {
        LP: function () {
          return i;
        },
        gy: function () {
          return o;
        },
        o4: function () {
          return a;
        },
      });
      let r = 'AccessToken',
        s = '';
      function i() {
        return s || sessionStorage.getItem(r) || localStorage.getItem(r);
      }
      function a(t) {
        let e = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return ((s = t), e) ? localStorage.setItem(r, t) : sessionStorage.setItem(r, t);
      }
      function o() {
        ((s = ''), sessionStorage.removeItem(r), localStorage.removeItem(r));
      }
    },
    66508: function (t, e, n) {
      'use strict';
      var r = n(38472),
        s = n(68434),
        i = n(43216);
      let a = r.Z.create({ baseURL: window.__APP_CONFIG__.API_URL, timeout: 3e4 });
      (a.interceptors.request.use(
        (t) => {
          let e = (0, s.LP)();
          e && (t.headers.Authorization = 'Bearer '.concat(e));
          let n = localStorage.getItem('locale') || 'vi-VN';
          return ((t.headers.lang = n), t);
        },
        (t) => Promise.reject(t),
      ),
        a.interceptors.response.use(
          (t) => {
            let e = t.data.code;
            return 401 === e
              ? (i.A.error(t.data.msg),
                setTimeout(() => {
                  window.location.href = '/signin';
                }, 500),
                Promise.reject(t.data.msg))
              : 0 !== e
                ? (i.A.error(t.data.msg), Promise.reject(t.data.msg))
                : t.data;
          },
          (t) => {
            var e, n, r, a, o, c, u, l;
            return (
              (null === (e = t.response) || void 0 === e ? void 0 : e.status) === 429
                ? i.A.error('Too many request.')
                : (null === (r = t.response) || void 0 === r
                    ? void 0
                    : null === (n = r.config) || void 0 === n
                      ? void 0
                      : n.disableToast) !== !0 &&
                  i.A.error(
                    (null === (l = t.response) || void 0 === l
                      ? void 0
                      : null === (u = l.data) || void 0 === u
                        ? void 0
                        : u.msg) || t.message,
                  ),
              (null === (a = t.response) || void 0 === a ? void 0 : a.status) === 401 && (0, s.gy)(),
              Promise.reject(
                (null === (c = t.response) || void 0 === c
                  ? void 0
                  : null === (o = c.data) || void 0 === o
                    ? void 0
                    : o.msg) || t.message,
              )
            );
          },
        ),
        (e.Z = a));
    },
    97694: function () {},
    15204: function () {},
    71756: function (t) {
      t.exports = {
        style: { fontFamily: "'__Exo_18254c', '__Exo_Fallback_18254c'", fontStyle: 'normal' },
        className: '__className_18254c',
        variable: '__variable_18254c',
      };
    },
    14805: function (t) {
      t.exports = {
        style: { fontFamily: "'__Exo_18254c', '__Exo_Fallback_18254c'", fontStyle: 'normal' },
        className: '__className_18254c',
        variable: '__variable_18254c',
      };
    },
    52339: function (t) {
      t.exports = {
        style: { fontFamily: "'__Montserrat_069ab3', '__Montserrat_Fallback_069ab3'", fontStyle: 'normal' },
        className: '__className_069ab3',
        variable: '__variable_069ab3',
      };
    },
    67234: function (t) {
      t.exports = {
        style: { fontFamily: "'__Nunito_Sans_9668c7'", fontStyle: 'normal' },
        className: '__className_9668c7',
        variable: '__variable_9668c7',
      };
    },
    23612: function (t) {
      t.exports = {
        style: { fontFamily: "'__Outfit_86bc3c', '__Outfit_Fallback_86bc3c'", fontStyle: 'normal' },
        className: '__className_86bc3c',
        variable: '__variable_86bc3c',
      };
    },
    34909: function (t, e, n) {
      'use strict';
      n.d(e, {
        b: function () {
          return v;
        },
        j: function () {
          return g;
        },
      });
      let r = new Set(['Arab', 'Syrc', 'Samr', 'Mand', 'Thaa', 'Mend', 'Nkoo', 'Adlm', 'Rohg', 'Hebr']),
        s = new Set([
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
      function i(t) {
        if (Intl.Locale) {
          let e = new Intl.Locale(t).maximize(),
            n = 'function' == typeof e.getTextInfo ? e.getTextInfo() : e.textInfo;
          if (n) return 'rtl' === n.direction;
          if (e.script) return r.has(e.script);
        }
        let e = t.split('-')[0];
        return s.has(e);
      }
      var a = n(2265),
        o = n(73165);
      let c = Symbol.for('react-aria.i18n.locale');
      function u() {
        let t =
          ('undefined' != typeof window && window[c]) ||
          ('undefined' != typeof navigator && (navigator.language || navigator.userLanguage)) ||
          'en-US';
        try {
          Intl.DateTimeFormat.supportedLocalesOf([t]);
        } catch {
          t = 'en-US';
        }
        return { locale: t, direction: i(t) ? 'rtl' : 'ltr' };
      }
      let l = u(),
        d = new Set();
      function h() {
        for (let t of ((l = u()), d)) t(l);
      }
      function f() {
        let t = (0, o.Av)(),
          [e, n] = (0, a.useState)(l);
        return ((0, a.useEffect)(
          () => (
            0 === d.size && window.addEventListener('languagechange', h),
            d.add(n),
            () => {
              (d.delete(n), 0 === d.size && window.removeEventListener('languagechange', h));
            }
          ),
          [],
        ),
        t)
          ? { locale: 'en-US', direction: 'ltr' }
          : e;
      }
      let m = a.createContext(null);
      function v(t) {
        let { locale: e, children: n } = t,
          r = f(),
          s = a.useMemo(() => (e ? { locale: e, direction: i(e) ? 'rtl' : 'ltr' } : r), [r, e]);
        return a.createElement(m.Provider, { value: s }, n);
      }
      function g() {
        let t = f();
        return (0, a.useContext)(m) || t;
      }
    },
  },
  function (t) {
    (t.O(0, [5606, 6846, 4911, 8497, 7232, 8755, 6127, 2971, 7023, 1744], function () {
      return t((t.s = 59680));
    }),
      (_N_E = t.O()));
  },
]);
