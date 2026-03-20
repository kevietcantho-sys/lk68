__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "constantRouterMap", function() { return constantRouterMap; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "asyncRouterMap", function() { return asyncRouterMap; });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm.js");
/* harmony import */ var vue_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue-router */ "./node_modules/vue-router/dist/vue-router.esm.js");
/* harmony import */ var _lang__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/lang */ "./src/lang/index.js");
/* harmony import */ var _views_layout_Layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../views/layout/Layout */ "./src/views/layout/Layout.vue");



// in development-env not use lazy-loading, because lazy-loading too many pages will cause webpack hot update too slow. so only in production use lazy-loading;
// detail: https://panjiachen.github.io/vue-element-admin-site/#/lazy-loading

vue__WEBPACK_IMPORTED_MODULE_0__["default"].use(vue_router__WEBPACK_IMPORTED_MODULE_1__["default"]);

/* Layout */


/**
* hidden: true                   if `hidden:true` will not show in the sidebar(default is false)
* alwaysShow: true               if set true, will always show the root menu, whatever its child routes length
*                                if not set alwaysShow, only more than one route under the children
*                                it will becomes nested mode, otherwise not show the root menu
* redirect: noredirect           if `redirect:noredirect` will no redirct in the breadcrumb
* name:'router-name'             the name is used by <keep-alive> (must set!!!)
* meta : {
    title: 'title'               the name show in submenu and breadcrumb (recommend set)
    icon: 'svg-name'             the icon show in the sidebar,
  }
**/

//所有权限通用路由表
//如首页和登录页和一些不用权限的公用页面
const constantRouterMap = [{
  path: "/login",
  component: () => __webpack_require__.e(/*! import() */ 2).then(__webpack_require__.bind(null, /*! @/views/login/index */ "./src/views/login/index.vue")),
  hidden: true
}, {
  path: "/error/401",
  component: () => __webpack_require__.e(/*! import() */ 14).then(__webpack_require__.bind(null, /*! @/views/error/401 */ "./src/views/error/401.vue")),
  hidden: true
}, {
  path: "/error/404",
  component: () => __webpack_require__.e(/*! import() */ 7).then(__webpack_require__.bind(null, /*! @/views/error/404 */ "./src/views/error/404.vue")),
  hidden: true
}, {
  path: "",
  component: _views_layout_Layout__WEBPACK_IMPORTED_MODULE_3__["default"],
  name: "Index",
  hidden: false,
  children: [{
    path: "/",
    name: "Dashboard",
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.dashboard'),
      icon: "dashboard",
      affix: true
    },
    component: () => Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(13)]).then(__webpack_require__.bind(null, /*! @/views/dashboard/index */ "./src/views/dashboard/index.vue"))
  }]
}, {
  path: "",
  component: _views_layout_Layout__WEBPACK_IMPORTED_MODULE_3__["default"],
  name: "Info",
  hidden: true,
  children: [{
    path: "/info",
    component: () => __webpack_require__.e(/*! import() */ 6).then(__webpack_require__.bind(null, /*! @/views/info/index */ "./src/views/info/index.vue"))
  }]
}, {
  path: "/redirect",
  component: _views_layout_Layout__WEBPACK_IMPORTED_MODULE_3__["default"],
  hidden: true,
  children: [{
    path: "/redirect/:path*",
    component: () => __webpack_require__.e(/*! import() */ 37).then(__webpack_require__.bind(null, /*! @/views/redirect/index */ "./src/views/redirect/index.vue"))
  }]
}];

//实例化vue的时候只挂载constantRouter
/* harmony default export */ __webpack_exports__["default"] = (new vue_router__WEBPACK_IMPORTED_MODULE_1__["default"]({
  mode: "history",
  routes: constantRouterMap
}));

//异步挂载的路由
//动态需要根据权限加载的路由表
//meta无permissions字段则不做权限控制
const asyncRouterMap = [{
  path: "",
  component: _views_layout_Layout__WEBPACK_IMPORTED_MODULE_3__["default"],
  alwaysShow: true,
  name: "user",
  meta: {
    title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.userManagement'),
    permissions: ["user.*"],
    icon: "users"
  },
  children: [{
    path: "/user/list",
    name: "users",
    component: () => __webpack_require__.e(/*! import() */ 4).then(__webpack_require__.bind(null, /*! @/views/user/index */ "./src/views/user/index.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.userList'),
      permissions: ["user.user_list"]
    }
  }, {
    path: "/user/insights",
    name: "userInsights",
    component: () => __webpack_require__.e(/*! import() */ 29).then(__webpack_require__.bind(null, /*! @/views/user/insights */ "./src/views/user/insights.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.userInsights'),
      permissions: ["user.user_list"]
    }
  }, {
    path: "/user/wallets",
    name: "userWallets",
    component: () => __webpack_require__.e(/*! import() */ 30).then(__webpack_require__.bind(null, /*! @/views/user/user_wallet */ "./src/views/user/user_wallet.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.userWallets'),
      permissions: ["user.user_wallets"]
    }
  }, {
    path: "/user/login-logs",
    name: "userLoginLogs",
    component: () => __webpack_require__.e(/*! import() */ 36).then(__webpack_require__.bind(null, /*! @/views/user/login_logs */ "./src/views/user/login_logs.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.loginLogs'),
      permissions: ["user.login_logs"]
    }
  }]
}, {
  path: "",
  component: _views_layout_Layout__WEBPACK_IMPORTED_MODULE_3__["default"],
  alwaysShow: true,
  name: "token",
  meta: {
    title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.gameManagement'),
    permissions: ["game.*"],
    icon: "gamepad"
  },
  children: [{
    path: "/game/tables",
    name: "tables",
    component: () => __webpack_require__.e(/*! import() */ 25).then(__webpack_require__.bind(null, /*! @/views/game/tables */ "./src/views/game/tables.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.gameTables'),
      permissions: ["game.tables"]
    }
  }, {
    path: "/game/rounds",
    name: "gameRound",
    component: () => __webpack_require__.e(/*! import() */ 3).then(__webpack_require__.bind(null, /*! @/views/game/rounds */ "./src/views/game/rounds.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.gameRounds'),
      permissions: ["game.rounds"]
    }
  }, {
    path: "/game/board",
    name: "gameBoard",
    component: () => __webpack_require__.e(/*! import() */ 24).then(__webpack_require__.bind(null, /*! @/views/game/game_board */ "./src/views/game/game_board.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.gameBoard'),
      permissions: ["game.board"],
      hideTopBar: true
    }
  }, {
    path: "/game/control-room",
    name: "gameControlRoom",
    component: () => __webpack_require__.e(/*! import() */ 1).then(__webpack_require__.bind(null, /*! @/views/game/game_control_room */ "./src/views/game/game_control_room.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.gameControlRoom'),
      permissions: ["game.control_room"],
      hideTopBar: true
    }
  }, {
    path: "/game/result-adjustment",
    name: "resultAdjustment",
    component: () => __webpack_require__.e(/*! import() */ 5).then(__webpack_require__.bind(null, /*! @/views/game/result_adjustment */ "./src/views/game/result_adjustment.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.resultAdjustment'),
      permissions: ["game.result_adjustment"]
    }
  }, {
    path: "/game/bet-options",
    name: "betOptions",
    component: () => __webpack_require__.e(/*! import() */ 22).then(__webpack_require__.bind(null, /*! @/views/game/bet_options */ "./src/views/game/bet_options.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.betOptions'),
      permissions: ["game.bet_options"]
    }
  }, {
    path: "/game/user-bets",
    name: "userBets",
    component: () => __webpack_require__.e(/*! import() */ 26).then(__webpack_require__.bind(null, /*! @/views/game/user_bets */ "./src/views/game/user_bets.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.userBets'),
      permissions: ["game.user_bets"]
    }
  }, {
    path: "/game/dice-recognition-logs",
    name: "diceRecognitionLogs",
    component: () => __webpack_require__.e(/*! import() */ 23).then(__webpack_require__.bind(null, /*! @/views/game/dice_recognition_logs */ "./src/views/game/dice_recognition_logs.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.diceRecognitionLogs'),
      permissions: ["game.dice_recognition_logs"]
    }
  }]
}, {
  path: "",
  component: _views_layout_Layout__WEBPACK_IMPORTED_MODULE_3__["default"],
  alwaysShow: true,
  name: "operation",
  meta: {
    title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.operationManagement'),
    permissions: ["operation.*"],
    icon: "content"
  },
  children: [{
    path: "/announcement/list",
    name: "announcements",
    component: () => __webpack_require__.e(/*! import() */ 19).then(__webpack_require__.bind(null, /*! @/views/announcement/index */ "./src/views/announcement/index.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.announcementList'),
      permissions: ["operation.announcement_list"]
    }
  }, {
    path: "/terms/list",
    name: "termsList",
    component: () => __webpack_require__.e(/*! import() */ 35).then(__webpack_require__.bind(null, /*! @/views/terms/index */ "./src/views/terms/index.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.termsList'),
      permissions: ["operation.terms_list"]
    }
  }, {
    path: "/operation/customer-service",
    name: "customerService",
    component: () => __webpack_require__.e(/*! import() */ 31).then(__webpack_require__.bind(null, /*! @/views/operation/customer_service */ "./src/views/operation/customer_service.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.customerService'),
      permissions: ["operation.customer_service"]
    }
  }, {
    path: "/operation/banners",
    name: "bannerManagement",
    component: () => __webpack_require__.e(/*! import() */ 8).then(__webpack_require__.bind(null, /*! @/views/operation/banner */ "./src/views/operation/banner.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.bannerList'),
      permissions: ["operation.banner"]
    }
  }, {
    path: "/announcement/edit/:id?",
    name: "announcementEdit",
    component: () => __webpack_require__.e(/*! import() */ 12).then(__webpack_require__.bind(null, /*! @/views/announcement/edit */ "./src/views/announcement/edit.vue")),
    hidden: true,
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.editAnnouncement'),
      permissions: ["operation.announcement_edit"]
    }
  }, {
    path: "/terms/edit/:id?",
    name: "termsEdit",
    component: () => __webpack_require__.e(/*! import() */ 18).then(__webpack_require__.bind(null, /*! @/views/terms/edit */ "./src/views/terms/edit.vue")),
    hidden: true,
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.editTerms'),
      permissions: ["operation.terms_edit"]
    }
  }]
}, {
  path: "",
  component: _views_layout_Layout__WEBPACK_IMPORTED_MODULE_3__["default"],
  alwaysShow: true,
  name: "finance",
  meta: {
    title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.financeManagement'),
    permissions: ["finance.*"],
    icon: "finance"
  },
  children: [{
    path: "/finance/deposit",
    name: "depositOrders",
    component: () => __webpack_require__.e(/*! import() */ 33).then(__webpack_require__.bind(null, /*! @/views/finance/deposit */ "./src/views/finance/deposit.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.depositOrders'),
      permissions: ["finance.deposit"]
    }
  }, {
    path: "/finance/withdraw",
    name: "withdrawOrders",
    component: () => __webpack_require__.e(/*! import() */ 34).then(__webpack_require__.bind(null, /*! @/views/finance/withdraw */ "./src/views/finance/withdraw.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.withdrawOrders'),
      permissions: ["finance.withdraw"]
    }
  }, {
    path: "/finance/wallet-adjustments",
    name: "walletAdjustments",
    component: () => __webpack_require__.e(/*! import() */ 21).then(__webpack_require__.bind(null, /*! @/views/finance/wallet_adjustments */ "./src/views/finance/wallet_adjustments.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.walletAdjustments'),
      permissions: ["finance.admin_topup"]
    }
  }, {
    path: "/finance/payment-gateways",
    name: "paymentGateways",
    component: () => __webpack_require__.e(/*! import() */ 20).then(__webpack_require__.bind(null, /*! @/views/finance/payment_gateway */ "./src/views/finance/payment_gateway.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.paymentGateway'),
      permissions: ["finance.payment_gateway"]
    }
  }]
}, {
  path: "",
  component: _views_layout_Layout__WEBPACK_IMPORTED_MODULE_3__["default"],
  alwaysShow: true,
  name: "report",
  meta: {
    title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.dataReport'),
    permissions: ["report.*"],
    icon: "report"
  },
  children: [{
    path: "/report/new-users",
    name: "newUsersReport",
    component: () => Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(16)]).then(__webpack_require__.bind(null, /*! @/views/report/new-users */ "./src/views/report/new-users.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.newUsersReport'),
      permissions: ["report.new_users"]
    }
  }, {
    path: "/report/deposits",
    name: "depositsReport",
    component: () => Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(15)]).then(__webpack_require__.bind(null, /*! @/views/report/deposits */ "./src/views/report/deposits.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.depositsReport'),
      permissions: ["report.deposits"]
    }
  }, {
    path: "/report/withdrawals",
    name: "withdrawalsReport",
    component: () => Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(17)]).then(__webpack_require__.bind(null, /*! @/views/report/withdrawals */ "./src/views/report/withdrawals.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.withdrawalsReport'),
      permissions: ["report.withdrawals"]
    }
  }, {
    path: "/report/bets",
    name: "betsReport",
    component: () => Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(9)]).then(__webpack_require__.bind(null, /*! @/views/report/bets */ "./src/views/report/bets.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.betsReport'),
      permissions: ["report.bets"]
    }
  }, {
    path: "/report/platform-pnl",
    name: "platformPnlReport",
    component: () => Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(10)]).then(__webpack_require__.bind(null, /*! @/views/report/platform-pnl */ "./src/views/report/platform-pnl.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.platformPnlReport'),
      permissions: ["report.platform_pnl"]
    }
  }]
}, {
  path: "",
  component: _views_layout_Layout__WEBPACK_IMPORTED_MODULE_3__["default"],
  alwaysShow: true,
  name: "admin",
  meta: {
    title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.systemManagement'),
    permissions: ["admin.*"],
    icon: "admin"
  },
  children: [
  // {
  //   path: "/menu/list",
  //   name: "menus",
  //   component: () => import("@/views/menu/index"),
  //   meta: { title: "菜单列表", permissions: ["menu"] }
  // },
  {
    path: "/role/list",
    name: "roles",
    component: () => __webpack_require__.e(/*! import() */ 32).then(__webpack_require__.bind(null, /*! @/views/role/index */ "./src/views/role/index.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.roleList'),
      permissions: ["admin.role_list"]
    }
  }, {
    path: "/admin/list",
    name: "admins",
    component: () => __webpack_require__.e(/*! import() */ 11).then(__webpack_require__.bind(null, /*! @/views/admin/index */ "./src/views/admin/index.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.adminList'),
      permissions: ["admin.admin_list"]
    }
  }, {
    path: "/system/admin-log",
    name: "adminLog",
    component: () => __webpack_require__.e(/*! import() */ 27).then(__webpack_require__.bind(null, /*! @/views/system/admin_log */ "./src/views/system/admin_log.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.adminLog'),
      permissions: ["admin.admin_log"]
    }
  }, {
    path: "/system/config",
    name: "Config",
    component: () => __webpack_require__.e(/*! import() */ 28).then(__webpack_require__.bind(null, /*! @/views/system/config */ "./src/views/system/config.vue")),
    meta: {
      title: _lang__WEBPACK_IMPORTED_MODULE_2__["default"].t('router.paramSettings'),
      permissions: ["admin.config"]
    }
  }]
}, {
  path: "*",
  redirect: "/error/404",
  hidden: true
}];
