__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "app-container"
  }, [_c("div", {
    staticClass: "filter-container"
  }, [_c("el-select", {
    staticClass: "filter-item",
    staticStyle: {
      width: "200px"
    },
    attrs: {
      placeholder: _vm.$t("game.selectGameType"),
      size: "small",
      clearable: ""
    },
    on: {
      change: _vm.handleFilter
    },
    model: {
      value: _vm.listQuery.gameType,
      callback: function ($$v) {
        _vm.$set(_vm.listQuery, "gameType", $$v);
      },
      expression: "listQuery.gameType"
    }
  }, [_c("el-option", {
    attrs: {
      label: _vm.$t("game.allGameTypes"),
      value: ""
    }
  }), _c("el-option", {
    attrs: {
      label: _vm.$t("game.cockfight"),
      value: "cockfight"
    }
  }), _c("el-option", {
    attrs: {
      label: _vm.$t("game.sicbo"),
      value: "sicbo"
    }
  })], 1), _c("el-button", {
    staticClass: "filter-item",
    attrs: {
      size: "small",
      type: "primary",
      icon: "el-icon-search"
    },
    on: {
      click: _vm.handleFilter
    }
  }, [_vm._v(_vm._s(_vm.$t("common.search")) + " ")])], 1), _c("el-table", {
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
      label: "ID",
      width: "80",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.id) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.gameType"),
      width: "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            size: "small",
            type: "info"
          }
        }, [_vm._v(" " + _vm._s(scope.row.game_type_code === "cockfight" ? "🐓" : scope.row.game_type_code === "sicbo" ? "🎲" : "") + " " + _vm._s(scope.row.game_type_code) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betType"),
      "min-width": "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.bet_type) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betValue"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.bet_value) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betName"),
      "min-width": "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("strong", [_vm._v(_vm._s(scope.row.name))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.defaultOdds"),
      width: "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            type: "warning"
          }
        }, [_vm._v(_vm._s(scope.row.odds))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.maxBetLimit"),
      width: "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [Number(scope.row.max_bet_limit) === 0 ? _c("span", [_vm._v(_vm._s(_vm.$t("game.unlimited")))]) : _c("span", [_vm._v(_vm._s(_vm._f("formatCurrency")(scope.row.max_bet_limit)))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.maxBetUserLimit"),
      width: "170",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [Number(scope.row.max_bet_user_limit || 0) === 0 ? _c("span", [_vm._v(_vm._s(_vm.$t("game.unlimited")))]) : _c("span", [_vm._v(_vm._s(_vm._f("formatCurrency")(scope.row.max_bet_user_limit)))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.sortOrder"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.sort_order) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.status"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.status == 1 ? _c("el-tag", {
          attrs: {
            type: "success"
          }
        }, [_vm._v(_vm._s(_vm.$t("announcement.enabled")))]) : _c("el-tag", {
          attrs: {
            type: "danger"
          }
        }, [_vm._v(_vm._s(_vm.$t("announcement.disabled")))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.createdAt"),
      "min-width": "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.created_at)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.operation"),
      align: "center",
      width: "140",
      "class-name": "small-padding fixed-width",
      fixed: "right"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("div", {
          staticClass: "table-option"
        }, [_c("el-button", {
          attrs: {
            size: "mini",
            type: "primary"
          },
          on: {
            click: function ($event) {
              return _vm.handleEdit(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("common.edit")) + " ")])], 1)];
      }
    }])
  })], 1), _vm.dialogFormVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("game.updateOdds"),
      visible: _vm.dialogFormVisible,
      width: "70%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogFormVisible = $event;
      }
    }
  }, [_c("el-form", {
    ref: "form",
    staticStyle: {
      width: "100%"
    },
    attrs: {
      model: _vm.form,
      size: "mini",
      "label-width": "120px"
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
      value: _vm.form.gameTypeCode,
      callback: function ($$v) {
        _vm.$set(_vm.form, "gameTypeCode", $$v);
      },
      expression: "form.gameTypeCode"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.betType"),
      prop: "betType"
    }
  }, [_c("el-input", {
    attrs: {
      disabled: ""
    },
    model: {
      value: _vm.form.betType,
      callback: function ($$v) {
        _vm.$set(_vm.form, "betType", $$v);
      },
      expression: "form.betType"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.betValue"),
      prop: "betValue"
    }
  }, [_c("el-input", {
    attrs: {
      disabled: ""
    },
    model: {
      value: _vm.form.betValue,
      callback: function ($$v) {
        _vm.$set(_vm.form, "betValue", $$v);
      },
      expression: "form.betValue"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.betName"),
      prop: "name"
    }
  }, [_c("el-input", {
    attrs: {
      disabled: ""
    },
    model: {
      value: _vm.form.name,
      callback: function ($$v) {
        _vm.$set(_vm.form, "name", $$v);
      },
      expression: "form.name"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.defaultOdds"),
      prop: "odds",
      required: ""
    }
  }, [_c("el-input-number", {
    staticStyle: {
      width: "100%"
    },
    attrs: {
      precision: 2,
      step: 0.01,
      min: 0.01
    },
    model: {
      value: _vm.form.odds,
      callback: function ($$v) {
        _vm.$set(_vm.form, "odds", $$v);
      },
      expression: "form.odds"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.maxBetLimit"),
      prop: "maxBetLimit"
    }
  }, [_c("el-input-number", {
    staticStyle: {
      width: "100%"
    },
    attrs: {
      precision: 0,
      step: 1,
      min: 0
    },
    model: {
      value: _vm.form.maxBetLimit,
      callback: function ($$v) {
        _vm.$set(_vm.form, "maxBetLimit", $$v);
      },
      expression: "form.maxBetLimit"
    }
  }), _c("div", {
    staticClass: "form-hint"
  }, [_vm._v(_vm._s(_vm.$t("game.maxBetLimitHint")))])], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.maxBetUserLimit"),
      prop: "maxBetUserLimit"
    }
  }, [_c("el-input-number", {
    staticStyle: {
      width: "100%"
    },
    attrs: {
      precision: 0,
      step: 1,
      min: 0
    },
    model: {
      value: _vm.form.maxBetUserLimit,
      callback: function ($$v) {
        _vm.$set(_vm.form, "maxBetUserLimit", $$v);
      },
      expression: "form.maxBetUserLimit"
    }
  }), _c("div", {
    staticClass: "form-hint"
  }, [_vm._v(_vm._s(_vm.$t("game.maxBetUserLimitHint")))])], 1)], 1), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: function ($event) {
        _vm.dialogFormVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.saveData
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)], 1) : _vm._e()], 1);
};
var staticRenderFns = [];
render._withStripped = true;
