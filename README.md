# 额度信息 · Account balance

一个轻量的 DeepSeek Harness 插件：在侧栏底部常驻显示当前登录账户的余额，点开即可查看额度详情并快速前往用量或充值页面。

![额度信息面板](assets/preview-dialog.png)

## 功能

- 在侧栏底部显示可用余额，并随账户钱包变化自动更新。
- 面板展示主余额和大于零的赠送余额，打开时以及打开期间每分钟自动读取一次。
- 提供「查看用量明细」「去充值」「刷新」和关闭操作，并显示最近一次成功读取的时间。
- 支持简体中文和 English，外观跟随 Harness 的明暗主题。
- 仅使用本机已登录的 DeepSeek 账户，不保存凭据、不收集遥测，也不发起模型请求。

## 安装

需要已安装 [DeepSeek Harness](https://github.com/deepseek-ai/DeepSeek-Harness) 并登录 DeepSeek 账户。在 DSH CLI 中执行：

```sh
dsh plugin add github:realmetalkk/dsh-quota-info
```

如果使用命名 profile，可在 `plugin` 后加上 `--profile <name>`，例如：

```sh
dsh plugin --profile web add github:realmetalkk/dsh-quota-info
```

安装后在插件页确认「额度信息」已启用，侧栏底部就会出现余额入口。本仓库是完整可安装的 bundle，没有构建步骤或第三方运行时依赖。

## 截图

侧栏入口：

![侧栏余额入口](assets/preview-main.png)

## 兼容性与限制

- 在 Windows 版 DeepSeek Harness `0.3.0-rc.5` 上验证。
- 仅显示账户接口返回的 CNY/USD 钱包余额；不含 API Key 余额、赠送余额为零的钱包或个人消费估算。
- 在会显示折叠图标栏的布局中，入口收成钱包图标；在直接隐藏底部区域的布局（例如当前 Windows 标题栏折叠状态）中，展开侧栏后即可看到入口。
- 用量明细和充值按钮会把对应链接交给浏览器打开；账户、登录与支付始终由 DeepSeek 官方页面处理。
- 停用插件后，侧栏入口与额度面板会一并移除。

---

## English

Keep the signed-in DeepSeek account balance visible at the bottom of the DeepSeek Harness sidebar. Select the **Balance** row to open the wallet panel.

The panel shows the available balance and any positive bonus wallets, with **Usage details**, **Top up**, **Refresh**, and close actions. It reads the account when the plugin loads, when the panel opens, and once a minute while the panel stays open. The last successful read time is shown in the panel.

### Install

Requires DeepSeek Harness and a signed-in DeepSeek account. Install this complete, build-free bundle from GitHub:

```sh
dsh plugin add github:realmetalkk/dsh-quota-info
```

For a named profile, add the profile flag after `plugin`, for example:

```sh
dsh plugin --profile web add github:realmetalkk/dsh-quota-info
```

Enable **Account balance** on the Plugins page if it is not already active. The balance row then appears at the bottom of the sidebar.

### Screenshot

![Account balance sidebar entry](assets/preview-main.png)

### Compatibility and limitations

- Tested on DeepSeek Harness `0.3.0-rc.5` on Windows.
- Shows only CNY/USD wallets returned by the account API. It does not include API-key balances, zero-value bonus wallets, or personal spending estimates.
- On layouts that expose a collapsed icon rail, the entry becomes a wallet icon. Layouts that hide the footer while collapsed, such as the current Windows titlebar layout, show the entry again when the sidebar is expanded.
- Usage and top-up buttons hand their links to the browser. Accounts, sign-in, and payments remain on DeepSeek's official pages.
- Turning the plugin off removes both the sidebar entry and the panel.

The plugin uses the host's public account UI service. It stores no credentials, includes no telemetry, and makes no model requests.

## License

[MIT](LICENSE)
