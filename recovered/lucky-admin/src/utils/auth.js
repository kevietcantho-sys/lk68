__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getToken", function() { return getToken; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setToken", function() { return setToken; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "removeToken", function() { return removeToken; });
/* harmony import */ var js_cookie__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! js-cookie */ "./node_modules/js-cookie/src/js.cookie.js");
/* harmony import */ var js_cookie__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(js_cookie__WEBPACK_IMPORTED_MODULE_0__);

const TokenKey = 'Admin-Token';
function getToken() {
  return sessionStorage.getItem(TokenKey) || js_cookie__WEBPACK_IMPORTED_MODULE_0___default.a.get(TokenKey);
}
function setToken(token, keepLogin) {
  if (keepLogin) {
    // 保持登录，token在15天内有效
    return js_cookie__WEBPACK_IMPORTED_MODULE_0___default.a.set(TokenKey, token, {
      expires: 15
    });
  }
  // 不保持登录，token在session周期内有效
  return sessionStorage.setItem(TokenKey, token);
}
function removeToken() {
  sessionStorage.removeItem(TokenKey);
  js_cookie__WEBPACK_IMPORTED_MODULE_0___default.a.remove(TokenKey);
  return;
}
