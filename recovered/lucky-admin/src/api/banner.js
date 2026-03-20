__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fetchBannerList", function() { return fetchBannerList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fetchBannerDetail", function() { return fetchBannerDetail; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createBanner", function() { return createBanner; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "updateBanner", function() { return updateBanner; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "deleteBanner", function() { return deleteBanner; });
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");

function fetchBannerList(params) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/banner/list',
    method: 'get',
    params
  });
}
function fetchBannerDetail(id) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/banner/detail',
    method: 'get',
    params: {
      id
    }
  });
}
function createBanner(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/banner/create',
    method: 'post',
    data
  });
}
function updateBanner(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/banner/update',
    method: 'post',
    data
  });
}
function deleteBanner(id) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/banner/delete',
    method: 'post',
    data: {
      id
    }
  });
}
