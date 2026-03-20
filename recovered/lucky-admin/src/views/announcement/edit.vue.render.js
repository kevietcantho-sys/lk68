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
  }, [_c("span", [_vm._v(_vm._s(_vm.isEdit ? _vm.$t("announcement.edit") : _vm.$t("announcement.add")))]), _c("el-button", {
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
      "label-width": "120px"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("announcement.status"),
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
  }, [_vm._v(_vm._s(_vm.$t("announcement.enabled")))]), _c("el-radio", {
    attrs: {
      label: 0
    }
  }, [_vm._v(_vm._s(_vm.$t("announcement.disabled")))])], 1)], 1), _c("el-divider", [_vm._v(_vm._s(_vm.$t("announcement.multilingualContent")))]), _c("el-tabs", {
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
        label: lang.name + " " + _vm.$t("announcement.title"),
        prop: "translations." + _vm.getTranslationIndex(lang.code) + ".title",
        rules: lang.code === "en-US" ? [{
          required: true,
          message: _vm.$t("announcement.titleRequired"),
          trigger: "blur"
        }] : []
      }
    }, [_c("el-input", {
      attrs: {
        placeholder: lang.code === "en-US" ? _vm.$t("announcement.titleRequiredMandatory") : _vm.$t("announcement.titleOptional"),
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
        label: lang.name + " " + _vm.$t("announcement.content"),
        prop: "translations." + _vm.getTranslationIndex(lang.code) + ".content",
        rules: lang.code === "en-US" ? [{
          required: true,
          message: _vm.$t("announcement.contentRequired"),
          trigger: "blur"
        }] : []
      }
    }, [_c("el-input", {
      attrs: {
        type: "textarea",
        rows: 10,
        placeholder: lang.code === "en-US" ? _vm.$t("announcement.contentRequiredMandatory") : _vm.$t("announcement.contentOptional")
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
