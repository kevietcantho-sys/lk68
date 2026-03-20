__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.error.cause.js */ "./node_modules/core-js/modules/es.error.cause.js");
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");


/* harmony default export */ __webpack_exports__["default"] = ({
  data() {
    const validatePass = (rule, value, callback) => {
      if (value.length < 6) {
        callback(new Error(this.$t('info.passwordMinLength')));
      } else {
        if (this.form.checkPass !== '') {
          this.$refs.form.validateField('password_new_confirm');
        }
        callback();
      }
    };
    const validatePass2 = (rule, value, callback) => {
      if (value.length < 6) {
        callback(new Error(this.$t('info.passwordMinLength')));
      } else if (value !== this.form.password_new) {
        callback(new Error(this.$t('info.passwordMismatch')));
      } else {
        callback();
      }
    };
    return {
      btnLoading: false,
      form: {
        username: '',
        password_old: '',
        password_new: '',
        password_new_confirm: ''
      },
      rule: {
        password_old: [{
          required: true,
          trigger: 'blur',
          message: this.$t('info.oldPasswordRequired')
        }],
        password_new: [{
          required: true,
          trigger: 'blur',
          validator: validatePass
        }],
        password_new_confirm: [{
          required: true,
          trigger: 'blur',
          validator: validatePass2
        }]
      }
    };
  },
  created() {
    this.form.username = this.$store.state.user.username;
  },
  methods: {
    saveData() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          this.btnLoading = true;
          Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
            url: '/api/admin/changePassword',
            method: 'post',
            data: this.form
          }).then(response => {
            this.btnLoading = false;
            this.$notify({
              title: this.$t('common.success'),
              message: this.$t('common.saveSuccess'),
              type: 'success',
              duration: 2000
            });
            // setTimeout(() => {
            //   this.$router.go(-1);//返回上一层
            // }, 500);
            this.$store.dispatch("FedLogOut").then(() => {
              location.reload(); // 为了重新实例化vue-router对象 避免bug
            });
          }).catch(err => {
            this.btnLoading = false;
          });
        }
      });
    },
    cancel() {
      this.$router.go(-1); //返回上一层
    }
  }
});
