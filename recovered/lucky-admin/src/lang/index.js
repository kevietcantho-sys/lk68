__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getLanguage", function() { return getLanguage; });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm.js");
/* harmony import */ var vue_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue-i18n */ "./node_modules/vue-i18n/dist/vue-i18n.esm.js");
/* harmony import */ var element_ui_lib_locale_lang_en__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! element-ui/lib/locale/lang/en */ "./node_modules/element-ui/lib/locale/lang/en.js");
/* harmony import */ var element_ui_lib_locale_lang_en__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(element_ui_lib_locale_lang_en__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var element_ui_lib_locale_lang_zh_TW__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! element-ui/lib/locale/lang/zh-TW */ "./node_modules/element-ui/lib/locale/lang/zh-TW.js");
/* harmony import */ var element_ui_lib_locale_lang_zh_TW__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(element_ui_lib_locale_lang_zh_TW__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var element_ui_lib_locale_lang_vi__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! element-ui/lib/locale/lang/vi */ "./node_modules/element-ui/lib/locale/lang/vi.js");
/* harmony import */ var element_ui_lib_locale_lang_vi__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(element_ui_lib_locale_lang_vi__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _en_US__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./en-US */ "./src/lang/en-US.js");
/* harmony import */ var _zh_TW__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./zh-TW */ "./src/lang/zh-TW.js");
/* harmony import */ var _vi_VN__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./vi-VN */ "./src/lang/vi-VN.js");








vue__WEBPACK_IMPORTED_MODULE_0__["default"].use(vue_i18n__WEBPACK_IMPORTED_MODULE_1__["default"]);
const messages = {
  'en-US': {
    ..._en_US__WEBPACK_IMPORTED_MODULE_5__["default"],
    ...element_ui_lib_locale_lang_en__WEBPACK_IMPORTED_MODULE_2___default.a
  },
  'zh-TW': {
    ..._zh_TW__WEBPACK_IMPORTED_MODULE_6__["default"],
    ...element_ui_lib_locale_lang_zh_TW__WEBPACK_IMPORTED_MODULE_3___default.a
  },
  'vi-VN': {
    ..._vi_VN__WEBPACK_IMPORTED_MODULE_7__["default"],
    ...element_ui_lib_locale_lang_vi__WEBPACK_IMPORTED_MODULE_4___default.a
  }
};
function getLanguage() {
  const chooseLanguage = localStorage.getItem('locale');
  if (chooseLanguage) return chooseLanguage;
  return 'vi-VN';
}
const i18n = new vue_i18n__WEBPACK_IMPORTED_MODULE_1__["default"]({
  locale: getLanguage(),
  messages
});
/* harmony default export */ __webpack_exports__["default"] = (i18n);
