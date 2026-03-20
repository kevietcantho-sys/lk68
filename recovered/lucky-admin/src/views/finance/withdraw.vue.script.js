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
      approveDialogVisible: false,
      rejectDialogVisible: false,
      currentOrder: null,
      approveForm: {
        remark: ''
      },
      rejectForm: {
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
        'Bank Name': 'bank_name',
        'Account Number': 'account_number',
        'Account Name': 'account_name',
        'Status': 'status',
        'Requested At': 'requested_at',
        'Processed At': 'processed_at',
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
        url: "/api/admin/wallet/withdraw-orders",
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
    handleApprove(row) {
      this.currentOrder = row;
      this.approveForm.remark = '';
      this.approveDialogVisible = true;
    },
    handleReject(row) {
      this.currentOrder = row;
      this.rejectForm.remark = '';
      this.rejectDialogVisible = true;
    },
    submitApprove() {
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: "/api/admin/wallet/withdraw-orders/review",
        method: "post",
        data: {
          order_no: this.currentOrder.order_no,
          action: 'pass',
          remark: this.approveForm.remark
        }
      }).then(() => {
        this.$message.success(this.$t('finance.approveSuccess'));
        this.approveDialogVisible = false;
        this.btnLoading = false;
        this.getList();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    submitReject() {
      if (!this.rejectForm.remark) {
        this.$message.warning(this.$t('finance.enterCancelReason'));
        return;
      }
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: "/api/admin/wallet/withdraw-orders/review",
        method: "post",
        data: {
          order_no: this.currentOrder.order_no,
          action: 'canceled',
          remark: this.rejectForm.remark
        }
      }).then(() => {
        this.$message.success(this.$t('finance.rejectSuccess'));
        this.rejectDialogVisible = false;
        this.btnLoading = false;
        this.getList();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    getStatusType(status) {
      const statusMap = {
        pending: 'warning',
        processing: 'primary',
        success: 'success',
        failed: 'danger',
        canceled: 'info'
      };
      return statusMap[status] || 'info';
    },
    getStatusText(status) {
      const statusMap = {
        pending: this.$t('finance.pending'),
        processing: this.$t('finance.processing'),
        success: this.$t('finance.success'),
        failed: this.$t('finance.failed'),
        canceled: this.$t('finance.canceled')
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
          url: "/api/admin/wallet/withdraw-orders",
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
          bank_name: item.bank_account ? item.bank_account.bank_name : '-',
          account_number: item.bank_account ? item.bank_account.account_number : '-',
          account_name: item.bank_account ? item.bank_account.account_name : '-',
          status: this.getStatusText(item.status),
          requested_at: item.requested_at || '-',
          processed_at: item.processed_at || '-',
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
