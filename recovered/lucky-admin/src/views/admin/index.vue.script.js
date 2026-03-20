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
      btnLoading: false,
      listQuery: {
        page: 1,
        limit: 10
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: this.$t('admin.edit'),
        create: this.$t('admin.add')
      },
      dialogPvVisible: false,
      pvData: [],
      form: {
        id: undefined,
        username: '',
        password: '',
        referral: '',
        role_ids: [],
        menu_ids: [],
        table_id: null,
        allow_change_odds_trigger: false
      },
      rules: {
        create: {
          username: [{
            required: true,
            message: this.$t('admin.usernameRequired'),
            trigger: 'change'
          }],
          password: [{
            required: true,
            message: this.$t('admin.passwordRequired'),
            trigger: 'change'
          }]
        },
        update: {
          username: [{
            required: true,
            message: this.$t('admin.usernameRequired'),
            trigger: 'change'
          }]
        }
      },
      //角色复选框
      checkAllRoles: false,
      isIndeterminateRoles: false,
      allRoles: [],
      //权限复选框
      checkAllPermissions: false,
      isIndeterminatePermissions: false,
      allPermissions: [],
      //按钮提交loading
      // btnLoading: false,
      h5Url: '',
      gameTables: []
    };
  },
  computed: {
    groupedPermissions() {
      const groups = {};
      this.allPermissions.forEach(permission => {
        const parts = permission.route.split('.');
        const groupKey = parts[0];
        if (!groups[groupKey]) {
          // 查找对应的一级菜单作为标题
          const parentMenu = this.allPermissions.find(p => p.route === groupKey);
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
    },
    permissionRouteMap() {
      const map = {};
      this.allPermissions.forEach(permission => {
        map[permission.id] = permission.route || '';
      });
      return map;
    }
  },
  created() {
    this.getList();
    this.getRoleAll();
    this.getPermissionAll();
    this.getGameTables();
  },
  methods: {
    getList() {
      this.listLoading = true;
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
        url: '/api/admin/list',
        method: 'get',
        params: this.listQuery
      }).then(response => {
        this.list = response.data.data;
        this.total = response.data.total;
        this.listLoading = false;
      });
    },
    getRoleAll() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
        url: '/api/admin/role/all',
        method: 'get',
        params: {}
      }).then(response => {
        this.allRoles = response.data;
      });
    },
    getPermissionAll() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
        url: '/api/admin/menu/all',
        method: 'get',
        params: {}
      }).then(response => {
        this.allPermissions = response.data;
      });
    },
    getGameTables() {
      Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
        url: '/api/admin/game/tables',
        method: 'get',
        params: {}
      }).then(response => {
        this.gameTables = response.data || [];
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
        username: '',
        password: '',
        referral: '',
        role_ids: [],
        menu_ids: [],
        table_id: null,
        allow_change_odds_trigger: false
      }, this.btnLoading = false;
      this.checkAllRoles = false;
      this.isIndeterminateRoles = false;
      this.checkAllPermissions = false;
      this.isIndeterminatePermissions = false;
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
      let roles = [];
      let permissions = [];
      for (let i = 0; i < form.admin_role.length; i++) {
        roles.push(form.admin_role[i].role_id);
      }
      for (let i = 0; i < form.admin_permission.length; i++) {
        permissions.push(form.admin_permission[i].menu_id);
      }
      this.handleCheckedRolesChange(form.admin_role);
      this.handleCheckedPermissionsChange(form.admin_permission);
      form.menu_ids = permissions;
      form.role_ids = roles;
      form.table_id = form.table_id || null;
      form.allow_change_odds_trigger = !!form.allow_change_odds_trigger;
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
            url: '/api/admin/save',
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
            location.reload();
          }).catch(err => {
            this.btnLoading = false;
          });
        }
      });
    },
    handleDel(val) {
      this.$confirm(this.$t('admin.confirmDelete'), this.$t('common.warning'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel'),
        type: 'warning'
      }).then(() => {
        Object(_utils_request__WEBPACK_IMPORTED_MODULE_4__["default"])({
          url: '/api/admin/delete',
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
    },
    handleCheckAllRolesChange(val) {
      let checkedRoles = [];
      if (val) {
        for (let i = 0; i < this.allRoles.length; i++) {
          checkedRoles.push(this.allRoles[i].id);
        }
      }
      this.form.role_ids = checkedRoles;
      this.isIndeterminateRoles = false;
    },
    handleCheckedRolesChange(value) {
      let checkedCount = value.length;
      this.checkAllRoles = checkedCount === this.allRoles.length;
      this.isIndeterminateRoles = checkedCount > 0 && checkedCount < this.allRoles.length;
    },
    handleCheckAllPermissionsChange(val) {
      let checkedPermissions = [];
      if (val) {
        for (let i = 0; i < this.allPermissions.length; i++) {
          checkedPermissions.push(this.allPermissions[i].id);
        }
      }
      this.form.menu_ids = checkedPermissions;
      this.isIndeterminatePermissions = false;
    },
    handleCheckedPermissionsChange(value) {
      let checkedCount = value.length;
      this.checkAllPermissions = checkedCount === this.allPermissions.length;
      this.isIndeterminatePermissions = checkedCount > 0 && checkedCount < this.allPermissions.length;
    },
    getTableName(id) {
      const table = this.gameTables.find(table => table.id === id);
      return table ? table.name : '';
    }
  }
});
