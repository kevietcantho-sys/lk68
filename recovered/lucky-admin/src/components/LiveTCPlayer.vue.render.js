__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    class: ["relative live-player-wrapper", _vm.customClass]
  }, [_vm.showControls ? _c("div", {
    staticClass: "live-player-controls"
  }, [_c("i", {
    class: ["control-icon text-white", _vm.muted ? "el-icon-close-notification" : "el-icon-bell"],
    on: {
      click: _vm.toggleMute
    }
  }), _c("i", {
    staticClass: "el-icon-refresh control-icon",
    on: {
      click: _vm.startPlay
    }
  })]) : _vm._e(), _c("div", {
    staticClass: "live-player-container"
  }, [_c("div", {
    ref: "playerContainer",
    staticClass: "live-player-surface"
  }), (!_vm.streamUrl || !_vm.tcLiveLicenseUrl) && !_vm.isLoading ? _c("div", {
    staticClass: "live-player-placeholder"
  }, [_c("span", [_vm._v(_vm._s(_vm.unavailableText))])]) : _vm.error ? _c("div", {
    staticClass: "live-player-placeholder"
  }, [_c("span", [_vm._v(_vm._s(_vm.error))])]) : _vm._e()])]);
};
var staticRenderFns = [];
render._withStripped = true;
