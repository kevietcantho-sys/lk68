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
  }, [_c("el-input", {
    staticClass: "filter-item",
    staticStyle: {
      width: "200px"
    },
    attrs: {
      placeholder: "ID",
      size: "small",
      clearable: ""
    },
    model: {
      value: _vm.listQuery.id,
      callback: function ($$v) {
        _vm.$set(_vm.listQuery, "id", $$v);
      },
      expression: "listQuery.id"
    }
  }), _c("el-input", {
    staticClass: "filter-item",
    staticStyle: {
      width: "200px"
    },
    attrs: {
      placeholder: _vm.$t("game.tableName"),
      size: "small",
      clearable: ""
    },
    model: {
      value: _vm.listQuery.name,
      callback: function ($$v) {
        _vm.$set(_vm.listQuery, "name", $$v);
      },
      expression: "listQuery.name"
    }
  }), _c("el-select", {
    staticClass: "filter-item",
    staticStyle: {
      width: "200px"
    },
    attrs: {
      placeholder: _vm.$t("game.selectGameType"),
      size: "small",
      clearable: ""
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
      label: _vm.$t("game.cockfight"),
      value: "cockfight"
    }
  }), _c("el-option", {
    attrs: {
      label: _vm.$t("game.sicbo"),
      value: "sicbo"
    }
  })], 1), _c("el-select", {
    staticClass: "filter-item",
    staticStyle: {
      width: "200px"
    },
    attrs: {
      placeholder: _vm.$t("common.status"),
      size: "small",
      clearable: ""
    },
    model: {
      value: _vm.listQuery.status,
      callback: function ($$v) {
        _vm.$set(_vm.listQuery, "status", $$v);
      },
      expression: "listQuery.status"
    }
  }, [_c("el-option", {
    attrs: {
      label: _vm.$t("common.enabled"),
      value: 1
    }
  }), _c("el-option", {
    attrs: {
      label: _vm.$t("common.disabled"),
      value: 0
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
  }, [_vm._v(_vm._s(_vm.$t("common.search")) + " ")]), _c("el-button", {
    staticClass: "filter-item",
    attrs: {
      size: "small",
      type: "primary",
      icon: "el-icon-plus"
    },
    on: {
      click: _vm.handleAdd
    }
  }, [_vm._v(_vm._s(_vm.$t("common.create")) + " ")])], 1), _c("el-table", {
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
      label: _vm.$t("game.tableName"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.name) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.gameType"),
      "min-width": "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.gameType ? _c("div", [_c("div", [_vm._v(_vm._s(scope.row.gameType.name))]), _c("el-tag", {
          attrs: {
            size: "mini",
            type: "info"
          }
        }, [_vm._v(_vm._s(scope.row.gameType.code))])], 1) : _c("span", [_vm._v("-")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.status"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.status == 1 ? _c("el-tag", {
          attrs: {
            type: "success"
          }
        }, [_vm._v(_vm._s(_vm.$t("common.enabled")))]) : _c("el-tag", {
          attrs: {
            type: "danger"
          }
        }, [_vm._v(_vm._s(_vm.$t("common.disabled")))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.online_status"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.online_status == 1 ? _c("el-tag", {
          attrs: {
            type: "success"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.statusOnline")))]) : _c("el-tag", {
          attrs: {
            type: "danger"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.statusOffline")))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.minBet"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(scope.row.min_bet)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.maxBet"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(scope.row.max_bet)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.startTime"),
      "min-width": "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.started_at)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.endTime"),
      "min-width": "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.ended_at)) + " ")];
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
      width: "200",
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
            type: "success"
          },
          on: {
            click: function ($event) {
              return _vm.handleRound(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("game.rounds")) + " ")]), _c("el-button", {
          attrs: {
            size: "mini",
            type: "primary"
          },
          on: {
            click: function ($event) {
              return _vm.handleEdit(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("common.edit")) + " ")]), _c("el-button", {
          attrs: {
            size: "mini",
            type: "warning"
          },
          on: {
            click: function ($event) {
              return _vm.handleViewApiKey(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("game.apiKey")) + " ")]), _c("el-button", {
          attrs: {
            size: "mini",
            type: "danger"
          },
          on: {
            click: function ($event) {
              return _vm.handleDelete(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("common.delete")) + " ")])], 1)];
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
  })], 1), _vm.dialogFormVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.form.id ? _vm.$t("game.editGame") : _vm.$t("game.createGame"),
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
      value: _vm.form.name,
      callback: function ($$v) {
        _vm.$set(_vm.form, "name", $$v);
      },
      expression: "form.name"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.gameType"),
      prop: "gameType",
      required: ""
    }
  }, [_c("el-select", {
    staticStyle: {
      width: "100%"
    },
    attrs: {
      placeholder: _vm.$t("game.selectGameType")
    },
    model: {
      value: _vm.form.gameType,
      callback: function ($$v) {
        _vm.$set(_vm.form, "gameType", $$v);
      },
      expression: "form.gameType"
    }
  }, [_c("el-option", {
    attrs: {
      label: "Cockfight",
      value: "cockfight"
    }
  }), _c("el-option", {
    attrs: {
      label: "Sicbo",
      value: "sicbo"
    }
  })], 1)], 1), _c("el-form-item", {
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
        _vm.form.minBet = _vm.form.minBet.replace(/[^\d]/g, "");
      }
    },
    model: {
      value: _vm.form.minBet,
      callback: function ($$v) {
        _vm.$set(_vm.form, "minBet", $$v);
      },
      expression: "form.minBet"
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
        _vm.form.maxBetSingle = _vm.form.maxBetSingle.replace(/[^\d]/g, "");
      }
    },
    model: {
      value: _vm.form.maxBetSingle,
      callback: function ($$v) {
        _vm.$set(_vm.form, "maxBetSingle", $$v);
      },
      expression: "form.maxBetSingle"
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
        _vm.form.maxBet = _vm.form.maxBet.replace(/[^\d]/g, "");
      }
    },
    model: {
      value: _vm.form.maxBet,
      callback: function ($$v) {
        _vm.$set(_vm.form, "maxBet", $$v);
      },
      expression: "form.maxBet"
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
        _vm.form.maxBetTable = _vm.form.maxBetTable.replace(/[^\d]/g, "");
      }
    },
    model: {
      value: _vm.form.maxBetTable,
      callback: function ($$v) {
        _vm.$set(_vm.form, "maxBetTable", $$v);
      },
      expression: "form.maxBetTable"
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
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)], 1) : _vm._e(), _c("el-dialog", {
    attrs: {
      title: _vm.$t("game.apiKey"),
      visible: _vm.apiKeyDialogVisible,
      "close-on-click-modal": true,
      width: "75%"
    },
    on: {
      "update:visible": function ($event) {
        _vm.apiKeyDialogVisible = $event;
      }
    }
  }, [_c("div", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.apiKeyDialogLoading,
      expression: "apiKeyDialogLoading"
    }],
    staticClass: "api-key-dialog-body space-y-2"
  }, [_vm.apiKeyTarget ? _c("div", {
    staticClass: "api-key-table-name"
  }, [_vm._v(" " + _vm._s(_vm.apiKeyTarget.name) + " (#" + _vm._s(_vm.apiKeyTarget.id) + ") ")]) : _vm._e(), _c("div", {
    staticClass: "api-key-description"
  }, [_vm._v(" " + _vm._s(_vm.$t("game.apiKeyDescription")) + " ")]), _c("el-input", {
    staticClass: "api-key-input",
    attrs: {
      readonly: ""
    },
    model: {
      value: _vm.apiKeyValue,
      callback: function ($$v) {
        _vm.apiKeyValue = $$v;
      },
      expression: "apiKeyValue"
    }
  }, [_c("el-button", {
    attrs: {
      slot: "append",
      icon: "el-icon-document-copy"
    },
    on: {
      click: _vm.copyApiKey
    },
    slot: "append"
  }, [_vm._v(" " + _vm._s(_vm.$t("game.copy")) + " ")])], 1), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.apiKeyLoading
    },
    on: {
      click: _vm.handleResetApiKey
    }
  }, [_vm._v(_vm._s(_vm.$t("game.resetApiKey")))])], 1)])], 1);
};
var staticRenderFns = [];
render._withStripped = true;
