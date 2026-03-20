__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.for-each.js */ "./node_modules/core-js/modules/es.iterator.for-each.js");
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.set.difference.v2.js */ "./node_modules/core-js/modules/es.set.difference.v2.js");
/* harmony import */ var core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.set.intersection.v2.js */ "./node_modules/core-js/modules/es.set.intersection.v2.js");
/* harmony import */ var core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/es.set.is-disjoint-from.v2.js */ "./node_modules/core-js/modules/es.set.is-disjoint-from.v2.js");
/* harmony import */ var core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/es.set.is-subset-of.v2.js */ "./node_modules/core-js/modules/es.set.is-subset-of.v2.js");
/* harmony import */ var core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.set.is-superset-of.v2.js */ "./node_modules/core-js/modules/es.set.is-superset-of.v2.js");
/* harmony import */ var core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.set.symmetric-difference.v2.js */ "./node_modules/core-js/modules/es.set.symmetric-difference.v2.js");
/* harmony import */ var core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.set.union.v2.js */ "./node_modules/core-js/modules/es.set.union.v2.js");
/* harmony import */ var core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm.js");
/* harmony import */ var _utils_auth__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/utils/auth */ "./src/utils/auth.js");











class WebSocketService {
  constructor() {
    this.ws = null;
    this.shouldReconnect = false;
    this.reconnectTimer = null;
    this.pingTimer = null;
    this.reconnectDelay = 3000;
    this.messageHandlers = new Map();
    this.subscriptions = new Map();
    this.state = vue__WEBPACK_IMPORTED_MODULE_9__["default"].observable({
      isSupported: typeof WebSocket !== 'undefined',
      isConnected: false,
      isConnecting: false,
      clientId: null,
      adminId: null,
      lastError: null
    });
  }
  connect(baseUrl) {
    if (!this.state.isSupported || !baseUrl) {
      return;
    }
    this.shouldReconnect = true;
    this._doConnect(baseUrl);
  }
  disconnect() {
    this.shouldReconnect = false;
    this._clearReconnectTimer();
    this._stopPing();
    this._resetState();
    if (this.ws) {
      try {
        this.ws.close();
      } catch (error) {
        // ignore
      }
      this.ws = null;
    }
    this.subscriptions.clear();
  }
  send(message) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.warn('WebSocket is not connected');
      return false;
    }
    try {
      this.ws.send(JSON.stringify(message));
      return true;
    } catch (error) {
      console.error('Failed to send message:', error);
      return false;
    }
  }
  on(type, handler) {
    if (!this.messageHandlers.has(type)) {
      this.messageHandlers.set(type, new Set());
    }
    this.messageHandlers.get(type).add(handler);
    return () => {
      const handlers = this.messageHandlers.get(type);
      if (handlers) {
        handlers.delete(handler);
      }
    };
  }
  off(type, handler) {
    const handlers = this.messageHandlers.get(type);
    if (handlers) {
      handlers.delete(handler);
    }
  }
  subscribe(topic, data = {}) {
    const subscriptionId = `${topic}:${JSON.stringify(data)}`;
    if (this.subscriptions.has(subscriptionId)) {
      return;
    }
    this.subscriptions.set(subscriptionId, {
      topic,
      data
    });
    this.send({
      type: 'subscribe',
      topic,
      data
    });
  }
  unsubscribe(topic, data = {}) {
    const subscriptionId = `${topic}:${JSON.stringify(data)}`;
    if (!this.subscriptions.has(subscriptionId)) {
      return;
    }
    this.subscriptions.delete(subscriptionId);
    this.send({
      type: 'unsubscribe',
      topic,
      data
    });
  }
  adminLogin(token = null) {
    const authToken = token || Object(_utils_auth__WEBPACK_IMPORTED_MODULE_10__["getToken"])();
    if (!authToken) {
      console.warn('No token available for admin login');
      return;
    }
    this.send({
      type: 'admin_login',
      data: {
        token: authToken
      }
    });
  }
  _doConnect(baseUrl) {
    if (!this.shouldReconnect) {
      return;
    }
    if (this.ws && [WebSocket.OPEN, WebSocket.CONNECTING].includes(this.ws.readyState)) {
      return;
    }
    try {
      const url = this._buildUrl(baseUrl);
      this._updateState({
        isConnecting: true,
        lastError: null
      });
      this.ws = new WebSocket(url);
      this.ws.onopen = () => this._handleOpen();
      this.ws.onclose = () => this._handleClose();
      this.ws.onerror = event => this._handleError(event);
      this.ws.onmessage = event => this._handleMessage(event);
    } catch (error) {
      console.error('Failed to create WebSocket:', error);
      this._scheduleReconnect(baseUrl);
    }
  }
  _buildUrl(baseUrl) {
    const locale = typeof window !== 'undefined' ? localStorage.getItem('locale') || 'vi-VN' : 'vi-VN';
    const separator = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${separator}lang=${encodeURIComponent(locale)}`;
  }
  _handleOpen() {
    this._clearReconnectTimer();
    this._updateState({
      isConnected: true,
      isConnecting: false,
      lastError: null
    });
    this._startPing();
    this._emit('open');
  }
  _handleClose() {
    this._resetState();
    this._stopPing();
    this.ws = null;
    this._emit('close');
    if (this.shouldReconnect) {
      const baseUrl = "wss://api-staging.lk68vip.com";
      if (baseUrl) {
        this._scheduleReconnect(baseUrl);
      }
    }
  }
  _handleError(event) {
    this._updateState({
      isConnected: false,
      isConnecting: false,
      lastError: (event === null || event === void 0 ? void 0 : event.message) || 'WebSocket error'
    });
    this._emit('error', event);
  }
  _handleMessage(event) {
    let payload;
    try {
      payload = JSON.parse(event.data);
    } catch (error) {
      console.warn('Invalid WebSocket message:', error);
      return;
    }
    const {
      type,
      data
    } = payload;
    switch (type) {
      case 'connected':
        this._updateState({
          clientId: (data === null || data === void 0 ? void 0 : data.clientId) || null
        });
        break;
      case 'admin_login_success':
        this._updateState({
          adminId: (data === null || data === void 0 ? void 0 : data.adminId) || null
        });
        this._resubscribeAll();
        break;
    }
    this._emit(type, payload);
  }
  _emit(type, data) {
    const handlers = this.messageHandlers.get(type);
    if (handlers) {
      handlers.forEach(handler => {
        try {
          handler(data);
        } catch (error) {
          console.error(`Error in ${type} handler:`, error);
        }
      });
    }
  }
  _startPing() {
    this._stopPing();
    this.pingTimer = setInterval(() => {
      this.send({
        type: 'ping'
      });
    }, 10000);
  }
  _stopPing() {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }
  _scheduleReconnect(baseUrl) {
    if (!this.shouldReconnect || this.reconnectTimer) {
      return;
    }
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this._doConnect(baseUrl);
    }, this.reconnectDelay);
  }
  _clearReconnectTimer() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }
  _resubscribeAll() {
    if (this.subscriptions.size === 0) {
      return;
    }
    this.subscriptions.forEach(({
      topic,
      data
    }) => {
      this.send({
        type: 'subscribe',
        topic,
        data
      });
    });
  }
  _updateState(updates) {
    Object.assign(this.state, updates);
  }
  _resetState() {
    this._updateState({
      isConnected: false,
      isConnecting: false,
      clientId: null,
      adminId: null
    });
  }
}
/* harmony default export */ __webpack_exports__["default"] = (new WebSocketService());
