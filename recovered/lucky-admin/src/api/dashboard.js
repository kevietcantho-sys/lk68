__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDashboardOverview", function() { return getDashboardOverview; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDashboardPnlTrend", function() { return getDashboardPnlTrend; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDashboardOnlineUserTrend", function() { return getDashboardOnlineUserTrend; });
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");


/**
 * 获取Dashboard总览数据
 */
function getDashboardOverview() {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/dashboard/overview',
    method: 'get'
  });
}

/**
 * 获取盈亏趋势数据
 * @param {number} days - 天数（7/15/30）
 */
function getDashboardPnlTrend(days = 7) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/dashboard/pnl-trend',
    method: 'get',
    params: {
      days
    }
  });
}

/**
 * 获取在线用户趋势数据
 * @param {number} hours - 小时数，默认 24 小时
 */
function getDashboardOnlineUserTrend(options = {}) {
  const params = {};
  if (typeof options === 'number') {
    params.hours = options;
  } else if (options && typeof options === 'object') {
    const {
      hours,
      days
    } = options;
    if (typeof hours === 'number') {
      params.hours = hours;
    }
    if (typeof days === 'number') {
      params.days = days;
    }
  }
  if (!('hours' in params) && !('days' in params)) {
    params.hours = 24;
  }
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
    url: '/api/admin/dashboard/online-users/trend',
    method: 'get',
    params
  });
}
