__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _styles_element_variables_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/styles/element-variables.scss */ "./src/styles/element-variables.scss");
/* harmony import */ var _styles_element_variables_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_styles_element_variables_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _settings__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/settings */ "./src/settings.js");
/* harmony import */ var _settings__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_settings__WEBPACK_IMPORTED_MODULE_1__);


const {
  title,
  logo,
  showSettings,
  tagsView,
  fixedHeader,
  sidebarLogo
} = _settings__WEBPACK_IMPORTED_MODULE_1___default.a;
const state = {
  title: title,
  logo: logo,
  theme: _styles_element_variables_scss__WEBPACK_IMPORTED_MODULE_0___default.a.theme,
  showSettings: showSettings,
  tagsView: tagsView,
  fixedHeader: fixedHeader,
  sidebarLogo: sidebarLogo
};
const mutations = {
  CHANGE_SETTING: (state, {
    key,
    value
  }) => {
    if (state.hasOwnProperty(key)) {
      state[key] = value;
    }
  }
};
const actions = {
  changeSetting({
    commit
  }, data) {
    commit("CHANGE_SETTING", data);
  }
};
/* harmony default export */ __webpack_exports__["default"] = ({
  namespaced: true,
  state,
  mutations,
  actions
});
