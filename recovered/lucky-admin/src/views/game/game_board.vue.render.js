__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "app-container game-board-page"
  }, [_c("div", {
    staticClass: "flex mb-2 md:hidden"
  }, [_c("el-select", {
    staticClass: "board-table-select",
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
  }), 1)], 1), !_vm.tableId ? _c("div", {
    staticClass: "board-placeholder"
  }, [_vm._v(" " + _vm._s(_vm.$t("game.selectTableToView")) + " ")]) : _c("div", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.roundsLoading,
      expression: "roundsLoading"
    }],
    staticClass: "board-panel"
  }, [_vm.lastRound ? [_c("div", {
    staticClass: "board-row board-row--meta"
  }, [_c("div", {
    staticClass: "round-info"
  }, [_c("strong", {
    staticClass: "round-value"
  }, [_vm._v("#" + _vm._s(_vm.lastRound.round_number))])]), _c("div", {
    staticClass: "w-full px-8 text-4xl",
    class: {
      "text-red-500": _vm.countdown > 0,
      "text-black": _vm.countdown <= 0
    }
  }, [_vm._v(_vm._s(_vm.countdownDisplay))])]), _c("div", {
    staticClass: "board-row board-row--status"
  }, [_c("div", {
    staticClass: "status-value",
    class: `is-${_vm.lastRound.status}`
  }, [_vm._v(" " + _vm._s(_vm.statusText(_vm.lastRound.status)) + " ")])]), _vm.differenceRows.length ? _c("div", {
    staticClass: "diff-stack"
  }, _vm._l(_vm.differenceRows, function (row) {
    return _c("div", {
      key: row.key,
      staticClass: "diff-stack__item",
      class: row.tone
    }, [_c("div", {
      staticClass: "diff-stack__label"
    }, [_vm._v(_vm._s(row.label.toUpperCase()))]), _c("div", {
      staticClass: "diff-stack__sub"
    }, [_vm._v(_vm._s(_vm.$t("game.exceed")))]), _c("div", {
      staticClass: "diff-stack__value"
    }, [_vm._v(_vm._s(_vm._f("formatCurrencySymbol")(row.amount, 0)))])]);
  }), 0) : _c("div", {
    staticClass: "board-placeholder board-placeholder--muted"
  }, [_vm._v(" " + _vm._s(_vm.$t("game.noBoardStats")) + " ")])] : _c("div", {
    staticClass: "board-placeholder board-placeholder--muted"
  }, [_vm._v(" " + _vm._s(_vm.$t("game.noActiveRound")) + " ")])], 2)]);
};
var staticRenderFns = [];
render._withStripped = true;
