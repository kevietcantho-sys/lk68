__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getQiniuToken", function() { return getQiniuToken; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getS3UploadUrl", function() { return getS3UploadUrl; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getVerifyCode", function() { return getVerifyCode; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "sendSmsCode", function() { return sendSmsCode; });
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");

function getQiniuToken() {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/common/upload/token',
    method: 'get',
    params: {}
  });
}
function getS3UploadUrl(filename, filetype) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/upload/s3-presigned-url',
    method: 'get',
    params: {
      filename: filename,
      filetype: encodeURIComponent(filetype)
    }
  });
}
function getVerifyCode(key) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/common/verify/code',
    method: 'get',
    params: {
      key: key
    }
  });
}
function sendSmsCode(phone) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/common/sms/code',
    method: 'get',
    params: {
      phone: phone
    }
  });
}
