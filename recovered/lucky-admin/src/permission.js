__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./router */ "./src/router/index.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./store */ "./src/store/index.js");
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! nprogress */ "./node_modules/nprogress/nprogress.js");
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(nprogress__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var nprogress_nprogress_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! nprogress/nprogress.css */ "./node_modules/nprogress/nprogress.css");
/* harmony import */ var nprogress_nprogress_css__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(nprogress_nprogress_css__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var element_ui__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! element-ui */ "./node_modules/element-ui/lib/element-ui.common.js");
/* harmony import */ var element_ui__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(element_ui__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _utils_auth__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/utils/auth */ "./src/utils/auth.js");


 // Progress 进度条
 // Progress 进度条样式

 // 验权

const whiteList = ['/login']; // 不重定向白名单
_router__WEBPACK_IMPORTED_MODULE_0__["default"].beforeEach((to, from, next) => {
  nprogress__WEBPACK_IMPORTED_MODULE_2___default.a.start();
  if (Object(_utils_auth__WEBPACK_IMPORTED_MODULE_5__["getToken"])()) {
    if (to.path === '/login') {
      next({
        path: '/'
      });
      nprogress__WEBPACK_IMPORTED_MODULE_2___default.a.done(); // if current page is dashboard will not trigger	afterEach hook, so manually handle it
    } else {
      if (_store__WEBPACK_IMPORTED_MODULE_1__["default"].getters.permissions.length === 0) {
        _store__WEBPACK_IMPORTED_MODULE_1__["default"].dispatch('GetInfo').then(res => {
          // 拉取用户信息
          const permissions = res.data.permissions; // note: permissions must be a array! such as: ['editor','develop']
          _store__WEBPACK_IMPORTED_MODULE_1__["default"].dispatch('GenerateRoutes', {
            permissions
          }).then(() => {
            // 根据permissions权限生成可访问的路由表
            _router__WEBPACK_IMPORTED_MODULE_0__["default"].addRoutes(_store__WEBPACK_IMPORTED_MODULE_1__["default"].getters.addRouters); // 动态添加可访问路由表
            next({
              ...to,
              replace: true
            }); // hack方法 确保addRoutes已完成 ,set the replace: true so the navigation will not leave a history record
          });
        }).catch(err => {
          _store__WEBPACK_IMPORTED_MODULE_1__["default"].dispatch('FedLogOut').then(() => {
            element_ui__WEBPACK_IMPORTED_MODULE_4__["Message"].error(err || 'Authentication is expired, please login again');
            next({
              path: '/'
            });
          });
        });
      } else {
        // 没有动态改变权限的需求可直接next() 删除下方权限判断 ↓
        // if (hasPermission(store.getters.permissions, to.meta.permissions)) {
        //   next()
        // } else {
        //   next({ path: '/401', replace: true, query: { noGoBack: true }})
        // }
        // // 可删 ↑
        next();
      }
    }
  } else {
    if (whiteList.indexOf(to.path) !== -1) {
      next();
    } else {
      next('/login');
      nprogress__WEBPACK_IMPORTED_MODULE_2___default.a.done();
    }
  }
});
_router__WEBPACK_IMPORTED_MODULE_0__["default"].afterEach(() => {
  nprogress__WEBPACK_IMPORTED_MODULE_2___default.a.done(); // 结束Progress
});
