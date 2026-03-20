__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.map.js */ "./node_modules/core-js/modules/es.iterator.map.js");
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");



/* harmony default export */ __webpack_exports__["default"] = ({
  data() {
    return {
      list: null,
      total: null,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 10,
        order_no: '',
        user_id: '',
        status: ''
      },
      dateRange: null,
      exportList: [],
      detailDialogVisible: false,
      remarkDialogVisible: false,
      currentOrder: null,
      remarkForm: {
        remark: ''
      },
      btnLoading: false,
      excelFields: {
        'Order No': 'order_no',
        'Out Order No': 'out_order_no',
        'User ID': 'user_id',
        'Username': 'username',
        'Amount': 'amount',
        'Pay Amount': 'pay_amount',
        'Pay Currency': 'pay_currency',
        'Payment Gateway': 'payment_gateway',
        'Status': 'status',
        'Paid At': 'paid_at',
        'Created At': 'created_at',
        'Remark': 'remark'
      }
    };
  },
  created() {
    this.initializeFromRoute();
  },
  watch: {
    '$route.query.user_id'(val) {
      const userId = val ? String(val) : '';
      if (userId === this.listQuery.user_id) {
        return;
      }
      this.listQuery.user_id = userId;
      this.listQuery.page = 1;
      this.getList();
    }
  },
  methods: {
    initializeFromRoute() {
      const userId = this.$route.query.user_id ? String(this.$route.query.user_id) : '';
      if (userId) {
        this.listQuery.user_id = userId;
      }
      this.getList();
    },
    getList() {
      this.listLoading = true;
      const params = {
        ...this.listQuery
      };
      if (this.dateRange && this.dateRange.length === 2) {
        params.start_date = this.dateRange[0];
        params.end_date = this.dateRange[1];
      }
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: "/api/admin/wallet/deposit-orders",
        method: "get",
        params: params
      }).then(response => {
        this.list = response.data.list;
        this.total = response.data.total;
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
    handleViewDetail(row) {
      this.currentOrder = row;
      this.detailDialogVisible = true;
    },
    handleUpdateRemark(row) {
      this.currentOrder = row;
      this.remarkForm.remark = row.remark || '';
      this.remarkDialogVisible = true;
    },
    submitRemark() {
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: "/api/admin/wallet/deposit-orders/update-remark",
        method: "post",
        data: {
          id: this.currentOrder.id,
          remark: this.remarkForm.remark
        }
      }).then(() => {
        this.$message.success(this.$t('finance.remarkUpdated'));
        this.remarkDialogVisible = false;
        this.btnLoading = false;
        this.getList();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    copyPayUrl(url) {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        this.$message.success(this.$t('finance.copySuccess'));
      } catch (err) {
        this.$message.error(this.$t('finance.copyFailed'));
      }
      document.body.removeChild(textarea);
    },
    getStatusType(status) {
      const statusMap = {
        pending: 'warning',
        success: 'success',
        failed: 'danger',
        expired: 'info'
      };
      return statusMap[status] || 'info';
    },
    getStatusText(status) {
      const statusMap = {
        pending: this.$t('finance.pending'),
        success: this.$t('finance.success'),
        failed: this.$t('finance.failed'),
        expired: this.$t('finance.expired')
      };
      return statusMap[status] || status;
    },
    async exportData() {
      if (!this.list || this.list.length === 0) {
        this.$message.warning(this.$t('report.noDataToExport'));
        return;
      }
      this.listLoading = true;
      try {
        const params = {
          ...this.listQuery,
          page: 1,
          limit: 10000
        };
        if (this.dateRange && this.dateRange.length === 2) {
          params.start_date = this.dateRange[0];
          params.end_date = this.dateRange[1];
        }
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
          url: "/api/admin/wallet/deposit-orders",
          method: "get",
          params: params
        });
        this.exportList = response.data.list.map(item => ({
          order_no: item.order_no,
          out_order_no: item.out_order_no || '-',
          user_id: item.user_id,
          username: item.user ? item.user.username : '-',
          amount: item.amount,
          pay_amount: item.pay_amount,
          pay_currency: item.pay_currency,
          payment_gateway: item.payment_gateway ? item.payment_gateway.name : '-',
          status: this.getStatusText(item.status),
          paid_at: item.paid_at || '-',
          created_at: item.created_at || '-',
          remark: item.remark || '-'
        }));
        this.$nextTick(() => {
          this.$refs.excelExport.$el.click();
        });
      } catch (error) {
        console.error('Export failed:', error);
        this.$message.error(this.$t('dashboard.loadingError'));
      } finally {
        this.listLoading = false;
      }
    }
  }
});
