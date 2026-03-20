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
  }, [_c("el-button", {
    attrs: {
      size: "small",
      type: "primary",
      icon: "el-icon-plus"
    },
    on: {
      click: _vm.handleCreate
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("customerService.add")) + " ")])], 1), _c("el-table", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.listLoading,
      expression: "listLoading"
    }],
    attrs: {
      data: _vm.list,
      border: "",
      fit: "",
      "highlight-current-row": "",
      size: "medium",
      "element-loading-text": "Loading"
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
      label: _vm.$t("customerService.type"),
      width: "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            type: "info"
          }
        }, [_vm._v(_vm._s(_vm.getTypeLabel(scope.row.type)))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("customerService.name"),
      "min-width": "180",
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
      label: _vm.$t("customerService.link"),
      "min-width": "220",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm.isHttpLink(scope.row.link) ? _c("el-link", {
          attrs: {
            href: scope.row.link,
            target: "_blank",
            type: "primary"
          }
        }, [_vm._v(" " + _vm._s(scope.row.link) + " ")]) : _c("span", [_vm._v(_vm._s(scope.row.link))])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("customerService.remark"),
      "min-width": "200",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.remark || "-") + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.createdAt"),
      width: "180",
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
      width: "200",
      align: "center",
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
        }, [_vm._v(" " + _vm._s(_vm.$t("common.edit")) + " ")]), _c("el-button", {
          attrs: {
            size: "mini",
            type: "danger"
          },
          on: {
            click: function ($event) {
              return _vm.handleDelete(scope.row);
            }
          }
        }, [_vm._v(" " + _vm._s(_vm.$t("common.delete")) + " ")])];
      }
    }])
  })], 1), _c("div", {
    staticClass: "pagination-container"
  }, [_c("el-pagination", {
    attrs: {
      "current-page": _vm.listQuery.page,
      "page-sizes": [10, 20, 30, 50],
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
      title: _vm.dialogTitle,
      visible: _vm.dialogVisible,
      width: "70%"
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogVisible = $event;
      },
      closed: _vm.onDialogClosed
    }
  }, [_c("el-form", {
    ref: "form",
    attrs: {
      model: _vm.form,
      rules: _vm.rules,
      "label-width": "120px"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("customerService.type"),
      prop: "type"
    }
  }, [_c("el-select", {
    attrs: {
      filterable: "",
      placeholder: _vm.$t("customerService.typePlaceholder")
    },
    model: {
      value: _vm.form.type,
      callback: function ($$v) {
        _vm.$set(_vm.form, "type", $$v);
      },
      expression: "form.type"
    }
  }, _vm._l(_vm.typeOptions, function (item) {
    return _c("el-option", {
      key: item.value,
      attrs: {
        label: _vm.$t(item.label),
        value: item.value
      }
    });
  }), 1)], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("customerService.name"),
      prop: "name"
    }
  }, [_c("el-input", {
    attrs: {
      placeholder: _vm.$t("customerService.namePlaceholder"),
      maxlength: "100",
      "show-word-limit": ""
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
      label: _vm.$t("customerService.link"),
      prop: "link"
    }
  }, [_c("el-input", {
    attrs: {
      placeholder: _vm.$t("customerService.linkPlaceholder"),
      maxlength: "255",
      "show-word-limit": ""
    },
    model: {
      value: _vm.form.link,
      callback: function ($$v) {
        _vm.$set(_vm.form, "link", $$v);
      },
      expression: "form.link"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("customerService.remark"),
      prop: "remark"
    }
  }, [_c("el-input", {
    attrs: {
      type: "textarea",
      rows: 3,
      placeholder: _vm.$t("customerService.remarkPlaceholder"),
      maxlength: "255",
      "show-word-limit": ""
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
    on: {
      click: function ($event) {
        _vm.dialogVisible = false;
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.cancel")) + " ")]), _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.submitLoading
    },
    on: {
      click: _vm.submitForm
    }
  }, [_vm._v(" " + _vm._s(_vm.dialogMode === "create" ? _vm.$t("common.create") : _vm.$t("common.update")) + " ")])], 1)], 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;
