__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "app-container result-adjustment-page"
  }, [_c("el-card", {
    staticClass: "box-card",
    attrs: {
      shadow: "never"
    }
  }, [_c("div", {
    staticClass: "card-header",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.resultAdjustment")))])]), _c("div", {
    staticClass: "filter-container"
  }, [_c("el-select", {
    staticClass: "filter-item",
    staticStyle: {
      width: "160px"
    },
    attrs: {
      placeholder: _vm.$t("game.selectGameTable"),
      size: "mini",
      loading: _vm.tablesLoading,
      filterable: "",
      disabled: _vm.tablesList.length === 0
    },
    on: {
      change: _vm.handleTableChange
    },
    model: {
      value: _vm.roundsQuery.tableId,
      callback: function ($$v) {
        _vm.$set(_vm.roundsQuery, "tableId", $$v);
      },
      expression: "roundsQuery.tableId"
    }
  }, _vm._l(_vm.tablesList, function (table) {
    var _table$gameType;
    return _c("el-option", {
      key: table.id,
      attrs: {
        label: `${table.name} (${((_table$gameType = table.gameType) === null || _table$gameType === void 0 ? void 0 : _table$gameType.name) || table.game_type_code || ""})`,
        value: table.id
      }
    });
  }), 1), _c("el-input", {
    staticClass: "filter-item",
    staticStyle: {
      width: "160px"
    },
    attrs: {
      placeholder: _vm.$t("game.roundNumber"),
      size: "mini",
      clearable: ""
    },
    nativeOn: {
      keyup: function ($event) {
        if (!$event.type.indexOf("key") && _vm._k($event.keyCode, "enter", 13, $event.key, "Enter")) return null;
        return _vm.handleRoundsFilter.apply(null, arguments);
      }
    },
    model: {
      value: _vm.roundsQuery.roundNumber,
      callback: function ($$v) {
        _vm.$set(_vm.roundsQuery, "roundNumber", $$v);
      },
      expression: "roundsQuery.roundNumber"
    }
  }), _c("el-date-picker", {
    staticClass: "filter-item",
    attrs: {
      type: "daterange",
      "unlink-panels": "",
      "range-separator": "-",
      "start-placeholder": _vm.$t("common.createdAt"),
      "end-placeholder": _vm.$t("common.createdAt"),
      size: "mini",
      "value-format": "yyyy-MM-dd HH:mm:ss",
      "default-time": ["00:00:00", "23:59:59"]
    },
    model: {
      value: _vm.roundsQuery.dateRange,
      callback: function ($$v) {
        _vm.$set(_vm.roundsQuery, "dateRange", $$v);
      },
      expression: "roundsQuery.dateRange"
    }
  }), _c("el-button", {
    staticClass: "filter-item",
    attrs: {
      size: "mini",
      type: "primary",
      icon: "el-icon-search"
    },
    on: {
      click: _vm.handleRoundsFilter
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.search")) + " ")])], 1), _c("el-table", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.roundsLoading,
      expression: "roundsLoading"
    }],
    attrs: {
      data: _vm.rounds,
      size: "mini",
      border: "",
      fit: "",
      "highlight-current-row": ""
    }
  }, [_c("el-table-column", {
    attrs: {
      label: _vm.$t("game.tableName"),
      width: "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.table ? scope.row.table.name : "-") + " "), _c("el-tag", {
          attrs: {
            size: "mini",
            type: "info"
          }
        }, [_vm._v(" " + _vm._s(_vm.formatGameType(scope.row.game_type_code)) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.roundNumber"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" #" + _vm._s(scope.row.round_number) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.status"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            type: _vm.statusTagType(scope.row.status),
            size: "mini"
          }
        }, [_vm._v(" " + _vm._s(_vm.formatStatus(scope.row.status)) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.gameResult"),
      "min-width": "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm.formatRoundResult(scope.row)) + " ")];
      }
    }])
  }), _vm.isAnySicbo ? _c("el-table-column", {
    attrs: {
      label: _vm.$t("gameControl.autoRecognitionResult"),
      "min-width": "200",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.game_type_code === "sicbo" ? _c("div", [scope.row.diceRecognitionLog ? _c("div", [_c("div", {
          staticClass: "recognition-log"
        }, [_c("div", [_vm._v(_vm._s(_vm.formatDiceLog(scope.row.diceRecognitionLog)))]), scope.row.diceRecognitionLog.img ? _c("div", {
          staticClass: "mt-1"
        }, [_c("el-image", {
          staticStyle: {
            width: "80px",
            height: "80px",
            cursor: "pointer"
          },
          attrs: {
            src: scope.row.diceRecognitionLog.img,
            "preview-src-list": [scope.row.diceRecognitionLog.img],
            fit: "cover"
          }
        })], 1) : _vm._e()])]) : _c("span", [_vm._v("-")])]) : _c("span", [_vm._v("-")])];
      }
    }], null, false, 1549078633)
  }) : _vm._e(), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.resultAdjustmentHistory"),
      "min-width": "180",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.roundResultAdjustment ? _c("div", [_c("el-tag", {
          attrs: {
            type: _vm.adjustmentStatusTag(scope.row.roundResultAdjustment.status),
            size: "mini"
          }
        }, [_vm._v(" " + _vm._s(_vm.formatResultChange(scope.row.game_type_code, scope.row.roundResultAdjustment.old_result, scope.row.roundResultAdjustment.new_result)) + " ")])], 1) : _c("span", [_vm._v("-")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.createdAt"),
      width: "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.created_at)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.operation"),
      width: "80",
      align: "center",
      fixed: "right"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-button", {
          attrs: {
            size: "mini",
            type: "primary",
            icon: "el-icon-edit",
            disabled: scope.row.status !== "finished"
          },
          on: {
            click: function ($event) {
              return _vm.openModifyResultDialog(scope.row);
            }
          }
        })];
      }
    }])
  })], 1), _c("div", {
    staticClass: "pagination-container"
  }, [_c("el-pagination", {
    attrs: {
      "current-page": _vm.roundsQuery.page,
      "page-sizes": [10, 20, 30, 50],
      "page-size": _vm.roundsQuery.limit,
      total: _vm.roundsTotal,
      background: "",
      layout: "prev, pager, next"
    },
    on: {
      "size-change": _vm.handleRoundsSizeChange,
      "current-change": _vm.handleRoundsCurrentChange
    }
  })], 1)], 1), _c("el-card", {
    staticClass: "box-card adjustment-history-card",
    attrs: {
      shadow: "never"
    }
  }, [_c("div", {
    staticClass: "card-header",
    attrs: {
      slot: "header"
    },
    slot: "header"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("game.resultAdjustmentHistory")))])]), _c("el-table", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.adjustmentsLoading,
      expression: "adjustmentsLoading"
    }],
    attrs: {
      data: _vm.adjustments,
      size: "mini",
      border: "",
      fit: "",
      "highlight-current-row": ""
    }
  }, [_c("el-table-column", {
    attrs: {
      label: _vm.$t("game.tableName"),
      width: "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.table_name || "-") + " "), _c("el-tag", {
          attrs: {
            size: "mini",
            type: "info"
          }
        }, [_vm._v(" " + _vm._s(_vm.formatGameType(scope.row.game_type_code)) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.roundId"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" #" + _vm._s(scope.row.round_number) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.oldResult"),
      "min-width": "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm.formatResultPayload(scope.row.game_type_code, scope.row.old_result)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.newResult"),
      "min-width": "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm.formatResultPayload(scope.row.game_type_code, scope.row.new_result)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.operator"),
      width: "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.admin_username || "-") + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.status"),
      width: "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_c("el-tag", {
          attrs: {
            type: _vm.adjustmentStatusTag(scope.row.status),
            size: "mini"
          }
        }, [_vm._v(" " + _vm._s(_vm.formatAdjustmentStatus(scope.row.status)) + " ")])];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.createdAt"),
      width: "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.created_at)) + " ")];
      }
    }])
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.processedAt"),
      width: "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("dateTimeFormat")(scope.row.processed_at)) + " ")];
      }
    }])
  })], 1), _c("div", {
    staticClass: "pagination-container"
  }, [_c("el-pagination", {
    attrs: {
      "current-page": _vm.adjustmentsQuery.page,
      "page-sizes": [10, 20, 30, 50],
      "page-size": _vm.adjustmentsQuery.limit,
      total: _vm.adjustmentsTotal,
      background: "",
      layout: "prev, pager, next"
    },
    on: {
      "size-change": _vm.handleAdjustmentSizeChange,
      "current-change": _vm.handleAdjustmentCurrentChange
    }
  })], 1)], 1), _vm.dialogResultVisible ? _c("el-dialog", {
    attrs: {
      title: `${_vm.$t("game.modifyResult")} - ${_vm.dialogTitle}`,
      visible: _vm.dialogResultVisible,
      width: "70%",
      "custom-class": "result-dialog",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogResultVisible = $event;
      },
      close: _vm.handleResultDialogClose
    }
  }, [_vm.currentGameType === "cockfight" ? _c("div", {
    staticClass: "py-6 md:py-4"
  }, [_c("div", {
    staticClass: "flex gap-6 justify-center px-2 md:flex-col md:gap-3"
  }, _vm._l(_vm.cockfightOptions, function (option) {
    return _c("div", {
      key: option.value,
      staticClass: "flex flex-col items-center justify-center gap-2 cursor-pointer rounded-xl transition-all duration-300 border-2 flex-1 py-8 md:py-6 md:max-w-full md:mx-auto",
      class: _vm.cockfightForm.winner === option.value ? option.activeClass : option.inactiveClass,
      on: {
        click: function ($event) {
          _vm.cockfightForm.winner = option.value;
        }
      }
    }, [_c("div", {
      staticClass: "text-6xl mb-2 md:text-4xl"
    }, [_vm._v(_vm._s(option.icon))]), _c("div", {
      staticClass: "text-2xl font-bold md:text-lg",
      class: option.textClass
    }, [_vm._v(_vm._s(option.label))])]);
  }), 0)]) : _vm.currentGameType === "sicbo" ? _c("div", {
    staticClass: "py-4 px-2"
  }, [_vm._l([1, 2, 3], function (dice) {
    return _c("div", {
      key: "dice-" + dice,
      staticClass: "mb-5"
    }, [_c("div", {
      staticClass: "text-gray-500 mb-2 md:text-sm"
    }, [_vm._v(" " + _vm._s(_vm.$t(`game.dice${dice}`)) + " ")]), _c("div", {
      staticClass: "grid grid-cols-6 gap-3 md:gap-2"
    }, _vm._l(6, function (n) {
      return _c("div", {
        key: `d${dice}-${n}`,
        staticClass: "aspect-square flex items-center justify-center cursor-pointer rounded-lg transition-all duration-300 border pb-2",
        class: _vm.getDiceValue(dice) === n ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-200" : "border-gray-300 bg-white text-gray-400 hover:border-red-300",
        on: {
          click: function ($event) {
            return _vm.setDiceValue(dice, n);
          }
        }
      }, [_c("span", {
        staticClass: "text-5xl leading-none md:text-3xl"
      }, [_vm._v(" " + _vm._s(_vm.diceIcons[n - 1]) + " ")])]);
    }), 0)]);
  }), _c("div", {
    staticClass: "flex items-center gap-8 p-5 bg-gray-50 rounded-lg md:flex-col md:items-start md:gap-4 md:p-4"
  }, [_c("div", {
    staticClass: "flex-1"
  }, [_c("div", {
    staticClass: "text-gray-500 text-sm mb-1 md:text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.totalPoints")) + ":")]), _c("div", {
    staticClass: "text-4xl font-bold text-blue-500 md:text-3xl"
  }, [_vm._v(_vm._s(_vm.sicboTotal))])]), _c("div", {
    staticClass: "flex-1"
  }, [_c("div", {
    staticClass: "text-gray-500 text-sm mb-1 md:text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.oddEven")) + ":")]), _c("div", {
    staticClass: "text-3xl font-bold text-green-500 md:text-2xl"
  }, [_vm._v(_vm._s(_vm.sicboTotal % 2 === 0 ? _vm.$t("game.even") : _vm.$t("game.odd")))])]), _c("div", {
    staticClass: "flex-1"
  }, [_c("div", {
    staticClass: "text-gray-500 text-sm mb-1 md:text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.bigSmall")) + ":")]), _c("div", {
    staticClass: "text-3xl font-bold text-orange-500 md:text-2xl"
  }, [_vm._v(_vm._s(_vm.sicboTotal >= 11 ? _vm.$t("game.big") : _vm.$t("game.small")))])])])], 2) : _c("div", {
    staticClass: "py-6 text-center text-gray-500"
  }, [_vm._v(" " + _vm._s(_vm.$t("game.selectGameType")) + " ")]), _c("div", {
    staticClass: "dialog-footer md:flex md:flex-col md:gap-2",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    staticClass: "md:w-full",
    attrs: {
      size: "mini"
    },
    on: {
      click: function ($event) {
        _vm.dialogResultVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    staticClass: "md:w-full",
    attrs: {
      size: "mini",
      type: "primary",
      loading: _vm.btnLoading
    },
    on: {
      click: _vm.submitModifiedResult
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.confirm")) + " ")])], 1)]) : _vm._e()], 1);
};
var staticRenderFns = [];
render._withStripped = true;
