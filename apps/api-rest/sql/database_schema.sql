SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for admin_log
-- ----------------------------
DROP TABLE IF EXISTS `admin_log`;
CREATE TABLE `admin_log` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(100) DEFAULT NULL COMMENT '标题',
  `admin_id` varchar(100) DEFAULT NULL COMMENT '操作人ID',
  `admin_username` varchar(255) DEFAULT NULL COMMENT '操作人账号',
  `request_url` varchar(255) DEFAULT NULL COMMENT '请求URL',
  `request_method` varchar(255) DEFAULT NULL COMMENT '请求方式',
  `request_data` text COMMENT '请求参数',
  `ip` varchar(255) DEFAULT NULL COMMENT 'ip地址',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`) USING BTREE,
  KEY `idx_admin_id` (`admin_id`) USING BTREE,
  KEY `idx_title` (`title`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for admin_permissions
-- ----------------------------
DROP TABLE IF EXISTS `admin_permissions`;
CREATE TABLE `admin_permissions` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `admin_id` int(11) unsigned NOT NULL COMMENT '管理员ID',
  `menu_id` int(11) unsigned NOT NULL COMMENT '菜单ID',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `idx_admin_id_menu_id` (`admin_id`,`menu_id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='权限';

-- ----------------------------
-- Table structure for admin_roles
-- ----------------------------
DROP TABLE IF EXISTS `admin_roles`;
CREATE TABLE `admin_roles` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `admin_id` int(11) unsigned NOT NULL COMMENT '管理员ID',
  `role_id` int(11) unsigned NOT NULL COMMENT '角色ID',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `idx_admin_id_role_id` (`admin_id`,`role_id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='管理员角色';

-- ----------------------------
-- Table structure for admin_wallet_adjustments
-- ----------------------------
DROP TABLE IF EXISTS `admin_wallet_adjustments`;
CREATE TABLE `admin_wallet_adjustments` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(10) unsigned NOT NULL,
  `admin_id` int(10) unsigned NOT NULL,
  `type` enum('deposit','increase','deduct') NOT NULL,
  `amount` decimal(20,3) NOT NULL,
  `before_balance` decimal(20,3) NOT NULL,
  `after_balance` decimal(20,3) NOT NULL,
  `wallet_log_id` int(10) unsigned DEFAULT NULL,
  `remark` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_admin_id` (`admin_id`),
  KEY `idx_type` (`type`),
  KEY `idx_created_at` (`created_at`),
  KEY `idx_user_type_created` (`user_id`,`type`,`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for admins
-- ----------------------------
DROP TABLE IF EXISTS `admins`;
CREATE TABLE `admins` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `username` varchar(20) NOT NULL COMMENT '账号',
  `password` varchar(255) NOT NULL COMMENT '密码',
  `referral` varchar(255) DEFAULT NULL COMMENT '邀请码',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `idx_username` (`username`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='管理员账号';

-- ----------------------------
-- Table structure for announcement_translations
-- ----------------------------
DROP TABLE IF EXISTS `announcement_translations`;
CREATE TABLE `announcement_translations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `announcement_id` int(11) NOT NULL COMMENT 'Foreign key to announcements table',
  `language` varchar(10) NOT NULL COMMENT 'Language code: en-US, zh-CN, zh-TW',
  `title` varchar(255) NOT NULL COMMENT 'Announcement title',
  `content` text NOT NULL COMMENT 'Announcement content in rich text format (HTML)',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_announcement_language` (`announcement_id`,`language`),
  KEY `idx_language` (`language`),
  KEY `idx_announcement_id` (`announcement_id`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='Announcement translations table';

-- ----------------------------
-- Table structure for announcements
-- ----------------------------
DROP TABLE IF EXISTS `announcements`;
CREATE TABLE `announcements` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `status` tinyint(4) NOT NULL DEFAULT '1' COMMENT 'Status: 0=disabled, 1=enabled',
  `priority` int(11) NOT NULL DEFAULT '0' COMMENT 'Display priority, higher value shows first',
  `type` tinyint(4) NOT NULL DEFAULT '0' COMMENT 'Announcement type: 0=general, 1=urgent, 2=maintenance, 3=promotion',
  `publish_time` datetime DEFAULT NULL COMMENT 'Publish start time',
  `created_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updated_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`),
  KEY `idx_status_priority` (`status`,`priority`),
  KEY `idx_publish_time` (`publish_time`),
  KEY `idx_type` (`type`),
  KEY `idx_status_type` (`status`,`type`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='Announcements table';

-- ----------------------------
-- Table structure for bet_options
-- ----------------------------
DROP TABLE IF EXISTS `bet_options`;
CREATE TABLE `bet_options` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `game_type_code` varchar(20) NOT NULL COMMENT 'Game type code',
  `bet_type` varchar(50) NOT NULL COMMENT 'Bet type (winner, big_small, total_points, etc.)',
  `bet_value` varchar(100) NOT NULL COMMENT 'Bet value (meron, big, 7, 1-2, etc.)',
  `name` varchar(100) NOT NULL COMMENT 'Display name',
  `odds` decimal(8,2) NOT NULL COMMENT 'Odds',
  `description` varchar(255) DEFAULT NULL COMMENT 'Description',
  `sort_order` int(11) DEFAULT '0' COMMENT 'Sort order',
  `status` tinyint(4) DEFAULT '1' COMMENT 'Status: 0=disabled, 1=enabled',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_game_type_value` (`game_type_code`,`bet_type`,`bet_value`),
  KEY `fk_bet_options_game_type` (`game_type_code`),
  KEY `idx_bet_type` (`bet_type`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='Bet options table';

-- ----------------------------
-- Table structure for cockfight_results
-- ----------------------------
DROP TABLE IF EXISTS `cockfight_results`;
CREATE TABLE `cockfight_results` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `round_id` int(11) unsigned NOT NULL COMMENT 'Game round ID',
  `winner` enum('meron','wala','bdd') DEFAULT NULL COMMENT 'Winner (matches bet_value)',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_round_id` (`round_id`),
  KEY `idx_winner_created` (`winner`,`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='Cockfight matches table';

-- ----------------------------
-- Table structure for customer_services
-- ----------------------------
DROP TABLE IF EXISTS `customer_services`;
CREATE TABLE `customer_services` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `type` varchar(50) NOT NULL COMMENT 'Service channel type (telegram, whatsapp, zalo, phone, etc.)',
  `name` varchar(100) NOT NULL COMMENT 'Display name',
  `link` varchar(255) NOT NULL COMMENT 'Contact link or identifier',
  `remark` varchar(255) DEFAULT NULL COMMENT 'Additional notes',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_type` (`type`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='Customer service contact channels';

-- ----------------------------
-- Table structure for deposit_order
-- ----------------------------
DROP TABLE IF EXISTS `deposit_order`;
CREATE TABLE `deposit_order` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` int(11) unsigned NOT NULL COMMENT '用户ID',
  `order_no` varchar(64) NOT NULL COMMENT '内部订单号',
  `out_order_no` varchar(64) DEFAULT NULL COMMENT '外部订单号（支付网关返回）',
  `amount` decimal(20,3) NOT NULL COMMENT '充值金额',
  `pay_amount` decimal(20,3) NOT NULL COMMENT '付款金额',
  `pay_currency` varchar(10) NOT NULL DEFAULT 'USD' COMMENT '付款币种',
  `pay_url` varchar(2000) DEFAULT NULL COMMENT '支付链接',
  `payment_gateway_id` int(11) unsigned DEFAULT NULL COMMENT '支付网关ID',
  `bank_code` varchar(255) DEFAULT NULL,
  `status` enum('pending','success','failed','expired') NOT NULL DEFAULT 'pending' COMMENT '充值状态',
  `paid_at` timestamp NULL DEFAULT NULL COMMENT '支付完成时间',
  `expired_at` timestamp NULL DEFAULT NULL COMMENT '过期时间',
  `remark` varchar(2000) DEFAULT NULL COMMENT '备注',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_order_no` (`order_no`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_payment_gateway_id` (`payment_gateway_id`),
  KEY `idx_status_created` (`status`,`created_at`),
  KEY `idx_out_order_no` (`out_order_no`),
  KEY `idx_paid_at` (`paid_at`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='充值订单表';

-- ----------------------------
-- Table structure for game_dealers
-- ----------------------------
DROP TABLE IF EXISTS `game_dealers`;
CREATE TABLE `game_dealers` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL COMMENT 'Dealer name',
  `avatar` varchar(255) DEFAULT NULL COMMENT 'Dealer avatar image URL',
  `description` text COMMENT 'Dealer description',
  `status` tinyint(4) DEFAULT '1' COMMENT 'Status: 0=disabled, 1=active',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Game dealers table';

-- ----------------------------
-- Table structure for game_hosts
-- ----------------------------
DROP TABLE IF EXISTS `game_hosts`;
CREATE TABLE `game_hosts` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(11) unsigned NOT NULL COMMENT 'User ID',
  `status` tinyint(4) DEFAULT '1' COMMENT 'Status: 0=disabled, 1=active',
  `is_online` tinyint(4) DEFAULT '0' COMMENT 'Online status: 0=offline, 1=online',
  `last_login_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Game hosts table';

-- ----------------------------
-- Table structure for game_rounds
-- ----------------------------
DROP TABLE IF EXISTS `game_rounds`;
CREATE TABLE `game_rounds` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `round_number` varchar(50) NOT NULL COMMENT 'Round number',
  `table_id` int(11) unsigned NOT NULL COMMENT 'Table ID',
  `host_id` int(11) unsigned DEFAULT NULL COMMENT 'Host ID',
  `dealer_id` int(11) unsigned DEFAULT NULL COMMENT 'Dealer ID',
  `game_type_code` varchar(20) NOT NULL COMMENT 'Game type code',
  `status` enum('waiting','betting','running','finished','cancelled') DEFAULT 'waiting' COMMENT 'Round status',
  `bet_start_time` timestamp NULL DEFAULT NULL COMMENT 'Betting start time',
  `bet_end_time` timestamp NULL DEFAULT NULL COMMENT 'Betting end time',
  `game_start_time` timestamp NULL DEFAULT NULL COMMENT 'Game start time',
  `game_end_time` timestamp NULL DEFAULT NULL COMMENT 'Game end time',
  `finish_time` timestamp NULL DEFAULT NULL COMMENT 'Finish time (when result is set)',
  `is_settled` tinyint(1) NOT NULL DEFAULT '0' COMMENT 'Is settled',
  `is_refunded` tinyint(1) NOT NULL DEFAULT '0' COMMENT 'Is refunded',
  `settle_time` timestamp NULL DEFAULT NULL COMMENT 'Settle time',
  `refund_time` timestamp NULL DEFAULT NULL COMMENT 'Refund completion time',
  `result_data` json DEFAULT NULL COMMENT 'Game result data',
  `total_bet_amount` decimal(20,3) DEFAULT '0.00' COMMENT 'Total bet amount',
  `total_win_amount` decimal(20,3) DEFAULT '0.00' COMMENT 'Total win amount',
  `total_loss_amount` decimal(20,3) DEFAULT '0.00' COMMENT 'Total loss amount',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_rounds_game_type_code` (`game_type_code`),
  KEY `idx_status` (`status`),
  KEY `idx_created_at` (`created_at`),
  KEY `fk_rounds_table_round_number` (`table_id`,`round_number`) USING BTREE,
  KEY `idx_is_settled` (`is_settled`),
  KEY `idx_table_status` (`table_id`,`status`),
  KEY `idx_settled_settle_time` (`is_settled`,`settle_time`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='Game rounds table';

-- ----------------------------
-- Table structure for game_types
-- ----------------------------
DROP TABLE IF EXISTS `game_types`;
CREATE TABLE `game_types` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL COMMENT 'Game name',
  `code` varchar(20) NOT NULL COMMENT 'Game code',
  `description` text COMMENT 'Game description',
  `icon` varchar(255) DEFAULT NULL COMMENT 'Game icon URL',
  `status` tinyint(4) DEFAULT '1' COMMENT 'Status: 0=disabled, 1=enabled',
  `sort_order` int(11) DEFAULT '0' COMMENT 'Sort order',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_code` (`code`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='Game types table';

-- ----------------------------
-- Table structure for key_value
-- ----------------------------
DROP TABLE IF EXISTS `key_value`;
CREATE TABLE `key_value` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `key` varchar(255) NOT NULL,
  `value` longtext NOT NULL,
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `idx_key` (`key`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 ROW_FORMAT=DYNAMIC;

-- ----------------------------
-- Table structure for live_rooms
-- ----------------------------
DROP TABLE IF EXISTS `live_rooms`;
CREATE TABLE `live_rooms` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `table_id` int(11) NOT NULL COMMENT 'Table ID',
  `name` varchar(100) NOT NULL COMMENT 'Live room name/route',
  `push_url` varchar(500) NOT NULL COMMENT 'Push stream URL',
  `pull_url` varchar(500) NOT NULL COMMENT 'Pull stream URL',
  `type` varchar(50) NOT NULL COMMENT 'Streaming provider type (aliyun, tencent, aws, etc.)',
  `status` tinyint(4) NOT NULL DEFAULT '1' COMMENT 'Status: 0=disabled, 1=enabled',
  `created_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updated_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`),
  KEY `idx_table_status` (`table_id`,`status`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for menus
-- ----------------------------
DROP TABLE IF EXISTS `menus`;
CREATE TABLE `menus` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL COMMENT '名称',
  `route` varchar(50) NOT NULL COMMENT '路由',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='菜单';

-- ----------------------------
-- Table structure for online_user_stats
-- ----------------------------
DROP TABLE IF EXISTS `online_user_stats`;
CREATE TABLE `online_user_stats` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `stat_hour` datetime NOT NULL COMMENT '统计小时（整点）',
  `max_online_users` int(11) NOT NULL DEFAULT '0' COMMENT '该小时内的最大在线用户数',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_stat_hour` (`stat_hour`),
  KEY `idx_stat_hour` (`stat_hour`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='在线用户统计（每小时最大值）';

-- ----------------------------
-- Table structure for password_resets
-- ----------------------------
DROP TABLE IF EXISTS `password_resets`;
CREATE TABLE `password_resets` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  KEY `password_resets_email_index` (`email`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------
-- Table structure for payment_gateway
-- ----------------------------
DROP TABLE IF EXISTS `payment_gateway`;
CREATE TABLE `payment_gateway` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `type` varchar(255) DEFAULT NULL,
  `name` varchar(100) NOT NULL COMMENT '支付网关名称',
  `merchant_code` varchar(100) NOT NULL COMMENT '商户号/商户代码',
  `api_host` varchar(255) DEFAULT NULL COMMENT 'API Host',
  `api_key` varchar(255) NOT NULL COMMENT 'API Key',
  `api_secret` varchar(255) NOT NULL COMMENT 'API Secret',
  `payment_code` varchar(50) DEFAULT NULL COMMENT 'Payment Code (deposit code)',
  `payout_code` varchar(50) DEFAULT NULL COMMENT 'Payout Code (withdraw code)',
  `channel_code` varchar(255) NOT NULL COMMENT 'channel code',
  `min_deposit` decimal(20,3) NOT NULL DEFAULT '0.00' COMMENT '单笔最小充值金额',
  `max_deposit` decimal(20,3) NOT NULL DEFAULT '0.00' COMMENT '单笔最大充值金额',
  `min_withdraw` decimal(20,3) NOT NULL DEFAULT '0.00' COMMENT '单笔最小提现金额',
  `max_withdraw` decimal(20,3) NOT NULL DEFAULT '0.00' COMMENT '单笔最大提现金额',
  `transaction_fee` decimal(20,3) NOT NULL DEFAULT '0.00' COMMENT '交易手续费',
  `deposit_banks` json DEFAULT NULL COMMENT '提现银行',
  `withdraw_banks` json DEFAULT NULL COMMENT '提现银行',
  `status` tinyint(4) NOT NULL DEFAULT '1' COMMENT '状态：0=禁用,1=启用',
  `created_at` timestamp NULL DEFAULT NULL COMMENT '创建时间',
  `updated_at` timestamp NULL DEFAULT NULL COMMENT '更新时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='支付网关配置表';

-- ----------------------------
-- Table structure for role_permissions
-- ----------------------------
DROP TABLE IF EXISTS `role_permissions`;
CREATE TABLE `role_permissions` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `role_id` int(11) unsigned NOT NULL COMMENT '角色ID',
  `menu_id` int(11) unsigned NOT NULL COMMENT '菜单ID',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='角色权限';

-- ----------------------------
-- Table structure for roles
-- ----------------------------
DROP TABLE IF EXISTS `roles`;
CREATE TABLE `roles` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(20) NOT NULL COMMENT '名称',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='角色';

-- ----------------------------
-- Table structure for round_bet_options
-- ----------------------------
DROP TABLE IF EXISTS `round_bet_options`;
CREATE TABLE `round_bet_options` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT COMMENT 'Primary key',
  `round_id` int(11) unsigned NOT NULL COMMENT 'Game round ID',
  `bet_option_id` int(11) unsigned NOT NULL COMMENT 'Bet option ID',
  `odds` decimal(8,2) NOT NULL COMMENT 'Odds for this round',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Created time',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Updated time',
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_round_bet_option` (`round_id`,`bet_option_id`),
  KEY `idx_round_id` (`round_id`),
  KEY `fk_round_bet_options_bet_option` (`bet_option_id`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='回合投注选项表（每回合独立赔率）';

-- ----------------------------
-- Table structure for settings
-- ----------------------------
DROP TABLE IF EXISTS `settings`;
CREATE TABLE `settings` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '配置项唯一键值',
  `display_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '配置项显示名',
  `value` longtext COLLATE utf8mb4_unicode_ci COMMENT '配置项的值',
  `details` text COLLATE utf8mb4_unicode_ci COMMENT '详情',
  `type` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'value 值的数据类型',
  `order` int(11) NOT NULL DEFAULT '1' COMMENT '由小到大顺序排列',
  `frontend` tinyint(4) NOT NULL DEFAULT '1' COMMENT 'Frontend 是否能直接通过通用接口直接访问',
  `weight` int(11) unsigned NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `settings_key_unique` (`key`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- ----------------------------
-- Table structure for sicbo_results
-- ----------------------------
DROP TABLE IF EXISTS `sicbo_results`;
CREATE TABLE `sicbo_results` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `round_id` int(11) unsigned NOT NULL COMMENT 'Game round ID',
  `dice1` tinyint(4) NOT NULL COMMENT 'Dice 1 value (1-6)',
  `dice2` tinyint(4) NOT NULL COMMENT 'Dice 2 value (1-6)',
  `dice3` tinyint(4) NOT NULL COMMENT 'Dice 3 value (1-6)',
  `total_points` tinyint(4) NOT NULL COMMENT 'Total points',
  `is_small` tinyint(4) DEFAULT '0' COMMENT 'Is small: 1=small, 0=big',
  `is_odd` tinyint(4) DEFAULT '0' COMMENT 'Is odd: 1=odd, 0=even',
  `is_triple` tinyint(4) DEFAULT '0' COMMENT 'Is triple: 0=no, 1=yes',
  `triple_number` tinyint(4) DEFAULT NULL COMMENT 'Triple number (1-6) or null',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_round_id` (`round_id`),
  KEY `idx_is_small` (`is_small`),
  KEY `idx_is_odd` (`is_odd`),
  KEY `idx_is_triple` (`is_triple`),
  KEY `idx_total_points` (`total_points`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='Sicbo game results table';

-- ----------------------------
-- Table structure for table_dealers
-- ----------------------------
DROP TABLE IF EXISTS `table_dealers`;
CREATE TABLE `table_dealers` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `table_id` int(11) unsigned NOT NULL COMMENT 'Table ID',
  `dealer_id` int(11) unsigned NOT NULL COMMENT 'Dealer ID',
  `is_active` tinyint(4) DEFAULT '1' COMMENT 'Is currently active: 0=inactive, 1=active',
  `shift_start` time DEFAULT NULL COMMENT 'Shift start time',
  `shift_end` time DEFAULT NULL COMMENT 'Shift end time',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_table_dealer` (`table_id`,`dealer_id`),
  KEY `fk_table_dealers_table` (`table_id`),
  KEY `fk_table_dealers_dealer` (`dealer_id`),
  KEY `idx_is_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Table dealers relationship';

-- ----------------------------
-- Table structure for table_hosts
-- ----------------------------
DROP TABLE IF EXISTS `table_hosts`;
CREATE TABLE `table_hosts` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `table_id` int(11) unsigned NOT NULL COMMENT 'Table ID',
  `host_id` int(11) unsigned NOT NULL COMMENT 'Host ID',
  `is_active` tinyint(4) DEFAULT '1' COMMENT 'Is currently active: 0=inactive, 1=active',
  `shift_start` time DEFAULT NULL COMMENT 'Shift start time',
  `shift_end` time DEFAULT NULL COMMENT 'Shift end time',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_table_host` (`table_id`,`host_id`),
  KEY `fk_table_hosts_table` (`table_id`),
  KEY `fk_table_hosts_host` (`host_id`),
  KEY `idx_is_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Table hosts relationship';

-- ----------------------------
-- Table structure for tables
-- ----------------------------
DROP TABLE IF EXISTS `tables`;
CREATE TABLE `tables` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL COMMENT 'Table name',
  `game_type_code` varchar(20) NOT NULL COMMENT 'Game type code',
  `started_at` timestamp NULL DEFAULT NULL COMMENT '直播/游戏开始时间',
  `ended_at` timestamp NULL DEFAULT NULL COMMENT '直播/游戏结束时间',
  `min_bet` decimal(20,3) DEFAULT '1.00' COMMENT 'Minimum bet amount',
  `max_bet` decimal(20,3) DEFAULT '10000.00' COMMENT 'Maximum bet amount',
  `status` tinyint(4) DEFAULT '0' COMMENT 'Status: 0=offline, 1=online',
  `is_deleted` tinyint(4) NOT NULL DEFAULT '0' COMMENT 'Soft delete: 0=not deleted, 1=deleted',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_status_live` (`status`),
  KEY `fk_tables_game_type` (`game_type_code`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='Gaming tables';

-- ----------------------------
-- Table structure for transactions
-- ----------------------------
DROP TABLE IF EXISTS `transactions`;
CREATE TABLE `transactions` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(11) unsigned NOT NULL COMMENT 'User ID',
  `type` enum('deposit','withdraw') NOT NULL COMMENT 'Transaction type',
  `amount` decimal(20,3) NOT NULL COMMENT 'Amount',
  `fee` decimal(20,3) DEFAULT '0.00' COMMENT 'Fee',
  `actual_amount` decimal(20,3) NOT NULL COMMENT 'Actual amount',
  `method` varchar(50) NOT NULL COMMENT 'Payment method',
  `status` enum('pending','processing','completed','failed','cancelled') DEFAULT 'pending' COMMENT 'Status',
  `order_no` varchar(100) NOT NULL COMMENT 'Order number',
  `third_party_no` varchar(100) DEFAULT NULL COMMENT 'Third party order number',
  `remark` text COMMENT 'Remark',
  `processed_at` timestamp NULL DEFAULT NULL COMMENT 'Processed time',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_order_no` (`order_no`),
  KEY `fk_transactions_user` (`user_id`),
  KEY `idx_status` (`status`),
  KEY `idx_type` (`type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Transactions table';

-- ----------------------------
-- Table structure for user_bank_account
-- ----------------------------
DROP TABLE IF EXISTS `user_bank_account`;
CREATE TABLE `user_bank_account` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` int(11) unsigned NOT NULL COMMENT '用户ID',
  `payment_gateway_id` int(11) unsigned NOT NULL COMMENT '支付网关ID',
  `bank_name` varchar(100) NOT NULL COMMENT '银行名称',
  `bank_code` varchar(100) NOT NULL COMMENT '银行编码',
  `account_name` varchar(100) NOT NULL COMMENT '开户人姓名',
  `account_number` varchar(64) NOT NULL COMMENT '银行账号',
  `ifsc_code` varchar(50) DEFAULT NULL COMMENT 'IFSC/SWIFT代码',
  `branch_name` varchar(100) DEFAULT NULL COMMENT '开户行网点',
  `is_default` tinyint(4) NOT NULL DEFAULT '0' COMMENT '是否默认账户：0=否,1=是',
  `status` tinyint(4) NOT NULL DEFAULT '1' COMMENT '状态：0=禁用,1=启用',
  `is_deleted` tinyint(4) NOT NULL DEFAULT '0' COMMENT '是否删除：0=否,1=是',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_is_deleted` (`is_deleted`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='用户银行卡账户表';

-- ----------------------------
-- Table structure for user_bets
-- ----------------------------
DROP TABLE IF EXISTS `user_bets`;
CREATE TABLE `user_bets` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(11) unsigned NOT NULL COMMENT 'User ID',
  `table_id` int(11) unsigned NOT NULL COMMENT 'Table ID',
  `round_id` int(11) unsigned NOT NULL COMMENT 'Game round ID',
  `bet_option_id` int(11) unsigned NOT NULL COMMENT 'Bet option ID',
  `bet_amount` decimal(20,3) NOT NULL COMMENT 'Bet amount',
  `odds` decimal(8,2) NOT NULL COMMENT 'Odds at bet time',
  `potential_win` decimal(20,3) NOT NULL DEFAULT '0.00' COMMENT 'Potential win amount',
  `potential_loss` decimal(20,3) NOT NULL DEFAULT '0.00' COMMENT 'Potential win amount',
  `actual_win` decimal(20,3) NOT NULL DEFAULT '0.00' COMMENT 'Actual win amount',
  `actual_loss` decimal(20,3) NOT NULL DEFAULT '0.00' COMMENT 'Actual win amount',
  `status` enum('pending','win','lose','cancelled','refund') DEFAULT 'pending' COMMENT 'Bet status',
  `bet_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Bet time',
  `settle_time` timestamp NULL DEFAULT NULL COMMENT 'Settlement time',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_bets_option` (`bet_option_id`),
  KEY `idx_user_status` (`user_id`,`status`),
  KEY `idx_table_round` (`table_id`,`round_id`),
  KEY `idx_round_status` (`round_id`,`status`),
  KEY `idx_user_bet_time` (`user_id`,`bet_time`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='User bets table';

-- ----------------------------
-- Table structure for user_invitation_log
-- ----------------------------
DROP TABLE IF EXISTS `user_invitation_log`;
CREATE TABLE `user_invitation_log` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `be_invite_user_id` int(11) NOT NULL,
  `be_invite_user_is_bind_social_media` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '被邀请用户绑定社媒',
  `is_reward_invite_user` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '是否奖励邀请用户任务',
  `is_reward_invite_user_bind_social_media` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '是否奖励邀请用户绑定社媒任务',
  `is_reward_be_invite_user` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '是否奖励被邀请用户',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `idx_user_id` (`user_id`,`be_invite_user_id`) USING BTREE,
  UNIQUE KEY `idx_be_invite_user_id` (`be_invite_user_id`) USING BTREE,
  KEY `idx_user_id_created_at` (`user_id`,`created_at`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='用户邀请日志表';

-- ----------------------------
-- Table structure for user_login_logs
-- ----------------------------
DROP TABLE IF EXISTS `user_login_logs`;
CREATE TABLE `user_login_logs` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(11) unsigned DEFAULT NULL COMMENT 'User ID',
  `account` varchar(255) NOT NULL COMMENT 'Account',
  `ip_address` varchar(45) DEFAULT NULL COMMENT 'Login IP address',
  `user_agent` text COMMENT 'User agent string',
  `login_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Login time',
  `status` enum('success','failed') DEFAULT 'success' COMMENT 'Login status',
  `failure_reason` varchar(255) DEFAULT NULL COMMENT 'Failure reason (if failed)',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_ip_address` (`ip_address`),
  KEY `idx_login_time` (`login_time`),
  KEY `idx_status` (`status`),
  KEY `idx_user_status_time` (`user_id`,`status`,`login_time`),
  KEY `idx_account_status` (`account`,`status`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='User login logs table';

-- ----------------------------
-- Table structure for user_password_change_logs
-- ----------------------------
DROP TABLE IF EXISTS `user_password_change_logs`;
CREATE TABLE `user_password_change_logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `triggered_by` enum('user','admin','system') NOT NULL DEFAULT 'user',
  `admin_id` int(11) DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text,
  `remark` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_created_at` (`created_at`),
  KEY `idx_triggered_by` (`triggered_by`),
  KEY `idx_admin_id` (`admin_id`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for user_password_reset_logs
-- ----------------------------
DROP TABLE IF EXISTS `user_password_reset_logs`;
CREATE TABLE `user_password_reset_logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `triggered_by` enum('user','admin','system') NOT NULL DEFAULT 'user',
  `admin_id` int(11) DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text,
  `remark` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_created_at` (`created_at`),
  KEY `idx_triggered_by` (`triggered_by`),
  KEY `idx_admin_id` (`admin_id`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for user_wallet
-- ----------------------------
DROP TABLE IF EXISTS `user_wallet`;
CREATE TABLE `user_wallet` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(11) unsigned NOT NULL COMMENT 'User ID',
  `balance` decimal(20,3) unsigned NOT NULL DEFAULT '0.00' COMMENT 'Current balance',
  `frozen_balance` decimal(20,3) unsigned NOT NULL DEFAULT '0.00' COMMENT 'Frozen balance (pending bets)',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='User balance table';

-- ----------------------------
-- Table structure for user_wallet_logs
-- ----------------------------
DROP TABLE IF EXISTS `user_wallet_logs`;
CREATE TABLE `user_wallet_logs` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(11) unsigned NOT NULL COMMENT 'User ID',
  `type` enum('deposit','withdraw','bet','win','refund','bonus','penalty') NOT NULL COMMENT 'Transaction type',
  `amount` decimal(20,3) NOT NULL COMMENT 'Amount',
  `before` decimal(20,3) NOT NULL COMMENT 'Balance before',
  `after` decimal(20,3) NOT NULL COMMENT 'Balance after',
  `related_id` int(11) unsigned DEFAULT NULL COMMENT 'Related ID (e.g., bet ID)',
  `related_type` varchar(50) DEFAULT NULL COMMENT 'Related type',
  `description` varchar(255) DEFAULT NULL COMMENT 'Description',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_created_at` (`created_at`),
  KEY `idx_related` (`related_type`,`related_id`),
  KEY `idx_user_type` (`user_id`,`type`),
  KEY `idx_user_created` (`user_id`,`created_at`),
  KEY `idx_type_created` (`type`,`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='User wallet logs table';

-- ----------------------------
-- Table structure for users
-- ----------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `nickname` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '昵称',
  `username` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `realname` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '电子邮箱',
  `phone` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机号码',
  `country_code` varchar(10) DEFAULT '' COMMENT 'Country Code',
  `password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '密码',
  `transaction_password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '交易密码',
  `avatar` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '头像',
  `gender` tinyint(1) DEFAULT NULL COMMENT '性别，0未设置1男2女',
  `is_active` tinyint(1) NOT NULL DEFAULT '1' COMMENT '是否正常：1.正常 0.冻结',
  `last_login_at` timestamp NULL DEFAULT NULL COMMENT '最后登录时间',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `parent_id` int(11) DEFAULT NULL COMMENT '父级id',
  `referral` varchar(255) DEFAULT NULL COMMENT '推荐人',
  `invitation_code` varchar(255) NOT NULL COMMENT '邀请码',
  `invitation_num` int(11) unsigned NOT NULL DEFAULT '0' COMMENT '邀请数量',
  `ip` varchar(255) DEFAULT NULL COMMENT 'IP',
  `country` varchar(255) DEFAULT NULL COMMENT '国家',
  `city` varchar(255) DEFAULT NULL COMMENT '城市',
  `is_del` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '是否删除',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `idx_email` (`email`) USING BTREE,
  KEY `idx_created_at` (`created_at`) USING BTREE,
  KEY `idx_parent_id` (`parent_id`),
  KEY `idx_referral` (`referral`),
  KEY `idx_invitation_code` (`invitation_code`),
  KEY `idx_username` (`username`),
  KEY `idx_phone` (`phone`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 ROW_FORMAT=DYNAMIC;

-- ----------------------------
-- Table structure for withdraw_order
-- ----------------------------
DROP TABLE IF EXISTS `withdraw_order`;
CREATE TABLE `withdraw_order` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` int(11) unsigned NOT NULL COMMENT '用户ID',
  `order_no` varchar(64) NOT NULL COMMENT '内部订单号',
  `out_order_no` varchar(64) DEFAULT NULL COMMENT '外部订单号（支付网关返回）',
  `amount` decimal(20,3) NOT NULL COMMENT '输入金额',
  `pay_amount` decimal(20,3) NOT NULL COMMENT '付款金额',
  `pay_currency` varchar(10) NOT NULL DEFAULT 'USD' COMMENT '付款币种',
  `payment_gateway_id` int(11) unsigned DEFAULT NULL COMMENT '支付网关ID',
  `bank_account_id` int(11) unsigned DEFAULT NULL COMMENT '用户银行卡账户ID',
  `status` enum('pending','processing','submitted','success','failed','canceled') NOT NULL DEFAULT 'pending' COMMENT '提现状态',
  `requested_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '提现申请时间',
  `processed_at` timestamp NULL DEFAULT NULL COMMENT '处理完成时间',
  `error_msg` varchar(2000) DEFAULT NULL COMMENT '错误消息',
  `remark` varchar(2000) DEFAULT NULL COMMENT '备注（失败原因等）',
  `is_deleted` tinyint(4) NOT NULL DEFAULT '0' COMMENT '是否删除：0=否,1=是',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_order_no` (`order_no`),
  KEY `idx_payment_gateway_id` (`payment_gateway_id`),
  KEY `idx_bank_account_id` (`bank_account_id`),
  KEY `idx_status_created` (`status`,`created_at`),
  KEY `idx_user_status` (`user_id`,`status`),
  KEY `idx_out_order_no` (`out_order_no`),
  KEY `idx_is_deleted` (`is_deleted`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COMMENT='提现订单表';

SET FOREIGN_KEY_CHECKS = 1;
