__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.find.js */ "./node_modules/core-js/modules/es.iterator.find.js");
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.iterator.for-each.js */ "./node_modules/core-js/modules/es.iterator.for-each.js");
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");





/* harmony default export */ __webpack_exports__["default"] = ({
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: 'success',
        draft: 'gray',
        deleted: 'danger'
      };
      return statusMap[status];
    }
  },
  data() {
    return {
      list: null,
      total: null,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 10
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: this.$t('common.edit'),
        create: this.$t('common.add')
      },
      dialogPvVisible: false,
      pvData: [],
      form: {
        id: '',
        name: '',
        menu_ids: []
      },
      rules: {
        name: [{
          required: true,
          message: this.$t('role.nameRequired'),
          trigger: 'change'
        }],
        menu_ids: [{
          type: 'array',
          required: true,
          message: this.$t('role.permissionsRequired'),
          trigger: 'change'
        }]
      },
      //权限复选框
      checkAll: false,
      isIndeterminate: false,
      permissions: [],
      btnLoading: false
    };
  },
  computed: {
    groupedPermissions() {
      const groups = {};
      this.permissions.forEach(permission => {
        const parts = permission.route.split('.');
        const groupKey = parts[0];
        if (!groups[groupKey]) {
          // 查找对应的一级菜单作为标题
          const parentMenu = this.permissions.find(p => p.route === groupKey);
          groups[groupKey] = {
            title: parentMenu ? parentMenu.name : groupKey,
            children: []
          };
        }

        // 只有子菜单才添加到children中
        if (parts.length > 1) {
          groups[groupKey].children.push(permission);
        }
      });
      return groups;
    }
  },
  created() {
    this.getPermissionAll();
    this.getList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
        url: '/api/admin/role/list',
        method: 'get',
        params: this.listQuery
      }).then(response => {
        this.list = response.data.data;
        this.total = response.data.total;
        this.listLoading = false;
      });
    },
    getPermissionAll() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
        url: '/api/admin/menu/all',
        method: 'get',
        params: {}
      }).then(response => {
        this.permissions = response.data;
      });
    },
    handleFilter() {
      this.listQuery.page = 1;
      this.getList();
    },
    handleSizeChange(val) {
      this.listQuery.limit = val;
      this.getList();
    },
    handleCurrentChange(val) {
      this.listQuery.page = val;
      this.getList();
    },
    resetForm() {
      this.form = {
        id: '',
        name: '',
        menu_ids: []
      };
      this.checkAll = false;
      this.isIndeterminate = false;
      this.btnLoading = false;
    },
    handleCreate() {
      this.resetForm();
      this.dialogStatus = 'create';
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs['form'].clearValidate();
      });
    },
    handleUpdate(row) {
      this.resetForm();
      let form = Object.assign({}, row); // copy obj
      let permissions = [];
      for (let i = 0; i < form.role_permission.length; i++) {
        permissions.push(form.role_permission[i].menu_id);
      }
      form.menu_ids = permissions;
      this.handleCheckedPermissionsChange(form.menu_ids);
      this.form = form;
      this.dialogStatus = 'update';
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs['form'].clearValidate();
      });
    },
    saveData() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          this.btnLoading = true;
          Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
            url: '/api/admin/role/save',
            method: 'post',
            data: this.form
          }).then(response => {
            this.btnLoading = false;
            this.dialogFormVisible = false;
            this.$notify({
              title: this.$t('common.success'),
              message: this.$t('common.saveSuccess'),
              type: 'success',
              duration: 2000
            });
            this.getList();
          }).catch(err => {
            this.btnLoading = false;
          });
        }
      });
    },
    handleDelete(row) {
      this.$notify({
        title: this.$t('common.success'),
        message: this.$t('common.deleteSuccess'),
        type: 'success',
        duration: 2000
      });
      const index = this.list.indexOf(row);
      this.list.splice(index, 1);
    },
    handleCheckAllChange(val) {
      let checkedPermissions = [];
      if (val) {
        for (let i = 0; i < this.permissions.length; i++) {
          checkedPermissions.push(this.permissions[i].id);
        }
      }
      this.form.menu_ids = checkedPermissions;
      this.isIndeterminate = false;
    },
    handleCheckedPermissionsChange(value) {
      let checkedCount = value.length;
      this.checkAll = checkedCount === this.permissions.length;
      this.isIndeterminate = checkedCount > 0 && checkedCount < this.permissions.length;
    },
    handleDel(val) {
      this.$confirm(this.$t('role.confirmDelete'), this.$t('common.warning'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel'),
        type: 'warning'
      }).then(() => {
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
          url: '/api/admin/role/delete',
          method: 'post',
          data: {
            id: val
          }
        }).then(() => {
          this.getList();
          this.$message({
            type: 'success',
            message: this.$t('common.deleteSuccess')
          });
        });
      }).catch(() => {
        this.$message({
          type: 'info',
          message: this.$t('common.cancelled')
        });
      });
    }
  }
});
