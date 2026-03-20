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
      width: "180px"
    },
    attrs: {
      placeholder: _vm.$t("system.keyword"),
      size: "small",
      clearable: ""
    },
    model: {
      value: _vm.listQuery.keyword,
      callback: function ($$v) {
        _vm.$set(_vm.listQuery, "keyword", $$v);
      },
      expression: "listQuery.keyword"
    }
  }), _c("el-button", {
    staticClass: "filter-item",
    attrs: {
      type: "primary",
      icon: "el-icon-search",
      size: "small"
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
      "element-loading-text": "Loading",
      size: "small",
      border: "",
      fit: "",
      "highlight-current-row": ""
    }
  }, [_c("el-table-column", {
    attrs: {
      align: "center",
      label: "ID",
      width: "60"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.id) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: "Key",
      "min-width": "60",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.key) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: "Value",
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("div", {
          staticStyle: {
            "white-space": "nowrap",
            "text-overflow": "ellipsis",
            overflow: "hidden",
            "word-break": "break-all"
          }
        }, [_vm._v(" " + _vm._s(scope.row.value) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.remark"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.remark) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.operation"),
      align: "center",
      width: "120",
      fixed: "right"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-button", {
          attrs: {
            size: "mini",
            type: "primary"
          },
          on: {
            click: function ($event) {
              return _vm.handleEdit(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("common.edit")))])];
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
  })], 1), _c("el-dialog", {
    attrs: {
      visible: _vm.dialogFormVisible,
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogFormVisible = $event;
      }
    }
  }, [_c("el-form", {
    ref: "form",
    attrs: {
      "label-width": "120px",
      size: "small"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: "Key"
    }
  }, [_c("el-input", {
    attrs: {
      disabled: "true"
    },
    model: {
      value: _vm.form.key,
      callback: function ($$v) {
        _vm.$set(_vm.form, "key", $$v);
      },
      expression: "form.key"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: "Value"
    }
  }, [_c("el-input", {
    attrs: {
      type: "textarea",
      rows: "8"
    },
    model: {
      value: _vm.form.value,
      callback: function ($$v) {
        _vm.$set(_vm.form, "value", $$v);
      },
      expression: "form.value"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("common.remark")
    }
  }, [_c("el-input", {
    attrs: {
      type: "textarea",
      rows: "8"
    },
    model: {
      value: _vm.form.remark,
      callback: function ($$v) {
        _vm.$set(_vm.form, "remark", $$v);
      },
      expression: "form.remark"
    }
  })], 1)], 1), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    attrs: {
      size: "small"
    },
    on: {
      click: function ($event) {
        _vm.dialogFormVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.btnLoading,
      size: "small"
    },
    on: {
      click: _vm.saveData
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)], 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;
