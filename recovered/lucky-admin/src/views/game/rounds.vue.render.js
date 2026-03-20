__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm$tableInfo$liveRoo, _vm$tableInfo$liveRoo3;
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "app-container"
  }, [_c("div", {
    staticClass: "filter-container",
    staticStyle: {
      "margin-bottom": "20px"
    }
  }, [_c("el-select", {
    staticStyle: {
      width: "300px"
    },
    attrs: {
      placeholder: _vm.$t("game.selectGameTable"),
      size: "small"
    },
    on: {
      change: _vm.handleTableChange
    },
    model: {
      value: _vm.tableId,
      callback: function ($$v) {
        _vm.tableId = $$v;
      },
      expression: "tableId"
    }
  }, _vm._l(_vm.tablesList, function (table) {
    var _table$gameType;
    return _c("el-option", {
      key: table.id,
      attrs: {
        label: `${table.name} (${((_table$gameType = table.gameType) === null || _table$gameType === void 0 ? void 0 : _table$gameType.name) || ""})`,
        value: table.id
      }
    });
  }), 1)], 1), _vm.tableId ? _c("el-card", {
    staticClass: "box-card",
    staticStyle: {
      "margin-bottom": "20px"
    }
  }, [_c("div", {
    staticClass: "clearfix",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.tableInfo")))]), _vm.isAdmin ? _c("el-button", {
    staticStyle: {
      float: "right"
    },
    attrs: {
      size: "mini",
      type: "primary"
    },
    on: {
      click: _vm.handleEditTable
    }
  }, [_vm._v(_vm._s(_vm.$t("common.edit")))]) : _vm._e()], 1), _vm.tableInfo ? _c("el-descriptions", {
    attrs: {
      column: 3,
      border: ""
    }
  }, [_c("el-descriptions-item", {
    attrs: {
      label: "ID"
    }
  }, [_vm._v(_vm._s(_vm.tableInfo.id))]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.tableName")
    }
  }, [_vm._v(_vm._s(_vm.tableInfo.name))]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.gameType")
    }
  }, [_vm.tableInfo.gameType ? _c("span", [_vm._v(_vm._s(_vm.tableInfo.gameType.name) + " (" + _vm._s(_vm.tableInfo.gameType.code) + ")")]) : _vm._e()]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("common.status")
    }
  }, [_c("el-switch", {
    attrs: {
      "active-value": 1,
      "inactive-value": 0,
      "active-text": _vm.$t("common.enabled"),
      "inactive-text": _vm.$t("common.disabled")
    },
    on: {
      change: _vm.handleStatusChange
    },
    model: {
      value: _vm.tableInfo.status,
      callback: function ($$v) {
        _vm.$set(_vm.tableInfo, "status", $$v);
      },
      expression: "tableInfo.status"
    }
  })], 1), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("common.online_status")
    }
  }, [_c("el-switch", {
    attrs: {
      "active-value": 1,
      "inactive-value": 0,
      "active-text": _vm.$t("game.statusOnline"),
      "inactive-text": _vm.$t("game.statusOffline")
    },
    on: {
      change: _vm.handleOnlineStatusChange
    },
    model: {
      value: _vm.tableInfo.online_status,
      callback: function ($$v) {
        _vm.$set(_vm.tableInfo, "online_status", $$v);
      },
      expression: "tableInfo.online_status"
    }
  })], 1)], 1) : _vm._e(), _vm.tableInfo && _vm.isAdmin ? _c("el-descriptions", {
    staticStyle: {
      "margin-top": "10px"
    },
    attrs: {
      column: 2,
      border: ""
    }
  }, [_c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.pushUrl")
    }
  }, [_c("div", {
    staticStyle: {
      display: "flex",
      "align-items": "center",
      gap: "10px"
    }
  }, [_c("span", {
    staticStyle: {
      "max-width": "200px",
      overflow: "hidden",
      "text-overflow": "ellipsis",
      "white-space": "nowrap"
    }
  }, [_vm._v(_vm._s(_vm.tableInfo.liveRooms && ((_vm$tableInfo$liveRoo = _vm.tableInfo.liveRooms[0]) === null || _vm$tableInfo$liveRoo === void 0 ? void 0 : _vm$tableInfo$liveRoo.push_url)))]), _c("i", {
    staticClass: "el-icon-copy-document",
    staticStyle: {
      cursor: "pointer",
      "font-size": "16px",
      color: "#409EFF"
    },
    on: {
      click: function ($event) {
        var _vm$tableInfo$liveRoo2;
        return _vm.copyToClipboard(_vm.tableInfo.liveRooms && ((_vm$tableInfo$liveRoo2 = _vm.tableInfo.liveRooms[0]) === null || _vm$tableInfo$liveRoo2 === void 0 ? void 0 : _vm$tableInfo$liveRoo2.push_url));
      }
    }
  })])]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.pullUrl")
    }
  }, [_c("div", {
    staticStyle: {
      display: "flex",
      "align-items": "center",
      gap: "10px"
    }
  }, [_c("span", {
    staticStyle: {
      "max-width": "200px",
      overflow: "hidden",
      "text-overflow": "ellipsis",
      "white-space": "nowrap"
    }
  }, [_vm._v(_vm._s(_vm.tableInfo.liveRooms && ((_vm$tableInfo$liveRoo3 = _vm.tableInfo.liveRooms[0]) === null || _vm$tableInfo$liveRoo3 === void 0 ? void 0 : _vm$tableInfo$liveRoo3.pull_url)))]), _c("i", {
    staticClass: "el-icon-copy-document",
    staticStyle: {
      cursor: "pointer",
      "font-size": "16px",
      color: "#409EFF"
    },
    on: {
      click: function ($event) {
        var _vm$tableInfo$liveRoo4;
        return _vm.copyToClipboard(_vm.tableInfo.liveRooms && ((_vm$tableInfo$liveRoo4 = _vm.tableInfo.liveRooms[0]) === null || _vm$tableInfo$liveRoo4 === void 0 ? void 0 : _vm$tableInfo$liveRoo4.pull_url));
      }
    }
  })])])], 1) : _vm._e()], 1) : _vm._e(), _vm.tableId && _vm.tableOddsForm.length ? _c("el-card", {
    staticClass: "box-card",
    staticStyle: {
      "margin-bottom": "20px"
    }
  }, [_c("div", {
    staticClass: "clearfix",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("div", {
    staticStyle: {
      display: "flex",
      "justify-content": "space-between"
    }
  }, [_c("div", [_c("div", [_vm._v(_vm._s(_vm.$t("game.tableOddsSettings")))]), _c("div", {
    staticClass: "table-odds-note"
  }, [_vm._v(" " + _vm._s(_vm.$t("game.tableOddsDescription")) + " ")])]), _vm.tableOddsForm.length ? _c("el-button", {
    attrs: {
      size: "mini",
      type: "primary",
      loading: _vm.tableOddsSaving
    },
    on: {
      click: _vm.saveTableOdds
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("game.saveTableOdds")) + " ")]) : _vm._e()], 1)]), _c("el-form", {
    staticClass: "table-odds-form",
    attrs: {
      "label-width": "80px",
      size: "small"
    }
  }, [_c("el-row", {
    attrs: {
      gutter: 20
    }
  }, _vm._l(_vm.tableOddsForm, function (item) {
    return _c("el-col", {
      key: item.betOptionId,
      attrs: {
        span: 8
      }
    }, [_c("el-form-item", {
      attrs: {
        label: item.label
      }
    }, [_c("el-input-number", {
      attrs: {
        min: -5,
        max: 20,
        step: 0.01,
        precision: 2,
        "controls-position": "right"
      },
      model: {
        value: item.odds,
        callback: function ($$v) {
          _vm.$set(item, "odds", $$v);
        },
        expression: "item.odds"
      }
    })], 1)], 1);
  }), 1)], 1)], 1) : _vm._e(), _vm.tableId && _vm.tableInfo && _vm.tableInfo.game_type_code === "cockfight" ? _c("el-card", {
    staticClass: "box-card",
    staticStyle: {
      "margin-bottom": "20px"
    }
  }, [_c("div", {
    staticClass: "clearfix",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("div", {
    staticClass: "auto-odds-header"
  }, [_c("div", {
    staticClass: "auto-odds-header__info"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.autoOddsAdjustment")))]), _c("span", {
    staticClass: "odds-trigger-note"
  }, [_vm._v(" " + _vm._s(_vm.$t("game.oddsTriggerDesc", {
    amount: _vm.oddsTriggerForm.value || 0
  })) + " ")])]), _c("div", {
    staticClass: "auto-odds-header__actions"
  }, [_vm.tableInfo ? _c("el-switch", {
    attrs: {
      "active-value": 1,
      "inactive-value": 0,
      "active-text": _vm.$t("game.autoAdjustEnabled"),
      "inactive-text": _vm.$t("game.autoAdjustDisabled"),
      disabled: !_vm.canChangeOddsTrigger || _vm.autoAdjustOddsSaving
    },
    on: {
      change: _vm.handleAutoAdjustToggle
    },
    model: {
      value: _vm.tableInfo.auto_adjust_odds,
      callback: function ($$v) {
        _vm.$set(_vm.tableInfo, "auto_adjust_odds", $$v);
      },
      expression: "tableInfo.auto_adjust_odds"
    }
  }) : _vm._e()], 1)])]), _c("el-form", {
    attrs: {
      inline: true,
      size: "small",
      "label-width": "200px"
    },
    nativeOn: {
      submit: function ($event) {
        $event.preventDefault();
      }
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.oddsTriggerDiff")
    }
  }, [_c("el-input-number", {
    staticStyle: {
      width: "200px"
    },
    attrs: {
      disabled: !_vm.canChangeOddsTrigger,
      min: 100,
      step: 100,
      precision: 0,
      "controls-position": "right"
    },
    model: {
      value: _vm.oddsTriggerForm.value,
      callback: function ($$v) {
        _vm.$set(_vm.oddsTriggerForm, "value", $$v);
      },
      expression: "oddsTriggerForm.value"
    }
  })], 1), _c("el-form-item", [_c("el-button", {
    attrs: {
      disabled: !_vm.canChangeOddsTrigger,
      type: "primary",
      size: "small",
      loading: _vm.oddsTriggerSaving
    },
    on: {
      click: _vm.saveOddsTriggerDiff
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("game.saveOddsTriggerDiff")) + " ")])], 1)], 1)], 1) : _vm._e(), _vm.tableId && _vm.lastRound ? _c("el-card", {
    staticClass: "box-card",
    staticStyle: {
      "margin-bottom": "20px"
    }
  }, [_c("div", {
    staticClass: "clearfix",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.bettingStats")) + " - " + _vm._s(_vm.$t("game.roundNumber")) + "#" + _vm._s(_vm.lastRound.round_number))]), _vm.lastRound.status === "betting" ? _c("el-tag", {
    staticStyle: {
      float: "right",
      "margin-left": "10px"
    },
    attrs: {
      type: "primary",
      size: "small"
    }
  }, [_vm._v(_vm._s(_vm.$t("game.betting")))]) : _vm.lastRound.status === "running" ? _c("el-tag", {
    staticStyle: {
      float: "right",
      "margin-left": "10px"
    },
    attrs: {
      type: "warning",
      size: "small"
    }
  }, [_vm._v(_vm._s(_vm.$t("game.running")))]) : _vm.lastRound.status === "finished" ? _c("el-tag", {
    staticStyle: {
      float: "right",
      "margin-left": "10px"
    },
    attrs: {
      type: "success",
      size: "small"
    }
  }, [_vm._v(_vm._s(_vm.$t("game.finished")))]) : _vm.lastRound.status === "cancelled" ? _c("el-tag", {
    staticStyle: {
      float: "right",
      "margin-left": "10px"
    },
    attrs: {
      type: "danger",
      size: "small"
    }
  }, [_vm._v(_vm._s(_vm.$t("game.cancelled")))]) : _vm._e()], 1), _vm.realtimeBetStats ? _c("div", [_c("el-descriptions", {
    attrs: {
      direction: "vertical",
      column: 4,
      border: ""
    }
  }, [_c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalBetAmount"),
      span: 1
    }
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.realtimeBetStats.totalBetAmount, 0)))]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalBetCountUsers"),
      span: 1
    }
  }, [_vm._v(_vm._s(_vm.realtimeBetStats.totalBets) + " / " + _vm._s(_vm.realtimeBetStats.totalBetUsers))]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalWinAmount"),
      span: 1
    }
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.lastRound.total_win_amount, 0)))]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalLossAmount"),
      span: 1
    }
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.lastRound.total_loss_amount, 0)))])], 1), _vm.tableInfo && _vm.tableInfo.game_type_code === "cockfight" && _vm.realtimeBetStats.cockfightStats ? _c("div", {
    staticClass: "bet-breakdown"
  }, [_c("div", {
    staticClass: "bet-breakdown__title"
  }, [_vm._v(_vm._s(_vm.$t("game.cockfightBetBreakdown")))]), _c("div", {
    staticClass: "bet-breakdown__grid"
  }, [_c("div", {
    staticClass: "bet-breakdown__item is-meron"
  }, [_vm.realtimeBetStats.cockfightStats.meronWalaDifference ? _c("div", {
    staticClass: "bet-breakdown__diff",
    class: _vm.realtimeBetStats.cockfightStats.meronWalaDifference > 0 ? "is-positive" : "is-negative"
  }, [_vm._v(" " + _vm._s(_vm.realtimeBetStats.cockfightStats.meronWalaDifference > 0 ? "+" : "-") + " " + _vm._s(_vm._f("formatCurrencySymbol")(Math.abs(_vm.realtimeBetStats.cockfightStats.meronWalaDifference), 0)) + " ")]) : _vm._e(), _c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.meron")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.realtimeBetStats.cockfightStats.meronAmount, 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item is-wala"
  }, [_vm.realtimeBetStats.cockfightStats.meronWalaDifference ? _c("div", {
    staticClass: "bet-breakdown__diff",
    class: _vm.realtimeBetStats.cockfightStats.meronWalaDifference > 0 ? "is-negative" : "is-positive"
  }, [_vm._v(" " + _vm._s(_vm.realtimeBetStats.cockfightStats.meronWalaDifference > 0 ? "-" : "+") + " " + _vm._s(_vm._f("formatCurrencySymbol")(Math.abs(_vm.realtimeBetStats.cockfightStats.meronWalaDifference), 0)) + " ")]) : _vm._e(), _c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.wala")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.realtimeBetStats.cockfightStats.walaAmount, 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item is-bdd"
  }, [_c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.bdd")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.realtimeBetStats.cockfightStats.bddAmount, 0)))])]), _c("div"), _c("div", {
    staticClass: "bet-breakdown__item bet-breakdown__item--wide is-diff"
  }, [_c("div", {
    staticClass: "diff-control"
  }, [_c("div", {
    staticClass: "diff-control__title"
  }, [_vm._v(_vm._s(_vm.$t("game.meronWalaDiff")))]), _c("div", {
    staticClass: "diff-control__calculator"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.manualBetAmount")) + ":")]), _c("span", {
    staticClass: "diff-control__operand"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.realtimeBetStats.cockfightStats.meronWalaDifference, 0)) + " ")]), _c("span", {
    staticClass: "diff-control__operator"
  }, [_vm._v("*")]), _c("span", {
    staticClass: "diff-control__expression"
  }, [_vm._v(" (100% - "), _c("span", {
    staticClass: "diff-control__input-wrapper"
  }, [_c("el-input", {
    attrs: {
      size: "mini",
      min: 0,
      max: 1000
    },
    on: {
      blur: function ($event) {
        return _vm.clampPercent("cockfightDiffPercent");
      },
      input: function ($event) {
        return _vm.handlePercentInput("cockfightDiffPercent", $event);
      }
    },
    model: {
      value: _vm.cockfightDiffPercent,
      callback: function ($$v) {
        _vm.cockfightDiffPercent = _vm._n($$v);
      },
      expression: "cockfightDiffPercent"
    }
  }, [_c("template", {
    slot: "append"
  }, [_vm._v("%")])], 2), _c("el-button", {
    attrs: {
      size: "mini",
      type: "primary",
      loading: _vm.cockfightDiffSaving,
      disabled: !_vm.tableId
    },
    on: {
      click: function ($event) {
        return _vm.saveBetDiffPercent("cockfight");
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.save")) + " ")])], 1), _vm._v(" ) ")]), _c("span", {
    staticClass: "diff-control__operator"
  }, [_vm._v("=")]), _c("strong", {
    staticClass: "diff-control__result"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.diffWithPercent(_vm.realtimeBetStats.cockfightStats.meronWalaDifference, _vm.cockfightDiffPercent), 0)) + " ")])])])])])]) : _vm._e(), _vm.realtimeBetStats && _vm.realtimeBetStats.cockfightCompanyPnL ? _c("div", {
    staticClass: "company-pnl"
  }, [_c("div", {
    staticClass: "company-pnl__title"
  }, [_vm._v(_vm._s(_vm.$t("game.companyProfitEstimate")))]), _c("div", {
    staticClass: "company-pnl__grid"
  }, [_c("div", {
    staticClass: "company-pnl__item"
  }, [_c("div", {
    staticClass: "company-pnl__label"
  }, [_vm._v(_vm._s(_vm.$t("game.companyProfitIfMeron")))]), _c("div", {
    staticClass: "company-pnl__value",
    class: _vm.pnlValueClass(_vm.realtimeBetStats.cockfightCompanyPnL.meron)
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.realtimeBetStats.cockfightCompanyPnL.meron, 0)) + " ")])]), _c("div", {
    staticClass: "company-pnl__item"
  }, [_c("div", {
    staticClass: "company-pnl__label"
  }, [_vm._v(_vm._s(_vm.$t("game.companyProfitIfWala")))]), _c("div", {
    staticClass: "company-pnl__value",
    class: _vm.pnlValueClass(_vm.realtimeBetStats.cockfightCompanyPnL.wala)
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.realtimeBetStats.cockfightCompanyPnL.wala, 0)) + " ")])])])]) : _vm._e(), _vm.tableInfo && _vm.tableInfo.game_type_code === "sicbo" && _vm.realtimeBetStats.sicboStats ? _c("div", {
    staticClass: "bet-breakdown"
  }, [_c("div", {
    staticClass: "bet-breakdown__title"
  }, [_vm._v(_vm._s(_vm.$t("game.sicboBetBreakdown")))]), _c("div", {
    staticClass: "bet-breakdown__grid"
  }, [_c("div", {
    staticClass: "bet-breakdown__item is-big"
  }, [_c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.big")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm.$t("game.exceed")) + ": " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.realtimeBetStats.sicboStats.bigSmallDifference > 0 ? Math.abs(_vm.realtimeBetStats.sicboStats.bigSmallDifference) : "0", 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item is-small"
  }, [_c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.small")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm.$t("game.exceed")) + ": " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.realtimeBetStats.sicboStats.bigSmallDifference < 0 ? Math.abs(_vm.realtimeBetStats.sicboStats.bigSmallDifference) : "0", 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item bet-breakdown__item--wide is-diff"
  }, [_c("div", {
    staticClass: "diff-control"
  }, [_c("div", {
    staticClass: "diff-control__title"
  }, [_vm._v(_vm._s(_vm.$t("game.bigSmallDiff")))]), _c("div", {
    staticClass: "diff-control__calculator"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.manualBetAmount")) + ":")]), _c("span", {
    staticClass: "diff-control__operand"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.realtimeBetStats.sicboStats.bigSmallDifference, 0)) + " ")]), _c("span", {
    staticClass: "diff-control__operator"
  }, [_vm._v("*")]), _c("span", {
    staticClass: "diff-control__expression"
  }, [_vm._v(" (100% - "), _c("span", {
    staticClass: "diff-control__input-wrapper"
  }, [_c("el-input", {
    attrs: {
      size: "mini",
      min: 0,
      max: 1000
    },
    on: {
      blur: function ($event) {
        return _vm.clampPercent("bigSmallDiffPercent");
      },
      input: function ($event) {
        return _vm.handlePercentInput("bigSmallDiffPercent", $event);
      }
    },
    model: {
      value: _vm.bigSmallDiffPercent,
      callback: function ($$v) {
        _vm.bigSmallDiffPercent = _vm._n($$v);
      },
      expression: "bigSmallDiffPercent"
    }
  }, [_c("template", {
    slot: "append"
  }, [_vm._v("%")])], 2), _c("el-button", {
    attrs: {
      size: "mini",
      type: "primary",
      loading: _vm.bigSmallDiffSaving,
      disabled: !_vm.tableId
    },
    on: {
      click: function ($event) {
        return _vm.saveBetDiffPercent("sicbo");
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.save")) + " ")])], 1), _vm._v(" ) ")]), _c("span", {
    staticClass: "diff-control__operator"
  }, [_vm._v("=")]), _c("strong", {
    staticClass: "diff-control__result"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.diffWithPercent(_vm.realtimeBetStats.sicboStats.bigSmallDifference, _vm.bigSmallDiffPercent), 0)) + " ")])])])])])]) : _vm._e()], 1) : _vm._e()]) : _vm._e(), _vm.tableId ? _c("el-card", {
    staticClass: "box-card",
    staticStyle: {
      "margin-bottom": "20px"
    }
  }, [_c("div", {
    staticClass: "clearfix",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.roundManagement")))]), _c("el-button", {
    staticStyle: {
      float: "right",
      "margin-left": "10px"
    },
    attrs: {
      size: "small",
      type: "primary"
    },
    on: {
      click: _vm.handleCreateRound
    }
  }, [_vm._v(_vm._s(_vm.$t("game.createRound")))]), _c("el-button", {
    staticStyle: {
      float: "right"
    },
    attrs: {
      size: "small"
    },
    on: {
      click: _vm.getRounds
    }
  }, [_vm._v(_vm._s(_vm.$t("game.refresh")))])], 1), _c("el-table", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.roundsLoading,
      expression: "roundsLoading"
    }],
    attrs: {
      data: _vm.rounds,
      size: "small",
      border: "",
      fit: "",
      "highlight-current-row": ""
    }
  }, [_c("el-table-column", {
    attrs: {
      label: _vm.$t("game.roundNumber"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" #" + _vm._s(scope.row.round_number) + " ")];
      }
    }], null, false, 551619456)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.status"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.status == "waiting" ? _c("el-tag", {
          attrs: {
            type: "info"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.waiting")))]) : scope.row.status == "betting" ? _c("el-tag", {
          attrs: {
            type: "primary"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.betting")))]) : scope.row.status == "running" ? _c("el-tag", {
          attrs: {
            type: "warning"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.running")))]) : scope.row.status == "finished" ? _c("el-tag", {
          attrs: {
            type: "success"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.finished")))]) : scope.row.status == "cancelled" ? _c("el-tag", {
          attrs: {
            type: "danger"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.cancelled")))]) : _c("el-tag", {
          attrs: {
            type: "info"
          }
        }, [_vm._v(_vm._s(scope.row.status))]), scope.row.is_paused ? _c("div", {
          staticStyle: {
            "margin-top": "4px"
          }
        }, [_c("el-tag", {
          attrs: {
            type: "danger",
            size: "mini"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.paused")))])], 1) : _vm._e()];
      }
    }], null, false, 963656889)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.gameResult"),
      width: "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm.tableInfo && scope.row.cockfightResult ? _c("div", [scope.row.cockfightResult.winner == "meron" ? _c("el-tag", {
          attrs: {
            type: "danger",
            size: "medium"
          }
        }, [_vm._v(" 🐓 Meron ")]) : scope.row.cockfightResult.winner == "wala" ? _c("el-tag", {
          attrs: {
            type: "primary",
            size: "medium"
          }
        }, [_vm._v(" 🐓 Wala ")]) : scope.row.cockfightResult.winner == "bdd" ? _c("el-tag", {
          attrs: {
            type: "info",
            size: "medium"
          }
        }, [_vm._v(" 🤝 BDD ")]) : _vm._e()], 1) : _vm.tableInfo && scope.row.sicboResult ? _c("div", [_c("div", {
          staticStyle: {
            display: "flex",
            "align-items": "center",
            "justify-content": "center",
            gap: "5px"
          }
        }, [_c("span", {
          staticStyle: {
            "font-size": "38px"
          }
        }, [_vm._v(_vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][scope.row.sicboResult.dice1 - 1]))]), _c("span", {
          staticStyle: {
            "font-size": "38px"
          }
        }, [_vm._v(_vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][scope.row.sicboResult.dice2 - 1]))]), _c("span", {
          staticStyle: {
            "font-size": "38px"
          }
        }, [_vm._v(_vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][scope.row.sicboResult.dice3 - 1]))])]), _c("div", {
          staticStyle: {
            "margin-top": "5px"
          }
        }, [_c("el-tag", {
          staticStyle: {
            "margin-left": "5px"
          },
          attrs: {
            size: "small",
            type: "warning"
          }
        }, [_vm._v(" " + _vm._s(scope.row.sicboResult.is_triple ? "T" : scope.row.sicboResult.is_small ? "S" : "B") + " ")]), _c("el-tag", {
          staticStyle: {
            "margin-left": "5px"
          },
          attrs: {
            size: "small",
            type: "success"
          }
        }, [_vm._v(" " + _vm._s(scope.row.sicboResult.is_triple ? "T" : scope.row.sicboResult.is_odd ? "O" : "E") + " ")]), _c("el-tag", {
          staticStyle: {
            "margin-left": "5px"
          },
          attrs: {
            size: "small",
            type: "primary"
          }
        }, [_vm._v(" " + _vm._s(scope.row.sicboResult.total_points) + " ")])], 1)]) : _c("span", [_vm._v("-")])];
      }
    }], null, false, 4201589232)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.odds"),
      width: "420",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.roundBetOptions && scope.row.roundBetOptions.length > 0 ? _c("div", [_c("div", _vm._l(_vm.getSortedBetOptions(scope.row.roundBetOptions), function (option, index) {
          return _c("span", {
            key: "name-" + option.id,
            staticStyle: {
              color: "#606266",
              "font-size": "12px"
            }
          }, [_vm._v(" " + _vm._s(option.betOption.name)), index < scope.row.roundBetOptions.length - 1 ? _c("span", [_vm._v(" / ")]) : _vm._e()]);
        }), 0), _c("div", {
          staticStyle: {
            display: "flex",
            "align-items": "center",
            "justify-content": "center",
            gap: "5px",
            margin: "5px 0"
          }
        }, [scope.row.status != "cancelled" && scope.row.status != "finished" ? _c("el-button", {
          attrs: {
            size: "mini",
            icon: "el-icon-plus",
            circle: ""
          },
          on: {
            click: function ($event) {
              return _vm.adjustOddsLeftRight(scope.row, "left");
            }
          }
        }) : _vm._e(), _vm._l(_vm.getSortedBetOptions(scope.row.roundBetOptions), function (option, index) {
          return [_c("span", {
            key: "odds-" + option.id,
            staticStyle: {
              "font-weight": "bold",
              color: "#409EFF",
              "font-size": "13px",
              "min-width": "40px",
              "text-align": "center"
            }
          }, [_vm._v(" " + _vm._s(option.odds) + " ")]), index < scope.row.roundBetOptions.length - 1 ? _c("span", {
            key: "sep-" + index,
            staticStyle: {
              margin: "0 5px",
              color: "#909399"
            }
          }, [_vm._v("/")]) : _vm._e()];
        }), scope.row.status != "cancelled" && scope.row.status != "finished" ? _c("el-button", {
          attrs: {
            size: "mini",
            icon: "el-icon-plus",
            circle: ""
          },
          on: {
            click: function ($event) {
              return _vm.adjustOddsLeftRight(scope.row, "right");
            }
          }
        }) : _vm._e()], 2), scope.row.status != "cancelled" && scope.row.status != "finished" ? _c("div", {
          staticStyle: {
            display: "flex",
            "align-items": "center",
            "justify-content": "center",
            gap: "5px",
            "margin-top": "5px"
          }
        }, [_c("el-button", {
          attrs: {
            size: "mini",
            type: "primary",
            icon: "el-icon-edit"
          },
          on: {
            click: function ($event) {
              return _vm.handleEditOdds(scope.row);
            }
          }
        }, [_vm._v("Edit")]), _c("el-radio-group", {
          attrs: {
            size: "mini"
          },
          model: {
            value: _vm.oddsAdjustPercent,
            callback: function ($$v) {
              _vm.oddsAdjustPercent = $$v;
            },
            expression: "oddsAdjustPercent"
          }
        }, [_c("el-radio-button", {
          attrs: {
            label: 3
          }
        }, [_vm._v("3%")]), _c("el-radio-button", {
          attrs: {
            label: 5
          }
        }, [_vm._v("5%")]), _c("el-radio-button", {
          attrs: {
            label: 0
          }
        }, [_vm._v(_vm._s(_vm.$t("common.custom")))])], 1), _vm.oddsAdjustPercent === 0 ? _c("el-input", {
          staticStyle: {
            width: "120px"
          },
          attrs: {
            size: "mini",
            min: -100,
            max: 100
          },
          model: {
            value: _vm.customOddsPercent,
            callback: function ($$v) {
              _vm.customOddsPercent = _vm._n($$v);
            },
            expression: "customOddsPercent"
          }
        }, [_c("template", {
          slot: "append"
        }, [_vm._v("%")])], 2) : _vm._e()], 1) : _vm._e()]) : _c("span", [_vm._v("-")])];
      }
    }], null, false, 3729618583)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.bettingTime"),
      "min-width": "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.bet_start_time ? _c("div", [_vm._v(" " + _vm._s(_vm._f("timeFormat")(scope.row.bet_start_time)) + " - " + _vm._s(_vm._f("timeFormat")(scope.row.bet_end_time)) + " ")]) : _c("span", [_vm._v("-")]), scope.row.status === "betting" && scope.$index === 0 ? _c("div", {
          staticStyle: {
            "margin-top": "5px"
          }
        }, [_vm.countdown > 0 ? _c("el-tag", {
          attrs: {
            type: "warning",
            size: "small"
          }
        }, [_vm._v(" " + _vm._s(Math.floor(_vm.countdown / 60)) + ":" + _vm._s((_vm.countdown % 60).toString().padStart(2, "0")) + " ")]) : _vm._e()], 1) : _vm._e()];
      }
    }], null, false, 1267849251)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.createdAt"),
      "min-width": "80",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.created_at)) + " ")];
      }
    }], null, false, 2582666092)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.operation"),
      width: "240",
      align: "center",
      fixed: "right"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("div", {
          staticClass: "table-option"
        }, [scope.row.status == "waiting" ? _c("el-button", {
          attrs: {
            size: "mini",
            type: "primary"
          },
          on: {
            click: function ($event) {
              return _vm.handleStartBetting(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("game.startBetting")) + " ")]) : _vm._e(), _vm.tableInfo.game_type_code == "cockfight" && scope.row.status == "betting" ? _c("el-button", {
          attrs: {
            size: "mini",
            type: "warning"
          },
          on: {
            click: function ($event) {
              return _vm.stopBettingSoon(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("game.stopBettingSoon")) + " ")]) : _vm._e(), scope.row.game_type_code === "cockfight" && scope.row.status == "betting" && !scope.row.is_paused ? _c("el-button", {
          attrs: {
            size: "mini",
            type: "danger"
          },
          on: {
            click: function ($event) {
              return _vm.handlePauseRound(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("game.pauseBetting")) + " ")]) : _vm._e(), scope.row.game_type_code === "cockfight" && scope.row.status == "betting" && scope.row.is_paused ? _c("el-button", {
          attrs: {
            size: "mini",
            type: "success"
          },
          on: {
            click: function ($event) {
              return _vm.handleResumeRound(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("game.resumeBetting")) + " ")]) : _vm._e(), scope.row.status == "betting" ? _c("el-button", {
          attrs: {
            size: "mini",
            type: "warning"
          },
          on: {
            click: function ($event) {
              return _vm.handleStopBetting(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("game.stopBetting")) + " ")]) : _vm._e(), scope.row.status == "running" ? _c("el-button", {
          attrs: {
            size: "mini",
            type: "success"
          },
          on: {
            click: function ($event) {
              return _vm.handleOpenResult(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("game.openResult")) + " ")]) : _vm._e(), scope.row.status != "cancelled" && scope.row.status != "finished" ? _c("el-button", {
          attrs: {
            size: "mini",
            type: "danger"
          },
          on: {
            click: function ($event) {
              return _vm.handleCancelRound(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("game.cancelRound")) + " ")]) : _vm._e(), _c("el-dropdown", {
          attrs: {
            trigger: "click"
          },
          on: {
            command: function ($event) {
              return _vm.handleSecondaryAction($event, scope.row);
            }
          }
        }, [_c("el-button", {
          attrs: {
            size: "mini",
            type: "info"
          }
        }, [_vm._v(" " + _vm._s(_vm.$t("common.moreActions")) + " "), _c("i", {
          staticClass: "el-icon-arrow-down el-icon--right"
        })]), _c("el-dropdown-menu", {
          attrs: {
            slot: "dropdown"
          },
          slot: "dropdown"
        }, [_c("el-dropdown-item", {
          attrs: {
            command: "statistics"
          }
        }, [_c("i", {
          staticClass: "el-icon-data-analysis"
        }), _vm._v(" " + _vm._s(_vm.$t("game.statistics")) + " ")]), _c("el-dropdown-item", {
          attrs: {
            command: "users"
          }
        }, [_c("i", {
          staticClass: "el-icon-user"
        }), _vm._v(" " + _vm._s(_vm.$t("game.users")) + " ")]), _c("el-dropdown-item", {
          attrs: {
            disabled: scope.row.status !== "finished" && scope.row.status !== "cancelled",
            command: "uploadVideo"
          }
        }, [_c("i", {
          staticClass: "el-icon-video-camera"
        }), _vm._v(" " + _vm._s(_vm.$t("game.uploadVideo")) + " ")]), _c("el-dropdown-item", {
          attrs: {
            disabled: scope.row.status !== "finished" && scope.row.status !== "cancelled",
            command: "deleteRound",
            divided: ""
          }
        }, [_c("i", {
          staticClass: "el-icon-delete"
        }), _vm._v(" " + _vm._s(_vm.$t("game.deleteRound")) + " ")])], 1)], 1)], 1)];
      }
    }], null, false, 2412912116)
  })], 1), _c("div", {
    staticClass: "pagination-container"
  }, [_c("el-pagination", {
    attrs: {
      "current-page": _vm.roundsQuery.page,
      "page-sizes": [10, 20, 30, 50],
      "page-size": _vm.roundsQuery.limit,
      total: _vm.roundsTotal,
      background: "",
      layout: "total, sizes, prev, pager, next, jumper"
    },
    on: {
      "size-change": _vm.handleRoundsSizeChange,
      "current-change": _vm.handleRoundsCurrentChange
    }
  })], 1)], 1) : _vm._e(), _vm.dialogTableVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("game.editTable"),
      visible: _vm.dialogTableVisible,
      width: "70%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogTableVisible = $event;
      }
    }
  }, [_c("el-form", {
    ref: "tableForm",
    staticStyle: {
      width: "100%"
    },
    attrs: {
      model: _vm.tableForm,
      size: "mini",
      "label-width": "160px"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.tableName"),
      prop: "name",
      required: ""
    }
  }, [_c("el-input", {
    attrs: {
      type: "text",
      clearable: "",
      placeholder: _vm.$t("game.inputTableName")
    },
    model: {
      value: _vm.tableForm.name,
      callback: function ($$v) {
        _vm.$set(_vm.tableForm, "name", $$v);
      },
      expression: "tableForm.name"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.minBet"),
      prop: "minBet",
      required: ""
    }
  }, [_c("el-input", {
    attrs: {
      type: "text",
      clearable: "",
      placeholder: _vm.$t("game.inputMinBet")
    },
    on: {
      input: function ($event) {
        _vm.tableForm.minBet = _vm.tableForm.minBet.replace(/[^\d]/g, "");
      }
    },
    model: {
      value: _vm.tableForm.minBet,
      callback: function ($$v) {
        _vm.$set(_vm.tableForm, "minBet", $$v);
      },
      expression: "tableForm.minBet"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.maxBetSingle"),
      prop: "maxBetSingle",
      required: ""
    }
  }, [_c("el-input", {
    attrs: {
      type: "text",
      clearable: "",
      placeholder: _vm.$t("game.inputMaxBetSingle")
    },
    on: {
      input: function ($event) {
        _vm.tableForm.maxBetSingle = _vm.tableForm.maxBetSingle.replace(/[^\d]/g, "");
      }
    },
    model: {
      value: _vm.tableForm.maxBetSingle,
      callback: function ($$v) {
        _vm.$set(_vm.tableForm, "maxBetSingle", $$v);
      },
      expression: "tableForm.maxBetSingle"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.maxBet"),
      prop: "maxBet",
      required: ""
    }
  }, [_c("el-input", {
    attrs: {
      type: "text",
      clearable: "",
      placeholder: _vm.$t("game.inputMaxBet")
    },
    on: {
      input: function ($event) {
        _vm.tableForm.maxBet = _vm.tableForm.maxBet.replace(/[^\d]/g, "");
      }
    },
    model: {
      value: _vm.tableForm.maxBet,
      callback: function ($$v) {
        _vm.$set(_vm.tableForm, "maxBet", $$v);
      },
      expression: "tableForm.maxBet"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.maxBetTable"),
      prop: "maxBetTable",
      required: ""
    }
  }, [_c("el-input", {
    attrs: {
      type: "text",
      clearable: "",
      placeholder: _vm.$t("game.inputMaxBetTable")
    },
    on: {
      input: function ($event) {
        _vm.tableForm.maxBetTable = _vm.tableForm.maxBetTable.replace(/[^\d]/g, "");
      }
    },
    model: {
      value: _vm.tableForm.maxBetTable,
      callback: function ($$v) {
        _vm.$set(_vm.tableForm, "maxBetTable", $$v);
      },
      expression: "tableForm.maxBetTable"
    }
  })], 1)], 1), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: function ($event) {
        _vm.dialogTableVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.saveTable
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)], 1) : _vm._e(), _vm.dialogRoundVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("game.createRound"),
      visible: _vm.dialogRoundVisible,
      width: "60%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogRoundVisible = $event;
      }
    }
  }, [_c("el-form", {
    ref: "roundForm",
    staticStyle: {
      width: "100%"
    },
    attrs: {
      model: _vm.roundForm,
      size: "mini",
      "label-width": "220px"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.gameType"),
      prop: "gameTypeCode"
    }
  }, [_c("el-input", {
    attrs: {
      disabled: ""
    },
    model: {
      value: _vm.roundForm.gameTypeCode,
      callback: function ($$v) {
        _vm.$set(_vm.roundForm, "gameTypeCode", $$v);
      },
      expression: "roundForm.gameTypeCode"
    }
  })], 1)], 1), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: function ($event) {
        _vm.dialogRoundVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.createRound
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)], 1) : _vm._e(), _vm.dialogBettingVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("game.startBetting"),
      visible: _vm.dialogBettingVisible,
      width: "60%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogBettingVisible = $event;
      }
    }
  }, [_c("el-form", {
    ref: "bettingForm",
    staticStyle: {
      width: "100%"
    },
    attrs: {
      model: _vm.bettingForm,
      size: "mini",
      "label-width": "220px"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.bettingDuration"),
      prop: "duration"
    }
  }, [_c("el-input", {
    attrs: {
      type: "text",
      clearable: "",
      placeholder: _vm.$t("game.inputBettingDuration")
    },
    on: {
      input: function ($event) {
        _vm.bettingForm.duration = _vm.bettingForm.duration.replace(/[^\d]/g, "");
      }
    },
    model: {
      value: _vm.bettingForm.duration,
      callback: function ($$v) {
        _vm.$set(_vm.bettingForm, "duration", $$v);
      },
      expression: "bettingForm.duration"
    }
  })], 1)], 1), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: function ($event) {
        _vm.dialogBettingVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.startBetting
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)], 1) : _vm._e(), _vm.dialogResultVisible ? _c("el-dialog", {
    attrs: {
      title: `${_vm.$t("game.openResult")} - ${_vm.$t("game.roundNumber")}#${_vm.currentRound ? _vm.currentRound.round_number : ""}`,
      visible: _vm.dialogResultVisible,
      width: "70%",
      "custom-class": "result-dialog",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogResultVisible = $event;
      }
    }
  }, [_vm.tableInfo && _vm.tableInfo.game_type_code == "cockfight" ? _c("div", {
    staticClass: "py-6 md:py-4"
  }, [_c("div", {
    staticClass: "flex gap-6 justify-center px-2 md:flex-col md:gap-3"
  }, [_c("div", {
    staticClass: "flex flex-col items-center justify-center gap-2 cursor-pointer rounded-xl transition-all duration-300 border-2 flex-1 py-8 md:py-6 md:max-w-full md:mx-auto",
    class: _vm.cockfightForm.winner === "meron" ? "border-red-500 bg-red-50 shadow-lg shadow-red-200" : "border-gray-300 bg-white hover:border-red-300",
    on: {
      click: function ($event) {
        _vm.cockfightForm.winner = "meron";
      }
    }
  }, [_c("div", {
    staticClass: "text-6xl mb-2 md:text-4xl"
  }, [_vm._v("🐓")]), _c("div", {
    staticClass: "text-2xl font-bold text-red-500 md:text-lg"
  }, [_vm._v("MERON")])]), _c("div", {
    staticClass: "flex flex-col items-center justify-center gap-2 cursor-pointer rounded-xl transition-all duration-300 border-2 flex-1 py-8 md:py-6 md:max-w-full md:mx-auto",
    class: _vm.cockfightForm.winner === "bdd" ? "border-gray-500 bg-gray-50 shadow-lg shadow-gray-200" : "border-gray-300 bg-white hover:border-gray-400",
    on: {
      click: function ($event) {
        _vm.cockfightForm.winner = "bdd";
      }
    }
  }, [_c("div", {
    staticClass: "text-6xl mb-2 md:text-4xl"
  }, [_vm._v("🤝")]), _c("div", {
    staticClass: "text-2xl font-bold text-gray-500 md:text-lg"
  }, [_vm._v("BDD")])]), _c("div", {
    staticClass: "flex flex-col items-center justify-center gap-2 cursor-pointer rounded-xl transition-all duration-300 border-2 flex-1 py-8 md:py-6 md:max-w-full md:mx-auto",
    class: _vm.cockfightForm.winner === "wala" ? "border-blue-500 bg-blue-50 shadow-lg shadow-blue-200" : "border-gray-300 bg-white hover:border-blue-300",
    on: {
      click: function ($event) {
        _vm.cockfightForm.winner = "wala";
      }
    }
  }, [_c("div", {
    staticClass: "text-6xl mb-2 md:text-4xl"
  }, [_vm._v("🐓")]), _c("div", {
    staticClass: "text-2xl font-bold text-blue-500 md:text-lg"
  }, [_vm._v("WALA")])])])]) : _vm._e(), _vm.tableInfo && _vm.tableInfo.game_type_code == "sicbo" ? _c("div", {
    staticClass: "py-4 px-2"
  }, [_c("div", {
    staticClass: "mb-5"
  }, [_c("div", {
    staticClass: "text-gray-500 mb-2 md:text-sm"
  }, [_vm._v(_vm._s(_vm.$t("game.dice1")))]), _c("div", {
    staticClass: "grid grid-cols-6 gap-3 md:gap-2"
  }, _vm._l(6, function (n) {
    return _c("div", {
      key: "d1-" + n,
      staticClass: "aspect-square flex items-center justify-center cursor-pointer rounded-lg transition-all duration-300 border pb-2",
      class: _vm.sicboForm.dice1 === n ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-200" : "border-gray-300 bg-white text-gray-400 hover:border-red-300",
      on: {
        click: function ($event) {
          _vm.sicboForm.dice1 = n;
        }
      }
    }, [_c("span", {
      staticClass: "text-5xl leading-none md:text-3xl"
    }, [_vm._v(" " + _vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][n - 1]) + " ")])]);
  }), 0)]), _c("div", {
    staticClass: "mb-5"
  }, [_c("div", {
    staticClass: "text-gray-500 mb-2 md:text-sm"
  }, [_vm._v(_vm._s(_vm.$t("game.dice2")))]), _c("div", {
    staticClass: "grid grid-cols-6 gap-3 md:gap-2"
  }, _vm._l(6, function (n) {
    return _c("div", {
      key: "d2-" + n,
      staticClass: "aspect-square flex items-center justify-center cursor-pointer rounded-lg transition-all duration-300 border pb-2",
      class: _vm.sicboForm.dice2 === n ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-200" : "border-gray-300 bg-white text-gray-400 hover:border-red-300",
      on: {
        click: function ($event) {
          _vm.sicboForm.dice2 = n;
        }
      }
    }, [_c("span", {
      staticClass: "text-5xl leading-none md:text-3xl"
    }, [_vm._v(" " + _vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][n - 1]) + " ")])]);
  }), 0)]), _c("div", {
    staticClass: "mb-5"
  }, [_c("div", {
    staticClass: "text-gray-500 mb-2 md:text-sm"
  }, [_vm._v(_vm._s(_vm.$t("game.dice3")))]), _c("div", {
    staticClass: "grid grid-cols-6 gap-3 md:gap-2"
  }, _vm._l(6, function (n) {
    return _c("div", {
      key: "d3-" + n,
      staticClass: "aspect-square flex items-center justify-center cursor-pointer rounded-lg transition-all duration-300 border pb-2",
      class: _vm.sicboForm.dice3 === n ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-200" : "border-gray-300 bg-white text-gray-400 hover:border-red-300",
      on: {
        click: function ($event) {
          _vm.sicboForm.dice3 = n;
        }
      }
    }, [_c("span", {
      staticClass: "text-5xl leading-none md:text-3xl"
    }, [_vm._v(" " + _vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][n - 1]) + " ")])]);
  }), 0)]), _c("div", {
    staticClass: "flex items-center gap-8 p-5 bg-gray-50 rounded-lg md:flex-col md:items-start md:gap-4 md:p-4"
  }, [_c("div", {
    staticClass: "flex-1"
  }, [_c("div", {
    staticClass: "text-gray-500 text-sm mb-1 md:text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.totalPoints")) + ":")]), _c("div", {
    staticClass: "text-4xl font-bold text-blue-500 md:text-3xl"
  }, [_vm._v(_vm._s(_vm.sicboForm.dice1 + _vm.sicboForm.dice2 + _vm.sicboForm.dice3))])]), _c("div", {
    staticClass: "flex-1"
  }, [_c("div", {
    staticClass: "text-gray-500 text-sm mb-1 md:text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.oddEven")) + ":")]), _c("div", {
    staticClass: "text-3xl font-bold text-green-500 md:text-2xl"
  }, [_vm._v(_vm._s((_vm.sicboForm.dice1 + _vm.sicboForm.dice2 + _vm.sicboForm.dice3) % 2 === 0 ? _vm.$t("game.even") : _vm.$t("game.odd")))])]), _c("div", {
    staticClass: "flex-1"
  }, [_c("div", {
    staticClass: "text-gray-500 text-sm mb-1 md:text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.bigSmall")) + ":")]), _c("div", {
    staticClass: "text-3xl font-bold text-orange-500 md:text-2xl"
  }, [_vm._v(_vm._s(_vm.sicboForm.dice1 + _vm.sicboForm.dice2 + _vm.sicboForm.dice3 >= 11 ? _vm.$t("game.big") : _vm.$t("game.small")))])])])]) : _vm._e(), _c("div", {
    staticClass: "dialog-footer md:flex md:flex-col md:gap-2",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    staticClass: "md:w-full",
    on: {
      click: function ($event) {
        _vm.dialogResultVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    staticClass: "md:w-full",
    attrs: {
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.setResult
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)]) : _vm._e(), _vm.dialogStatsVisible ? _c("el-dialog", {
    attrs: {
      title: `${_vm.$t("game.bettingStats")} - ${_vm.$t("game.roundNumber")}#${_vm.currentRound ? _vm.currentRound.round_number : ""}`,
      visible: _vm.dialogStatsVisible,
      width: "70%"
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogStatsVisible = $event;
      },
      close: _vm.handleStatsDialogClose
    }
  }, [_c("div", {
    staticStyle: {
      display: "flex",
      "align-items": "center",
      "justify-content": "space-between",
      width: "100%"
    },
    attrs: {
      slot: "title"
    },
    slot: "title"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.bettingStats")) + " - " + _vm._s(_vm.$t("game.roundNumber")) + "#" + _vm._s(_vm.currentRound ? _vm.currentRound.round_number : ""))]), _c("div", {
    staticStyle: {
      display: "flex",
      "align-items": "center",
      gap: "15px",
      "margin-right": "40px"
    }
  }, [_c("el-button", {
    attrs: {
      size: "mini",
      icon: "el-icon-refresh"
    },
    on: {
      click: _vm.loadBetStats
    }
  }, [_vm._v(_vm._s(_vm.$t("game.refresh")))]), _c("div", {
    staticStyle: {
      display: "flex",
      "align-items": "center",
      gap: "10px"
    }
  }, [_c("span", {
    staticStyle: {
      "font-size": "14px",
      "font-weight": "normal"
    }
  }, [_vm._v(_vm._s(_vm.$t("game.autoRefresh")))]), _c("el-switch", {
    on: {
      change: _vm.handleAutoRefreshChange
    },
    model: {
      value: _vm.autoRefreshStats,
      callback: function ($$v) {
        _vm.autoRefreshStats = $$v;
      },
      expression: "autoRefreshStats"
    }
  })], 1)], 1)]), _vm.betStats ? _c("div", [_c("el-descriptions", {
    staticStyle: {
      "margin-bottom": "20px"
    },
    attrs: {
      direction: "vertical",
      column: 4,
      border: ""
    }
  }, [_c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalBetAmount"),
      span: 1
    }
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.totalBetAmount, 0)))]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalBetCountUsers"),
      span: 1
    }
  }, [_vm._v(_vm._s(_vm.betStats.totalBets) + " / " + _vm._s(_vm.betStats.totalBetUsers))]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalWinAmount"),
      span: 1
    }
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.currentRound.total_win_amount, 0)))]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalLossAmount"),
      span: 1
    }
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.currentRound.total_loss_amount, 0)))])], 1), _vm.tableInfo && _vm.tableInfo.game_type_code === "cockfight" && _vm.betStats.cockfightStats ? _c("div", {
    staticClass: "bet-breakdown"
  }, [_c("div", {
    staticClass: "bet-breakdown__title"
  }, [_vm._v(_vm._s(_vm.$t("game.cockfightBetBreakdown")))]), _c("div", {
    staticClass: "bet-breakdown__grid"
  }, [_c("div", {
    staticClass: "bet-breakdown__item is-meron"
  }, [_vm.betStats.cockfightStats.meronWalaDifference ? _c("div", {
    staticClass: "bet-breakdown__diff",
    class: _vm.betStats.cockfightStats.meronWalaDifference > 0 ? "is-positive" : "is-negative"
  }, [_vm._v(" " + _vm._s(_vm.betStats.cockfightStats.meronWalaDifference > 0 ? "+" : "-") + " " + _vm._s(_vm._f("formatCurrencySymbol")(Math.abs(_vm.betStats.cockfightStats.meronWalaDifference), 0)) + " ")]) : _vm._e(), _c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.meron")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.cockfightStats.meronAmount, 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item is-wala"
  }, [_vm.betStats.cockfightStats.meronWalaDifference ? _c("div", {
    staticClass: "bet-breakdown__diff",
    class: _vm.betStats.cockfightStats.meronWalaDifference > 0 ? "is-negative" : "is-positive"
  }, [_vm._v(" " + _vm._s(_vm.betStats.cockfightStats.meronWalaDifference > 0 ? "-" : "+") + " " + _vm._s(_vm._f("formatCurrencySymbol")(Math.abs(_vm.betStats.cockfightStats.meronWalaDifference), 0)) + " ")]) : _vm._e(), _c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.wala")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.cockfightStats.walaAmount, 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item is-bdd"
  }, [_c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.bdd")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.cockfightStats.bddAmount, 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item bet-breakdown__item--wide is-diff"
  }, [_c("div", {
    staticClass: "diff-control"
  }, [_c("div", {
    staticClass: "diff-control__title"
  }, [_vm._v(_vm._s(_vm.$t("game.meronWalaDiff")))]), _c("div", {
    staticClass: "diff-control__calculator"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.manualBetAmount")) + ":")]), _c("span", {
    staticClass: "diff-control__operand"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.cockfightStats.meronWalaDifference, 0)) + " ")]), _c("span", {
    staticClass: "diff-control__operator"
  }, [_vm._v("*")]), _c("span", {
    staticClass: "diff-control__expression"
  }, [_vm._v(" (100% - "), _c("span", {
    staticClass: "diff-control__input-wrapper"
  }, [_c("el-input", {
    attrs: {
      size: "mini",
      min: 0,
      max: 1000
    },
    on: {
      blur: function ($event) {
        return _vm.clampPercent("cockfightDiffPercent");
      },
      input: function ($event) {
        return _vm.handlePercentInput("cockfightDiffPercent", $event);
      }
    },
    model: {
      value: _vm.cockfightDiffPercent,
      callback: function ($$v) {
        _vm.cockfightDiffPercent = _vm._n($$v);
      },
      expression: "cockfightDiffPercent"
    }
  }, [_c("template", {
    slot: "append"
  }, [_vm._v("%")])], 2), _c("el-button", {
    attrs: {
      size: "mini",
      type: "primary",
      loading: _vm.cockfightDiffSaving,
      disabled: !_vm.tableId
    },
    on: {
      click: function ($event) {
        return _vm.saveBetDiffPercent("cockfight");
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.save")) + " ")])], 1), _vm._v(" ) ")]), _c("span", {
    staticClass: "diff-control__operator"
  }, [_vm._v("=")]), _c("strong", {
    staticClass: "diff-control__result"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.diffWithPercent(_vm.betStats.cockfightStats.meronWalaDifference, _vm.cockfightDiffPercent), 0)) + " ")])])])])])]) : _vm._e(), _vm.tableInfo && _vm.tableInfo.game_type_code === "sicbo" && _vm.betStats.sicboStats ? _c("div", {
    staticClass: "bet-breakdown"
  }, [_c("div", {
    staticClass: "bet-breakdown__title"
  }, [_vm._v(_vm._s(_vm.$t("game.sicboBetBreakdown")))]), _c("div", {
    staticClass: "bet-breakdown__grid"
  }, [_c("div", {
    staticClass: "bet-breakdown__item is-big"
  }, [_vm.betStats.sicboStats.bigSmallDifference ? _c("div", {
    staticClass: "bet-breakdown__diff",
    class: _vm.betStats.sicboStats.bigSmallDifference > 0 ? "is-positive" : "is-negative"
  }, [_vm._v(" " + _vm._s(_vm.betStats.sicboStats.bigSmallDifference > 0 ? "+" : "-") + " " + _vm._s(_vm._f("formatCurrencySymbol")(Math.abs(_vm.betStats.sicboStats.bigSmallDifference), 0)) + " ")]) : _vm._e(), _c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.big")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.sicboStats.bigAmount, 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item is-small"
  }, [_vm.betStats.sicboStats.bigSmallDifference ? _c("div", {
    staticClass: "bet-breakdown__diff",
    class: _vm.betStats.sicboStats.bigSmallDifference > 0 ? "is-negative" : "is-positive"
  }, [_vm._v(" " + _vm._s(_vm.betStats.sicboStats.bigSmallDifference > 0 ? "-" : "+") + " " + _vm._s(_vm._f("formatCurrencySymbol")(Math.abs(_vm.betStats.sicboStats.bigSmallDifference), 0)) + " ")]) : _vm._e(), _c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.small")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.sicboStats.smallAmount, 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item is-odd"
  }, [_vm.betStats.sicboStats.oddEvenDifference ? _c("div", {
    staticClass: "bet-breakdown__diff",
    class: _vm.betStats.sicboStats.oddEvenDifference > 0 ? "is-positive" : "is-negative"
  }, [_vm._v(" " + _vm._s(_vm.betStats.sicboStats.oddEvenDifference > 0 ? "+" : "-") + " " + _vm._s(_vm._f("formatCurrencySymbol")(Math.abs(_vm.betStats.sicboStats.oddEvenDifference), 0)) + " ")]) : _vm._e(), _c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.odd")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.sicboStats.oddAmount, 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item is-even"
  }, [_vm.betStats.sicboStats.oddEvenDifference ? _c("div", {
    staticClass: "bet-breakdown__diff",
    class: _vm.betStats.sicboStats.oddEvenDifference > 0 ? "is-negative" : "is-positive"
  }, [_vm._v(" " + _vm._s(_vm.betStats.sicboStats.oddEvenDifference > 0 ? "-" : "+") + " " + _vm._s(_vm._f("formatCurrencySymbol")(Math.abs(_vm.betStats.sicboStats.oddEvenDifference), 0)) + " ")]) : _vm._e(), _c("div", {
    staticClass: "bet-breakdown__label"
  }, [_vm._v(_vm._s(_vm.$t("game.even")))]), _c("div", {
    staticClass: "bet-breakdown__value"
  }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.sicboStats.evenAmount, 0)))])]), _c("div", {
    staticClass: "bet-breakdown__item bet-breakdown__item--wide is-diff"
  }, [_c("div", {
    staticClass: "diff-control"
  }, [_c("div", {
    staticClass: "diff-control__title"
  }, [_vm._v(_vm._s(_vm.$t("game.bigSmallDiff")))]), _c("div", {
    staticClass: "diff-control__calculator"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.manualBetAmount")) + ":")]), _c("span", {
    staticClass: "diff-control__operand"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.sicboStats.bigSmallDifference, 0)) + " ")]), _c("span", {
    staticClass: "diff-control__operator"
  }, [_vm._v("*")]), _c("span", {
    staticClass: "diff-control__expression"
  }, [_vm._v(" (100% - "), _c("span", {
    staticClass: "diff-control__input-wrapper"
  }, [_c("el-input", {
    attrs: {
      size: "mini",
      min: 0,
      max: 1000
    },
    on: {
      blur: function ($event) {
        return _vm.clampPercent("bigSmallDiffPercent");
      },
      input: function ($event) {
        return _vm.handlePercentInput("bigSmallDiffPercent", $event);
      }
    },
    model: {
      value: _vm.bigSmallDiffPercent,
      callback: function ($$v) {
        _vm.bigSmallDiffPercent = _vm._n($$v);
      },
      expression: "bigSmallDiffPercent"
    }
  }, [_c("template", {
    slot: "append"
  }, [_vm._v("%")])], 2), _c("el-button", {
    attrs: {
      size: "mini",
      type: "primary",
      loading: _vm.bigSmallDiffSaving,
      disabled: !_vm.tableId
    },
    on: {
      click: function ($event) {
        return _vm.saveBetDiffPercent("sicbo");
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.save")) + " ")])], 1), _vm._v(" ) ")]), _c("span", {
    staticClass: "diff-control__operator"
  }, [_vm._v("=")]), _c("strong", {
    staticClass: "diff-control__result"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.diffWithPercent(_vm.betStats.sicboStats.bigSmallDifference, _vm.bigSmallDiffPercent), 0)) + " ")])])])]), _c("div", {
    staticClass: "bet-breakdown__item bet-breakdown__item--wide is-diff"
  }, [_c("div", {
    staticClass: "diff-control"
  }, [_c("div", {
    staticClass: "diff-control__title"
  }, [_vm._v(_vm._s(_vm.$t("game.oddEvenDiff")))]), _c("div", {
    staticClass: "diff-control__calculator"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.manualBetAmount")) + ":")]), _c("span", {
    staticClass: "diff-control__operand"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.betStats.sicboStats.oddEvenDifference, 0)) + " ")]), _c("span", {
    staticClass: "diff-control__operator"
  }, [_vm._v("*")]), _c("span", {
    staticClass: "diff-control__expression"
  }, [_vm._v(" (100% - "), _c("el-input", {
    attrs: {
      size: "mini",
      min: 0,
      max: 1000
    },
    on: {
      blur: function ($event) {
        return _vm.clampPercent("oddEvenDiffPercent");
      },
      input: function ($event) {
        return _vm.handlePercentInput("oddEvenDiffPercent", $event);
      }
    },
    model: {
      value: _vm.oddEvenDiffPercent,
      callback: function ($$v) {
        _vm.oddEvenDiffPercent = _vm._n($$v);
      },
      expression: "oddEvenDiffPercent"
    }
  }, [_c("template", {
    slot: "append"
  }, [_vm._v("%")])], 2), _vm._v(" ) ")], 1), _c("span", {
    staticClass: "diff-control__operator"
  }, [_vm._v("=")]), _c("strong", {
    staticClass: "diff-control__result"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(_vm.diffWithPercent(_vm.betStats.sicboStats.oddEvenDifference, _vm.oddEvenDiffPercent), 0)) + " ")])])])])])]) : _vm._e(), _c("el-table", {
    staticClass: "m-t-10",
    attrs: {
      data: Object.values(_vm.betStats.statsByOption || {}),
      border: "",
      size: "small"
    }
  }, [_c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betOption"),
      prop: "optionName",
      align: "center"
    }
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betAmount"),
      prop: "totalAmount",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.totalAmount, 0)) + " ")];
      }
    }], null, false, 2179905300)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betCount"),
      prop: "betCount",
      align: "center"
    }
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betUserCount"),
      prop: "betUserCount",
      align: "center"
    }
  })], 1)], 1) : _vm._e()]) : _vm._e(), _vm.dialogOddsVisible ? _c("el-dialog", {
    attrs: {
      title: `${_vm.$t("game.editOdds")} - ${_vm.$t("game.roundNumber")}#${_vm.currentRound ? _vm.currentRound.round_number : ""}`,
      visible: _vm.dialogOddsVisible,
      width: "70%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogOddsVisible = $event;
      }
    }
  }, [_c("el-form", {
    ref: "oddsForm",
    staticStyle: {
      width: "100%"
    },
    attrs: {
      model: _vm.oddsForm,
      size: "mini",
      "label-width": "150px"
    }
  }, _vm._l(_vm.oddsForm.options, function (option) {
    return _c("el-form-item", {
      key: option.betOptionId,
      attrs: {
        label: option.name
      }
    }, [_c("el-input-number", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        precision: 2,
        step: 0.01
      },
      model: {
        value: option.odds,
        callback: function ($$v) {
          _vm.$set(option, "odds", $$v);
        },
        expression: "option.odds"
      }
    })], 1);
  }), 1), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: function ($event) {
        _vm.dialogOddsVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.saveOdds
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)], 1) : _vm._e(), _vm.dialogUsersVisible ? _c("el-dialog", {
    attrs: {
      title: `${_vm.$t("game.bettingUsers")} - ${_vm.$t("game.roundNumber")}#${_vm.currentRound ? _vm.currentRound.round_number : ""}`,
      visible: _vm.dialogUsersVisible,
      width: "80%"
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogUsersVisible = $event;
      }
    }
  }, [_vm.betUsers ? _c("el-table", {
    attrs: {
      data: _vm.betUsers.users,
      border: "",
      size: "small"
    }
  }, [_c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betId"),
      width: "80",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.id) + " ")];
      }
    }], null, false, 3411552848)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.userId"),
      width: "80",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.user_id) + " ")];
      }
    }], null, false, 1085206654)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.username"),
      width: "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.user ? scope.row.user.username : "-") + " ")];
      }
    }], null, false, 2405405293)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betOptionName"),
      width: "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.betOption ? _vm.formatBetOptionName(scope.row.betOption.bet_value) : "-") + " ")];
      }
    }], null, false, 2893002217)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betAmount"),
      width: "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.bet_amount, 0)) + " ")];
      }
    }], null, false, 4100992058)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.odds"),
      width: "80",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.odds) + "x ")];
      }
    }], null, false, 1789855097)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.potentialWin"),
      width: "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.potential_win, 0)) + " ")];
      }
    }], null, false, 1449770245)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.potentialLoss"),
      width: "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.potential_loss, 0)) + " ")];
      }
    }], null, false, 1410300726)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.status"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.status == "pending" ? _c("el-tag", {
          attrs: {
            type: "info"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.pending")))]) : scope.row.status == "win" ? _c("el-tag", {
          attrs: {
            type: "success"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.win")))]) : scope.row.status == "lose" ? _c("el-tag", {
          attrs: {
            type: "danger"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.lose")))]) : scope.row.status == "refund" ? _c("el-tag", {
          attrs: {
            type: "warning"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.refunded")))]) : scope.row.status == "cancelled" ? _c("el-tag", {
          attrs: {
            type: "info"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.cancelled")))]) : _c("el-tag", {
          attrs: {
            type: "info"
          }
        }, [_vm._v(_vm._s(scope.row.status))])];
      }
    }], null, false, 3933054992)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.actualWin"),
      width: "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.actual_win, 0)) + " ")];
      }
    }], null, false, 2770298811)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.actualLoss"),
      width: "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrencySymbol")(scope.row.actual_loss, 0)) + " ")];
      }
    }], null, false, 3958652584)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betTime"),
      "min-width": "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.bet_time)) + " ")];
      }
    }], null, false, 2338325951)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.settleTime"),
      "min-width": "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.settle_time ? _c("span", [_vm._v(_vm._s(_vm._f("dateTimeFormat")(scope.row.settle_time)))]) : _c("span", [_vm._v("-")])];
      }
    }], null, false, 777130439)
  })], 1) : _vm._e()], 1) : _vm._e(), _vm.dialogVideoVisible ? _c("el-dialog", {
    attrs: {
      title: `${_vm.$t("game.uploadVideo")} - ${_vm.$t("game.roundNumber")}#${_vm.videoForm.roundNumber || ""}`,
      visible: _vm.dialogVideoVisible,
      width: "60%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogVideoVisible = $event;
      },
      close: _vm.resetVideoDialog
    }
  }, [_c("el-form", {
    attrs: {
      model: _vm.videoForm,
      size: "mini",
      "label-width": "120px"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.videoUrl")
    }
  }, [_c("el-input", {
    attrs: {
      placeholder: _vm.$t("game.videoUrlPlaceholder"),
      clearable: ""
    },
    model: {
      value: _vm.videoForm.videoUrl,
      callback: function ($$v) {
        _vm.$set(_vm.videoForm, "videoUrl", $$v);
      },
      expression: "videoForm.videoUrl"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.uploadVideo")
    }
  }, [_c("div", {
    staticStyle: {
      display: "flex",
      "align-items": "center",
      gap: "10px"
    }
  }, [_c("el-button", {
    attrs: {
      type: "primary",
      size: "small",
      loading: _vm.videoForm.uploading
    },
    on: {
      click: _vm.triggerVideoFileInput
    }
  }, [_vm._v(" " + _vm._s(_vm.videoForm.uploading ? _vm.$t("common.loading") : _vm.$t("game.selectVideoFile")) + " ")]), _c("span", {
    staticStyle: {
      color: "#909399",
      "font-size": "12px"
    }
  }, [_vm._v(_vm._s(_vm.$t("game.videoFileHint")))])], 1), _vm.videoForm.uploading || _vm.videoForm.uploadProgress > 0 ? _c("el-progress", {
    staticStyle: {
      "margin-top": "10px"
    },
    attrs: {
      percentage: _vm.videoForm.uploadProgress,
      "stroke-width": 6,
      status: _vm.videoForm.uploadProgress === 100 ? "success" : undefined
    }
  }) : _vm._e()], 1)], 1), _c("input", {
    ref: "videoFileInput",
    staticStyle: {
      display: "none"
    },
    attrs: {
      type: "file",
      accept: "video/*"
    },
    on: {
      change: _vm.handleVideoFileChange
    }
  }), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: function ($event) {
        _vm.dialogVideoVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.videoSaving
    },
    on: {
      click: _vm.saveVideoUrl
    }
  }, [_vm._v(_vm._s(_vm.$t("common.save")))])], 1)], 1) : _vm._e(), _vm.dialogStopBettingVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("common.warning"),
      visible: _vm.dialogStopBettingVisible,
      width: "40%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogStopBettingVisible = $event;
      }
    }
  }, [_c("div", {
    staticStyle: {
      padding: "20px 0"
    }
  }, [_vm._v(_vm._s(_vm.$t("game.confirmStopBetting")))]), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: function ($event) {
        _vm.dialogStopBettingVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.confirmStopBetting
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)]) : _vm._e(), _vm.dialogCancelRoundVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("game.cancelRoundTitle"),
      visible: _vm.dialogCancelRoundVisible,
      width: "40%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogCancelRoundVisible = $event;
      }
    }
  }, [_c("el-form", {
    ref: "cancelForm",
    staticStyle: {
      width: "100%"
    },
    attrs: {
      model: _vm.cancelForm,
      size: "mini",
      "label-width": "120px"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.cancelReason"),
      prop: "reason",
      required: ""
    }
  }, [_c("el-input", {
    attrs: {
      type: "textarea",
      rows: 4,
      placeholder: _vm.$t("game.cancelReason")
    },
    model: {
      value: _vm.cancelForm.reason,
      callback: function ($$v) {
        _vm.$set(_vm.cancelForm, "reason", $$v);
      },
      expression: "cancelForm.reason"
    }
  })], 1)], 1), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: function ($event) {
        _vm.dialogCancelRoundVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.confirmCancelRound
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)], 1) : _vm._e(), _vm.dialogStatusVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("common.warning"),
      visible: _vm.dialogStatusVisible,
      width: "40%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogStatusVisible = $event;
      }
    }
  }, [_c("div", [_vm._v(_vm._s(_vm.$t("game.confirmTableStatusChange", {
    status: _vm.statusForm.targetStatus === 1 ? _vm.$t("game.statusOnline") : _vm.$t("game.statusOffline")
  })))]), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: _vm.cancelStatusChange
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.confirmStatusChange
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)]) : _vm._e(), _vm.dialogOnlineStatusVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("common.warning"),
      visible: _vm.dialogOnlineStatusVisible,
      width: "40%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogOnlineStatusVisible = $event;
      }
    }
  }, [_c("div", [_vm._v(_vm._s(_vm.$t("game.confirmTableStatusChange", {
    status: _vm.statusForm.targetOnlineStatus === 1 ? _vm.$t("game.statusOnline") : _vm.$t("game.statusOffline")
  })))]), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: _vm.cancelOnlineStatusChange
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.confirmOnlineStatusChange
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)]) : _vm._e()], 1);
};
var staticRenderFns = [];
render._withStripped = true;
