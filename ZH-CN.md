# aVIary 简体中文便携版（非官方汉化）

基于上游 [CrumbleCode/aVIary](https://github.com/CrumbleCode/aVIary) 源码构建的简体中文版，MIT 许可证不变。  
本仓库是上游的 fork，`main` 分支 = 上游同版本代码 + 汉化提交；每次上游发版后同步、补译、重新构建即可继续覆盖升级。

## 这是什么

- **界面汉化**：`app/src/i18n/zh.json` 覆盖上游 `en.json` 的全部 410 条文案（含 6 组复数键），并新增 2 条汉化版说明。
- **自动识别中文**：系统语言为中文时默认显示中文；也可在 设置 → 外观 → 语言 里选择「简体中文」。
- **单文件便携版**：交付物是 `aviary.exe` 一个文件（Tauri 前端资源已内嵌），无需安装，放到任意文件夹双击即可运行。
- **停用官方自动更新**：官方更新包是英文版，自动安装会把汉化的 `aviary.exe` 覆盖掉。本版在 `AppUpdateProvider` 中跳过更新检查，设置 → 更新 面板改为显示说明文字；升级方式见下。
- **数据位置不变**：配置、模组库、缓存仍保存在 `%LOCALAPPDATA%\aviary`（或用环境变量 `AVIARY_HOME` 指定到别处，实现完全便携），与官方版共用同一份数据。
- **没有汉化的部分**：模组名称、简介、使用说明、更新日志、扩展标签来自官方签名的模组列表（aVIary-registry，只有 en / nl），无法在客户端翻译，仍显示英文 / 荷兰文；模组作者写的说明同理。

## 安装 / 覆盖升级

1. 关闭 aVIary（托盘 / 任务栏退出，确认进程 `aviary.exe` 已结束）。
2. 用下载的汉化版 `aviary.exe` 覆盖原来的 `aviary.exe`（例如 `F:\game\mod\aVIary\aviary.exe`）。
3. 重新启动即可。设置、已装模组、缓存都在 `%LOCALAPPDATA%\aviary`，不会丢。

> 官方更新提示已在本版停用，不会再被英文版自动覆盖。上游发新版本后，等本仓库的 Actions 重新构建出同版本汉化 exe，再按上面步骤覆盖即可。

## 汉化改动清单

| 文件 | 改动 |
| --- | --- |
| `app/src/i18n/zh.json` | 新增：简体中文语言包（412 键） |
| `app/src/i18n/index.ts` | 注册 `zh` 资源；`Lang` 增加 `'zh'`；`systemLanguage()` 识别 `zh*`；`resolveLanguage()` 接受 `'zh'` |
| `app/src/screens/Settings.tsx` | 语言下拉新增「简体中文」；更新面板改为便携版说明（不再检查更新） |
| `app/src/update/AppUpdateProvider.tsx` | `LOCAL_ZH_BUILD = true`：跳过自动 / 手动更新检查，防止官方英文包覆盖汉化 exe |
| `app/src/i18n/en.json`、`nl.json` | 新增 2 个汉化版说明键 `settings.zhBuild` / `settings.zhBuildHint`（保持三语键一致） |
| `scripts/check-zh-i18n.mjs` | 校对脚本：对比 en/zh 的键、占位符、空值 |
| `.github/workflows/build-zh-portable.yml` | GitHub Actions：`windows-latest` 上 `npx tauri build --no-bundle` 出便携 exe，打 `v*-zh*` 标签时自动发 Release |

## 上游更新后怎么续汉化

```powershell
git fetch upstream --tags
git merge upstream/main            # 或把汉化提交 rebase 到新 tag 上
node scripts/check-zh-i18n.mjs     # 列出 zh.json 缺的新键 / 占位符不一致
# 把缺的新键补译进 app/src/i18n/zh.json
git commit -am "zh: sync with upstream vX.Y.Z"
git push origin main
```

推送后 Actions 自动构建；要发正式下载，打一个 `vX.Y.Z-zh.N` 标签即可（例如 `v0.1.20-zh.1`），工作流会把 `aVIary_X.Y.Z_zh-CN_portable.exe` 和 `SHA256SUMS.txt` 挂到 Release 上。

## 构建方式

`.github/workflows/build-zh-portable.yml`（也可本地 `workflow_dispatch` 触发）：

1. `app/`：`npm ci` → `npm run lint` → `npm test` → `npm run build`（Vite 打包进 `app/dist`）
2. `app/`：`npx tauri build --no-bundle` → 产物 `target/release/aviary.exe`
3. 复制为 `aVIary_<version>_zh-CN_portable.exe`，附 SHA-256，上传 artifact；`refs/tags/v*-zh*` 时创建 Release

## 说明

- 本仓库为非官方汉化，与 CrumbleCode 无关；问题请先对照上游原版复现。
- 原版项目、许可证与免责声明见 [README.md](README.md) 与 [LICENSE](LICENSE)。