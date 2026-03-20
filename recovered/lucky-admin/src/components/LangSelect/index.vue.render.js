__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("el-dropdown", {
    staticClass: "international",
    attrs: {
      trigger: "click"
    },
    on: {
      command: _vm.handleSetLanguage
    }
  }, [_c("div", [_c("svg-icon", {
    attrs: {
      "class-name": "international-icon",
      "icon-class": "language"
    }
  })], 1), _c("el-dropdown-menu", {
    attrs: {
      slot: "dropdown"
    },
    slot: "dropdown"
  }, [_c("el-dropdown-item", {
    attrs: {
      disabled: _vm.language === "en-US",
      command: "en-US"
    }
  }, [_vm._v(" English ")]), _c("el-dropdown-item", {
    attrs: {
      disabled: _vm.language === "zh-TW",
      command: "zh-TW"
    }
  }, [_vm._v(" 繁體中文 ")]), _c("el-dropdown-item", {
    attrs: {
      disabled: _vm.language === "vi-VN",
      command: "vi-VN"
    }
  }, [_vm._v(" Tiếng Việt ")])], 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;
