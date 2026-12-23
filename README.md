# AI 脚本面板（jiaobenmax）

把 105 个 Adobe Illustrator 脚本收进一个可停靠的 CEP 面板：按功能分 8 组，支持中文/英文搜索和收藏，点一下就跑，不用再翻「文件 - 脚本 - 其他脚本」。

## 来源与授权

- 脚本来自 **Sergey Osokin** 的开源项目 [creold/illustrator-scripts](https://github.com/creold/illustrator-scripts)，**MIT 协议**。
- 本项目是它的衍生作品：脚本逻辑基本未改动，只做了这几件事——包一层 IIFE 隔离壳（避免 105 个脚本的全局 `main()` 互相覆盖）、界面中文化、修复个别上游小问题、加一个 CEP 面板外壳（`index.html` / `css` / `js`）。
- 每个 `jsx/p*.jsx` 文件头都保留了原作者署名和 MIT 声明；完整的许可证文本见根目录 [LICENSE](LICENSE)。
- 与上游作者无隶属关系，也未获得其背书。

## 安装（Windows）

1. 完全退出 Illustrator（任务管理器里确认没有 `Illustrator.exe`）。
2. 双击 `安装.bat`。
3. 启动 Illustrator，菜单 **窗口 - 扩展功能 - AI 脚本面板**。

安装脚本会把面板复制到 `%APPDATA%\Adobe\CEP\extensions\jiaobenmax`，并写入 `HKCU\Software\Adobe\CSXS.8~13` 的 `PlayerDebugMode=1`（未签名扩展必须开这个）。卸载用 `卸载.bat`。

要求：Illustrator 2018（22.0）及以上；Windows。Mac 需要手动把整个目录放到 `~/Library/Application Support/Adobe/CEP/extensions/jiaobenmax/` 并开启 PlayerDebugMode。

## 目录结构

```
jiaobenmax/
├─ 安装.bat / 卸载.bat         Windows 安装、卸载
├─ 使用说明.txt                详细使用说明（中文）
├─ VERSION.txt                 版本号
├─ CSXS/manifest.xml           CEP 扩展清单
├─ index.html / css / js       面板界面与逻辑
└─ jsx/
   ├─ _runner.jsx              调度器：接收路径 → evalFile，错误回传面板
   ├─ p001 ~ p105              105 个脚本（已包隔离壳）
   └─ OffsetObjects_Style.ai   p051 OffsetObjects 依赖的图形样式
```

## 加自己的脚本

1. 把 `.jsx` 放进 `jsx/`，文件名用英文。
2. 在 `js/scripts-data.js` 的 `scripts` 数组里加一条：
   `{"id":"p106","file":"p106_my.jsx","name":"我的脚本","en":"MyScript","group":"name","ui":false}`
3. 重启 Illustrator。分组可选：`ab` / `color` / `path` / `stroke` / `text` / `name` / `file` / `xform`。

## 许可

MIT。脚本版权归 Sergey Osokin 所有，详见 [LICENSE](LICENSE)。
