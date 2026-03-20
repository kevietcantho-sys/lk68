__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.error.cause.js */ "./node_modules/core-js/modules/es.error.cause.js");
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");
/* harmony import */ var _utils_countries__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/utils/countries */ "./src/utils/countries.js");




/* harmony default export */ __webpack_exports__["default"] = ({
  data() {
    return {
      list: null,
      total: null,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 10
      },
      dialogFormVisible: false,
      btnLoading: false,
      statusLoading: {},
      withdrawBlockLoading: {},
      form: {
        id: null,
        username: '',
        realname: '',
        phone: '',
        country_code: _utils_countries__WEBPACK_IMPORTED_MODULE_3__["default"].length ? _utils_countries__WEBPACK_IMPORTED_MODULE_3__["default"][0].dial_code : '',
        password: ''
      },
      rules: {},
      countryCodes: _utils_countries__WEBPACK_IMPORTED_MODULE_3__["default"]
    };
  },
  created() {
    this.initRules();
    this.getList();
  },
  methods: {
    initRules() {
      this.rules = {
        username: [{
          validator: this.createRequiredRule('user.username'),
          trigger: 'blur'
        }],
        realname: [{
          validator: this.createRequiredRule('user.realname'),
          trigger: 'blur'
        }],
        phone: [{
          validator: this.createRequiredRule('user.phone'),
          trigger: 'blur'
        }],
        country_code: [{
          validator: this.createRequiredRule('user.countryCode'),
          trigger: 'change'
        }]
      };
    },
    createRequiredRule(fieldKey) {
      return (rule, value, callback) => {
        if (!value || !String(value).trim()) {
          callback(new Error(this.$t('validation.required', {
            field: this.$t(fieldKey)
          })));
        } else {
          callback();
        }
      };
    },
    getList() {
      this.listLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: "/api/admin/user/list",
        method: "get",
        params: this.listQuery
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
      this.$router.push({
        path: '/user/insights',
        query: {
          user_id: row.id
        }
      });
    },
    handleEdit(row) {
      this.form.id = row.id;
      this.form.username = row.username || "";
      this.form.realname = row.realname || "";
      this.form.phone = row.phone || "";
      this.form.country_code = row.country_code || (this.countryCodes.length ? this.countryCodes[0].dial_code : "");
      this.form.password = "";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        if (this.$refs.editForm) {
          this.$refs.editForm.clearValidate();
        }
      });
    },
    async handleToggleStatus(row) {
      if (!row || !row.id) {
        return;
      }
      const targetStatus = row.is_active === 1 ? 0 : 1;
      this.$set(this.statusLoading, row.id, true);
      try {
        await Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
          url: "/api/admin/user/status",
          method: "post",
          data: {
            id: row.id,
            is_active: targetStatus
          }
        });
        this.$message.success(this.$t(targetStatus === 1 ? "user.unblockSuccess" : "user.blockSuccess"));
        this.getList();
      } finally {
        this.$delete(this.statusLoading, row.id);
      }
    },
    async handleToggleWithdrawBlock(row) {
      if (!row || !row.id) {
        return;
      }
      const targetStatus = row.is_withdraw_blocked === 1 ? 0 : 1;
      this.$set(this.withdrawBlockLoading, row.id, true);
      try {
        await Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
          url: "/api/admin/user/withdraw-block",
          method: "post",
          data: {
            id: row.id,
            is_withdraw_blocked: targetStatus
          }
        });
        this.$message.success(this.$t(targetStatus === 1 ? "user.blockWithdrawSuccess" : "user.unblockWithdrawSuccess"));
        this.getList();
      } finally {
        this.$delete(this.withdrawBlockLoading, row.id);
      }
    },
    resetForm() {
      if (this.$refs.editForm) {
        this.$refs.editForm.resetFields();
      }
      this.form.id = null;
      this.form.country_code = this.countryCodes.length ? this.countryCodes[0].dial_code : '';
    },
    submitForm() {
      if (!this.$refs.editForm) {
        return;
      }
      this.$refs.editForm.validate(async valid => {
        if (!valid) {
          return;
        }
        const payload = {
          id: this.form.id,
          username: (this.form.username || "").trim(),
          realname: (this.form.realname || "").trim(),
          phone: (this.form.phone || "").trim(),
          country_code: (this.form.country_code || "").trim()
        };
        if (!payload.id) {
          return;
        }
        const password = (this.form.password || "").trim();
        if (password) {
          payload.password = password;
        }
        this.btnLoading = true;
        try {
          await Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
            url: "/api/admin/user/update",
            method: "post",
            data: payload
          });
          this.$message.success(this.$t("common.updateSuccess"));
          this.dialogFormVisible = false;
          this.getList();
        } finally {
          this.btnLoading = false;
        }
      });
    }
  }
});
