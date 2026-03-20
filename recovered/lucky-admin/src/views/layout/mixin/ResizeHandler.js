__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/store */ "./src/store/index.js");

const {
  body
} = document;
const WIDTH = 1024;
const RATIO = 3;
/* harmony default export */ __webpack_exports__["default"] = ({
  watch: {
    $route(route) {
      if (this.device === 'mobile' && this.sidebar.opened) {
        _store__WEBPACK_IMPORTED_MODULE_0__["default"].dispatch('CloseSideBar', {
          withoutAnimation: false
        });
      }
    }
  },
  beforeMount() {
    window.addEventListener('resize', this.resizeHandler);
  },
  mounted() {
    const isMobile = this.isMobile();
    if (isMobile) {
      _store__WEBPACK_IMPORTED_MODULE_0__["default"].dispatch('ToggleDevice', 'mobile');
      _store__WEBPACK_IMPORTED_MODULE_0__["default"].dispatch('CloseSideBar', {
        withoutAnimation: true
      });
    }
  },
  methods: {
    isMobile() {
      const rect = body.getBoundingClientRect();
      return rect.width - RATIO < WIDTH;
    },
    resizeHandler() {
      if (!document.hidden) {
        const isMobile = this.isMobile();
        _store__WEBPACK_IMPORTED_MODULE_0__["default"].dispatch('ToggleDevice', isMobile ? 'mobile' : 'desktop');
        if (isMobile) {
          _store__WEBPACK_IMPORTED_MODULE_0__["default"].dispatch('CloseSideBar', {
            withoutAnimation: true
          });
        }
      }
    }
  }
});
