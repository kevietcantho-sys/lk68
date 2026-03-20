__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _api_login__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/api/login */ "./src/api/login.js");
/* harmony import */ var _utils_auth__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/auth */ "./src/utils/auth.js");


const user = {
  state: {
    token: Object(_utils_auth__WEBPACK_IMPORTED_MODULE_1__["getToken"])(),
    username: '',
    avatar: '',
    referral: '',
    roles: [],
    permissions: []
  },
  mutations: {
    SET_TOKEN: (state, token) => {
      state.token = token;
    },
    SET_NAME: (state, username) => {
      state.username = username;
    },
    SET_REFERRL: (state, referral) => {
      state.referral = referral;
    },
    SET_AVATAR: (state, avatar) => {
      state.avatar = avatar;
    },
    SET_ROLES: (state, roles) => {
      state.roles = roles;
    },
    SET_PERMISSIONS: (state, permissions) => {
      state.permissions = permissions;
    }
  },
  actions: {
    // 登录
    Login({
      commit
    }, userInfo) {
      const username = userInfo.username.trim();
      return new Promise((resolve, reject) => {
        Object(_api_login__WEBPACK_IMPORTED_MODULE_0__["login"])(username, userInfo.password).then(response => {
          const data = response.data;
          Object(_utils_auth__WEBPACK_IMPORTED_MODULE_1__["setToken"])(data.token, userInfo.keepLogin);
          commit('SET_TOKEN', data.token);
          commit('SET_NAME', data.user.username);
          commit('SET_REFERRL', data.user.referral);
          resolve(data);
        }).catch(error => {
          reject(error);
        });
      });
    },
    // 获取用户信息
    GetInfo({
      commit,
      state
    }) {
      return new Promise((resolve, reject) => {
        Object(_api_login__WEBPACK_IMPORTED_MODULE_0__["getInfo"])(state.token).then(response => {
          const data = response.data;
          if (data.permissions && data.permissions.length > 0) {
            // 验证返回的roles是否是一个非空数组
            commit('SET_NAME', data.user.username);
            commit('SET_PERMISSIONS', data.permissions);
            commit('SET_REFERRL', data.user.referral);
          } else {
            reject('Access Deny');
          }
          resolve(response);
        }).catch(error => {
          reject(error);
        });
      });
    },
    // 登出
    // LogOut({ commit, state }) {
    //   return new Promise((resolve, reject) => {
    //     logout(state.token).then(() => {
    //       commit('SET_TOKEN', '')
    //       commit('SET_ROLES', [])
    //       removeToken()
    //       resolve()
    //     }).catch(error => {
    //       reject(error)
    //     })
    //   })
    // },

    // 前端 登出
    FedLogOut({
      commit
    }) {
      return new Promise(resolve => {
        commit('SET_TOKEN', '');
        commit('SET_PERMISSIONS', []);
        Object(_utils_auth__WEBPACK_IMPORTED_MODULE_1__["removeToken"])();
        resolve();
      });
    }
  }
};
/* harmony default export */ __webpack_exports__["default"] = (user);
