__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _filters__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/filters */ "./src/filters/index.js");
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");



/* harmony default export */ __webpack_exports__["default"] = ({
  data() {
    return {
      list: [],
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 10,
        id: '',
        name: '',
        gameType: '',
        status: ''
      },
      dialogFormVisible: false,
      form: {},
      btnLoading: false,
      apiKeyDialogVisible: false,
      apiKeyDialogLoading: false,
      apiKeyLoading: false,
      apiKeyTarget: null,
      apiKeyValue: ''
    };
  },
  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: "/api/admin/game/tables",
        method: "get",
        params: this.listQuery
      }).then(response => {
        this.list = response.data;
        this.total = response.data.length;
        this.listLoading = false;
      }).catch(() => {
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
    handleAdd() {
      this.form = {
        name: '',
        gameType: '',
        minBet: 10,
        maxBetSingle: 1000,
        maxBet: 10000,
        maxBetTable: 1000000,
        status: 0,
        online_status: 0
      };
      this.dialogFormVisible = true;
    },
    handleRound(object) {
      this.$router.push({
        path: `/game/rounds?table_id=${object.id}`
      });
    },
    handleEdit(object) {
      this.form = {
        id: object.id,
        name: object.name,
        gameType: object.game_type_code,
        minBet: Number(object.min_bet).toFixed(0),
        maxBet: Number(object.max_bet).toFixed(0),
        maxBetSingle: Number(object.max_bet_single).toFixed(0),
        maxBetTable: Number(object.max_bet_table).toFixed(0),
        status: object.status,
        online_status: object.status
      };
      this.dialogFormVisible = true;
    },
    saveData() {
      if (!this.form.name) {
        this.$message({
          type: 'warning',
          message: this.$t('game.inputTableName')
        });
        return;
      }
      if (!this.form.gameType) {
        this.$message({
          type: 'warning',
          message: this.$t('game.selectGameType')
        });
        return;
      }
      this.btnLoading = true;
      const url = this.form.id ? '/api/admin/game/tables/update' : '/api/admin/game/tables/create';
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: url,
        method: 'post',
        data: this.form
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('common.saveSuccess')
        });
        this.dialogFormVisible = false;
        this.btnLoading = false;
        this.getList();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    handleDelete(object) {
      this.$prompt(this.$t('game.confirmDeleteGame'), this.$t('common.warning'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel'),
        inputPlaceholder: this.$t('common.enterPassword'),
        inputType: 'password',
        inputPattern: /.+/,
        inputErrorMessage: this.$t('common.passwordRequired'),
        type: 'warning'
      }).then(({
        value
      }) => {
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
          url: '/api/admin/game/tables/delete',
          method: 'post',
          data: {
            id: object.id,
            password: value
          }
        }).then(() => {
          this.$message({
            type: 'success',
            message: this.$t('common.deleteSuccess')
          });
          this.getList();
        });
      }).catch(() => {
        // User cancelled
      });
    },
    handleViewApiKey(row) {
      this.apiKeyTarget = row;
      this.apiKeyValue = '';
      this.apiKeyDialogVisible = true;
      this.apiKeyDialogLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
        url: '/api/admin/game/tables/api-key',
        method: 'get',
        params: {
          id: row.id
        }
      }).then(response => {
        this.apiKeyValue = response.data && response.data.apiKey ? response.data.apiKey : '';
      }).catch(() => {
        this.$message.error(this.$t('common.error'));
      }).finally(() => {
        this.apiKeyDialogLoading = false;
      });
    },
    handleResetApiKey() {
      if (!this.apiKeyTarget) {
        return;
      }
      this.$confirm(this.$t('game.resetApiKey'), this.$t('common.warning'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel'),
        type: 'warning'
      }).then(() => {
        this.apiKeyLoading = true;
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
          url: '/api/admin/game/tables/reset-api-key',
          method: 'post',
          data: {
            id: this.apiKeyTarget.id
          }
        }).then(response => {
          this.apiKeyValue = response.data && response.data.apiKey ? response.data.apiKey : '';
          this.$message.success(this.$t('common.operationSuccess'));
        }).catch(() => {
          this.$message.error(this.$t('common.error'));
        }).finally(() => {
          this.apiKeyLoading = false;
        });
      }).catch(() => {
        // ignore cancel
      });
    },
    copyApiKey() {
      if (!this.apiKeyValue) {
        this.$message.warning(this.$t('game.noCopyContent'));
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(this.apiKeyValue).then(() => {
          this.$message.success(this.$t('game.copySuccess'));
        }).catch(() => {
          this.$message.error(this.$t('game.copyFailed'));
        });
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = this.apiKeyValue;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
          this.$message.success(this.$t('game.copySuccess'));
        } catch (err) {
          this.$message.error(this.$t('game.copyFailed'));
        }
        document.body.removeChild(textarea);
      }
    }
  }
});
