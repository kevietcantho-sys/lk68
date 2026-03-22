'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3429],
  {
    42421: function (e, r, t) {
      t.d(r, {
        Z: function () {
          return a;
        },
      });
      let a = (0, t(78030).Z)('chevron-down', [['path', { d: 'm6 9 6 6 6-6', key: 'qrunsl' }]]);
    },
    91652: function (e, r, t) {
      t.d(r, {
        S: function () {
          return l;
        },
      });
      var a = t(82962),
        n = t(2354),
        o = t(57437),
        s = (e) => {
          let { getMenuTriggerProps: r } = (0, a.t)(),
            { children: t, ...s } = e;
          return (0, o.jsx)(n.b, { ...r(s), children: t });
        };
      s.displayName = 'NextUI.DropdownTrigger';
      var l = s;
    },
    44319: function (e, r, t) {
      t.d(r, {
        F: function () {
          return m;
        },
      });
      var a = t(82962),
        n = t(12094),
        o = t(75699),
        s = t(91051),
        l = t(75760),
        i = t(92481),
        d = (0, l.tv)({ base: ['w-full', 'p-1', 'min-w-[200px]'] });
      ((0, l.tv)({
        slots: {
          base: [
            'flex',
            'group',
            'gap-2',
            'items-center',
            'justify-between',
            'relative',
            'px-2',
            'py-1.5',
            'w-full',
            'h-full',
            'box-border',
            'rounded-small',
            'outline-none',
            'cursor-pointer',
            'tap-highlight-transparent',
            'data-[pressed=true]:opacity-70',
            ...i.Dh,
            'data-[focus-visible=true]:dark:ring-offset-background-content1',
          ],
          wrapper: 'w-full flex flex-col items-start justify-center',
          title: 'flex-1 text-small font-normal truncate',
          description: ['w-full', 'text-tiny', 'text-foreground-500', 'group-hover:text-current'],
          selectedIcon: ['text-inherit', 'w-3', 'h-3', 'flex-shrink-0'],
          shortcut: [
            'px-1',
            'py-0.5',
            'rounded',
            'font-sans',
            'text-foreground-500',
            'text-tiny',
            'border-small',
            'border-default-300',
            'group-hover:border-current',
          ],
        },
        variants: {
          variant: {
            solid: { base: '' },
            bordered: { base: 'border-medium border-transparent bg-transparent' },
            light: { base: 'bg-transparent' },
            faded: { base: 'border-small border-transparent hover:border-default data-[hover=true]:bg-default-100' },
            flat: { base: '' },
            shadow: { base: 'data-[hover=true]:shadow-lg' },
          },
          color: { default: {}, primary: {}, secondary: {}, success: {}, warning: {}, danger: {} },
          isDisabled: { true: { base: 'opacity-disabled pointer-events-none' } },
          disableAnimation: { true: {}, false: {} },
        },
        defaultVariants: { variant: 'solid', color: 'default' },
        compoundVariants: [
          {
            variant: 'solid',
            color: 'default',
            class: { base: 'data-[hover=true]:bg-default data-[hover=true]:text-default-foreground' },
          },
          {
            variant: 'solid',
            color: 'primary',
            class: { base: 'data-[hover=true]:bg-primary data-[hover=true]:text-primary-foreground' },
          },
          {
            variant: 'solid',
            color: 'secondary',
            class: { base: 'data-[hover=true]:bg-secondary data-[hover=true]:text-secondary-foreground' },
          },
          {
            variant: 'solid',
            color: 'success',
            class: { base: 'data-[hover=true]:bg-success data-[hover=true]:text-success-foreground' },
          },
          {
            variant: 'solid',
            color: 'warning',
            class: { base: 'data-[hover=true]:bg-warning data-[hover=true]:text-warning-foreground' },
          },
          {
            variant: 'solid',
            color: 'danger',
            class: { base: 'data-[hover=true]:bg-danger data-[hover=true]:text-danger-foreground' },
          },
          {
            variant: 'shadow',
            color: 'default',
            class: {
              base: 'data-[hover=true]:shadow-default/50 data-[hover=true]:bg-default data-[hover=true]:text-default-foreground',
            },
          },
          {
            variant: 'shadow',
            color: 'primary',
            class: {
              base: 'data-[hover=true]:shadow-primary/30 data-[hover=true]:bg-primary data-[hover=true]:text-primary-foreground',
            },
          },
          {
            variant: 'shadow',
            color: 'secondary',
            class: {
              base: 'data-[hover=true]:shadow-secondary/30 data-[hover=true]:bg-secondary data-[hover=true]:text-secondary-foreground',
            },
          },
          {
            variant: 'shadow',
            color: 'success',
            class: {
              base: 'data-[hover=true]:shadow-success/30 data-[hover=true]:bg-success data-[hover=true]:text-success-foreground',
            },
          },
          {
            variant: 'shadow',
            color: 'warning',
            class: {
              base: 'data-[hover=true]:shadow-warning/30 data-[hover=true]:bg-warning data-[hover=true]:text-warning-foreground',
            },
          },
          {
            variant: 'shadow',
            color: 'danger',
            class: {
              base: 'data-[hover=true]:shadow-danger/30 data-[hover=true]:bg-danger data-[hover=true]:text-danger-foreground',
            },
          },
          { variant: 'bordered', color: 'default', class: { base: 'data-[hover=true]:border-default' } },
          {
            variant: 'bordered',
            color: 'primary',
            class: { base: 'data-[hover=true]:border-primary data-[hover=true]:text-primary' },
          },
          {
            variant: 'bordered',
            color: 'secondary',
            class: { base: 'data-[hover=true]:border-secondary data-[hover=true]:text-secondary' },
          },
          {
            variant: 'bordered',
            color: 'success',
            class: { base: 'data-[hover=true]:border-success data-[hover=true]:text-success' },
          },
          {
            variant: 'bordered',
            color: 'warning',
            class: { base: 'data-[hover=true]:border-warning data-[hover=true]:text-warning' },
          },
          {
            variant: 'bordered',
            color: 'danger',
            class: { base: 'data-[hover=true]:border-danger data-[hover=true]:text-danger' },
          },
          {
            variant: 'flat',
            color: 'default',
            class: { base: 'data-[hover=true]:bg-default/40 data-[hover=true]:text-default-foreground' },
          },
          {
            variant: 'flat',
            color: 'primary',
            class: { base: 'data-[hover=true]:bg-primary/20 data-[hover=true]:text-primary' },
          },
          {
            variant: 'flat',
            color: 'secondary',
            class: { base: 'data-[hover=true]:bg-secondary/20 data-[hover=true]:text-secondary' },
          },
          {
            variant: 'flat',
            color: 'success',
            class: { base: 'data-[hover=true]:bg-success/20 data-[hover=true]:text-success ' },
          },
          {
            variant: 'flat',
            color: 'warning',
            class: { base: 'data-[hover=true]:bg-warning/20 data-[hover=true]:text-warning' },
          },
          {
            variant: 'flat',
            color: 'danger',
            class: { base: 'data-[hover=true]:bg-danger/20 data-[hover=true]:text-danger' },
          },
          { variant: 'faded', color: 'default', class: { base: 'data-[hover=true]:text-default-foreground' } },
          { variant: 'faded', color: 'primary', class: { base: 'data-[hover=true]:text-primary' } },
          { variant: 'faded', color: 'secondary', class: { base: 'data-[hover=true]:text-secondary' } },
          { variant: 'faded', color: 'success', class: { base: 'data-[hover=true]:text-success' } },
          { variant: 'faded', color: 'warning', class: { base: 'data-[hover=true]:text-warning' } },
          { variant: 'faded', color: 'danger', class: { base: 'data-[hover=true]:text-danger' } },
          { variant: 'light', color: 'default', class: { base: 'data-[hover=true]:text-default-500' } },
          { variant: 'light', color: 'primary', class: { base: 'data-[hover=true]:text-primary' } },
          { variant: 'light', color: 'secondary', class: { base: 'data-[hover=true]:text-secondary' } },
          { variant: 'light', color: 'success', class: { base: 'data-[hover=true]:text-success' } },
          { variant: 'light', color: 'warning', class: { base: 'data-[hover=true]:text-warning' } },
          { variant: 'light', color: 'danger', class: { base: 'data-[hover=true]:text-danger' } },
        ],
      }),
        (0, l.tv)({
          slots: {
            base: 'relative mb-2',
            heading: 'pl-1 text-tiny text-foreground-500',
            group: 'data-[has-title=true]:pt-1',
            divider: 'mt-2',
          },
        }),
        (0, l.tv)({ base: 'w-full flex flex-col gap-0.5 p-1' }));
      var u = t(65263),
        c = t(65262),
        p = t(22947),
        v = t(2265),
        h = t(277),
        f = (e, r) => {
          if (e) {
            let t = Array.isArray(e.children) ? e.children : [...((null == e ? void 0 : e.items) || [])];
            if (t && t.length)
              return (
                t.find((e) => {
                  if (e && e.key === r) return e;
                }) || {}
              );
          }
          return null;
        },
        g = (e, r, t) => {
          let a = t || f(e, r);
          return a && a.props && 'closeOnSelect' in a.props
            ? a.props.closeOnSelect
            : null == e
              ? void 0
              : e.closeOnSelect;
        },
        b = t(18832),
        y = t(57437),
        x = (e) => {
          let { children: r, ...t } = e,
            l = (function (e) {
              var r;
              let t = (0, n.w)(),
                {
                  as: a,
                  triggerRef: l,
                  isOpen: i,
                  defaultOpen: f,
                  onOpenChange: b,
                  isDisabled: y,
                  type: x = 'menu',
                  trigger: m = 'press',
                  placement: w = 'bottom',
                  closeOnSelect: k = !0,
                  shouldBlockScroll: P = !0,
                  classNames: j,
                  disableAnimation: K = null != (r = null == t ? void 0 : t.disableAnimation) && r,
                  onClose: C,
                  className: M,
                  ...N
                } = e,
                D = (0, v.useRef)(null),
                S = l || D,
                B = (0, v.useRef)(null),
                A = (0, v.useRef)(null),
                I = (0, o.W)({
                  trigger: m,
                  isOpen: i,
                  defaultOpen: f,
                  onOpenChange: (e) => {
                    (null == b || b(e), e || null == C || C());
                  },
                }),
                { menuTriggerProps: F, menuProps: E } = (0, s.u)({ type: x, trigger: m, isDisabled: y }, I, S),
                O = (0, v.useMemo)(() => d({ className: M }), [M]),
                U = (e) => {
                  (void 0 === e || e) && k && I.close();
                };
              return {
                Component: a || 'div',
                menuRef: B,
                menuProps: E,
                classNames: O,
                closeOnSelect: k,
                onClose: I.close,
                autoFocus: I.focusStrategy || !0,
                disableAnimation: K,
                getPopoverProps: function () {
                  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    r = (0, h.d)(N, e);
                  return {
                    state: I,
                    placement: w,
                    ref: A,
                    disableAnimation: K,
                    shouldBlockScroll: P,
                    scrollRef: B,
                    triggerRef: S,
                    ...r,
                    classNames: {
                      ...j,
                      ...e.classNames,
                      content: (0, u.W)(O, null == j ? void 0 : j.content, e.className),
                    },
                    shouldCloseOnInteractOutside: (null == r ? void 0 : r.shouldCloseOnInteractOutside)
                      ? r.shouldCloseOnInteractOutside
                      : (e) => (0, p.J)(e, D, I),
                  };
                },
                getMenuProps: function (e) {
                  let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                  return {
                    ref: (0, c.l)(r, B),
                    menuProps: E,
                    closeOnSelect: k,
                    ...(0, h.d)(e, {
                      onAction: (r, t) => {
                        U(g(e, r, t));
                      },
                      onClose: I.close,
                    }),
                  };
                },
                getMenuTriggerProps: function () {
                  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    { onPress: r, onPressStart: t, ...a } = F;
                  return (0, h.d)(a, { isDisabled: y }, e);
                },
              };
            })(t),
            [i, f] = v.Children.toArray(r);
          return (0, y.jsx)(a.K, {
            value: l,
            children: (0, y.jsxs)(b.j, { ...l.getPopoverProps(), children: [i, f] }),
          });
        };
      x.displayName = 'NextUI.Dropdown';
      var m = x;
    },
    98151: function (e, r, t) {
      t.d(r, {
        a: function () {
          return R;
        },
      });
      var a = t(82962),
        n = t(17976),
        o = t(27546),
        s = t(55971),
        l = t(57437);
      function i(e) {
        let { isSelected: r, disableAnimation: t, ...a } = e;
        return (0, l.jsx)('svg', {
          'aria-hidden': 'true',
          'data-selected': r,
          role: 'presentation',
          viewBox: '0 0 17 18',
          ...a,
          children: (0, l.jsx)('polyline', {
            fill: 'none',
            points: '1 9 7 14 15 4',
            stroke: 'currentColor',
            strokeDasharray: 22,
            strokeDashoffset: r ? 44 : 66,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            strokeWidth: 1.5,
            style: t ? {} : { transition: 'stroke-dashoffset 200ms ease' },
          }),
        });
      }
      var d = t(2265),
        u = t(28764),
        c = t(12094),
        p = t(13389),
        v = t(8819),
        h = t(2285),
        f = t(65263),
        g = t(53640),
        b = t(60357),
        y = t(277),
        x = t(33954);
      let m = new WeakMap();
      var w = t(46671),
        k = t(80612),
        P = t(87661),
        j = t(67756),
        K = t(83892),
        C = t(95729),
        M = t(98389),
        N = t(19747),
        D = t(59375),
        S = t(66669),
        B = t(75300),
        A = (e) => {
          let {
              Component: r,
              slots: t,
              classNames: a,
              rendered: n,
              shortcut: o,
              description: x,
              isSelectable: A,
              isSelected: I,
              isDisabled: F,
              selectedIcon: E,
              startContent: O,
              endContent: U,
              disableAnimation: T,
              hideSelectedIcon: L,
              getItemProps: W,
              getLabelProps: z,
              getDescriptionProps: H,
              getKeyboardShortcutProps: R,
              getSelectedIconProps: V,
            } = (function (e) {
              var r, t;
              let a = (0, c.w)(),
                [n, o] = (0, s.oe)(e, u.D9.variantKeys),
                {
                  as: l,
                  item: i,
                  state: x,
                  shortcut: A,
                  description: I,
                  startContent: F,
                  endContent: E,
                  isVirtualized: O,
                  selectedIcon: U,
                  className: T,
                  classNames: L,
                  onAction: W,
                  autoFocus: z,
                  onPress: H,
                  onPressStart: R,
                  onPressUp: V,
                  onPressEnd: G,
                  onPressChange: X,
                  onHoverStart: _,
                  onHoverChange: Z,
                  onHoverEnd: q,
                  hideSelectedIcon: Y = !1,
                  isReadOnly: J = !1,
                  closeOnSelect: Q,
                  onClose: $,
                  onClick: ee,
                  ...er
                } = n,
                et = null != (t = null != (r = e.disableAnimation) ? r : null == a ? void 0 : a.disableAnimation) && t,
                ea = (0, d.useRef)(null),
                en = l || ((null == er ? void 0 : er.href) ? 'a' : 'li'),
                eo = 'string' == typeof en,
                { rendered: es, key: el } = i,
                ei = x.disabledKeys.has(el) || e.isDisabled,
                ed = 'none' !== x.selectionManager.selectionMode,
                eu = (0, S.d)(),
                { isFocusVisible: ec, focusProps: ep } = (0, p.F)({ autoFocus: z });
              ee &&
                'function' == typeof ee &&
                (0, v.Z)(
                  'onClick is deprecated, please use onPress instead. See: https://github.com/nextui-org/nextui/issues/4292',
                  'MenuItem',
                );
              let {
                  isPressed: ev,
                  isFocused: eh,
                  isSelected: ef,
                  isDisabled: eg,
                  menuItemProps: eb,
                  labelProps: ey,
                  descriptionProps: ex,
                  keyboardShortcutProps: em,
                } = (function (e, r, t) {
                  var a, n;
                  let {
                      id: o,
                      key: s,
                      closeOnSelect: l,
                      isVirtualized: i,
                      'aria-haspopup': d,
                      onPressStart: u,
                      onPressUp: c,
                      onPress: p,
                      onPressChange: v,
                      onPressEnd: h,
                      onHoverStart: f,
                      onHoverChange: g,
                      onHoverEnd: x,
                      onKeyDown: S,
                      onKeyUp: B,
                      onFocus: A,
                      onFocusChange: I,
                      onBlur: F,
                      selectionManager: E = r.selectionManager,
                    } = e,
                    O = !!d,
                    U = O && 'true' === e['aria-expanded'],
                    T = null !== (a = e.isDisabled) && void 0 !== a ? a : E.isDisabled(s),
                    L = null !== (n = e.isSelected) && void 0 !== n ? n : E.isSelected(s),
                    W = m.get(r),
                    z = r.collection.getItem(s),
                    H = e.onClose || W.onClose,
                    R = (0, w.tv)(),
                    V = (r) => {
                      var t;
                      !O &&
                        ((null == z ? void 0 : null === (t = z.props) || void 0 === t ? void 0 : t.onAction)
                          ? z.props.onAction()
                          : e.onAction && e.onAction(s),
                        W.onAction && (0, W.onAction)(s),
                        r.target instanceof HTMLAnchorElement &&
                          z &&
                          R.open(r.target, r, z.props.href, z.props.routerOptions));
                    },
                    G = 'menuitem';
                  O ||
                    ('single' === E.selectionMode
                      ? (G = 'menuitemradio')
                      : 'multiple' !== E.selectionMode || (G = 'menuitemcheckbox'));
                  let X = (0, k.mp)(),
                    _ = (0, k.mp)(),
                    Z = (0, k.mp)(),
                    q = {
                      id: o,
                      'aria-disabled': T || void 0,
                      role: G,
                      'aria-label': e['aria-label'],
                      'aria-labelledby': X,
                      'aria-describedby': [_, Z].filter(Boolean).join(' ') || void 0,
                      'aria-controls': e['aria-controls'],
                      'aria-haspopup': d,
                      'aria-expanded': e['aria-expanded'],
                    };
                  ('none' === E.selectionMode || O || (q['aria-checked'] = L),
                    i &&
                      ((q['aria-posinset'] = null == z ? void 0 : z.index),
                      (q['aria-setsize'] = (0, P.i)(r.collection))));
                  let { itemProps: Y, isFocused: J } = (0, D.C)({
                      selectionManager: E,
                      key: s,
                      ref: t,
                      shouldSelectOnPressUp: !0,
                      allowsDifferentPressOrigin: !0,
                      linkBehavior: 'none',
                    }),
                    { pressProps: Q, isPressed: $ } = (0, j.r)({
                      onPressStart: (e) => {
                        ('keyboard' === e.pointerType && V(e), null == u || u(e));
                      },
                      onPress: p,
                      onPressUp: (e) => {
                        ('keyboard' !== e.pointerType &&
                          (V(e), !O && H && (null != l ? l : 'multiple' !== E.selectionMode || E.isLink(s)) && H()),
                          null == c || c(e));
                      },
                      onPressChange: v,
                      onPressEnd: h,
                      isDisabled: T,
                    }),
                    { hoverProps: ee } = (0, K.X)({
                      isDisabled: T,
                      onHoverStart(e) {
                        ((0, C.E)() || (U && 'dialog' === d) || (E.setFocused(!0), E.setFocusedKey(s)),
                          null == f || f(e));
                      },
                      onHoverChange: g,
                      onHoverEnd: x,
                    }),
                    { keyboardProps: er } = (0, M.v)({
                      onKeyDown: (e) => {
                        if (e.repeat) {
                          e.continuePropagation();
                          return;
                        }
                        switch (e.key) {
                          case ' ':
                            T || 'none' !== E.selectionMode || O || !1 === l || !H || H();
                            break;
                          case 'Enter':
                            T || !1 === l || O || !H || H();
                            break;
                          default:
                            (O || e.continuePropagation(), null == S || S(e));
                        }
                      },
                      onKeyUp: B,
                    }),
                    { focusProps: et } = (0, N.K)({ onBlur: F, onFocus: A, onFocusChange: I }),
                    ea = (0, b.z)(null == z ? void 0 : z.props);
                  delete ea.id;
                  let en = (0, w.eY)(null == z ? void 0 : z.props);
                  return {
                    menuItemProps: {
                      ...q,
                      ...(0, y.d)(ea, en, O ? { onFocus: Y.onFocus, 'data-key': Y['data-key'] } : Y, Q, ee, er, et),
                      tabIndex: null != Y.tabIndex && U ? -1 : Y.tabIndex,
                    },
                    labelProps: { id: X },
                    descriptionProps: { id: _ },
                    keyboardShortcutProps: { id: Z },
                    isFocused: J,
                    isSelected: L,
                    isPressed: $,
                    isDisabled: T,
                  };
                })(
                  {
                    key: el,
                    onClose: $,
                    isDisabled: ei,
                    onPress: (0, d.useCallback)(
                      (e) => {
                        (null == ee || ee(e), null == H || H(e));
                      },
                      [ee, H],
                    ),
                    onPressStart: R,
                    onPressUp: V,
                    onPressEnd: G,
                    onPressChange: X,
                    'aria-label': n['aria-label'],
                    closeOnSelect: Q,
                    isVirtualized: O,
                    onAction: W,
                  },
                  x,
                  ea,
                ),
                { hoverProps: ew, isHovered: ek } = (0, K.X)({
                  isDisabled: eg,
                  onHoverStart(e) {
                    ((0, C.E)() || (x.selectionManager.setFocused(!0), x.selectionManager.setFocusedKey(el)),
                      null == _ || _(e));
                  },
                  onHoverChange: Z,
                  onHoverEnd: q,
                }),
                eP = eb,
                ej = (0, d.useMemo)(
                  () =>
                    (0, u.D9)({
                      ...o,
                      isDisabled: eg,
                      disableAnimation: et,
                      hasTitleTextChild: 'string' == typeof es,
                      hasDescriptionTextChild: 'string' == typeof I,
                    }),
                  [(0, h.Xx)(o), eg, et, es, I],
                ),
                eK = (0, f.W)(null == L ? void 0 : L.base, T);
              J && (eP = (0, h.Os)(eP));
              let eC = (0, d.useCallback)(
                function () {
                  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                  return {
                    'aria-hidden': (0, g.PB)(!0),
                    'data-disabled': (0, g.PB)(eg),
                    className: ej.selectedIcon({ class: null == L ? void 0 : L.selectedIcon }),
                    ...e,
                  };
                },
                [eg, ej, L],
              );
              return {
                Component: en,
                domRef: ea,
                slots: ej,
                classNames: L,
                isSelectable: ed,
                isSelected: ef,
                isDisabled: eg,
                rendered: es,
                shortcut: A,
                description: I,
                startContent: F,
                endContent: E,
                selectedIcon: U,
                disableAnimation: et,
                getItemProps: function () {
                  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                  return {
                    ref: ea,
                    ...(0, y.d)(J ? {} : ep, (0, B.z)(er, { enabled: eo }), eP, ew, e),
                    'data-focus': (0, g.PB)(eh),
                    'data-selectable': (0, g.PB)(ed),
                    'data-hover': (0, g.PB)(eu ? ek || ev : ek),
                    'data-disabled': (0, g.PB)(eg),
                    'data-selected': (0, g.PB)(ef),
                    'data-pressed': (0, g.PB)(ev),
                    'data-focus-visible': (0, g.PB)(ec),
                    className: ej.base({ class: (0, f.W)(eK, e.className) }),
                  };
                },
                getLabelProps: function () {
                  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                  return { ...(0, y.d)(ey, e), className: ej.title({ class: null == L ? void 0 : L.title }) };
                },
                hideSelectedIcon: Y,
                getDescriptionProps: function () {
                  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                  return {
                    ...(0, y.d)(ex, e),
                    className: ej.description({ class: null == L ? void 0 : L.description }),
                  };
                },
                getKeyboardShortcutProps: function () {
                  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                  return { ...(0, y.d)(em, e), className: ej.shortcut({ class: null == L ? void 0 : L.shortcut }) };
                },
                getSelectedIconProps: eC,
              };
            })(e),
            G = (0, d.useMemo)(() => {
              let e = (0, l.jsx)(i, { disableAnimation: T, isSelected: I });
              return 'function' == typeof E ? E({ icon: e, isSelected: I, isDisabled: F }) : E || e;
            }, [E, I, F, T]);
          return (0, l.jsxs)(r, {
            ...W(),
            children: [
              O,
              x
                ? (0, l.jsxs)('div', {
                    className: t.wrapper({ class: null == a ? void 0 : a.wrapper }),
                    children: [
                      (0, l.jsx)('span', { ...z(), children: n }),
                      (0, l.jsx)('span', { ...H(), children: x }),
                    ],
                  })
                : (0, l.jsx)('span', { ...z(), children: n }),
              o && (0, l.jsx)('kbd', { ...R(), children: o }),
              A && !L && (0, l.jsx)('span', { ...V(), children: G }),
              U,
            ],
          });
        };
      A.displayName = 'NextUI.MenuItem';
      var I = t(57511),
        F = (0, s.Gp)((e, r) => {
          let {
              item: t,
              state: a,
              as: n,
              variant: o,
              color: s,
              disableAnimation: i,
              onAction: c,
              closeOnSelect: p,
              className: v,
              classNames: h,
              showDivider: g = !1,
              hideSelectedIcon: b,
              dividerProps: x = {},
              itemClasses: m,
              title: w,
              ...P
            } = e,
            j = (0, d.useMemo)(() => (0, u.Dk)(), []),
            K = (0, f.W)(null == h ? void 0 : h.base, v),
            C = (0, f.W)(null == h ? void 0 : h.divider, null == x ? void 0 : x.className),
            {
              itemProps: M,
              headingProps: N,
              groupProps: D,
            } = (function (e) {
              let { heading: r, 'aria-label': t } = e,
                a = (0, k.Me)();
              return {
                itemProps: { role: 'presentation' },
                headingProps: r ? { id: a, role: 'presentation' } : {},
                groupProps: { role: 'group', 'aria-label': t, 'aria-labelledby': r ? a : void 0 },
              };
            })({ heading: t.rendered, 'aria-label': t['aria-label'] });
          return (0, l.jsxs)(n || 'li', {
            'data-slot': 'base',
            ...(0, y.d)(M, P),
            className: j.base({ class: K }),
            children: [
              t.rendered &&
                (0, l.jsx)('span', {
                  ...N,
                  className: j.heading({ class: null == h ? void 0 : h.heading }),
                  'data-slot': 'heading',
                  children: t.rendered,
                }),
              (0, l.jsxs)('ul', {
                ...D,
                className: j.group({ class: null == h ? void 0 : h.group }),
                'data-has-title': !!t.rendered,
                'data-slot': 'group',
                children: [
                  [...t.childNodes].map((e) => {
                    let { key: r, props: t } = e,
                      n = (0, l.jsx)(
                        A,
                        {
                          classNames: m,
                          closeOnSelect: p,
                          color: s,
                          disableAnimation: i,
                          hideSelectedIcon: b,
                          item: e,
                          state: a,
                          variant: o,
                          onAction: c,
                          ...t,
                        },
                        r,
                      );
                    return (e.wrapper && (n = e.wrapper(n)), n);
                  }),
                  g && (0, l.jsx)(I.j, { as: 'li', className: j.divider({ class: C }), ...x }),
                ],
              }),
            ],
          });
        });
      F.displayName = 'NextUI.MenuSection';
      class E {
        *[Symbol.iterator]() {
          yield* this.iterable;
        }
        get size() {
          return this.keyMap.size;
        }
        getKeys() {
          return this.keyMap.keys();
        }
        getKeyBefore(e) {
          var r;
          let t = this.keyMap.get(e);
          return t && null !== (r = t.prevKey) && void 0 !== r ? r : null;
        }
        getKeyAfter(e) {
          var r;
          let t = this.keyMap.get(e);
          return t && null !== (r = t.nextKey) && void 0 !== r ? r : null;
        }
        getFirstKey() {
          return this.firstKey;
        }
        getLastKey() {
          return this.lastKey;
        }
        getItem(e) {
          var r;
          return null !== (r = this.keyMap.get(e)) && void 0 !== r ? r : null;
        }
        at(e) {
          let r = [...this.getKeys()];
          return this.getItem(r[e]);
        }
        constructor(e, { expandedKeys: r } = {}) {
          var t;
          ((this.keyMap = new Map()),
            (this.firstKey = null),
            (this.lastKey = null),
            (this.iterable = e),
            (r = r || new Set()));
          let a = (e) => {
            if ((this.keyMap.set(e.key, e), e.childNodes && ('section' === e.type || r.has(e.key))))
              for (let r of e.childNodes) a(r);
          };
          for (let r of e) a(r);
          let n = null,
            o = 0;
          for (let [e, r] of this.keyMap)
            (n ? ((n.nextKey = e), (r.prevKey = n.key)) : ((this.firstKey = e), (r.prevKey = void 0)),
              'item' === r.type && (r.index = o++),
              ((n = r).nextKey = void 0));
          this.lastKey = null !== (t = null == n ? void 0 : n.key) && void 0 !== t ? t : null;
        }
      }
      var O = t(18926),
        U = t(12187),
        T = t(34921),
        L = t(41821),
        W = t(26242),
        z = (e, r) =>
          e || r
            ? Array.from(new Set([...Object.keys(e || {}), ...Object.keys(r || {})])).reduce(
                (t, a) => ({ ...t, [a]: (0, f.W)(null == e ? void 0 : e[a], null == r ? void 0 : r[a]) }),
                {},
              )
            : {},
        H = (0, s.Gp)(function (e, r) {
          let {
              Component: t,
              state: a,
              closeOnSelect: n,
              color: o,
              disableAnimation: s,
              hideSelectedIcon: i,
              hideEmptyContent: p,
              variant: v,
              onClose: h,
              topContent: g,
              bottomContent: w,
              itemClasses: k,
              getBaseProps: P,
              getListProps: j,
              getEmptyContentProps: K,
            } = (function (e) {
              var r;
              let t = (0, c.w)(),
                {
                  as: a,
                  ref: n,
                  variant: o,
                  color: s,
                  children: l,
                  disableAnimation: i = null != (r = null == t ? void 0 : t.disableAnimation) && r,
                  onAction: p,
                  closeOnSelect: v,
                  itemClasses: h,
                  className: g,
                  state: w,
                  topContent: k,
                  bottomContent: P,
                  hideEmptyContent: j = !1,
                  hideSelectedIcon: K = !1,
                  emptyContent: C = 'No items.',
                  menuProps: M,
                  onClose: N,
                  classNames: D,
                  ...S
                } = e,
                A = a || 'ul',
                I = (0, W.gy)(n),
                F = 'string' == typeof A,
                z = (function (e) {
                  let { onExpandedChange: r } = e,
                    [t, a] = (0, L.z)(
                      e.expandedKeys ? new Set(e.expandedKeys) : void 0,
                      e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : new Set(),
                      r,
                    ),
                    n = (0, O.q)(e),
                    o = (0, d.useMemo)(() => (e.disabledKeys ? new Set(e.disabledKeys) : new Set()), [e.disabledKeys]),
                    s = (0, T.K)(
                      e,
                      (0, d.useCallback)((e) => new E(e, { expandedKeys: t }), [t]),
                      null,
                    );
                  return (
                    (0, d.useEffect)(() => {
                      null == n.focusedKey || s.getItem(n.focusedKey) || n.setFocusedKey(null);
                    }, [s, n.focusedKey]),
                    {
                      collection: s,
                      expandedKeys: t,
                      disabledKeys: o,
                      toggleKey: (e) => {
                        let r;
                        a(((r = new Set(t)).has(e) ? r.delete(e) : r.add(e), r));
                      },
                      setExpandedKeys: a,
                      selectionManager: new U.Z(s, n),
                    }
                  );
                })({ ...S, ...M, children: l }),
                H = w || z,
                { menuProps: R } = (function (e, r, t) {
                  let { shouldFocusWrap: a = !0, onKeyDown: n, onKeyUp: o, ...s } = e;
                  e['aria-label'] ||
                    e['aria-labelledby'] ||
                    console.warn('An aria-label or aria-labelledby prop is required for accessibility.');
                  let l = (0, b.z)(e, { labelable: !0 }),
                    { listProps: i } = (0, x._)({
                      ...s,
                      ref: t,
                      selectionManager: r.selectionManager,
                      collection: r.collection,
                      disabledKeys: r.disabledKeys,
                      shouldFocusWrap: a,
                      linkBehavior: 'override',
                    });
                  return (
                    m.set(r, { onClose: e.onClose, onAction: e.onAction }),
                    {
                      menuProps: (0, y.d)(
                        l,
                        { onKeyDown: n, onKeyUp: o },
                        {
                          role: 'menu',
                          ...i,
                          onKeyDown: (e) => {
                            var r;
                            'Escape' !== e.key && (null === (r = i.onKeyDown) || void 0 === r || r.call(i, e));
                          },
                        },
                      ),
                    }
                  );
                })({ ...S, ...M, onAction: p }, H, I),
                V = (0, d.useMemo)(() => (0, u.GI)({ className: g }), [g]),
                G = (0, f.W)(null == D ? void 0 : D.base, g);
              return {
                Component: A,
                state: H,
                variant: o,
                color: s,
                disableAnimation: i,
                onClose: N,
                topContent: k,
                bottomContent: P,
                closeOnSelect: v,
                className: g,
                itemClasses: h,
                getBaseProps: function () {
                  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                  return {
                    ref: I,
                    'data-slot': 'base',
                    className: V.base({ class: G }),
                    ...(0, B.z)(S, { enabled: F }),
                    ...e,
                  };
                },
                getListProps: function () {
                  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                  return { 'data-slot': 'list', className: V.list({ class: null == D ? void 0 : D.list }), ...R, ...e };
                },
                hideEmptyContent: j,
                hideSelectedIcon: K,
                getEmptyContentProps: function () {
                  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                  return {
                    children: C,
                    className: V.emptyContent({ class: null == D ? void 0 : D.emptyContent }),
                    ...e,
                  };
                },
              };
            })({ ...e, ref: r }),
            C = (0, l.jsxs)(t, {
              ...j(),
              children: [
                !a.collection.size && !p && (0, l.jsx)('li', { children: (0, l.jsx)('div', { ...K() }) }),
                [...a.collection].map((e) => {
                  let r = {
                      closeOnSelect: n,
                      color: o,
                      disableAnimation: s,
                      item: e,
                      state: a,
                      variant: v,
                      onClose: h,
                      hideSelectedIcon: i,
                      ...e.props,
                    },
                    t = z(k, null == r ? void 0 : r.classNames);
                  if ('section' === e.type) return (0, l.jsx)(F, { ...r, itemClasses: t }, e.key);
                  let d = (0, l.jsx)(A, { ...r, classNames: t }, e.key);
                  return (e.wrapper && (d = e.wrapper(d)), d);
                }),
              ],
            });
          return (0, l.jsxs)('div', { ...P(), children: [g, C, w] });
        }),
        R = (0, s.Gp)(function (e, r) {
          let { getMenuProps: t } = (0, a.t)();
          return (0, l.jsx)(n.g, {
            children: (0, l.jsx)(o.MT, { contain: !0, restoreFocus: !0, children: (0, l.jsx)(H, { ...t(e, r) }) }),
          });
        });
    },
    82962: function (e, r, t) {
      t.d(r, {
        K: function () {
          return a;
        },
        t: function () {
          return n;
        },
      });
      var [a, n] = (0, t(37561).k)({
        name: 'DropdownContext',
        errorMessage:
          'useDropdownContext: `context` is undefined. Seems you forgot to wrap all popover components within `<Dropdown />`',
      });
    },
    41550: function (e, r, t) {
      t.d(r, {
        O: function () {
          return P;
        },
      });
      var a = t(75760),
        n = t(92481),
        o = (0, a.tv)({
          base: ['relative inline-flex items-center outline-none tap-highlight-transparent', ...n.Dh],
          variants: {
            size: { sm: 'text-small', md: 'text-medium', lg: 'text-large' },
            color: {
              foreground: 'text-foreground',
              primary: 'text-primary',
              secondary: 'text-secondary',
              success: 'text-success',
              warning: 'text-warning',
              danger: 'text-danger',
            },
            underline: {
              none: 'no-underline',
              hover: 'hover:underline',
              always: 'underline',
              active: 'active:underline',
              focus: 'focus:underline',
            },
            isBlock: {
              true: [
                'px-2',
                'py-1',
                'hover:after:opacity-100',
                "after:content-['']",
                'after:inset-0',
                'after:opacity-0',
                'after:w-full',
                'after:h-full',
                'after:rounded-xl',
                'after:transition-background',
                'after:absolute',
              ],
              false: 'hover:opacity-80 active:opacity-disabled transition-opacity',
            },
            isDisabled: { true: 'opacity-disabled cursor-default pointer-events-none' },
            disableAnimation: { true: 'after:transition-none transition-none' },
          },
          compoundVariants: [
            { isBlock: !0, color: 'foreground', class: 'hover:after:bg-foreground/10' },
            { isBlock: !0, color: 'primary', class: 'hover:after:bg-primary/20' },
            { isBlock: !0, color: 'secondary', class: 'hover:after:bg-secondary/20' },
            { isBlock: !0, color: 'success', class: 'hover:after:bg-success/20' },
            { isBlock: !0, color: 'warning', class: 'hover:after:bg-warning/20' },
            { isBlock: !0, color: 'danger', class: 'hover:after:bg-danger/20' },
            { underline: ['hover', 'always', 'active', 'focus'], class: 'underline-offset-4' },
          ],
          defaultVariants: { color: 'primary', size: 'md', isBlock: !1, underline: 'none', isDisabled: !1 },
        }),
        s = t(40541),
        l = t(60357),
        i = t(277),
        d = t(46671),
        u = t(8819),
        c = t(47961),
        p = t(67756),
        v = t(12094),
        h = t(55971),
        f = t(26242),
        g = t(13389),
        b = t(2285),
        y = t(53640),
        x = t(2265),
        m = t(57437),
        w = (e) =>
          (0, m.jsxs)('svg', {
            'aria-hidden': 'true',
            fill: 'none',
            focusable: 'false',
            height: '1em',
            shapeRendering: 'geometricPrecision',
            stroke: 'currentColor',
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            strokeWidth: '1.5',
            viewBox: '0 0 24 24',
            width: '1em',
            ...e,
            children: [
              (0, m.jsx)('path', { d: 'M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6' }),
              (0, m.jsx)('path', { d: 'M15 3h6v6' }),
              (0, m.jsx)('path', { d: 'M10 14L21 3' }),
            ],
          }),
        k = (0, h.Gp)((e, r) => {
          let {
            Component: t,
            children: a,
            showAnchorIcon: n,
            anchorIcon: k = (0, m.jsx)(w, { className: 'flex mx-1 text-current self-center' }),
            getLinkProps: P,
          } = (function (e) {
            var r, t, a, n;
            let m = (0, v.w)(),
              [w, k] = (0, h.oe)(e, o.variantKeys),
              {
                ref: P,
                as: j,
                children: K,
                anchorIcon: C,
                isExternal: M = !1,
                showAnchorIcon: N = !1,
                autoFocus: D = !1,
                className: S,
                onPress: B,
                onPressStart: A,
                onPressEnd: I,
                onClick: F,
                ...E
              } = w,
              O = (0, f.gy)(P),
              U =
                null !=
                  (t =
                    null != (r = null == e ? void 0 : e.disableAnimation)
                      ? r
                      : null == m
                        ? void 0
                        : m.disableAnimation) && t,
              { linkProps: T } = (function (e, r) {
                let {
                    elementType: t = 'a',
                    onPress: a,
                    onPressStart: n,
                    onPressEnd: o,
                    onClick: v,
                    role: h,
                    isDisabled: f,
                    ...g
                  } = e,
                  b = {};
                'a' !== t && (b = { role: 'link', tabIndex: f ? void 0 : 0 });
                let y = (0, s.gn)() || (0, s.Dt)();
                v &&
                  'function' == typeof v &&
                  'button' !== h &&
                  (0, u.Z)(
                    'onClick is deprecated, please use onPress instead. See: https://github.com/nextui-org/nextui/issues/4292',
                    'useLink',
                  );
                let { focusableProps: x } = (0, c.k)(e, r),
                  { pressProps: m, isPressed: w } = (0, p.r)({
                    onPress: (e) => {
                      (y && (null == v || v(e)), null == a || a(e));
                    },
                    onPressStart: n,
                    onPressEnd: o,
                    isDisabled: f,
                    ref: r,
                  }),
                  k = (0, l.z)(g, { labelable: !0, isLink: 'a' === t }),
                  P = (0, i.d)(x, m),
                  j = (0, d.tv)(),
                  K = (0, d.eY)(e);
                return {
                  isPressed: w,
                  linkProps: (0, i.d)(k, K, {
                    ...P,
                    ...b,
                    'aria-disabled': f || void 0,
                    'aria-current': e['aria-current'],
                    onClick: (r) => {
                      var t;
                      (null == (t = m.onClick) || t.call(m, r),
                        !y && v && v(r),
                        !j.isNative &&
                          r.currentTarget instanceof HTMLAnchorElement &&
                          r.currentTarget.href &&
                          !r.isDefaultPrevented() &&
                          (0, d.b0)(r.currentTarget, r) &&
                          e.href &&
                          (r.preventDefault(), j.open(r.currentTarget, r, e.href, e.routerOptions)));
                    },
                  }),
                };
              })(
                {
                  ...E,
                  onPress: B,
                  onPressStart: A,
                  onPressEnd: I,
                  onClick: F,
                  isDisabled: e.isDisabled,
                  elementType: ''.concat(j),
                },
                O,
              ),
              { isFocused: L, isFocusVisible: W, focusProps: z } = (0, g.F)({ autoFocus: D });
            M &&
              ((E.rel = null != (a = E.rel) ? a : 'noopener noreferrer'),
              (E.target = null != (n = E.target) ? n : '_blank'));
            let H = (0, x.useMemo)(() => o({ ...k, disableAnimation: U, className: S }), [(0, b.Xx)(k), U, S]);
            return {
              Component: j || 'a',
              children: K,
              anchorIcon: C,
              showAnchorIcon: N,
              getLinkProps: (0, x.useCallback)(
                () => ({
                  ref: O,
                  className: H,
                  'data-focus': (0, y.PB)(L),
                  'data-disabled': (0, y.PB)(e.isDisabled),
                  'data-focus-visible': (0, y.PB)(W),
                  ...(0, i.d)(z, T, E),
                }),
                [H, L, W, z, T, E],
              ),
            };
          })({ ref: r, ...e });
          return (0, m.jsx)(t, { ...P(), children: (0, m.jsxs)(m.Fragment, { children: [a, n && k] }) });
        });
      k.displayName = 'NextUI.Link';
      var P = k;
    },
    2428: function (e, r, t) {
      t.d(r, {
        W: function () {
          return a;
        },
      });
      var a = t(82563).c;
    },
    2354: function (e, r, t) {
      t.d(r, {
        b: function () {
          return c;
        },
      });
      var a = t(43783),
        n = t(2265),
        o = (e, r) => {
          var t;
          let a = [];
          return [
            null == (t = n.Children.map(e, (e) => ((0, n.isValidElement)(e) && e.type === r ? (a.push(e), null) : e)))
              ? void 0
              : t.filter(Boolean),
            a.length >= 0 ? a : void 0,
          ];
        },
        s = t(5150),
        l = t(98755),
        i = t(277),
        d = t(57437),
        u = (e) => {
          var r;
          let { triggerRef: t, getTriggerProps: u } = (0, a.l)(),
            { children: c, ...p } = e,
            v = (0, n.useMemo)(
              () => ('string' == typeof c ? (0, d.jsx)('p', { children: c }) : n.Children.only(c)),
              [c],
            ),
            h = null != (r = v.props.ref) ? r : v.ref,
            { onPress: f, isDisabled: g, ...b } = (0, n.useMemo)(() => u((0, i.d)(p, v.props), h), [u, v.props, p, h]),
            [, y] = o(c, l.A),
            { buttonProps: x } = (0, s.j)({ onPress: f, isDisabled: g }, t),
            m = (0, n.useMemo)(() => (null == y ? void 0 : y[0]) !== void 0, [y]);
          return (0, n.cloneElement)(v, (0, i.d)(b, m ? { onPress: f, isDisabled: g } : x));
        };
      u.displayName = 'NextUI.PopoverTrigger';
      var c = u;
    },
    17976: function (e, r, t) {
      t.d(r, {
        g: function () {
          return h;
        },
      });
      var a = t(43783),
        n = t(2265),
        o = t(97965),
        s = t(79046),
        l = t(60980),
        i = t(86660),
        d = t(23663),
        u = t(6511),
        c = t(57437),
        p = () =>
          Promise.all([t.e(226), t.e(5544)])
            .then(t.bind(t, 45544))
            .then((e) => e.default),
        v = (e) => {
          let { as: r, children: t, className: v, ...h } = e,
            {
              Component: f,
              placement: g,
              backdrop: b,
              motionProps: y,
              disableAnimation: x,
              getPopoverProps: m,
              getDialogProps: w,
              getBackdropProps: k,
              getContentProps: P,
              isNonModal: j,
              onClose: K,
            } = (0, a.l)(),
            C = (0, n.useRef)(null),
            { dialogProps: M, titleProps: N } = (0, u.R)({}, C),
            D = w({ ref: C, ...M, ...h }),
            S = (0, c.jsxs)(c.Fragment, {
              children: [
                !j && (0, c.jsx)(o.U, { onDismiss: K }),
                (0, c.jsx)(r || f || 'div', {
                  ...D,
                  children: (0, c.jsx)('div', { ...P({ className: v }), children: 'function' == typeof t ? t(N) : t }),
                }),
                (0, c.jsx)(o.U, { onDismiss: K }),
              ],
            }),
            B = (0, n.useMemo)(
              () =>
                'transparent' === b
                  ? null
                  : x
                    ? (0, c.jsx)('div', { ...k() })
                    : (0, c.jsx)(l.X, {
                        features: p,
                        children: (0, c.jsx)(i.m.div, {
                          animate: 'enter',
                          exit: 'exit',
                          initial: 'exit',
                          variants: s.y7.fade,
                          ...k(),
                        }),
                      }),
              [b, x, k],
            ),
            A = g ? (0, d.VS)('center' === g ? 'top' : g) : void 0,
            I = (0, c.jsx)(c.Fragment, {
              children: x
                ? S
                : (0, c.jsx)(l.X, {
                    features: p,
                    children: (0, c.jsx)(i.m.div, {
                      animate: 'enter',
                      exit: 'exit',
                      initial: 'initial',
                      style: A,
                      variants: s.y7.scaleSpringOpacity,
                      ...y,
                      children: S,
                    }),
                  }),
            });
          return (0, c.jsxs)('div', { ...m(), children: [B, I] });
        };
      v.displayName = 'NextUI.PopoverContent';
      var h = v;
    },
    18832: function (e, r, t) {
      t.d(r, {
        j: function () {
          return c;
        },
      });
      var a = t(43783),
        n = t(90546),
        o = t(2265),
        s = t(55971),
        l = t(71368),
        i = t(34446),
        d = t(57437),
        u = (0, s.Gp)((e, r) => {
          let { children: t, ...s } = e,
            u = (0, n.S)({ ...s, ref: r }),
            [c, p] = o.Children.toArray(t),
            v = (0, d.jsx)(l.aV, { portalContainer: u.portalContainer, children: p });
          return (0, d.jsxs)(a.H, {
            value: u,
            children: [c, u.disableAnimation && u.isOpen ? v : (0, d.jsx)(i.M, { children: u.isOpen ? v : null })],
          });
        });
      u.displayName = 'NextUI.Popover';
      var c = u;
    },
    43783: function (e, r, t) {
      t.d(r, {
        H: function () {
          return a;
        },
        l: function () {
          return n;
        },
      });
      var [a, n] = (0, t(37561).k)({
        name: 'PopoverContext',
        errorMessage:
          'usePopoverContext: `context` is undefined. Seems you forgot to wrap all popover components within `<Popover />`',
      });
    },
    65262: function (e, r, t) {
      t.d(r, {
        l: function () {
          return n;
        },
      });
      var a = t(53640);
      function n() {
        for (var e = arguments.length, r = Array(e), t = 0; t < e; t++) r[t] = arguments[t];
        return (e) => {
          r.forEach((r) =>
            (function (e, r) {
              if (null != e) {
                if ((0, a.mf)(e)) {
                  e(r);
                  return;
                }
                try {
                  e.current = r;
                } catch (t) {
                  throw Error("Cannot assign value '".concat(r, "' to ref '").concat(e, "'"));
                }
              }
            })(r, e),
          );
        };
      }
    },
  },
]);
