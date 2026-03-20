__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "app-container"
  }, [_c("el-card", [_c("div", {
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.isEdit ? _vm.$t("terms.edit") : _vm.$t("terms.add")))]), _c("el-button", {
    staticStyle: {
      float: "right",
      padding: "3px 10px"
    },
    attrs: {
      size: "small"
    },
    on: {
      click: _vm.goBack
    }
  }, [_vm._v(_vm._s(_vm.$t("common.back")))])], 1), _c("el-form", {
    ref: "form",
    attrs: {
      model: _vm.form,
      rules: _vm.rules,
      "label-width": "140px"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("terms.status"),
      prop: "status"
    }
  }, [_c("el-radio-group", {
    model: {
      value: _vm.form.status,
      callback: function ($$v) {
        _vm.$set(_vm.form, "status", $$v);
      },
      expression: "form.status"
    }
  }, [_c("el-radio", {
    attrs: {
      label: 1
    }
  }, [_vm._v(_vm._s(_vm.$t("terms.enabled")))]), _c("el-radio", {
    attrs: {
      label: 0
    }
  }, [_vm._v(_vm._s(_vm.$t("terms.disabled")))])], 1)], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("terms.priority"),
      prop: "priority"
    }
  }, [_c("el-input-number", {
    attrs: {
      min: 0,
      max: 999,
      placeholder: _vm.$t("terms.priorityPlaceholder")
    },
    model: {
      value: _vm.form.priority,
      callback: function ($$v) {
        _vm.$set(_vm.form, "priority", $$v);
      },
      expression: "form.priority"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("terms.version"),
      prop: "version"
    }
  }, [_c("el-input", {
    attrs: {
      placeholder: _vm.$t("terms.versionPlaceholder"),
      maxlength: "50",
      "show-word-limit": ""
    },
    model: {
      value: _vm.form.version,
      callback: function ($$v) {
        _vm.$set(_vm.form, "version", $$v);
      },
      expression: "form.version"
    }
  })], 1), _c("el-divider", [_vm._v(_vm._s(_vm.$t("terms.multilingualContent")))]), _c("el-tabs", {
    model: {
      value: _vm.activeLanguage,
      callback: function ($$v) {
        _vm.activeLanguage = $$v;
      },
      expression: "activeLanguage"
    }
  }, _vm._l(_vm.languages, function (lang) {
    return _c("el-tab-pane", {
      key: lang.code,
      attrs: {
        label: lang.name,
        name: lang.code
      }
    }, [_c("el-form-item", {
      attrs: {
        label: lang.name + " " + _vm.$t("terms.title"),
        prop: "translations." + _vm.getTranslationIndex(lang.code) + ".title",
        rules: lang.code === "en-US" ? [{
          required: true,
          message: _vm.$t("terms.titleRequired"),
          trigger: "blur"
        }] : []
      }
    }, [_c("el-input", {
      attrs: {
        placeholder: lang.code === "en-US" ? _vm.$t("terms.titleRequiredMandatory") : _vm.$t("terms.titleOptional"),
        maxlength: "255",
        "show-word-limit": ""
      },
      model: {
        value: _vm.getTranslation(lang.code).title,
        callback: function ($$v) {
          _vm.$set(_vm.getTranslation(lang.code), "title", $$v);
        },
        expression: "getTranslation(lang.code).title"
      }
    })], 1), _c("el-form-item", {
      attrs: {
        label: lang.name + " " + _vm.$t("terms.content"),
        prop: "translations." + _vm.getTranslationIndex(lang.code) + ".content",
        rules: lang.code === "en-US" ? [{
          required: true,
          message: _vm.$t("terms.contentRequired"),
          trigger: "blur"
        }] : []
      }
    }, [_c("el-input", {
      attrs: {
        type: "textarea",
        rows: 10,
        placeholder: lang.code === "en-US" ? _vm.$t("terms.contentRequiredMandatory") : _vm.$t("terms.contentOptional")
      },
      model: {
        value: _vm.getTranslation(lang.code).content,
        callback: function ($$v) {
          _vm.$set(_vm.getTranslation(lang.code), "content", $$v);
        },
        expression: "getTranslation(lang.code).content"
      }
    })], 1)], 1);
  }), 1), _c("el-form-item", [_c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.submitLoading
    },
    on: {
      click: _vm.handleSubmit
    }
  }, [_vm._v(_vm._s(_vm.$t("common.save")))]), _c("el-button", {
    on: {
      click: _vm.goBack
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))])], 1)], 1)], 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;
