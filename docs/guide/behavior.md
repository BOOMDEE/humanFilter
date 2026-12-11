# 实现原理与限制

## 工作方式

humanFilter 将验证逻辑放入动态创建的 Web Worker，避免主线程直接执行计算。Worker 先创建并填充大型 `Float64Array`，随后执行一段 `BigInt` 计算；主线程使用 `performance.now()` 测量从发送消息到收到结果的时间。

只有同时满足以下条件才会通过：

- Worker 消息中的 `success` 为 `true`；
- 实际耗时严格大于实例的 `thresholdMs`。

Worker 出错、5 秒内没有完成，或耗时小于等于阈值，都会返回 `false`。

## 它不是什么

- 不是服务端验证，也不会向服务器发送验证结果。
- 不是加密证明或不可伪造的挑战响应。
- 不能单独阻止能够运行和修改浏览器 JavaScript 的攻击者。
- 不替代登录鉴权、CSRF 防护、限流、WAF 或服务端风控。

## 部署建议

README 建议将脚本放在 HTML `<head>` 较靠前的位置，以便尽早完成审计。若需要降低源码可读性，可以在发布前对 `workerScript` 部分使用 Webpack 或 Terser 混淆；这不会改变客户端代码可被分析的根本事实。
