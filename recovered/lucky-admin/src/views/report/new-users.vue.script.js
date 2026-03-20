__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.for-each.js */ "./node_modules/core-js/modules/es.iterator.for-each.js");
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _api_report__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/api/report */ "./src/api/report.js");
/* harmony import */ var echarts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! echarts */ "./node_modules/echarts/index.js");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! moment */ "./node_modules/moment/moment.js");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_5__);






/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'NewUsersReport',
  data() {
    return {
      chartDays: 7,
      chartData: {
        daily_data: []
      },
      filterDateRange: null,
      filterData: {
        daily_data: [],
        total: 0
      },
      isFirstLoad: true,
      chart: null,
      excelFields: {
        'Date': 'date',
        'User Count': 'count'
      }
    };
  },
  created() {
    this.setChartRange(7);
    this.loadFilterData(); // 加载全部数据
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
  methods: {
    setChartRange(days) {
      this.chartDays = days;
      const end = moment__WEBPACK_IMPORTED_MODULE_5___default()().format('YYYY-MM-DD');
      const start = moment__WEBPACK_IMPORTED_MODULE_5___default()().subtract(days - 1, 'days').format('YYYY-MM-DD');
      this.loadChartData(start, end);
    },
    async loadChartData(startDate, endDate) {
      try {
        const {
          data
        } = await Object(_api_report__WEBPACK_IMPORTED_MODULE_3__["getNewUsersReport"])({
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
        const {
          data
        } = await Object(_api_report__WEBPACK_IMPORTED_MODULE_3__["getNewUsersReport"])(params);
        this.filterData = data;
      } catch (error) {
        console.error('Load filter data failed:', error);
        this.$message.error(this.$t('dashboard.loadingError'));
      }
    },
    initChart() {
      if (this.$refs.chart) {
        this.chart = echarts__WEBPACK_IMPORTED_MODULE_4__["init"](this.$refs.chart);
      }
    },
    updateChart(startDate, endDate) {
      if (!this.chart) {
        return;
      }

      // 生成完整的日期序列（前端构造，即使后端没有数据）
      const allDates = [];
      const dataMap = {};

      // 将已有数据放入map
      this.chartData.daily_data.forEach(item => {
        dataMap[item.date] = item.count;
      });

      // 生成完整日期并补0
      let current = moment__WEBPACK_IMPORTED_MODULE_5___default()(startDate);
      const end = moment__WEBPACK_IMPORTED_MODULE_5___default()(endDate);
      while (current.isSameOrBefore(end)) {
        const dateStr = current.format('YYYY-MM-DD');
        allDates.push(dateStr);
        if (!dataMap[dateStr]) {
          dataMap[dateStr] = 0;
        }
        current.add(1, 'day');
      }
      const counts = allDates.map(date => dataMap[date]);
      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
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
              return moment__WEBPACK_IMPORTED_MODULE_5___default()(value).format('MM-DD');
            }
          }
        },
        yAxis: {
          type: 'value',
          name: this.$t('report.userCount'),
          minInterval: 1
        },
        series: [{
          name: this.$t('report.newUsers'),
          type: 'line',
          smooth: true,
          data: counts,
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
        }]
      };
      this.chart.setOption(option);
    },
    handleResize() {
      if (this.chart) {
        this.chart.resize();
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
