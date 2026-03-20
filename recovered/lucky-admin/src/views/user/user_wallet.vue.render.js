__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "app-container"
  }, [_c("el-row", {
    staticStyle: {
      "margin-bottom": "20px"
    },
    attrs: {
      gutter: 20
    }
  }, [_c("el-col", {
    attrs: {
      span: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-wallet stat-icon wallet-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("user.totalBalance")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.stat.total_balance)))])])])], 1), _c("el-col", {
    attrs: {
      span: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-trophy stat-icon whale-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("user.whaleTop10")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.stat.whale_top10)))])])])], 1), _c("el-col", {
    attrs: {
      span: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-medal stat-icon whale-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("user.whaleTop50")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.stat.whale_top50)))])])])], 1), _c("el-col", {
    attrs: {
      span: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-star-off stat-icon whale-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("user.whaleTop100")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.stat.whale_top100)))])])])], 1)], 1), _c("div", {
    staticClass: "filter-container"
  }, [_c("el-input", {
    staticClass: "filter-item",
    staticStyle: {
      width: "200px"
    },
    attrs: {
      placeholder: "User ID",
      size: "small",
      clearable: ""
    },
    model: {
      value: _vm.listQuery.user_id,
      callback: function ($$v) {
        _vm.$set(_vm.listQuery, "user_id", $$v);
      },
      expression: "listQuery.user_id"
    }
  }), _c("el-input", {
    staticClass: "filter-item",
    staticStyle: {
      width: "200px"
    },
    attrs: {
      placeholder: _vm.$t("user.username"),
      size: "small",
      clearable: ""
    },
    model: {
      value: _vm.listQuery.username,
      callback: function ($$v) {
        _vm.$set(_vm.listQuery, "username", $$v);
      },
      expression: "listQuery.username"
    }
  }), _c("el-input", {
    staticClass: "filter-item",
    staticStyle: {
      width: "200px"
    },
    attrs: {
      placeholder: _vm.$t("user.phone"),
      size: "small",
      clearable: ""
    },
    model: {
      value: _vm.listQuery.phone,
      callback: function ($$v) {
        _vm.$set(_vm.listQuery, "phone", $$v);
      },
      expression: "listQuery.phone"
    }
  }), _c("el-button", {
    staticClass: "filter-item",
    attrs: {
      size: "small",
      type: "primary",
      icon: "el-icon-search"
    },
    on: {
      click: _vm.handleFilter
    }
  }, [_vm._v(_vm._s(_vm.$t("common.search")))])], 1), _c("el-table", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.listLoading,
      expression: "listLoading"
    }],
    attrs: {
      data: _vm.list,
      size: "large",
      "element-loading-text": "Loading",
      border: "",
      fit: "",
      "highlight-current-row": ""
    }
  }, [_c("el-table-column", {
    attrs: {
      label: _vm.$t("userWallet.userId"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.user_id) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("user.username"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.user ? scope.row.user.username : "-") + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("user.phone"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.user ? scope.row.user.phone : "-") + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userWallet.balance"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          staticClass: "balance"
        }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(scope.row.balance)))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userWallet.frozenBalance"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          staticClass: "balance"
        }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(scope.row.frozen_balance)))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userWallet.totalBalance"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          staticClass: "balance total-balance"
        }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(scope.row.total_balance)))])];
      }
    }])
  })], 1), _c("div", {
    staticClass: "pagination-container"
  }, [_c("el-pagination", {
    attrs: {
      "current-page": _vm.listQuery.page,
      "page-sizes": [10, 20, 30, 50, 100],
      "page-size": _vm.listQuery.limit,
      total: _vm.total,
      background: "",
      layout: "total, sizes, prev, pager, next, jumper"
    },
    on: {
      "size-change": _vm.handleSizeChange,
      "current-change": _vm.handleCurrentChange
    }
  })], 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;
