# 配置与 API

## `new HumanFilter(thresholdMs)`

创建一个验证器实例。

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `thresholdMs` | `number` | `20` | 最低执行耗时（毫秒）。验证任务耗时必须大于此值才会通过。 |

```js
import { HumanFilter } from './humanFilter.js'

const filter = new HumanFilter(30)
```

## `verify()`

```ts
verify(): Promise<boolean>
```

调用后，库会：

1. 将内联 Worker 脚本包装为 `Blob`。
2. 创建 `Worker` 并开始任务计时。
3. 分配包含 10,000,000 个 `Float64` 元素的数组，并填充随机数。
4. 执行 50,000 次基于 `BigInt` 的计算。
5. 收到 Worker 消息后终止 Worker，并比较实际耗时与 `thresholdMs`。

当 Worker 成功完成且 `duration > thresholdMs` 时返回 `true`；Worker 报告失败、执行过快或超时则返回 `false`。库内安全超时为 5 秒。

## 运行环境要求

实现依赖浏览器提供的 `Blob`、`Worker`、`URL.createObjectURL`、`performance.now()` 和 `BigInt`。项目没有后端 API，也没有 Node.js 服务端运行入口；请在支持这些 Web API 的浏览器页面中使用。

::: warning 资源开销
验证会主动制造内存压力和计算负载。请在目标设备上测试，并根据实际情况设置阈值；不要在没有告知用户或没有性能评估的情况下高频重复调用。
:::
