__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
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
/* harmony import */ var _api_report__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/api/report */ "./src/api/report.js");
/* harmony import */ var echarts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! echarts */ "./node_modules/echarts/index.js");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! moment */ "./node_modules/moment/moment.js");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _filters__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/filters */ "./src/filters/index.js");
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");











/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'PlatformPnlReport',
  data() {
    return {
      chartDays: 7,
      chartData: {
        daily_data: []
      },
      filterDateRange: null,
      filterGameType: '',
      filterTableId: null,
      filterData: {
        daily_data: [],
        total_platform_profit: 0,
        game_type_code: null,
        game_type_name: '',
        table_id: null,
        table_name: ''
      },
      isFirstLoad: true,
      chart: null,
      gameTables: [],
      tableLoading: false,
      excelFields: {
        'Game Type': 'game_type_display',
        'Table Name': 'table_name',
        'Date': 'date',
        'Platform Profit': 'platform_profit'
      }
    };
  },
  created() {
    this.setChartRange(7);
    this.loadFilterData(); // 加载全部数据
    this.loadGameTables();
  },
  mounted() {
    this.initChart();
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.dispose();
    }
    window.removeEventListener('resize', this.handleResize);
  },
  computed: {
    filteredTables() {
      if (!this.filterGameType) {
        return this.gameTables;
      }
      return this.gameTables.filter(table => {
        const tableGameType = table.game_type_code || table.gameType && table.gameType.code;
        return tableGameType === this.filterGameType;
      });
    },
    displayGameType() {
      if (this.filterData.game_type_code) {
        return this.getGameTypeLabel(this.filterData.game_type_code);
      }
      if (this.filterData.game_type_name) {
        return this.filterData.game_type_name;
      }
      return '';
    },
    displayTableName() {
      return this.filterData.table_name || '-';
    },
    excelData() {
      return this.filterData.daily_data.map(item => ({
        ...item,
        game_type_display: this.displayGameType || '-',
        table_name: this.displayTableName
      }));
    }
  },
  methods: {
    getGameTypeLabel(code) {
      if (!code) {
        return '';
      }
      if (code === 'cockfight') {
        return `🐓 ${this.$t('game.cockfight')}`;
      }
      if (code === 'sicbo') {
        return `🎲 ${this.$t('game.sicbo')}`;
      }
      return code;
    },
    setChartRange(days) {
      this.chartDays = days;
      const end = moment__WEBPACK_IMPORTED_MODULE_8___default()().format('YYYY-MM-DD');
      const start = moment__WEBPACK_IMPORTED_MODULE_8___default()().subtract(days - 1, 'days').format('YYYY-MM-DD');
      this.loadChartData(start, end);
    },
    async loadChartData(startDate, endDate) {
      try {
        const {
          data
        } = await Object(_api_report__WEBPACK_IMPORTED_MODULE_6__["getPlatformPnlReport"])({
          start_date: startDate,
          end_date: endDate
        });
        this.chartData = data;
        this.updateChart(startDate, endDate);
      } catch (error) {
        console.error('Load chart data failed:', error);
      }
    },
    handleFilter() {
      this.isFirstLoad = false;
      this.loadFilterData();
    },
    async loadFilterData() {
      try {
        const params = {};
        if (this.filterDateRange && this.filterDateRange.length === 2) {
          params.start_date = this.filterDateRange[0];
          params.end_date = this.filterDateRange[1];
        }
        if (this.filterGameType) {
          params.game_type_code = this.filterGameType;
        }
        if (this.filterTableId) {
          params.table_id = this.filterTableId;
        }
        const {
          data
        } = await Object(_api_report__WEBPACK_IMPORTED_MODULE_6__["getPlatformPnlReport"])(params);
        this.filterData = data;
      } catch (error) {
        console.error('Load filter data failed:', error);
        this.$message.error(this.$t('dashboard.loadingError'));
      }
    },
    initChart() {
      if (this.$refs.chart) {
        this.chart = echarts__WEBPACK_IMPORTED_MODULE_7__["init"](this.$refs.chart);
      }
    },
    updateChart(startDate, endDate) {
      if (!this.chart) {
        return;
      }

      // Generate complete date sequence
      const allDates = [];
      const dataMap = {};

      // Map existing data
      this.chartData.daily_data.forEach(item => {
        dataMap[item.date] = item.platform_profit;
      });

      // Generate full dates and fill 0
      let current = moment__WEBPACK_IMPORTED_MODULE_8___default()(startDate);
      const end = moment__WEBPACK_IMPORTED_MODULE_8___default()(endDate);
      while (current.isSameOrBefore(end)) {
        const dateStr = current.format('YYYY-MM-DD');
        allDates.push(dateStr);
        if (!dataMap[dateStr]) {
          dataMap[dateStr] = 0;
        }
        current.add(1, 'day');
      }
      const profits = allDates.map(date => dataMap[date]);
      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
          },
          formatter: params => {
            const param = params[0];
            return `${param.axisValue}<br/>${param.marker}${param.seriesName}: ${Object(_filters__WEBPACK_IMPORTED_MODULE_9__["formatCurrencySymbol"])(param.value)}`;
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
          data: allDates,
          axisLabel: {
            rotate: 45,
            formatter: value => {
              return moment__WEBPACK_IMPORTED_MODULE_8___default()(value).format('MM-DD');
            }
          }
        },
        yAxis: {
          type: 'value',
          name: this.$t('report.amount')
        },
        series: [{
          name: this.$t('report.platformProfit'),
          type: 'line',
          smooth: true,
          data: profits,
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
      this.chart.setOption(option);
    },
    handleResize() {
      if (this.chart) {
        this.chart.resize();
      }
    },
    async loadGameTables() {
      this.tableLoading = true;
      try {
        const {
          data
        } = await Object(_utils_request__WEBPACK_IMPORTED_MODULE_10__["default"])({
          url: '/api/admin/game/tables',
          method: 'get',
          params: {}
        });
        this.gameTables = data || [];
      } catch (error) {
        console.error('Load game tables failed:', error);
      } finally {
        this.tableLoading = false;
      }
    },
    handleGameTypeChange() {
      if (!this.filterTableId) {
        return;
      }
      const match = this.filteredTables.find(table => table.id === this.filterTableId);
      if (!match) {
        this.filterTableId = null;
      }
    },
    exportData() {
      if (this.filterData.daily_data.length === 0) {
        this.$message.warning(this.$t('report.noDataToExport'));
        return;
      }
      this.$refs.excelExport.$el.click();
    }
  }
});
