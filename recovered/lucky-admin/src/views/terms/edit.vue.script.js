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
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");






/* harmony default export */ __webpack_exports__["default"] = ({
  data() {
    return {
      isEdit: false,
      submitLoading: false,
      activeLanguage: 'en-US',
      languages: [{
        code: 'en-US',
        name: 'English'
      }, {
        code: 'zh-TW',
        name: '繁体中文'
      }, {
        code: 'vi-VN',
        name: 'Tiếng Việt'
      }],
      form: {
        id: undefined,
        status: 1,
        priority: 0,
        version: '',
        translations: [{
          language: 'en-US',
          title: '',
          content: ''
        }, {
          language: 'zh-TW',
          title: '',
          content: ''
        }, {
          language: 'vi-VN',
          title: '',
          content: ''
        }]
      },
      rules: {
        status: [{
          required: true,
          message: this.$t('terms.selectStatus'),
          trigger: 'change'
        }],
        priority: [{
          required: true,
          message: this.$t('terms.inputPriority'),
          trigger: 'blur'
        }],
        version: [{
          max: 50,
          message: this.$t('terms.versionMax'),
          trigger: 'blur'
        }]
      }
    };
  },
  created() {
    const id = this.$route.params.id;
    if (id) {
      this.isEdit = true;
      this.loadDetail(id);
    }
  },
  methods: {
    loadDetail(id) {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_5__["default"])({
        url: "/api/admin/terms/detail",
        method: "get",
        params: {
          id
        }
      }).then(response => {
        const data = response.data;
        this.form = {
          id: data.id,
          status: data.status,
          priority: data.priority,
          version: data.version,
          translations: data.translations && data.translations.length > 0 ? data.translations : [{
            language: 'en-US',
            title: '',
            content: ''
          }, {
            language: 'zh-TW',
            title: '',
            content: ''
          }, {
            language: 'vi-VN',
            title: '',
            content: ''
          }]
        };
        this.languages.forEach(lang => {
          if (!this.form.translations.find(t => t.language === lang.code)) {
            this.form.translations.push({
              language: lang.code,
              title: '',
              content: ''
            });
          }
        });
      });
    },
    getTranslation(languageCode) {
      let translation = this.form.translations.find(t => t.language === languageCode);
      if (!translation) {
        translation = {
          language: languageCode,
          title: '',
          content: ''
        };
        this.form.translations.push(translation);
      }
      return translation;
    },
    getTranslationIndex(languageCode) {
      return this.form.translations.findIndex(t => t.language === languageCode);
    },
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        const translations = this.form.translations.filter(t => t.title || t.content);
        const enTranslation = translations.find(t => t.language === 'en-US');
        if (!enTranslation || !enTranslation.title || !enTranslation.content) {
          this.$message.error(this.$t('terms.englishTitleContentRequired'));
          this.submitLoading = false;
          return;
        }
        const data = {
          status: this.form.status,
          priority: this.form.priority,
          version: this.form.version,
          translations
        };
        if (this.isEdit) {
          data.id = this.form.id;
        }
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_5__["default"])({
          url: "/api/admin/terms/save",
          method: "post",
          data
        }).then(() => {
          this.$message.success(this.isEdit ? this.$t('common.updateSuccess') : this.$t('common.createSuccess'));
          this.goBack();
        }).finally(() => {
          this.submitLoading = false;
        });
      });
    },
    goBack() {
      this.$router.push({
        name: 'termsList'
      });
    }
  }
});
