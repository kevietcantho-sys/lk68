__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "image-upload"
  }, [_c("div", {
    staticClass: "upload-one-component",
    style: {
      width: _vm.width,
      height: _vm.height
    },
    on: {
      click: function ($event) {
        return _vm.$refs.fileInput.click();
      }
    }
  }, [_vm.url ? _c("img", {
    staticClass: "upload-one-component-image",
    attrs: {
      src: _vm.url
    }
  }) : _c("i", {
    staticClass: "el-icon-plus upload-one-component-icon"
  })]), _c("input", {
    ref: "fileInput",
    staticStyle: {
      display: "none"
    },
    attrs: {
      type: "file"
    },
    on: {
      change: _vm.handleFileChange
    }
  })]);
};
var staticRenderFns = [];
render._withStripped = true;
