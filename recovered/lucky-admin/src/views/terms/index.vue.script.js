__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");


/* harmony default export */ __webpack_exports__["default"] = ({
  data() {
    return {
      list: [],
      total: 0,
      listLoading: false,
      listQuery: {
        page: 1,
        limit: 10,
        status: undefined,
        keyword: ''
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      const params = {
        page: this.listQuery.page,
        limit: this.listQuery.limit
      };
      if (this.listQuery.status !== undefined && this.listQuery.status !== null) {
        params.status = this.listQuery.status;
      }
      if (this.listQuery.keyword && this.listQuery.keyword.trim()) {
        params.keyword = this.listQuery.keyword.trim();
      }
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
        url: "/api/admin/terms/list",
        method: "get",
        params
      }).then(response => {
        this.list = response.data.data;
        this.total = response.data.total;
      }).finally(() => {
        this.listLoading = false;
      });
    },
    handleFilter() {
      this.listQuery.page = 1;
      this.getList();
    },
    handleSizeChange(val) {
      this.listQuery.limit = val;
      this.getList();
    },
    handleCurrentChange(val) {
      this.listQuery.page = val;
      this.getList();
    },
    handleCreate() {
      this.$router.push({
        name: 'termsEdit'
      });
    },
    handleEdit(row) {
      this.$router.push({
        name: 'termsEdit',
        params: {
          id: row.id
        }
      });
    },
    handleDelete(row) {
      this.$confirm(this.$t('terms.confirmDelete', {
        title: row.title || row.version || row.id
      }), this.$t('common.warning'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel'),
        type: 'warning'
      }).then(() => {
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
          url: "/api/admin/terms/delete",
          method: "post",
          data: {
            id: row.id
          }
        }).then(() => {
          this.$message.success(this.$t('common.deleteSuccess'));
          this.getList();
        });
      });
    }
  }
});
