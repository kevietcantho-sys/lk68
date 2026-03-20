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
    staticClass: "filter-item",
    attrs: {
      type: "primary",
      size: "small"
    },
    on: {
      click: _vm.handleCreate
    }
  }, [_vm._v(_vm._s(_vm.$t("admin.add")))])], 1), _c("el-table", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.listLoading,
      expression: "listLoading"
    }],
    attrs: {
      data: _vm.list,
      "element-loading-text": "Loading",
      border: "",
      fit: "",
      "highlight-current-row": ""
    }
  }, [_c("el-table-column", {
    attrs: {
      align: "center",
      label: "ID",
      width: "95"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.id) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("admin.username"),
      "min-width": "110",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.username) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("admin.role"),
      "min-width": "110",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return _vm._l(scope.row.admin_role, function (item, index) {
          return _c("el-tag", {
            key: index,
            staticClass: "m-r-5",
            attrs: {
              type: "success"
            }
          }, [_vm._v(" " + _vm._s(item.role.name) + " ")]);
        });
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("admin.tableBinding"),
      "min-width": "150",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("span", [_vm._v(" " + _vm._s(scope.row.table ? scope.row.table.name : _vm.getTableName(scope.row.table_id) || "—") + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("admin.allowChangeOddsTrigger"),
      width: "180",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            type: scope.row.allow_change_odds_trigger ? "success" : "info",
            effect: "light"
          }
        }, [_vm._v(" " + _vm._s(scope.row.allow_change_odds_trigger ? _vm.$t("common.yes") : _vm.$t("common.no")) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      align: "center",
      prop: "created_at",
      label: _vm.$t("common.createdAt"),
      "min-width": "200"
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
      width: "180",
      "class-name": "small-padding fixed-width"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return scope.row.username !== "admin" ? [_c("el-row", [_c("el-button", {
          attrs: {
            type: "primary",
            size: "mini"
          },
          on: {
            click: function ($event) {
              return _vm.handleUpdate(scope.row);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("common.edit")))]), _c("el-button", {
          attrs: {
            type: "danger",
            size: "mini"
          },
          on: {
            click: function ($event) {
              return _vm.handleDel(scope.row.id);
            }
          }
        }, [_vm._v(_vm._s(_vm.$t("common.delete")))])], 1)] : undefined;
      }
    }], null, true)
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
      title: _vm.textMap[_vm.dialogStatus],
      visible: _vm.dialogFormVisible,
      "close-on-click-modal": false,
      width: "85%"
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogFormVisible = $event;
      }
    }
  }, [_c("el-form", {
    ref: "form",
    staticStyle: {
      "margin-left": "50px"
    },
    attrs: {
      rules: _vm.rules[_vm.dialogStatus],
      model: _vm.form,
      "label-position": "left",
      "label-width": "160px"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("admin.username"),
      prop: "username"
    }
  }, [_c("el-input", {
    model: {
      value: _vm.form.username,
      callback: function ($$v) {
        _vm.$set(_vm.form, "username", $$v);
      },
      expression: "form.username"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("admin.password"),
      prop: "password"
    }
  }, [_c("el-input", {
    attrs: {
      type: "text"
    },
    model: {
      value: _vm.form.password,
      callback: function ($$v) {
        _vm.$set(_vm.form, "password", $$v);
      },
      expression: "form.password"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("admin.role"),
      prop: "role_ids"
    }
  }, [_c("el-checkbox", {
    attrs: {
      indeterminate: _vm.isIndeterminateRoles
    },
    on: {
      change: _vm.handleCheckAllRolesChange
    },
    model: {
      value: _vm.checkAllRoles,
      callback: function ($$v) {
        _vm.checkAllRoles = $$v;
      },
      expression: "checkAllRoles"
    }
  }, [_vm._v(_vm._s(_vm.$t("role.selectAll")))]), _c("div", {
    staticStyle: {
      margin: "15px 0"
    }
  }), _c("el-checkbox-group", {
    attrs: {
      size: "mini"
    },
    on: {
      change: _vm.handleCheckedRolesChange
    },
    model: {
      value: _vm.form.role_ids,
      callback: function ($$v) {
        _vm.$set(_vm.form, "role_ids", $$v);
      },
      expression: "form.role_ids"
    }
  }, _vm._l(_vm.allRoles, function (role) {
    return _c("el-checkbox", {
      key: role.id,
      attrs: {
        label: role.id
      }
    }, [_vm._v(_vm._s(role.name))]);
  }), 1)], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("role.permissions"),
      prop: "menu_ids"
    }
  }, [_c("el-checkbox", {
    attrs: {
      size: "mini",
      indeterminate: _vm.isIndeterminatePermissions
    },
    on: {
      change: _vm.handleCheckAllPermissionsChange
    },
    model: {
      value: _vm.checkAllPermissions,
      callback: function ($$v) {
        _vm.checkAllPermissions = $$v;
      },
      expression: "checkAllPermissions"
    }
  }, [_vm._v(_vm._s(_vm.$t("role.selectAll")))]), _vm._l(_vm.groupedPermissions, function (group, groupName) {
    return _c("div", {
      key: groupName
    }, [_c("div", {
      staticStyle: {
        "font-weight": "bold",
        color: "#409EFF",
        "font-size": "13px"
      }
    }, [_vm._v(_vm._s(_vm.$t(group.title)))]), _c("el-checkbox-group", {
      attrs: {
        size: "mini"
      },
      on: {
        change: _vm.handleCheckedPermissionsChange
      },
      model: {
        value: _vm.form.menu_ids,
        callback: function ($$v) {
          _vm.$set(_vm.form, "menu_ids", $$v);
        },
        expression: "form.menu_ids"
      }
    }, _vm._l(group.children, function (permission) {
      return _c("el-checkbox", {
        key: permission.id,
        staticStyle: {
          "margin-left": "20px",
          "font-size": "12px"
        },
        attrs: {
          size: "mini",
          label: permission.id
        }
      }, [_vm._v(_vm._s(_vm.$t(permission.name)))]);
    }), 1)], 1);
  })], 2), _c("el-form-item", {
    attrs: {
      label: _vm.$t("admin.tableBinding"),
      prop: "table_id"
    }
  }, [_c("el-select", {
    staticStyle: {
      width: "300px"
    },
    attrs: {
      clearable: "",
      filterable: "",
      placeholder: _vm.$t("admin.selectTable")
    },
    model: {
      value: _vm.form.table_id,
      callback: function ($$v) {
        _vm.$set(_vm.form, "table_id", $$v);
      },
      expression: "form.table_id"
    }
  }, _vm._l(_vm.gameTables, function (table) {
    return _c("el-option", {
      key: table.id,
      attrs: {
        label: table.name,
        value: table.id
      }
    });
  }), 1)], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("admin.allowChangeOddsTrigger"),
      prop: "allow_change_odds_trigger"
    }
  }, [_c("el-switch", {
    model: {
      value: _vm.form.allow_change_odds_trigger,
      callback: function ($$v) {
        _vm.$set(_vm.form, "allow_change_odds_trigger", $$v);
      },
      expression: "form.allow_change_odds_trigger"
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
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))])], 1)], 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;
