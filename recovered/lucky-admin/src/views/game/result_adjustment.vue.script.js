__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_reduce_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.reduce.js */ "./node_modules/core-js/modules/es.array.reduce.js");
/* harmony import */ var core_js_modules_es_array_reduce_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_reduce_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_reduce_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.reduce.js */ "./node_modules/core-js/modules/es.iterator.reduce.js");
/* harmony import */ var core_js_modules_es_iterator_reduce_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_reduce_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_iterator_some_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.iterator.some.js */ "./node_modules/core-js/modules/es.iterator.some.js");
/* harmony import */ var core_js_modules_es_iterator_some_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_some_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");





/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'ResultAdjustment',
  data() {
    return {
      tablesList: [],
      tablesLoading: false,
      rounds: [],
      roundsTotal: 0,
      roundsLoading: false,
      roundsQuery: {
        page: 1,
        limit: 5,
        tableId: '',
        roundNumber: '',
        dateRange: []
      },
      adjustments: [],
      adjustmentsTotal: 0,
      adjustmentsLoading: false,
      adjustmentsQuery: {
        page: 1,
        limit: 5
      },
      dialogResultVisible: false,
      currentRound: null,
      cockfightForm: {
        roundId: null,
        winner: ''
      },
      cockfightOptions: [{
        value: 'meron',
        label: 'MERON',
        icon: '🐓',
        activeClass: 'border-red-500 bg-red-50 shadow-lg shadow-red-200',
        inactiveClass: 'border-gray-300 bg-white hover:border-red-300',
        textClass: 'text-red-500'
      }, {
        value: 'bdd',
        label: 'BDD',
        icon: '🤝',
        activeClass: 'border-gray-500 bg-gray-50 shadow-lg shadow-gray-200',
        inactiveClass: 'border-gray-300 bg-white hover:border-gray-400',
        textClass: 'text-gray-500'
      }, {
        value: 'wala',
        label: 'WALA',
        icon: '🐓',
        activeClass: 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-200',
        inactiveClass: 'border-gray-300 bg-white hover:border-blue-300',
        textClass: 'text-blue-500'
      }],
      sicboForm: {
        roundId: null,
        dice1: 1,
        dice2: 1,
        dice3: 1
      },
      diceIcons: ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'],
      btnLoading: false
    };
  },
  computed: {
    currentGameType() {
      return this.currentRound ? this.currentRound.game_type_code : '';
    },
    dialogTitle() {
      if (!this.currentRound) {
        return '';
      }
      const tableName = this.currentRound.table ? this.currentRound.table.name : '';
      return `${tableName ? tableName + ' ' : ''}#${this.currentRound.round_number}`;
    },
    sicboTotal() {
      return Number(this.sicboForm.dice1 || 0) + Number(this.sicboForm.dice2 || 0) + Number(this.sicboForm.dice3 || 0);
    },
    isAnySicbo() {
      return this.rounds.some(round => round.game_type_code === 'sicbo');
    }
  },
  created() {
    this.fetchTables();
    this.fetchAdjustments();
  },
  methods: {
    async fetchTables() {
      this.tablesLoading = true;
      try {
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
          url: '/api/admin/game/tables',
          method: 'get'
        });
        this.tablesList = Array.isArray(response.data) ? response.data : [];
        if (!this.roundsQuery.tableId && this.tablesList.length) {
          this.roundsQuery.tableId = this.tablesList[0].id;
        }
        if (this.roundsQuery.tableId) {
          await this.fetchRounds();
        } else {
          this.rounds = [];
          this.roundsTotal = 0;
        }
      } catch (error) {
        // handled globally
      } finally {
        this.tablesLoading = false;
      }
    },
    buildRoundParams() {
      const params = {
        page: this.roundsQuery.page,
        limit: this.roundsQuery.limit
      };
      if (this.roundsQuery.tableId) {
        params.tableId = this.roundsQuery.tableId;
      }
      if (this.roundsQuery.roundNumber) {
        params.roundNumber = this.roundsQuery.roundNumber.trim();
      }
      if (this.roundsQuery.dateRange && this.roundsQuery.dateRange.length === 2) {
        params.start_date = this.roundsQuery.dateRange[0];
        params.end_date = this.roundsQuery.dateRange[1];
      }
      return params;
    },
    async fetchRounds() {
      if (!this.roundsQuery.tableId) {
        this.rounds = [];
        this.roundsTotal = 0;
        return;
      }
      this.roundsLoading = true;
      try {
        var _response$data, _response$data2;
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
          url: '/api/admin/game/rounds',
          method: 'get',
          params: this.buildRoundParams()
        });
        this.rounds = Array.isArray((_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.data) ? response.data.data : [];
        this.roundsTotal = Number((_response$data2 = response.data) === null || _response$data2 === void 0 ? void 0 : _response$data2.total) || 0;
      } catch (error) {
        // handled globally
      } finally {
        this.roundsLoading = false;
      }
    },
    handleRoundsFilter() {
      const hasTable = !!this.roundsQuery.tableId;
      if (!hasTable) {
        this.$message.warning(this.$t('game.selectGameTable'));
      } else {
        this.roundsQuery.page = 1;
        this.fetchRounds();
      }
      this.adjustmentsQuery.page = 1;
      this.fetchAdjustments();
    },
    handleTableChange() {
      this.roundsQuery.page = 1;
      this.roundsQuery.roundNumber = '';
      this.roundsQuery.dateRange = [];
      this.adjustmentsQuery.page = 1;
      this.fetchRounds();
      this.fetchAdjustments();
    },
    handleRoundsSizeChange(val) {
      this.roundsQuery.limit = val;
      this.roundsQuery.page = 1;
      this.fetchRounds();
    },
    handleRoundsCurrentChange(val) {
      this.roundsQuery.page = val;
      this.fetchRounds();
    },
    buildAdjustmentParams() {
      const params = {
        page: this.adjustmentsQuery.page,
        limit: this.adjustmentsQuery.limit
      };
      // if (this.roundsQuery.tableId) {
      //   params.tableId = this.roundsQuery.tableId;
      // }
      // if (this.roundsQuery.roundNumber) {
      //   params.roundNumber = this.roundsQuery.roundNumber.trim();
      // }
      // if (this.roundsQuery.dateRange && this.roundsQuery.dateRange.length === 2) {
      //   params.start_date = this.roundsQuery.dateRange[0];
      //   params.end_date = this.roundsQuery.dateRange[1];
      // }
      return params;
    },
    async fetchAdjustments() {
      this.adjustmentsLoading = true;
      try {
        var _response$data3, _response$data4;
        const response = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
          url: '/api/admin/game/result-adjustments',
          method: 'get',
          params: this.buildAdjustmentParams()
        });
        this.adjustments = Array.isArray((_response$data3 = response.data) === null || _response$data3 === void 0 ? void 0 : _response$data3.data) ? response.data.data : [];
        this.adjustmentsTotal = Number((_response$data4 = response.data) === null || _response$data4 === void 0 ? void 0 : _response$data4.total) || 0;
      } catch (error) {
        // handled globally
      } finally {
        this.adjustmentsLoading = false;
      }
    },
    handleAdjustmentSizeChange(val) {
      this.adjustmentsQuery.limit = val;
      this.adjustmentsQuery.page = 1;
      this.fetchAdjustments();
    },
    handleAdjustmentCurrentChange(val) {
      this.adjustmentsQuery.page = val;
      this.fetchAdjustments();
    },
    statusTagType(status) {
      const map = {
        waiting: 'info',
        betting: 'primary',
        running: 'warning',
        finished: 'success',
        cancelled: 'danger'
      };
      return map[status] || 'info';
    },
    formatStatus(status) {
      const map = {
        waiting: this.$t('game.waiting'),
        betting: this.$t('game.betting'),
        running: this.$t('game.running'),
        finished: this.$t('game.finished'),
        cancelled: this.$t('game.cancelled')
      };
      return map[status] || status;
    },
    formatGameType(code) {
      if (code === 'cockfight') {
        return this.$t('game.cockfight');
      }
      if (code === 'sicbo') {
        return this.$t('game.sicbo');
      }
      return code || '-';
    },
    extractRoundResult(round) {
      if (!round) {
        return null;
      }
      if (round.game_type_code === 'cockfight') {
        return round.cockfightResult || null;
      }
      if (round.game_type_code === 'sicbo') {
        return round.sicboResult || null;
      }
      return null;
    },
    formatRoundResult(round) {
      return this.formatResultPayload(round.game_type_code, this.extractRoundResult(round));
    },
    formatResultPayload(gameType, payload) {
      if (!payload) {
        return '-';
      }
      if (gameType === 'cockfight') {
        const winner = payload.winner;
        if (!winner) {
          return '-';
        }
        if (winner === 'meron') {
          return this.$t('game.meron');
        }
        if (winner === 'wala') {
          return this.$t('game.wala');
        }
        if (winner === 'bdd') {
          return this.$t('game.bdd');
        }
        return winner;
      }
      if (gameType === 'sicbo') {
        const dice = [payload.dice1, payload.dice2, payload.dice3].map(num => Number(num) || 0);
        if (dice.some(num => num < 1 || num > 6)) {
          return '-';
        }
        const total = dice.reduce((sum, num) => sum + num, 0);
        return `${dice.join(' / ')} (${total})`;
      }
      return '-';
    },
    adjustmentStatusTag(status) {
      const map = {
        pending: 'warning',
        completed: 'success'
      };
      return map[status] || 'info';
    },
    formatAdjustmentStatus(status) {
      const map = {
        pending: this.$t('game.resultAdjustmentPending'),
        completed: this.$t('game.resultAdjustmentCompleted')
      };
      return map[status] || status;
    },
    formatDiceLog(log) {
      if (!log) {
        return '-';
      }
      const dice1 = Number(log.dice1) || 0;
      const dice2 = Number(log.dice2) || 0;
      const dice3 = Number(log.dice3) || 0;
      if (dice1 < 1 || dice1 > 6 || dice2 < 1 || dice2 > 6 || dice3 < 1 || dice3 > 6) {
        return '-';
      }
      const total = dice1 + dice2 + dice3;
      return `${dice1} / ${dice2} / ${dice3} (${total})`;
    },
    formatResultChange(gameType, oldResult, newResult) {
      if (!oldResult || !newResult) {
        return '-';
      }
      const oldStr = this.formatResultPayload(gameType, oldResult);
      const newStr = this.formatResultPayload(gameType, newResult);
      return `${oldStr} → ${newStr}`;
    },
    openModifyResultDialog(round) {
      if (!round) {
        return;
      }
      this.currentRound = round;
      this.populateResultForms(round);
      this.dialogResultVisible = true;
    },
    populateResultForms(round) {
      const resultData = this.extractRoundResult(round) || {};
      if (round.game_type_code === 'cockfight') {
        this.cockfightForm = {
          roundId: round.id,
          winner: resultData.winner || ''
        };
      } else if (round.game_type_code === 'sicbo') {
        this.sicboForm = {
          roundId: round.id,
          dice1: Number(resultData.dice1) || 1,
          dice2: Number(resultData.dice2) || 1,
          dice3: Number(resultData.dice3) || 1
        };
      }
    },
    handleResultDialogClose() {
      this.currentRound = null;
      this.cockfightForm = {
        roundId: null,
        winner: ''
      };
      this.sicboForm = {
        roundId: null,
        dice1: 1,
        dice2: 1,
        dice3: 1
      };
    },
    setDiceValue(position, value) {
      if (position === 1) {
        this.sicboForm.dice1 = value;
      } else if (position === 2) {
        this.sicboForm.dice2 = value;
      } else {
        this.sicboForm.dice3 = value;
      }
    },
    getDiceValue(position) {
      if (position === 1) {
        return this.sicboForm.dice1;
      }
      if (position === 2) {
        return this.sicboForm.dice2;
      }
      return this.sicboForm.dice3;
    },
    submitModifiedResult() {
      if (!this.currentRound) {
        return;
      }
      const gameType = this.currentRound.game_type_code;
      const payload = {
        roundId: this.currentRound.id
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
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
        url: '/api/admin/game/rounds/modify-result',
        method: 'post',
        data: payload
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$t('game.modifyResultSuccess')
        });
        this.dialogResultVisible = false;
        this.fetchRounds();
        this.fetchAdjustments();
      }).finally(() => {
        this.btnLoading = false;
      });
    }
  }
});
