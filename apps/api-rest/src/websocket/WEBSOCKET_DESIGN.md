# WebSocket 交互设计文档

## 概述

本文档定义了线下游戏线上直播的WebSocket交互协议，包括订阅主题(Topics)和消息类型(Types)。

## 游戏流程

1. 用户连接WebSocket → 登录认证
2. 用户加入游戏桌子 → 订阅桌子频道
3. 游戏回合创建 → 等待状态
4. 开盘(开始下注) → 下注阶段
5. 用户下注 → 下注确认
6. 封盘(停止下注) → 游戏进行中
7. 开奖(设置结果) → 游戏结束
8. 结算 → 派奖/退款

---

## 一、订阅主题 (Subscription Topics)

### 1. `table:{tableId}` - 游戏桌子频道

订阅指定游戏桌子的所有实时消息

- **订阅时机**: 用户进入游戏桌子时
- **推送内容**: 回合状态变化、下注通知、结果通知等

### 2. `user:{userId}` - 用户个人频道

订阅用户个人相关消息

- **订阅时机**: 用户登录后自动订阅
- **推送内容**: 下注确认、中奖通知、余额变动等

---

## 二、客户端 → 服务端 消息类型（5种）

### 1. `login` - 用户登录/认证

```typescript
{
  type: 'login',
  data: {
    token: string           // JWT token（后端解析token获取userId）
  }
}
```

**响应**:

```typescript
{
  type: 'login_success',
  data: {
    userId: number,
    username: string,
    balance: number,
    frozenBalance: number,
    subscriptionId: string  // 用户频道订阅ID: user:123
  }
}
// 或
{
  type: 'error',
  data: {
    code: string,
    message: string
  }
}
```

---

### 2. `subscribe` - 订阅桌子

```typescript
{
  type: 'subscribe',
  topic: 'table',
  data: {
    tableId: number
  }
}
```

**响应**:

```typescript
{
  type: 'subscribed',
  topic: 'table',
  data: {
    subscriptionId: string,  // 订阅ID: table:1
    tableInfo: {             // 桌子信息
      id: number,
      name: string,
      gameType: string,
      minBet: number,
      maxBet: number,
      isLive: boolean,
      currentRound?: {       // 当前进行中的回合信息
        id: number,
        roundNumber: string,
        status: 'waiting' | 'betting' | 'running' | 'finished',
        betStartTime?: string,
        betEndTime?: string,
        remainingSeconds?: number,
        totalBetAmount: number
      }
    }
  }
}
```

---

### 3. `unsubscribe` - 取消订阅桌子

```typescript
{
  type: 'unsubscribe',
  topic: 'table',
  data: {
    tableId: number
  }
}
```

**响应**:

```typescript
{
  type: 'unsubscribed',
  topic: 'table'
}
```

---

### 4. `place_bet` - 用户下注

```typescript
{
  type: 'place_bet',
  data: {
    roundId: number,
    betOptionId: number,     // 下注选项ID
    betAmount: number        // 下注金额
  }
}
```

**响应**: 见服务端推送 `bet_placed` (成功) 或 `error` (失败)

---

### 5. `ping` - 心跳检测

```typescript
{
  type: 'ping'
}
```

**响应**:

```typescript
{
  type: 'pong'
}
```

---

## 三、服务端 → 客户端 推送消息（14种）

### 推送消息与订阅主题对应关系

#### A. 推送到 `table:{tableId}` 订阅者（桌子频道 - 9种）

所有订阅了该桌子的用户都会收到这些消息：

1. `round_created` - 新回合创建
2. `betting_started` - 开盘（开始下注）
3. `betting_countdown` - 下注倒计时
4. `table_bet_update` - 桌子下注统计更新
5. `betting_stopped` - 封盘（停止下注）
6. `game_result` - 游戏结果（开奖）
7. `round_settled` - 回合结算完成
8. `round_cancelled` - 回合取消
9. `table_status_changed` - 桌子状态变化

#### B. 推送到 `user:{userId}` 订阅者（用户个人频道 - 5种）

只推送给特定用户本人：

1. `bet_placed` - 下注成功（个人）
2. `bet_settled` - 个人下注结算
3. `bet_refunded` - 下注退款（个人）
4. `balance_updated` - 余额变动通知
5. `error` - 错误消息（操作失败时）

---

### A. 桌子频道推送消息详情

#### 1. `round_created` - 新回合创建

**推送对象**: 订阅了 `table:{tableId}` 的所有用户

```typescript
{
  type: 'round_created',
  data: {
    roundId: number,
    roundNumber: string,
    tableId: number,
    status: 'waiting',
    gameType: string,
    hostId?: number,
    dealerId?: number,
    createdAt: string
  }
}
```

---

#### 2. `betting_started` - 开盘（开始下注）

**推送对象**: 订阅了 `table:{tableId}` 的所有用户

```typescript
{
  type: 'betting_started',
  data: {
    roundId: number,
    roundNumber: string,
    status: 'betting',
    betStartTime: string,
    betEndTime: string,
    remainingSeconds: number,     // 剩余秒数
    betOptions: Array<{           // 下注选项列表
      id: number,
      name: string,
      odds: number,
      betType: string,
      betValue: string,
      description?: string
    }>
  }
}
```

---

#### 3. `betting_countdown` - 下注倒计时

**推送对象**: 订阅了 `table:{tableId}` 的所有用户
**推送频率**: 每5秒推送，最后10秒每秒推送

```typescript
{
  type: 'betting_countdown',
  data: {
    roundId: number,
    remainingSeconds: number,
    totalBetAmount: number       // 当前总下注金额
  }
}
```

---

#### 4. `table_bet_update` - 桌子下注统计更新

**推送对象**: 订阅了 `table:{tableId}` 的所有用户
**推送时机**: 有新的下注时（防抖处理，避免频繁推送）

```typescript
{
  type: 'table_bet_update',
  data: {
    roundId: number,
    totalBetAmount: number,
    betStats?: {                  // 各选项下注统计（可选，看业务是否要显示）
      [betOptionId: string]: {
        totalAmount: number,
        betCount: number
      }
    }
  }
}
```

---

#### 5. `betting_stopped` - 封盘（停止下注）

**推送对象**: 订阅了 `table:{tableId}` 的所有用户

```typescript
{
  type: 'betting_stopped',
  data: {
    roundId: number,
    status: 'running',
    gameStartTime: string,
    message: '已封盘，请等待开奖'
  }
}
```

---

#### 6. `game_result` - 开奖（游戏结果）

**推送对象**: 订阅了 `table:{tableId}` 的所有用户

```typescript
// 斗鸡游戏结果
{
  type: 'game_result',
  data: {
    roundId: number,
    roundNumber: string,
    gameType: 'cockfight',
    status: 'finished',
    result: {
      winner: 'meron' | 'wala' | 'draw',
      matchNumber: string,
      cockAName: string,
      cockBName: string,
      matchDuration: number
    },
    gameEndTime: string
  }
}

// 骰子游戏结果
{
  type: 'game_result',
  data: {
    roundId: number,
    roundNumber: string,
    gameType: 'sicbo',
    status: 'finished',
    result: {
      dice1: number,
      dice2: number,
      dice3: number,
      totalPoints: number,
      isSmall: boolean,
      isOdd: boolean,
      isTriple: boolean,
      tripleNumber?: number
    },
    gameEndTime: string
  }
}
```

---

#### 7. `round_settled` - 回合结算完成

**推送对象**: 订阅了 `table:{tableId}` 的所有用户

```typescript
{
  type: 'round_settled',
  data: {
    roundId: number,
    totalWinAmount: number,
    totalBetAmount: number,
    winnerCount: number
  }
}
```

---

#### 8. `round_cancelled` - 回合取消

**推送对象**: 订阅了 `table:{tableId}` 的所有用户

```typescript
{
  type: 'round_cancelled',
  data: {
    roundId: number,
    status: 'cancelled',
    reason: string,
    refundCount: number          // 退款笔数
  }
}
```

---

#### 9. `table_status_changed` - 桌子状态变化

**推送对象**: 订阅了 `table:{tableId}` 的所有用户

```typescript
{
  type: 'table_status_changed',
  data: {
    tableId: number,
    isLive: boolean,
    status: number,              // 0=disabled, 1=enabled
    message: string
  }
}
```

---

### B. 用户个人频道推送消息详情

#### 1. `bet_placed` - 下注成功

**推送对象**: 订阅了 `user:{userId}` 的用户本人

```typescript
{
  type: 'bet_placed',
  data: {
    betId: number,
    roundId: number,
    roundNumber: string,
    betOptionId: number,
    betOptionName: string,
    betAmount: number,
    odds: number,
    potentialWin: number,
    balance: number,             // 更新后的余额
    frozenBalance: number,       // 更新后的冻结余额
    betTime: string
  }
}
```

---

#### 2. `bet_settled` - 个人下注结算

**推送对象**: 订阅了 `user:{userId}` 的用户本人

```typescript
{
  type: 'bet_settled',
  data: {
    betId: number,
    roundId: number,
    roundNumber: string,
    status: 'win' | 'lose',
    actualWin: number,           // 实际赢得金额（lose时为0）
    balance: number,             // 更新后的余额
    frozenBalance: number,       // 更新后的冻结余额
    settleTime: string
  }
}
```

---

#### 3. `bet_refunded` - 下注退款

**推送对象**: 订阅了 `user:{userId}` 的用户本人

```typescript
{
  type: 'bet_refunded',
  data: {
    betId: number,
    roundId: number,
    roundNumber: string,
    refundAmount: number,
    balance: number,             // 更新后的余额
    frozenBalance: number,
    reason: string
  }
}
```

---

#### 4. `balance_updated` - 余额变动通知

**推送对象**: 订阅了 `user:{userId}` 的用户本人

```typescript
{
  type: 'balance_updated',
  data: {
    balance: number,
    frozenBalance: number,
    changeAmount: number,        // 变动金额（正数为增加，负数为减少）
    changeType: 'bet' | 'win' | 'refund' | 'deposit' | 'withdraw',
    relatedId?: number,
    description: string
  }
}
```

---

#### 5. `error` - 错误消息

**推送对象**: 发送请求的用户

```typescript
{
  type: 'error',
  data: {
    code: string,                // 错误码
    message: string,             // 错误信息
    requestType?: string,        // 触发错误的请求类型
    details?: any
  }
}
```

**常见错误码**:

- `INVALID_TOKEN`: 无效的token
- `ROUND_NOT_FOUND`: 回合不存在
- `BETTING_CLOSED`: 下注已关闭
- `INSUFFICIENT_BALANCE`: 余额不足
- `BET_LIMIT_EXCEEDED`: 超出下注限额
- `INVALID_BET_OPTION`: 无效的下注选项
- `ALREADY_SUBSCRIBED`: 已订阅
- `NOT_SUBSCRIBED`: 未订阅
- `TABLE_OFFLINE`: 桌子已离线
- `NOT_AUTHENTICATED`: 未认证

---

## 四、订阅关系说明

### SubscriptionTopics 数组内容

```typescript
const SubscriptionTopics = [
  'table',       // 游戏桌子
  'user'         // 用户个人
];
```

### subscriptionId 格式

- 桌子订阅: `table:1` (tableId=1)
- 用户订阅: `user:456` (userId=456)

### ClientSubscription 扩展

```typescript
interface ClientSubscription {
  client: WebSocket;
  userId: number;                    // 用户ID（登录后设置，默认0表示未登录）
  subscriptions: Set<string>;        // 订阅的ID集合，如 ["table:1", "user:456"]
  authenticated: boolean;            // 是否已认证
  username?: string;                 // 用户名
}
```

---

## 五、实现注意事项

### 1. 认证流程

- 用户连接后必须先发送 `login` 消息进行认证
- 认证成功后自动订阅 `user:{userId}` 频道
- 未认证用户只能发送 `login` 和 `ping` 消息

### 2. 订阅管理

- 用户可以同时订阅多个桌子
- 订阅桌子后自动接收该桌子的所有推送
- 离开桌子时应该发送 `unsubscribe` 消息
- 用户个人频道在登录后自动订阅，无需手动订阅

### 3. 下注限制

- 下注前检查用户余额
- 下注前检查回合状态（必须是 `betting` 状态）
- 下注前检查时间（不能超过 `betEndTime`）
- 下注金额必须在桌子的 `minBet` 和 `maxBet` 之间

### 4. 推送优化

- `betting_countdown` 倒计时可以每5秒推送一次，最后10秒每秒推送
- `table_bet_update` 可以防抖处理，避免频繁推送（如2秒内合并推送）
- 大量用户时使用 Redis Pub/Sub 进行消息分发

### 5. 错误处理

- 所有错误统一通过 `error` 消息返回给用户个人频道
- 捕获并处理所有异常，避免服务端崩溃
- 记录详细的错误日志便于排查

### 6. 性能考虑

- 使用 Redis 缓存活跃回合信息
- 使用 Redis 缓存下注统计数据
- 考虑使用消息队列处理结算任务
- 使用 PubSub 机制实现多实例消息同步

---

## 六、HTTP API vs WebSocket 职责划分

### HTTP API 负责（初始数据加载）

- 获取游戏桌子列表
- 获取下注选项列表（按游戏类型）
- 获取历史下注记录（分页）
- 获取历史游戏回合记录（分页）
- 获取用户余额（非实时）
- 获取桌子详情

### WebSocket 负责（实时推送）

- 实时回合状态变化
- 实时下注通知
- 实时倒计时
- 实时开奖结果
- 实时余额变动
- 实时桌子状态变化

---

## 七、测试场景

### 1. 正常流程测试

- 登录 → 订阅桌子 → 等待开盘 → 下注 → 封盘 → 开奖 → 结算

### 2. 异常流程测试

- 未登录就下注
- 余额不足下注
- 封盘后下注
- 重复下注
- 断线重连
- 回合取消退款

### 3. 并发测试

- 多用户同时下注
- 多用户订阅同一桌子
- 高频下注压力测试

---

## 八、客户端集成示例

```typescript
// 连接WebSocket
const ws = new WebSocket('ws://localhost:3000');

// 1. 登录
ws.send(JSON.stringify({
  type: 'login',
  data: {
    token: 'your-jwt-token'
  }
}));

// 2. 订阅桌子
ws.send(JSON.stringify({
  type: 'subscribe',
  topic: 'table',
  data: {
    tableId: 1
  }
}));

// 3. 下注
ws.send(JSON.stringify({
  type: 'place_bet',
  data: {
    roundId: 456,
    betOptionId: 789,
    betAmount: 100
  }
}));

// 4. 接收消息
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);

  switch (message.type) {
    // 桌子频道消息
    case 'betting_started':
      console.log('开始下注', message.data);
      showBettingUI(message.data.betOptions);
      startCountdown(message.data.remainingSeconds);
      break;

    case 'betting_countdown':
      updateCountdown(message.data.remainingSeconds);
      updateTotalBet(message.data.totalBetAmount);
      break;

    case 'betting_stopped':
      console.log('停止下注');
      disableBettingUI();
      break;

    case 'game_result':
      console.log('游戏结果', message.data.result);
      showGameResult(message.data);
      break;

    // 用户个人频道消息
    case 'bet_placed':
      console.log('下注成功', message.data);
      updateBalance(message.data.balance, message.data.frozenBalance);
      addBetToList(message.data);
      break;

    case 'bet_settled':
      console.log('结算完成', message.data);
      updateBalance(message.data.balance, message.data.frozenBalance);
      if (message.data.status === 'win') {
        showWinNotification(message.data.actualWin);
      }
      break;

    case 'balance_updated':
      console.log('余额变动', message.data);
      updateBalance(message.data.balance, message.data.frozenBalance);
      break;

    case 'error':
      console.error('错误', message.data);
      showErrorMessage(message.data.message);
      break;
  }
};

// 5. 心跳检测（每30秒）
setInterval(() => {
  ws.send(JSON.stringify({ type: 'ping' }));
}, 30000);

// 6. 离开桌子时取消订阅
ws.send(JSON.stringify({
  type: 'unsubscribe',
  topic: 'table',
  data: {
    tableId: 1
  }
}));
```

---

## 总结

### 客户端发送的消息类型（5种）

1. `login` - 登录认证
2. `subscribe` - 订阅桌子
3. `unsubscribe` - 取消订阅桌子
4. `place_bet` - 下注
5. `ping` - 心跳

### 服务端推送的消息类型（14种）

**桌子频道 (9种)**:

1. `round_created` - 新回合创建
2. `betting_started` - 开始下注
3. `betting_countdown` - 下注倒计时
4. `table_bet_update` - 桌子下注统计
5. `betting_stopped` - 停止下注
6. `game_result` - 游戏结果
7. `round_settled` - 回合结算
8. `round_cancelled` - 回合取消
9. `table_status_changed` - 桌子状态变化

**用户个人频道 (5种)**:

1. `bet_placed` - 下注成功
2. `bet_settled` - 个人结算
3. `bet_refunded` - 下注退款
4. `balance_updated` - 余额变动
5. `error` - 错误消息

### 订阅主题（2种）

1. `table:{tableId}` - 游戏桌子频道（手动订阅）
2. `user:{userId}` - 用户个人频道（登录后自动订阅）
