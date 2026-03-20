__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "dateTimeFormat", function() { return dateTimeFormat; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "timeFormat", function() { return timeFormat; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "dateFormat", function() { return dateFormat; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "timeAgo", function() { return timeAgo; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "numberFormatter", function() { return numberFormatter; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "toThousandFilter", function() { return toThousandFilter; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "formatCurrency", function() { return formatCurrency; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "formatCurrencySymbol", function() { return formatCurrencySymbol; });
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! moment */ "./node_modules/moment/moment.js");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var numbro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! numbro */ "./node_modules/numbro/dist/es/numbro.js");



// Register Vietnamese locale
numbro__WEBPACK_IMPORTED_MODULE_1__["default"].registerLanguage({
  languageTag: 'vi-VN',
  delimiters: {
    thousands: '.',
    decimal: ','
  },
  abbreviations: {
    thousand: 'k',
    million: 'm',
    billion: 'b',
    trillion: 't'
  },
  ordinal: () => '.',
  currency: {
    // symbol: '₫',
    symbol: '',
    position: 'postfix',
    code: 'VND'
  },
  formats: {
    fourDigits: {
      totalLength: 4,
      spaceSeparated: false,
      average: false
    },
    fullWithTwoDecimals: {
      output: 'currency',
      mantissa: 2,
      spaceSeparated: true,
      thousandSeparated: true
    },
    fullWithTwoDecimalsNoCurrency: {
      mantissa: 2,
      thousandSeparated: true
    },
    fullWithNoDecimals: {
      output: 'currency',
      spaceSeparated: true,
      thousandSeparated: true,
      mantissa: 0
    }
  }
});

// Set Vietnamese as default language
numbro__WEBPACK_IMPORTED_MODULE_1__["default"].setLanguage('vi-VN');
function dateTimeFormat(value) {
  if (!value) {
    return '-';
  }
  return moment__WEBPACK_IMPORTED_MODULE_0___default()(value).format('YYYY-MM-DD HH:mm:ss');
}
function timeFormat(value) {
  if (!value) {
    return '';
  }
  return moment__WEBPACK_IMPORTED_MODULE_0___default()(value).format('HH:mm:ss');
}
function dateFormat(value) {
  if (!value) {
    return '';
  }
  return moment__WEBPACK_IMPORTED_MODULE_0___default()(value).format('YYYY-MM-DD');
}
function pluralize(time, label) {
  if (time === 1) {
    return time + label;
  }
  return time + label + 's';
}
function timeAgo(time) {
  const between = Date.now() / 1000 - Number(time);
  if (between < 3600) {
    return pluralize(~~(between / 60), ' minute');
  } else if (between < 86400) {
    return pluralize(~~(between / 3600), ' hour');
  } else {
    return pluralize(~~(between / 86400), ' day');
  }
}

/* 数字 格式化*/
function numberFormatter(num, digits) {
  const si = [{
    value: 1E18,
    symbol: 'E'
  }, {
    value: 1E15,
    symbol: 'P'
  }, {
    value: 1E12,
    symbol: 'T'
  }, {
    value: 1E9,
    symbol: 'G'
  }, {
    value: 1E6,
    symbol: 'M'
  }, {
    value: 1E3,
    symbol: 'k'
  }];
  for (let i = 0; i < si.length; i++) {
    if (num >= si[i].value) {
      return (num / si[i].value + 0.1).toFixed(digits).replace(/\.0+$|(\.[0-9]*[1-9])0+$/, '$1') + si[i].symbol;
    }
  }
  return num.toString();
}
function toThousandFilter(num) {
  return (+num || 0).toString().replace(/^-?\d+/g, m => m.replace(/(?=(?!\b)(\d{3})+$)/g, ','));
}
const formatCurrency = (value, mantissa = 3) => {
  if (!value) return 0;
  return Object(numbro__WEBPACK_IMPORTED_MODULE_1__["default"])(Number(value) || 0).formatCurrency({
    mantissa: mantissa,
    optionalMantissa: false,
    trimMantissa: false,
    thousandSeparated: true,
    // currencySymbol: ' ',
    currencyPosition: 'infix'
  });
};
const formatCurrencySymbol = (value, mantissa = 3) => {
  if (!value) return 0;
  return Object(numbro__WEBPACK_IMPORTED_MODULE_1__["default"])(Number(value) || 0).formatCurrency({
    mantissa: mantissa,
    optionalMantissa: false,
    trimMantissa: false,
    thousandSeparated: true,
    currencySymbol: 'S',
    currencyPosition: 'postfix',
    spaceSeparatedCurrency: true
  });
};
