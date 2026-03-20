__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("el-breadcrumb", {
    staticClass: "app-breadcrumb",
    attrs: {
      separator: "/"
    }
  }, [_c("transition-group", {
    attrs: {
      name: "breadcrumb"
    }
  }, _vm._l(_vm.levelList, function (item, index) {
    return item.meta.title ? _c("el-breadcrumb-item", {
      key: item.path
    }, [item.redirect === "noredirect" || index == _vm.levelList.length - 1 ? _c("span", {
      staticClass: "no-redirect"
    }, [_vm._v(_vm._s(item.meta.title))]) : _c("router-link", {
      attrs: {
        to: item.redirect || item.path
      }
    }, [_vm._v(_vm._s(item.meta.title))])], 1) : _vm._e();
  }), 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;
