__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.for-each.js */ "./node_modules/core-js/modules/es.iterator.for-each.js");
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.map.js */ "./node_modules/core-js/modules/es.iterator.map.js");
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _api_dashboard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/api/dashboard */ "./src/api/dashboard.js");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! moment */ "./node_modules/moment/moment.js");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var echarts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! echarts */ "./node_modules/echarts/index.js");
/* harmony import */ var _filters__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/filters */ "./src/filters/index.js");







/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'Dashboard',
  data() {
    return {
      loading: false,
      lastUpdateTime: '',
      trendDays: 7,
      trendChart: null,
      onlineUserChart: null,
      onlineUserTrendDays: 1,
      onlineUserTrendData: [],
      dashboardData: {
        users: {
          today_new: 0,
          yesterday_new: 0,
          today_active: 0,
          yesterday_active: 0,
          today_betting: 0,
          yesterday_betting: 0,
          online_current: 0
        },
        profit: {
          today: 0,
          yesterday: 0
        },
        bets: {
          today_amount: 0,
          yesterday_amount: 0
        },
        deposits: {
          today_amount: 0,
          yesterday_amount: 0
        },
        withdraws: {
          today_amount: 0,
          yesterday_amount: 0
        },
        tables: []
      },
      autoRefreshTimer: null
    };
  },
  created() {
    this.loadData();
    this.loadTrendData();
    this.loadOnlineUserTrend();
  },
  mounted() {
    this.initTrendChart();
    this.initOnlineUserChart();
    // 监听窗口大小变化
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    if (this.autoRefreshTimer) {
      clearInterval(this.autoRefreshTimer);
    }
    if (this.trendChart) {
      this.trendChart.dispose();
    }
    if (this.onlineUserChart) {
      this.onlineUserChart.dispose();
    }
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    async loadData(silent = false) {
      if (!silent) {
        this.loading = true;
      }
      try {
        const {
          data
        } = await Object(_api_dashboard__WEBPACK_IMPORTED_MODULE_3__["getDashboardOverview"])();
        this.dashboardData = data;
        this.lastUpdateTime = moment__WEBPACK_IMPORTED_MODULE_4___default()().format('HH:mm:ss');
      } catch (error) {
        console.error('加载Dashboard数据失败:', error);
        this.$message.error(this.$t('dashboard.loadingError'));
      } finally {
        this.loading = false;
      }
    },
    async loadTrendData() {
      try {
        const {
          data
        } = await Object(_api_dashboard__WEBPACK_IMPORTED_MODULE_3__["getDashboardPnlTrend"])(this.trendDays);
        this.updateTrendChart(data);
      } catch (error) {
        console.error('加载盈亏趋势数据失败:', error);
      }
    },
    async loadOnlineUserTrend() {
      try {
        const {
          data
        } = await Object(_api_dashboard__WEBPACK_IMPORTED_MODULE_3__["getDashboardOnlineUserTrend"])({
          days: this.onlineUserTrendDays
        });
        this.onlineUserTrendData = data;
        this.updateOnlineUserChart();
      } catch (error) {
        console.error('加载在线用户趋势数据失败:', error);
      }
    },
    initTrendChart() {
      if (this.$refs.trendChart) {
        this.trendChart = echarts__WEBPACK_IMPORTED_MODULE_5__["init"](this.$refs.trendChart);
      }
    },
    initOnlineUserChart() {
      if (this.$refs.onlineUserChart) {
        this.onlineUserChart = echarts__WEBPACK_IMPORTED_MODULE_5__["init"](this.$refs.onlineUserChart);
        this.updateOnlineUserChart();
      }
    },
    updateTrendChart(data) {
      if (!this.trendChart) {
        return;
      }
      const dates = data.map(item => item.date);
      const betAmounts = data.map(item => item.bet_amount);
      const platformProfits = data.map(item => item.platform_profit);
      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            label: {
              backgroundColor: '#6a7985'
            }
          },
          formatter: params => {
            let result = `${params[0].axisValue}<br/>`;
            params.forEach(param => {
              const value = parseFloat(param.value).toFixed(2);
              result += `${param.marker} ${param.seriesName}: ${Object(_filters__WEBPACK_IMPORTED_MODULE_6__["formatCurrencySymbol"])(value)}<br/>`;
            });
            return result;
          }
        },
        legend: {
          data: [this.$t('dashboard.betAmount'), this.$t('dashboard.platformProfit')],
          top: 10
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: dates,
          axisLabel: {
            rotate: 45
          }
        },
        yAxis: {
          type: 'value',
          name: this.$t('dashboard.amount'),
          axisLabel: {
            formatter: '{value}'
          }
        },
        series: [{
          name: this.$t('dashboard.betAmount'),
          type: 'line',
          smooth: true,
          data: betAmounts,
          itemStyle: {
            color: '#409EFF'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [{
                offset: 0,
                color: 'rgba(64, 158, 255, 0.3)'
              }, {
                offset: 1,
                color: 'rgba(64, 158, 255, 0.05)'
              }]
            }
          }
        }, {
          name: this.$t('dashboard.platformProfit'),
          type: 'line',
          smooth: true,
          data: platformProfits,
          itemStyle: {
            color: '#67C23A'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [{
                offset: 0,
                color: 'rgba(103, 194, 58, 0.3)'
              }, {
                offset: 1,
                color: 'rgba(103, 194, 58, 0.05)'
              }]
            }
          }
        }]
      };
      this.trendChart.setOption(option);
    },
    updateOnlineUserChart() {
      if (!this.onlineUserChart) {
        return;
      }
      const categories = this.onlineUserTrendData.map(item => item.hour);
      const values = this.onlineUserTrendData.map(item => item.max_online_users);
      const option = {
        tooltip: {
          trigger: 'axis',
          formatter: params => {
            if (!params || !params.length) return '';
            const {
              axisValue,
              marker,
              value
            } = params[0];
            return `${axisValue}<br/>${marker} ${this.$t('dashboard.maxOnlineUsers')}: ${this.formatNumber(value)}`;
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: categories,
          axisLabel: {
            rotate: 45,
            formatter: val => val.slice(5)
          }
        },
        yAxis: {
          type: 'value',
          name: this.$t('dashboard.onlineUsers'),
          minInterval: 1,
          axisLabel: {
            formatter: val => this.formatNumber(val)
          }
        },
        series: [{
          name: this.$t('dashboard.maxOnlineUsers'),
          type: 'line',
          smooth: true,
          data: values,
          itemStyle: {
            color: '#36CFC9'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [{
                offset: 0,
                color: 'rgba(54, 207, 201, 0.35)'
              }, {
                offset: 1,
                color: 'rgba(54, 207, 201, 0.05)'
              }]
            }
          }
        }]
      };
      this.onlineUserChart.setOption(option);
    },
    handleResize() {
      if (this.trendChart) {
        this.trendChart.resize();
      }
      if (this.onlineUserChart) {
        this.onlineUserChart.resize();
      }
    },
    formatNumber(value) {
      if (!value && value !== 0) return '0';
      return value.toLocaleString();
    },
    getCompareClass(today, yesterday) {
      if (today > yesterday) return 'compare-up';
      if (today < yesterday) return 'compare-down';
      return 'compare-equal';
    },
    getCompareText(today, yesterday) {
      if (today === yesterday) return this.$t('dashboard.stable');
      const diff = today - yesterday;
      const percent = yesterday === 0 ? 100 : (diff / yesterday * 100).toFixed(1);
      if (diff > 0) {
        return `↑ ${Math.abs(percent)}%`;
      } else {
        return `↓ ${Math.abs(percent)}%`;
      }
    }
  }
});
