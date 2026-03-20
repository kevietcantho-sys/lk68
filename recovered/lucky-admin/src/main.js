__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.filter.js */ "./node_modules/core-js/modules/es.iterator.filter.js");
/* harmony import */ var core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.for-each.js */ "./node_modules/core-js/modules/es.iterator.for-each.js");
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm.js");
/* harmony import */ var vue_amap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vue-amap */ "./node_modules/vue-amap/dist/index.js");
/* harmony import */ var vue_amap__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(vue_amap__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var normalize_css_normalize_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! normalize.css/normalize.css */ "./node_modules/normalize.css/normalize.css");
/* harmony import */ var normalize_css_normalize_css__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(normalize_css_normalize_css__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _styles_tailwind_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/styles/tailwind.css */ "./src/styles/tailwind.css");
/* harmony import */ var _styles_tailwind_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_styles_tailwind_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var element_ui__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! element-ui */ "./node_modules/element-ui/lib/element-ui.common.js");
/* harmony import */ var element_ui__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(element_ui__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var element_ui_lib_theme_chalk_index_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! element-ui/lib/theme-chalk/index.css */ "./node_modules/element-ui/lib/theme-chalk/index.css");
/* harmony import */ var element_ui_lib_theme_chalk_index_css__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(element_ui_lib_theme_chalk_index_css__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _styles_index_scss__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/styles/index.scss */ "./src/styles/index.scss");
/* harmony import */ var _styles_index_scss__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(_styles_index_scss__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var _lang__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./lang */ "./src/lang/index.js");
/* harmony import */ var _App__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./App */ "./src/App.vue");
/* harmony import */ var _router__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./router */ "./src/router/index.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./store */ "./src/store/index.js");
/* harmony import */ var _icons__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @/icons */ "./src/icons/index.js");
/* harmony import */ var _permission__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @/permission */ "./src/permission.js");
/* harmony import */ var _components_UploadOne__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @/components/UploadOne */ "./src/components/UploadOne/index.vue");
/* harmony import */ var _components_UploadAws__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @/components/UploadAws */ "./src/components/UploadAws/index.vue");
/* harmony import */ var vue_json_excel__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! vue-json-excel */ "./node_modules/vue-json-excel/dist/vue-json-excel.esm.js");
/* harmony import */ var _filters__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./filters */ "./src/filters/index.js");




 // 高德地图

 // A modern alternative to CSS resets

 // tailwind css



 // global css

 // 国际化




 // icon
 // permission control

vue__WEBPACK_IMPORTED_MODULE_3__["default"].use(element_ui__WEBPACK_IMPORTED_MODULE_7___default.a, {
  i18n: (key, value) => _lang__WEBPACK_IMPORTED_MODULE_10__["default"].t(key, value)
});
vue__WEBPACK_IMPORTED_MODULE_3__["default"].use(vue_amap__WEBPACK_IMPORTED_MODULE_4___default.a);
vue_amap__WEBPACK_IMPORTED_MODULE_4___default.a.initAMapApiLoader({
  key: Object({"VUE_APP_BASE_API":"https://api-staging.lk68vip.com","VUE_APP_BASE_WEBSOCKET":"wss://api-staging.lk68vip.com","NODE_ENV":"development","BASE_URL":"/"}).VUE_APP_AMAP_JSAPI_KEY,
  plugin: ['AMap.Autocomplete', 'AMap.PlaceSearch', 'AMap.Scale', 'AMap.OverView', 'AMap.ToolBar', 'AMap.MapType', 'AMap.PolyEditor', 'AMap.CircleEditor', 'AMap.Geolocation', 'AMap.Marker'],
  uiVersion: '1.0',
  // ui库版本，不配置不加载,
  v: '1.4.10' // 默认高德 sdk 版本为 1.4.4
});
vue__WEBPACK_IMPORTED_MODULE_3__["default"].config.productionTip = false;

// 自定义上传组件

vue__WEBPACK_IMPORTED_MODULE_3__["default"].component("upload-one", _components_UploadOne__WEBPACK_IMPORTED_MODULE_16__["default"]);

vue__WEBPACK_IMPORTED_MODULE_3__["default"].component("upload-aws", _components_UploadAws__WEBPACK_IMPORTED_MODULE_17__["default"]);

// Excel 导出组件

vue__WEBPACK_IMPORTED_MODULE_3__["default"].component('download-excel', vue_json_excel__WEBPACK_IMPORTED_MODULE_18__["default"]);

// 自定义公共方法

Object.keys(_filters__WEBPACK_IMPORTED_MODULE_19__).forEach(key => {
  vue__WEBPACK_IMPORTED_MODULE_3__["default"].filter(key, _filters__WEBPACK_IMPORTED_MODULE_19__[key]);
});
new vue__WEBPACK_IMPORTED_MODULE_3__["default"]({
  el: '#app',
  router: _router__WEBPACK_IMPORTED_MODULE_12__["default"],
  store: _store__WEBPACK_IMPORTED_MODULE_13__["default"],
  i18n: _lang__WEBPACK_IMPORTED_MODULE_10__["default"],
  render: h => h(_App__WEBPACK_IMPORTED_MODULE_11__["default"])
});
