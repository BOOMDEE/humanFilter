# 快速开始

## 安装

项目当前以单文件 ES Module 形式提供，没有 npm 包发布流程。将仓库根目录的 `humanFilter.js` 下载或复制到你的项目目录，然后从页面代码中导入。

```text
你的项目/
├─ humanFilter.js
└─ index.html
```

页面需要以支持 ES Modules 的方式加载脚本，例如使用 `<script type="module">`。

## 最小示例

```html
<script type="module">
  import { HumanFilter } from './humanFilter.js'

  const hfr = new HumanFilter(30)
  const isHuman = await hfr.verify()

  if (!isHuman) {
    console.warn('检测到异常请求')
    window.location.replace('about:blank')
  } else {
    console.log('验证通过，欢迎访问')
  }
</script>
```

`verify()` 返回 `Promise<boolean>`：任务成功完成且耗时大于阈值时返回 `true`，否则返回 `false`。

## 阈值怎么选？

构造函数参数单位为毫秒。源码默认值为 `20`；项目 README 建议从 `20–50ms` 范围开始，再根据目标页面和运行环境调整。阈值过低可能放过执行过快的自动化环境，阈值过高则可能误伤性能较弱或受限的设备。

## 页面内示例

仓库中的 `index.html` 还提供了一个独立演示：它直接创建 Worker，在页面上显示“验证通过”、耗时或失败状态。该演示使用 20ms 阈值和 10 秒超时；库 API 本身使用 5 秒安全超时，二者不要混淆。
