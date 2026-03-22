'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2602],
  {
    88879: function (t, e, i) {
      function o(t) {
        for (var e = [], i = 1; i < arguments.length; i++) e[i - 1] = arguments[i];
        t && t.addEventListener && t.addEventListener.apply(t, e);
      }
      function r(t) {
        for (var e = [], i = 1; i < arguments.length; i++) e[i - 1] = arguments[i];
        t && t.removeEventListener && t.removeEventListener.apply(t, e);
      }
      i.d(e, {
        S1: function () {
          return r;
        },
        jU: function () {
          return s;
        },
        on: function () {
          return o;
        },
      });
      var s = 'undefined' != typeof window;
    },
    65563: function (t, e, i) {
      var o = i(2265),
        r = i(88879);
      e.Z = function (t, e) {
        var i = (0, o.useState)(void 0 !== e ? e : !!r.jU && window.matchMedia(t).matches),
          s = i[0],
          n = i[1];
        return (
          (0, o.useEffect)(
            function () {
              var e = !0,
                i = window.matchMedia(t),
                o = function () {
                  e && n(!!i.matches);
                };
              return (
                i.addEventListener('change', o),
                n(i.matches),
                function () {
                  ((e = !1), i.removeEventListener('change', o));
                }
              );
            },
            [t],
          ),
          s
        );
      };
    },
    42186: function (t, e, i) {
      i.d(e, {
        E: function () {
          return ev;
        },
      });
      var o = i(56863),
        r = i(89188),
        s = i(20847),
        n = i(5085),
        a = i(82159),
        l = i(16167),
        d = i(14757),
        h = i(23731),
        c = i(63280);
      function u(t, e, i, o) {
        return (0, h.E)(t, e, (0, c.s)(i), o);
      }
      let m = (t, e) => Math.abs(t - e);
      var p = i(89654),
        g = i(86219);
      class f {
        constructor(t, e, { transformPagePoint: i, contextWindow: o, dragSnapToOrigin: r = !1 } = {}) {
          if (
            ((this.startEvent = null),
            (this.lastMoveEvent = null),
            (this.lastMoveEventInfo = null),
            (this.handlers = {}),
            (this.contextWindow = window),
            (this.updatePoint = () => {
              var t, e;
              if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
              let i = x(this.lastMoveEventInfo, this.history),
                o = null !== this.startEvent,
                r = ((t = i.offset), (e = { x: 0, y: 0 }), Math.sqrt(m(t.x, e.x) ** 2 + m(t.y, e.y) ** 2) >= 3);
              if (!o && !r) return;
              let { point: s } = i,
                { timestamp: n } = g.frameData;
              this.history.push({ ...s, timestamp: n });
              let { onStart: a, onMove: l } = this.handlers;
              (o || (a && a(this.lastMoveEvent, i), (this.startEvent = this.lastMoveEvent)),
                l && l(this.lastMoveEvent, i));
            }),
            (this.handlePointerMove = (t, e) => {
              ((this.lastMoveEvent = t),
                (this.lastMoveEventInfo = v(e, this.transformPagePoint)),
                g.Wi.update(this.updatePoint, !0));
            }),
            (this.handlePointerUp = (t, e) => {
              this.end();
              let { onEnd: i, onSessionEnd: o, resumeAnimation: r } = this.handlers;
              if ((this.dragSnapToOrigin && r && r(), !(this.lastMoveEvent && this.lastMoveEventInfo))) return;
              let s = x(
                'pointercancel' === t.type ? this.lastMoveEventInfo : v(e, this.transformPagePoint),
                this.history,
              );
              (this.startEvent && i && i(t, s), o && o(t, s));
            }),
            !(0, l.DJ)(t))
          )
            return;
          ((this.dragSnapToOrigin = r),
            (this.handlers = e),
            (this.transformPagePoint = i),
            (this.contextWindow = o || window));
          let s = v((0, c.Q)(t), this.transformPagePoint),
            { point: n } = s,
            { timestamp: a } = g.frameData;
          this.history = [{ ...n, timestamp: a }];
          let { onSessionStart: d } = e;
          (d && d(t, x(s, this.history)),
            (this.removeListeners = (0, p.z)(
              u(this.contextWindow, 'pointermove', this.handlePointerMove),
              u(this.contextWindow, 'pointerup', this.handlePointerUp),
              u(this.contextWindow, 'pointercancel', this.handlePointerUp),
            )));
        }
        updateHandlers(t) {
          this.handlers = t;
        }
        end() {
          (this.removeListeners && this.removeListeners(), (0, g.Pn)(this.updatePoint));
        }
      }
      function v(t, e) {
        return e ? { point: e(t.point) } : t;
      }
      function y(t, e) {
        return { x: t.x - e.x, y: t.y - e.y };
      }
      function x({ point: t }, e) {
        return {
          point: t,
          delta: y(t, b(e)),
          offset: y(t, e[0]),
          velocity: (function (t, e) {
            if (t.length < 2) return { x: 0, y: 0 };
            let i = t.length - 1,
              o = null,
              r = b(t);
            for (; i >= 0 && ((o = t[i]), !(r.timestamp - o.timestamp > (0, d.w)(0.1))); ) i--;
            if (!o) return { x: 0, y: 0 };
            let s = (0, d.X)(r.timestamp - o.timestamp);
            if (0 === s) return { x: 0, y: 0 };
            let n = { x: (r.x - o.x) / s, y: (r.y - o.y) / s };
            return (n.x === 1 / 0 && (n.x = 0), n.y === 1 / 0 && (n.y = 0), n);
          })(e, 0),
        };
      }
      function b(t) {
        return t[t.length - 1];
      }
      var w = i(17576),
        k = i(91038),
        P = i(75004);
      function D(t) {
        return t.max - t.min;
      }
      function T(t, e, i, o = 0.5) {
        ((t.origin = o),
          (t.originPoint = (0, P.t)(e.min, e.max, t.origin)),
          (t.scale = D(i) / D(e)),
          (t.translate = (0, P.t)(i.min, i.max, t.origin) - t.originPoint),
          ((t.scale >= 0.9999 && t.scale <= 1.0001) || isNaN(t.scale)) && (t.scale = 1),
          ((t.translate >= -0.01 && t.translate <= 0.01) || isNaN(t.translate)) && (t.translate = 0));
      }
      function E(t, e, i, o) {
        (T(t.x, e.x, i.x, o ? o.originX : void 0), T(t.y, e.y, i.y, o ? o.originY : void 0));
      }
      function j(t, e, i) {
        ((t.min = i.min + e.min), (t.max = t.min + D(e)));
      }
      function S(t, e, i) {
        ((t.min = e.min - i.min), (t.max = t.min + D(e)));
      }
      function R(t, e, i) {
        (S(t.x, e.x, i.x), S(t.y, e.y, i.y));
      }
      var A = i(51506);
      function L(t, e, i) {
        return { min: void 0 !== e ? t.min + e : void 0, max: void 0 !== i ? t.max + i - (t.max - t.min) : void 0 };
      }
      function B(t, e) {
        let i = e.min - t.min,
          o = e.max - t.max;
        return (e.max - e.min < t.max - t.min && ([i, o] = [o, i]), { min: i, max: o });
      }
      function M(t, e, i) {
        return { min: z(t, e), max: z(t, i) };
      }
      function z(t, e) {
        return 'number' == typeof t ? t : t[e] || 0;
      }
      var V = i(58250);
      function C(t) {
        return [t('x'), t('y')];
      }
      var O = i(77684),
        U = i(33005),
        F = i(75480),
        W = i(89099);
      let I = ({ current: t }) => (t ? t.ownerDocument.defaultView : null);
      var N = i(89081);
      let $ = new WeakMap();
      class G {
        constructor(t) {
          ((this.openDragLock = null),
            (this.isDragging = !1),
            (this.currentDirection = null),
            (this.originPoint = { x: 0, y: 0 }),
            (this.constraints = !1),
            (this.hasMutatedConstraints = !1),
            (this.elastic = (0, V.dO)()),
            (this.visualElement = t));
        }
        start(t, { snapToCursor: e = !1 } = {}) {
          let { presenceContext: i } = this.visualElement;
          if (i && !1 === i.isPresent) return;
          let { dragSnapToOrigin: o } = this.getProps();
          this.panSession = new f(
            t,
            {
              onSessionStart: (t) => {
                let { dragSnapToOrigin: i } = this.getProps();
                (i ? this.pauseAnimation() : this.stopAnimation(), e && this.snapToCursor((0, c.Q)(t).point));
              },
              onStart: (t, e) => {
                let { drag: i, dragPropagation: o, onDragStart: r } = this.getProps();
                if (
                  i &&
                  !o &&
                  (this.openDragLock && this.openDragLock(), (this.openDragLock = (0, l.KV)(i)), !this.openDragLock)
                )
                  return;
                ((this.isDragging = !0),
                  (this.currentDirection = null),
                  this.resolveConstraints(),
                  this.visualElement.projection &&
                    ((this.visualElement.projection.isAnimationBlocked = !0),
                    (this.visualElement.projection.target = void 0)),
                  C((t) => {
                    let e = this.getAxisMotionValue(t).get() || 0;
                    if (F.aQ.test(e)) {
                      let { projection: i } = this.visualElement;
                      if (i && i.layout) {
                        let o = i.layout.layoutBox[t];
                        if (o) {
                          let t = D(o);
                          e = (parseFloat(e) / 100) * t;
                        }
                      }
                    }
                    this.originPoint[t] = e;
                  }),
                  r && g.Wi.postRender(() => r(t, e)),
                  (0, N.K)(this.visualElement, 'transform'));
                let { animationState: s } = this.visualElement;
                s && s.setActive('whileDrag', !0);
              },
              onMove: (t, e) => {
                let { dragPropagation: i, dragDirectionLock: o, onDirectionLock: r, onDrag: s } = this.getProps();
                if (!i && !this.openDragLock) return;
                let { offset: n } = e;
                if (o && null === this.currentDirection) {
                  ((this.currentDirection = (function (t, e = 10) {
                    let i = null;
                    return (Math.abs(t.y) > e ? (i = 'y') : Math.abs(t.x) > e && (i = 'x'), i);
                  })(n)),
                    null !== this.currentDirection && r && r(this.currentDirection));
                  return;
                }
                (this.updateAxis('x', e.point, n),
                  this.updateAxis('y', e.point, n),
                  this.visualElement.render(),
                  s && s(t, e));
              },
              onSessionEnd: (t, e) => this.stop(t, e),
              resumeAnimation: () =>
                C((t) => {
                  var e;
                  return (
                    'paused' === this.getAnimationState(t) &&
                    (null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.play())
                  );
                }),
            },
            {
              transformPagePoint: this.visualElement.getTransformPagePoint(),
              dragSnapToOrigin: o,
              contextWindow: I(this.visualElement),
            },
          );
        }
        stop(t, e) {
          let i = this.isDragging;
          if ((this.cancel(), !i)) return;
          let { velocity: o } = e;
          this.startAnimation(o);
          let { onDragEnd: r } = this.getProps();
          r && g.Wi.postRender(() => r(t, e));
        }
        cancel() {
          this.isDragging = !1;
          let { projection: t, animationState: e } = this.visualElement;
          (t && (t.isAnimationBlocked = !1), this.panSession && this.panSession.end(), (this.panSession = void 0));
          let { dragPropagation: i } = this.getProps();
          (!i && this.openDragLock && (this.openDragLock(), (this.openDragLock = null)),
            e && e.setActive('whileDrag', !1));
        }
        updateAxis(t, e, i) {
          let { drag: o } = this.getProps();
          if (!i || !Y(t, o, this.currentDirection)) return;
          let r = this.getAxisMotionValue(t),
            s = this.originPoint[t] + i[t];
          (this.constraints &&
            this.constraints[t] &&
            (s = (function (t, { min: e, max: i }, o) {
              return (
                void 0 !== e && t < e
                  ? (t = o ? (0, P.t)(e, t, o.min) : Math.max(t, e))
                  : void 0 !== i && t > i && (t = o ? (0, P.t)(i, t, o.max) : Math.min(t, i)),
                t
              );
            })(s, this.constraints[t], this.elastic[t])),
            r.set(s));
        }
        resolveConstraints() {
          var t;
          let { dragConstraints: e, dragElastic: i } = this.getProps(),
            o =
              this.visualElement.projection && !this.visualElement.projection.layout
                ? this.visualElement.projection.measure(!1)
                : null === (t = this.visualElement.projection) || void 0 === t
                  ? void 0
                  : t.layout,
            r = this.constraints;
          (e && (0, w.I)(e)
            ? this.constraints || (this.constraints = this.resolveRefConstraints())
            : e && o
              ? (this.constraints = (function (t, { top: e, left: i, bottom: o, right: r }) {
                  return { x: L(t.x, i, r), y: L(t.y, e, o) };
                })(o.layoutBox, e))
              : (this.constraints = !1),
            (this.elastic = (function (t = 0.35) {
              return (
                !1 === t ? (t = 0) : !0 === t && (t = 0.35),
                { x: M(t, 'left', 'right'), y: M(t, 'top', 'bottom') }
              );
            })(i)),
            r !== this.constraints &&
              o &&
              this.constraints &&
              !this.hasMutatedConstraints &&
              C((t) => {
                !1 !== this.constraints &&
                  this.getAxisMotionValue(t) &&
                  (this.constraints[t] = (function (t, e) {
                    let i = {};
                    return (
                      void 0 !== e.min && (i.min = e.min - t.min),
                      void 0 !== e.max && (i.max = e.max - t.min),
                      i
                    );
                  })(o.layoutBox[t], this.constraints[t]));
              }));
        }
        resolveRefConstraints() {
          var t;
          let { dragConstraints: e, onMeasureDragConstraints: i } = this.getProps();
          if (!e || !(0, w.I)(e)) return !1;
          let o = e.current;
          (0, a.k)(
            null !== o,
            "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
          );
          let { projection: r } = this.visualElement;
          if (!r || !r.layout) return !1;
          let s = (0, O.z)(o, r.root, this.visualElement.getTransformPagePoint()),
            n = { x: B((t = r.layout.layoutBox).x, s.x), y: B(t.y, s.y) };
          if (i) {
            let t = i((0, U.z2)(n));
            ((this.hasMutatedConstraints = !!t), t && (n = (0, U.i8)(t)));
          }
          return n;
        }
        startAnimation(t) {
          let {
              drag: e,
              dragMomentum: i,
              dragElastic: o,
              dragTransition: r,
              dragSnapToOrigin: s,
              onDragTransitionEnd: n,
            } = this.getProps(),
            a = this.constraints || {};
          return Promise.all(
            C((n) => {
              if (!Y(n, e, this.currentDirection)) return;
              let l = (a && a[n]) || {};
              s && (l = { min: 0, max: 0 });
              let d = {
                type: 'inertia',
                velocity: i ? t[n] : 0,
                bounceStiffness: o ? 200 : 1e6,
                bounceDamping: o ? 40 : 1e7,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...r,
                ...l,
              };
              return this.startAxisValueAnimation(n, d);
            }),
          ).then(n);
        }
        startAxisValueAnimation(t, e) {
          let i = this.getAxisMotionValue(t);
          return ((0, N.K)(this.visualElement, t), i.start((0, W.v)(t, i, 0, e, this.visualElement, !1)));
        }
        stopAnimation() {
          C((t) => this.getAxisMotionValue(t).stop());
        }
        pauseAnimation() {
          C((t) => {
            var e;
            return null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.pause();
          });
        }
        getAnimationState(t) {
          var e;
          return null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.state;
        }
        getAxisMotionValue(t) {
          let e = `_drag${t.toUpperCase()}`,
            i = this.visualElement.getProps();
          return i[e] || this.visualElement.getValue(t, (i.initial ? i.initial[t] : void 0) || 0);
        }
        snapToCursor(t) {
          C((e) => {
            let { drag: i } = this.getProps();
            if (!Y(e, i, this.currentDirection)) return;
            let { projection: o } = this.visualElement,
              r = this.getAxisMotionValue(e);
            if (o && o.layout) {
              let { min: i, max: s } = o.layout.layoutBox[e];
              r.set(t[e] - (0, P.t)(i, s, 0.5));
            }
          });
        }
        scalePositionWithinConstraints() {
          if (!this.visualElement.current) return;
          let { drag: t, dragConstraints: e } = this.getProps(),
            { projection: i } = this.visualElement;
          if (!(0, w.I)(e) || !i || !this.constraints) return;
          this.stopAnimation();
          let o = { x: 0, y: 0 };
          C((t) => {
            let e = this.getAxisMotionValue(t);
            if (e && !1 !== this.constraints) {
              let i = e.get();
              o[t] = (function (t, e) {
                let i = 0.5,
                  o = D(t),
                  r = D(e);
                return (
                  r > o ? (i = (0, k.Y)(e.min, e.max - o, t.min)) : o > r && (i = (0, k.Y)(t.min, t.max - r, e.min)),
                  (0, A.u)(0, 1, i)
                );
              })({ min: i, max: i }, this.constraints[t]);
            }
          });
          let { transformTemplate: r } = this.visualElement.getProps();
          ((this.visualElement.current.style.transform = r ? r({}, '') : 'none'),
            i.root && i.root.updateScroll(),
            i.updateLayout(),
            this.resolveConstraints(),
            C((e) => {
              if (!Y(e, t, null)) return;
              let i = this.getAxisMotionValue(e),
                { min: r, max: s } = this.constraints[e];
              i.set((0, P.t)(r, s, o[e]));
            }));
        }
        addListeners() {
          if (!this.visualElement.current) return;
          $.set(this.visualElement, this);
          let t = u(this.visualElement.current, 'pointerdown', (t) => {
              let { drag: e, dragListener: i = !0 } = this.getProps();
              e && i && this.start(t);
            }),
            e = () => {
              let { dragConstraints: t } = this.getProps();
              (0, w.I)(t) && t.current && (this.constraints = this.resolveRefConstraints());
            },
            { projection: i } = this.visualElement,
            o = i.addEventListener('measure', e);
          (i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), g.Wi.read(e));
          let r = (0, h.E)(window, 'resize', () => this.scalePositionWithinConstraints()),
            s = i.addEventListener('didUpdate', ({ delta: t, hasLayoutChanged: e }) => {
              this.isDragging &&
                e &&
                (C((e) => {
                  let i = this.getAxisMotionValue(e);
                  i && ((this.originPoint[e] += t[e].translate), i.set(i.get() + t[e].translate));
                }),
                this.visualElement.render());
            });
          return () => {
            (r(), t(), o(), s && s());
          };
        }
        getProps() {
          let t = this.visualElement.getProps(),
            {
              drag: e = !1,
              dragDirectionLock: i = !1,
              dragPropagation: o = !1,
              dragConstraints: r = !1,
              dragElastic: s = 0.35,
              dragMomentum: n = !0,
            } = t;
          return {
            ...t,
            drag: e,
            dragDirectionLock: i,
            dragPropagation: o,
            dragConstraints: r,
            dragElastic: s,
            dragMomentum: n,
          };
        }
      }
      function Y(t, e, i) {
        return (!0 === e || e === t) && (null === i || i === t);
      }
      class H extends s.L {
        constructor(t) {
          (super(t), (this.removeGroupControls = n.Z), (this.removeListeners = n.Z), (this.controls = new G(t)));
        }
        mount() {
          let { dragControls: t } = this.node.getProps();
          (t && (this.removeGroupControls = t.subscribe(this.controls)),
            (this.removeListeners = this.controls.addListeners() || n.Z));
        }
        unmount() {
          (this.removeGroupControls(), this.removeListeners());
        }
      }
      let X = (t) => (e, i) => {
        t && g.Wi.postRender(() => t(e, i));
      };
      class Z extends s.L {
        constructor() {
          (super(...arguments), (this.removePointerDownListener = n.Z));
        }
        onPointerDown(t) {
          this.session = new f(t, this.createPanHandlers(), {
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: I(this.node),
          });
        }
        createPanHandlers() {
          let { onPanSessionStart: t, onPanStart: e, onPan: i, onPanEnd: o } = this.node.getProps();
          return {
            onSessionStart: X(t),
            onStart: X(e),
            onMove: i,
            onEnd: (t, e) => {
              (delete this.session, o && g.Wi.postRender(() => o(t, e)));
            },
          };
        }
        mount() {
          this.removePointerDownListener = u(this.node.current, 'pointerdown', (t) => this.onPointerDown(t));
        }
        update() {
          this.session && this.session.updateHandlers(this.createPanHandlers());
        }
        unmount() {
          (this.removePointerDownListener(), this.session && this.session.end());
        }
      }
      var _ = i(57437),
        Q = i(2265),
        q = i(73241),
        K = i(5050),
        J = i(86094);
      let tt = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
      function te(t, e) {
        return e.max === e.min ? 0 : (t / (e.max - e.min)) * 100;
      }
      let ti = {
        correct: (t, e) => {
          if (!e.target) return t;
          if ('string' == typeof t) {
            if (!F.px.test(t)) return t;
            t = parseFloat(t);
          }
          let i = te(t, e.target.x),
            o = te(t, e.target.y);
          return `${i}% ${o}%`;
        },
      };
      var to = i(69116),
        tr = i(57290),
        ts = i(78172);
      class tn extends Q.Component {
        componentDidMount() {
          let { visualElement: t, layoutGroup: e, switchLayoutGroup: i, layoutId: o } = this.props,
            { projection: r } = t;
          ((0, tr.B)(tl),
            r &&
              (e.group && e.group.add(r),
              i && i.register && o && i.register(r),
              r.root.didUpdate(),
              r.addEventListener('animationComplete', () => {
                this.safeToRemove();
              }),
              r.setOptions({ ...r.options, onExitComplete: () => this.safeToRemove() })),
            (tt.hasEverUpdated = !0));
        }
        getSnapshotBeforeUpdate(t) {
          let { layoutDependency: e, visualElement: i, drag: o, isPresent: r } = this.props,
            s = i.projection;
          return (
            s &&
              ((s.isPresent = r),
              o || t.layoutDependency !== e || void 0 === e ? s.willUpdate() : this.safeToRemove(),
              t.isPresent === r ||
                (r
                  ? s.promote()
                  : s.relegate() ||
                    g.Wi.postRender(() => {
                      let t = s.getStack();
                      (t && t.members.length) || this.safeToRemove();
                    }))),
            null
          );
        }
        componentDidUpdate() {
          let { projection: t } = this.props.visualElement;
          t &&
            (t.root.didUpdate(),
            ts.g.postRender(() => {
              !t.currentAnimation && t.isLead() && this.safeToRemove();
            }));
        }
        componentWillUnmount() {
          let { visualElement: t, layoutGroup: e, switchLayoutGroup: i } = this.props,
            { projection: o } = t;
          o && (o.scheduleCheckAfterUnmount(), e && e.group && e.group.remove(o), i && i.deregister && i.deregister(o));
        }
        safeToRemove() {
          let { safeToRemove: t } = this.props;
          t && t();
        }
        render() {
          return null;
        }
      }
      function ta(t) {
        let [e, i] = (0, q.oO)(),
          o = (0, Q.useContext)(K.p);
        return (0, _.jsx)(tn, {
          ...t,
          layoutGroup: o,
          switchLayoutGroup: (0, Q.useContext)(J.g),
          isPresent: e,
          safeToRemove: i,
        });
      }
      let tl = {
        borderRadius: {
          ...ti,
          applyTo: ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius'],
        },
        borderTopLeftRadius: ti,
        borderTopRightRadius: ti,
        borderBottomLeftRadius: ti,
        borderBottomRightRadius: ti,
        boxShadow: {
          correct: (t, { treeScale: e, projectionDelta: i }) => {
            let o = to.P.parse(t);
            if (o.length > 5) return t;
            let r = to.P.createTransformer(t),
              s = 'number' != typeof o[0] ? 1 : 0,
              n = i.x.scale * e.x,
              a = i.y.scale * e.y;
            ((o[0 + s] /= n), (o[1 + s] /= a));
            let l = (0, P.t)(n, a, 0.5);
            return (
              'number' == typeof o[2 + s] && (o[2 + s] /= l),
              'number' == typeof o[3 + s] && (o[3 + s] /= l),
              r(o)
            );
          },
        },
      };
      var td = i(20804),
        th = i(77599),
        tc = i(2087),
        tu = i(59993),
        tm = i(28746);
      let tp = (t, e) => t.depth - e.depth;
      class tg {
        constructor() {
          ((this.children = []), (this.isDirty = !1));
        }
        add(t) {
          ((0, tm.y4)(this.children, t), (this.isDirty = !0));
        }
        remove(t) {
          ((0, tm.cl)(this.children, t), (this.isDirty = !0));
        }
        forEach(t) {
          (this.isDirty && this.children.sort(tp), (this.isDirty = !1), this.children.forEach(t));
        }
      }
      var tf = i(72428),
        tv = i(32404),
        ty = i(68536);
      let tx = ['TopLeft', 'TopRight', 'BottomLeft', 'BottomRight'],
        tb = tx.length,
        tw = (t) => ('string' == typeof t ? parseFloat(t) : t),
        tk = (t) => 'number' == typeof t || F.px.test(t);
      function tP(t, e) {
        return void 0 !== t[e] ? t[e] : t.borderRadius;
      }
      let tD = tE(0, 0.5, ty.Bn),
        tT = tE(0.5, 0.95, n.Z);
      function tE(t, e, i) {
        return (o) => (o < t ? 0 : o > e ? 1 : i((0, k.Y)(t, e, o)));
      }
      function tj(t, e) {
        ((t.min = e.min), (t.max = e.max));
      }
      function tS(t, e) {
        (tj(t.x, e.x), tj(t.y, e.y));
      }
      function tR(t, e) {
        ((t.translate = e.translate), (t.scale = e.scale), (t.originPoint = e.originPoint), (t.origin = e.origin));
      }
      var tA = i(46711);
      function tL(t, e, i, o, r) {
        return ((t -= e), (t = (0, tA.q2)(t, 1 / i, o)), void 0 !== r && (t = (0, tA.q2)(t, 1 / r, o)), t);
      }
      function tB(t, e, [i, o, r], s, n) {
        !(function (t, e = 0, i = 1, o = 0.5, r, s = t, n = t) {
          if (
            (F.aQ.test(e) && ((e = parseFloat(e)), (e = (0, P.t)(n.min, n.max, e / 100) - n.min)), 'number' != typeof e)
          )
            return;
          let a = (0, P.t)(s.min, s.max, o);
          (t === s && (a -= e), (t.min = tL(t.min, e, i, a, r)), (t.max = tL(t.max, e, i, a, r)));
        })(t, e[i], e[o], e[r], e.scale, s, n);
      }
      let tM = ['x', 'scaleX', 'originX'],
        tz = ['y', 'scaleY', 'originY'];
      function tV(t, e, i, o) {
        (tB(t.x, e, tM, i ? i.x : void 0, o ? o.x : void 0), tB(t.y, e, tz, i ? i.y : void 0, o ? o.y : void 0));
      }
      function tC(t) {
        return 0 === t.translate && 1 === t.scale;
      }
      function tO(t) {
        return tC(t.x) && tC(t.y);
      }
      function tU(t, e) {
        return t.min === e.min && t.max === e.max;
      }
      function tF(t, e) {
        return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
      }
      function tW(t, e) {
        return tF(t.x, e.x) && tF(t.y, e.y);
      }
      function tI(t) {
        return D(t.x) / D(t.y);
      }
      function tN(t, e) {
        return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
      }
      class t$ {
        constructor() {
          this.members = [];
        }
        add(t) {
          ((0, tm.y4)(this.members, t), t.scheduleRender());
        }
        remove(t) {
          if (((0, tm.cl)(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead)) {
            let t = this.members[this.members.length - 1];
            t && this.promote(t);
          }
        }
        relegate(t) {
          let e;
          let i = this.members.findIndex((e) => t === e);
          if (0 === i) return !1;
          for (let t = i; t >= 0; t--) {
            let i = this.members[t];
            if (!1 !== i.isPresent) {
              e = i;
              break;
            }
          }
          return !!e && (this.promote(e), !0);
        }
        promote(t, e) {
          let i = this.lead;
          if (t !== i && ((this.prevLead = i), (this.lead = t), t.show(), i)) {
            (i.instance && i.scheduleRender(),
              t.scheduleRender(),
              (t.resumeFrom = i),
              e && (t.resumeFrom.preserveOpacity = !0),
              i.snapshot &&
                ((t.snapshot = i.snapshot), (t.snapshot.latestValues = i.animationValues || i.latestValues)),
              t.root && t.root.isUpdating && (t.isLayoutDirty = !0));
            let { crossfade: o } = t.options;
            !1 === o && i.hide();
          }
        }
        exitAnimationComplete() {
          this.members.forEach((t) => {
            let { options: e, resumingFrom: i } = t;
            (e.onExitComplete && e.onExitComplete(), i && i.options.onExitComplete && i.options.onExitComplete());
          });
        }
        scheduleRender() {
          this.members.forEach((t) => {
            t.instance && t.scheduleRender(!1);
          });
        }
        removeLeadSnapshot() {
          this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
        }
      }
      var tG = i(98107);
      let tY = { type: 'projectionFrame', totalNodes: 0, resolvedTargetDeltas: 0, recalculatedProjection: 0 },
        tH = 'undefined' != typeof window && void 0 !== window.MotionDebug,
        tX = ['', 'X', 'Y', 'Z'],
        tZ = { visibility: 'hidden' },
        t_ = 0;
      function tQ(t, e, i, o) {
        let { latestValues: r } = e;
        r[t] && ((i[t] = r[t]), e.setStaticValue(t, 0), o && (o[t] = 0));
      }
      function tq({
        attachResizeListener: t,
        defaultParent: e,
        measureScroll: i,
        checkIsScrollRoot: o,
        resetTransform: r,
      }) {
        return class {
          constructor(t = {}, i = null == e ? void 0 : e()) {
            ((this.id = t_++),
              (this.animationId = 0),
              (this.children = new Set()),
              (this.options = {}),
              (this.isTreeAnimating = !1),
              (this.isAnimationBlocked = !1),
              (this.isLayoutDirty = !1),
              (this.isProjectionDirty = !1),
              (this.isSharedProjectionDirty = !1),
              (this.isTransformDirty = !1),
              (this.updateManuallyBlocked = !1),
              (this.updateBlockedByResize = !1),
              (this.isUpdating = !1),
              (this.isSVG = !1),
              (this.needsReset = !1),
              (this.shouldResetTransform = !1),
              (this.hasCheckedOptimisedAppear = !1),
              (this.treeScale = { x: 1, y: 1 }),
              (this.eventHandlers = new Map()),
              (this.hasTreeAnimated = !1),
              (this.updateScheduled = !1),
              (this.scheduleUpdate = () => this.update()),
              (this.projectionUpdateScheduled = !1),
              (this.checkUpdateFailed = () => {
                this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
              }),
              (this.updateProjection = () => {
                ((this.projectionUpdateScheduled = !1),
                  tH && (tY.totalNodes = tY.resolvedTargetDeltas = tY.recalculatedProjection = 0),
                  this.nodes.forEach(t0),
                  this.nodes.forEach(t7),
                  this.nodes.forEach(t9),
                  this.nodes.forEach(t1),
                  tH && window.MotionDebug.record(tY));
              }),
              (this.resolvedRelativeTargetAt = 0),
              (this.hasProjected = !1),
              (this.isVisible = !0),
              (this.animationProgress = 0),
              (this.sharedNodes = new Map()),
              (this.latestValues = t),
              (this.root = i ? i.root || i : this),
              (this.path = i ? [...i.path, i] : []),
              (this.parent = i),
              (this.depth = i ? i.depth + 1 : 0));
            for (let t = 0; t < this.path.length; t++) this.path[t].shouldResetTransform = !0;
            this.root === this && (this.nodes = new tg());
          }
          addEventListener(t, e) {
            return (
              this.eventHandlers.has(t) || this.eventHandlers.set(t, new tf.L()),
              this.eventHandlers.get(t).add(e)
            );
          }
          notifyListeners(t, ...e) {
            let i = this.eventHandlers.get(t);
            i && i.notify(...e);
          }
          hasListeners(t) {
            return this.eventHandlers.has(t);
          }
          mount(e, i = this.root.hasTreeAnimated) {
            if (this.instance) return;
            ((this.isSVG = e instanceof SVGElement && 'svg' !== e.tagName), (this.instance = e));
            let { layoutId: o, layout: r, visualElement: s } = this.options;
            if (
              (s && !s.current && s.mount(e),
              this.root.nodes.add(this),
              this.parent && this.parent.children.add(this),
              i && (r || o) && (this.isLayoutDirty = !0),
              t)
            ) {
              let i;
              let o = () => (this.root.updateBlockedByResize = !1);
              t(e, () => {
                ((this.root.updateBlockedByResize = !0),
                  i && i(),
                  (i = (function (t, e) {
                    let i = tu.X.now(),
                      o = ({ timestamp: e }) => {
                        let r = e - i;
                        r >= 250 && ((0, g.Pn)(o), t(r - 250));
                      };
                    return (g.Wi.read(o, !0), () => (0, g.Pn)(o));
                  })(o, 0)),
                  tt.hasAnimatedSinceResize && ((tt.hasAnimatedSinceResize = !1), this.nodes.forEach(t6)));
              });
            }
            (o && this.root.registerSharedNode(o, this),
              !1 !== this.options.animate &&
                s &&
                (o || r) &&
                this.addEventListener(
                  'didUpdate',
                  ({ delta: t, hasLayoutChanged: e, hasRelativeTargetChanged: i, layout: o }) => {
                    if (this.isTreeAnimationBlocked()) {
                      ((this.target = void 0), (this.relativeTarget = void 0));
                      return;
                    }
                    let r = this.options.transition || s.getDefaultTransition() || er,
                      { onLayoutAnimationStart: n, onLayoutAnimationComplete: a } = s.getProps(),
                      d = !this.targetLayout || !tW(this.targetLayout, o) || i,
                      h = !e && i;
                    if (
                      this.options.layoutRoot ||
                      (this.resumeFrom && this.resumeFrom.instance) ||
                      h ||
                      (e && (d || !this.currentAnimation))
                    ) {
                      (this.resumeFrom &&
                        ((this.resumingFrom = this.resumeFrom), (this.resumingFrom.resumingFrom = void 0)),
                        this.setAnimationOrigin(t, h));
                      let e = { ...(0, l.ev)(r, 'layout'), onPlay: n, onComplete: a };
                      ((s.shouldReduceMotion || this.options.layoutRoot) && ((e.delay = 0), (e.type = !1)),
                        this.startAnimation(e));
                    } else
                      (e || t6(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete());
                    this.targetLayout = o;
                  },
                ));
          }
          unmount() {
            (this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this));
            let t = this.getStack();
            (t && t.remove(this),
              this.parent && this.parent.children.delete(this),
              (this.instance = void 0),
              (0, g.Pn)(this.updateProjection));
          }
          blockUpdate() {
            this.updateManuallyBlocked = !0;
          }
          unblockUpdate() {
            this.updateManuallyBlocked = !1;
          }
          isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize;
          }
          isTreeAnimationBlocked() {
            return this.isAnimationBlocked || (this.parent && this.parent.isTreeAnimationBlocked()) || !1;
          }
          startUpdate() {
            !this.isUpdateBlocked() &&
              ((this.isUpdating = !0), this.nodes && this.nodes.forEach(t4), this.animationId++);
          }
          getTransformTemplate() {
            let { visualElement: t } = this.options;
            return t && t.getProps().transformTemplate;
          }
          willUpdate(t = !0) {
            if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
              this.options.onExitComplete && this.options.onExitComplete();
              return;
            }
            if (
              (window.MotionCancelOptimisedAnimation &&
                !this.hasCheckedOptimisedAppear &&
                (function t(e) {
                  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
                  let { visualElement: i } = e.options;
                  if (!i) return;
                  let o = (0, tc.s)(i);
                  if (window.MotionHasOptimisedAnimation(o, 'transform')) {
                    let { layout: t, layoutId: i } = e.options;
                    window.MotionCancelOptimisedAnimation(o, 'transform', g.Wi, !(t || i));
                  }
                  let { parent: r } = e;
                  r && !r.hasCheckedOptimisedAppear && t(r);
                })(this),
              this.root.isUpdating || this.root.startUpdate(),
              this.isLayoutDirty)
            )
              return;
            this.isLayoutDirty = !0;
            for (let t = 0; t < this.path.length; t++) {
              let e = this.path[t];
              ((e.shouldResetTransform = !0), e.updateScroll('snapshot'), e.options.layoutRoot && e.willUpdate(!1));
            }
            let { layoutId: e, layout: i } = this.options;
            if (void 0 === e && !i) return;
            let o = this.getTransformTemplate();
            ((this.prevTransformTemplateValue = o ? o(this.latestValues, '') : void 0),
              this.updateSnapshot(),
              t && this.notifyListeners('willUpdate'));
          }
          update() {
            if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
              (this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(t2));
              return;
            }
            (this.isUpdating || this.nodes.forEach(t8),
              (this.isUpdating = !1),
              this.nodes.forEach(t3),
              this.nodes.forEach(tK),
              this.nodes.forEach(tJ),
              this.clearAllSnapshots());
            let t = tu.X.now();
            ((g.frameData.delta = (0, A.u)(0, 1e3 / 60, t - g.frameData.timestamp)),
              (g.frameData.timestamp = t),
              (g.frameData.isProcessing = !0),
              g.yL.update.process(g.frameData),
              g.yL.preRender.process(g.frameData),
              g.yL.render.process(g.frameData),
              (g.frameData.isProcessing = !1));
          }
          didUpdate() {
            this.updateScheduled || ((this.updateScheduled = !0), ts.g.read(this.scheduleUpdate));
          }
          clearAllSnapshots() {
            (this.nodes.forEach(t5), this.sharedNodes.forEach(et));
          }
          scheduleUpdateProjection() {
            this.projectionUpdateScheduled ||
              ((this.projectionUpdateScheduled = !0), g.Wi.preRender(this.updateProjection, !1, !0));
          }
          scheduleCheckAfterUnmount() {
            g.Wi.postRender(() => {
              this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
            });
          }
          updateSnapshot() {
            !this.snapshot && this.instance && (this.snapshot = this.measure());
          }
          updateLayout() {
            if (
              !this.instance ||
              (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)
            )
              return;
            if (this.resumeFrom && !this.resumeFrom.instance)
              for (let t = 0; t < this.path.length; t++) this.path[t].updateScroll();
            let t = this.layout;
            ((this.layout = this.measure(!1)),
              (this.layoutCorrected = (0, V.dO)()),
              (this.isLayoutDirty = !1),
              (this.projectionDelta = void 0),
              this.notifyListeners('measure', this.layout.layoutBox));
            let { visualElement: e } = this.options;
            e && e.notify('LayoutMeasure', this.layout.layoutBox, t ? t.layoutBox : void 0);
          }
          updateScroll(t = 'measure') {
            let e = !!(this.options.layoutScroll && this.instance);
            if (
              (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === t && (e = !1),
              e)
            ) {
              let e = o(this.instance);
              this.scroll = {
                animationId: this.root.animationId,
                phase: t,
                isRoot: e,
                offset: i(this.instance),
                wasRoot: this.scroll ? this.scroll.isRoot : e,
              };
            }
          }
          resetTransform() {
            if (!r) return;
            let t = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
              e = this.projectionDelta && !tO(this.projectionDelta),
              i = this.getTransformTemplate(),
              o = i ? i(this.latestValues, '') : void 0,
              s = o !== this.prevTransformTemplateValue;
            t &&
              (e || (0, tG.ud)(this.latestValues) || s) &&
              (r(this.instance, o), (this.shouldResetTransform = !1), this.scheduleRender());
          }
          measure(t = !0) {
            var e;
            let i = this.measurePageBox(),
              o = this.removeElementScroll(i);
            return (
              t && (o = this.removeTransform(o)),
              ea((e = o).x),
              ea(e.y),
              { animationId: this.root.animationId, measuredBox: i, layoutBox: o, latestValues: {}, source: this.id }
            );
          }
          measurePageBox() {
            var t;
            let { visualElement: e } = this.options;
            if (!e) return (0, V.dO)();
            let i = e.measureViewportBox();
            if (!((null === (t = this.scroll) || void 0 === t ? void 0 : t.wasRoot) || this.path.some(ed))) {
              let { scroll: t } = this.root;
              t && ((0, tA.am)(i.x, t.offset.x), (0, tA.am)(i.y, t.offset.y));
            }
            return i;
          }
          removeElementScroll(t) {
            var e;
            let i = (0, V.dO)();
            if ((tS(i, t), null === (e = this.scroll) || void 0 === e ? void 0 : e.wasRoot)) return i;
            for (let e = 0; e < this.path.length; e++) {
              let o = this.path[e],
                { scroll: r, options: s } = o;
              o !== this.root &&
                r &&
                s.layoutScroll &&
                (r.wasRoot && tS(i, t), (0, tA.am)(i.x, r.offset.x), (0, tA.am)(i.y, r.offset.y));
            }
            return i;
          }
          applyTransform(t, e = !1) {
            let i = (0, V.dO)();
            tS(i, t);
            for (let t = 0; t < this.path.length; t++) {
              let o = this.path[t];
              (!e &&
                o.options.layoutScroll &&
                o.scroll &&
                o !== o.root &&
                (0, tA.D2)(i, { x: -o.scroll.offset.x, y: -o.scroll.offset.y }),
                (0, tG.ud)(o.latestValues) && (0, tA.D2)(i, o.latestValues));
            }
            return ((0, tG.ud)(this.latestValues) && (0, tA.D2)(i, this.latestValues), i);
          }
          removeTransform(t) {
            let e = (0, V.dO)();
            tS(e, t);
            for (let t = 0; t < this.path.length; t++) {
              let i = this.path[t];
              if (!i.instance || !(0, tG.ud)(i.latestValues)) continue;
              (0, tG.Lj)(i.latestValues) && i.updateSnapshot();
              let o = (0, V.dO)();
              (tS(o, i.measurePageBox()), tV(e, i.latestValues, i.snapshot ? i.snapshot.layoutBox : void 0, o));
            }
            return ((0, tG.ud)(this.latestValues) && tV(e, this.latestValues), e);
          }
          setTargetDelta(t) {
            ((this.targetDelta = t), this.root.scheduleUpdateProjection(), (this.isProjectionDirty = !0));
          }
          setOptions(t) {
            this.options = { ...this.options, ...t, crossfade: void 0 === t.crossfade || t.crossfade };
          }
          clearMeasurements() {
            ((this.scroll = void 0),
              (this.layout = void 0),
              (this.snapshot = void 0),
              (this.prevTransformTemplateValue = void 0),
              (this.targetDelta = void 0),
              (this.target = void 0),
              (this.isLayoutDirty = !1));
          }
          forceRelativeParentToResolveTarget() {
            this.relativeParent &&
              this.relativeParent.resolvedRelativeTargetAt !== g.frameData.timestamp &&
              this.relativeParent.resolveTargetDelta(!0);
          }
          resolveTargetDelta(t = !1) {
            var e, i, o, r;
            let s = this.getLead();
            (this.isProjectionDirty || (this.isProjectionDirty = s.isProjectionDirty),
              this.isTransformDirty || (this.isTransformDirty = s.isTransformDirty),
              this.isSharedProjectionDirty || (this.isSharedProjectionDirty = s.isSharedProjectionDirty));
            let n = !!this.resumingFrom || this !== s;
            if (
              !(
                t ||
                (n && this.isSharedProjectionDirty) ||
                this.isProjectionDirty ||
                (null === (e = this.parent) || void 0 === e ? void 0 : e.isProjectionDirty) ||
                this.attemptToResolveRelativeTarget ||
                this.root.updateBlockedByResize
              )
            )
              return;
            let { layout: a, layoutId: l } = this.options;
            if (this.layout && (a || l)) {
              if (
                ((this.resolvedRelativeTargetAt = g.frameData.timestamp), !this.targetDelta && !this.relativeTarget)
              ) {
                let t = this.getClosestProjectingParent();
                t && t.layout && 1 !== this.animationProgress
                  ? ((this.relativeParent = t),
                    this.forceRelativeParentToResolveTarget(),
                    (this.relativeTarget = (0, V.dO)()),
                    (this.relativeTargetOrigin = (0, V.dO)()),
                    R(this.relativeTargetOrigin, this.layout.layoutBox, t.layout.layoutBox),
                    tS(this.relativeTarget, this.relativeTargetOrigin))
                  : (this.relativeParent = this.relativeTarget = void 0);
              }
              if (this.relativeTarget || this.targetDelta) {
                if (
                  ((this.target || ((this.target = (0, V.dO)()), (this.targetWithTransforms = (0, V.dO)())),
                  this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target)
                    ? (this.forceRelativeParentToResolveTarget(),
                      (i = this.target),
                      (o = this.relativeTarget),
                      (r = this.relativeParent.target),
                      j(i.x, o.x, r.x),
                      j(i.y, o.y, r.y))
                    : this.targetDelta
                      ? (this.resumingFrom
                          ? (this.target = this.applyTransform(this.layout.layoutBox))
                          : tS(this.target, this.layout.layoutBox),
                        (0, tA.o2)(this.target, this.targetDelta))
                      : tS(this.target, this.layout.layoutBox),
                  this.attemptToResolveRelativeTarget)
                ) {
                  this.attemptToResolveRelativeTarget = !1;
                  let t = this.getClosestProjectingParent();
                  t &&
                  !!t.resumingFrom == !!this.resumingFrom &&
                  !t.options.layoutScroll &&
                  t.target &&
                  1 !== this.animationProgress
                    ? ((this.relativeParent = t),
                      this.forceRelativeParentToResolveTarget(),
                      (this.relativeTarget = (0, V.dO)()),
                      (this.relativeTargetOrigin = (0, V.dO)()),
                      R(this.relativeTargetOrigin, this.target, t.target),
                      tS(this.relativeTarget, this.relativeTargetOrigin))
                    : (this.relativeParent = this.relativeTarget = void 0);
                }
                tH && tY.resolvedTargetDeltas++;
              }
            }
          }
          getClosestProjectingParent() {
            return !this.parent || (0, tG.Lj)(this.parent.latestValues) || (0, tG.D_)(this.parent.latestValues)
              ? void 0
              : this.parent.isProjecting()
                ? this.parent
                : this.parent.getClosestProjectingParent();
          }
          isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
          }
          calcProjection() {
            var t;
            let e = this.getLead(),
              i = !!this.resumingFrom || this !== e,
              o = !0;
            if (
              ((this.isProjectionDirty ||
                (null === (t = this.parent) || void 0 === t ? void 0 : t.isProjectionDirty)) &&
                (o = !1),
              i && (this.isSharedProjectionDirty || this.isTransformDirty) && (o = !1),
              this.resolvedRelativeTargetAt === g.frameData.timestamp && (o = !1),
              o)
            )
              return;
            let { layout: r, layoutId: s } = this.options;
            if (
              ((this.isTreeAnimating = !!(
                (this.parent && this.parent.isTreeAnimating) ||
                this.currentAnimation ||
                this.pendingAnimation
              )),
              this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
              !this.layout || !(r || s))
            )
              return;
            tS(this.layoutCorrected, this.layout.layoutBox);
            let n = this.treeScale.x,
              a = this.treeScale.y;
            ((0, tA.YY)(this.layoutCorrected, this.treeScale, this.path, i),
              e.layout &&
                !e.target &&
                (1 !== this.treeScale.x || 1 !== this.treeScale.y) &&
                ((e.target = e.layout.layoutBox), (e.targetWithTransforms = (0, V.dO)())));
            let { target: l } = e;
            if (!l) {
              this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
              return;
            }
            (this.projectionDelta && this.prevProjectionDelta
              ? (tR(this.prevProjectionDelta.x, this.projectionDelta.x),
                tR(this.prevProjectionDelta.y, this.projectionDelta.y))
              : this.createProjectionDeltas(),
              E(this.projectionDelta, this.layoutCorrected, l, this.latestValues),
              (this.treeScale.x === n &&
                this.treeScale.y === a &&
                tN(this.projectionDelta.x, this.prevProjectionDelta.x) &&
                tN(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
                ((this.hasProjected = !0), this.scheduleRender(), this.notifyListeners('projectionUpdate', l)),
              tH && tY.recalculatedProjection++);
          }
          hide() {
            this.isVisible = !1;
          }
          show() {
            this.isVisible = !0;
          }
          scheduleRender(t = !0) {
            var e;
            if ((null === (e = this.options.visualElement) || void 0 === e || e.scheduleRender(), t)) {
              let t = this.getStack();
              t && t.scheduleRender();
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
          }
          createProjectionDeltas() {
            ((this.prevProjectionDelta = (0, V.wc)()),
              (this.projectionDelta = (0, V.wc)()),
              (this.projectionDeltaWithTransform = (0, V.wc)()));
          }
          setAnimationOrigin(t, e = !1) {
            let i;
            let o = this.snapshot,
              r = o ? o.latestValues : {},
              s = { ...this.latestValues },
              n = (0, V.wc)();
            ((this.relativeParent && this.relativeParent.options.layoutRoot) ||
              (this.relativeTarget = this.relativeTargetOrigin = void 0),
              (this.attemptToResolveRelativeTarget = !e));
            let a = (0, V.dO)(),
              l = (o ? o.source : void 0) !== (this.layout ? this.layout.source : void 0),
              d = this.getStack(),
              h = !d || d.members.length <= 1,
              c = !!(l && !h && !0 === this.options.crossfade && !this.path.some(eo));
            ((this.animationProgress = 0),
              (this.mixTargetDelta = (e) => {
                let o = e / 1e3;
                if (
                  (ee(n.x, t.x, o),
                  ee(n.y, t.y, o),
                  this.setTargetDelta(n),
                  this.relativeTarget &&
                    this.relativeTargetOrigin &&
                    this.layout &&
                    this.relativeParent &&
                    this.relativeParent.layout)
                ) {
                  var d, u, m, p;
                  (R(a, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                    (m = this.relativeTarget),
                    (p = this.relativeTargetOrigin),
                    ei(m.x, p.x, a.x, o),
                    ei(m.y, p.y, a.y, o),
                    i &&
                      ((d = this.relativeTarget), (u = i), tU(d.x, u.x) && tU(d.y, u.y)) &&
                      (this.isProjectionDirty = !1),
                    i || (i = (0, V.dO)()),
                    tS(i, this.relativeTarget));
                }
                (l &&
                  ((this.animationValues = s),
                  (function (t, e, i, o, r, s) {
                    r
                      ? ((t.opacity = (0, P.t)(0, void 0 !== i.opacity ? i.opacity : 1, tD(o))),
                        (t.opacityExit = (0, P.t)(void 0 !== e.opacity ? e.opacity : 1, 0, tT(o))))
                      : s &&
                        (t.opacity = (0, P.t)(
                          void 0 !== e.opacity ? e.opacity : 1,
                          void 0 !== i.opacity ? i.opacity : 1,
                          o,
                        ));
                    for (let r = 0; r < tb; r++) {
                      let s = `border${tx[r]}Radius`,
                        n = tP(e, s),
                        a = tP(i, s);
                      (void 0 !== n || void 0 !== a) &&
                        (n || (n = 0),
                        a || (a = 0),
                        0 === n || 0 === a || tk(n) === tk(a)
                          ? ((t[s] = Math.max((0, P.t)(tw(n), tw(a), o), 0)),
                            (F.aQ.test(a) || F.aQ.test(n)) && (t[s] += '%'))
                          : (t[s] = a));
                    }
                    (e.rotate || i.rotate) && (t.rotate = (0, P.t)(e.rotate || 0, i.rotate || 0, o));
                  })(s, r, this.latestValues, o, c, h)),
                  this.root.scheduleUpdateProjection(),
                  this.scheduleRender(),
                  (this.animationProgress = o));
              }),
              this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
          }
          startAnimation(t) {
            (this.notifyListeners('animationStart'),
              this.currentAnimation && this.currentAnimation.stop(),
              this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(),
              this.pendingAnimation && ((0, g.Pn)(this.pendingAnimation), (this.pendingAnimation = void 0)),
              (this.pendingAnimation = g.Wi.update(() => {
                ((tt.hasAnimatedSinceResize = !0),
                  (this.currentAnimation = (function (t, e, i) {
                    let o = (0, th.i)(0) ? 0 : (0, td.BX)(0);
                    return (o.start((0, W.v)('', o, 1e3, i)), o.animation);
                  })(0, 0, {
                    ...t,
                    onUpdate: (e) => {
                      (this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e));
                    },
                    onComplete: () => {
                      (t.onComplete && t.onComplete(), this.completeAnimation());
                    },
                  })),
                  this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                  (this.pendingAnimation = void 0));
              })));
          }
          completeAnimation() {
            this.resumingFrom &&
              ((this.resumingFrom.currentAnimation = void 0), (this.resumingFrom.preserveOpacity = void 0));
            let t = this.getStack();
            (t && t.exitAnimationComplete(),
              (this.resumingFrom = this.currentAnimation = this.animationValues = void 0),
              this.notifyListeners('animationComplete'));
          }
          finishAnimation() {
            (this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()),
              this.completeAnimation());
          }
          applyTransformsToTarget() {
            let t = this.getLead(),
              { targetWithTransforms: e, target: i, layout: o, latestValues: r } = t;
            if (e && i && o) {
              if (
                this !== t &&
                this.layout &&
                o &&
                el(this.options.animationType, this.layout.layoutBox, o.layoutBox)
              ) {
                i = this.target || (0, V.dO)();
                let e = D(this.layout.layoutBox.x);
                ((i.x.min = t.target.x.min), (i.x.max = i.x.min + e));
                let o = D(this.layout.layoutBox.y);
                ((i.y.min = t.target.y.min), (i.y.max = i.y.min + o));
              }
              (tS(e, i), (0, tA.D2)(e, r), E(this.projectionDeltaWithTransform, this.layoutCorrected, e, r));
            }
          }
          registerSharedNode(t, e) {
            (this.sharedNodes.has(t) || this.sharedNodes.set(t, new t$()), this.sharedNodes.get(t).add(e));
            let i = e.options.initialPromotionConfig;
            e.promote({
              transition: i ? i.transition : void 0,
              preserveFollowOpacity: i && i.shouldPreserveFollowOpacity ? i.shouldPreserveFollowOpacity(e) : void 0,
            });
          }
          isLead() {
            let t = this.getStack();
            return !t || t.lead === this;
          }
          getLead() {
            var t;
            let { layoutId: e } = this.options;
            return (e && (null === (t = this.getStack()) || void 0 === t ? void 0 : t.lead)) || this;
          }
          getPrevLead() {
            var t;
            let { layoutId: e } = this.options;
            return e ? (null === (t = this.getStack()) || void 0 === t ? void 0 : t.prevLead) : void 0;
          }
          getStack() {
            let { layoutId: t } = this.options;
            if (t) return this.root.sharedNodes.get(t);
          }
          promote({ needsReset: t, transition: e, preserveFollowOpacity: i } = {}) {
            let o = this.getStack();
            (o && o.promote(this, i),
              t && ((this.projectionDelta = void 0), (this.needsReset = !0)),
              e && this.setOptions({ transition: e }));
          }
          relegate() {
            let t = this.getStack();
            return !!t && t.relegate(this);
          }
          resetSkewAndRotation() {
            let { visualElement: t } = this.options;
            if (!t) return;
            let e = !1,
              { latestValues: i } = t;
            if (((i.z || i.rotate || i.rotateX || i.rotateY || i.rotateZ || i.skewX || i.skewY) && (e = !0), !e))
              return;
            let o = {};
            i.z && tQ('z', t, o, this.animationValues);
            for (let e = 0; e < tX.length; e++)
              (tQ(`rotate${tX[e]}`, t, o, this.animationValues), tQ(`skew${tX[e]}`, t, o, this.animationValues));
            for (let e in (t.render(), o))
              (t.setStaticValue(e, o[e]), this.animationValues && (this.animationValues[e] = o[e]));
            t.scheduleRender();
          }
          getProjectionStyles(t) {
            var e, i;
            if (!this.instance || this.isSVG) return;
            if (!this.isVisible) return tZ;
            let o = { visibility: '' },
              r = this.getTransformTemplate();
            if (this.needsReset)
              return (
                (this.needsReset = !1),
                (o.opacity = ''),
                (o.pointerEvents = (0, tv.b)(null == t ? void 0 : t.pointerEvents) || ''),
                (o.transform = r ? r(this.latestValues, '') : 'none'),
                o
              );
            let s = this.getLead();
            if (!this.projectionDelta || !this.layout || !s.target) {
              let e = {};
              return (
                this.options.layoutId &&
                  ((e.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1),
                  (e.pointerEvents = (0, tv.b)(null == t ? void 0 : t.pointerEvents) || '')),
                this.hasProjected &&
                  !(0, tG.ud)(this.latestValues) &&
                  ((e.transform = r ? r({}, '') : 'none'), (this.hasProjected = !1)),
                e
              );
            }
            let n = s.animationValues || s.latestValues;
            (this.applyTransformsToTarget(),
              (o.transform = (function (t, e, i) {
                let o = '',
                  r = t.x.translate / e.x,
                  s = t.y.translate / e.y,
                  n = (null == i ? void 0 : i.z) || 0;
                if (
                  ((r || s || n) && (o = `translate3d(${r}px, ${s}px, ${n}px) `),
                  (1 !== e.x || 1 !== e.y) && (o += `scale(${1 / e.x}, ${1 / e.y}) `),
                  i)
                ) {
                  let { transformPerspective: t, rotate: e, rotateX: r, rotateY: s, skewX: n, skewY: a } = i;
                  (t && (o = `perspective(${t}px) ${o}`),
                    e && (o += `rotate(${e}deg) `),
                    r && (o += `rotateX(${r}deg) `),
                    s && (o += `rotateY(${s}deg) `),
                    n && (o += `skewX(${n}deg) `),
                    a && (o += `skewY(${a}deg) `));
                }
                let a = t.x.scale * e.x,
                  l = t.y.scale * e.y;
                return ((1 !== a || 1 !== l) && (o += `scale(${a}, ${l})`), o || 'none');
              })(this.projectionDeltaWithTransform, this.treeScale, n)),
              r && (o.transform = r(n, o.transform)));
            let { x: a, y: l } = this.projectionDelta;
            for (let t in ((o.transformOrigin = `${100 * a.origin}% ${100 * l.origin}% 0`),
            s.animationValues
              ? (o.opacity =
                  s === this
                    ? null !== (i = null !== (e = n.opacity) && void 0 !== e ? e : this.latestValues.opacity) &&
                      void 0 !== i
                      ? i
                      : 1
                    : this.preserveOpacity
                      ? this.latestValues.opacity
                      : n.opacityExit)
              : (o.opacity =
                  s === this ? (void 0 !== n.opacity ? n.opacity : '') : void 0 !== n.opacityExit ? n.opacityExit : 0),
            tr.P)) {
              if (void 0 === n[t]) continue;
              let { correct: e, applyTo: i } = tr.P[t],
                r = 'none' === o.transform ? n[t] : e(n[t], s);
              if (i) {
                let t = i.length;
                for (let e = 0; e < t; e++) o[i[e]] = r;
              } else o[t] = r;
            }
            return (
              this.options.layoutId &&
                (o.pointerEvents = s === this ? (0, tv.b)(null == t ? void 0 : t.pointerEvents) || '' : 'none'),
              o
            );
          }
          clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0;
          }
          resetTree() {
            (this.root.nodes.forEach((t) => {
              var e;
              return null === (e = t.currentAnimation) || void 0 === e ? void 0 : e.stop();
            }),
              this.root.nodes.forEach(t2),
              this.root.sharedNodes.clear());
          }
        };
      }
      function tK(t) {
        t.updateLayout();
      }
      function tJ(t) {
        var e;
        let i = (null === (e = t.resumeFrom) || void 0 === e ? void 0 : e.snapshot) || t.snapshot;
        if (t.isLead() && t.layout && i && t.hasListeners('didUpdate')) {
          let { layoutBox: e, measuredBox: o } = t.layout,
            { animationType: r } = t.options,
            s = i.source !== t.layout.source;
          'size' === r
            ? C((t) => {
                let o = s ? i.measuredBox[t] : i.layoutBox[t],
                  r = D(o);
                ((o.min = e[t].min), (o.max = o.min + r));
              })
            : el(r, i.layoutBox, e) &&
              C((o) => {
                let r = s ? i.measuredBox[o] : i.layoutBox[o],
                  n = D(e[o]);
                ((r.max = r.min + n),
                  t.relativeTarget &&
                    !t.currentAnimation &&
                    ((t.isProjectionDirty = !0), (t.relativeTarget[o].max = t.relativeTarget[o].min + n)));
              });
          let n = (0, V.wc)();
          E(n, e, i.layoutBox);
          let a = (0, V.wc)();
          s ? E(a, t.applyTransform(o, !0), i.measuredBox) : E(a, e, i.layoutBox);
          let l = !tO(n),
            d = !1;
          if (!t.resumeFrom) {
            let o = t.getClosestProjectingParent();
            if (o && !o.resumeFrom) {
              let { snapshot: r, layout: s } = o;
              if (r && s) {
                let n = (0, V.dO)();
                R(n, i.layoutBox, r.layoutBox);
                let a = (0, V.dO)();
                (R(a, e, s.layoutBox),
                  tW(n, a) || (d = !0),
                  o.options.layoutRoot &&
                    ((t.relativeTarget = a), (t.relativeTargetOrigin = n), (t.relativeParent = o)));
              }
            }
          }
          t.notifyListeners('didUpdate', {
            layout: e,
            snapshot: i,
            delta: a,
            layoutDelta: n,
            hasLayoutChanged: l,
            hasRelativeTargetChanged: d,
          });
        } else if (t.isLead()) {
          let { onExitComplete: e } = t.options;
          e && e();
        }
        t.options.transition = void 0;
      }
      function t0(t) {
        (tH && tY.totalNodes++,
          t.parent &&
            (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty),
            t.isSharedProjectionDirty ||
              (t.isSharedProjectionDirty = !!(
                t.isProjectionDirty ||
                t.parent.isProjectionDirty ||
                t.parent.isSharedProjectionDirty
              )),
            t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty)));
      }
      function t1(t) {
        t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
      }
      function t5(t) {
        t.clearSnapshot();
      }
      function t2(t) {
        t.clearMeasurements();
      }
      function t8(t) {
        t.isLayoutDirty = !1;
      }
      function t3(t) {
        let { visualElement: e } = t.options;
        (e && e.getProps().onBeforeLayoutMeasure && e.notify('BeforeLayoutMeasure'), t.resetTransform());
      }
      function t6(t) {
        (t.finishAnimation(), (t.targetDelta = t.relativeTarget = t.target = void 0), (t.isProjectionDirty = !0));
      }
      function t7(t) {
        t.resolveTargetDelta();
      }
      function t9(t) {
        t.calcProjection();
      }
      function t4(t) {
        t.resetSkewAndRotation();
      }
      function et(t) {
        t.removeLeadSnapshot();
      }
      function ee(t, e, i) {
        ((t.translate = (0, P.t)(e.translate, 0, i)),
          (t.scale = (0, P.t)(e.scale, 1, i)),
          (t.origin = e.origin),
          (t.originPoint = e.originPoint));
      }
      function ei(t, e, i, o) {
        ((t.min = (0, P.t)(e.min, i.min, o)), (t.max = (0, P.t)(e.max, i.max, o)));
      }
      function eo(t) {
        return t.animationValues && void 0 !== t.animationValues.opacityExit;
      }
      let er = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
        es = (t) =>
          'undefined' != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t),
        en = es('applewebkit/') && !es('chrome/') ? Math.round : n.Z;
      function ea(t) {
        ((t.min = en(t.min)), (t.max = en(t.max)));
      }
      function el(t, e, i) {
        return 'position' === t || ('preserve-aspect' === t && !(0.2 >= Math.abs(tI(e) - tI(i))));
      }
      function ed(t) {
        var e;
        return t !== t.root && (null === (e = t.scroll) || void 0 === e ? void 0 : e.wasRoot);
      }
      let eh = tq({
          attachResizeListener: (t, e) => (0, h.E)(t, 'resize', e),
          measureScroll: () => ({
            x: document.documentElement.scrollLeft || document.body.scrollLeft,
            y: document.documentElement.scrollTop || document.body.scrollTop,
          }),
          checkIsScrollRoot: () => !0,
        }),
        ec = { current: void 0 },
        eu = tq({
          measureScroll: (t) => ({ x: t.scrollLeft, y: t.scrollTop }),
          defaultParent: () => {
            if (!ec.current) {
              let t = new eh({});
              (t.mount(window), t.setOptions({ layoutScroll: !0 }), (ec.current = t));
            }
            return ec.current;
          },
          resetTransform: (t, e) => {
            t.style.transform = void 0 !== e ? e : 'none';
          },
          checkIsScrollRoot: (t) => 'fixed' === window.getComputedStyle(t).position,
        });
      var em = i(40874),
        ep = i(67611),
        eg = i(33302);
      let ef = (0, ep.x)(
          {
            ...r.s,
            ...em.E,
            pan: { Feature: Z },
            drag: { Feature: H, ProjectionNode: eu, MeasureLayout: ta },
            layout: { ProjectionNode: eu, MeasureLayout: ta },
          },
          eg.b,
        ),
        ev = (0, o.c)(ef);
    },
    96164: function (t, e, i) {
      i.d(e, {
        m6: function () {
          return tx;
        },
      });
      let o = (t, e) => {
          let i = Array(t.length + e.length);
          for (let e = 0; e < t.length; e++) i[e] = t[e];
          for (let o = 0; o < e.length; o++) i[t.length + o] = e[o];
          return i;
        },
        r = (t, e) => ({ classGroupId: t, validator: e }),
        s = (t = new Map(), e = null, i) => ({ nextPart: t, validators: e, classGroupId: i }),
        n = [],
        a = (t) => {
          let e = h(t),
            { conflictingClassGroups: i, conflictingClassGroupModifiers: r } = t;
          return {
            getClassGroupId: (t) => {
              if (t.startsWith('[') && t.endsWith(']')) return d(t);
              let i = t.split('-'),
                o = '' === i[0] && i.length > 1 ? 1 : 0;
              return l(i, o, e);
            },
            getConflictingClassGroupIds: (t, e) => {
              if (e) {
                let e = r[t],
                  s = i[t];
                return e ? (s ? o(s, e) : e) : s || n;
              }
              return i[t] || n;
            },
          };
        },
        l = (t, e, i) => {
          if (0 == t.length - e) return i.classGroupId;
          let o = t[e],
            r = i.nextPart.get(o);
          if (r) {
            let i = l(t, e + 1, r);
            if (i) return i;
          }
          let s = i.validators;
          if (null === s) return;
          let n = 0 === e ? t.join('-') : t.slice(e).join('-'),
            a = s.length;
          for (let t = 0; t < a; t++) {
            let e = s[t];
            if (e.validator(n)) return e.classGroupId;
          }
        },
        d = (t) =>
          -1 === t.slice(1, -1).indexOf(':')
            ? void 0
            : (() => {
                let e = t.slice(1, -1),
                  i = e.indexOf(':'),
                  o = e.slice(0, i);
                return o ? 'arbitrary..' + o : void 0;
              })(),
        h = (t) => {
          let { theme: e, classGroups: i } = t;
          return c(i, e);
        },
        c = (t, e) => {
          let i = s();
          for (let o in t) u(t[o], i, o, e);
          return i;
        },
        u = (t, e, i, o) => {
          let r = t.length;
          for (let s = 0; s < r; s++) m(t[s], e, i, o);
        },
        m = (t, e, i, o) => {
          if ('string' == typeof t) {
            p(t, e, i);
            return;
          }
          if ('function' == typeof t) {
            g(t, e, i, o);
            return;
          }
          f(t, e, i, o);
        },
        p = (t, e, i) => {
          ('' === t ? e : v(e, t)).classGroupId = i;
        },
        g = (t, e, i, o) => {
          if (y(t)) {
            u(t(o), e, i, o);
            return;
          }
          (null === e.validators && (e.validators = []), e.validators.push(r(i, t)));
        },
        f = (t, e, i, o) => {
          let r = Object.entries(t),
            s = r.length;
          for (let t = 0; t < s; t++) {
            let [s, n] = r[t];
            u(n, v(e, s), i, o);
          }
        },
        v = (t, e) => {
          let i = t,
            o = e.split('-'),
            r = o.length;
          for (let t = 0; t < r; t++) {
            let e = o[t],
              r = i.nextPart.get(e);
            (r || ((r = s()), i.nextPart.set(e, r)), (i = r));
          }
          return i;
        },
        y = (t) => 'isThemeGetter' in t && !0 === t.isThemeGetter,
        x = (t) => {
          if (t < 1) return { get: () => void 0, set: () => {} };
          let e = 0,
            i = Object.create(null),
            o = Object.create(null),
            r = (r, s) => {
              ((i[r] = s), ++e > t && ((e = 0), (o = i), (i = Object.create(null))));
            };
          return {
            get(t) {
              let e = i[t];
              return void 0 !== e ? e : void 0 !== (e = o[t]) ? (r(t, e), e) : void 0;
            },
            set(t, e) {
              t in i ? (i[t] = e) : r(t, e);
            },
          };
        },
        b = [],
        w = (t, e, i, o, r) => ({
          modifiers: t,
          hasImportantModifier: e,
          baseClassName: i,
          maybePostfixModifierPosition: o,
          isExternal: r,
        }),
        k = (t) => {
          let { prefix: e, experimentalParseClassName: i } = t,
            o = (t) => {
              let e;
              let i = [],
                o = 0,
                r = 0,
                s = 0,
                n = t.length;
              for (let a = 0; a < n; a++) {
                let n = t[a];
                if (0 === o && 0 === r) {
                  if (':' === n) {
                    (i.push(t.slice(s, a)), (s = a + 1));
                    continue;
                  }
                  if ('/' === n) {
                    e = a;
                    continue;
                  }
                }
                '[' === n ? o++ : ']' === n ? o-- : '(' === n ? r++ : ')' === n && r--;
              }
              let a = 0 === i.length ? t : t.slice(s),
                l = a,
                d = !1;
              return (
                a.endsWith('!') ? ((l = a.slice(0, -1)), (d = !0)) : a.startsWith('!') && ((l = a.slice(1)), (d = !0)),
                w(i, d, l, e && e > s ? e - s : void 0)
              );
            };
          if (e) {
            let t = e + ':',
              i = o;
            o = (e) => (e.startsWith(t) ? i(e.slice(t.length)) : w(b, !1, e, void 0, !0));
          }
          if (i) {
            let t = o;
            o = (e) => i({ className: e, parseClassName: t });
          }
          return o;
        },
        P = (t) => {
          let e = new Map();
          return (
            t.orderSensitiveModifiers.forEach((t, i) => {
              e.set(t, 1e6 + i);
            }),
            (t) => {
              let i = [],
                o = [];
              for (let r = 0; r < t.length; r++) {
                let s = t[r],
                  n = '[' === s[0],
                  a = e.has(s);
                n || a ? (o.length > 0 && (o.sort(), i.push(...o), (o = [])), i.push(s)) : o.push(s);
              }
              return (o.length > 0 && (o.sort(), i.push(...o)), i);
            }
          );
        },
        D = (t) => ({ cache: x(t.cacheSize), parseClassName: k(t), sortModifiers: P(t), ...a(t) }),
        T = /\s+/,
        E = (t, e) => {
          let { parseClassName: i, getClassGroupId: o, getConflictingClassGroupIds: r, sortModifiers: s } = e,
            n = [],
            a = t.trim().split(T),
            l = '';
          for (let t = a.length - 1; t >= 0; t -= 1) {
            let e = a[t],
              {
                isExternal: d,
                modifiers: h,
                hasImportantModifier: c,
                baseClassName: u,
                maybePostfixModifierPosition: m,
              } = i(e);
            if (d) {
              l = e + (l.length > 0 ? ' ' + l : l);
              continue;
            }
            let p = !!m,
              g = o(p ? u.substring(0, m) : u);
            if (!g) {
              if (!p || !(g = o(u))) {
                l = e + (l.length > 0 ? ' ' + l : l);
                continue;
              }
              p = !1;
            }
            let f = 0 === h.length ? '' : 1 === h.length ? h[0] : s(h).join(':'),
              v = c ? f + '!' : f,
              y = v + g;
            if (n.indexOf(y) > -1) continue;
            n.push(y);
            let x = r(g, p);
            for (let t = 0; t < x.length; ++t) {
              let e = x[t];
              n.push(v + e);
            }
            l = e + (l.length > 0 ? ' ' + l : l);
          }
          return l;
        },
        j = (...t) => {
          let e,
            i,
            o = 0,
            r = '';
          for (; o < t.length; ) (e = t[o++]) && (i = S(e)) && (r && (r += ' '), (r += i));
          return r;
        },
        S = (t) => {
          let e;
          if ('string' == typeof t) return t;
          let i = '';
          for (let o = 0; o < t.length; o++) t[o] && (e = S(t[o])) && (i && (i += ' '), (i += e));
          return i;
        },
        R = [],
        A = (t) => {
          let e = (e) => e[t] || R;
          return ((e.isThemeGetter = !0), e);
        },
        L = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
        B = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
        M = /^\d+\/\d+$/,
        z = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
        V =
          /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
        C = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
        O = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
        U = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
        F = (t) => M.test(t),
        W = (t) => !!t && !Number.isNaN(Number(t)),
        I = (t) => !!t && Number.isInteger(Number(t)),
        N = (t) => t.endsWith('%') && W(t.slice(0, -1)),
        $ = (t) => z.test(t),
        G = () => !0,
        Y = (t) => V.test(t) && !C.test(t),
        H = () => !1,
        X = (t) => O.test(t),
        Z = (t) => U.test(t),
        _ = (t) => !q(t) && !to(t),
        Q = (t) => th(t, tp, H),
        q = (t) => L.test(t),
        K = (t) => th(t, tg, Y),
        J = (t) => th(t, tf, W),
        tt = (t) => th(t, tu, H),
        te = (t) => th(t, tm, Z),
        ti = (t) => th(t, ty, X),
        to = (t) => B.test(t),
        tr = (t) => tc(t, tg),
        ts = (t) => tc(t, tv),
        tn = (t) => tc(t, tu),
        ta = (t) => tc(t, tp),
        tl = (t) => tc(t, tm),
        td = (t) => tc(t, ty, !0),
        th = (t, e, i) => {
          let o = L.exec(t);
          return !!o && (o[1] ? e(o[1]) : i(o[2]));
        },
        tc = (t, e, i = !1) => {
          let o = B.exec(t);
          return !!o && (o[1] ? e(o[1]) : i);
        },
        tu = (t) => 'position' === t || 'percentage' === t,
        tm = (t) => 'image' === t || 'url' === t,
        tp = (t) => 'length' === t || 'size' === t || 'bg-size' === t,
        tg = (t) => 'length' === t,
        tf = (t) => 'number' === t,
        tv = (t) => 'family-name' === t,
        ty = (t) => 'shadow' === t,
        tx = ((t, ...e) => {
          let i, o, r, s;
          let n = (t) => {
            let e = o(t);
            if (e) return e;
            let s = E(t, i);
            return (r(t, s), s);
          };
          return (
            (s = (a) => ((o = (i = D(e.reduce((t, e) => e(t), t()))).cache.get), (r = i.cache.set), (s = n), n(a))),
            (...t) => s(j(...t))
          );
        })(() => {
          let t = A('color'),
            e = A('font'),
            i = A('text'),
            o = A('font-weight'),
            r = A('tracking'),
            s = A('leading'),
            n = A('breakpoint'),
            a = A('container'),
            l = A('spacing'),
            d = A('radius'),
            h = A('shadow'),
            c = A('inset-shadow'),
            u = A('text-shadow'),
            m = A('drop-shadow'),
            p = A('blur'),
            g = A('perspective'),
            f = A('aspect'),
            v = A('ease'),
            y = A('animate'),
            x = () => ['auto', 'avoid', 'all', 'avoid-page', 'page', 'left', 'right', 'column'],
            b = () => [
              'center',
              'top',
              'bottom',
              'left',
              'right',
              'top-left',
              'left-top',
              'top-right',
              'right-top',
              'bottom-right',
              'right-bottom',
              'bottom-left',
              'left-bottom',
            ],
            w = () => [...b(), to, q],
            k = () => ['auto', 'hidden', 'clip', 'visible', 'scroll'],
            P = () => ['auto', 'contain', 'none'],
            D = () => [to, q, l],
            T = () => [F, 'full', 'auto', ...D()],
            E = () => [I, 'none', 'subgrid', to, q],
            j = () => ['auto', { span: ['full', I, to, q] }, I, to, q],
            S = () => [I, 'auto', to, q],
            R = () => ['auto', 'min', 'max', 'fr', to, q],
            L = () => [
              'start',
              'end',
              'center',
              'between',
              'around',
              'evenly',
              'stretch',
              'baseline',
              'center-safe',
              'end-safe',
            ],
            B = () => ['start', 'end', 'center', 'stretch', 'center-safe', 'end-safe'],
            M = () => ['auto', ...D()],
            z = () => [F, 'auto', 'full', 'dvw', 'dvh', 'lvw', 'lvh', 'svw', 'svh', 'min', 'max', 'fit', ...D()],
            V = () => [t, to, q],
            C = () => [...b(), tn, tt, { position: [to, q] }],
            O = () => ['no-repeat', { repeat: ['', 'x', 'y', 'space', 'round'] }],
            U = () => ['auto', 'cover', 'contain', ta, Q, { size: [to, q] }],
            Y = () => [N, tr, K],
            H = () => ['', 'none', 'full', d, to, q],
            X = () => ['', W, tr, K],
            Z = () => ['solid', 'dashed', 'dotted', 'double'],
            th = () => [
              'normal',
              'multiply',
              'screen',
              'overlay',
              'darken',
              'lighten',
              'color-dodge',
              'color-burn',
              'hard-light',
              'soft-light',
              'difference',
              'exclusion',
              'hue',
              'saturation',
              'color',
              'luminosity',
            ],
            tc = () => [W, N, tn, tt],
            tu = () => ['', 'none', p, to, q],
            tm = () => ['none', W, to, q],
            tp = () => ['none', W, to, q],
            tg = () => [W, to, q],
            tf = () => [F, 'full', ...D()];
          return {
            cacheSize: 500,
            theme: {
              animate: ['spin', 'ping', 'pulse', 'bounce'],
              aspect: ['video'],
              blur: [$],
              breakpoint: [$],
              color: [G],
              container: [$],
              'drop-shadow': [$],
              ease: ['in', 'out', 'in-out'],
              font: [_],
              'font-weight': [
                'thin',
                'extralight',
                'light',
                'normal',
                'medium',
                'semibold',
                'bold',
                'extrabold',
                'black',
              ],
              'inset-shadow': [$],
              leading: ['none', 'tight', 'snug', 'normal', 'relaxed', 'loose'],
              perspective: ['dramatic', 'near', 'normal', 'midrange', 'distant', 'none'],
              radius: [$],
              shadow: [$],
              spacing: ['px', W],
              text: [$],
              'text-shadow': [$],
              tracking: ['tighter', 'tight', 'normal', 'wide', 'wider', 'widest'],
            },
            classGroups: {
              aspect: [{ aspect: ['auto', 'square', F, q, to, f] }],
              container: ['container'],
              columns: [{ columns: [W, q, to, a] }],
              'break-after': [{ 'break-after': x() }],
              'break-before': [{ 'break-before': x() }],
              'break-inside': [{ 'break-inside': ['auto', 'avoid', 'avoid-page', 'avoid-column'] }],
              'box-decoration': [{ 'box-decoration': ['slice', 'clone'] }],
              box: [{ box: ['border', 'content'] }],
              display: [
                'block',
                'inline-block',
                'inline',
                'flex',
                'inline-flex',
                'table',
                'inline-table',
                'table-caption',
                'table-cell',
                'table-column',
                'table-column-group',
                'table-footer-group',
                'table-header-group',
                'table-row-group',
                'table-row',
                'flow-root',
                'grid',
                'inline-grid',
                'contents',
                'list-item',
                'hidden',
              ],
              sr: ['sr-only', 'not-sr-only'],
              float: [{ float: ['right', 'left', 'none', 'start', 'end'] }],
              clear: [{ clear: ['left', 'right', 'both', 'none', 'start', 'end'] }],
              isolation: ['isolate', 'isolation-auto'],
              'object-fit': [{ object: ['contain', 'cover', 'fill', 'none', 'scale-down'] }],
              'object-position': [{ object: w() }],
              overflow: [{ overflow: k() }],
              'overflow-x': [{ 'overflow-x': k() }],
              'overflow-y': [{ 'overflow-y': k() }],
              overscroll: [{ overscroll: P() }],
              'overscroll-x': [{ 'overscroll-x': P() }],
              'overscroll-y': [{ 'overscroll-y': P() }],
              position: ['static', 'fixed', 'absolute', 'relative', 'sticky'],
              inset: [{ inset: T() }],
              'inset-x': [{ 'inset-x': T() }],
              'inset-y': [{ 'inset-y': T() }],
              start: [{ start: T() }],
              end: [{ end: T() }],
              top: [{ top: T() }],
              right: [{ right: T() }],
              bottom: [{ bottom: T() }],
              left: [{ left: T() }],
              visibility: ['visible', 'invisible', 'collapse'],
              z: [{ z: [I, 'auto', to, q] }],
              basis: [{ basis: [F, 'full', 'auto', a, ...D()] }],
              'flex-direction': [{ flex: ['row', 'row-reverse', 'col', 'col-reverse'] }],
              'flex-wrap': [{ flex: ['nowrap', 'wrap', 'wrap-reverse'] }],
              flex: [{ flex: [W, F, 'auto', 'initial', 'none', q] }],
              grow: [{ grow: ['', W, to, q] }],
              shrink: [{ shrink: ['', W, to, q] }],
              order: [{ order: [I, 'first', 'last', 'none', to, q] }],
              'grid-cols': [{ 'grid-cols': E() }],
              'col-start-end': [{ col: j() }],
              'col-start': [{ 'col-start': S() }],
              'col-end': [{ 'col-end': S() }],
              'grid-rows': [{ 'grid-rows': E() }],
              'row-start-end': [{ row: j() }],
              'row-start': [{ 'row-start': S() }],
              'row-end': [{ 'row-end': S() }],
              'grid-flow': [{ 'grid-flow': ['row', 'col', 'dense', 'row-dense', 'col-dense'] }],
              'auto-cols': [{ 'auto-cols': R() }],
              'auto-rows': [{ 'auto-rows': R() }],
              gap: [{ gap: D() }],
              'gap-x': [{ 'gap-x': D() }],
              'gap-y': [{ 'gap-y': D() }],
              'justify-content': [{ justify: [...L(), 'normal'] }],
              'justify-items': [{ 'justify-items': [...B(), 'normal'] }],
              'justify-self': [{ 'justify-self': ['auto', ...B()] }],
              'align-content': [{ content: ['normal', ...L()] }],
              'align-items': [{ items: [...B(), { baseline: ['', 'last'] }] }],
              'align-self': [{ self: ['auto', ...B(), { baseline: ['', 'last'] }] }],
              'place-content': [{ 'place-content': L() }],
              'place-items': [{ 'place-items': [...B(), 'baseline'] }],
              'place-self': [{ 'place-self': ['auto', ...B()] }],
              p: [{ p: D() }],
              px: [{ px: D() }],
              py: [{ py: D() }],
              ps: [{ ps: D() }],
              pe: [{ pe: D() }],
              pt: [{ pt: D() }],
              pr: [{ pr: D() }],
              pb: [{ pb: D() }],
              pl: [{ pl: D() }],
              m: [{ m: M() }],
              mx: [{ mx: M() }],
              my: [{ my: M() }],
              ms: [{ ms: M() }],
              me: [{ me: M() }],
              mt: [{ mt: M() }],
              mr: [{ mr: M() }],
              mb: [{ mb: M() }],
              ml: [{ ml: M() }],
              'space-x': [{ 'space-x': D() }],
              'space-x-reverse': ['space-x-reverse'],
              'space-y': [{ 'space-y': D() }],
              'space-y-reverse': ['space-y-reverse'],
              size: [{ size: z() }],
              w: [{ w: [a, 'screen', ...z()] }],
              'min-w': [{ 'min-w': [a, 'screen', 'none', ...z()] }],
              'max-w': [{ 'max-w': [a, 'screen', 'none', 'prose', { screen: [n] }, ...z()] }],
              h: [{ h: ['screen', 'lh', ...z()] }],
              'min-h': [{ 'min-h': ['screen', 'lh', 'none', ...z()] }],
              'max-h': [{ 'max-h': ['screen', 'lh', ...z()] }],
              'font-size': [{ text: ['base', i, tr, K] }],
              'font-smoothing': ['antialiased', 'subpixel-antialiased'],
              'font-style': ['italic', 'not-italic'],
              'font-weight': [{ font: [o, to, J] }],
              'font-stretch': [
                {
                  'font-stretch': [
                    'ultra-condensed',
                    'extra-condensed',
                    'condensed',
                    'semi-condensed',
                    'normal',
                    'semi-expanded',
                    'expanded',
                    'extra-expanded',
                    'ultra-expanded',
                    N,
                    q,
                  ],
                },
              ],
              'font-family': [{ font: [ts, q, e] }],
              'fvn-normal': ['normal-nums'],
              'fvn-ordinal': ['ordinal'],
              'fvn-slashed-zero': ['slashed-zero'],
              'fvn-figure': ['lining-nums', 'oldstyle-nums'],
              'fvn-spacing': ['proportional-nums', 'tabular-nums'],
              'fvn-fraction': ['diagonal-fractions', 'stacked-fractions'],
              tracking: [{ tracking: [r, to, q] }],
              'line-clamp': [{ 'line-clamp': [W, 'none', to, J] }],
              leading: [{ leading: [s, ...D()] }],
              'list-image': [{ 'list-image': ['none', to, q] }],
              'list-style-position': [{ list: ['inside', 'outside'] }],
              'list-style-type': [{ list: ['disc', 'decimal', 'none', to, q] }],
              'text-alignment': [{ text: ['left', 'center', 'right', 'justify', 'start', 'end'] }],
              'placeholder-color': [{ placeholder: V() }],
              'text-color': [{ text: V() }],
              'text-decoration': ['underline', 'overline', 'line-through', 'no-underline'],
              'text-decoration-style': [{ decoration: [...Z(), 'wavy'] }],
              'text-decoration-thickness': [{ decoration: [W, 'from-font', 'auto', to, K] }],
              'text-decoration-color': [{ decoration: V() }],
              'underline-offset': [{ 'underline-offset': [W, 'auto', to, q] }],
              'text-transform': ['uppercase', 'lowercase', 'capitalize', 'normal-case'],
              'text-overflow': ['truncate', 'text-ellipsis', 'text-clip'],
              'text-wrap': [{ text: ['wrap', 'nowrap', 'balance', 'pretty'] }],
              indent: [{ indent: D() }],
              'vertical-align': [
                { align: ['baseline', 'top', 'middle', 'bottom', 'text-top', 'text-bottom', 'sub', 'super', to, q] },
              ],
              whitespace: [{ whitespace: ['normal', 'nowrap', 'pre', 'pre-line', 'pre-wrap', 'break-spaces'] }],
              break: [{ break: ['normal', 'words', 'all', 'keep'] }],
              wrap: [{ wrap: ['break-word', 'anywhere', 'normal'] }],
              hyphens: [{ hyphens: ['none', 'manual', 'auto'] }],
              content: [{ content: ['none', to, q] }],
              'bg-attachment': [{ bg: ['fixed', 'local', 'scroll'] }],
              'bg-clip': [{ 'bg-clip': ['border', 'padding', 'content', 'text'] }],
              'bg-origin': [{ 'bg-origin': ['border', 'padding', 'content'] }],
              'bg-position': [{ bg: C() }],
              'bg-repeat': [{ bg: O() }],
              'bg-size': [{ bg: U() }],
              'bg-image': [
                {
                  bg: [
                    'none',
                    {
                      linear: [{ to: ['t', 'tr', 'r', 'br', 'b', 'bl', 'l', 'tl'] }, I, to, q],
                      radial: ['', to, q],
                      conic: [I, to, q],
                    },
                    tl,
                    te,
                  ],
                },
              ],
              'bg-color': [{ bg: V() }],
              'gradient-from-pos': [{ from: Y() }],
              'gradient-via-pos': [{ via: Y() }],
              'gradient-to-pos': [{ to: Y() }],
              'gradient-from': [{ from: V() }],
              'gradient-via': [{ via: V() }],
              'gradient-to': [{ to: V() }],
              rounded: [{ rounded: H() }],
              'rounded-s': [{ 'rounded-s': H() }],
              'rounded-e': [{ 'rounded-e': H() }],
              'rounded-t': [{ 'rounded-t': H() }],
              'rounded-r': [{ 'rounded-r': H() }],
              'rounded-b': [{ 'rounded-b': H() }],
              'rounded-l': [{ 'rounded-l': H() }],
              'rounded-ss': [{ 'rounded-ss': H() }],
              'rounded-se': [{ 'rounded-se': H() }],
              'rounded-ee': [{ 'rounded-ee': H() }],
              'rounded-es': [{ 'rounded-es': H() }],
              'rounded-tl': [{ 'rounded-tl': H() }],
              'rounded-tr': [{ 'rounded-tr': H() }],
              'rounded-br': [{ 'rounded-br': H() }],
              'rounded-bl': [{ 'rounded-bl': H() }],
              'border-w': [{ border: X() }],
              'border-w-x': [{ 'border-x': X() }],
              'border-w-y': [{ 'border-y': X() }],
              'border-w-s': [{ 'border-s': X() }],
              'border-w-e': [{ 'border-e': X() }],
              'border-w-t': [{ 'border-t': X() }],
              'border-w-r': [{ 'border-r': X() }],
              'border-w-b': [{ 'border-b': X() }],
              'border-w-l': [{ 'border-l': X() }],
              'divide-x': [{ 'divide-x': X() }],
              'divide-x-reverse': ['divide-x-reverse'],
              'divide-y': [{ 'divide-y': X() }],
              'divide-y-reverse': ['divide-y-reverse'],
              'border-style': [{ border: [...Z(), 'hidden', 'none'] }],
              'divide-style': [{ divide: [...Z(), 'hidden', 'none'] }],
              'border-color': [{ border: V() }],
              'border-color-x': [{ 'border-x': V() }],
              'border-color-y': [{ 'border-y': V() }],
              'border-color-s': [{ 'border-s': V() }],
              'border-color-e': [{ 'border-e': V() }],
              'border-color-t': [{ 'border-t': V() }],
              'border-color-r': [{ 'border-r': V() }],
              'border-color-b': [{ 'border-b': V() }],
              'border-color-l': [{ 'border-l': V() }],
              'divide-color': [{ divide: V() }],
              'outline-style': [{ outline: [...Z(), 'none', 'hidden'] }],
              'outline-offset': [{ 'outline-offset': [W, to, q] }],
              'outline-w': [{ outline: ['', W, tr, K] }],
              'outline-color': [{ outline: V() }],
              shadow: [{ shadow: ['', 'none', h, td, ti] }],
              'shadow-color': [{ shadow: V() }],
              'inset-shadow': [{ 'inset-shadow': ['none', c, td, ti] }],
              'inset-shadow-color': [{ 'inset-shadow': V() }],
              'ring-w': [{ ring: X() }],
              'ring-w-inset': ['ring-inset'],
              'ring-color': [{ ring: V() }],
              'ring-offset-w': [{ 'ring-offset': [W, K] }],
              'ring-offset-color': [{ 'ring-offset': V() }],
              'inset-ring-w': [{ 'inset-ring': X() }],
              'inset-ring-color': [{ 'inset-ring': V() }],
              'text-shadow': [{ 'text-shadow': ['none', u, td, ti] }],
              'text-shadow-color': [{ 'text-shadow': V() }],
              opacity: [{ opacity: [W, to, q] }],
              'mix-blend': [{ 'mix-blend': [...th(), 'plus-darker', 'plus-lighter'] }],
              'bg-blend': [{ 'bg-blend': th() }],
              'mask-clip': [
                { 'mask-clip': ['border', 'padding', 'content', 'fill', 'stroke', 'view'] },
                'mask-no-clip',
              ],
              'mask-composite': [{ mask: ['add', 'subtract', 'intersect', 'exclude'] }],
              'mask-image-linear-pos': [{ 'mask-linear': [W] }],
              'mask-image-linear-from-pos': [{ 'mask-linear-from': tc() }],
              'mask-image-linear-to-pos': [{ 'mask-linear-to': tc() }],
              'mask-image-linear-from-color': [{ 'mask-linear-from': V() }],
              'mask-image-linear-to-color': [{ 'mask-linear-to': V() }],
              'mask-image-t-from-pos': [{ 'mask-t-from': tc() }],
              'mask-image-t-to-pos': [{ 'mask-t-to': tc() }],
              'mask-image-t-from-color': [{ 'mask-t-from': V() }],
              'mask-image-t-to-color': [{ 'mask-t-to': V() }],
              'mask-image-r-from-pos': [{ 'mask-r-from': tc() }],
              'mask-image-r-to-pos': [{ 'mask-r-to': tc() }],
              'mask-image-r-from-color': [{ 'mask-r-from': V() }],
              'mask-image-r-to-color': [{ 'mask-r-to': V() }],
              'mask-image-b-from-pos': [{ 'mask-b-from': tc() }],
              'mask-image-b-to-pos': [{ 'mask-b-to': tc() }],
              'mask-image-b-from-color': [{ 'mask-b-from': V() }],
              'mask-image-b-to-color': [{ 'mask-b-to': V() }],
              'mask-image-l-from-pos': [{ 'mask-l-from': tc() }],
              'mask-image-l-to-pos': [{ 'mask-l-to': tc() }],
              'mask-image-l-from-color': [{ 'mask-l-from': V() }],
              'mask-image-l-to-color': [{ 'mask-l-to': V() }],
              'mask-image-x-from-pos': [{ 'mask-x-from': tc() }],
              'mask-image-x-to-pos': [{ 'mask-x-to': tc() }],
              'mask-image-x-from-color': [{ 'mask-x-from': V() }],
              'mask-image-x-to-color': [{ 'mask-x-to': V() }],
              'mask-image-y-from-pos': [{ 'mask-y-from': tc() }],
              'mask-image-y-to-pos': [{ 'mask-y-to': tc() }],
              'mask-image-y-from-color': [{ 'mask-y-from': V() }],
              'mask-image-y-to-color': [{ 'mask-y-to': V() }],
              'mask-image-radial': [{ 'mask-radial': [to, q] }],
              'mask-image-radial-from-pos': [{ 'mask-radial-from': tc() }],
              'mask-image-radial-to-pos': [{ 'mask-radial-to': tc() }],
              'mask-image-radial-from-color': [{ 'mask-radial-from': V() }],
              'mask-image-radial-to-color': [{ 'mask-radial-to': V() }],
              'mask-image-radial-shape': [{ 'mask-radial': ['circle', 'ellipse'] }],
              'mask-image-radial-size': [
                { 'mask-radial': [{ closest: ['side', 'corner'], farthest: ['side', 'corner'] }] },
              ],
              'mask-image-radial-pos': [{ 'mask-radial-at': b() }],
              'mask-image-conic-pos': [{ 'mask-conic': [W] }],
              'mask-image-conic-from-pos': [{ 'mask-conic-from': tc() }],
              'mask-image-conic-to-pos': [{ 'mask-conic-to': tc() }],
              'mask-image-conic-from-color': [{ 'mask-conic-from': V() }],
              'mask-image-conic-to-color': [{ 'mask-conic-to': V() }],
              'mask-mode': [{ mask: ['alpha', 'luminance', 'match'] }],
              'mask-origin': [{ 'mask-origin': ['border', 'padding', 'content', 'fill', 'stroke', 'view'] }],
              'mask-position': [{ mask: C() }],
              'mask-repeat': [{ mask: O() }],
              'mask-size': [{ mask: U() }],
              'mask-type': [{ 'mask-type': ['alpha', 'luminance'] }],
              'mask-image': [{ mask: ['none', to, q] }],
              filter: [{ filter: ['', 'none', to, q] }],
              blur: [{ blur: tu() }],
              brightness: [{ brightness: [W, to, q] }],
              contrast: [{ contrast: [W, to, q] }],
              'drop-shadow': [{ 'drop-shadow': ['', 'none', m, td, ti] }],
              'drop-shadow-color': [{ 'drop-shadow': V() }],
              grayscale: [{ grayscale: ['', W, to, q] }],
              'hue-rotate': [{ 'hue-rotate': [W, to, q] }],
              invert: [{ invert: ['', W, to, q] }],
              saturate: [{ saturate: [W, to, q] }],
              sepia: [{ sepia: ['', W, to, q] }],
              'backdrop-filter': [{ 'backdrop-filter': ['', 'none', to, q] }],
              'backdrop-blur': [{ 'backdrop-blur': tu() }],
              'backdrop-brightness': [{ 'backdrop-brightness': [W, to, q] }],
              'backdrop-contrast': [{ 'backdrop-contrast': [W, to, q] }],
              'backdrop-grayscale': [{ 'backdrop-grayscale': ['', W, to, q] }],
              'backdrop-hue-rotate': [{ 'backdrop-hue-rotate': [W, to, q] }],
              'backdrop-invert': [{ 'backdrop-invert': ['', W, to, q] }],
              'backdrop-opacity': [{ 'backdrop-opacity': [W, to, q] }],
              'backdrop-saturate': [{ 'backdrop-saturate': [W, to, q] }],
              'backdrop-sepia': [{ 'backdrop-sepia': ['', W, to, q] }],
              'border-collapse': [{ border: ['collapse', 'separate'] }],
              'border-spacing': [{ 'border-spacing': D() }],
              'border-spacing-x': [{ 'border-spacing-x': D() }],
              'border-spacing-y': [{ 'border-spacing-y': D() }],
              'table-layout': [{ table: ['auto', 'fixed'] }],
              caption: [{ caption: ['top', 'bottom'] }],
              transition: [{ transition: ['', 'all', 'colors', 'opacity', 'shadow', 'transform', 'none', to, q] }],
              'transition-behavior': [{ transition: ['normal', 'discrete'] }],
              duration: [{ duration: [W, 'initial', to, q] }],
              ease: [{ ease: ['linear', 'initial', v, to, q] }],
              delay: [{ delay: [W, to, q] }],
              animate: [{ animate: ['none', y, to, q] }],
              backface: [{ backface: ['hidden', 'visible'] }],
              perspective: [{ perspective: [g, to, q] }],
              'perspective-origin': [{ 'perspective-origin': w() }],
              rotate: [{ rotate: tm() }],
              'rotate-x': [{ 'rotate-x': tm() }],
              'rotate-y': [{ 'rotate-y': tm() }],
              'rotate-z': [{ 'rotate-z': tm() }],
              scale: [{ scale: tp() }],
              'scale-x': [{ 'scale-x': tp() }],
              'scale-y': [{ 'scale-y': tp() }],
              'scale-z': [{ 'scale-z': tp() }],
              'scale-3d': ['scale-3d'],
              skew: [{ skew: tg() }],
              'skew-x': [{ 'skew-x': tg() }],
              'skew-y': [{ 'skew-y': tg() }],
              transform: [{ transform: [to, q, '', 'none', 'gpu', 'cpu'] }],
              'transform-origin': [{ origin: w() }],
              'transform-style': [{ transform: ['3d', 'flat'] }],
              translate: [{ translate: tf() }],
              'translate-x': [{ 'translate-x': tf() }],
              'translate-y': [{ 'translate-y': tf() }],
              'translate-z': [{ 'translate-z': tf() }],
              'translate-none': ['translate-none'],
              accent: [{ accent: V() }],
              appearance: [{ appearance: ['none', 'auto'] }],
              'caret-color': [{ caret: V() }],
              'color-scheme': [{ scheme: ['normal', 'dark', 'light', 'light-dark', 'only-dark', 'only-light'] }],
              cursor: [
                {
                  cursor: [
                    'auto',
                    'default',
                    'pointer',
                    'wait',
                    'text',
                    'move',
                    'help',
                    'not-allowed',
                    'none',
                    'context-menu',
                    'progress',
                    'cell',
                    'crosshair',
                    'vertical-text',
                    'alias',
                    'copy',
                    'no-drop',
                    'grab',
                    'grabbing',
                    'all-scroll',
                    'col-resize',
                    'row-resize',
                    'n-resize',
                    'e-resize',
                    's-resize',
                    'w-resize',
                    'ne-resize',
                    'nw-resize',
                    'se-resize',
                    'sw-resize',
                    'ew-resize',
                    'ns-resize',
                    'nesw-resize',
                    'nwse-resize',
                    'zoom-in',
                    'zoom-out',
                    to,
                    q,
                  ],
                },
              ],
              'field-sizing': [{ 'field-sizing': ['fixed', 'content'] }],
              'pointer-events': [{ 'pointer-events': ['auto', 'none'] }],
              resize: [{ resize: ['none', '', 'y', 'x'] }],
              'scroll-behavior': [{ scroll: ['auto', 'smooth'] }],
              'scroll-m': [{ 'scroll-m': D() }],
              'scroll-mx': [{ 'scroll-mx': D() }],
              'scroll-my': [{ 'scroll-my': D() }],
              'scroll-ms': [{ 'scroll-ms': D() }],
              'scroll-me': [{ 'scroll-me': D() }],
              'scroll-mt': [{ 'scroll-mt': D() }],
              'scroll-mr': [{ 'scroll-mr': D() }],
              'scroll-mb': [{ 'scroll-mb': D() }],
              'scroll-ml': [{ 'scroll-ml': D() }],
              'scroll-p': [{ 'scroll-p': D() }],
              'scroll-px': [{ 'scroll-px': D() }],
              'scroll-py': [{ 'scroll-py': D() }],
              'scroll-ps': [{ 'scroll-ps': D() }],
              'scroll-pe': [{ 'scroll-pe': D() }],
              'scroll-pt': [{ 'scroll-pt': D() }],
              'scroll-pr': [{ 'scroll-pr': D() }],
              'scroll-pb': [{ 'scroll-pb': D() }],
              'scroll-pl': [{ 'scroll-pl': D() }],
              'snap-align': [{ snap: ['start', 'end', 'center', 'align-none'] }],
              'snap-stop': [{ snap: ['normal', 'always'] }],
              'snap-type': [{ snap: ['none', 'x', 'y', 'both'] }],
              'snap-strictness': [{ snap: ['mandatory', 'proximity'] }],
              touch: [{ touch: ['auto', 'none', 'manipulation'] }],
              'touch-x': [{ 'touch-pan': ['x', 'left', 'right'] }],
              'touch-y': [{ 'touch-pan': ['y', 'up', 'down'] }],
              'touch-pz': ['touch-pinch-zoom'],
              select: [{ select: ['none', 'text', 'all', 'auto'] }],
              'will-change': [{ 'will-change': ['auto', 'scroll', 'contents', 'transform', to, q] }],
              fill: [{ fill: ['none', ...V()] }],
              'stroke-w': [{ stroke: [W, tr, K, J] }],
              stroke: [{ stroke: ['none', ...V()] }],
              'forced-color-adjust': [{ 'forced-color-adjust': ['auto', 'none'] }],
            },
            conflictingClassGroups: {
              overflow: ['overflow-x', 'overflow-y'],
              overscroll: ['overscroll-x', 'overscroll-y'],
              inset: ['inset-x', 'inset-y', 'start', 'end', 'top', 'right', 'bottom', 'left'],
              'inset-x': ['right', 'left'],
              'inset-y': ['top', 'bottom'],
              flex: ['basis', 'grow', 'shrink'],
              gap: ['gap-x', 'gap-y'],
              p: ['px', 'py', 'ps', 'pe', 'pt', 'pr', 'pb', 'pl'],
              px: ['pr', 'pl'],
              py: ['pt', 'pb'],
              m: ['mx', 'my', 'ms', 'me', 'mt', 'mr', 'mb', 'ml'],
              mx: ['mr', 'ml'],
              my: ['mt', 'mb'],
              size: ['w', 'h'],
              'font-size': ['leading'],
              'fvn-normal': ['fvn-ordinal', 'fvn-slashed-zero', 'fvn-figure', 'fvn-spacing', 'fvn-fraction'],
              'fvn-ordinal': ['fvn-normal'],
              'fvn-slashed-zero': ['fvn-normal'],
              'fvn-figure': ['fvn-normal'],
              'fvn-spacing': ['fvn-normal'],
              'fvn-fraction': ['fvn-normal'],
              'line-clamp': ['display', 'overflow'],
              rounded: [
                'rounded-s',
                'rounded-e',
                'rounded-t',
                'rounded-r',
                'rounded-b',
                'rounded-l',
                'rounded-ss',
                'rounded-se',
                'rounded-ee',
                'rounded-es',
                'rounded-tl',
                'rounded-tr',
                'rounded-br',
                'rounded-bl',
              ],
              'rounded-s': ['rounded-ss', 'rounded-es'],
              'rounded-e': ['rounded-se', 'rounded-ee'],
              'rounded-t': ['rounded-tl', 'rounded-tr'],
              'rounded-r': ['rounded-tr', 'rounded-br'],
              'rounded-b': ['rounded-br', 'rounded-bl'],
              'rounded-l': ['rounded-tl', 'rounded-bl'],
              'border-spacing': ['border-spacing-x', 'border-spacing-y'],
              'border-w': [
                'border-w-x',
                'border-w-y',
                'border-w-s',
                'border-w-e',
                'border-w-t',
                'border-w-r',
                'border-w-b',
                'border-w-l',
              ],
              'border-w-x': ['border-w-r', 'border-w-l'],
              'border-w-y': ['border-w-t', 'border-w-b'],
              'border-color': [
                'border-color-x',
                'border-color-y',
                'border-color-s',
                'border-color-e',
                'border-color-t',
                'border-color-r',
                'border-color-b',
                'border-color-l',
              ],
              'border-color-x': ['border-color-r', 'border-color-l'],
              'border-color-y': ['border-color-t', 'border-color-b'],
              translate: ['translate-x', 'translate-y', 'translate-none'],
              'translate-none': ['translate', 'translate-x', 'translate-y', 'translate-z'],
              'scroll-m': [
                'scroll-mx',
                'scroll-my',
                'scroll-ms',
                'scroll-me',
                'scroll-mt',
                'scroll-mr',
                'scroll-mb',
                'scroll-ml',
              ],
              'scroll-mx': ['scroll-mr', 'scroll-ml'],
              'scroll-my': ['scroll-mt', 'scroll-mb'],
              'scroll-p': [
                'scroll-px',
                'scroll-py',
                'scroll-ps',
                'scroll-pe',
                'scroll-pt',
                'scroll-pr',
                'scroll-pb',
                'scroll-pl',
              ],
              'scroll-px': ['scroll-pr', 'scroll-pl'],
              'scroll-py': ['scroll-pt', 'scroll-pb'],
              touch: ['touch-x', 'touch-y', 'touch-pz'],
              'touch-x': ['touch'],
              'touch-y': ['touch'],
              'touch-pz': ['touch'],
            },
            conflictingClassGroupModifiers: { 'font-size': ['leading'] },
            orderSensitiveModifiers: [
              '*',
              '**',
              'after',
              'backdrop',
              'before',
              'details-content',
              'file',
              'first-letter',
              'first-line',
              'marker',
              'placeholder',
              'selection',
            ],
          };
        });
    },
  },
]);
