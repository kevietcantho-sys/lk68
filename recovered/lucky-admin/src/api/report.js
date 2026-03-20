__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getNewUsersReport", function() { return getNewUsersReport; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDepositsReport", function() { return getDepositsReport; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getWithdrawalsReport", function() { return getWithdrawalsReport; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getBetsReport", function() { return getBetsReport; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getPlatformPnlReport", function() { return getPlatformPnlReport; });
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");


/**
 * Get new users report
 */
function getNewUsersReport(params) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/report/new-users',
    method: 'get',
    params
  });
}

/**
 * Get deposits report
 */
function getDepositsReport(params) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/report/deposits',
    method: 'get',
    params
  });
}

/**
 * Get withdrawals report
 */
function getWithdrawalsReport(params) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/report/withdrawals',
    method: 'get',
    params
  });
}

/**
 * Get bets report
 */
function getBetsReport(params) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/report/bets',
    method: 'get',
    params
  });
}

/**
 * Get platform P&L report
 */
function getPlatformPnlReport(params) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/report/platform-pnl',
    method: 'get',
    params
  });
}
