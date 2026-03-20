__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm$realtimeBetStats, _vm$realtimeBetStats2, _vm$realtimeBetStats3, _vm$realtimeBetStats4, _vm$realtimeBetStats5, _vm$realtimeBetStats6, _vm$realtimeBetStats7, _vm$realtimeBetStats8, _vm$realtimeBetStats9, _vm$realtimeBetStats10, _vm$realtimeBetStats11, _vm$realtimeBetStats12, _vm$tableInfo$gameTyp, _vm$tableInfo$liveRoo, _vm$tableInfo$liveRoo2;
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "min-h-screen bg-gray-100"
  }, [_c("div", {
    staticClass: "max-w-md mx-auto absolute left-2 top-2"
  }, [_c("el-select", {
    staticStyle: {
      width: "180px"
    },
    attrs: {
      placeholder: _vm.$t("game.selectGameTable"),
      size: "medium"
    },
    on: {
      change: _vm.handleTableChange
    },
    model: {
      value: _vm.tableId,
      callback: function ($$v) {
        _vm.tableId = $$v;
      },
      expression: "tableId"
    }
  }, _vm._l(_vm.tablesList, function (table) {
    var _table$gameType;
    return _c("el-option", {
      key: table.id,
      attrs: {
        label: `${table.name} (${((_table$gameType = table.gameType) === null || _table$gameType === void 0 ? void 0 : _table$gameType.name) || ""})`,
        value: table.id
      }
    });
  }), 1)], 1), !_vm.tableId ? _c("div", {
    staticClass: "max-w-md mx-auto px-2 py-20 text-center"
  }, [_c("div", {
    staticClass: "text-gray-500 text-lg"
  }, [_vm._v(_vm._s(_vm.$t("game.selectTableToView")))])]) : _vm._e(), _vm.currentGame === "sicbo" ? _c("div", {
    staticClass: "max-w-md mx-auto px-2 py-2 space-y-2"
  }, [_c("div", {
    staticClass: "space-y-1 relative"
  }, [_c("div", {
    staticClass: "relative"
  }, [_c("live-t-c-player", {
    staticClass: "w-full",
    attrs: {
      "stream-url": _vm.liveStreamUrl,
      "tc-live-license-url": _vm.liveLicenseUrl
    }
  }), _vm.currentRound && _vm.currentRound.status === "betting" ? _c("div", {
    staticClass: "absolute top-3 right-3 bg-black bg-opacity-70 backdrop-blur-sm text-white border border-solid border-white font-semibold text-sm px-3 py-1 rounded-full"
  }, [_vm._v(" " + _vm._s(_vm.sicboCountdownText) + " ")]) : _vm._e(), _c("div", {
    staticClass: "absolute top-3 left-3 flex items-center gap-1 bg-black bg-opacity-70 backdrop-blur-sm text-white text-2xs rounded-full shadow-sm"
  }, [_c("span", {
    staticClass: "w-2.5 h-2.5 rounded-full",
    class: _vm.ws.isConnected ? "bg-green-500" : "bg-red-500"
  })]), _vm.currentRound ? _c("div", {
    staticClass: "absolute bottom-1 right-1 bg-black bg-opacity-50 backdrop-blur-sm text-white font-semibold text-2xs px-3 py-1 rounded-full"
  }, [_vm._v(" #" + _vm._s(_vm.currentRound.round_number) + " ")]) : _vm._e()], 1)]), _c("div", {
    staticClass: "grid grid-cols-3 gap-3"
  }, [_c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-1 px-0 rounded text-xs whitespace-pre-line",
    attrs: {
      disabled: _vm.increaseBettingTimeLoading || !_vm.currentRound || _vm.currentRound.status !== "betting"
    },
    on: {
      click: _vm.handleIncreaseBettingTime
    }
  }, [_vm.increaseBettingTimeLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.increaseBettingTime")) + " ")]), _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-1 px-0 rounded text-xs",
    attrs: {
      disabled: _vm.resultLoading || !_vm.currentRound || _vm.currentRound.status !== "running"
    },
    on: {
      click: _vm.handleResult
    }
  }, [_vm.resultLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.result")) + " ")]), _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-1 px-0 rounded text-xs",
    attrs: {
      disabled: _vm.createNewRoundLoading || _vm.tableInfo.status !== 1 && _vm.autoNewRoundCountdown === 0
    },
    on: {
      click: _vm.handleCreateNewRound
    }
  }, [_vm.createNewRoundLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm.autoNewRoundCountdown > 0 ? _c("span", [_vm._v(_vm._s(_vm.autoNewRoundCountdown) + "s")]) : _c("span", [_vm._v(_vm._s(_vm.$t("gameControl.createNewSession")))])])]), _c("div", {
    staticClass: "grid grid-cols-3 gap-2"
  }, [_c("button", {
    staticClass: "h-8 bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-1 px-0 rounded text-xs",
    attrs: {
      disabled: _vm.cancelLoading || !_vm.currentRound
    },
    on: {
      click: _vm.handleCancel
    }
  }, [_vm.cancelLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.cancelSession")) + " ")]), _c("button", {
    staticClass: "h-8 bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-1 px-0 rounded text-xs whitespace-pre-line",
    attrs: {
      disabled: _vm.stopBettingLoading || !_vm.currentRound || _vm.currentRound.status !== "betting"
    },
    on: {
      click: _vm.handleStopBetting
    }
  }, [_vm.stopBettingLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.stopBetting")) + " ")]), _c("button", {
    staticClass: "h-8 bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-1 px-0 rounded text-xs",
    attrs: {
      disabled: !_vm.tableInfo
    },
    on: {
      click: _vm.openSettingsDialog
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("gameControl.settings")) + " ")])]), _c("div", {
    staticClass: "flex items-center justify-start gap-1.5"
  }, [_vm._l(_vm.rounds.slice(0, 7), function (round, index) {
    var _round$sicboResult, _round$sicboResult2;
    return _c("div", {
      key: round.id,
      staticClass: "w-10 h-10 flex-none rounded-full text-white font-bold text-lg flex items-center justify-center",
      class: round !== null && round !== void 0 && (_round$sicboResult = round.sicboResult) !== null && _round$sicboResult !== void 0 && _round$sicboResult.is_small ? "bg-blue-600" : "bg-red-500"
    }, [_vm._v(" " + _vm._s((round === null || round === void 0 || (_round$sicboResult2 = round.sicboResult) === null || _round$sicboResult2 === void 0 ? void 0 : _round$sicboResult2.total_points) || "-") + " ")]);
  }), _c("button", {
    staticClass: "w-10 h-10 flex-none rounded-full bg-blue-200 flex items-center justify-center",
    on: {
      click: _vm.handleViewHistory
    }
  }, [_c("i", {
    staticClass: "el-icon-time text-2xl text-gray-600"
  })])], 2), _c("div", {
    staticClass: "grid grid-cols-2 gap-2"
  }, [_c("div", {
    staticClass: "bg-blue-100 rounded-xl py-2 px-4 border border-solid border-blue-400"
  }, [_c("div", {
    staticClass: "text-center"
  }, [_c("div", {
    staticClass: "text-red-500 text-4xl font-bold mb-2"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.tai")))]), _c("div", {
    staticClass: "text-black text-lg font-semibold mb-2"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.excess")))]), _c("div", {
    staticClass: "text-black text-4xl font-bold mb-2"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(_vm.diffWithBetPercent(((_vm$realtimeBetStats = _vm.realtimeBetStats) === null || _vm$realtimeBetStats === void 0 || (_vm$realtimeBetStats = _vm$realtimeBetStats.sicboStats) === null || _vm$realtimeBetStats === void 0 ? void 0 : _vm$realtimeBetStats.bigSmallDifference) > 0 ? Math.abs(_vm.realtimeBetStats.sicboStats.bigSmallDifference) : 0), 0)) + " ")]), _c("div", {
    staticClass: "bg-green-300 rounded-lg py-1 px-4 inline-flex items-center"
  }, [_c("i", {
    staticClass: "el-icon-wallet text-xl mr-2"
  }), _c("span", {
    staticClass: "text-black font-bold text-lg"
  }, [_vm._v(_vm._s(_vm._f("formatCurrency")(((_vm$realtimeBetStats2 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats2 === void 0 || (_vm$realtimeBetStats2 = _vm$realtimeBetStats2.sicboStats) === null || _vm$realtimeBetStats2 === void 0 ? void 0 : _vm$realtimeBetStats2.bigAmount) || 0, 0)))])])])]), _c("div", {
    staticClass: "bg-blue-100 rounded-xl py-2 px-4 border border-solid border-blue-400"
  }, [_c("div", {
    staticClass: "text-center"
  }, [_c("div", {
    staticClass: "text-blue-600 text-4xl font-bold mb-2"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.xiu")))]), _c("div", {
    staticClass: "text-black text-lg font-semibold mb-2"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.excess")))]), _c("div", {
    staticClass: "text-black text-4xl font-bold mb-2"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(_vm.diffWithBetPercent(((_vm$realtimeBetStats3 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats3 === void 0 || (_vm$realtimeBetStats3 = _vm$realtimeBetStats3.sicboStats) === null || _vm$realtimeBetStats3 === void 0 ? void 0 : _vm$realtimeBetStats3.bigSmallDifference) < 0 ? Math.abs(_vm.realtimeBetStats.sicboStats.bigSmallDifference) : 0), 0)) + " ")]), _c("div", {
    staticClass: "bg-green-300 rounded-lg py-1 px-4 inline-flex items-center"
  }, [_c("i", {
    staticClass: "el-icon-wallet text-xl mr-2"
  }), _c("span", {
    staticClass: "text-black font-bold text-lg"
  }, [_vm._v(_vm._s(_vm._f("formatCurrency")(((_vm$realtimeBetStats4 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats4 === void 0 || (_vm$realtimeBetStats4 = _vm$realtimeBetStats4.sicboStats) === null || _vm$realtimeBetStats4 === void 0 ? void 0 : _vm$realtimeBetStats4.smallAmount) || 0, 0)))])])])])]), _c("div", {
    staticClass: "relative bg-blue-100 rounded-xl py-2 px-4 border border-solid border-blue-400",
    class: {
      "animate-shake": _vm.diceRecognition.roundId
    },
    style: {
      opacity: _vm.diceRecognition.roundId ? 1 : 0.5
    }
  }, [_c("div", {
    staticClass: "absolute left-2 top-2 flex items-center gap-1.5"
  }, [_c("i", {
    staticClass: "el-icon-cpu text-base text-gray-500"
  }), _c("span", {
    staticClass: "text-2xs text-gray-500"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.autoRecognitionResult")))])]), _vm.diceRecognition.roundId && _vm.diceRecognition.countdown > 0 ? _c("div", {
    staticClass: "absolute right-3 top-3 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center animate-pulse-ring"
  }, [_c("span", {
    staticClass: "text-white font-bold text-lg"
  }, [_vm._v(_vm._s(_vm.diceRecognition.countdown))])]) : _vm._e(), _c("div", {
    staticClass: "flex justify-center items-center gap-4 mb-1"
  }, [_c("span", {
    staticClass: "text-4xl font-black"
  }, [_vm._v(_vm._s(_vm.diceRecognition.roundId ? _vm.diceRecognition.dice[0] : "-"))]), _c("span", {
    staticClass: "text-4xl font-black"
  }, [_vm._v(_vm._s(_vm.diceRecognition.roundId ? _vm.diceRecognition.dice[1] : "-"))]), _c("span", {
    staticClass: "text-4xl font-black"
  }, [_vm._v(_vm._s(_vm.diceRecognition.roundId ? _vm.diceRecognition.dice[2] : "-"))])]), _c("div", {
    staticClass: "flex justify-center gap-4 mb-2 text-center items-center"
  }, [_c("div", {}, [_c("div", {
    staticClass: "text-2xs text-gray-500"
  }, [_vm._v(_vm._s(_vm.$t("game.totalPoints")))]), _c("div", {
    staticClass: "text-lg font-bold",
    class: !_vm.diceRecognition.roundId ? "" : _vm.diceRecognition.dice[0] + _vm.diceRecognition.dice[1] + _vm.diceRecognition.dice[2] >= 11 ? "text-red-500" : "text-blue-600"
  }, [_vm._v(" " + _vm._s(!_vm.diceRecognition.roundId ? "-" : _vm.diceRecognition.dice[0] + _vm.diceRecognition.dice[1] + _vm.diceRecognition.dice[2]) + " ")])]), _c("div", {
    staticClass: "text-gray-300 text-2xl"
  }, [_vm._v("|")]), _c("div", {}, [_c("div", {
    staticClass: "text-2xs text-gray-500"
  }, [_vm._v(_vm._s(_vm.$t("game.bigSmall")))]), _c("div", {
    staticClass: "text-lg font-bold",
    class: !_vm.diceRecognition.roundId ? "" : _vm.diceRecognition.dice[0] + _vm.diceRecognition.dice[1] + _vm.diceRecognition.dice[2] >= 11 ? "text-red-500" : "text-blue-600"
  }, [_vm._v(" " + _vm._s(!_vm.diceRecognition.roundId ? "-" : _vm.diceRecognition.dice[0] + _vm.diceRecognition.dice[1] + _vm.diceRecognition.dice[2] >= 11 ? _vm.$t("game.big") : _vm.$t("game.small")) + " ")])]), _c("div", {
    staticClass: "text-gray-300 text-2xl"
  }, [_vm._v("|")]), _c("div", {}, [_c("div", {
    staticClass: "text-2xs text-gray-500"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.confidence")))]), _c("div", {
    staticClass: "text-lg font-bold text-green-600"
  }, [_vm._v(_vm._s(!_vm.diceRecognition.roundId ? "-" : (_vm.diceRecognition.confidence * 100).toFixed(0) + "%"))])])]), _c("div", {
    staticClass: "grid grid-cols-2 gap-4 px-8"
  }, [_c("button", {
    staticClass: "bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-3 rounded text-xs transition-colors",
    attrs: {
      disabled: !_vm.diceRecognition.roundId || _vm.resultLoading
    },
    on: {
      click: _vm.rejectDiceRecognition
    }
  }, [_c("i", {
    staticClass: "el-icon-close"
  }), _vm._v(" " + _vm._s(_vm.$t("gameControl.reject")) + " ")]), _c("button", {
    staticClass: "bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-3 rounded text-xs transition-colors",
    attrs: {
      disabled: !_vm.diceRecognition.roundId || _vm.resultLoading
    },
    on: {
      click: _vm.acceptDiceRecognition
    }
  }, [_vm.resultLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _c("i", {
    staticClass: "el-icon-check"
  }), _vm._v(" " + _vm._s(_vm.$t("gameControl.accept")) + " ")])])])]) : _vm._e(), _vm.currentGame === "cockfight" ? _c("div", {
    staticClass: "max-w-md mx-auto px-2 py-2 space-y-2"
  }, [_c("div", {
    staticClass: "relative space-y-1"
  }, [_c("live-t-c-player", {
    staticClass: "w-full",
    attrs: {
      "stream-url": _vm.liveStreamUrl,
      "tc-live-license-url": _vm.liveLicenseUrl
    }
  }), _c("div", {
    staticClass: "absolute top-3 left-3 flex items-center gap-1 bg-black bg-opacity-70 backdrop-blur-sm text-white text-2xs rounded-full shadow-sm"
  }, [_c("span", {
    staticClass: "w-2.5 h-2.5 rounded-full",
    class: _vm.ws.isConnected ? "bg-green-500" : "bg-red-500"
  })])], 1), _c("div", {
    staticClass: "grid grid-cols-3 gap-3"
  }, [_c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-1 px-2 rounded text-2xs",
    attrs: {
      disabled: _vm.statusToggleLoading
    },
    on: {
      click: _vm.handleStatusToggle
    }
  }, [_vm.statusToggleLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : [_c("span", {
    class: _vm.tableInfo && _vm.tableInfo.online_status === 1 ? "font-bold text-sm text-green-600" : ""
  }, [_vm._v(" " + _vm._s(_vm.$t("gameControl.on")) + " ")]), _c("span", {
    staticClass: "mx-1"
  }, [_vm._v("/")]), _c("span", {
    class: _vm.tableInfo && _vm.tableInfo.online_status === 0 ? "font-bold text-sm text-red-600" : ""
  }, [_vm._v(" " + _vm._s(_vm.$t("gameControl.off")) + " ")])]], 2), _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-1 px-2 rounded text-xs",
    attrs: {
      disabled: _vm.resultLoading || !_vm.currentRound || _vm.currentRound.status !== "running"
    },
    on: {
      click: _vm.handleResult
    }
  }, [_vm.resultLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.resultUpper")) + " ")]), _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-1 px-2 rounded text-xs",
    attrs: {
      disabled: _vm.createNewRoundLoading || _vm.tableInfo.status !== 1
    },
    on: {
      click: _vm.handleCreateNewRound
    }
  }, [_vm.createNewRoundLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.createNewTable")) + " ")])]), _c("div", {
    staticClass: "w-full border border-blue-900"
  }, [_c("div", {
    staticClass: "w-full flex items-center justify-between gap-2 mb-3"
  }, [_c("button", {
    staticClass: "w-16 h-16 bg-white border border-blue-900 rounded flex items-center justify-center",
    attrs: {
      disabled: !_vm.currentRound || _vm.currentRound.status !== "waiting" && _vm.currentRound.status !== "betting"
    },
    on: {
      click: function ($event) {
        return _vm.adjustOddsLeftRight("left");
      }
    }
  }, [_c("i", {
    staticClass: "el-icon-plus text-3xl text-blue-900"
  })]), _c("div", {
    staticClass: "w-full flex flex-col gap-2"
  }, [_c("div", {
    staticClass: "w-full flex gap-2"
  }, [_c("button", {
    staticClass: "flex-1 bg-blue-100 border border-blue-900 px-6 py-1.5 rounded text-sm font-semibold"
  }, [_vm._v(" " + _vm._s(_vm.getMeronOdds) + " ")]), _c("button", {
    staticClass: "flex-1 bg-blue-100 border border-blue-900 px-6 py-1.5 rounded text-sm font-semibold"
  }, [_vm._v(" " + _vm._s(_vm.getBddOdds) + " ")]), _c("button", {
    staticClass: "flex-1 bg-blue-100 border border-blue-900 px-6 py-1.5 rounded text-sm font-semibold"
  }, [_vm._v(" " + _vm._s(_vm.getWalaOdds) + " ")])]), _c("div", {
    staticClass: "w-full flex gap-2 justify-center items-center"
  }, [_c("button", {
    staticClass: "bg-blue-100 border border-blue-900 px-3 py-1 rounded text-xs font-semibold",
    class: {
      "bg-blue-900 text-white": _vm.oddsAdjustPercent === 3
    },
    on: {
      click: function ($event) {
        _vm.oddsAdjustPercent = 3;
      }
    }
  }, [_vm._v(" 3% ")]), _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 px-3 py-1 rounded text-xs font-semibold",
    class: {
      "bg-blue-900 text-white": _vm.oddsAdjustPercent === 5
    },
    on: {
      click: function ($event) {
        _vm.oddsAdjustPercent = 5;
      }
    }
  }, [_vm._v(" 5% ")]), _c("button", {
    staticClass: "w-16 bg-blue-100 border border-blue-900 py-1.5 rounded text-3xs font-semibold",
    class: {
      "bg-blue-900 text-white": _vm.oddsAdjustPercent === 0
    },
    on: {
      click: function ($event) {
        _vm.oddsAdjustPercent = 0;
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("gameControl.customize")) + " ")]), _c("div", {
    staticClass: "flex items-center bg-white border border-solid border-blue-900 overflow-hidden rounded"
  }, [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model.number",
      value: _vm.customOddsPercent,
      expression: "customOddsPercent",
      modifiers: {
        number: true
      }
    }],
    staticClass: "w-6 px-2 py-1 text-xs font-semibold border-0 outline-none",
    attrs: {
      min: -100,
      max: 100
    },
    domProps: {
      value: _vm.customOddsPercent
    },
    on: {
      input: function ($event) {
        if ($event.target.composing) return;
        _vm.customOddsPercent = _vm._n($event.target.value);
      },
      blur: function ($event) {
        return _vm.$forceUpdate();
      }
    }
  }), _c("span", {
    staticClass: "pr-2 text-xs font-semibold text-gray-600 border-l border-blue-900"
  }, [_vm._v("%")])])])]), _c("button", {
    staticClass: "w-16 h-16 bg-white border border-blue-900 rounded flex items-center justify-center",
    attrs: {
      disabled: !_vm.currentRound || _vm.currentRound.status !== "waiting" && _vm.currentRound.status !== "betting"
    },
    on: {
      click: function ($event) {
        return _vm.adjustOddsLeftRight("right");
      }
    }
  }, [_c("i", {
    staticClass: "el-icon-plus text-3xl text-blue-900"
  })])])]), _c("div", {
    staticClass: "grid grid-cols-3 gap-3"
  }, [!_vm.currentRound || !_vm.currentRound.is_paused ? _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-2 px-0 rounded text-xs",
    attrs: {
      disabled: _vm.pauseLoading || !_vm.currentRound || _vm.currentRound.status !== "betting"
    },
    on: {
      click: _vm.handlePause
    }
  }, [_vm.pauseLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.pauseBetting")) + " ")]) : _vm._e(), _vm.currentRound && _vm.currentRound.is_paused ? _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-2 px-0 rounded text-xs",
    attrs: {
      disabled: _vm.resumeLoading || !_vm.currentRound || _vm.currentRound.status !== "betting"
    },
    on: {
      click: _vm.handleResume
    }
  }, [_vm.resumeLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.resumeBetting")) + " ")]) : _vm._e(), _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-2 px-0 rounded text-xs",
    attrs: {
      disabled: _vm.openBettingLoading || !_vm.currentRound || _vm.currentRound.status !== "waiting"
    },
    on: {
      click: _vm.handleOpenBetting
    }
  }, [_vm.openBettingLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.openBetting")) + " ")]), _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-2 px-0 rounded text-xs",
    attrs: {
      disabled: _vm.stopBettingLoading || !_vm.currentRound || _vm.currentRound.status !== "betting"
    },
    on: {
      click: _vm.handleStopBetting
    }
  }, [_vm.stopBettingLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.stopBetting")) + " ")])]), _c("div", {
    staticClass: "grid grid-cols-3 gap-3"
  }, [_c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-2 px-0 rounded text-xs",
    attrs: {
      disabled: _vm.cancelLoading || !_vm.currentRound
    },
    on: {
      click: _vm.handleCancel
    }
  }, [_vm.cancelLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.cancel")) + " ")]), _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-2 px-0 rounded text-xs",
    attrs: {
      disabled: _vm.stopBettingSoonLoading || !_vm.currentRound || _vm.currentRound.status !== "betting"
    },
    on: {
      click: _vm.handleStopBettingSoon
    }
  }, [_vm.stopBettingSoonLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : _vm._e(), _vm._v(" " + _vm._s(_vm.$t("gameControl.stopBettingSoon")) + " ")]), _c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-2 px-0 rounded text-xs",
    attrs: {
      disabled: !_vm.tableInfo
    },
    on: {
      click: _vm.openSettingsDialog
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("gameControl.settings")) + " ")])]), _c("div", {
    staticClass: "bg-white border border-solid border-blue-900 rounded-lg overflow-hidden"
  }, [_c("div", {
    staticClass: "grid grid-cols-5 bg-blue-200 border-b-2 border-blue-900"
  }, [_c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-xs border-r border-blue-900"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.meron")))]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-xs border-r border-blue-900"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.wala")))]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-xs border-r border-blue-900"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.bdd")))]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-xs border-r border-blue-900"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.meronWin")))]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-xs"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.walaWin")))])]), _c("div", {
    staticClass: "grid grid-cols-5"
  }, [_c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-base border-r border-blue-900 text-teal-700"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(((_vm$realtimeBetStats5 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats5 === void 0 || (_vm$realtimeBetStats5 = _vm$realtimeBetStats5.cockfightStats) === null || _vm$realtimeBetStats5 === void 0 ? void 0 : _vm$realtimeBetStats5.meronAmount) || 0, 0)) + " ")]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-base border-r border-blue-900 text-teal-700"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(((_vm$realtimeBetStats6 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats6 === void 0 || (_vm$realtimeBetStats6 = _vm$realtimeBetStats6.cockfightStats) === null || _vm$realtimeBetStats6 === void 0 ? void 0 : _vm$realtimeBetStats6.walaAmount) || 0, 0)) + " ")]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-base border-r border-blue-900 text-teal-700"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(((_vm$realtimeBetStats7 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats7 === void 0 || (_vm$realtimeBetStats7 = _vm$realtimeBetStats7.cockfightStats) === null || _vm$realtimeBetStats7 === void 0 ? void 0 : _vm$realtimeBetStats7.bddAmount) || 0, 0)) + " ")]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-base border-r border-blue-900",
    class: ((_vm$realtimeBetStats8 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats8 === void 0 || (_vm$realtimeBetStats8 = _vm$realtimeBetStats8.cockfightCompanyPnL) === null || _vm$realtimeBetStats8 === void 0 ? void 0 : _vm$realtimeBetStats8.meron) >= 0 ? "text-green-600" : "text-red-600"
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(((_vm$realtimeBetStats9 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats9 === void 0 || (_vm$realtimeBetStats9 = _vm$realtimeBetStats9.cockfightCompanyPnL) === null || _vm$realtimeBetStats9 === void 0 ? void 0 : _vm$realtimeBetStats9.meron) || 0, 0)) + " ")]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-base",
    class: ((_vm$realtimeBetStats10 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats10 === void 0 || (_vm$realtimeBetStats10 = _vm$realtimeBetStats10.cockfightCompanyPnL) === null || _vm$realtimeBetStats10 === void 0 ? void 0 : _vm$realtimeBetStats10.wala) >= 0 ? "text-green-600" : "text-red-600"
  }, [_vm._v(" " + _vm._s(((_vm$realtimeBetStats11 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats11 === void 0 || (_vm$realtimeBetStats11 = _vm$realtimeBetStats11.cockfightCompanyPnL) === null || _vm$realtimeBetStats11 === void 0 ? void 0 : _vm$realtimeBetStats11.wala) > 0 ? "+" : "") + _vm._s(_vm._f("formatCurrency")(((_vm$realtimeBetStats12 = _vm.realtimeBetStats) === null || _vm$realtimeBetStats12 === void 0 || (_vm$realtimeBetStats12 = _vm$realtimeBetStats12.cockfightCompanyPnL) === null || _vm$realtimeBetStats12 === void 0 ? void 0 : _vm$realtimeBetStats12.wala) || 0, 0)) + " ")])])]), _c("div", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.roundsLoading,
      expression: "roundsLoading"
    }],
    staticClass: "bg-white border border-solid border-blue-900 rounded-lg overflow-hidden"
  }, [_c("div", {
    staticClass: "grid grid-cols-4 bg-blue-200 border-b border-blue-900"
  }, [_c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-xs border-r border-blue-900"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.stt")))]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-xs border-r border-blue-900"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.status")))]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-xs border-r border-blue-900"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.resultColumn")))]), _c("div", {
    staticClass: "py-2 px-2 text-center font-bold text-xs"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.uploadVideo")))])]), _vm.rounds.length === 0 ? _c("div", {
    staticClass: "py-8 text-center text-gray-500"
  }, [_vm._v(" " + _vm._s(_vm.$t("game.noActiveRound")) + " ")]) : _vm._e(), _vm._l(_vm.rounds, function (round, index) {
    return _c("div", {
      key: round.id,
      staticClass: "grid grid-cols-4",
      class: {
        "border-b border-blue-900": index < Math.min(_vm.rounds.length, 3) - 1
      }
    }, [_c("div", {
      staticClass: "py-3 px-2 text-center text-sm border-r border-blue-900"
    }, [_vm._v(_vm._s(round.round_number))]), _c("div", {
      staticClass: "py-3 px-2 text-center text-sm border-r border-blue-900"
    }, [round.status === "waiting" ? _c("span", {
      staticClass: "text-gray-500"
    }, [_vm._v(_vm._s(_vm.$t("game.waiting")))]) : round.status === "betting" ? _c("span", {
      staticClass: "text-blue-600"
    }, [_vm._v(_vm._s(_vm.$t("game.betting")))]) : round.status === "running" ? _c("span", {
      staticClass: "text-orange-500"
    }, [_vm._v(_vm._s(_vm.$t("game.running")))]) : round.status === "finished" ? _c("span", {
      staticClass: "text-green-600"
    }, [_vm._v(_vm._s(_vm.$t("game.finished")))]) : round.status === "cancelled" ? _c("span", {
      staticClass: "text-red-600"
    }, [_vm._v(_vm._s(_vm.$t("game.cancelled")))]) : _c("span", [_vm._v(_vm._s(round.status))])]), _c("div", {
      staticClass: "py-3 px-2 text-center text-sm border-r border-blue-900"
    }, [round.status === "finished" && round.cockfightResult ? _c("span", [_vm._v(" " + _vm._s(_vm.formatCockfightResult(round.cockfightResult.winner)) + " ")]) : round.status === "betting" || round.status === "running" ? _c("span", [_vm._v(" " + _vm._s(_vm.$t("gameControl.waiting")) + " ")]) : _c("span", [_vm._v("-")])]), _c("div", {
      staticClass: "py-3 px-2 text-center text-sm"
    }, [round.video_url ? _c("span", [_c("i", {
      staticClass: "el-icon-video-camera text-green-600"
    })]) : _c("span", [_vm._v("-")])])]);
  })], 2)]) : _vm._e(), _vm.settingsDialogVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("gameControl.settings"),
      visible: _vm.settingsDialogVisible,
      width: "96%",
      "close-on-click-modal": false,
      "custom-class": "settings-dialog"
    },
    on: {
      "update:visible": function ($event) {
        _vm.settingsDialogVisible = $event;
      }
    }
  }, [_vm.tableInfo ? _c("div", {
    staticClass: "space-y-2",
    staticStyle: {
      "max-height": "80vh",
      overflow: "auto"
    }
  }, [_c("div", {
    staticClass: "flex flex-col gap-2 bg-gray-100 p-2 rounded"
  }, [_c("div", {
    staticClass: "flex items-center justify-between gap-2"
  }, [_c("div", {
    staticClass: "text-base font-semibold text-gray-800"
  }, [_vm._v(" " + _vm._s(_vm.tableInfo.name) + " "), _c("span", {
    staticClass: "text-xs font-normal text-gray-500"
  }, [_vm._v(" (" + _vm._s(((_vm$tableInfo$gameTyp = _vm.tableInfo.gameType) === null || _vm$tableInfo$gameTyp === void 0 ? void 0 : _vm$tableInfo$gameTyp.name) || _vm.tableInfo.game_type_code || "-") + ") ")])]), _c("div", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.statusToggleLoading,
      expression: "statusToggleLoading"
    }],
    staticClass: "flex items-center gap-1"
  }, [_c("button", {
    staticClass: "bg-blue-100 border border-blue-900 text-blue-900 font-semibold py-1 px-2 rounded text-2xs",
    attrs: {
      disabled: _vm.statusToggleLoading
    },
    on: {
      click: _vm.handleStatusToggle
    }
  }, [_vm.statusToggleLoading ? _c("i", {
    staticClass: "el-icon-loading"
  }) : [_c("span", {
    class: _vm.tableInfo && _vm.tableInfo.online_status === 1 ? "font-bold text-xs text-green-600" : ""
  }, [_vm._v(" " + _vm._s(_vm.$t("gameControl.on")) + " ")]), _c("span", {
    staticClass: "mx-1"
  }, [_vm._v("/")]), _c("span", {
    class: _vm.tableInfo && _vm.tableInfo.online_status === 0 ? "font-bold text-xs text-red-600" : ""
  }, [_vm._v(" " + _vm._s(_vm.$t("gameControl.off")) + " ")])]], 2)]), _c("div", {
    staticClass: "flex-1"
  }), _c("button", {
    staticClass: "w-7 h-7 flex-none rounded-full bg-blue-200 flex items-center justify-center",
    on: {
      click: _vm.handleAnncContent
    }
  }, [_c("i", {
    staticClass: "el-icon-notebook-2 text-lg text-gray-600"
  })]), _c("button", {
    staticClass: "w-7 h-7 flex-none rounded-full bg-blue-200 flex items-center justify-center",
    on: {
      click: _vm.handleViewHistory
    }
  }, [_c("i", {
    staticClass: "el-icon-time text-lg text-gray-600"
  })])]), _vm.tableInfo && _vm.isAdmin ? _c("div", {
    staticClass: "flex items-center justify-between gap-2"
  }, [_c("div", {
    staticClass: "flex flex-col gap-1"
  }, [_c("div", {
    staticClass: "text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.pushUrl")))]), _c("div", {
    staticClass: "text-xs",
    staticStyle: {
      display: "flex",
      "align-items": "center",
      gap: "10px"
    }
  }, [_c("span", {
    staticStyle: {
      "max-width": "120px",
      overflow: "hidden",
      "text-overflow": "ellipsis",
      "white-space": "nowrap"
    }
  }, [_vm._v(_vm._s(_vm.tableInfo.liveRooms && ((_vm$tableInfo$liveRoo = _vm.tableInfo.liveRooms[0]) === null || _vm$tableInfo$liveRoo === void 0 ? void 0 : _vm$tableInfo$liveRoo.push_url)))]), _c("i", {
    staticClass: "el-icon-copy-document",
    staticStyle: {
      cursor: "pointer",
      "font-size": "16px",
      color: "#409EFF"
    },
    on: {
      click: function ($event) {
        var _vm$tableInfo;
        return _vm.copyToClipboard(((_vm$tableInfo = _vm.tableInfo) === null || _vm$tableInfo === void 0 || (_vm$tableInfo = _vm$tableInfo.liveRooms[0]) === null || _vm$tableInfo === void 0 ? void 0 : _vm$tableInfo.push_url) || "");
      }
    }
  })])]), _c("div", {
    staticClass: "flex flex-col gap-1"
  }, [_c("div", {
    staticClass: "text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.pullUrl")))]), _c("div", {
    staticClass: "text-xs",
    staticStyle: {
      display: "flex",
      "align-items": "center",
      gap: "10px"
    }
  }, [_c("span", {
    staticStyle: {
      "max-width": "120px",
      overflow: "hidden",
      "text-overflow": "ellipsis",
      "white-space": "nowrap"
    }
  }, [_vm._v(_vm._s(_vm.tableInfo.liveRooms && ((_vm$tableInfo$liveRoo2 = _vm.tableInfo.liveRooms[0]) === null || _vm$tableInfo$liveRoo2 === void 0 ? void 0 : _vm$tableInfo$liveRoo2.pull_url)))]), _c("i", {
    staticClass: "el-icon-copy-document",
    staticStyle: {
      cursor: "pointer",
      "font-size": "16px",
      color: "#409EFF"
    },
    on: {
      click: function ($event) {
        var _vm$tableInfo2;
        return _vm.copyToClipboard(((_vm$tableInfo2 = _vm.tableInfo) === null || _vm$tableInfo2 === void 0 || (_vm$tableInfo2 = _vm$tableInfo2.liveRooms[0]) === null || _vm$tableInfo2 === void 0 ? void 0 : _vm$tableInfo2.pull_url) || "");
      }
    }
  })])])]) : _vm._e()]), _c("div", {
    staticClass: "border border-gray-200 shadow-sm bg-gray-100 p-2 rounded"
  }, [_c("div", {
    staticClass: "flex flex-wrap items-center justify-between gap-2 mb-3"
  }, [_c("div", {
    staticClass: "text-sm font-semibold text-gray-800"
  }, [_vm._v(_vm._s(_vm.$t("game.betRange")))]), _c("el-button", {
    attrs: {
      type: "primary",
      size: "mini",
      loading: _vm.tableSettingsSaving
    },
    on: {
      click: _vm.saveTableSettings
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.save")) + " ")])], 1), _c("el-form", {
    attrs: {
      "label-position": "top",
      size: "mini"
    },
    nativeOn: {
      submit: function ($event) {
        $event.preventDefault();
      }
    }
  }, [_c("el-row", {
    attrs: {
      gutter: 12
    }
  }, [_c("el-col", {
    attrs: {
      xs: 12,
      sm: 12,
      md: 12,
      lg: 6,
      xl: 6
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.minBet")
    }
  }, [_c("el-input", {
    attrs: {
      size: "mini",
      type: "text",
      clearable: ""
    },
    on: {
      input: function ($event) {
        return _vm.sanitizeTableSetting("minBet");
      }
    },
    model: {
      value: _vm.tableSettingsForm.minBet,
      callback: function ($$v) {
        _vm.$set(_vm.tableSettingsForm, "minBet", $$v);
      },
      expression: "tableSettingsForm.minBet"
    }
  })], 1)], 1), _c("el-col", {
    attrs: {
      xs: 12,
      sm: 12,
      md: 12,
      lg: 6,
      xl: 6
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.maxBet")
    }
  }, [_c("el-input", {
    attrs: {
      size: "mini",
      type: "text",
      clearable: ""
    },
    on: {
      input: function ($event) {
        return _vm.sanitizeTableSetting("maxBet");
      }
    },
    model: {
      value: _vm.tableSettingsForm.maxBet,
      callback: function ($$v) {
        _vm.$set(_vm.tableSettingsForm, "maxBet", $$v);
      },
      expression: "tableSettingsForm.maxBet"
    }
  })], 1)], 1), _c("el-col", {
    attrs: {
      xs: 12,
      sm: 12,
      md: 12,
      lg: 6,
      xl: 6
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.maxBetSingle")
    }
  }, [_c("el-input", {
    attrs: {
      size: "mini",
      type: "text",
      clearable: ""
    },
    on: {
      input: function ($event) {
        return _vm.sanitizeTableSetting("maxBetSingle");
      }
    },
    model: {
      value: _vm.tableSettingsForm.maxBetSingle,
      callback: function ($$v) {
        _vm.$set(_vm.tableSettingsForm, "maxBetSingle", $$v);
      },
      expression: "tableSettingsForm.maxBetSingle"
    }
  })], 1)], 1), _c("el-col", {
    attrs: {
      xs: 12,
      sm: 12,
      md: 12,
      lg: 6,
      xl: 6
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.maxBetTable")
    }
  }, [_c("el-input", {
    attrs: {
      size: "mini",
      type: "text",
      clearable: ""
    },
    on: {
      input: function ($event) {
        return _vm.sanitizeTableSetting("maxBetTable");
      }
    },
    model: {
      value: _vm.tableSettingsForm.maxBetTable,
      callback: function ($$v) {
        _vm.$set(_vm.tableSettingsForm, "maxBetTable", $$v);
      },
      expression: "tableSettingsForm.maxBetTable"
    }
  })], 1)], 1), _vm.tableInfo && _vm.tableInfo.game_type_code === "sicbo" ? _c("el-col", {
    attrs: {
      xs: 12,
      sm: 12,
      md: 12,
      lg: 6,
      xl: 6
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.sicboBigSmallMaxDiff")
    }
  }, [_c("el-input", {
    attrs: {
      size: "mini",
      type: "text",
      clearable: ""
    },
    on: {
      input: function ($event) {
        return _vm.sanitizeTableSetting("sicboBigSmallMaxDiff");
      }
    },
    model: {
      value: _vm.tableSettingsForm.sicboBigSmallMaxDiff,
      callback: function ($$v) {
        _vm.$set(_vm.tableSettingsForm, "sicboBigSmallMaxDiff", $$v);
      },
      expression: "tableSettingsForm.sicboBigSmallMaxDiff"
    }
  })], 1)], 1) : _vm._e(), _vm.tableInfo && _vm.tableInfo.game_type_code === "sicbo" ? _c("el-col", {
    attrs: {
      xs: 12,
      sm: 12,
      md: 12,
      lg: 6,
      xl: 6
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.sicboOddEvenMaxDiff")
    }
  }, [_c("el-input", {
    attrs: {
      size: "mini",
      type: "text",
      clearable: ""
    },
    on: {
      input: function ($event) {
        return _vm.sanitizeTableSetting("sicboOddEvenMaxDiff");
      }
    },
    model: {
      value: _vm.tableSettingsForm.sicboOddEvenMaxDiff,
      callback: function ($$v) {
        _vm.$set(_vm.tableSettingsForm, "sicboOddEvenMaxDiff", $$v);
      },
      expression: "tableSettingsForm.sicboOddEvenMaxDiff"
    }
  })], 1)], 1) : _vm._e()], 1)], 1)], 1), _vm.tableOddsForm.length ? _c("div", {
    staticClass: "border border-gray-200 shadow-sm bg-gray-100 p-2 rounded"
  }, [_c("div", {
    staticClass: "flex flex-wrap items-center justify-between gap-2 mb-3"
  }, [_c("div", [_c("div", {
    staticClass: "text-sm font-semibold text-gray-800"
  }, [_vm._v(_vm._s(_vm.$t("game.tableOddsSettings")))])]), _c("el-button", {
    attrs: {
      type: "primary",
      size: "mini",
      loading: _vm.tableOddsSaving
    },
    on: {
      click: _vm.saveTableOdds
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.save")) + " ")])], 1), _c("el-form", {
    staticClass: "w-full",
    attrs: {
      "label-position": "top",
      size: "mini"
    }
  }, [_c("el-row", {
    attrs: {
      gutter: 2
    }
  }, _vm._l(_vm.tableOddsForm, function (item) {
    return _c("el-col", {
      key: item.betOptionId,
      attrs: {
        xs: 8,
        sm: 8,
        md: 8
      }
    }, [_c("el-form-item", {
      attrs: {
        label: item.label
      }
    }, [_c("el-input-number", {
      staticStyle: {
        width: "100px"
      },
      attrs: {
        size: "mini",
        min: -5,
        max: 20,
        step: 0.01,
        precision: 2,
        "controls-position": "right"
      },
      model: {
        value: item.odds,
        callback: function ($$v) {
          _vm.$set(item, "odds", $$v);
        },
        expression: "item.odds"
      }
    })], 1)], 1);
  }), 1)], 1)], 1) : _vm._e(), _vm.tableInfo && _vm.tableInfo.game_type_code === "cockfight" ? _c("div", {
    staticClass: "border border-gray-200 shadow-sm bg-gray-100 p-2 rounded"
  }, [_c("div", {
    staticClass: "flex flex-wrap items-center justify-between gap-2 mb-3"
  }, [_c("div", [_c("div", {
    staticClass: "text-sm font-semibold text-gray-800"
  }, [_vm._v(_vm._s(_vm.$t("game.autoOddsAdjustment")))])]), _c("el-switch", {
    attrs: {
      "active-value": 1,
      "inactive-value": 0,
      disabled: !_vm.canChangeOddsTrigger || _vm.autoAdjustOddsSaving,
      "active-color": "#13ce66",
      "inactive-color": "#ff4949"
    },
    on: {
      change: _vm.handleAutoAdjustToggle
    },
    model: {
      value: _vm.tableInfo.auto_adjust_odds,
      callback: function ($$v) {
        _vm.$set(_vm.tableInfo, "auto_adjust_odds", $$v);
      },
      expression: "tableInfo.auto_adjust_odds"
    }
  })], 1), _c("el-form", {
    attrs: {
      inline: true,
      size: "mini",
      "label-width": "140px"
    },
    nativeOn: {
      submit: function ($event) {
        $event.preventDefault();
      }
    }
  }, [_c("div", {
    staticClass: "flex items-center justify-between gap-2"
  }, [_c("div", {
    staticClass: "text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.oddsTriggerDiff")))]), _c("el-input-number", {
    staticStyle: {
      width: "140px"
    },
    attrs: {
      disabled: !_vm.canChangeOddsTrigger,
      size: "mini",
      min: 100,
      step: 100,
      precision: 0,
      "controls-position": "right"
    },
    model: {
      value: _vm.oddsTriggerForm.value,
      callback: function ($$v) {
        _vm.$set(_vm.oddsTriggerForm, "value", $$v);
      },
      expression: "oddsTriggerForm.value"
    }
  })], 1), _c("div", {
    staticClass: "flex justify-end mt-2"
  }, [_c("el-button", {
    attrs: {
      type: "primary",
      size: "mini",
      disabled: !_vm.canChangeOddsTrigger,
      loading: _vm.oddsTriggerSaving
    },
    on: {
      click: _vm.saveOddsTriggerDiff
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.save")) + " ")])], 1)])], 1) : _vm._e(), _vm.tableInfo && _vm.tableInfo.game_type_code === "sicbo" ? _c("div", {
    staticClass: "border border-gray-200 shadow-sm bg-gray-100 p-2 rounded"
  }, [_c("div", {
    staticClass: "flex items-center justify-between mb-2"
  }, [_c("div", {
    staticClass: "text-sm font-semibold text-gray-800"
  }, [_vm._v(_vm._s(_vm.$t("game.bigSmallDiff")))]), _c("el-button", {
    attrs: {
      size: "mini",
      type: "primary",
      loading: _vm.bigSmallDiffSaving
    },
    on: {
      click: _vm.saveSicboBetDiffPercent
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.save")) + " ")])], 1), _c("div", {
    staticClass: "flex items-center gap-2 flex-wrap"
  }, [_c("el-input", {
    staticStyle: {
      width: "140px"
    },
    attrs: {
      size: "mini",
      min: 0,
      max: 1000
    },
    on: {
      blur: _vm.clampBigSmallDiffPercent,
      input: _vm.handleBigSmallDiffInput
    },
    model: {
      value: _vm.bigSmallDiffPercent,
      callback: function ($$v) {
        _vm.bigSmallDiffPercent = _vm._n($$v);
      },
      expression: "bigSmallDiffPercent"
    }
  }, [_c("template", {
    slot: "append"
  }, [_vm._v("%")])], 2)], 1)]) : _vm._e(), _vm.tableInfo && _vm.tableInfo.game_type_code === "sicbo" ? _c("div", {
    staticClass: "border border-gray-200 shadow-sm bg-gray-100 p-2 rounded"
  }, [_c("div", {
    staticClass: "flex items-center justify-between mb-3"
  }, [_c("div", {
    staticClass: "text-sm font-semibold text-gray-800"
  }, [_vm._v(_vm._s(_vm.$t("game.autoRoundSettings")))]), _c("el-button", {
    attrs: {
      size: "mini",
      type: "primary",
      loading: _vm.autoRoundSettingsSaving
    },
    on: {
      click: _vm.saveAutoRoundSettings
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("common.save")) + " ")])], 1), _c("div", {
    staticClass: "flex items-center gap-2 flex-wrap"
  }, [_c("div", {
    staticClass: "flex items-center gap-2"
  }, [_c("span", {
    staticClass: "text-xs text-gray-700"
  }, [_vm._v(_vm._s(_vm.$t("game.autoCreateNewRound")) + ":")]), _c("el-switch", {
    attrs: {
      "active-value": 1,
      "inactive-value": 0,
      "active-color": "#13ce66",
      "inactive-color": "#dcdfe6"
    },
    model: {
      value: _vm.autoRoundForm.autoNewRound,
      callback: function ($$v) {
        _vm.$set(_vm.autoRoundForm, "autoNewRound", $$v);
      },
      expression: "autoRoundForm.autoNewRound"
    }
  })], 1), _c("div", {
    staticClass: "flex items-center gap-2"
  }, [_c("span", {
    staticClass: "text-xs text-gray-700"
  }, [_vm._v(_vm._s(_vm.$t("game.autoNewRoundInterval")) + ":")]), _c("el-input-number", {
    staticStyle: {
      width: "80px"
    },
    attrs: {
      size: "mini",
      min: 1,
      max: 60,
      step: 1,
      precision: 0,
      "controls-position": "right"
    },
    model: {
      value: _vm.autoRoundForm.autoNewRoundInterval,
      callback: function ($$v) {
        _vm.$set(_vm.autoRoundForm, "autoNewRoundInterval", $$v);
      },
      expression: "autoRoundForm.autoNewRoundInterval"
    }
  }), _c("span", {
    staticClass: "text-xs text-gray-500"
  }, [_vm._v(_vm._s(_vm.$t("common.seconds")))])], 1), _c("div", {
    staticClass: "flex items-center gap-2"
  }, [_c("span", {
    staticClass: "text-xs text-gray-700"
  }, [_vm._v(_vm._s(_vm.$t("game.autoResultInterval")) + ":")]), _c("el-input-number", {
    staticStyle: {
      width: "80px"
    },
    attrs: {
      size: "mini",
      min: 1,
      max: 60,
      step: 1,
      precision: 0,
      "controls-position": "right"
    },
    model: {
      value: _vm.autoRoundForm.autoResultInterval,
      callback: function ($$v) {
        _vm.$set(_vm.autoRoundForm, "autoResultInterval", $$v);
      },
      expression: "autoRoundForm.autoResultInterval"
    }
  }), _c("span", {
    staticClass: "text-xs text-gray-500"
  }, [_vm._v(_vm._s(_vm.$t("common.seconds")))])], 1)])]) : _vm._e()]) : _c("div", {
    staticClass: "text-center text-gray-500 py-8"
  }, [_vm._v(" " + _vm._s(_vm.$t("game.selectTableToView")) + " ")])]) : _vm._e(), _vm.dialogAnncContentVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("gameControl.announcementContent"),
      visible: _vm.dialogAnncContentVisible,
      width: "90%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogAnncContentVisible = $event;
      },
      close: _vm.resetAnncContentDialog
    }
  }, [_c("div", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.anncImgListLoading,
      expression: "anncImgListLoading"
    }],
    staticClass: "mb-4 p-3 bg-gray-50 rounded"
  }, [_c("div", {
    staticClass: "text-sm text-gray-600 mb-2"
  }, [_vm._v(_vm._s(_vm.$t("gameControl.selectFromHistory") || "Select from history"))]), _c("div", {
    staticClass: "flex gap-2 overflow-x-auto pb-2",
    staticStyle: {
      "max-width": "100%"
    }
  }, _vm._l(_vm.anncImgList, function (item, index) {
    return _c("div", {
      key: index,
      staticClass: "flex-none cursor-pointer border-2 rounded transition-all hover:border-blue-500 bg-white",
      class: {
        "border-blue-500": _vm.anncContentForm.anncImg === item.annc_img
      },
      staticStyle: {
        width: "150px",
        height: "84px"
      },
      on: {
        click: function ($event) {
          return _vm.selectAnncItem(item);
        }
      }
    }, [item.annc_img ? _c("img", {
      staticClass: "w-full h-full object-cover rounded",
      attrs: {
        src: item.annc_img
      }
    }) : _c("div", {
      staticClass: "w-full h-full flex items-center justify-center bg-gray-100 rounded"
    }, [_c("span", {
      staticClass: "text-gray-400 text-xs"
    }, [_vm._v("No Image")])])]);
  }), 0)]), _c("el-form", {
    attrs: {
      model: _vm.anncContentForm,
      size: "small",
      "label-width": "140px",
      "label-position": "top"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: `${_vm.$t("gameControl.anncImage")} (750×420)`
    }
  }, [_c("UploadAws", {
    attrs: {
      prefix: "announcements/",
      width: "300px",
      height: "168px"
    },
    model: {
      value: _vm.anncContentForm.anncImg,
      callback: function ($$v) {
        _vm.$set(_vm.anncContentForm, "anncImg", $$v);
      },
      expression: "anncContentForm.anncImg"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("gameControl.anncText")
    }
  }, [_c("el-input", {
    attrs: {
      type: "textarea",
      rows: 4,
      placeholder: _vm.$t("gameControl.anncTextPlaceholder"),
      clearable: ""
    },
    model: {
      value: _vm.anncContentForm.anncText,
      callback: function ($$v) {
        _vm.$set(_vm.anncContentForm, "anncText", $$v);
      },
      expression: "anncContentForm.anncText"
    }
  })], 1)], 1), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    attrs: {
      size: "small"
    },
    on: {
      click: function ($event) {
        _vm.dialogAnncContentVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      size: "small",
      type: "primary",
      loading: _vm.anncContentSaving
    },
    on: {
      click: _vm.saveAnncContent
    }
  }, [_vm._v(_vm._s(_vm.$t("common.save")))])], 1)], 1) : _vm._e(), _vm.dialogHistoryStatsVisible ? _c("el-dialog", {
    attrs: {
      title: `${_vm.$t("game.bettingStats")} - ${_vm.$t("game.roundNumber")}#${_vm.historyStatsRound ? _vm.historyStatsRound.round_number : ""}`,
      visible: _vm.dialogHistoryStatsVisible,
      width: "90%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogHistoryStatsVisible = $event;
      }
    }
  }, [_c("div", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.historyStatsLoading,
      expression: "historyStatsLoading"
    }]
  }, [_vm.historyStats ? _c("div", [_c("el-descriptions", {
    attrs: {
      column: 2,
      size: "small",
      border: ""
    }
  }, [_c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalBetAmount")
    }
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(_vm.historyStats.totalBetAmount, 0)) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalBetCountUsers")
    }
  }, [_vm._v(" " + _vm._s(_vm.historyStats.totalBets) + " / " + _vm._s(_vm.historyStats.totalBetUsers) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalWinAmount")
    }
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(_vm.historyStats.round ? _vm.historyStats.round.total_win_amount : 0, 0)) + " ")]), _c("el-descriptions-item", {
    attrs: {
      label: _vm.$t("game.totalLossAmount")
    }
  }, [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(_vm.historyStats.round ? _vm.historyStats.round.total_loss_amount : 0, 0)) + " ")])], 1), _vm.historyStats.round && _vm.historyStats.round.game_type_code === "sicbo" && _vm.historyStats.sicboStats ? _c("div", {
    staticClass: "grid grid-cols-2 gap-3 mt-4"
  }, [_c("div", {
    staticClass: "bg-gray-100 rounded p-3 text-center"
  }, [_c("div", {
    staticClass: "text-sm text-gray-500 mb-1"
  }, [_vm._v(_vm._s(_vm.$t("game.big")))]), _c("div", {
    staticClass: "text-xl font-semibold"
  }, [_vm._v(_vm._s(_vm._f("formatCurrency")(_vm.historyStats.sicboStats.bigAmount, 0)))])]), _c("div", {
    staticClass: "bg-gray-100 rounded p-3 text-center"
  }, [_c("div", {
    staticClass: "text-sm text-gray-500 mb-1"
  }, [_vm._v(_vm._s(_vm.$t("game.small")))]), _c("div", {
    staticClass: "text-xl font-semibold"
  }, [_vm._v(_vm._s(_vm._f("formatCurrency")(_vm.historyStats.sicboStats.smallAmount, 0)))])])]) : _vm._e(), _vm.historyStats.round && _vm.historyStats.round.game_type_code === "cockfight" && _vm.historyStats.cockfightStats ? _c("div", {
    staticClass: "grid grid-cols-3 gap-3 mt-4"
  }, [_c("div", {
    staticClass: "bg-gray-100 rounded p-3 text-center"
  }, [_c("div", {
    staticClass: "text-sm text-gray-500 mb-1"
  }, [_vm._v(_vm._s(_vm.$t("game.meron")))]), _c("div", {
    staticClass: "text-xl font-semibold"
  }, [_vm._v(_vm._s(_vm._f("formatCurrency")(_vm.historyStats.cockfightStats.meronAmount, 0)))])]), _c("div", {
    staticClass: "bg-gray-100 rounded p-3 text-center"
  }, [_c("div", {
    staticClass: "text-sm text-gray-500 mb-1"
  }, [_vm._v(_vm._s(_vm.$t("game.bdd")))]), _c("div", {
    staticClass: "text-xl font-semibold"
  }, [_vm._v(_vm._s(_vm._f("formatCurrency")(_vm.historyStats.cockfightStats.bddAmount, 0)))])]), _c("div", {
    staticClass: "bg-gray-100 rounded p-3 text-center"
  }, [_c("div", {
    staticClass: "text-sm text-gray-500 mb-1"
  }, [_vm._v(_vm._s(_vm.$t("game.wala")))]), _c("div", {
    staticClass: "text-xl font-semibold"
  }, [_vm._v(_vm._s(_vm._f("formatCurrency")(_vm.historyStats.cockfightStats.walaAmount, 0)))])])]) : _vm._e()], 1) : _vm._e()])]) : _vm._e(), _vm.dialogHistoryVideoVisible ? _c("el-dialog", {
    attrs: {
      title: `${_vm.$t("game.uploadVideo")} - ${_vm.$t("game.roundNumber")}#${_vm.historyVideoForm.roundNumber || ""}`,
      visible: _vm.dialogHistoryVideoVisible,
      width: "96%",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogHistoryVideoVisible = $event;
      },
      close: _vm.resetHistoryVideoDialog
    }
  }, [_c("el-form", {
    attrs: {
      model: _vm.historyVideoForm,
      size: "mini",
      "label-width": "120px"
    }
  }, [_c("el-form-item", {
    attrs: {
      label: _vm.$t("game.videoUrl")
    }
  }, [_c("el-input", {
    attrs: {
      placeholder: _vm.$t("game.videoUrlPlaceholder"),
      clearable: ""
    },
    model: {
      value: _vm.historyVideoForm.videoUrl,
      callback: function ($$v) {
        _vm.$set(_vm.historyVideoForm, "videoUrl", $$v);
      },
      expression: "historyVideoForm.videoUrl"
    }
  })], 1), _c("el-form-item", {
    attrs: {
      label: _vm.$t("game.uploadVideo")
    }
  }, [_c("div", {
    staticClass: "flex items-center gap-2"
  }, [_c("el-button", {
    attrs: {
      type: "primary",
      size: "small",
      loading: _vm.historyVideoForm.uploading
    },
    on: {
      click: _vm.triggerHistoryVideoInput
    }
  }, [_vm._v(" " + _vm._s(_vm.historyVideoForm.uploading ? _vm.$t("common.loading") : _vm.$t("game.selectVideoFile")) + " ")]), _c("span", {
    staticClass: "text-xs text-gray-500"
  }, [_vm._v(_vm._s(_vm.$t("game.videoFileHint")))])], 1), _vm.historyVideoForm.uploading || _vm.historyVideoForm.uploadProgress > 0 ? _c("el-progress", {
    staticClass: "mt-2",
    attrs: {
      percentage: _vm.historyVideoForm.uploadProgress,
      "stroke-width": 6,
      status: _vm.historyVideoForm.uploadProgress === 100 ? "success" : undefined
    }
  }) : _vm._e()], 1)], 1), _c("input", {
    ref: "historyVideoFileInput",
    staticStyle: {
      display: "none"
    },
    attrs: {
      type: "file",
      accept: "video/*"
    },
    on: {
      change: _vm.handleHistoryVideoFileChange
    }
  }), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    attrs: {
      size: "mini"
    },
    on: {
      click: function ($event) {
        _vm.dialogHistoryVideoVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _c("el-button", {
    attrs: {
      size: "mini",
      type: "primary",
      loading: _vm.historyVideoSaving
    },
    on: {
      click: _vm.saveHistoryVideoUrl
    }
  }, [_vm._v(_vm._s(_vm.$t("common.save")))])], 1)], 1) : _vm._e(), _vm.dialogResultVisible ? _c("el-dialog", {
    attrs: {
      title: `${_vm.$t("game.openResult")} - ${_vm.$t("game.roundNumber")}#${_vm.currentRound ? _vm.currentRound.round_number : ""}`,
      visible: _vm.dialogResultVisible,
      width: "92%",
      "custom-class": "result-dialog",
      "close-on-click-modal": false
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogResultVisible = $event;
      }
    }
  }, [_vm.resultGameType === "cockfight" ? _c("div", {
    staticClass: "py-6 md:py-4"
  }, [_c("div", {
    staticClass: "flex gap-6 justify-center px-2 md:flex-col md:gap-3"
  }, [_c("div", {
    staticClass: "w-full flex flex-col items-center justify-center gap-2 cursor-pointer rounded-xl transition-all duration-300 border flex-1 py-8 md:py-6 md:max-w-full md:mx-auto",
    class: _vm.cockfightForm.winner === "meron" ? "border-red-500 bg-red-200 shadow-lg" : "border-gray-300 bg-white hover:border-red-300",
    on: {
      click: function ($event) {
        _vm.cockfightForm.winner = "meron";
      }
    }
  }, [_c("div", {
    staticClass: "text-6xl mb-2 md:text-4xl"
  }, [_vm._v("🐓")]), _c("div", {
    staticClass: "text-2xl font-bold text-red-500 md:text-lg"
  }, [_vm._v("MERON")])]), _c("div", {
    staticClass: "w-full flex flex-col items-center justify-center gap-2 cursor-pointer rounded-xl transition-all duration-300 border flex-1 py-8 md:py-6 md:max-w-full md:mx-auto",
    class: _vm.cockfightForm.winner === "bdd" ? "border-gray-500 bg-gray-200 shadow-lg shadow-gray-200" : "border-gray-300 bg-white hover:border-gray-400",
    on: {
      click: function ($event) {
        _vm.cockfightForm.winner = "bdd";
      }
    }
  }, [_c("div", {
    staticClass: "text-6xl mb-2 md:text-4xl"
  }, [_vm._v("🤝")]), _c("div", {
    staticClass: "text-2xl font-bold text-gray-500 md:text-lg"
  }, [_vm._v("BDD")])]), _c("div", {
    staticClass: "w-full flex flex-col items-center justify-center gap-2 cursor-pointer rounded-xl transition-all duration-300 border flex-1 py-8 md:py-6 md:max-w-full md:mx-auto",
    class: _vm.cockfightForm.winner === "wala" ? "border-blue-500 bg-blue-200 shadow-lg shadow-blue-200" : "border-gray-300 bg-white hover:border-blue-300",
    on: {
      click: function ($event) {
        _vm.cockfightForm.winner = "wala";
      }
    }
  }, [_c("div", {
    staticClass: "text-6xl mb-2 md:text-4xl"
  }, [_vm._v("🐓")]), _c("div", {
    staticClass: "text-2xl font-bold text-blue-500 md:text-lg"
  }, [_vm._v("WALA")])])])]) : _vm._e(), _vm.resultGameType === "sicbo" ? _c("div", [_c("div", {
    staticClass: "mb-5"
  }, [_c("div", {
    staticClass: "text-gray-500 mb-2 md:text-sm"
  }, [_vm._v(_vm._s(_vm.$t("game.dice1")))]), _c("div", {
    staticClass: "grid grid-cols-6 gap-3 md:gap-2"
  }, _vm._l(6, function (n) {
    return _c("div", {
      key: "d1-" + n,
      staticClass: "aspect-square flex items-center justify-center cursor-pointer rounded-lg transition-all duration-300 border pb-2",
      class: _vm.sicboForm.dice1 === n ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-200" : "border-gray-300 bg-white text-gray-400 hover:border-red-300",
      on: {
        click: function ($event) {
          _vm.sicboForm.dice1 = n;
        }
      }
    }, [_c("span", {
      staticClass: "text-5xl leading-none md:text-3xl"
    }, [_vm._v(" " + _vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][n - 1]) + " ")])]);
  }), 0)]), _c("div", {
    staticClass: "mb-5"
  }, [_c("div", {
    staticClass: "text-gray-500 mb-2 md:text-sm"
  }, [_vm._v(_vm._s(_vm.$t("game.dice2")))]), _c("div", {
    staticClass: "grid grid-cols-6 gap-3 md:gap-2"
  }, _vm._l(6, function (n) {
    return _c("div", {
      key: "d2-" + n,
      staticClass: "aspect-square flex items-center justify-center cursor-pointer rounded-lg transition-all duration-300 border pb-2",
      class: _vm.sicboForm.dice2 === n ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-200" : "border-gray-300 bg-white text-gray-400 hover:border-red-300",
      on: {
        click: function ($event) {
          _vm.sicboForm.dice2 = n;
        }
      }
    }, [_c("span", {
      staticClass: "text-5xl leading-none md:text-3xl"
    }, [_vm._v(" " + _vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][n - 1]) + " ")])]);
  }), 0)]), _c("div", {
    staticClass: "mb-5"
  }, [_c("div", {
    staticClass: "text-gray-500 mb-2 md:text-sm"
  }, [_vm._v(_vm._s(_vm.$t("game.dice3")))]), _c("div", {
    staticClass: "grid grid-cols-6 gap-3 md:gap-2"
  }, _vm._l(6, function (n) {
    return _c("div", {
      key: "d3-" + n,
      staticClass: "aspect-square flex items-center justify-center cursor-pointer rounded-lg transition-all duration-300 border pb-2",
      class: _vm.sicboForm.dice3 === n ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-200" : "border-gray-300 bg-white text-gray-400 hover:border-red-300",
      on: {
        click: function ($event) {
          _vm.sicboForm.dice3 = n;
        }
      }
    }, [_c("span", {
      staticClass: "text-5xl leading-none md:text-3xl"
    }, [_vm._v(" " + _vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][n - 1]) + " ")])]);
  }), 0)]), _c("div", {
    staticClass: "grid grid-cols-3 gap-8 p-4 bg-gray-50 rounded-lg md:flex-col md:items-start md:p-4"
  }, [_c("div", {
    staticClass: "flex-1"
  }, [_c("div", {
    staticClass: "text-gray-500 text-sm mb-1 md:text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.totalPoints")) + ":")]), _c("div", {
    staticClass: "text-4xl font-bold text-blue-500 md:text-3xl"
  }, [_vm._v(_vm._s(_vm.sicboForm.dice1 + _vm.sicboForm.dice2 + _vm.sicboForm.dice3))])]), _c("div", {
    staticClass: "flex-1"
  }, [_c("div", {
    staticClass: "text-gray-500 text-sm mb-1 md:text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.oddEven")) + ":")]), _c("div", {
    staticClass: "text-3xl font-bold text-green-500 md:text-2xl"
  }, [_vm._v(_vm._s((_vm.sicboForm.dice1 + _vm.sicboForm.dice2 + _vm.sicboForm.dice3) % 2 === 0 ? _vm.$t("game.even") : _vm.$t("game.odd")))])]), _c("div", {
    staticClass: "flex-1"
  }, [_c("div", {
    staticClass: "text-gray-500 text-sm mb-1 md:text-xs"
  }, [_vm._v(_vm._s(_vm.$t("game.bigSmall")) + ":")]), _c("div", {
    staticClass: "text-3xl font-bold text-orange-500 md:text-2xl"
  }, [_vm._v(_vm._s(_vm.sicboForm.dice1 + _vm.sicboForm.dice2 + _vm.sicboForm.dice3 >= 11 ? _vm.$t("game.big") : _vm.$t("game.small")))])])])]) : _vm._e(), _c("div", {
    staticClass: "dialog-footer",
    attrs: {
      slot: "footer"
    },
    slot: "footer"
  }, [_c("el-button", {
    on: {
      click: function ($event) {
        _vm.dialogResultVisible = false;
      }
    }
  }, [_vm._v(_vm._s(_vm.$t("common.cancel")))]), _vm.resultGameType === "sicbo" ? _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.resultLoading
    },
    on: {
      click: _vm.setSicboResult
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))]) : _vm._e(), _vm.resultGameType === "cockfight" ? _c("el-button", {
    attrs: {
      type: "primary",
      loading: _vm.resultLoading
    },
    on: {
      click: _vm.setCockfightResult
    }
  }, [_vm._v(_vm._s(_vm.$t("common.confirm")))]) : _vm._e()], 1)]) : _vm._e(), _vm.dialogBetListVisible ? _c("el-dialog", {
    attrs: {
      title: `${_vm.$t("game.bettingUsers")} - ${_vm.$t("game.roundNumber")}#${_vm.currentRound ? _vm.currentRound.round_number : ""}`,
      visible: _vm.dialogBetListVisible,
      width: "92%"
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogBetListVisible = $event;
      }
    }
  }, [_vm.betUsers ? _c("el-table", {
    staticStyle: {
      height: "60vh",
      overflow: "auto"
    },
    attrs: {
      data: _vm.betUsers.users,
      border: "",
      size: "small"
    }
  }, [_c("el-table-column", {
    attrs: {
      label: _vm.$t("game.username"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.user ? scope.row.user.username : "-") + " ")];
      }
    }], null, false, 2405405293)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betOptionName"),
      "min-width": "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(scope.row.betOption ? _vm.formatBetOptionName(scope.row.betOption.bet_value) : "-") + " ")];
      }
    }], null, false, 2893002217)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.betAmount"),
      "min-width": "120",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" " + _vm._s(_vm._f("formatCurrency")(scope.row.bet_amount, 0)) + " ")];
      }
    }], null, false, 484658748)
  })], 1) : _vm._e()], 1) : _vm._e(), _vm.dialogHistoryVisible ? _c("el-dialog", {
    attrs: {
      title: _vm.$t("game.roundHistory"),
      visible: _vm.dialogHistoryVisible,
      width: "96%"
    },
    on: {
      "update:visible": function ($event) {
        _vm.dialogHistoryVisible = $event;
      }
    }
  }, [_c("div", {
    staticStyle: {
      "margin-bottom": "10px"
    }
  }, [_c("el-button", {
    attrs: {
      type: "warning",
      size: "small",
      loading: _vm.resetPastResultLoading
    },
    on: {
      click: _vm.handleResetPastResult
    }
  }, [_vm._v(" Reset past result ")])], 1), _c("el-table", {
    directives: [{
      name: "loading",
      rawName: "v-loading",
      value: _vm.historyLoading,
      expression: "historyLoading"
    }],
    attrs: {
      data: _vm.historyRounds,
      border: "",
      size: "small"
    }
  }, [_c("el-table-column", {
    attrs: {
      label: _vm.$t("game.roundNumber"),
      width: "80",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm._v(" #" + _vm._s(scope.row.round_number) + " ")];
      }
    }], null, false, 551619456)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("common.status"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.status === "waiting" ? _c("el-tag", {
          attrs: {
            type: "info"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.waiting")))]) : scope.row.status === "betting" ? _c("el-tag", {
          attrs: {
            type: "primary"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.betting")))]) : scope.row.status === "running" ? _c("el-tag", {
          attrs: {
            type: "warning"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.running")))]) : scope.row.status === "finished" ? _c("el-tag", {
          attrs: {
            type: "success"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.finished")))]) : scope.row.status === "cancelled" ? _c("el-tag", {
          attrs: {
            type: "danger"
          }
        }, [_vm._v(_vm._s(_vm.$t("game.cancelled")))]) : _c("el-tag", {
          attrs: {
            type: "info"
          }
        }, [_vm._v(_vm._s(scope.row.status))])];
      }
    }], null, false, 4009046958)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.gameResult"),
      width: "100",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [_vm.tableInfo && _vm.tableInfo.game_type_code === "cockfight" && scope.row.cockfightResult ? _c("div", [scope.row.cockfightResult.winner === "meron" ? _c("el-tag", {
          attrs: {
            type: "danger",
            size: "medium"
          }
        }, [_vm._v(" 🐓 Meron ")]) : scope.row.cockfightResult.winner === "wala" ? _c("el-tag", {
          attrs: {
            type: "primary",
            size: "medium"
          }
        }, [_vm._v(" 🐓 Wala ")]) : scope.row.cockfightResult.winner === "bdd" ? _c("el-tag", {
          attrs: {
            type: "info",
            size: "medium"
          }
        }, [_vm._v(" 🤝 BDD ")]) : _vm._e()], 1) : _vm.tableInfo && _vm.tableInfo.game_type_code === "sicbo" && scope.row.sicboResult ? _c("div", [_c("div", {
          staticStyle: {
            display: "flex",
            "align-items": "center",
            "justify-content": "center",
            gap: "5px"
          }
        }, [_c("span", {
          staticStyle: {
            "font-size": "24px"
          }
        }, [_vm._v(_vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][scope.row.sicboResult.dice1 - 1]))]), _c("span", {
          staticStyle: {
            "font-size": "24px"
          }
        }, [_vm._v(_vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][scope.row.sicboResult.dice2 - 1]))]), _c("span", {
          staticStyle: {
            "font-size": "24px"
          }
        }, [_vm._v(_vm._s(["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][scope.row.sicboResult.dice3 - 1]))])]), _c("div", {
          staticStyle: {
            "margin-top": "5px"
          }
        }, [_c("el-tag", {
          attrs: {
            size: "small",
            type: "warning"
          }
        }, [_vm._v(" " + _vm._s(scope.row.sicboResult.is_triple ? "T" : scope.row.sicboResult.is_small ? "S" : "B") + " ")]), _c("el-tag", {
          staticStyle: {
            "margin-left": "5px"
          },
          attrs: {
            size: "small",
            type: "primary"
          }
        }, [_vm._v(" " + _vm._s(scope.row.sicboResult.total_points) + " ")])], 1)]) : _c("span", [_vm._v("-")])];
      }
    }], null, false, 17287184)
  }), _c("el-table-column", {
    attrs: {
      label: _vm.$t("game.bettingTime"),
      "min-width": "140",
      align: "center"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function (scope) {
        return [scope.row.bet_start_time ? _c("div", [_vm._v(" " + _vm._s(_vm._f("timeFormat")(scope.row.bet_start_time)) + " - " + _vm._s(_vm._f("timeFormat")(scope.row.bet_end_time)) + " ")]) : _c("span", [_vm._v("-")])];
      }
    }], null, false, 2457010242)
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
        return [_c("el-dropdown", {
          attrs: {
            trigger: "click"
          },
          on: {
            command: function ($event) {
              return _vm.handleHistorySecondaryAction($event, scope.row);
            }
          }
        }, [_c("el-button", {
          attrs: {
            size: "mini",
            type: "info"
          }
        }, [_c("i", {
          staticClass: "el-icon-more"
        })]), _c("el-dropdown-menu", {
          attrs: {
            slot: "dropdown"
          },
          slot: "dropdown"
        }, [_c("el-dropdown-item", {
          attrs: {
            command: "statistics"
          }
        }, [_c("i", {
          staticClass: "el-icon-data-analysis"
        }), _vm._v(" " + _vm._s(_vm.$t("game.statistics")) + " ")]), _c("el-dropdown-item", {
          attrs: {
            command: "users"
          }
        }, [_c("i", {
          staticClass: "el-icon-user"
        }), _vm._v(" " + _vm._s(_vm.$t("game.users")) + " ")]), _c("el-dropdown-item", {
          attrs: {
            disabled: scope.row.status !== "finished" && scope.row.status !== "cancelled",
            command: "uploadVideo"
          }
        }, [_c("i", {
          staticClass: "el-icon-video-camera"
        }), _vm._v(" " + _vm._s(_vm.$t("game.uploadVideo")) + " ")]), _c("el-dropdown-item", {
          attrs: {
            disabled: scope.row.status !== "finished" && scope.row.status !== "cancelled",
            command: "deleteRound",
            divided: ""
          }
        }, [_c("i", {
          staticClass: "el-icon-delete"
        }), _vm._v(" " + _vm._s(_vm.$t("game.deleteRound")) + " ")])], 1)], 1)];
      }
    }], null, false, 573030723)
  })], 1), _c("div", {
    staticClass: "pagination-container",
    staticStyle: {
      "margin-top": "20px",
      "text-align": "center"
    }
  }, [_c("el-pagination", {
    attrs: {
      "current-page": _vm.historyQuery.page,
      "page-sizes": [10, 20, 30, 50],
      "page-size": _vm.historyQuery.limit,
      total: _vm.historyTotal,
      background: "",
      layout: "prev, next"
    },
    on: {
      "size-change": _vm.handleHistorySizeChange,
      "current-change": _vm.handleHistoryCurrentChange
    }
  })], 1)], 1) : _vm._e()], 1);
};
var staticRenderFns = [];
render._withStripped = true;
