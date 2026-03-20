__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "app-wrapper",
    class: _vm.classObj
  }, [_vm.device === "mobile" && _vm.sidebar.opened ? _c("div", {
    staticClass: "drawer-bg",
    on: {
      click: _vm.handleClickOutside
    }
  }) : _vm._e(), _c("sidebar", {
    staticClass: "sidebar-container"
  }), _c("div", {
    staticClass: "main-container",
    class: {
      hasTagsView: _vm.needTagsView && !_vm.hideTopBar,
      noTopBar: _vm.hideTopBar
    }
  }, [_c("div", {
    class: {
      "fixed-header": _vm.fixedHeader && !_vm.hideTopBar
    }
  }, [_c("navbar", {
    class: _vm.hideTopBar ? "block md:hidden" : "block"
  }), _vm.needTagsView && !_vm.hideTopBar ? _c("tags-view") : _vm._e()], 1), _c("app-main")], 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;
