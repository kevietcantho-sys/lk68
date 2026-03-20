__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("el-upload", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.loading,
      expression: "loading"
    }],
    staticClass: "upload-one-component",
    style: {
      width: _vm.width,
      height: _vm.height
    },
    attrs: {
      action: _vm.qiniu.actionPath,
      data: _vm.qiniu.postData,
      "show-file-list": false,
      "before-upload": _vm.beforeUpload,
      "on-success": _vm.uploadSuccess,
      "on-error": _vm.uploadError
    }
  }, [_vm.url ? _c("img", {
    staticClass: "upload-one-component-image",
    attrs: {
      src: _vm.url
    }
  }) : _c("i", {
    staticClass: "el-icon-plus upload-one-component-icon"
  })]);
};
var staticRenderFns = [];
render._withStripped = true;
