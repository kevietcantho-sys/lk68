__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "dashboard-container"
  }, [_c("div", {
    staticClass: "section-title"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.userData")))]), _c("el-row", {
    attrs: {
      gutter: 20
    }
  }, [_c("el-col", {
    attrs: {
      xs: 24,
      sm: 12,
      md: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-s-opportunity stat-icon online-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.onlineUsers")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm.formatNumber(_vm.dashboardData.users.online_current)))]), _c("div", {
    staticClass: "stat-sub-value"
  }, [_vm._v(" " + _vm._s(_vm.$t("dashboard.lastUpdate")) + ": " + _vm._s(_vm.lastUpdateTime || "--") + " ")])])])], 1), _c("el-col", {
    attrs: {
      xs: 24,
      sm: 12,
      md: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-star-on stat-icon betting-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.todayBettingUsers")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm.dashboardData.users.today_betting))]), _c("div", {
    staticClass: "stat-compare"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("dashboard.yesterday")) + ": " + _vm._s(_vm.dashboardData.users.yesterday_betting))]), _c("span", {
    class: _vm.getCompareClass(_vm.dashboardData.users.today_betting, _vm.dashboardData.users.yesterday_betting)
  }, [_vm._v(" " + _vm._s(_vm.getCompareText(_vm.dashboardData.users.today_betting, _vm.dashboardData.users.yesterday_betting)) + " ")])])])])], 1), _c("el-col", {
    attrs: {
      xs: 24,
      sm: 12,
      md: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-user-solid stat-icon user-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.todayNewUsers")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm.dashboardData.users.today_new))]), _c("div", {
    staticClass: "stat-compare"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("dashboard.yesterday")) + ": " + _vm._s(_vm.dashboardData.users.yesterday_new))]), _c("span", {
    class: _vm.getCompareClass(_vm.dashboardData.users.today_new, _vm.dashboardData.users.yesterday_new)
  }, [_vm._v(" " + _vm._s(_vm.getCompareText(_vm.dashboardData.users.today_new, _vm.dashboardData.users.yesterday_new)) + " ")])])])])], 1), _c("el-col", {
    attrs: {
      xs: 24,
      sm: 12,
      md: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-s-custom stat-icon active-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.todayActiveUsers")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm.dashboardData.users.today_active))]), _c("div", {
    staticClass: "stat-compare"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("dashboard.yesterday")) + ": " + _vm._s(_vm.dashboardData.users.yesterday_active))]), _c("span", {
    class: _vm.getCompareClass(_vm.dashboardData.users.today_active, _vm.dashboardData.users.yesterday_active)
  }, [_vm._v(" " + _vm._s(_vm.getCompareText(_vm.dashboardData.users.today_active, _vm.dashboardData.users.yesterday_active)) + " ")])])])])], 1)], 1), _c("div", {
    staticClass: "section-title"
  }, [_vm._v(" " + _vm._s(_vm.$t("dashboard.onlineUserTrend")) + " "), _c("el-radio-group", {
    staticStyle: {
      float: "right"
    },
    attrs: {
      size: "small"
    },
    on: {
      change: _vm.loadOnlineUserTrend
    },
    model: {
      value: _vm.onlineUserTrendDays,
      callback: function ($$v) {
        _vm.onlineUserTrendDays = $$v;
      },
      expression: "onlineUserTrendDays"
    }
  }, [_c("el-radio-button", {
    attrs: {
      label: 1
    }
  }, [_vm._v(_vm._s(_vm.$t("dashboard.days1")))]), _c("el-radio-button", {
    attrs: {
      label: 7
    }
  }, [_vm._v(_vm._s(_vm.$t("dashboard.days7")))]), _c("el-radio-button", {
    attrs: {
      label: 15
    }
  }, [_vm._v(_vm._s(_vm.$t("dashboard.days15")))])], 1)], 1), _c("el-card", [_c("div", {
    ref: "onlineUserChart",
    staticStyle: {
      width: "100%",
      height: "320px"
    }
  })]), _c("div", {
    staticClass: "section-title"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.financialData")))]), _c("el-row", {
    attrs: {
      gutter: 20
    }
  }, [_c("el-col", {
    attrs: {
      xs: 24,
      sm: 12,
      md: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-coin stat-icon profit-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.todayPlatformPnl")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value",
    class: _vm.dashboardData.profit.today >= 0 ? "profit-positive" : "profit-negative"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.dashboardData.profit.today)) + " ")]), _c("div", {
    staticClass: "stat-compare"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("dashboard.yesterday")) + ": " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.dashboardData.profit.yesterday)))]), _c("span", {
    class: _vm.getCompareClass(_vm.dashboardData.profit.today, _vm.dashboardData.profit.yesterday)
  }, [_vm._v(" " + _vm._s(_vm.getCompareText(_vm.dashboardData.profit.today, _vm.dashboardData.profit.yesterday)) + " ")])])])])], 1), _c("el-col", {
    attrs: {
      xs: 24,
      sm: 12,
      md: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-data-line stat-icon bet-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.todayBetAmount")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.dashboardData.bets.today_amount)))]), _c("div", {
    staticClass: "stat-compare"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("dashboard.yesterday")) + ": " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.dashboardData.bets.yesterday_amount)))]), _c("span", {
    class: _vm.getCompareClass(_vm.dashboardData.bets.today_amount, _vm.dashboardData.bets.yesterday_amount)
  }, [_vm._v(" " + _vm._s(_vm.getCompareText(_vm.dashboardData.bets.today_amount, _vm.dashboardData.bets.yesterday_amount)) + " ")])])])])], 1), _c("el-col", {
    attrs: {
      xs: 24,
      sm: 12,
      md: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-wallet stat-icon deposit-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.todayDepositAmount")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.dashboardData.deposits.today_amount)))]), _c("div", {
    staticClass: "stat-compare"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("dashboard.yesterday")) + ": " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.dashboardData.deposits.yesterday_amount)))]), _c("span", {
    class: _vm.getCompareClass(_vm.dashboardData.deposits.today_amount, _vm.dashboardData.deposits.yesterday_amount)
  }, [_vm._v(" " + _vm._s(_vm.getCompareText(_vm.dashboardData.deposits.today_amount, _vm.dashboardData.deposits.yesterday_amount)) + " ")])])])])], 1), _c("el-col", {
    attrs: {
      xs: 24,
      sm: 12,
      md: 6
    }
  }, [_c("el-card", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-header"
  }, [_c("i", {
    staticClass: "el-icon-bank-card stat-icon withdraw-icon"
  }), _c("span", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.todayWithdrawAmount")))])]), _c("div", {
    staticClass: "stat-content"
  }, [_c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.dashboardData.withdraws.today_amount)))]), _c("div", {
    staticClass: "stat-compare"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("dashboard.yesterday")) + ": " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.dashboardData.withdraws.yesterday_amount)))]), _c("span", {
    class: _vm.getCompareClass(_vm.dashboardData.withdraws.today_amount, _vm.dashboardData.withdraws.yesterday_amount)
  }, [_vm._v(" " + _vm._s(_vm.getCompareText(_vm.dashboardData.withdraws.today_amount, _vm.dashboardData.withdraws.yesterday_amount)) + " ")])])])])], 1)], 1), _c("div", {
    staticClass: "section-title"
  }, [_vm._v(" " + _vm._s(_vm.$t("dashboard.pnlTrend")) + " "), _c("el-radio-group", {
    staticStyle: {
      float: "right"
    },
    attrs: {
      size: "small"
    },
    on: {
      change: _vm.loadTrendData
    },
    model: {
      value: _vm.trendDays,
      callback: function ($$v) {
        _vm.trendDays = $$v;
      },
      expression: "trendDays"
    }
  }, [_c("el-radio-button", {
    attrs: {
      label: 7
    }
  }, [_vm._v(_vm._s(_vm.$t("dashboard.days7")))]), _c("el-radio-button", {
    attrs: {
      label: 15
    }
  }, [_vm._v(_vm._s(_vm.$t("dashboard.days15")))]), _c("el-radio-button", {
    attrs: {
      label: 30
    }
  }, [_vm._v(_vm._s(_vm.$t("dashboard.days30")))])], 1)], 1), _c("el-card", [_c("div", {
    ref: "trendChart",
    staticStyle: {
      width: "100%",
      height: "400px"
    }
  })]), _c("div", {
    staticClass: "section-title"
  }, [_vm._v(_vm._s(_vm.$t("dashboard.tableStatus")))]), _c("el-card", [_c("el-table", {
    staticStyle: {
      width: "100%"
    },
    attrs: {
      data: _vm.dashboardData.tables,
      border: "",
      stripe: "",
      "default-sort": {
        prop: "platform_profit",
        order: "descending"
      }
    }
  }, [_c("el-table-column", {
    attrs: {
      prop: "table_name",
      label: _vm.$t("dashboard.tableName"),
      "min-width": "100"
    }
  }), _c("el-table-column", {
    attrs: {
      prop: "game_type",
      label: _vm.$t("dashboard.gameType"),
      "min-width": "100"
    }
  }), _c("el-table-column", {
    attrs: {
      prop: "round_count",
      label: _vm.$t("dashboard.roundCount"),
      "min-width": "100",
      sortable: ""
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            type: "info",
            size: "small"
          }
        }, [_vm._v(_vm._s(scope.row.round_count))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "user_count",
      label: _vm.$t("dashboard.userCount"),
      "min-width": "100",
      sortable: ""
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            type: "primary",
            size: "small"
          }
        }, [_vm._v(_vm._s(scope.row.user_count))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "total_bet_amount",
      label: _vm.$t("dashboard.totalBetAmount"),
      "min-width": "100",
      sortable: ""
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          staticClass: "amount-text"
        }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(scope.row.total_bet_amount)))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "user_profit",
      label: _vm.$t("dashboard.userTotalPnl"),
      "min-width": "100",
      sortable: ""
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          class: scope.row.user_profit >= 0 ? "profit-positive" : "profit-negative"
        }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.user_profit)) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "platform_profit",
      label: _vm.$t("dashboard.platformPnl"),
      "min-width": "100",
      sortable: ""
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          class: scope.row.platform_profit >= 0 ? "profit-positive" : "profit-negative"
        }, [_c("strong", [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(scope.row.platform_profit)))])])];
      }
    }])
  })], 1), _vm.dashboardData.tables.length === 0 ? _c("div", {
    staticClass: "empty-data"
  }, [_c("i", {
    staticClass: "el-icon-info"
  }), _c("p", [_vm._v(_vm._s(_vm.$t("dashboard.noTableData")))])]) : _vm._e()], 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;
