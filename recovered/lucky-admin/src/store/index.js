__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
/* harmony import */ var _modules_app__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/app */ "./src/store/modules/app.js");
/* harmony import */ var _modules_user__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/user */ "./src/store/modules/user.js");
/* harmony import */ var _modules_permissions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/permissions */ "./src/store/modules/permissions.js");
/* harmony import */ var _modules_settings__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/settings */ "./src/store/modules/settings.js");
/* harmony import */ var _modules_tagsView__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./modules/tagsView */ "./src/store/modules/tagsView.js");
/* harmony import */ var _getters__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./getters */ "./src/store/getters.js");








vue__WEBPACK_IMPORTED_MODULE_0__["default"].use(vuex__WEBPACK_IMPORTED_MODULE_1__["default"]);
const store = new vuex__WEBPACK_IMPORTED_MODULE_1__["default"].Store({
  modules: {
    app: _modules_app__WEBPACK_IMPORTED_MODULE_2__["default"],
    user: _modules_user__WEBPACK_IMPORTED_MODULE_3__["default"],
    permissions: _modules_permissions__WEBPACK_IMPORTED_MODULE_4__["default"],
    settings: _modules_settings__WEBPACK_IMPORTED_MODULE_5__["default"],
    tagsView: _modules_tagsView__WEBPACK_IMPORTED_MODULE_6__["default"]
  },
  getters: _getters__WEBPACK_IMPORTED_MODULE_7__["default"]
});
/* harmony default export */ __webpack_exports__["default"] = (store);
