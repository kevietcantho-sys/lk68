__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.find.js */ "./node_modules/core-js/modules/es.iterator.find.js");
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");



/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'CustomerService',
  data() {
    return {
      list: [],
      total: 0,
      listLoading: false,
      submitLoading: false,
      listQuery: {
        page: 1,
        limit: 10
      },
      dialogVisible: false,
      dialogMode: 'create',
      form: {
        id: null,
        type: '',
        name: '',
        link: '',
        remark: ''
      },
      rules: {
        type: [{
          required: true,
          message: this.$t('customerService.typePlaceholder'),
          trigger: 'change'
        }],
        name: [{
          required: true,
          message: this.$t('customerService.namePlaceholder'),
          trigger: 'blur'
        }, {
          max: 100,
          message: this.$t('customerService.namePlaceholder'),
          trigger: 'blur'
        }],
        link: [{
          required: true,
          message: this.$t('customerService.linkPlaceholder'),
          trigger: 'blur'
        }, {
          max: 255,
          message: this.$t('customerService.linkPlaceholder'),
          trigger: 'blur'
        }],
        remark: [{
          max: 255,
          message: this.$t('customerService.remarkPlaceholder'),
          trigger: 'blur'
        }]
      },
      typeOptions: [{
        value: 'telegram',
        label: 'customerService.typeTelegram'
      }, {
        value: 'whatsapp',
        label: 'customerService.typeWhatsapp'
      }, {
        value: 'zalo',
        label: 'customerService.typeZalo'
      }, {
        value: 'phone',
        label: 'customerService.typePhone'
      }]
    };
  },
  computed: {
    dialogTitle() {
      return this.dialogMode === 'create' ? this.$t('customerService.add') : this.$t('customerService.edit');
    }
  },
  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: '/api/admin/customer-service/list',
        method: 'get',
        params: {
          page: this.listQuery.page,
          limit: this.listQuery.limit
        }
      }).then(response => {
        const {
          data,
          total
        } = response.data;
        this.list = data || [];
        this.total = total || 0;
      }).finally(() => {
        this.listLoading = false;
      });
    },
    handleSizeChange(val) {
      this.listQuery.limit = val;
      this.listQuery.page = 1;
      this.getList();
    },
    handleCurrentChange(val) {
      this.listQuery.page = val;
      this.getList();
    },
    handleCreate() {
      this.dialogMode = 'create';
      this.resetForm();
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.clearFormValidation();
      });
    },
    handleEdit(row) {
      this.dialogMode = 'edit';
      this.resetForm();
      this.form.id = row.id;
      this.form.type = row.type;
      this.form.name = row.name;
      this.form.link = row.link;
      this.form.remark = row.remark || '';
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.clearFormValidation();
      });
    },
    handleDelete(row) {
      this.$confirm(this.$t('customerService.deleteConfirm', {
        name: row.name
      }), this.$t('common.warning'), {
        type: 'warning'
      }).then(() => {
        return Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
          url: '/api/admin/customer-service/delete',
          method: 'post',
          data: {
            id: row.id
          }
        });
      }).then(() => {
        this.$message.success(this.$t('common.deleteSuccess'));
        this.getList();
      }).catch(() => {});
    },
    submitForm() {
      this.$refs.form.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        const payload = {
          type: this.form.type,
          name: this.form.name.trim(),
          link: this.form.link.trim(),
          remark: this.form.remark ? this.form.remark.trim() : null
        };
        const requestConfig = this.dialogMode === 'create' ? {
          url: '/api/admin/customer-service/create',
          method: 'post',
          data: payload
        } : {
          url: '/api/admin/customer-service/update',
          method: 'post',
          data: {
            id: this.form.id,
            ...payload
          }
        };
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])(requestConfig).then(() => {
          this.$message.success(this.dialogMode === 'create' ? this.$t('common.createSuccess') : this.$t('common.updateSuccess'));
          this.dialogVisible = false;
          this.getList();
        }).finally(() => {
          this.submitLoading = false;
        });
      });
    },
    resetForm() {
      this.form.id = null;
      this.form.type = '';
      this.form.name = '';
      this.form.link = '';
      this.form.remark = '';
    },
    clearFormValidation() {
      if (this.$refs.form) {
        this.$refs.form.clearValidate();
      }
    },
    onDialogClosed() {
      this.resetForm();
      this.clearFormValidation();
    },
    getTypeLabel(value) {
      const option = this.typeOptions.find(item => item.value === value);
      return option ? this.$t(option.label) : value;
    },
    isHttpLink(link) {
      return /^https?:\/\//i.test(link);
    }
  }
});
