__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.find.js */ "./node_modules/core-js/modules/es.iterator.find.js");
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_UploadAws__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/UploadAws */ "./src/components/UploadAws/index.vue");
/* harmony import */ var _api_banner__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/api/banner */ "./src/api/banner.js");




/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'BannerManagement',
  components: {
    UploadAws: _components_UploadAws__WEBPACK_IMPORTED_MODULE_2__["default"]
  },
  data() {
    return {
      list: [],
      total: 0,
      listLoading: false,
      submitLoading: false,
      listQuery: {
        page: 1,
        limit: 10,
        keyword: '',
        type: '',
        status: ''
      },
      dialogVisible: false,
      dialogMode: 'create',
      form: {
        id: null,
        title: '',
        image: '',
        type: '',
        link: '',
        status: 1
      },
      rules: {
        title: [{
          required: true,
          message: this.$t('banner.titlePlaceholder'),
          trigger: 'blur'
        }, {
          max: 255,
          message: this.$t('banner.titlePlaceholder'),
          trigger: 'blur'
        }],
        image: [{
          required: true,
          message: this.$t('banner.imagePlaceholder'),
          trigger: 'change'
        }],
        link: [{
          max: 500,
          message: this.$t('banner.linkPlaceholder'),
          trigger: 'blur'
        }],
        status: [{
          required: true,
          message: this.$t('banner.statusPlaceholder'),
          trigger: 'change'
        }]
      },
      typeOptions: [{
        value: 'external',
        label: 'banner.typeExternal'
      }, {
        value: 'app',
        label: 'banner.typeApp'
      }],
      statusOptions: [{
        value: 1,
        label: 'banner.statusEnabled'
      }, {
        value: 0,
        label: 'banner.statusDisabled'
      }]
    };
  },
  computed: {
    dialogTitle() {
      return this.dialogMode === 'create' ? this.$t('banner.add') : this.$t('banner.edit');
    }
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
      if (this.listQuery.keyword) {
        params.keyword = this.listQuery.keyword.trim();
      }
      if (this.listQuery.type) {
        params.type = this.listQuery.type;
      }
      if (this.listQuery.status !== '' && this.listQuery.status !== null) {
        params.status = this.listQuery.status;
      }
      Object(_api_banner__WEBPACK_IMPORTED_MODULE_3__["fetchBannerList"])(params).then(response => {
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
    handleFilter() {
      this.listQuery.page = 1;
      this.getList();
    },
    handleReset() {
      this.listQuery.keyword = '';
      this.listQuery.type = '';
      this.listQuery.status = '';
      this.listQuery.page = 1;
      this.getList();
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
      this.form.title = row.title;
      this.form.image = row.image;
      this.form.type = row.type || '';
      this.form.link = row.link || '';
      this.form.status = row.status;
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.clearFormValidation();
      });
    },
    handleDelete(row) {
      this.$confirm(this.$t('banner.deleteConfirm', {
        title: row.title
      }), this.$t('common.warning'), {
        type: 'warning'
      }).then(() => Object(_api_banner__WEBPACK_IMPORTED_MODULE_3__["deleteBanner"])(row.id)).then(() => {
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
          title: this.form.title.trim(),
          image: this.form.image,
          type: this.form.type || null,
          link: this.form.link ? this.form.link.trim() : null,
          status: this.form.status
        };
        const request = this.dialogMode === 'create' ? Object(_api_banner__WEBPACK_IMPORTED_MODULE_3__["createBanner"])(payload) : Object(_api_banner__WEBPACK_IMPORTED_MODULE_3__["updateBanner"])({
          id: this.form.id,
          ...payload
        });
        request.then(() => {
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
      this.form.title = '';
      this.form.image = '';
      this.form.type = '';
      this.form.link = '';
      this.form.status = 1;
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
      if (!value) {
        return '-';
      }
      const option = this.typeOptions.find(item => item.value === value);
      return option ? this.$t(option.label) : value;
    },
    isHttpLink(link) {
      if (!link) {
        return false;
      }
      return /^https?:\/\//i.test(link);
    }
  }
});
