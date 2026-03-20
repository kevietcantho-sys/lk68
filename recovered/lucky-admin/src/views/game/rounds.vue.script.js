__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.error.cause.js */ "./node_modules/core-js/modules/es.error.cause.js");
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.filter.js */ "./node_modules/core-js/modules/es.iterator.filter.js");
/* harmony import */ var core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.iterator.find.js */ "./node_modules/core-js/modules/es.iterator.find.js");
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/es.iterator.map.js */ "./node_modules/core-js/modules/es.iterator.map.js");
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var core_js_modules_es_iterator_some_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/es.iterator.some.js */ "./node_modules/core-js/modules/es.iterator.some.js");
/* harmony import */ var core_js_modules_es_iterator_some_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_some_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");
/* harmony import */ var _api_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/api/common */ "./src/api/common.js");








/* harmony default export */ __webpack_exports__["default"] = ({
  data() {
    return {
      tableId: null,
      tablesList: [],
      tableInfo: null,
      tableOddsForm: [],
      tableOddsSaving: false,
      rounds: [],
      roundsTotal: 0,
      roundsLoading: false,
      roundsQuery: {
        page: 1,
        limit: 10
      },
      countdownTimer: null,
      countdown: 0,
      statsRefreshTimer: null,
      autoRefreshStats: true,
      realtimeStatsTimer: null,
      realtimeBetStats: null,
      cockfightDiffPercent: 0,
      cockfightDiffSaving: false,
      bigSmallDiffPercent: 0,
      bigSmallDiffSaving: false,
      oddEvenDiffPercent: 0,
      oddsAdjustPercent: 3,
      customOddsPercent: 10,
      dialogTableVisible: false,
      tableForm: {},
      oddsTriggerForm: {
        value: 5000
      },
      oddsTriggerSaving: false,
      autoAdjustOddsSaving: false,
      btnLoading: false,
      deletingRoundId: null,
      dialogRoundVisible: false,
      roundForm: {},
      dialogBettingVisible: false,
      bettingForm: {
        duration: 20
      },
      currentRound: null,
      dialogResultVisible: false,
      resultDialogMode: 'open',
      cockfightForm: {
        roundId: '',
        winner: ''
      },
      sicboForm: {
        roundId: '',
        dice1: 1,
        dice2: 1,
        dice3: 1
      },
      dialogStatsVisible: false,
      betStats: null,
      dialogUsersVisible: false,
      betUsers: null,
      dialogOddsVisible: false,
      oddsForm: {
        roundId: null,
        options: []
      },
      dialogVideoVisible: false,
      videoForm: {
        roundId: null,
        roundNumber: '',
        videoUrl: '',
        uploading: false,
        uploadProgress: 0
      },
      videoSaving: false,
      dialogStopBettingVisible: false,
      dialogCancelRoundVisible: false,
      cancelForm: {
        reason: ''
      },
      dialogStatusVisible: false,
      dialogOnlineStatusVisible: false,
      statusForm: {
        targetStatus: null,
        targetOnlineStatus: null
      },
      canChangeOddsTrigger: false,
      adminInfo: null,
      isAdmin: false
    };
  },
  created() {
    this.isAdmin = this.$store.state.user.username === 'admin';
    this.getAdminInfo();
    this.getAllTables();
  },
  beforeDestroy() {
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
    }
    if (this.statsRefreshTimer) {
      clearInterval(this.statsRefreshTimer);
    }
    if (this.realtimeStatsTimer) {
      clearInterval(this.realtimeStatsTimer);
    }
  },
  computed: {
    lastRound() {
      if (this.rounds && this.rounds.length > 0) {
        return this.rounds[0];
      }
      return null;
    }
  },
  methods: {
    getAdminInfo() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/info',
        method: 'get'
      }).then(response => {
        var _response$data;
        const user = (_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.user;
        this.adminInfo = user || null;
        if (user) {
          this.canChangeOddsTrigger = user.username === 'admin' || user.allow_change_odds_trigger === 1;
        } else {
          this.canChangeOddsTrigger = false;
        }
      }).catch(() => {
        this.canChangeOddsTrigger = false;
      });
    },
    getAllTables() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: "/api/admin/game/tables",
        method: "get",
        params: {
          page: 1,
          limit: 1000
        }
      }).then(response => {
        this.tablesList = response.data;
        // Get tableId from query params or default to first table
        const queryTableId = this.$route.query.table_id;
        if (queryTableId) {
          this.tableId = parseInt(queryTableId);
        } else if (this.tablesList.length > 0) {
          // this.tableId = this.tablesList[0].id;
        }
        if (this.tableId) {
          this.getTableDetail();
          this.getRounds();
        }
      });
    },
    handleTableChange() {
      // Update URL query parameter
      this.$router.replace({
        query: {
          table_id: this.tableId
        }
      });
      // Stop realtime stats refresh when changing tables
      this.stopRealtimeStatsRefresh();
      this.getTableDetail();
      this.getRounds();
    },
    getTableDetail() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: "/api/admin/game/tables/detail",
        method: "get",
        params: {
          id: this.tableId
        }
      }).then(response => {
        var _response$data2, _response$data3;
        this.tableInfo = response.data;
        const rawDiffPercent = Number((_response$data2 = response.data) === null || _response$data2 === void 0 ? void 0 : _response$data2.bet_diff_percent);
        const normalizedDiff = Number.isFinite(rawDiffPercent) ? Math.min(Math.max(Math.floor(rawDiffPercent), 0), 1000) : 0;
        this.cockfightDiffPercent = normalizedDiff;
        this.bigSmallDiffPercent = normalizedDiff;
        const triggerValue = Number(((_response$data3 = response.data) === null || _response$data3 === void 0 ? void 0 : _response$data3.odds_trigger_diff) || 0);
        this.oddsTriggerForm.value = Number.isFinite(triggerValue) && triggerValue > 0 ? triggerValue : 5000;
        this.prepareTableOddsForm(response.data);
      });
    },
    prepareTableOddsForm(table) {
      if (!table || table.game_type_code !== 'cockfight') {
        this.tableOddsForm = [];
        return;
      }
      const tableBetOptions = Array.isArray(table.tableBetOptions) ? table.tableBetOptions : [];
      const filtered = tableBetOptions.filter(item => item.betOption && item.betOption.bet_type === 'winner');
      const sortOrder = ['meron', 'bdd', 'wala'];
      filtered.sort((a, b) => {
        var _a$betOption, _b$betOption, _a$betOption2, _b$betOption2;
        const aVal = ((_a$betOption = a.betOption) === null || _a$betOption === void 0 ? void 0 : _a$betOption.bet_value) || '';
        const bVal = ((_b$betOption = b.betOption) === null || _b$betOption === void 0 ? void 0 : _b$betOption.bet_value) || '';
        const aIndex = sortOrder.indexOf(aVal);
        const bIndex = sortOrder.indexOf(bVal);
        if (aIndex !== -1 || bIndex !== -1) {
          return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
        }
        return (((_a$betOption2 = a.betOption) === null || _a$betOption2 === void 0 ? void 0 : _a$betOption2.sort_order) || 0) - (((_b$betOption2 = b.betOption) === null || _b$betOption2 === void 0 ? void 0 : _b$betOption2.sort_order) || 0);
      });
      this.tableOddsForm = filtered.map(item => {
        var _ref, _item$odds, _item$betOption, _item$betOption2, _item$betOption3;
        const oddsValue = Number((_ref = (_item$odds = item.odds) !== null && _item$odds !== void 0 ? _item$odds : (_item$betOption = item.betOption) === null || _item$betOption === void 0 ? void 0 : _item$betOption.odds) !== null && _ref !== void 0 ? _ref : 0);
        return {
          betOptionId: item.bet_option_id,
          label: ((_item$betOption2 = item.betOption) === null || _item$betOption2 === void 0 ? void 0 : _item$betOption2.name) || ((_item$betOption3 = item.betOption) === null || _item$betOption3 === void 0 ? void 0 : _item$betOption3.bet_value) || this.$t('game.betOption'),
          odds: Number.isFinite(oddsValue) ? oddsValue : 0
        };
      });
    },
    getRounds() {
      this.roundsLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: "/api/admin/game/rounds",
        method: "get",
        params: {
          tableId: this.tableId,
          page: this.roundsQuery.page,
          limit: this.roundsQuery.limit
        }
      }).then(response => {
        this.rounds = response.data.data;
        this.roundsTotal = response.data.total;
        this.roundsLoading = false;
        this.startCountdown();
        this.startRealtimeStatsRefresh();
      }).catch(() => {
        this.roundsLoading = false;
      });
    },
    loadRealtimeBetStats() {
      if (!this.lastRound) {
        return;
      }
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/rounds/bet-stats',
        method: 'get',
        params: {
          id: this.lastRound.id
        }
      }).then(response => {
        this.realtimeBetStats = response.data;
        // Update lastRound data
        if (this.rounds && this.rounds.length > 0) {
          const round = this.rounds.find(r => r.id === this.lastRound.id);
          if (round) {
            this.rounds[0] = round;
          }
        }

        // 自动更新赔率
        const round = response.data.round;
        if (round.roundBetOptions && this.rounds && this.rounds.length > 0) {
          const listRound = this.rounds.find(r => r.id === round.id);
          if (listRound) {
            this.$set(listRound, 'roundBetOptions', round.roundBetOptions);
          }
        }
      }).catch(() => {
        // Silently handle errors for realtime refresh
      });
    },
    startRealtimeStatsRefresh() {
      // Clear existing timer
      this.stopRealtimeStatsRefresh();

      // Load initial data
      this.loadRealtimeBetStats();

      // Refresh every 1 second
      // this.realtimeStatsTimer = setInterval(() => {
      //   this.loadRealtimeBetStats();
      // }, 1000);
    },
    stopRealtimeStatsRefresh() {
      if (this.realtimeStatsTimer) {
        clearInterval(this.realtimeStatsTimer);
        this.realtimeStatsTimer = null;
      }
    },
    diffWithPercent(diff, percent) {
      const diffValue = Number(diff);
      const percentValue = Number(percent);
      if (!isFinite(diffValue) || !isFinite(percentValue)) {
        return 0;
      }
      return diffValue * ((100 - percentValue) / 100);
    },
    handlePercentInput(field, event) {
      const rawValue = event.target.value || '';
      // Allow only digits and optional decimal point
      const sanitized = rawValue.replace(/[^0-9.]/g, '');
      // Prevent multiple decimals
      const normalized = sanitized.split('.').slice(0, 2).join('.');
      this[field] = normalized;
    },
    clampPercent(field) {
      let value = Number(this[field]);
      if (!isFinite(value)) {
        value = 0;
      }
      if (value < 0) {
        value = 0;
      }
      if (value > 1000) {
        value = 1000;
      }
      this[field] = value;
    },
    saveBetDiffPercent(gameType) {
      if (!this.tableId) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      const isSicbo = gameType === 'sicbo';
      const field = isSicbo ? 'bigSmallDiffPercent' : 'cockfightDiffPercent';
      const loadingField = isSicbo ? 'bigSmallDiffSaving' : 'cockfightDiffSaving';
      this.clampPercent(field);
      const value = Number(this[field]);
      if (!isFinite(value)) {
        this.$message.warning(this.$t('common.invalidInput'));
        return;
      }
      const normalizedValue = Math.floor(value);
      if (this[loadingField]) {
        return;
      }
      this[loadingField] = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/tables/update',
        method: 'post',
        data: {
          id: this.tableId,
          betDiffPercent: normalizedValue
        }
      }).then(() => {
        this.$message.success(this.$t('common.saveSuccess'));
        if (this.tableInfo) {
          this.$set(this.tableInfo, 'bet_diff_percent', normalizedValue);
        }
        this.cockfightDiffPercent = normalizedValue;
        this.bigSmallDiffPercent = normalizedValue;
      }).catch(() => {
        // error handled globally
      }).finally(() => {
        this[loadingField] = false;
      });
    },
    pnlValueClass(value) {
      if (value > 0) {
        return 'is-positive';
      }
      if (value < 0) {
        return 'is-negative';
      }
      return '';
    },
    handleRoundsSizeChange(val) {
      this.roundsQuery.limit = val;
      this.getRounds();
    },
    handleRoundsCurrentChange(val) {
      this.roundsQuery.page = val;
      this.getRounds();
    },
    handleEditTable() {
      this.tableForm = {
        id: this.tableInfo.id,
        name: this.tableInfo.name,
        minBet: Number(this.tableInfo.min_bet).toFixed(0),
        maxBet: Number(this.tableInfo.max_bet).toFixed(0),
        maxBetSingle: Number(this.tableInfo.max_bet_single).toFixed(0),
        maxBetTable: Number(this.tableInfo.max_bet_table).toFixed(0),
        status: this.tableInfo.status
      };
      this.dialogTableVisible = true;
    },
    saveTable() {
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/tables/update',
        method: 'post',
        data: this.tableForm
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('common.saveSuccess')
        });
        this.dialogTableVisible = false;
        this.btnLoading = false;
        this.getTableDetail();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    saveTableOdds() {
      if (!this.tableInfo || !this.tableOddsForm.length) {
        return;
      }
      const payload = this.tableOddsForm.map(item => ({
        betOptionId: item.betOptionId,
        odds: Number(item.odds)
      }));
      const hasInvalid = payload.some(item => !Number.isFinite(item.odds));
      if (hasInvalid) {
        this.$message.warning(this.$t('game.tableOddsInvalid'));
        return;
      }
      this.tableOddsSaving = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/tables/update-bet-options',
        method: 'post',
        data: {
          id: this.tableInfo.id,
          betOptions: payload
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('common.saveSuccess')
        });
        this.getTableDetail();
      }).finally(() => {
        this.tableOddsSaving = false;
      });
    },
    saveOddsTriggerDiff() {
      if (!this.tableInfo) {
        return;
      }
      const triggerValue = Number(this.oddsTriggerForm.value);
      if (!Number.isFinite(triggerValue) || triggerValue <= 0) {
        this.$message.warning(this.$t('game.oddsTriggerDiffRequired'));
        return;
      }
      this.oddsTriggerSaving = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/tables/update',
        method: 'post',
        data: {
          id: this.tableInfo.id,
          oddsTriggerDiff: triggerValue
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.oddsTriggerUpdateSuccess')
        });
        this.getTableDetail();
      }).finally(() => {
        this.oddsTriggerSaving = false;
      });
    },
    handleAutoAdjustToggle(value) {
      if (!this.tableInfo) {
        return;
      }
      const targetValue = Number(value);
      const previousValue = targetValue === 1 ? 0 : 1;
      this.autoAdjustOddsSaving = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/tables/update',
        method: 'post',
        data: {
          id: this.tableInfo.id,
          autoAdjustOdds: targetValue
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.autoAdjustToggleSuccess')
        });
        this.getTableDetail();
      }).catch(() => {
        if (this.tableInfo) {
          this.$set(this.tableInfo, 'auto_adjust_odds', previousValue);
        }
      }).finally(() => {
        this.autoAdjustOddsSaving = false;
      });
    },
    handleCreateRound() {
      this.roundForm = {
        tableId: this.tableId,
        gameTypeCode: this.tableInfo.game_type_code
      };
      this.dialogRoundVisible = true;
    },
    createRound() {
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/rounds/create',
        method: 'post',
        data: this.roundForm
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.createRoundSuccess')
        });
        this.dialogRoundVisible = false;
        this.btnLoading = false;
        this.getRounds();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    handleStartBetting(round) {
      this.currentRound = round;
      this.bettingForm = {
        id: round.id,
        duration: this.tableInfo.game_type_code == 'cockfight' ? 43200 : 20
      };
      this.dialogBettingVisible = true;
    },
    startBetting() {
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/rounds/start-betting',
        method: 'post',
        data: this.bettingForm
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.openBettingSuccess')
        });
        this.dialogBettingVisible = false;
        this.btnLoading = false;
        this.getRounds();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    handleStopBetting(round) {
      this.currentRound = round;
      this.dialogStopBettingVisible = true;
    },
    confirmStopBetting() {
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/rounds/stop-betting',
        method: 'post',
        data: {
          id: this.currentRound.id
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.stopBettingSuccess')
        });
        this.dialogStopBettingVisible = false;
        this.btnLoading = false;
        this.getRounds();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    stopBettingSoon(row) {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/rounds/stop-betting-soon',
        method: 'post',
        data: {
          id: row.id
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('common.success')
        });
      });
    },
    handlePauseRound(round) {
      this.$confirm(this.$t('game.confirmPauseBetting'), this.$t('common.warning'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel'),
        type: 'warning'
      }).then(() => {
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
          url: '/api/admin/game/rounds/pause',
          method: 'post',
          data: {
            id: round.id
          }
        }).then(() => {
          this.$message.success(this.$t('game.pauseSuccess'));
          this.getRounds();
        });
      });
    },
    handleResumeRound(round) {
      this.$confirm(this.$t('game.confirmResumeBetting'), this.$t('common.warning'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel'),
        type: 'warning'
      }).then(() => {
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
          url: '/api/admin/game/rounds/resume',
          method: 'post',
          data: {
            id: round.id
          }
        }).then(() => {
          this.$message.success(this.$t('game.resumeSuccess'));
          this.getRounds();
        });
      });
    },
    handleOpenResult(round) {
      this.openResultDialog(round, 'open');
    },
    handleModifyResult(round) {
      this.openResultDialog(round, 'modify');
    },
    openResultDialog(round, mode = 'open') {
      if (!round) {
        return;
      }
      this.currentRound = round;
      this.resultDialogMode = mode;
      this.populateResultForms(round, mode === 'modify');
      this.dialogResultVisible = true;
    },
    populateResultForms(round, useExistingResult = false) {
      const resultData = useExistingResult ? round.result_data || {} : {};
      if (round.game_type_code === 'cockfight') {
        this.cockfightForm = {
          roundId: round.id,
          winner: useExistingResult ? resultData.winner || '' : ''
        };
      } else if (round.game_type_code === 'sicbo') {
        this.sicboForm = {
          roundId: round.id,
          dice1: useExistingResult ? resultData.dice1 || 0 : 0,
          dice2: useExistingResult ? resultData.dice2 || 0 : 0,
          dice3: useExistingResult ? resultData.dice3 || 0 : 0
        };
      }
    },
    setResult() {
      if (this.resultDialogMode === 'modify') {
        this.submitModifiedResult();
        return;
      }
      const gameType = this.currentRound && this.currentRound.game_type_code || this.tableInfo && this.tableInfo.game_type_code;
      if (!gameType) {
        return;
      }
      this.btnLoading = true;
      const url = gameType === 'cockfight' ? '/api/admin/game/rounds/cockfight-result' : '/api/admin/game/rounds/sicbo-result';
      const data = gameType === 'cockfight' ? this.cockfightForm : this.sicboForm;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: url,
        method: 'post',
        data: data
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.drawSuccess')
        });
        this.dialogResultVisible = false;
        this.btnLoading = false;
        this.getRounds();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    submitModifiedResult() {
      const round = this.currentRound;
      if (!round) {
        return;
      }
      const gameType = round.game_type_code || this.tableInfo && this.tableInfo.game_type_code;
      if (!gameType) {
        return;
      }
      const payload = {
        roundId: round.id
      };
      if (gameType === 'cockfight') {
        if (!this.cockfightForm.winner) {
          this.$message.error(this.$t('game.resultWinnerRequired'));
          return;
        }
        payload.winner = this.cockfightForm.winner;
      } else if (gameType === 'sicbo') {
        const dices = [Number(this.sicboForm.dice1) || 0, Number(this.sicboForm.dice2) || 0, Number(this.sicboForm.dice3) || 0];
        if (dices.some(dice => dice < 1 || dice > 6)) {
          this.$message.error(this.$t('game.resultDiceRequired'));
          return;
        }
        payload.dice1 = dices[0];
        payload.dice2 = dices[1];
        payload.dice3 = dices[2];
      } else {
        return;
      }
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/rounds/modify-result',
        method: 'post',
        data: payload
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.modifyResultSuccess')
        });
        this.dialogResultVisible = false;
        this.getRounds();
      }).finally(() => {
        this.btnLoading = false;
      });
    },
    handleSettleRound(round) {
      this.$confirm(this.$t('game.confirmSettleRound'), this.$t('common.warning'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel'),
        type: 'warning'
      }).then(() => {
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
          url: '/api/admin/game/rounds/settle',
          method: 'post',
          data: {
            id: round.id
          }
        }).then(() => {
          this.$message({
            type: 'success',
            message: this.$t('game.settleSuccess')
          });
          this.getRounds();
        });
      });
    },
    handleCancelRound(round) {
      this.currentRound = round;
      this.cancelForm.reason = '';
      this.dialogCancelRoundVisible = true;
    },
    confirmCancelRound() {
      if (!this.cancelForm.reason || !this.cancelForm.reason.trim()) {
        this.$message.warning(this.$t('game.cancelReason'));
        return;
      }
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/rounds/cancel',
        method: 'post',
        data: {
          id: this.currentRound.id,
          reason: this.cancelForm.reason
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.cancelSuccess')
        });
        this.dialogCancelRoundVisible = false;
        this.btnLoading = false;
        this.getRounds();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    handleDeleteRound(round) {
      this.$prompt(this.$t('game.confirmDeleteRound'), this.$t('common.warning'), {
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
        this.deleteRound(round, value);
      }).catch(() => {});
    },
    deleteRound(round, password) {
      this.deletingRoundId = round.id;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/rounds/delete',
        method: 'post',
        data: {
          id: round.id,
          password: password
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.deleteRoundSuccess')
        });
        this.getRounds();
      }).catch(() => {
        // ignore
      }).finally(() => {
        this.deletingRoundId = null;
      });
    },
    handleSecondaryAction(command, round) {
      switch (command) {
        case 'statistics':
          this.handleViewStats(round);
          break;
        case 'users':
          this.handleViewUsers(round);
          break;
        case 'modifyResult':
          this.handleModifyResult(round);
          break;
        case 'uploadVideo':
          this.handleVideoDialog(round);
          break;
        case 'deleteRound':
          this.handleDeleteRound(round);
          break;
        default:
          break;
      }
    },
    handleViewStats(round) {
      this.currentRound = round;
      this.loadBetStats();
    },
    loadBetStats() {
      if (!this.currentRound) {
        return;
      }
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/rounds/bet-stats',
        method: 'get',
        params: {
          id: this.currentRound.id
        }
      }).then(response => {
        this.betStats = response.data;
        // Update currentRound data
        if (this.rounds && this.rounds.length > 0) {
          const round = this.rounds.find(r => r.id === this.currentRound.id);
          if (round) {
            this.currentRound = round;
          }
        }
        if (!this.dialogStatsVisible) {
          this.dialogStatsVisible = true;
          this.startStatsRefresh();
        }
      });
    },
    handleStatsDialogClose() {
      this.stopStatsRefresh();
    },
    handleAutoRefreshChange(value) {
      if (value) {
        this.startStatsRefresh();
      } else {
        this.stopStatsRefresh();
      }
    },
    startStatsRefresh() {
      // Clear existing timer
      if (this.statsRefreshTimer) {
        clearInterval(this.statsRefreshTimer);
      }

      // Only start if auto refresh is enabled
      if (!this.autoRefreshStats) {
        return;
      }

      // Only auto-refresh for betting or running status
      if (!this.currentRound || this.currentRound.status !== 'betting' && this.currentRound.status !== 'running') {
        return;
      }

      // Refresh every 2 seconds
      this.statsRefreshTimer = setInterval(() => {
        // Check status before each refresh
        if (!this.currentRound || this.currentRound.status !== 'betting' && this.currentRound.status !== 'running') {
          this.stopStatsRefresh();
          return;
        }
        this.loadBetStats();
      }, 2000);
    },
    stopStatsRefresh() {
      if (this.statsRefreshTimer) {
        clearInterval(this.statsRefreshTimer);
        this.statsRefreshTimer = null;
      }
    },
    handleViewUsers(round) {
      this.currentRound = round;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/user-bets',
        method: 'get',
        params: {
          roundId: round.id,
          page: 1,
          limit: 1000
        }
      }).then(response => {
        this.betUsers = {
          roundId: round.id,
          roundNumber: round.round_number,
          totalBets: response.data.total,
          users: response.data.data
        };
        this.dialogUsersVisible = true;
      });
    },
    handleVideoDialog(round) {
      this.currentRound = round;
      this.videoForm.roundId = round.id;
      this.videoForm.roundNumber = round.round_number;
      this.videoForm.videoUrl = round.video_url || '';
      this.videoForm.uploading = false;
      this.videoForm.uploadProgress = 0;
      if (this.$refs.videoFileInput) {
        this.$refs.videoFileInput.value = '';
      }
      this.dialogVideoVisible = true;
    },
    resetVideoDialog() {
      this.dialogVideoVisible = false;
      this.videoForm = {
        roundId: null,
        roundNumber: '',
        videoUrl: '',
        uploading: false,
        uploadProgress: 0
      };
      if (this.$refs.videoFileInput) {
        this.$refs.videoFileInput.value = '';
      }
    },
    triggerVideoFileInput() {
      if (this.videoForm.uploading) {
        return;
      }
      if (this.$refs.videoFileInput) {
        this.$refs.videoFileInput.click();
      }
    },
    async handleVideoFileChange(event) {
      const file = event.target.files[0];
      if (!file || !this.videoForm.roundId) {
        return;
      }
      this.videoForm.uploading = true;
      this.videoForm.uploadProgress = 0;
      try {
        const ext = file.name && file.name.includes('.') ? file.name.split('.').pop() : 'mp4';
        const filename = `round-replays/${this.videoForm.roundId}-${Date.now()}.${ext}`;
        const {
          data
        } = await Object(_api_common__WEBPACK_IMPORTED_MODULE_7__["getS3UploadUrl"])(filename, file.type || 'video/mp4');
        await this.uploadFileToS3(data.url, file, percent => {
          this.videoForm.uploadProgress = percent;
        });
        const fileUrl = `${data.host}/${filename}`;
        this.videoForm.videoUrl = fileUrl;
        this.$message.success(this.$t('game.videoUploadSuccess'));
      } catch (error) {
        console.error(error);
        this.$message.error(this.$t('common.error'));
      } finally {
        this.videoForm.uploading = false;
        if (this.$refs.videoFileInput) {
          this.$refs.videoFileInput.value = '';
        }
      }
    },
    uploadFileToS3(url, file, onProgress) {
      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.upload.onprogress = event => {
          if (event.lengthComputable) {
            const percent = Math.round(event.loaded / event.total * 100);
            if (onProgress) {
              onProgress(percent);
            }
          }
        };
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            if (onProgress) {
              onProgress(100);
            }
            resolve();
          } else {
            reject(new Error('Upload failed'));
          }
        };
        xhr.onerror = () => reject(new Error('Upload failed'));
        xhr.open('PUT', url, true);
        xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
        xhr.send(file);
      });
    },
    async saveVideoUrl() {
      if (!this.videoForm.videoUrl) {
        this.$message.error(this.$t('game.videoUrlRequired'));
        return;
      }
      this.videoSaving = true;
      try {
        await Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
          url: '/api/admin/game/rounds/video-url',
          method: 'post',
          data: {
            id: this.videoForm.roundId,
            videoUrl: this.videoForm.videoUrl
          }
        });
        this.$message.success(this.$t('common.saveSuccess'));
        const round = this.rounds.find(r => r.id === this.videoForm.roundId);
        if (round) {
          this.$set(round, 'video_url', this.videoForm.videoUrl);
        }
        this.resetVideoDialog();
      } finally {
        this.videoSaving = false;
      }
    },
    handleEditOdds(round) {
      this.currentRound = round;
      this.oddsForm = {
        roundId: round.id,
        options: round.roundBetOptions.map(option => ({
          betOptionId: option.bet_option_id,
          name: option.betOption.name,
          odds: option.odds
        }))
      };
      this.dialogOddsVisible = true;
    },
    saveOdds() {
      this.btnLoading = true;
      const updates = this.oddsForm.options.map(option => ({
        betOptionId: option.betOptionId,
        odds: option.odds
      }));
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: `/api/admin/game/rounds/${this.oddsForm.roundId}/bet-options`,
        method: 'post',
        data: {
          updates
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.oddsUpdateSuccess')
        });
        this.dialogOddsVisible = false;
        this.btnLoading = false;
        this.getRounds();
      }).catch(() => {
        this.btnLoading = false;
      });
    },
    handleStatusChange(newStatus) {
      this.statusForm.targetStatus = newStatus;
      this.dialogStatusVisible = true;
    },
    handleOnlineStatusChange(newStatus) {
      this.statusForm.targetOnlineStatus = newStatus;
      this.dialogOnlineStatusVisible = true;
    },
    confirmOnlineStatusChange() {
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/tables/update-status',
        method: 'post',
        data: {
          id: this.tableInfo.id,
          online_status: this.statusForm.targetOnlineStatus
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('common.saveSuccess')
        });
        this.dialogOnlineStatusVisible = false;
        this.btnLoading = false;
        this.getTableDetail();
      }).catch(() => {
        this.btnLoading = false;
        // 如果失败,恢复原来的状态
        this.tableInfo.online_status = this.statusForm.targetOnlineStatus === 1 ? 0 : 1;
      });
    },
    cancelOnlineStatusChange() {
      this.dialogOnlineStatusVisible = false;
      // 取消时恢复原来的状态
      this.tableInfo.online_status = this.statusForm.targetOnlineStatus === 1 ? 0 : 1;
    },
    confirmStatusChange() {
      this.btnLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/tables/update-status',
        method: 'post',
        data: {
          id: this.tableInfo.id,
          status: this.statusForm.targetStatus
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('common.saveSuccess')
        });
        this.dialogStatusVisible = false;
        this.btnLoading = false;
        this.getTableDetail();
      }).catch(() => {
        this.btnLoading = false;
        // 如果失败,恢复原来的状态
        this.tableInfo.status = this.statusForm.targetStatus === 1 ? 0 : 1;
      });
    },
    cancelStatusChange() {
      this.dialogStatusVisible = false;
      // 取消时恢复原来的状态
      this.tableInfo.status = this.statusForm.targetStatus === 1 ? 0 : 1;
    },
    copyToClipboard(text) {
      if (!text) {
        this.$message.warning(this.$t('game.noCopyContent'));
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          this.$message.success(this.$t('game.copySuccess'));
        }).catch(() => {
          this.$message.error(this.$t('game.copyFailed'));
        });
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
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
    },
    startCountdown() {
      // Clear existing timer
      if (this.countdownTimer) {
        clearInterval(this.countdownTimer);
      }

      // Check if last round is in betting status
      if (!this.lastRound || this.lastRound.status !== 'betting') {
        this.countdown = 0;
        return;
      }

      // Use bet_countdown from server instead of calculating from bet_end_time
      const initialCountdown = Number(this.lastRound.bet_countdown);
      if (!Number.isFinite(initialCountdown) || initialCountdown <= 0) {
        this.countdown = 0;
        return;
      }
      this.countdown = initialCountdown;

      // Update every second
      this.countdownTimer = setInterval(() => {
        if (this.countdown > 0) {
          this.countdown--;
        } else {
          this.countdown = 0;
          if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
            this.countdownTimer = null;
          }
          // Auto stop betting when countdown reaches 0
          this.autoStopBetting();
        }
      }, 1000);
    },
    autoStopBetting() {
      if (!this.lastRound || this.lastRound.status !== 'betting') {
        return;
      }
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: '/api/admin/game/rounds/stop-betting',
        method: 'post',
        data: {
          id: this.lastRound.id
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.stopBettingSuccess')
        });
        this.getRounds();
      }).catch(error => {
        console.error('Auto stop betting failed:', error);
      });
    },
    formatBetOptionName(name) {
      const translationMap = {
        'big': 'game.big',
        'small': 'game.small',
        'odd': 'game.odd',
        'even': 'game.even'
      };
      if (translationMap[name]) {
        return this.$t(translationMap[name]);
      }
      return name;
    },
    getSortedBetOptions(options) {
      if (!options) return [];
      const order = {
        'meron': 1,
        'bdd': 2,
        'wala': 3
      };
      return [...options].sort((a, b) => {
        const aValue = a.betOption.bet_value;
        const bValue = b.betOption.bet_value;
        return (order[aValue] || 999) - (order[bValue] || 999);
      });
    },
    adjustOdds(round, option, direction) {
      const percent = this.oddsAdjustPercent === 0 ? this.customOddsPercent : this.oddsAdjustPercent;
      if (percent === 0 || isNaN(percent) || percent === null || percent === undefined) {
        this.$message.warning(this.$t('game.pleaseSetPercent') || 'Please set a valid percentage');
        return;
      }
      const currentOdds = parseFloat(option.odds);
      const adjustment = percent / 100 * direction;
      let newOdds = parseFloat((currentOdds + adjustment).toFixed(2));

      // Handle boundary overflow
      if (newOdds > 1) {
        newOdds = -(2 - newOdds);
      }
      if (newOdds <= -1) {
        newOdds = 2 + newOdds;
      }
      newOdds = parseFloat(newOdds.toFixed(2));

      // Update odds via API
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: `/api/admin/game/rounds/${round.id}/bet-options`,
        method: 'post',
        data: {
          updates: [{
            betOptionId: option.bet_option_id,
            odds: newOdds
          }]
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.oddsUpdateSuccess')
        });
        this.getRounds();
      }).catch(error => {
        this.$message.error(error.message || this.$t('common.error'));
      });
    },
    adjustOddsLeftRight(round, side) {
      const percent = this.oddsAdjustPercent === 0 ? this.customOddsPercent : this.oddsAdjustPercent;
      if (percent === 0 || isNaN(percent) || percent === null || percent === undefined) {
        this.$message.warning(this.$t('game.pleaseSetPercent') || 'Please set a valid percentage');
        return;
      }
      if (percent > 10) {
        this.$message.warning(this.$t('game.percentageExceedsLimit'));
        return;
      }
      const sortedOptions = this.getSortedBetOptions(round.roundBetOptions);
      const meronOption = sortedOptions.find(opt => opt.betOption.bet_value === 'meron');
      const walaOption = sortedOptions.find(opt => opt.betOption.bet_value === 'wala');
      if (!meronOption || !walaOption) {
        this.$message.warning('Cannot find meron or wala options');
        return;
      }
      const adjustment = percent / 100;
      let meronOdds = parseFloat(meronOption.odds);
      let walaOdds = parseFloat(walaOption.odds);
      if (side === 'left') {
        // Left button: increase meron, decrease wala
        meronOdds = parseFloat((meronOdds + adjustment).toFixed(2));
        walaOdds = parseFloat((walaOdds - adjustment).toFixed(2));
      } else {
        // Right button: increase wala, decrease meron
        walaOdds = parseFloat((walaOdds + adjustment).toFixed(2));
        meronOdds = parseFloat((meronOdds - adjustment).toFixed(2));
      }

      // Handle boundary overflow for meron
      if (meronOdds > 1) {
        meronOdds = -(2 - meronOdds);
      } else if (meronOdds <= -1) {
        meronOdds = 2 + meronOdds;
      }
      meronOdds = parseFloat(meronOdds.toFixed(2));

      // Handle boundary overflow for wala
      if (walaOdds > 1) {
        walaOdds = -(2 - walaOdds);
      } else if (walaOdds <= -1) {
        walaOdds = 2 + walaOdds;
      }
      walaOdds = parseFloat(walaOdds.toFixed(2));

      // Update odds via API
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_6__["default"])({
        url: `/api/admin/game/rounds/${round.id}/bet-options`,
        method: 'post',
        data: {
          updates: [{
            betOptionId: meronOption.bet_option_id,
            odds: meronOdds
          }, {
            betOptionId: walaOption.bet_option_id,
            odds: walaOdds
          }]
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.oddsUpdateSuccess')
        });
        this.getRounds();
      }).catch(error => {
        this.$message.error(error.message || this.$t('common.error'));
      });
    }
  }
});
