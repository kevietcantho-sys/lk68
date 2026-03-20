__webpack_require__.r(__webpack_exports__);
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! axios */ "./node_modules/axios/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var element_ui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! element-ui */ "./node_modules/element-ui/lib/element-ui.common.js");
/* harmony import */ var element_ui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(element_ui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/store */ "./src/store/index.js");
/* harmony import */ var _utils_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/utils/auth */ "./src/utils/auth.js");





// 创建axios实例
const service = axios__WEBPACK_IMPORTED_MODULE_0___default.a.create({
  baseURL: "https://api-staging.lk68vip.com",
  // api的base_url
  timeout: 50000 // 请求超时时间
});

// request拦截器
service.interceptors.request.use(config => {
  if (_store__WEBPACK_IMPORTED_MODULE_2__["default"].getters.token) {
    config.headers['Authorization'] = 'Bearer ' + Object(_utils_auth__WEBPACK_IMPORTED_MODULE_3__["getToken"])(); // 让每个请求携带自定义token 请根据实际情况自行修改
  }
  // Add language header
  const locale = localStorage.getItem('locale') || 'vi-VN';
  config.headers['lang'] = locale;
  config.headers['Cache-Control'] = 'no-cache';
  return config;
}, error => {
  // Do something with request error
  console.log(error); // for debug
  Promise.reject(error);
});

// respone拦截器
service.interceptors.response.use(response => {
  /**
   * code为非20000是抛错 可结合自己业务进行修改
   */
  const res = response.data;
  if (res.code !== 0) {
    Object(element_ui__WEBPACK_IMPORTED_MODULE_1__["Message"])({
      message: res.msg,
      type: 'error',
      duration: 3 * 1000
    });

    // 50008:非法的token; 50012:其他客户端登录了;  50014:Token 过期了;
    if (res.code === 401) {
      setTimeout(() => {
        _store__WEBPACK_IMPORTED_MODULE_2__["default"].dispatch('FedLogOut').then(() => {
          location.reload(); // 为了重新实例化vue-router对象 避免bug
        });
      }, 1500);
    }
    return Promise.reject('error');
  } else {
    return response.data;
  }
}, error => {
  console.log(error); // for debug
  let msg = '网络出错了';
  if (error.response && error.response.data && error.response.data.msg) {
    msg = error.response.data.msg;
  }
  Object(element_ui__WEBPACK_IMPORTED_MODULE_1__["Message"])({
    message: msg,
    type: 'error',
    duration: 5 * 1000
  });
  return Promise.reject(error);
});
/* harmony default export */ __webpack_exports__["default"] = (service);
