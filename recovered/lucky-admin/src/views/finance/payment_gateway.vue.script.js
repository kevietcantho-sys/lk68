__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.for-each.js */ "./node_modules/core-js/modules/es.iterator.for-each.js");
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");



/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'PaymentGateway',
  data() {
    return {
      list: [],
      total: 0,
      listLoading: false,
      listQuery: {
        page: 1,
        limit: 10,
        name: '',
        type: '',
        status: ''
      },
      bankDialogVisible: false,
      currentGateway: null,
      bankLoading: false,
      bankList: [],
      bankTotal: 0,
      bankQuery: {
        payment_gateway_id: null,
        type: '',
        keyword: '',
        status: '',
        page: 1,
        limit: 10
      },
      editDialogVisible: false,
      editLoading: false,
      editSaving: false,
      editForm: {
        id: null,
        type: '',
        name: '',
        min_deposit: null,
        max_deposit: null,
        min_withdraw: null,
        max_withdraw: null,
        transaction_fee: null,
        status: 1
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    async getList() {
      this.listLoading = true;
      try {
        const params = {
          page: this.listQuery.page,
          limit: this.listQuery.limit
        };
        if (this.listQuery.name) {
          params.name = this.listQuery.name.trim();
        }
        if (this.listQuery.type) {
          params.type = this.listQuery.type.trim();
        }
        if (this.listQuery.status !== '' && this.listQuery.status !== null) {
          params.status = this.listQuery.status;
        }
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
          url: '/api/admin/payment-gateways',
          method: 'get',
          params
        });
        this.list = response.data.list || [];
        this.total = response.data.total || 0;
      } finally {
        this.listLoading = false;
      }
    },
    handleFilter() {
      this.listQuery.page = 1;
      this.getList();
    },
    resetFilter() {
      this.listQuery.name = '';
      this.listQuery.type = '';
      this.listQuery.status = '';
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
    openEditDialog(row) {
      this.resetEditForm();
      this.editDialogVisible = true;
      this.editLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: `/api/admin/payment-gateways/${row.id}`,
        method: 'get'
      }).then(response => {
        const data = response.data || {};
        this.editForm.id = data.id;
        this.editForm.type = data.type || '';
        this.editForm.name = data.name || '';
        this.editForm.min_deposit = this.normalizeNumberValue(data.min_deposit);
        this.editForm.max_deposit = this.normalizeNumberValue(data.max_deposit);
        this.editForm.min_withdraw = this.normalizeNumberValue(data.min_withdraw);
        this.editForm.max_withdraw = this.normalizeNumberValue(data.max_withdraw);
        this.editForm.transaction_fee = this.normalizeNumberValue(data.transaction_fee);
        this.editForm.status = typeof data.status === 'number' ? data.status : 1;
      }).finally(() => {
        this.editLoading = false;
      });
    },
    normalizeNumberValue(value) {
      if (value === undefined || value === null || value === '') {
        return null;
      }
      return Number(value);
    },
    resetEditForm() {
      this.editForm = {
        id: null,
        type: '',
        name: '',
        min_deposit: null,
        max_deposit: null,
        min_withdraw: null,
        max_withdraw: null,
        transaction_fee: null,
        status: 1
      };
    },
    buildEditPayload() {
      const payload = {
        id: this.editForm.id
      };
      Object.keys(this.editForm).forEach(key => {
        if (key === 'id') {
          return;
        }
        const value = this.editForm[key];
        if (value === undefined || value === null || value === '') {
          return;
        }
        payload[key] = value;
      });
      return payload;
    },
    submitEdit() {
      if (!this.editForm.id) {
        return;
      }
      const payload = this.buildEditPayload();
      this.editSaving = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: '/api/admin/payment-gateways/update',
        method: 'post',
        data: payload
      }).then(() => {
        this.$message.success(this.$t('common.updateSuccess'));
        this.editDialogVisible = false;
        this.getList();
      }).finally(() => {
        this.editSaving = false;
      });
    },
    openBankDialog(row) {
      this.currentGateway = row;
      this.bankDialogVisible = true;
      this.bankQuery.payment_gateway_id = row.id;
      this.bankQuery.type = '';
      this.bankQuery.keyword = '';
      this.bankQuery.status = '';
      this.bankQuery.page = 1;
      this.getBankList();
    },
    async getBankList() {
      if (!this.bankQuery.payment_gateway_id) {
        return;
      }
      this.bankLoading = true;
      try {
        const params = {
          payment_gateway_id: this.bankQuery.payment_gateway_id,
          page: this.bankQuery.page,
          limit: this.bankQuery.limit
        };
        if (this.bankQuery.type) {
          params.type = this.bankQuery.type;
        }
        if (this.bankQuery.keyword) {
          params.keyword = this.bankQuery.keyword.trim();
        }
        if (this.bankQuery.status !== '' && this.bankQuery.status !== null) {
          params.status = this.bankQuery.status;
        }
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
          url: '/api/admin/payment-gateways/banks',
          method: 'get',
          params
        });
        this.bankList = response.data.list || [];
        this.bankTotal = response.data.total || 0;
      } finally {
        this.bankLoading = false;
      }
    },
    handleBankFilter() {
      this.bankQuery.page = 1;
      this.getBankList();
    },
    handleBankSizeChange(val) {
      this.bankQuery.limit = val;
      this.getBankList();
    },
    handleBankCurrentChange(val) {
      this.bankQuery.page = val;
      this.getBankList();
    },
    getBankTypeLabel(type) {
      if (type === 'deposit') {
        return this.$t('finance.deposit');
      }
      if (type === 'withdraw') {
        return this.$t('finance.withdraw');
      }
      return type;
    },
    async handleBankStatusChange(row, value) {
      const previousStatus = value === 1 ? 0 : 1;
      const message = value === 1 ? this.$t('finance.bankStatusEnableConfirm', {
        name: row.bank_name
      }) : this.$t('finance.bankStatusDisableConfirm', {
        name: row.bank_name
      });
      try {
        await this.$confirm(message, this.$t('common.confirm'), {
          type: 'warning'
        });
      } catch (error) {
        row.status = previousStatus;
        return;
      }
      try {
        await Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
          url: '/api/admin/payment-gateways/banks/update-status',
          method: 'post',
          data: {
            id: row.id,
            status: value
          }
        });
        this.$message.success(this.$t('finance.bankStatusUpdated'));
      } catch (error) {
        row.status = previousStatus;
      }
    }
  }
});
