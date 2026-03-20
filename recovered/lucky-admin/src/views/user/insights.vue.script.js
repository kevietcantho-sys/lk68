__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.filter.js */ "./node_modules/core-js/modules/es.iterator.filter.js");
/* harmony import */ var core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.iterator.map.js */ "./node_modules/core-js/modules/es.iterator.map.js");
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");
/* harmony import */ var _filters__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/filters */ "./src/filters/index.js");






const WALLET_LOG_TYPES = [{
  value: 'deposit'
}, {
  value: 'withdraw'
}, {
  value: 'bet'
}, {
  value: 'win'
}, {
  value: 'refund'
}, {
  value: 'bonus'
}, {
  value: 'penalty'
}];
const BET_STATUS_OPTIONS = [{
  value: 'pending'
}, {
  value: 'win'
}, {
  value: 'lose'
}, {
  value: 'cancelled'
}, {
  value: 'refund'
}];
/* harmony default export */ __webpack_exports__["default"] = ({
  data() {
    const initialQueryId = this.$route.query.user_id;
    const initialId = initialQueryId ? Number(initialQueryId) : null;
    return {
      searchUserId: initialQueryId ? String(initialQueryId) : '',
      userId: Number.isFinite(initialId) ? initialId : null,
      loading: false,
      summary: null,
      activeTab: 'overview',
      walletLogs: [],
      walletLogTotal: 0,
      walletLogLoading: false,
      walletLogQuery: {
        page: 1,
        limit: 20,
        type: '',
        dateRange: []
      },
      betHistory: [],
      betHistoryTotal: 0,
      betHistoryLoading: false,
      betHistoryQuery: {
        page: 1,
        limit: 20,
        status: '',
        gameTypeCode: '',
        dateRange: []
      },
      loginLogs: [],
      loginLogTotal: 0,
      loginLogLoading: false,
      loginLogQuery: {
        page: 1,
        limit: 20
      }
    };
  },
  computed: {
    walletLogTypes() {
      return WALLET_LOG_TYPES;
    },
    betStatusOptions() {
      return BET_STATUS_OPTIONS;
    },
    gameTypeOptions() {
      if (!this.summary || !this.summary.betting || !this.summary.betting.by_game_type) {
        return [];
      }
      return this.summary.betting.by_game_type.filter(item => item.game_type_code).map(item => ({
        value: item.game_type_code,
        label: item.game_type_name || item.game_type_code
      }));
    },
    accountStatusTagType() {
      if (!this.summary || !this.summary.profile) return 'info';
      return this.summary.profile.status === 'active' ? 'success' : 'danger';
    }
  },
  created() {
    if (this.userId) {
      this.fetchSummary();
    }
  },
  watch: {
    '$route.query.user_id'(value) {
      const id = value ? Number(value) : null;
      if (value !== undefined) {
        this.searchUserId = value ? String(value) : '';
      }
      if (Number.isFinite(id) && id > 0) {
        if (id !== this.userId) {
          this.userId = id;
          this.resetState();
          this.fetchSummary();
        }
      } else if (!value) {
        this.userId = null;
        this.resetState();
        this.loading = false;
      }
    }
  },
  methods: {
    handleSearch() {
      const value = (this.searchUserId || '').trim();
      if (!value) {
        this.$message.warning(this.$t('userInsights.messages.enterUserId'));
        return;
      }
      const id = Number(value);
      if (!Number.isInteger(id) || id <= 0) {
        this.$message.error(this.$t('userInsights.messages.invalidUserId'));
        return;
      }
      const currentQuery = this.$route.query.user_id;
      if (String(id) !== currentQuery) {
        this.$router.replace({
          path: this.$route.path,
          query: {
            user_id: String(id)
          }
        });
      } else {
        if (id !== this.userId) {
          this.userId = id;
        }
        this.resetState();
        this.fetchSummary();
      }
    },
    resetState() {
      this.summary = null;
      this.activeTab = 'overview';
      this.walletLogs = [];
      this.walletLogTotal = 0;
      this.walletLogQuery = {
        page: 1,
        limit: 20,
        type: '',
        dateRange: []
      };
      this.betHistory = [];
      this.betHistoryTotal = 0;
      this.betHistoryQuery = {
        page: 1,
        limit: 20,
        status: '',
        gameTypeCode: '',
        dateRange: []
      };
      this.loginLogs = [];
      this.loginLogTotal = 0;
      this.loginLogQuery = {
        page: 1,
        limit: 20
      };
    },
    handleBack() {
      this.$router.back();
    },
    async fetchSummary() {
      if (!this.userId) {
        return;
      }
      this.loading = true;
      try {
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
          url: '/api/admin/user/detail',
          method: 'get',
          params: {
            user_id: this.userId
          }
        });
        this.summary = response.data;
      } catch (error) {
        console.error(error);
        this.$message.error(this.$t('userInsights.messages.loadFailed'));
      } finally {
        this.loading = false;
      }
    },
    async fetchWalletLogs() {
      this.walletLogLoading = true;
      try {
        if (!this.userId) {
          this.walletLogs = [];
          this.walletLogTotal = 0;
          return;
        }
        const params = {
          user_id: this.userId,
          page: this.walletLogQuery.page,
          limit: this.walletLogQuery.limit
        };
        if (this.walletLogQuery.type) {
          params.type = this.walletLogQuery.type;
        }
        if (this.walletLogQuery.dateRange && this.walletLogQuery.dateRange.length === 2) {
          params.start_date = this.walletLogQuery.dateRange[0];
          params.end_date = this.walletLogQuery.dateRange[1];
        }
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
          url: '/api/admin/user/detail/wallet-logs',
          method: 'get',
          params
        });
        this.walletLogs = response.data.list || [];
        this.walletLogTotal = response.data.total || 0;
      } catch (error) {
        console.error(error);
        this.$message.error(this.$t('userInsights.messages.loadFailed'));
      } finally {
        this.walletLogLoading = false;
      }
    },
    async fetchBetHistory() {
      this.betHistoryLoading = true;
      try {
        if (!this.userId) {
          this.betHistory = [];
          this.betHistoryTotal = 0;
          return;
        }
        const params = {
          user_id: this.userId,
          page: this.betHistoryQuery.page,
          limit: this.betHistoryQuery.limit
        };
        if (this.betHistoryQuery.status) {
          params.status = this.betHistoryQuery.status;
        }
        if (this.betHistoryQuery.gameTypeCode) {
          params.game_type_code = this.betHistoryQuery.gameTypeCode;
        }
        if (this.betHistoryQuery.dateRange && this.betHistoryQuery.dateRange.length === 2) {
          params.start_date = this.betHistoryQuery.dateRange[0];
          params.end_date = this.betHistoryQuery.dateRange[1];
        }
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
          url: '/api/admin/user/detail/bet-history',
          method: 'get',
          params
        });
        this.betHistory = response.data.list || [];
        this.betHistoryTotal = response.data.total || 0;
      } catch (error) {
        console.error(error);
        this.$message.error(this.$t('userInsights.messages.loadFailed'));
      } finally {
        this.betHistoryLoading = false;
      }
    },
    async fetchLoginLogs() {
      this.loginLogLoading = true;
      try {
        if (!this.userId) {
          this.loginLogs = [];
          this.loginLogTotal = 0;
          return;
        }
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
          url: '/api/admin/user/login-logs',
          method: 'get',
          params: {
            user_id: this.userId,
            page: this.loginLogQuery.page,
            limit: this.loginLogQuery.limit
          }
        });
        this.loginLogs = response.data.list || [];
        this.loginLogTotal = response.data.total || 0;
      } catch (error) {
        console.error(error);
        this.$message.error(this.$t('userInsights.messages.loadFailed'));
      } finally {
        this.loginLogLoading = false;
      }
    },
    handleWalletLogFilter() {
      this.walletLogQuery.page = 1;
      this.fetchWalletLogs();
    },
    handleWalletLogPageChange(page) {
      this.walletLogQuery.page = page;
      this.fetchWalletLogs();
    },
    handleWalletLogSizeChange(size) {
      this.walletLogQuery.limit = size;
      this.walletLogQuery.page = 1;
      this.fetchWalletLogs();
    },
    handleBetFilter() {
      this.betHistoryQuery.page = 1;
      this.fetchBetHistory();
    },
    handleBetPageChange(page) {
      this.betHistoryQuery.page = page;
      this.fetchBetHistory();
    },
    handleBetSizeChange(size) {
      this.betHistoryQuery.limit = size;
      this.betHistoryQuery.page = 1;
      this.fetchBetHistory();
    },
    handleLoginPageChange(page) {
      this.loginLogQuery.page = page;
      this.fetchLoginLogs();
    },
    handleLoginSizeChange(size) {
      this.loginLogQuery.limit = size;
      this.loginLogQuery.page = 1;
      this.fetchLoginLogs();
    },
    handleTabChange(tab) {
      if (tab.name === 'walletLogs') {
        this.fetchWalletLogs();
      } else if (tab.name === 'betHistory') {
        this.fetchBetHistory();
      } else if (tab.name === 'security') {
        this.fetchLoginLogs();
      }
    },
    switchToTab(tabName) {
      this.activeTab = tabName;
      this.$nextTick(() => {
        this.handleTabChange({
          name: tabName
        });
      });
    },
    navigateToFinance(type) {
      if (type === 'deposit') {
        this.$router.push({
          path: '/finance/deposit',
          query: {
            user_id: this.userId
          }
        });
      } else if (type === 'withdraw') {
        this.$router.push({
          path: '/finance/withdraw',
          query: {
            user_id: this.userId
          }
        });
      }
    },
    handleShortcut(action) {
      this.$message.info(this.$t('userInsights.messages.shortcutNotImplemented', {
        action: this.$t(`userInsights.actions.${action.code}`)
      }));
    },
    formatNumber(value) {
      return Number(value || 0).toLocaleString();
    },
    formatPercent(value) {
      const number = Number(value || 0);
      return `${number.toFixed(2)}%`;
    },
    getDepositStatusTag(status) {
      const map = {
        pending: 'warning',
        success: 'success',
        failed: 'danger',
        expired: 'info'
      };
      return map[status] || 'info';
    },
    getWithdrawStatusTag(status) {
      const map = {
        pending: 'warning',
        processing: 'warning',
        success: 'success',
        failed: 'danger',
        canceled: 'info'
      };
      return map[status] || 'info';
    },
    getBetStatusTag(status) {
      const map = {
        win: 'success',
        lose: 'danger',
        pending: 'warning',
        cancelled: 'info',
        refund: 'info'
      };
      return map[status] || 'info';
    },
    getFlagTagType(flag) {
      if (!flag || !flag.level) return 'info';
      if (flag.level === 'critical') return 'danger';
      if (flag.level === 'warning') return 'warning';
      return 'info';
    },
    getStreakLabel(streak) {
      if (!streak) return '';
      return streak.type === 'win' ? this.$t('userInsights.betting.winStreak', {
        count: streak.length
      }) : this.$t('userInsights.betting.loseStreak', {
        count: streak.length
      });
    },
    getWalletLogTypeLabel(type) {
      if (!type) {
        return '-';
      }
      const key = `userInsights.walletLogTypes.${type}`;
      if (typeof this.$te === 'function' && this.$te(key)) {
        const translated = this.$t(key);
        if (translated && translated !== key) {
          return translated;
        }
      }
      return type;
    }
  }
});
