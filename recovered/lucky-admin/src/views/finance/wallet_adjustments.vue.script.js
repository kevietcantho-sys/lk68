__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");

/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'WalletAdjustments',
  data() {
    return {
      searchForm: {
        user_id: '',
        username: '',
        phone: ''
      },
      searchLoading: false,
      userInfo: null,
      walletInfo: {
        balance: 0,
        frozen_balance: 0,
        total_balance: 0
      },
      actionForm: {
        type: 'deposit',
        amount: '',
        remark: ''
      },
      actionLoading: false,
      logQuery: {
        page: 1,
        limit: 10,
        user_id: '',
        admin_username: '',
        type: '',
        dateRange: []
      },
      logList: [],
      logTotal: 0,
      logLoading: false
    };
  },
  created() {
    this.fetchLogs();
  },
  methods: {
    formatCurrencyValue(value) {
      if (value === null || value === undefined || value === '') {
        return '-';
      }
      const numberValue = Number(value);
      return isNaN(numberValue) ? '-' : numberValue.toFixed(2);
    },
    async handleSearch() {
      const params = {};
      if (this.searchForm.user_id) {
        const userId = Number(this.searchForm.user_id);
        if (!isNaN(userId)) {
          params.user_id = userId;
        }
      }
      if (this.searchForm.username) {
        params.username = this.searchForm.username.trim();
      }
      if (this.searchForm.phone) {
        params.phone = this.searchForm.phone.trim();
      }
      this.searchLoading = true;
      try {
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
          url: '/api/admin/wallet/admin-topup/user',
          method: 'get',
          params
        });
        this.userInfo = response.data.user;
        this.walletInfo = response.data.wallet;
        this.logQuery.user_id = response.data.user.id;
        this.logQuery.page = 1;
        this.fetchLogs();
      } catch (error) {
        var _error$response;
        this.$message.error((error === null || error === void 0 || (_error$response = error.response) === null || _error$response === void 0 || (_error$response = _error$response.data) === null || _error$response === void 0 ? void 0 : _error$response.message) || error.message || this.$t('dashboard.loadingError'));
      } finally {
        this.searchLoading = false;
      }
    },
    resetSearch() {
      this.searchForm = {
        user_id: '',
        username: '',
        phone: ''
      };
      this.userInfo = null;
      this.walletInfo = {
        balance: 0,
        frozen_balance: 0,
        total_balance: 0
      };
      this.logQuery.user_id = '';
      this.logQuery.page = 1;
      this.fetchLogs();
    },
    resetAction() {
      this.actionForm = {
        type: 'deposit',
        amount: '',
        remark: ''
      };
    },
    async submitAction() {
      if (!this.userInfo) {
        this.$message.warning(this.$t('finance.noUserSelected'));
        return;
      }
      const amountNumber = Number(this.actionForm.amount);
      if (!amountNumber || amountNumber <= 0) {
        this.$message.warning(this.$t('finance.amountRequired'));
        return;
      }
      this.actionLoading = true;
      try {
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
          url: '/api/admin/wallet/admin-topup',
          method: 'post',
          data: {
            user_id: this.userInfo.id,
            type: this.actionForm.type,
            amount: amountNumber,
            remark: this.actionForm.remark || ''
          }
        });
        if (response.data && response.data.wallet) {
          this.walletInfo = response.data.wallet;
        }
        this.$message.success(this.$t('finance.topupSuccess'));
        this.actionForm.amount = '';
        this.actionForm.remark = '';
        this.fetchLogs();
      } catch (error) {
        var _error$response2;
        this.$message.error((error === null || error === void 0 || (_error$response2 = error.response) === null || _error$response2 === void 0 || (_error$response2 = _error$response2.data) === null || _error$response2 === void 0 ? void 0 : _error$response2.message) || error.message || this.$t('dashboard.loadingError'));
      } finally {
        this.actionLoading = false;
      }
    },
    async fetchLogs() {
      this.logLoading = true;
      try {
        const params = {
          page: this.logQuery.page,
          limit: this.logQuery.limit
        };
        if (this.logQuery.user_id) {
          params.user_id = this.logQuery.user_id;
        }
        if (this.logQuery.admin_username) {
          params.admin_username = this.logQuery.admin_username.trim();
        }
        if (this.logQuery.type) {
          params.type = this.logQuery.type;
        }
        if (this.logQuery.dateRange && this.logQuery.dateRange.length === 2) {
          params.start_date = this.logQuery.dateRange[0];
          params.end_date = this.logQuery.dateRange[1];
        }
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
          url: '/api/admin/wallet/admin-topup/logs',
          method: 'get',
          params
        });
        this.logList = response.data.list || [];
        this.logTotal = response.data.total || 0;
      } catch (error) {
        var _error$response3;
        this.$message.error((error === null || error === void 0 || (_error$response3 = error.response) === null || _error$response3 === void 0 || (_error$response3 = _error$response3.data) === null || _error$response3 === void 0 ? void 0 : _error$response3.message) || error.message || this.$t('dashboard.loadingError'));
      } finally {
        this.logLoading = false;
      }
    },
    handleLogFilter() {
      this.logQuery.page = 1;
      this.fetchLogs();
    },
    resetLogFilter() {
      this.logQuery = {
        page: 1,
        limit: this.logQuery.limit,
        user_id: '',
        admin_username: '',
        type: '',
        dateRange: []
      };
      if (this.userInfo) {
        this.logQuery.user_id = this.userInfo.id;
      }
      this.fetchLogs();
    },
    handleLogSizeChange(val) {
      this.logQuery.limit = val;
      this.logQuery.page = 1;
      this.fetchLogs();
    },
    handleLogCurrentChange(val) {
      this.logQuery.page = val;
      this.fetchLogs();
    },
    formatAdjustmentType(type) {
      if (type === 'deposit') {
        return this.$t('finance.deposit');
      }
      if (type === 'increase') {
        return this.$t('finance.increase');
      }
      if (type === 'deduct') {
        return this.$t('finance.deduct');
      }
      return type;
    },
    getTypeTag(type) {
      if (type === 'deposit') {
        return 'primary';
      }
      if (type === 'increase') {
        return 'success';
      }
      if (type === 'deduct') {
        return 'danger';
      }
      return 'info';
    }
  }
});
