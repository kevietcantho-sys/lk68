__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.error.cause.js */ "./node_modules/core-js/modules/es.error.cause.js");
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.filter.js */ "./node_modules/core-js/modules/es.iterator.filter.js");
/* harmony import */ var core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.iterator.find.js */ "./node_modules/core-js/modules/es.iterator.find.js");
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/es.iterator.for-each.js */ "./node_modules/core-js/modules/es.iterator.for-each.js");
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/es.iterator.map.js */ "./node_modules/core-js/modules/es.iterator.map.js");
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var core_js_modules_es_iterator_some_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.iterator.some.js */ "./node_modules/core-js/modules/es.iterator.some.js");
/* harmony import */ var core_js_modules_es_iterator_some_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_some_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _filters__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/filters */ "./src/filters/index.js");
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");
/* harmony import */ var _utils_auth__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/utils/auth */ "./src/utils/auth.js");
/* harmony import */ var _api_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/api/common */ "./src/api/common.js");
/* harmony import */ var _components_LiveTCPlayer_vue__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/components/LiveTCPlayer.vue */ "./src/components/LiveTCPlayer.vue");
/* harmony import */ var _components_UploadAws__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/components/UploadAws */ "./src/components/UploadAws/index.vue");
/* harmony import */ var _services_websocketService__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/services/websocketService */ "./src/services/websocketService.js");














/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'GameControlRoom',
  components: {
    LiveTCPlayer: _components_LiveTCPlayer_vue__WEBPACK_IMPORTED_MODULE_11__["default"],
    UploadAws: _components_UploadAws__WEBPACK_IMPORTED_MODULE_12__["default"]
  },
  filters: {
    formatCurrency: _filters__WEBPACK_IMPORTED_MODULE_7__["formatCurrency"],
    timeFormat(value) {
      if (!value) return '-';
      const date = new Date(value);
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    }
  },
  data() {
    return {
      tableId: null,
      tablesList: [],
      tableInfo: null,
      currentGame: null,
      // 'sicbo' or 'cockfight'
      currentRound: null,
      // current operating round
      rounds: [],
      roundsLoading: false,
      realtimeBetStats: null,
      tableControlSubscribedTableId: null,
      countdownTimer: null,
      countdown: 0,
      statusToggleLoading: false,
      openBettingLoading: false,
      pauseLoading: false,
      resumeLoading: false,
      stopBettingLoading: false,
      cancelLoading: false,
      stopBettingSoonLoading: false,
      createNewRoundLoading: false,
      increaseBettingTimeLoading: false,
      resultLoading: false,
      oddsAdjustPercent: 3,
      customOddsPercent: 10,
      dialogResultVisible: false,
      cockfightForm: {
        winner: ''
      },
      sicboForm: {
        dice1: 1,
        dice2: 1,
        dice3: 1
      },
      dialogBetListVisible: false,
      betUsers: null,
      dialogHistoryVisible: false,
      historyRounds: [],
      historyLoading: false,
      historyTotal: 0,
      resetPastResultLoading: false,
      historyQuery: {
        page: 1,
        limit: 6
      },
      settingsDialogVisible: false,
      tableSettingsForm: {
        minBet: '',
        maxBet: '',
        maxBetSingle: '',
        maxBetTable: '',
        sicboBigSmallMaxDiff: '',
        sicboOddEvenMaxDiff: ''
      },
      tableSettingsSaving: false,
      tableOddsForm: [],
      tableOddsSaving: false,
      oddsTriggerForm: {
        value: 5000
      },
      oddsTriggerSaving: false,
      autoAdjustOddsSaving: false,
      canChangeOddsTrigger: false,
      isAdmin: false,
      bigSmallDiffPercent: 0,
      bigSmallDiffSaving: false,
      autoRoundForm: {
        autoNewRound: 0,
        autoNewRoundInterval: 5,
        autoResultInterval: 5
      },
      autoRoundSettingsSaving: false,
      autoNewRoundCountdown: 0,
      autoNewRoundTimer: null,
      dialogHistoryStatsVisible: false,
      historyStatsLoading: false,
      historyStats: null,
      historyStatsRound: null,
      dialogHistoryVideoVisible: false,
      historyVideoForm: {
        roundId: null,
        roundNumber: '',
        videoUrl: '',
        uploading: false,
        uploadProgress: 0
      },
      historyVideoSaving: false,
      resultTargetRound: null,
      unsubscribers: [],
      diceRecognition: {
        isSubmitted: false,
        roundId: null,
        tableId: null,
        dice: [0, 0, 0],
        confidence: 0,
        countdown: 0,
        timer: null
      },
      dialogAnncContentVisible: false,
      anncContentForm: {
        anncImg: '',
        anncText: ''
      },
      anncContentSaving: false,
      anncImgList: [],
      anncImgListLoading: false
    };
  },
  created() {
    this.isAdmin = this.$store.state.user.username === 'admin';
    this.getAdminInfo();
    this.getAllTables();
    this.setupWebSocket();

    // MOCK: 骰子识别自动开奖 UI 调试数据
    // this.mockDiceRecognition();
  },
  beforeDestroy() {
    this.cleanupWebSocket();
    this.clearDiceRecognitionTimer();
    this.clearAutoNewRoundTimer();
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
    }
  },
  computed: {
    getMeronOdds() {
      if (!this.currentRound || !this.currentRound.roundBetOptions) {
        return '-';
      }
      const meronOption = this.currentRound.roundBetOptions.find(opt => opt.betOption && opt.betOption.bet_value === 'meron');
      return meronOption ? meronOption.odds : '-';
    },
    getBddOdds() {
      if (!this.currentRound || !this.currentRound.roundBetOptions) {
        return '-';
      }
      const bddOption = this.currentRound.roundBetOptions.find(opt => opt.betOption && opt.betOption.bet_value === 'bdd');
      return bddOption ? bddOption.odds : '-';
    },
    getWalaOdds() {
      if (!this.currentRound || !this.currentRound.roundBetOptions) {
        return '-';
      }
      const walaOption = this.currentRound.roundBetOptions.find(opt => opt.betOption && opt.betOption.bet_value === 'wala');
      return walaOption ? walaOption.odds : '-';
    },
    liveRoomInfo() {
      if (this.tableInfo && Array.isArray(this.tableInfo.liveRooms) && this.tableInfo.liveRooms.length > 0) {
        return this.tableInfo.liveRooms[0];
      }
      return null;
    },
    liveStreamUrl() {
      var _this$liveRoomInfo;
      return ((_this$liveRoomInfo = this.liveRoomInfo) === null || _this$liveRoomInfo === void 0 ? void 0 : _this$liveRoomInfo.pull_url) || '';
    },
    liveLicenseUrl() {
      var _this$liveRoomInfo2;
      return ((_this$liveRoomInfo2 = this.liveRoomInfo) === null || _this$liveRoomInfo2 === void 0 ? void 0 : _this$liveRoomInfo2.tc_live_license_url) || '';
    },
    sicboCountdownText() {
      if (!this.currentRound || this.currentRound.status !== 'betting') {
        return '';
      }
      const minutes = Math.floor(this.countdown / 60);
      const seconds = (this.countdown % 60).toString().padStart(2, '0');
      return `${minutes}:${seconds}`;
    },
    betDiffPercentValue() {
      var _this$tableInfo;
      const raw = Number((_this$tableInfo = this.tableInfo) === null || _this$tableInfo === void 0 ? void 0 : _this$tableInfo.bet_diff_percent);
      if (!Number.isFinite(raw) || raw <= 0) {
        return 0;
      }
      if (raw > 1000) {
        return 1000;
      }
      return raw;
    },
    resultGameType() {
      if (this.resultTargetRound && this.resultTargetRound.game_type_code) {
        return this.resultTargetRound.game_type_code;
      }
      if (this.tableInfo && this.tableInfo.game_type_code) {
        return this.tableInfo.game_type_code;
      }
      return null;
    },
    ws() {
      return _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].state;
    }
  },
  watch: {
    currentRound() {
      this.startCountdown();
    }
  },
  methods: {
    getAdminInfo() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: '/api/admin/info',
        method: 'get'
      }).then(response => {
        var _response$data;
        const user = (_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.user;
        this.canChangeOddsTrigger = !!(user && (user.username === 'admin' || user.allow_change_odds_trigger === 1));
      }).catch(() => {
        this.canChangeOddsTrigger = false;
      });
    },
    getAllTables() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: "/api/admin/game/tables",
        method: "get",
        params: {
          page: 1,
          limit: 1000
        }
      }).then(response => {
        this.tablesList = response.data || [];
        // Get tableId from query params or default to first table
        const queryTableId = parseInt(this.$route.query.table_id, 10);
        if (queryTableId) {
          this.tableId = queryTableId;
        } else if (this.tablesList.length > 0) {
          this.tableId = this.tablesList[0].id;
          // keep URL in sync when defaulting
          this.$router.replace({
            query: {
              table_id: this.tableId
            }
          });
        }
        if (this.tableId) {
          this.getTableDetail();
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
      // Unsubscribe from previous table
      this.unsubscribeTableControl();
      this.realtimeBetStats = null;
      this.settingsDialogVisible = false;
      // 清除自动创建新回合倒计时
      this.clearAutoNewRoundTimer();
      this.getTableDetail();
    },
    getTableDetail() {
      if (!this.tableId) {
        return;
      }
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: "/api/admin/game/tables/detail",
        method: "get",
        params: {
          id: this.tableId
        }
      }).then(response => {
        var _response$data2, _response$data3, _response$data4, _response$data5, _response$data6, _response$data7, _response$data8;
        this.tableInfo = response.data;
        const autoAdjust = Number(((_response$data2 = response.data) === null || _response$data2 === void 0 ? void 0 : _response$data2.auto_adjust_odds) || 0);
        if (this.tableInfo) {
          this.$set(this.tableInfo, 'auto_adjust_odds', Number.isFinite(autoAdjust) ? autoAdjust : 0);
        }
        // Set current game based on table's game type
        this.currentGame = ((_response$data3 = response.data) === null || _response$data3 === void 0 ? void 0 : _response$data3.game_type_code) || null;
        this.bigSmallDiffPercent = Number(((_response$data4 = response.data) === null || _response$data4 === void 0 ? void 0 : _response$data4.bet_diff_percent) || 0);
        const triggerValue = Number(((_response$data5 = response.data) === null || _response$data5 === void 0 ? void 0 : _response$data5.odds_trigger_diff) || 0);
        this.oddsTriggerForm.value = Number.isFinite(triggerValue) && triggerValue > 0 ? triggerValue : 5000;

        // 加载自动回合配置
        this.autoRoundForm.autoNewRound = Number(((_response$data6 = response.data) === null || _response$data6 === void 0 ? void 0 : _response$data6.auto_new_round) || 0);
        this.autoRoundForm.autoNewRoundInterval = Number(((_response$data7 = response.data) === null || _response$data7 === void 0 ? void 0 : _response$data7.auto_new_round_interval) || 5);
        this.autoRoundForm.autoResultInterval = Number(((_response$data8 = response.data) === null || _response$data8 === void 0 ? void 0 : _response$data8.auto_result_interval) || 5);
        this.prepareTableOddsForm(response.data);
        this.populateTableSettingsForm(response.data);
        // Load rounds for this table
        this.getRounds();
        this.subscribeTableControl();
      });
    },
    openSettingsDialog() {
      if (!this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      this.populateTableSettingsForm();
      this.settingsDialogVisible = true;
    },
    populateTableSettingsForm(table = this.tableInfo) {
      if (!table) {
        this.tableSettingsForm = {
          minBet: '',
          maxBet: '',
          maxBetSingle: '',
          maxBetTable: '',
          sicboBigSmallMaxDiff: '',
          sicboOddEvenMaxDiff: ''
        };
        return;
      }
      this.tableSettingsForm = {
        minBet: this.formatTableSettingValue(table.min_bet),
        maxBet: this.formatTableSettingValue(table.max_bet),
        maxBetSingle: this.formatTableSettingValue(table.max_bet_single),
        maxBetTable: this.formatTableSettingValue(table.max_bet_table),
        sicboBigSmallMaxDiff: this.formatTableSettingValue(table.sicbo_big_small_max_diff),
        sicboOddEvenMaxDiff: this.formatTableSettingValue(table.sicbo_odd_even_max_diff)
      };
    },
    formatTableSettingValue(value) {
      const numericValue = Number(value);
      if (!Number.isFinite(numericValue)) {
        return '';
      }
      const clamped = Math.max(Math.floor(numericValue), 0);
      return clamped.toString();
    },
    sanitizeTableSetting(field) {
      const currentValue = this.tableSettingsForm[field];
      const sanitized = (currentValue !== null && currentValue !== void 0 ? currentValue : '').toString().replace(/[^\d]/g, '');
      this.$set(this.tableSettingsForm, field, sanitized);
    },
    handleBigSmallDiffInput(value) {
      const rawValue = typeof value === 'number' || typeof value === 'string' ? value.toString() : value && value.target && value.target.value ? value.target.value : '';
      const sanitized = rawValue.replace(/[^0-9.]/g, '');
      const normalized = sanitized.split('.').slice(0, 2).join('.');
      this.bigSmallDiffPercent = normalized;
    },
    clampBigSmallDiffPercent() {
      let value = Number(this.bigSmallDiffPercent);
      if (!isFinite(value)) {
        value = 0;
      }
      if (value < 0) {
        value = 0;
      }
      this.bigSmallDiffPercent = value;
    },
    saveSicboBetDiffPercent() {
      if (!this.tableId) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      this.clampBigSmallDiffPercent();
      const value = Number(this.bigSmallDiffPercent);
      if (!isFinite(value)) {
        this.$message.warning(this.$t('common.invalidInput'));
        return;
      }
      const normalizedValue = Math.floor(value);
      if (this.bigSmallDiffSaving) {
        return;
      }
      this.bigSmallDiffSaving = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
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
        this.bigSmallDiffPercent = normalizedValue;
      }).catch(() => {
        // error handled globally
      }).finally(() => {
        this.bigSmallDiffSaving = false;
      });
    },
    saveAutoRoundSettings() {
      if (!this.tableId) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      if (this.autoRoundSettingsSaving) {
        return;
      }
      this.autoRoundSettingsSaving = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: '/api/admin/game/tables/update',
        method: 'post',
        data: {
          id: this.tableId,
          autoNewRound: this.autoRoundForm.autoNewRound,
          autoNewRoundInterval: this.autoRoundForm.autoNewRoundInterval,
          autoResultInterval: this.autoRoundForm.autoResultInterval
        }
      }).then(() => {
        this.$message.success(this.$t('common.saveSuccess'));
        if (this.tableInfo) {
          this.$set(this.tableInfo, 'auto_new_round', this.autoRoundForm.autoNewRound);
          this.$set(this.tableInfo, 'auto_new_round_interval', this.autoRoundForm.autoNewRoundInterval);
          this.$set(this.tableInfo, 'auto_result_interval', this.autoRoundForm.autoResultInterval);
        }
      }).catch(() => {
        // error handled globally
      }).finally(() => {
        this.autoRoundSettingsSaving = false;
      });
    },
    saveTableSettings() {
      if (!this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      const payload = {
        id: this.tableInfo.id,
        minBet: this.tableSettingsForm.minBet || '0',
        maxBet: this.tableSettingsForm.maxBet || '0',
        maxBetSingle: this.tableSettingsForm.maxBetSingle || '0',
        maxBetTable: this.tableSettingsForm.maxBetTable || '0'
      };
      if (this.tableInfo.game_type_code === 'sicbo') {
        payload.sicboBigSmallMaxDiff = this.tableSettingsForm.sicboBigSmallMaxDiff || '0';
        payload.sicboOddEvenMaxDiff = this.tableSettingsForm.sicboOddEvenMaxDiff || '0';
      }
      this.tableSettingsSaving = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: '/api/admin/game/tables/update',
        method: 'post',
        data: payload
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('common.saveSuccess')
        });
        this.getTableDetail();
      }).finally(() => {
        this.tableSettingsSaving = false;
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
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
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
      if (!this.tableInfo || !this.canChangeOddsTrigger) {
        return;
      }
      const triggerValue = Number(this.oddsTriggerForm.value);
      if (!Number.isFinite(triggerValue) || triggerValue <= 0) {
        this.$message.warning(this.$t('game.oddsTriggerDiffRequired'));
        return;
      }
      this.oddsTriggerSaving = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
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
      if (!this.canChangeOddsTrigger) {
        const revertValue = value === 1 ? 0 : 1;
        this.$set(this.tableInfo, 'auto_adjust_odds', revertValue);
        return;
      }
      const targetValue = Number(value);
      const previousValue = targetValue === 1 ? 0 : 1;
      this.autoAdjustOddsSaving = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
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
    getRounds() {
      if (!this.tableId) {
        return;
      }
      this.roundsLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: "/api/admin/game/rounds",
        method: "get",
        params: {
          tableId: this.tableId,
          page: 1,
          limit: 10
        }
      }).then(response => {
        this.rounds = response.data.data || [];
        this.roundsLoading = false;

        // Set currentRound from API response (fallback for WebSocket race condition)
        if (response.data.currentRound) {
          this.currentRound = response.data.currentRound;
        } else if (!this.currentRound) {
          var activeRound = this.rounds.find(function(r) { return r.status !== 'cancelled' && r.status !== 'finished'; });
          if (activeRound) {
            this.currentRound = activeRound;
          }
        }

        // Reset Dice Recognition
        this.diceRecognition = {
          roundId: null,
          tableId: null,
          dice: [0, 0, 0],
          confidence: 0,
          countdown: 0,
          timer: null
        };

        // Load initial stats and start WebSocket subscription
        // this.loadRealtimeBetStats();
        // this.subscribeTableControl();
      }).catch(() => {
        this.roundsLoading = false;
      });
    },
    formatCockfightResult(winner) {
      const map = {
        'meron': 'Meron',
        'wala': 'Wala',
        'bdd': 'BDD'
      };
      return map[winner] || winner;
    },
    handleCreateNewRound() {
      if (!this.tableId || !this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }

      // 如果正在倒计时，点击取消倒计时
      if (this.autoNewRoundCountdown > 0) {
        this.clearAutoNewRoundTimer();
        this.$message.info(this.$t('game.autoNewRoundCancelled'));
        return;
      }

      // 正常创建新回合
      this.createNewRoundLoading = true;
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
        type: 'admin_create_round',
        data: {
          tableId: this.tableId,
          gameTypeCode: this.tableInfo.game_type_code
        }
      });
    },
    startAutoNewRoundCountdown() {
      // 清除可能存在的旧定时器
      this.clearAutoNewRoundTimer();

      // 检查是否开启自动创建新回合
      if (!this.tableInfo || this.tableInfo.auto_new_round !== 1) {
        return;
      }

      // 设置倒计时秒数
      this.autoNewRoundCountdown = this.tableInfo.auto_new_round_interval || 5;

      // 启动倒计时
      this.autoNewRoundTimer = setInterval(() => {
        this.autoNewRoundCountdown--;
        if (this.autoNewRoundCountdown <= 0) {
          this.clearAutoNewRoundTimer();
          // 自动创建新回合
          this.createNewRoundLoading = true;
          _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
            type: 'admin_create_round',
            data: {
              tableId: this.tableId,
              gameTypeCode: this.tableInfo.game_type_code
            }
          });
        }
      }, 1000);
    },
    clearAutoNewRoundTimer() {
      if (this.autoNewRoundTimer) {
        clearInterval(this.autoNewRoundTimer);
        this.autoNewRoundTimer = null;
      }
      this.autoNewRoundCountdown = 0;
    },
    handleOpenBetting() {
      if (!this.tableId || !this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }

      // Check if there's a waiting round
      if (!this.currentRound) {
        this.$message.warning(this.$t('game.noActiveRound'));
        return;
      }

      // Set duration based on game type
      const duration = this.tableInfo.game_type_code === 'cockfight' ? 43200 : 20;
      this.openBettingLoading = true;
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
        type: 'admin_start_betting',
        data: {
          id: this.currentRound.id,
          duration: duration
        }
      });
    },
    handlePause() {
      if (!this.tableId || !this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }

      // Check if there's a betting round
      if (!this.currentRound) {
        this.$message.warning(this.$t('game.noActiveRound'));
        return;
      }

      // Only cockfight game supports pause
      if (this.tableInfo.game_type_code !== 'cockfight') {
        this.$message.warning('Only cockfight game supports pause');
        return;
      }
      this.pauseLoading = true;
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
        type: 'admin_pause_round',
        data: {
          id: this.currentRound.id
        }
      });
    },
    handleResume() {
      if (!this.tableId || !this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      if (!this.currentRound) {
        this.$message.warning(this.$t('game.noActiveRound'));
        return;
      }

      // Only cockfight game supports resume
      if (this.tableInfo.game_type_code !== 'cockfight') {
        this.$message.warning('Only cockfight game supports resume');
        return;
      }
      this.resumeLoading = true;
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
        type: 'admin_resume_round',
        data: {
          id: this.currentRound.id
        }
      });
    },
    handleStopBetting() {
      if (!this.tableId || !this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      if (!this.currentRound) {
        this.$message.warning(this.$t('game.noActiveRound'));
        return;
      }
      this.stopBettingLoading = true;
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
        type: 'admin_stop_betting',
        data: {
          id: this.currentRound.id
        }
      });
    },
    handleStopBettingSoon() {
      if (!this.tableId || !this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      if (!this.currentRound) {
        this.$message.warning(this.$t('game.noActiveRound'));
        return;
      }
      this.stopBettingSoonLoading = true;
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
        type: 'admin_stop_betting_soon',
        data: {
          id: this.currentRound.id
        }
      });
    },
    handleCancel() {
      if (!this.tableId || !this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      if (!this.currentRound) {
        this.$message.warning(this.$t('game.noActiveRound'));
        return;
      }
      this.$prompt(this.$t('game.cancelReason'), this.$t('game.cancelRoundTitle'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel')
        // inputPattern: /.+/,
        // inputErrorMessage: this.$t('game.cancelReason')
      }).then(({
        value
      }) => {
        this.cancelLoading = true;
        _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
          type: 'admin_cancel_round',
          data: {
            id: this.currentRound.id,
            reason: value || ''
          }
        });
      }).catch(() => {
        // User cancelled
      });
    },
    handleIncreaseBettingTime() {
      if (!this.tableId || !this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      if (!this.currentRound) {
        this.$message.warning(this.$t('game.noActiveRound'));
        return;
      }
      this.$prompt(this.$t('game.inputBettingDuration'), this.$t('game.increaseBettingTime'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel'),
        inputValue: '5'
      }).then(({
        value
      }) => {
        const duration = parseInt(value);
        if (!duration || duration <= 0) {
          this.$message.warning(this.$t('game.inputBettingDuration'));
          return;
        }
        this.increaseBettingTimeLoading = true;
        _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
          type: 'admin_extend_betting_time',
          data: {
            id: this.currentRound.id,
            duration: duration
          }
        });
      }).catch(() => {
        // User cancelled
      });
    },
    handleResult() {
      if (!this.tableId || !this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      if (!this.currentRound) {
        this.$message.warning(this.$t('game.noActiveRound'));
        return;
      }
      if (this.currentRound.game_type_code === 'cockfight') {
        this.cockfightForm.winner = '';
      } else if (this.currentRound.game_type_code === 'sicbo') {
        this.sicboForm.dice1 = 1;
        this.sicboForm.dice2 = 1;
        this.sicboForm.dice3 = 1;
      }
      this.dialogResultVisible = true;
    },
    setSicboResult() {
      const targetRound = this.resultTargetRound || this.currentRound;
      if (!targetRound) {
        return;
      }
      const dices = [Number(this.sicboForm.dice1) || 0, Number(this.sicboForm.dice2) || 0, Number(this.sicboForm.dice3) || 0];
      if (dices.some(dice => dice < 1 || dice > 6)) {
        this.$message.error(this.$t('game.resultDiceRequired'));
        return;
      }
      this.clearDiceRecognitionTimer();
      this.resultLoading = true;
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
        type: 'admin_set_sicbo_result',
        data: {
          roundId: targetRound.id,
          dice1: dices[0],
          dice2: dices[1],
          dice3: dices[2]
        }
      });
    },
    setCockfightResult() {
      const targetRound = this.resultTargetRound || this.currentRound;
      if (!targetRound) {
        return;
      }
      if (!this.cockfightForm.winner) {
        this.$message.error(this.$t('game.resultWinnerRequired'));
        return;
      }
      this.resultLoading = true;
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
        type: 'admin_set_cockfight_result',
        data: {
          roundId: targetRound.id,
          winner: this.cockfightForm.winner
        }
      });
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
    adjustOddsLeftRight(side) {
      if (!this.currentRound) {
        this.$message.warning(this.$t('game.noActiveRound'));
        return;
      }
      const percent = this.oddsAdjustPercent === 0 ? this.customOddsPercent : this.oddsAdjustPercent;
      if (percent === 0 || isNaN(percent) || percent === null || percent === undefined) {
        this.$message.warning(this.$t('game.pleaseSetPercent') || 'Please set a valid percentage');
        return;
      }
      if (percent > 10) {
        this.$message.warning(this.$t('game.percentageExceedsLimit'));
        return;
      }
      const sortedOptions = this.getSortedBetOptions(this.currentRound.roundBetOptions);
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
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
        type: 'admin_update_round_bet_options',
        data: {
          roundId: this.currentRound.id,
          updates: [{
            betOptionId: meronOption.bet_option_id,
            odds: meronOdds
          }, {
            betOptionId: walaOption.bet_option_id,
            odds: walaOdds
          }]
        }
      });
    },
    loadRealtimeBetStats() {
      if (!this.currentRound) {
        return;
      }
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: '/api/admin/game/rounds/bet-stats',
        method: 'get',
        params: {
          id: this.currentRound.id
        }
      }).then(response => {
        this.applyRealtimeBetStats(response.data);
      }).catch(() => {
        // Silently handle errors for realtime refresh
      });
    },
    applyRealtimeBetStats(stats) {
      if (!stats) {
        this.realtimeBetStats = null;
        return;
      }
      this.realtimeBetStats = stats;
      const round = stats.round;
      if (round && round.roundBetOptions && this.rounds && this.rounds.length > 0) {
        const listRound = this.rounds.find(r => r.id === round.id);
        if (listRound) {
          this.$set(listRound, 'roundBetOptions', round.roundBetOptions);
          if (this.currentRound && this.currentRound.id === round.id) {
            this.$set(this.currentRound, 'roundBetOptions', round.roundBetOptions);
          }
        }
      }
    },
    setupWebSocket() {
      const baseUrl = "wss://api-staging.lk68vip.com";
      if (!baseUrl) {
        return;
      }

      // Register message handlers
      const unsubAdminLoginSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_login_success', () => {
        this.subscribeTableControl();
        this.loadRealtimeBetStats();
      });
      const unsubSubscribed = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('subscribed', payload => {
        const {
          topic,
          subscriptionId,
          data
        } = payload;
        if (topic === 'table_control' && subscriptionId) {
          const subscribedTableId = this.extractTableIdFromSubscription(subscriptionId, data === null || data === void 0 ? void 0 : data.tableId);
          if (subscribedTableId) {
            this.tableControlSubscribedTableId = subscribedTableId;
            this.currentRound = data.currentRound;
          }
        }
      });
      const unsubUnsubscribed = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('unsubscribed', payload => {
        const {
          topic,
          subscriptionId
        } = payload;
        if (topic === 'table_control' && subscriptionId) {
          const unsubscribedTableId = this.extractTableIdFromSubscription(subscriptionId);
          if (!unsubscribedTableId || unsubscribedTableId === this.tableControlSubscribedTableId) {
            this.tableControlSubscribedTableId = null;
          }
        }
      });
      const unsubTableControlStats = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('table_control_bet_stats', payload => {
        this.handleTableControlStatsUpdate(payload.data);
      });
      const unsubError = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('error', payload => {
        const data = payload === null || payload === void 0 ? void 0 : payload.data;
        if ((data === null || data === void 0 ? void 0 : data.requestType) === 'admin_login' && data !== null && data !== void 0 && data.message) {
          this.$message.error(data.message);
        }
      });
      const unsubOpen = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('open', () => {
        _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].adminLogin();
      });
      const unsubDiceRecognition = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('dice_recognition_submitted', payload => {
        this.handleDiceRecognitionSubmitted(payload.data);
      });
      const unsubCreateRoundSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_create_round_success', payload => {
        this.$message.success(this.$t('game.createRoundSuccess'));
        this.createNewRoundLoading = false;
        this.currentRound = payload === null || payload === void 0 ? void 0 : payload.data;
        this.getRounds();
        // 创建新回合成功后，清除自动创建倒计时
        this.clearAutoNewRoundTimer();
      });
      const unsubStartBettingSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_start_betting_success', payload => {
        this.$message.success(this.$t('game.openBettingSuccess'));
        this.openBettingLoading = false;
        this.currentRound = payload === null || payload === void 0 ? void 0 : payload.data;
      });
      const unsubExtendBettingTimeSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_extend_betting_time_success', payload => {
        this.$message.success(this.$t('common.success'));
        this.increaseBettingTimeLoading = false;
        this.currentRound = payload === null || payload === void 0 ? void 0 : payload.data;
      });
      const unsubStopBettingSoonSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_stop_betting_soon_success', payload => {
        this.$message.success(this.$t('common.success'));
        this.stopBettingSoonLoading = false;
      });
      const unsubStopBettingSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_stop_betting_success', payload => {
        this.$message.success(this.$t('game.stopBettingSuccess'));
        this.stopBettingLoading = false;
        this.currentRound = payload === null || payload === void 0 ? void 0 : payload.data;
      });
      const unsubPauseRoundSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_pause_round_success', payload => {
        this.$message.success(this.$t('game.pauseSuccess'));
        this.pauseLoading = false;
        this.currentRound = payload === null || payload === void 0 ? void 0 : payload.data;
      });
      const unsubResumeRoundSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_resume_round_success', payload => {
        this.$message.success(this.$t('game.resumeSuccess'));
        this.resumeLoading = false;
        this.currentRound = payload === null || payload === void 0 ? void 0 : payload.data;
      });
      const unsubSetCockfightResultSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_set_cockfight_result_success', payload => {
        this.$message.success(this.$t('game.drawSuccess'));
        this.resultLoading = false;
        this.dialogResultVisible = false;
        this.resultTargetRound = null;
        this.currentRound = null;
        this.getRounds();
        if (this.dialogHistoryVisible) {
          this.loadHistory();
        }
      });
      const unsubSetSicboResultSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_set_sicbo_result_success', payload => {
        this.$message.success(this.$t('game.drawSuccess'));
        this.resultLoading = false;
        this.dialogResultVisible = false;
        this.resultTargetRound = null;
        this.currentRound = null;
        this.getRounds();
        if (this.dialogHistoryVisible) {
          this.loadHistory();
        }
        // 开奖成功后，如果开启了自动创建新回合，启动倒计时
        this.startAutoNewRoundCountdown();
      });
      const unsubCancelRoundSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_cancel_round_success', payload => {
        this.$message.success(this.$t('game.cancelSuccess'));
        this.cancelLoading = false;
        this.currentRound = null;
        this.getRounds();
      });
      const unsubUpdateRoundBetOptionsSuccess = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('admin_update_round_bet_options_success', payload => {
        this.currentRound = payload === null || payload === void 0 ? void 0 : payload.data;
      });
      const unsubOperationError = _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].on('error', payload => {
        const data = payload === null || payload === void 0 ? void 0 : payload.data;
        if (data !== null && data !== void 0 && data.requestType) {
          // Display error message
          if (data.message) {
            this.$message.error(data.message);
          }

          // Handle operation errors - reset loading states
          if (data.requestType === 'admin_create_round') {
            this.createNewRoundLoading = false;
          } else if (data.requestType === 'admin_start_betting') {
            this.openBettingLoading = false;
          } else if (data.requestType === 'admin_extend_betting_time') {
            this.increaseBettingTimeLoading = false;
          } else if (data.requestType === 'admin_stop_betting_soon') {
            this.stopBettingSoonLoading = false;
          } else if (data.requestType === 'admin_stop_betting') {
            this.stopBettingLoading = false;
          } else if (data.requestType === 'admin_pause_round') {
            this.pauseLoading = false;
          } else if (data.requestType === 'admin_resume_round') {
            this.resumeLoading = false;
          } else if (data.requestType === 'admin_set_cockfight_result') {
            this.resultLoading = false;
          } else if (data.requestType === 'admin_set_sicbo_result') {
            this.resultLoading = false;
          } else if (data.requestType === 'admin_cancel_round') {
            this.cancelLoading = false;
          }
        }
      });
      this.unsubscribers = [unsubAdminLoginSuccess, unsubSubscribed, unsubUnsubscribed, unsubTableControlStats, unsubError, unsubOpen, unsubDiceRecognition, unsubCreateRoundSuccess, unsubStartBettingSuccess, unsubExtendBettingTimeSuccess, unsubStopBettingSoonSuccess, unsubStopBettingSuccess, unsubPauseRoundSuccess, unsubResumeRoundSuccess, unsubSetCockfightResultSuccess, unsubSetSicboResultSuccess, unsubCancelRoundSuccess, unsubUpdateRoundBetOptionsSuccess, unsubOperationError];
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].connect(baseUrl);
    },
    cleanupWebSocket() {
      this.unsubscribeTableControl();
      this.unsubscribers.forEach(unsub => unsub());
      this.unsubscribers = [];
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].disconnect();
    },
    extractTableIdFromSubscription(subscriptionId, fallbackId) {
      const normalizedFallback = this.normalizeTableIdValue(fallbackId);
      if (!subscriptionId) {
        return normalizedFallback;
      }
      const parts = subscriptionId.split(':');
      if (parts.length === 2) {
        const numericId = parseInt(parts[1], 10);
        if (Number.isFinite(numericId)) {
          return numericId;
        }
      }
      return normalizedFallback;
    },
    normalizeTableIdValue(value) {
      if (typeof value === 'number' && Number.isFinite(value)) {
        return value;
      }
      if (typeof value === 'string') {
        const numeric = parseInt(value, 10);
        if (Number.isFinite(numeric)) {
          return numeric;
        }
      }
      return null;
    },
    handleTableControlStatsUpdate(payload) {
      if (!payload) {
        return;
      }
      const targetTableId = Number(payload.tableId);
      if (targetTableId && this.tableId && targetTableId !== this.tableId) {
        return;
      }
      if (payload.betStats) {
        this.applyRealtimeBetStats(payload.betStats);
      } else {
        this.realtimeBetStats = null;
      }
    },
    subscribeTableControl() {
      if (!this.ws.adminId || !this.tableId) {
        return;
      }
      if (this.tableControlSubscribedTableId === this.tableId) {
        return;
      }
      this.unsubscribeTableControl();
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].subscribe('table_control', {
        tableId: this.tableId
      });
    },
    unsubscribeTableControl() {
      if (this.tableControlSubscribedTableId) {
        _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].unsubscribe('table_control', {
          tableId: this.tableControlSubscribedTableId
        });
        this.tableControlSubscribedTableId = null;
      }
    },
    handleStatusToggle() {
      if (!this.tableInfo) {
        return;
      }
      this.statusToggleLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: '/api/admin/game/tables/update-status',
        method: 'post',
        data: {
          id: this.tableInfo.id,
          online_status: this.tableInfo.online_status === 1 ? 0 : 1
        }
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('common.saveSuccess')
        });
        this.getTableDetail();
      }).catch(() => {
        if (this.tableInfo) {
          this.$set(this.tableInfo, 'online_status', previousStatus);
        }
      }).finally(() => {
        this.statusToggleLoading = false;
      });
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

      // Check if currentRound is in betting status
      if (!this.currentRound || this.currentRound.status !== 'betting') {
        this.countdown = 0;
        return;
      }

      // Use bet_countdown from server instead of calculating from bet_end_time
      const initialCountdown = Number(this.currentRound.bet_countdown);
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
          this.handleStopBetting();
        }
      }, 1000);
    },
    handleViewBetList(round = null) {
      const targetRound = round || this.currentRound;
      if (!targetRound) {
        this.$message.warning(this.$t('game.noActiveRound'));
        return;
      }
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: '/api/admin/game/user-bets',
        method: 'get',
        params: {
          roundId: targetRound.id,
          page: 1,
          limit: 1000
        }
      }).then(response => {
        this.betUsers = {
          roundId: targetRound.id,
          roundNumber: targetRound.round_number,
          totalBets: response.data.total,
          users: response.data.data
        };
        this.dialogBetListVisible = true;
      });
    },
    formatBetOptionName(name) {
      const translationMap = {
        'big': 'game.big',
        'small': 'game.small',
        'odd': 'game.odd',
        'even': 'game.even',
        'meron': 'Meron',
        'wala': 'Wala',
        'bdd': 'BDD'
      };
      if (translationMap[name]) {
        return translationMap[name].startsWith('game.') ? this.$t(translationMap[name]) : translationMap[name];
      }
      return name;
    },
    handleViewHistory() {
      if (!this.tableId) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      this.dialogHistoryVisible = true;
      this.loadHistory();
    },
    loadHistory() {
      if (!this.tableId) {
        return;
      }
      this.historyLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: '/api/admin/game/rounds',
        method: 'get',
        params: {
          tableId: this.tableId,
          page: this.historyQuery.page,
          limit: this.historyQuery.limit
        }
      }).then(response => {
        this.historyRounds = response.data.data || [];
        this.historyTotal = response.data.total || 0;
      }).catch(() => {
        // error handled globally
      }).finally(() => {
        this.historyLoading = false;
      });
    },
    handleHistorySizeChange(val) {
      this.historyQuery.limit = val;
      this.loadHistory();
    },
    handleHistoryCurrentChange(val) {
      this.historyQuery.page = val;
      this.loadHistory();
    },
    handleResetPastResult() {
      if (!this.tableId) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      this.$confirm('This will reset the past result display to show all rounds from now on. Continue?', 'Warning', {
        confirmButtonText: 'Confirm',
        cancelButtonText: 'Cancel',
        type: 'warning'
      }).then(() => {
        this.resetPastResultLoading = true;
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
          url: '/api/admin/game/tables/reset-past-result',
          method: 'post',
          data: {
            id: this.tableId
          }
        }).then(() => {
          this.$message.success('Past result reset successfully');
          this.loadHistory();
        }).catch(() => {
          // error handled globally
        }).finally(() => {
          this.resetPastResultLoading = false;
        });
      }).catch(() => {
        // User cancelled
      });
    },
    handleHistorySecondaryAction(command, round) {
      switch (command) {
        case 'statistics':
          this.handleHistoryStats(round);
          break;
        case 'users':
          this.handleViewBetList(round);
          break;
        case 'uploadVideo':
          this.handleHistoryVideoDialog(round);
          break;
        case 'deleteRound':
          this.handleHistoryDeleteRound(round);
          break;
        default:
          break;
      }
    },
    handleHistoryStats(round) {
      if (!round) {
        return;
      }
      this.historyStatsRound = round;
      this.historyStatsLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: '/api/admin/game/rounds/bet-stats',
        method: 'get',
        params: {
          id: round.id
        }
      }).then(response => {
        this.historyStats = response.data;
        this.dialogHistoryStatsVisible = true;
      }).finally(() => {
        this.historyStatsLoading = false;
      });
    },
    handleHistoryVideoDialog(round) {
      if (!round) {
        return;
      }
      this.historyVideoForm = {
        roundId: round.id,
        roundNumber: round.round_number,
        videoUrl: round.video_url || '',
        uploading: false,
        uploadProgress: 0
      };
      if (this.$refs.historyVideoFileInput) {
        this.$refs.historyVideoFileInput.value = '';
      }
      this.dialogHistoryVideoVisible = true;
    },
    resetHistoryVideoDialog() {
      this.dialogHistoryVideoVisible = false;
      this.historyVideoForm = {
        roundId: null,
        roundNumber: '',
        videoUrl: '',
        uploading: false,
        uploadProgress: 0
      };
      if (this.$refs.historyVideoFileInput) {
        this.$refs.historyVideoFileInput.value = '';
      }
    },
    triggerHistoryVideoInput() {
      if (this.historyVideoForm.uploading) {
        return;
      }
      if (this.$refs.historyVideoFileInput) {
        this.$refs.historyVideoFileInput.click();
      }
    },
    async handleHistoryVideoFileChange(event) {
      const file = event.target.files[0];
      if (!file || !this.historyVideoForm.roundId) {
        return;
      }
      this.historyVideoForm.uploading = true;
      this.historyVideoForm.uploadProgress = 0;
      try {
        const ext = file.name && file.name.includes('.') ? file.name.split('.').pop() : 'mp4';
        const filename = `round-replays/${this.historyVideoForm.roundId}-${Date.now()}.${ext}`;
        const {
          data
        } = await Object(_api_common__WEBPACK_IMPORTED_MODULE_10__["getS3UploadUrl"])(filename, file.type || 'video/mp4');
        await this.uploadFileToS3(data.url, file, percent => {
          this.historyVideoForm.uploadProgress = percent;
        });
        const fileUrl = `${data.host}/${filename}`;
        this.historyVideoForm.videoUrl = fileUrl;
        this.$message.success(this.$t('game.videoUploadSuccess'));
      } catch (error) {
        console.error(error);
        this.$message.error(this.$t('common.error'));
      } finally {
        this.historyVideoForm.uploading = false;
        if (this.$refs.historyVideoFileInput) {
          this.$refs.historyVideoFileInput.value = '';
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
    async saveHistoryVideoUrl() {
      if (!this.historyVideoForm.videoUrl) {
        this.$message.error(this.$t('game.videoUrlRequired'));
        return;
      }
      this.historyVideoSaving = true;
      try {
        await Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
          url: '/api/admin/game/rounds/video-url',
          method: 'post',
          data: {
            id: this.historyVideoForm.roundId,
            videoUrl: this.historyVideoForm.videoUrl
          }
        });
        this.$message.success(this.$t('common.saveSuccess'));
        this.resetHistoryVideoDialog();
        this.loadHistory();
      } finally {
        this.historyVideoSaving = false;
      }
    },
    handleHistoryDeleteRound(round) {
      if (!round) {
        return;
      }
      this.$confirm(this.$t('game.confirmDeleteRound'), this.$t('common.warning'), {
        type: 'warning'
      }).then(() => {
        this.deleteRound(round);
      }).catch(() => {});
    },
    deleteRound(round) {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: '/api/admin/game/rounds/delete',
        method: 'post',
        data: {
          id: round.id
        }
      }).then(() => {
        this.$message.success(this.$t('game.deleteRoundSuccess'));
        this.loadHistory();
        this.getRounds();
      });
    },
    diffWithBetPercent(amount) {
      const value = Number(amount);
      if (!Number.isFinite(value)) {
        return 0;
      }
      return value * ((100 - this.betDiffPercentValue) / 100);
    },
    handleDiceRecognitionSubmitted(data) {
      if (!data || !data.roundId || !data.result) {
        return;
      }

      // Check if this is for the current table
      if (data.tableId && this.tableId && data.tableId !== this.tableId) {
        return;
      }

      // Check if this is for the current round
      if (this.currentRound && data.roundId !== this.currentRound.id) {
        return;
      }
      const {
        result
      } = data;
      const dice = result.dice || [1, 1, 1];
      const countdown = result.confirm_countdown || 5;
      const confidence = result.confidence || 0;

      // Clear existing recognition
      this.clearDiceRecognitionTimer();

      // Set new recognition data
      this.diceRecognition = {
        roundId: data.roundId,
        tableId: data.tableId,
        dice: dice,
        confidence: confidence,
        countdown: countdown,
        timer: null
      };

      // Start countdown timer
      this.startDiceRecognitionCountdown();
    },
    startDiceRecognitionCountdown() {
      if (this.diceRecognition.countdown <= 0) {
        this.acceptDiceRecognition();
        return;
      }
      this.diceRecognition.timer = setInterval(() => {
        this.diceRecognition.countdown--;
        if (this.diceRecognition.countdown <= 0) {
          this.clearDiceRecognitionTimer();
          this.acceptDiceRecognition();
        }
      }, 1000);
    },
    clearDiceRecognitionTimer() {
      if (this.diceRecognition.timer) {
        clearInterval(this.diceRecognition.timer);
        this.diceRecognition.timer = null;
      }
    },
    rejectDiceRecognition() {
      this.clearDiceRecognitionTimer();
      this.$message.info(this.$t('gameControl.diceRecognitionRejected'));
    },
    acceptDiceRecognition() {
      if (this.resultLoading) {
        return;
      }
      const {
        roundId,
        dice
      } = this.diceRecognition;
      const dices = this.diceRecognition.dice;
      if (!roundId || !dices || dices.length !== 3) {
        this.rejectDiceRecognition();
        return;
      }

      // Validate dice values
      if (dices.some(dice => dice < 1 || dice > 6)) {
        this.$message.error(this.$t('game.resultDiceRequired'));
        return;
      }
      this.clearDiceRecognitionTimer();
      this.resultLoading = true;
      _services_websocketService__WEBPACK_IMPORTED_MODULE_13__["default"].send({
        type: 'admin_set_sicbo_result',
        data: {
          roundId: roundId,
          dice1: dices[0],
          dice2: dices[1],
          dice3: dices[2]
        }
      });
    },
    // MOCK: 模拟骰子识别数据用于 UI 调试
    mockDiceRecognition() {
      setTimeout(() => {
        var _this$currentRound;
        this.handleDiceRecognitionSubmitted({
          roundId: (_this$currentRound = this.currentRound) === null || _this$currentRound === void 0 ? void 0 : _this$currentRound.id,
          tableId: this.tableId,
          result: {
            dice: [3, 5, 6],
            // 模拟骰子结果: 3, 5, 6 (总点数14, 大)
            confirm_countdown: 99,
            // 10秒倒计时
            confidence: 0.95 // 95% 置信度
          }
        });
      }, 1000); // 2秒后触发
    },
    handleAnncContent() {
      if (!this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      // 回显数据 - 将下划线命名转换
      this.anncContentForm = {
        anncImg: this.tableInfo.annc_img || '',
        anncText: this.tableInfo.annc_text || ''
      };
      this.dialogAnncContentVisible = true;
      // 加载历史公告图片列表
      this.loadAnncImgList();
    },
    loadAnncImgList() {
      this.anncImgListLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
        url: '/api/admin/game/tables/annc-img-text',
        method: 'get'
      }).then(response => {
        this.anncImgList = response.data || [];
      }).catch(() => {
        // error handled globally
      }).finally(() => {
        this.anncImgListLoading = false;
      });
    },
    selectAnncItem(item) {
      if (!item) {
        return;
      }
      this.anncContentForm.anncImg = item.annc_img || '';
      this.anncContentForm.anncText = item.annc_text || '';
    },
    resetAnncContentDialog() {
      this.dialogAnncContentVisible = false;
      this.anncContentForm = {
        anncImg: '',
        anncText: ''
      };
    },
    async saveAnncContent() {
      if (!this.tableInfo) {
        this.$message.warning(this.$t('game.selectGameTable'));
        return;
      }
      this.anncContentSaving = true;
      try {
        await Object(_utils_request__WEBPACK_IMPORTED_MODULE_8__["default"])({
          url: '/api/admin/game/tables/update',
          method: 'post',
          data: {
            id: this.tableInfo.id,
            anncImg: this.anncContentForm.anncImg || '',
            anncText: this.anncContentForm.anncText || ''
          }
        });
        this.$message.success(this.$t('common.saveSuccess'));
        // 更新本地 tableInfo
        if (this.tableInfo) {
          this.$set(this.tableInfo, 'annc_img', this.anncContentForm.anncImg);
          this.$set(this.tableInfo, 'annc_text', this.anncContentForm.anncText);
        }
        this.dialogAnncContentVisible = false;
      } catch (error) {
        // error handled globally
      } finally {
        this.anncContentSaving = false;
      }
    }
  }
});
