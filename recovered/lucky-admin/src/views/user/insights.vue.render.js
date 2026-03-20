__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "app-container user-insights"
  }, [_c("el-page-header", {
    staticClass: "page-header",
    attrs: {
      content: _vm.$t("userInsights.pageTitle")
    },
    on: {
      back: _vm.handleBack
    }
  }), _c("div", {
    staticClass: "search-bar"
  }, [_c("el-form", {
    attrs: {
      inline: ""
    },
    nativeOn: {
      submit: function ($event) {
        $event.preventDefault();
        return _vm.handleSearch.apply(null, arguments);
      }
    }
  }, [_c("el-form-item", [_c("el-input", {
    attrs: {
      type: "text",
      placeholder: _vm.$t("userInsights.filters.userIdPlaceholder"),
      clearable: ""
    },
    on: {
      input: function ($event) {
        _vm.searchUserId = _vm.searchUserId.replace(/[^\d]/g, "");
      }
    },
    nativeOn: {
      keyup: function ($event) {
        if (!$event.type.indexOf("key") && _vm._k($event.keyCode, "enter", 13, $event.key, "Enter")) return null;
        return _vm.handleSearch.apply(null, arguments);
      }
    },
    model: {
      value: _vm.searchUserId,
      callback: function ($$v) {
        _vm.searchUserId = $$v;
      },
      expression: "searchUserId"
    }
  })], 1), _c("el-form-item", [_c("el-button", {
    attrs: {
      type: "primary",
      icon: "el-icon-search"
    },
    on: {
      click: _vm.handleSearch
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.search")) + " ")])], 1)], 1)], 1), _vm.loading ? _c("el-skeleton", {
    attrs: {
      rows: 8,
      animated: ""
    }
  }) : _vm.summary ? _c("div", [_c("el-row", {
    staticClass: "section-row",
    attrs: {
      gutter: 20
    }
  }, [_c("el-col", {
    attrs: {
      xs: 24,
      sm: 24,
      md: 8
    }
  }, [_c("el-card", {
    staticClass: "section-card profile-card equal-card",
    attrs: {
      shadow: "hover"
    }
  }, [_c("div", {
    staticClass: "card-header",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.sections.profileSnapshot")))]), _c("el-tag", {
    attrs: {
      type: _vm.accountStatusTagType,
      size: "mini"
    }
  }, [_vm._v(" " + _vm._s(_vm.$t(`userInsights.accountStatus.${_vm.summary.profile.status}`)) + " ")])], 1), _c("div", {
    staticClass: "profile-body"
  }, [_c("el-descriptions", {
    attrs: {
      title: _vm.summary.profile.username,
      column: 1,
      size: "small"
    }
  }, [_c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.labels.userId")
    }
  }, [_vm._v(" " + _vm._s(_vm.summary.profile.id) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.labels.realname")
    }
  }, [_vm._v(" " + _vm._s(_vm.summary.profile.realname || "-") + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.labels.phone")
    }
  }, [_vm._v(" " + _vm._s(_vm.summary.profile.country_code) + " " + _vm._s(_vm.summary.profile.phone || "-") + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.labels.email")
    }
  }, [_vm._v(" " + _vm._s(_vm.summary.profile.email || "-") + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.labels.invitationCode")
    }
  }, [_vm._v(" " + _vm._s(_vm.summary.profile.invitation_code || "-") + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.labels.referrer")
    }
  }, [_vm.summary.profile.parent ? _c("span", [_vm._v(" " + _vm._s(_vm.summary.profile.parent.username) + " (ID: " + _vm._s(_vm.summary.profile.parent.id) + ") ")]) : _c("span", [_vm._v("-")])]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.labels.accountAge")
    }
  }, [_vm._v(" " + _vm._s(_vm.summary.profile.account_age_days) + " " + _vm._s(_vm.$t("userInsights.labels.days")) + " ")])], 1)], 1)])], 1), _c("el-col", {
    attrs: {
      xs: 24,
      sm: 24,
      md: 16
    }
  }, [_c("el-card", {
    staticClass: "section-card equal-card",
    attrs: {
      shadow: "hover"
    }
  }, [_c("div", {
    staticClass: "card-header",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.sections.walletOverview")))])]), _c("el-row", {
    staticClass: "stat-row",
    attrs: {
      gutter: 16
    }
  }, [_c("el-col", {
    attrs: {
      xs: 12,
      sm: 8
    }
  }, [_c("div", {
    staticClass: "stat-card primary"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.wallet.balance")))]), _c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.wallet.balance)))])])]), _c("el-col", {
    attrs: {
      xs: 12,
      sm: 8
    }
  }, [_c("div", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.wallet.frozen")))]), _c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.wallet.frozen_balance)))])])]), _c("el-col", {
    attrs: {
      xs: 12,
      sm: 8
    }
  }, [_c("div", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.wallet.bonus")))]), _c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.wallet.bonus_balance)))])])]), _c("el-col", {
    attrs: {
      xs: 12,
      sm: 8
    }
  }, [_c("div", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.wallet.totalDeposit")))]), _c("div", {
    staticClass: "stat-value"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.wallet.total_deposit_amount)) + " "), _c("span", {
    staticClass: "stat-extra"
  }, [_vm._v(" " + _vm._s(_vm.$t("userInsights.labels.count", {
    count: _vm.summary.wallet.total_deposit_count
  })) + " ")])])])]), _c("el-col", {
    attrs: {
      xs: 12,
      sm: 8
    }
  }, [_c("div", {
    staticClass: "stat-card"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.wallet.totalWithdraw")))]), _c("div", {
    staticClass: "stat-value"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.wallet.total_withdraw_amount)) + " "), _c("span", {
    staticClass: "stat-extra"
  }, [_vm._v(" " + _vm._s(_vm.$t("userInsights.labels.count", {
    count: _vm.summary.wallet.total_withdraw_count
  })) + " ")])])])]), _c("el-col", {
    attrs: {
      xs: 12,
      sm: 8
    }
  }, [_c("div", {
    staticClass: "stat-card warning"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.wallet.outstandingWithdraw")))]), _c("div", {
    staticClass: "stat-value"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.wallet.outstanding_withdraw.amount)) + " "), _c("span", {
    staticClass: "stat-extra"
  }, [_vm._v(" " + _vm._s(_vm.$t("userInsights.labels.count", {
    count: _vm.summary.wallet.outstanding_withdraw.count
  })) + " ")])])])])], 1)], 1)], 1)], 1), _c("el-row", {
    staticClass: "section-row",
    attrs: {
      gutter: 20
    }
  }, [_c("el-col", {
    attrs: {
      xs: 24,
      sm: 24,
      md: 12
    }
  }, [_c("el-card", {
    staticClass: "section-card equal-card",
    attrs: {
      shadow: "hover"
    }
  }, [_c("div", {
    staticClass: "card-header",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.sections.bettingInsights")))]), _vm.summary.betting.streak ? _c("span", {
    staticClass: "streak-tag"
  }, [_c("el-tag", {
    attrs: {
      size: "mini",
      type: "info"
    }
  }, [_vm._v(" " + _vm._s(_vm.getStreakLabel(_vm.summary.betting.streak)) + " ")])], 1) : _vm._e()]), _c("div", {
    staticClass: "stat-row compact"
  }, [_c("div", {
    staticClass: "stat-card info"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.betting.totalBetAmount")))]), _c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.betting.summary.total_bet_amount)))])]), _c("div", {
    staticClass: "stat-card",
    class: _vm.summary.betting.summary.net_pnl >= 0 ? "success-card" : "danger-card"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.betting.netPnL")))]), _c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.betting.summary.net_pnl)))])]), _c("div", {
    staticClass: "stat-card info"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.betting.winRate")))]), _c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm.formatPercent(_vm.summary.betting.summary.win_rate)))])])]), _c("el-descriptions", {
    attrs: {
      column: 1,
      size: "small"
    }
  }, [_c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.betting.totalBets")
    }
  }, [_vm._v(" " + _vm._s(_vm.formatNumber(_vm.summary.betting.summary.total_bet_count)) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.betting.totalBetAmount")
    }
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.betting.summary.total_bet_amount)) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.betting.netPnL")
    }
  }, [_c("span", {
    class: _vm.summary.betting.summary.net_pnl >= 0 ? "text-success" : "text-danger"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.betting.summary.net_pnl)) + " ")])]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.betting.winRate")
    }
  }, [_vm._v(" " + _vm._s(_vm.formatPercent(_vm.summary.betting.summary.win_rate)) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.betting.averageBet")
    }
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.betting.summary.average_bet)) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.betting.maxBet")
    }
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.summary.betting.summary.max_bet)) + " ")])], 1)], 1)], 1), _c("el-col", {
    attrs: {
      xs: 24,
      sm: 24,
      md: 12
    }
  }, [_c("el-card", {
    staticClass: "section-card equal-card",
    attrs: {
      shadow: "hover"
    }
  }, [_c("div", {
    staticClass: "card-header",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.sections.securityCompliance")))])]), _c("div", {
    staticClass: "stat-row compact"
  }, [_c("div", {
    staticClass: "stat-card warning"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.security.failedLoginCount")))]), _c("div", {
    staticClass: "stat-value"
  }, [_vm._v(_vm._s(_vm.summary.security.failed_login_count))])]), _c("div", {
    staticClass: "stat-card info"
  }, [_c("div", {
    staticClass: "stat-label"
  }, [_vm._v(_vm._s(_vm.$t("userInsights.security.lastLoginTime")))]), _c("div", {
    staticClass: "stat-value small-value"
  }, [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(_vm.summary.profile.last_login ? _vm.summary.profile.last_login.login_time : _vm.summary.profile.last_login_at)) + " ")])])]), _c("el-descriptions", {
    attrs: {
      column: 1,
      size: "small"
    }
  }, [_c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.security.failedLoginCount")
    }
  }, [_vm._v(" " + _vm._s(_vm.summary.security.failed_login_count) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.security.lastPasswordChange")
    }
  }, [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(_vm.summary.security.last_password_change && _vm.summary.security.last_password_change.created_at)) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.security.lastPasswordReset")
    }
  }, [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(_vm.summary.security.last_password_reset && _vm.summary.security.last_password_reset.created_at)) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.security.lastLoginIp")
    }
  }, [_vm._v(" " + _vm._s(_vm.summary.profile.last_login ? _vm.summary.profile.last_login.ip_address : _vm.summary.profile.last_known_ip || "-") + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("userInsights.security.lastLoginTime")
    }
  }, [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(_vm.summary.profile.last_login ? _vm.summary.profile.last_login.login_time : _vm.summary.profile.last_login_at)) + " ")])], 1)], 1)], 1)], 1), _c("el-card", {
    staticClass: "section-card",
    attrs: {
      shadow: "never"
    }
  }, [_c("el-tabs", {
    on: {
      "tab-click": _vm.handleTabChange
    },
    model: {
      value: _vm.activeTab,
      callback: function ($$v) {
        _vm.activeTab = $$v;
      },
      expression: "activeTab"
    }
  }, [_c("el-tab-pane", {
    attrs: {
      label: _vm.$t("userInsights.tabs.overview"),
      name: "overview"
    }
  }, [_c("el-row", {
    attrs: {
      gutter: 20
    }
  }, [_c("el-col", {
    attrs: {
      xs: 24
    }
  }, [_c("div", {
    staticClass: "mini-card"
  }, [_c("div", {
    staticClass: "mini-card-header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.overview.recentWalletLogs")))]), _c("el-button", {
    attrs: {
      type: "text",
      size: "mini"
    },
    on: {
      click: function ($event) {
        return _vm.switchToTab("walletLogs");
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("userInsights.labels.viewAll")) + " ")])], 1), _vm.summary.transactions.recent_wallet_logs.length ? _c("el-table", {
    attrs: {
      data: _vm.summary.transactions.recent_wallet_logs,
      size: "mini"
    }
  }, [_c("el-table-column", {
    attrs: {
      prop: "created_at",
      label: _vm.$t("userInsights.labels.time"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.created_at)) + " ")];
      }
    }], null, false, 2582666092)
  }), _c("el-table-column", {
    attrs: {
      prop: "type",
      label: _vm.$t("userInsights.labels.type"),
      width: "90"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm.getWalletLogTypeLabel(scope.row.type)) + " ")];
      }
    }], null, false, 3071534991)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.amount"),
      width: "110"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          class: scope.row.amount >= 0 ? "text-success" : "text-danger"
        }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.amount)) + " ")])];
      }
    }], null, false, 1948105677)
  })], 1) : _c("el-empty", {
    attrs: {
      description: _vm.$t("userInsights.messages.noWalletLogs"),
      "image-size": 60
    }
  })], 1)]), _c("el-col", {
    attrs: {
      xs: 24
    }
  }, [_c("div", {
    staticClass: "mini-card"
  }, [_c("div", {
    staticClass: "mini-card-header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.overview.recentDeposits")))]), _c("el-button", {
    attrs: {
      type: "text",
      size: "mini"
    },
    on: {
      click: function ($event) {
        return _vm.navigateToFinance("deposit");
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("userInsights.labels.viewAll")) + " ")])], 1), _vm.summary.transactions.recent_deposits.length ? _c("el-table", {
    attrs: {
      data: _vm.summary.transactions.recent_deposits,
      size: "mini",
      border: ""
    }
  }, [_c("el-table-column", {
    attrs: {
      prop: "created_at",
      label: _vm.$t("userInsights.labels.time"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.created_at)) + " ")];
      }
    }], null, false, 2582666092)
  }), _c("el-table-column", {
    attrs: {
      prop: "order_no",
      label: _vm.$t("userInsights.labels.orderNo"),
      "min-width": "140"
    }
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.amount"),
      width: "110"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.amount)) + " ")];
      }
    }], null, false, 1917553418)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.status"),
      width: "110"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            size: "mini",
            type: _vm.getDepositStatusTag(scope.row.status)
          }
        }, [_vm._v(" " + _vm._s(_vm.$t(`finance.${scope.row.status}`)) + " ")])];
      }
    }], null, false, 1439508204)
  })], 1) : _c("el-empty", {
    attrs: {
      description: _vm.$t("userInsights.messages.noDeposits"),
      "image-size": 60
    }
  })], 1)]), _c("el-col", {
    attrs: {
      xs: 24
    }
  }, [_c("div", {
    staticClass: "mini-card"
  }, [_c("div", {
    staticClass: "mini-card-header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.overview.recentWithdraws")))]), _c("el-button", {
    attrs: {
      type: "text",
      size: "mini"
    },
    on: {
      click: function ($event) {
        return _vm.navigateToFinance("withdraw");
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("userInsights.labels.viewAll")) + " ")])], 1), _vm.summary.transactions.recent_withdraws.length ? _c("el-table", {
    attrs: {
      data: _vm.summary.transactions.recent_withdraws,
      size: "mini",
      border: ""
    }
  }, [_c("el-table-column", {
    attrs: {
      prop: "created_at",
      label: _vm.$t("userInsights.labels.time"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.created_at)) + " ")];
      }
    }], null, false, 2582666092)
  }), _c("el-table-column", {
    attrs: {
      prop: "order_no",
      label: _vm.$t("userInsights.labels.orderNo"),
      "min-width": "140"
    }
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.amount"),
      width: "110"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.amount)) + " ")];
      }
    }], null, false, 1917553418)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.status"),
      width: "110"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            size: "mini",
            type: _vm.getWithdrawStatusTag(scope.row.status)
          }
        }, [_vm._v(" " + _vm._s(_vm.$t(`finance.${scope.row.status}`)) + " ")])];
      }
    }], null, false, 3855143358)
  })], 1) : _c("el-empty", {
    attrs: {
      description: _vm.$t("userInsights.messages.noWithdraws"),
      "image-size": 60
    }
  })], 1)]), _c("el-col", {
    attrs: {
      xs: 24
    }
  }, [_c("div", {
    staticClass: "mini-card"
  }, [_c("div", {
    staticClass: "mini-card-header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.overview.recentBets")))]), _c("el-button", {
    attrs: {
      type: "text",
      size: "mini"
    },
    on: {
      click: function ($event) {
        return _vm.switchToTab("betHistory");
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("userInsights.labels.viewAll")) + " ")])], 1), _vm.summary.betting.recent_bets.length ? _c("el-table", {
    attrs: {
      data: _vm.summary.betting.recent_bets,
      size: "mini",
      border: ""
    }
  }, [_c("el-table-column", {
    attrs: {
      prop: "bet_time",
      label: _vm.$t("userInsights.labels.time"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.bet_time)) + " ")];
      }
    }], null, false, 2338325951)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.game"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.game_type_name || scope.row.table_name || "-") + " ")];
      }
    }], null, false, 3685293863)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.betAmount"),
      width: "110"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.bet_amount)) + " ")];
      }
    }], null, false, 2535504934)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.result"),
      width: "110"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.actual_win > 0 ? _c("span", {
          staticClass: "text-success"
        }, [_vm._v(" +" + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.actual_win)) + " ")]) : scope.row.actual_loss > 0 ? _c("span", {
          staticClass: "text-danger"
        }, [_vm._v(" -" + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.actual_loss)) + " ")]) : _c("span", [_vm._v("-")])];
      }
    }], null, false, 829557080)
  })], 1) : _c("el-empty", {
    attrs: {
      description: _vm.$t("userInsights.messages.noBets"),
      "image-size": 60
    }
  })], 1)])], 1)], 1), _c("el-tab-pane", {
    attrs: {
      label: _vm.$t("userInsights.tabs.walletLogs"),
      name: "walletLogs"
    }
  }, [_c("div", {
    staticClass: "filter-container"
  }, [_c("el-select", {
    staticClass: "filter-item",
    attrs: {
      placeholder: _vm.$t("userInsights.filters.walletLogType"),
      clearable: "",
      size: "small"
    },
    model: {
      value: _vm.walletLogQuery.type,
      callback: function ($$v) {
        _vm.$set(_vm.walletLogQuery, "type", $$v);
      },
      expression: "walletLogQuery.type"
    }
  }, _vm._l(_vm.walletLogTypes, function (type) {
    return _c("el-option", {
      key: type.value,
      attrs: {
        label: _vm.$t(`userInsights.walletLogTypes.${type.value}`),
        value: type.value
      }
    });
  }), 1), _c("el-date-picker", {
    staticClass: "filter-item",
    attrs: {
      type: "daterange",
      size: "small",
      "unlink-panels": "",
      "value-format": "yyyy-MM-dd",
      "start-placeholder": _vm.$t("userInsights.filters.startDate"),
      "end-placeholder": _vm.$t("userInsights.filters.endDate")
    },
    model: {
      value: _vm.walletLogQuery.dateRange,
      callback: function ($$v) {
        _vm.$set(_vm.walletLogQuery, "dateRange", $$v);
      },
      expression: "walletLogQuery.dateRange"
    }
  }), _c("el-button", {
    staticClass: "filter-item",
    attrs: {
      size: "small",
      type: "primary",
      icon: "el-icon-search"
    },
    on: {
      click: _vm.handleWalletLogFilter
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.search")) + " ")])], 1), _c("el-table", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.walletLogLoading,
      expression: "walletLogLoading"
    }],
    attrs: {
      data: _vm.walletLogs,
      border: "",
      size: "small"
    }
  }, [_c("el-table-column", {
    attrs: {
      prop: "created_at",
      label: _vm.$t("userInsights.labels.time"),
      "min-width": "150"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.created_at)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.type"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm.getWalletLogTypeLabel(scope.row.type)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.amount"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", {
          class: scope.row.amount >= 0 ? "text-success" : "text-danger"
        }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.amount)) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "before",
      label: _vm.$t("userInsights.labels.balanceBefore"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.before)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "after",
      label: _vm.$t("userInsights.labels.balanceAfter"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.after)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "related_type",
      label: _vm.$t("userInsights.labels.reference"),
      "min-width": "140"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.related_type ? _c("span", [_vm._v(" " + _vm._s(scope.row.related_type) + "#" + _vm._s(scope.row.related_id) + " ")]) : _c("span", [_vm._v("-")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "description",
      label: _vm.$t("userInsights.labels.description"),
      "min-width": "160",
      "show-overflow-tooltip": ""
    }
  })], 1), _c("div", {
    staticClass: "pagination-container"
  }, [_c("el-pagination", {
    attrs: {
      background: "",
      layout: "total, sizes, prev, pager, next",
      "current-page": _vm.walletLogQuery.page,
      "page-size": _vm.walletLogQuery.limit,
      total: _vm.walletLogTotal,
      "page-sizes": [20, 50, 100]
    },
    on: {
      "size-change": _vm.handleWalletLogSizeChange,
      "current-change": _vm.handleWalletLogPageChange
    }
  })], 1)], 1), _c("el-tab-pane", {
    attrs: {
      label: _vm.$t("userInsights.tabs.betHistory"),
      name: "betHistory"
    }
  }, [_c("div", {
    staticClass: "filter-container"
  }, [_c("el-select", {
    staticClass: "filter-item",
    attrs: {
      placeholder: _vm.$t("userInsights.filters.betStatus"),
      clearable: "",
      size: "small"
    },
    model: {
      value: _vm.betHistoryQuery.status,
      callback: function ($$v) {
        _vm.$set(_vm.betHistoryQuery, "status", $$v);
      },
      expression: "betHistoryQuery.status"
    }
  }, _vm._l(_vm.betStatusOptions, function (status) {
    return _c("el-option", {
      key: status.value,
      attrs: {
        label: _vm.$t(`userInsights.betStatus.${status.value}`),
        value: status.value
      }
    });
  }), 1), _c("el-select", {
    staticClass: "filter-item",
    attrs: {
      placeholder: _vm.$t("userInsights.filters.gameType"),
      clearable: "",
      size: "small"
    },
    model: {
      value: _vm.betHistoryQuery.gameTypeCode,
      callback: function ($$v) {
        _vm.$set(_vm.betHistoryQuery, "gameTypeCode", $$v);
      },
      expression: "betHistoryQuery.gameTypeCode"
    }
  }, _vm._l(_vm.gameTypeOptions, function (option) {
    return _c("el-option", {
      key: option.value,
      attrs: {
        label: option.label,
        value: option.value
      }
    });
  }), 1), _c("el-date-picker", {
    staticClass: "filter-item",
    attrs: {
      type: "daterange",
      "unlink-panels": "",
      size: "small",
      "value-format": "yyyy-MM-dd",
      "start-placeholder": _vm.$t("userInsights.filters.startDate"),
      "end-placeholder": _vm.$t("userInsights.filters.endDate")
    },
    model: {
      value: _vm.betHistoryQuery.dateRange,
      callback: function ($$v) {
        _vm.$set(_vm.betHistoryQuery, "dateRange", $$v);
      },
      expression: "betHistoryQuery.dateRange"
    }
  }), _c("el-button", {
    staticClass: "filter-item",
    attrs: {
      size: "small",
      type: "primary",
      icon: "el-icon-search"
    },
    on: {
      click: _vm.handleBetFilter
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.search")) + " ")])], 1), _c("el-table", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.betHistoryLoading,
      expression: "betHistoryLoading"
    }],
    attrs: {
      data: _vm.betHistory,
      border: "",
      size: "small"
    }
  }, [_c("el-table-column", {
    attrs: {
      prop: "bet_time",
      label: _vm.$t("userInsights.labels.betTime"),
      "min-width": "150"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.bet_time)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.game"),
      "min-width": "150"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        var _scope$row$table, _scope$row$table2;
        return [_vm._v(" " + _vm._s(((_scope$row$table = scope.row.table) === null || _scope$row$table === void 0 || (_scope$row$table = _scope$row$table.gameType) === null || _scope$row$table === void 0 ? void 0 : _scope$row$table.name) || ((_scope$row$table2 = scope.row.table) === null || _scope$row$table2 === void 0 ? void 0 : _scope$row$table2.name) || "-") + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "table.name",
      label: _vm.$t("userInsights.labels.tableName"),
      "min-width": "140"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.table ? scope.row.table.name : "-") + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.betAmount"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.bet_amount)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.potentialWin"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.potential_win)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.actualResult"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.actual_win > 0 ? _c("span", {
          staticClass: "text-success"
        }, [_vm._v(" +" + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.actual_win)) + " ")]) : scope.row.actual_loss > 0 ? _c("span", {
          staticClass: "text-danger"
        }, [_vm._v(" -" + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.actual_loss)) + " ")]) : _c("span", [_vm._v("-")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.status"),
      "min-width": "120"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            size: "mini",
            type: _vm.getBetStatusTag(scope.row.status)
          }
        }, [_vm._v(" " + _vm._s(_vm.$t(`userInsights.betStatus.${scope.row.status}`)) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "settle_time",
      label: _vm.$t("userInsights.labels.settleTime"),
      "min-width": "150"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.settle_time)) + " ")];
      }
    }])
  })], 1), _c("div", {
    staticClass: "pagination-container"
  }, [_c("el-pagination", {
    attrs: {
      background: "",
      layout: "total, sizes, prev, pager, next",
      "current-page": _vm.betHistoryQuery.page,
      "page-size": _vm.betHistoryQuery.limit,
      total: _vm.betHistoryTotal,
      "page-sizes": [20, 50, 100]
    },
    on: {
      "size-change": _vm.handleBetSizeChange,
      "current-change": _vm.handleBetPageChange
    }
  })], 1)], 1), _c("el-tab-pane", {
    attrs: {
      label: _vm.$t("userInsights.tabs.security"),
      name: "security"
    }
  }, [_c("el-card", {
    staticClass: "inner-card",
    attrs: {
      shadow: "never"
    }
  }, [_c("div", {
    staticClass: "inner-card-header",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.security.loginHistory")))])]), _c("el-table", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.loginLogLoading,
      expression: "loginLogLoading"
    }],
    attrs: {
      data: _vm.loginLogs,
      border: "",
      size: "small"
    }
  }, [_c("el-table-column", {
    attrs: {
      prop: "login_time",
      label: _vm.$t("userInsights.labels.time"),
      "min-width": "160"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.login_time)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "ip_address",
      label: _vm.$t("userInsights.labels.ipAddress"),
      "min-width": "140"
    }
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("userInsights.labels.status"),
      "min-width": "110"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            size: "mini",
            type: scope.row.status === "success" ? "success" : "danger"
          }
        }, [_vm._v(" " + _vm._s(_vm.$t(`userInsights.security.status.${scope.row.status}`)) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      prop: "user_agent",
      label: _vm.$t("userInsights.labels.userAgent"),
      "min-width": "200",
      "show-overflow-tooltip": ""
    }
  })], 1), _c("div", {
    staticClass: "pagination-container"
  }, [_c("el-pagination", {
    attrs: {
      background: "",
      layout: "total, prev, pager, next",
      "current-page": _vm.loginLogQuery.page,
      "page-size": _vm.loginLogQuery.limit,
      total: _vm.loginLogTotal,
      "page-sizes": [20, 50, 100]
    },
    on: {
      "current-change": _vm.handleLoginPageChange,
      "size-change": _vm.handleLoginSizeChange
    }
  })], 1)], 1), _c("el-row", {
    staticClass: "section-row",
    attrs: {
      gutter: 20
    }
  }, [_c("el-col", {
    attrs: {
      xs: 24,
      sm: 12
    }
  }, [_c("el-card", {
    staticClass: "inner-card",
    attrs: {
      shadow: "never"
    }
  }, [_c("div", {
    staticClass: "inner-card-header",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.security.passwordChanges")))])]), _vm.summary.security.password_changes.length ? _c("el-timeline", _vm._l(_vm.summary.security.password_changes, function (item) {
    return _c("el-timeline-item", {
      key: `change-${item.id}`,
      attrs: {
        timestamp: _vm._f("dateTimeFormat")(item.created_at),
        placement: "top"
      }
    }, [_c("p", [_vm._v(" " + _vm._s(_vm.$t("userInsights.security.triggered")) + ": " + _vm._s(_vm.$t(`userInsights.security.triggeredBy.${item.triggered_by}`)) + " ")]), item.admin_username ? _c("p", [_vm._v(" " + _vm._s(_vm.$t("userInsights.security.actor")) + ": " + _vm._s(item.admin_username) + " ")]) : _vm._e(), item.ip_address ? _c("p", [_vm._v(" " + _vm._s(_vm.$t("userInsights.labels.ipAddress")) + ": " + _vm._s(item.ip_address) + " ")]) : _vm._e(), item.remark ? _c("p", [_vm._v(_vm._s(item.remark))]) : _vm._e()]);
  }), 1) : _c("el-empty", {
    attrs: {
      description: _vm.$t("userInsights.messages.noPasswordChanges"),
      "image-size": 60
    }
  })], 1)], 1), _c("el-col", {
    attrs: {
      xs: 24,
      sm: 12
    }
  }, [_c("el-card", {
    staticClass: "inner-card",
    attrs: {
      shadow: "never"
    }
  }, [_c("div", {
    staticClass: "inner-card-header",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("userInsights.security.passwordResets")))])]), _vm.summary.security.password_resets.length ? _c("el-timeline", _vm._l(_vm.summary.security.password_resets, function (item) {
    return _c("el-timeline-item", {
      key: `reset-${item.id}`,
      attrs: {
        timestamp: _vm._f("dateTimeFormat")(item.created_at),
        placement: "top",
        type: "warning"
      }
    }, [_c("p", [_vm._v(" " + _vm._s(_vm.$t("userInsights.security.triggered")) + ": " + _vm._s(_vm.$t(`userInsights.security.triggeredBy.${item.triggered_by}`)) + " ")]), item.admin_username ? _c("p", [_vm._v(" " + _vm._s(_vm.$t("userInsights.security.actor")) + ": " + _vm._s(item.admin_username) + " ")]) : _vm._e(), item.ip_address ? _c("p", [_vm._v(" " + _vm._s(_vm.$t("userInsights.labels.ipAddress")) + ": " + _vm._s(item.ip_address) + " ")]) : _vm._e(), item.remark ? _c("p", [_vm._v(_vm._s(item.remark))]) : _vm._e()]);
  }), 1) : _c("el-empty", {
    attrs: {
      description: _vm.$t("userInsights.messages.noPasswordResets"),
      "image-size": 60
    }
  })], 1)], 1)], 1)], 1)], 1)], 1)], 1) : _c("el-empty", {
    attrs: {
      description: _vm.$t("userInsights.messages.enterUserId")
    }
  })], 1);
};
var staticRenderFns = [];
render._withStripped = true;
