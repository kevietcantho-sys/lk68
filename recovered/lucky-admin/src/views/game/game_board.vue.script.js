__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");

/* harmony default export */ __webpack_exports__["default"] = ({
  name: "GameBoard",
  data() {
    return {
      tableId: null,
      tablesList: [],
      tableInfo: null,
      rounds: [],
      roundsLoading: false,
      countdown: 0,
      countdownTimer: null,
      realtimeStatsTimer: null,
      roundsRefreshTimer: null,
      realtimeBetStats: null
    };
  },
  computed: {
    lastRound() {
      if (this.rounds && this.rounds.length) {
        return this.rounds[0];
      }
      return null;
    },
    isSicbo() {
      return this.tableInfo && this.tableInfo.game_type_code === "sicbo";
    },
    isCockfight() {
      return this.tableInfo && this.tableInfo.game_type_code === "cockfight";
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
    countdownDisplay() {
      if (!this.lastRound || !['betting', 'running'].includes(this.lastRound.status)) {
        return "--:--";
      }
      const minutes = Math.floor(this.countdown / 60);
      const seconds = this.countdown % 60;
      return [String(minutes).padStart(2, '0'), String(seconds).padStart(2, '0')].join(':');
    },
    sicboPanel() {
      if (!this.isSicbo || !this.realtimeBetStats || !this.realtimeBetStats.sicboStats) {
        return null;
      }
      const stats = this.realtimeBetStats.sicboStats;
      const diff = Number(stats.bigSmallDifference) || 0;
      return {
        bigExceed: diff > 0 ? Math.abs(diff) : 0,
        smallExceed: diff < 0 ? Math.abs(diff) : 0
      };
    },
    cockfightPanel() {
      if (!this.isCockfight || !this.realtimeBetStats || !this.realtimeBetStats.cockfightStats) {
        return null;
      }
      const stats = this.realtimeBetStats.cockfightStats;
      const diff = Number(stats.meronWalaDifference) || 0;
      return {
        meronExceed: diff > 0 ? Math.abs(diff) : 0,
        walaExceed: diff < 0 ? Math.abs(diff) : 0
      };
    },
    differenceRows() {
      if (this.isSicbo && this.sicboPanel) {
        return [{
          key: "big",
          label: this.$t("game.big"),
          amount: this.diffWithBetPercent(this.sicboPanel.bigExceed),
          tone: "is-hot"
        }, {
          key: "small",
          label: this.$t("game.small"),
          amount: this.diffWithBetPercent(this.sicboPanel.smallExceed),
          tone: "is-cool"
        }];
      }
      if (this.isCockfight && this.cockfightPanel) {
        return [{
          key: "meron",
          label: this.$t("game.meron"),
          amount: this.diffWithBetPercent(this.cockfightPanel.meronExceed),
          tone: "is-hot"
        }, {
          key: "wala",
          label: this.$t("game.wala"),
          amount: this.diffWithBetPercent(this.cockfightPanel.walaExceed),
          tone: "is-cool"
        }];
      }
      return [];
    }
  },
  created() {
    const queryTableId = parseInt(this.$route.query.table_id, 10);
    if (queryTableId) {
      this.tableId = queryTableId;
    }
    this.getAllTables();
  },
  beforeDestroy() {
    this.resetCountdown();
    this.stopRealtimeStatsRefresh();
    this.stopRoundsPolling();
  },
  methods: {
    getAllTables() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
        url: "/api/admin/game/tables",
        method: "get",
        params: {
          page: 1,
          limit: 1000
        }
      }).then(response => {
        this.tablesList = response.data || [];
        if (this.tableId) {
          this.reloadBoard();
        } else if (this.tablesList.length > 0) {
          this.tableId = this.tablesList[0].id;
          if (!this.$route.query.table_id) {
            this.$router.replace({
              query: {
                table_id: this.tableId
              }
            });
          }
          this.reloadBoard();
        }
      });
    },
    handleTableChange() {
      if (this.tableId) {
        this.$router.replace({
          query: {
            table_id: this.tableId
          }
        });
      } else {
        this.$router.replace({
          query: {}
        });
      }
      this.resetBoardState();
      this.reloadBoard();
    },
    reloadBoard() {
      if (!this.tableId) {
        return;
      }
      this.getTableDetail();
      this.getRounds();
    },
    resetBoardState() {
      this.tableInfo = null;
      this.rounds = [];
      this.realtimeBetStats = null;
      this.resetCountdown();
      this.stopRealtimeStatsRefresh();
      this.stopRoundsPolling();
    },
    getTableDetail() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
        url: "/api/admin/game/tables/detail",
        method: "get",
        params: {
          id: this.tableId
        }
      }).then(response => {
        this.tableInfo = response.data || null;
      });
    },
    getRounds() {
      if (!this.tableId) {
        return;
      }
      this.roundsLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
        url: "/api/admin/game/rounds",
        method: "get",
        params: {
          tableId: this.tableId,
          page: 1,
          limit: 1
        }
      }).then(response => {
        this.rounds = response.data.data || [];
        this.roundsLoading = false;
        this.startCountdown();
        this.startRealtimeStatsRefresh();
        this.startRoundsPolling();
      }).catch(() => {
        this.roundsLoading = false;
      });
    },
    refreshRoundsSilently() {
      if (!this.tableId) {
        return;
      }
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
        url: "/api/admin/game/rounds",
        method: "get",
        params: {
          tableId: this.tableId,
          page: 1,
          limit: 1
        }
      }).then(response => {
        const latestRounds = response.data.data || [];
        const latestRound = latestRounds.length ? latestRounds[0] : null;
        const currentId = this.lastRound ? this.lastRound.id : null;
        if (!latestRound) {
          if (this.rounds.length) {
            this.rounds = [];
            this.realtimeBetStats = null;
            this.resetCountdown();
            this.stopRealtimeStatsRefresh();
          }
          return;
        }
        this.rounds = latestRounds;
        if (!currentId || latestRound.id !== currentId) {
          this.realtimeBetStats = null;
          this.startCountdown();
          this.startRealtimeStatsRefresh();
        }
      }).catch(() => {
        // Silent errors
      });
    },
    startRoundsPolling() {
      this.stopRoundsPolling();
      if (!this.tableId) {
        return;
      }
      this.roundsRefreshTimer = setInterval(() => {
        this.refreshRoundsSilently();
      }, 1000);
    },
    stopRoundsPolling() {
      if (this.roundsRefreshTimer) {
        clearInterval(this.roundsRefreshTimer);
        this.roundsRefreshTimer = null;
      }
    },
    loadRealtimeBetStats() {
      if (!this.lastRound) {
        this.realtimeBetStats = null;
        return;
      }
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_0__["default"])({
        url: "/api/admin/game/rounds/bet-stats",
        method: "get",
        params: {
          id: this.lastRound.id
        }
      }).then(response => {
        var _response$data;
        this.realtimeBetStats = response.data || null;
        const latestRound = (_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.round;
        if (latestRound) {
          this.rounds = [latestRound];
          this.startCountdown();
        }
      }).catch(() => {
        // ignore realtime errors
      });
    },
    startRealtimeStatsRefresh() {
      this.stopRealtimeStatsRefresh();
      if (!this.lastRound) {
        return;
      }
      this.loadRealtimeBetStats();
      this.realtimeStatsTimer = setInterval(() => {
        this.loadRealtimeBetStats();
      }, 1000);
    },
    stopRealtimeStatsRefresh() {
      if (this.realtimeStatsTimer) {
        clearInterval(this.realtimeStatsTimer);
        this.realtimeStatsTimer = null;
      }
    },
    startCountdown() {
      this.resetCountdown();
      if (!this.lastRound || this.lastRound.status !== "betting") {
        return;
      }
      // Use bet_countdown from server instead of calculating from bet_end_time
      const initialCountdown = Number(this.lastRound.bet_countdown);
      if (!Number.isFinite(initialCountdown) || initialCountdown <= 0) {
        this.countdown = 0;
        return;
      }
      this.countdown = initialCountdown;
      this.countdownTimer = setInterval(() => {
        if (this.countdown > 0) {
          this.countdown--;
        } else {
          this.countdown = 0;
          if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
            this.countdownTimer = null;
          }
        }
      }, 1000);
    },
    resetCountdown() {
      if (this.countdownTimer) {
        clearInterval(this.countdownTimer);
        this.countdownTimer = null;
      }
      this.countdown = 0;
    },
    diffWithBetPercent(amount) {
      const value = Number(amount);
      if (!Number.isFinite(value)) {
        return 0;
      }
      return value * ((100 - this.betDiffPercentValue) / 100);
    },
    statusText(status) {
      const map = {
        waiting: this.$t("game.waiting"),
        betting: this.$t("game.betting"),
        running: this.$t("game.running"),
        finished: this.$t("game.finished"),
        cancelled: this.$t("game.cancelled")
      };
      return map[status] || status || "--";
    }
  }
});
