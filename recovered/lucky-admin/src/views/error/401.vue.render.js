__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "errPage-container"
  }, [_c("el-button", {
    staticClass: "pan-back-btn",
    attrs: {
      icon: "arrow-left"
    },
    on: {
      click: _vm.back
    }
  }, [_vm._v(_vm._s(_vm.$t("common.back")))]), _c("el-row", [_c("el-col", {
    attrs: {
      span: 12
    }
  }, [_c("h1", {
    staticClass: "text-jumbo text-ginormous"
  }, [_vm._v("Oops!")]), _c("h2", [_vm._v(_vm._s(_vm.$t("error.401.message")))]), _c("h6", [_vm._v(_vm._s(_vm.$t("error.401.info")))]), _c("ul", {
    staticClass: "list-unstyled"
  }, [_c("li", [_vm._v(_vm._s(_vm.$t("error.401.or")))]), _c("li", {
    staticClass: "link-type"
  }, [_c("router-link", {
    attrs: {
      to: "/dashboard"
    }
  }, [_vm._v(_vm._s(_vm.$t("error.401.goHome")))])], 1), _c("li", [_c("a", {
    attrs: {
      href: "#"
    },
    on: {
      click: function ($event) {
        $event.preventDefault();
        _vm.dialogVisible = true;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("error.401.viewImage")))])])])]), _c("el-col", {
    attrs: {
      span: 12
    }
  }, [_c("img", {
    attrs: {
      src: _vm.errGif,
      width: "313",
      height: "428",
      alt: "Girl has dropped her ice cream."
    }
  })])], 1), _c("el-dialog", {
    attrs: {
      visible: _vm.dialogVisible,
      title: _vm.$t("error.401.randomView")
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogVisible = $event;
      }
    }
  }, [_c("img", {
    staticClass: "pan-img",
    attrs: {
      src: _vm.ewizardClap
    }
  })])], 1);
};
var staticRenderFns = [];
render._withStripped = true;
