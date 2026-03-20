__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "report-container"
  }, [_c("el-card", {
    staticClass: "chart-card"
  }, [_c("div", {
    staticClass: "chart-header"
  }, [_c("span", {
    staticClass: "chart-title"
  }, [_c("i", {
    staticClass: "el-icon-data-line",
    staticStyle: {
      "margin-right": "8px"
    }
  }), _vm._v(" " + _vm._s(_vm.$t("report.trendChart")) + " ")]), _c("el-button-group", [_c("el-button", {
    attrs: {
      type: _vm.chartDays === 7 ? "primary" : "default",
      size: "small"
    },
    on: {
      click: function ($event) {
        return _vm.setChartRange(7);
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("dashboard.days7")) + " ")]), _c("el-button", {
    attrs: {
      type: _vm.chartDays === 15 ? "primary" : "default",
      size: "small"
    },
    on: {
      click: function ($event) {
        return _vm.setChartRange(15);
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("dashboard.days15")) + " ")]), _c("el-button", {
    attrs: {
      type: _vm.chartDays === 30 ? "primary" : "default",
      size: "small"
    },
    on: {
      click: function ($event) {
        return _vm.setChartRange(30);
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("dashboard.days30")) + " ")])], 1)], 1), _c("div", {
    ref: "chart",
    staticStyle: {
      width: "100%",
      height: "400px"
    }
  })]), _c("el-card", [_c("div", {
    staticClass: "filter-section"
  }, [_c("el-date-picker", {
    attrs: {
      type: "daterange",
      size: "small",
      "range-separator": _vm.$t("common.to"),
      "start-placeholder": _vm.$t("report.startDate"),
      "end-placeholder": _vm.$t("report.endDate"),
      "value-format": "yyyy-MM-dd"
    },
    model: {
      value: _vm.filterDateRange,
      callback: function ($$v) {
        _vm.filterDateRange = $$v;
      },
      expression: "filterDateRange"
    }
  }), _c("el-select", {
    attrs: {
      size: "small",
      clearable: "",
      placeholder: _vm.$t("game.selectGameType")
    },
    on: {
      change: _vm.handleGameTypeChange
    },
    model: {
      value: _vm.filterGameType,
      callback: function ($$v) {
        _vm.filterGameType = $$v;
      },
      expression: "filterGameType"
    }
  }, [_c("el-option", {
    attrs: {
      label: _vm.$t("game.cockfight"),
      value: "cockfight"
    }
  }), _c("el-option", {
    attrs: {
      label: _vm.$t("game.sicbo"),
      value: "sicbo"
    }
  })], 1), _c("el-select", {
    attrs: {
      size: "small",
      clearable: "",
      filterable: "",
      loading: _vm.tableLoading,
      placeholder: _vm.$t("game.selectTable")
    },
    model: {
      value: _vm.filterTableId,
      callback: function ($$v) {
        _vm.filterTableId = $$v;
      },
      expression: "filterTableId"
    }
  }, _vm._l(_vm.filteredTables, function (table) {
    return _c("el-option", {
      key: table.id,
      attrs: {
        label: table.name,
        value: table.id
      }
    });
  }), 1), _vm.filterGameType === "sicbo" ? _c("el-select", {
    attrs: {
      size: "small",
      multiple: "",
      clearable: "",
      "collapse-tags": "",
      placeholder: _vm.$t("game.betOption")
    },
    model: {
      value: _vm.filterSicboOptions,
      callback: function ($$v) {
        _vm.filterSicboOptions = $$v;
      },
      expression: "filterSicboOptions"
    }
  }, _vm._l(_vm.sicboBetOptions, function (option) {
    return _c("el-option", {
      key: option.value,
      attrs: {
        label: _vm.$t(option.labelKey),
        value: option.value
      }
    });
  }), 1) : _vm._e(), _c("el-input", {
    staticStyle: {
      width: "160px"
    },
    attrs: {
      size: "small",
      clearable: "",
      placeholder: _vm.$t("game.roundNumberFrom")
    },
    model: {
      value: _vm.filterRoundNumberFrom,
      callback: function ($$v) {
        _vm.filterRoundNumberFrom = $$v;
      },
      expression: "filterRoundNumberFrom"
    }
  }), _c("span", {
    staticStyle: {
      color: "#909399"
    }
  }, [_vm._v(_vm._s(_vm.$t("common.to")))]), _c("el-input", {
    staticStyle: {
      width: "160px"
    },
    attrs: {
      size: "small",
      clearable: "",
      placeholder: _vm.$t("game.roundNumberTo")
    },
    model: {
      value: _vm.filterRoundNumberTo,
      callback: function ($$v) {
        _vm.filterRoundNumberTo = $$v;
      },
      expression: "filterRoundNumberTo"
    }
  }), _c("el-button", {
    staticStyle: {
      "margin-left": "10px"
    },
    attrs: {
      type: "primary",
      icon: "el-icon-search",
      size: "small"
    },
    on: {
      click: _vm.handleFilter
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.search")) + " ")]), _c("el-button", {
    attrs: {
      type: "success",
      icon: "el-icon-download",
      size: "small"
    },
    on: {
      click: _vm.exportData
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("report.export")) + " ")]), _c("download-excel", {
    ref: "excelExport",
    staticStyle: {
      display: "none"
    },
    attrs: {
      data: _vm.excelData,
      fields: _vm.excelFields,
      name: `bets-${_vm.filterDateRange ? _vm.filterDateRange[0] : ""}-${_vm.filterDateRange ? _vm.filterDateRange[1] : ""}.xls`
    }
  })], 1), _c("el-table", {
    attrs: {
      data: _vm.filterData.daily_data,
      border: "",
      stripe: ""
    }
  }, [_c("el-table-column", {
    attrs: {
      label: _vm.$t("game.gameType"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm.displayGameType || "-") + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.tableName"),
      "min-width": "140"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm.displayTableName) + " ")];
      }
    }])
  }), _vm.filterData.game_type_code === "sicbo" ? _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betOption"),
      "min-width": "160"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm.betFilterDisplay || "-") + " ")];
      }
    }], null, false, 2001668665)
  }) : _vm._e(), _c("el-table-column", {
    attrs: {
      prop: "date",
      label: _vm.$t("report.date"),
      "min-width": "120"
    }
  }), _c("el-table-column", {
    attrs: {
      prop: "user_count",
      label: _vm.$t("report.userCount"),
      "min-width": "100"
    }
  }), _c("el-table-column", {
    attrs: {
      prop: "total_bet_amount",
      label: _vm.$t("report.totalBetAmount"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.total_bet_amount)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "total_win_amount",
      label: _vm.$t("report.totalWinAmount"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          staticStyle: {
            color: "#67C23A"
          }
        }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(scope.row.total_win_amount)))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "total_loss_amount",
      label: _vm.$t("report.totalLossAmount"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          staticStyle: {
            color: "#F56C6C"
          }
        }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(scope.row.total_loss_amount)))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("report.platformProfitLoss"),
      "min-width": "140"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          style: {
            color: scope.row.total_loss_amount - scope.row.total_win_amount >= 0 ? "#67C23A" : "#F56C6C"
          }
        }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.total_loss_amount - scope.row.total_win_amount)) + " ")])];
      }
    }])
  })], 1), _vm.filterData.daily_data.length === 0 && !_vm.isFirstLoad ? _c("el-empty", {
    attrs: {
      description: _vm.$t("report.noData")
    }
  }) : _vm._e()], 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;
