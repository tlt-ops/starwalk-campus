# 星月行纪 · A Journey Under the Stars

**放学了，绕点远路吧。**

《星月行纪》是一款以广东碧桂园学校为原型的免费单人漫游游戏。沿着树荫走过广场，在门廊下看行人经过，或坐进车里，打开雨刷，等一场雷雨过去。没有规定路线，也没有赶着要完成的任务。

![Life88 广场实机画面](plaza.webp)

[宣传网站](https://tlt-ops.github.io/starwalk-campus/) · [Windows](https://github.com/tlt-ops/starwalk-campus/releases/tag/v88.0) · [Mac 下载](https://github.com/tlt-ops/starwalk-campus/releases/tag/mac-r79)

## 102 版开发预览 · 建筑沙盒

[观看 20.5 秒 UE5 实录](https://tlt-ops.github.io/starwalk-campus/physics102.mp4)（脚本操作，原速，含闪光和撞击声）。本次测试中，首次命中有 3 块脱落，连续命中后累计 21 块。约第 13 秒单独按 J 演示整组倒塌，随后按 R 复原。分块连接、地面和碰撞均为游戏近似，不能用于真实建筑分析。

Windows Life88 和 Mac R79 仍可下载，均不包含 102 版沙盒或生存玩法。

[30 秒预告《放学之后》](https://tlt-ops.github.io/starwalk-campus/rush93.mp4) · [60 秒历代宣传片](https://tlt-ops.github.io/starwalk-campus/trailer92.mp4) · [21 秒生存实录](https://tlt-ops.github.io/starwalk-campus/survival-live.mp4)

新预告为脚本操作的 UE5 实机变速混剪，00:10 展示局部破坏，00:16 展示生存模式。两项玩法仍在本地测试，公开下载包暂未包含。连续实录保留原速。

出镜模型：[Hatsune Miku / 雨宮レン](https://sketchfab.com/3d-models/hatsune-miku-92448dece7d2479c8169bd5620057cf9)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，调整动画及配色；原角色 Crypton Future Media, Inc.）、[Microsoft Rocketbox](Licenses/Microsoft-Rocketbox-MIT.md)。

## macOS 13+ · R79 离线 WebGL 测试版

下载 `Campus-WebGL-macOS-Universal.zip`（约 196 MB），解压后双击「星月行纪 · 离线漫游」。包含 Apple 芯片和 Intel 两种架构。启动器在本机打开默认浏览器，需支持 WebGL 2 并开启硬件加速。存档保存在浏览器本地站点数据中。

Mac 版采用 R79 网页场景，玩法与 UE5 版不同。未经 Apple 开发者签名、公证或 Mac 实机验证，系统可能阻止启动。[查看 SHA-256](Mac-SHA256.txt)

## Windows x64 · Life88 下载与启动

1. 先阅读[用户协议](EULA-zh.txt)和[第三方声明](ThirdPartyNotices.txt)。同意后，从本仓库 **Releases → Life88** 下载 `StarWalk88.zip.001` 和 `StarWalk88.zip.002`。GitHub 自动生成的 Source code 仅含宣传站。
2. 把两卷放在同一文件夹，保持文件名不变。用 [7-Zip](https://www.7-zip.org/) 解压第一卷，或将 `Merge88.cmd` 放在同一目录，双击合并并校验，再完整解压生成的 ZIP。[查看 SHA-256](SHA256SUMS.txt)
3. 双击 `StarWalk88\CGSCampus.exe`，保留两个子目录及 `Walk88.bin`。首次加载可能较慢，无需安装虚幻编辑器。

建议 Windows 11 x64，DX12，支持 Shader Model 6.6 原子操作的显卡（如 RTX 20、RX 6000、Intel Arc A 系列或更新型号），预留 9 GB。若缺少 VCRUNTIME 或 MSVCP，请安装[微软 x64 运行库](https://aka.ms/vc14/vc_redist.x64.exe)。

## 漫游指南

| 活动 | 按键 |
| --- | --- |
| 探索 | WASD 移动，M 地点，I 室内，F 互动，B 返回户外 |
| 驾驶 | V 上车，WASD 驾驶，C 视角，空格刹车，G 雨刷，F 下车 |
| 天气 | T 切换时段与天气，Y 雷雨，U 雨伞 |
| 记录与玩耍 | H 隐藏界面，P 拍照，X 积木，R 重置 |
| 设置 | O 设置，F3 帧率 |

**雷雨含闪电，光敏玩家请先按 O 关闭闪光。**

![门廊书窗](book.webp)

Life88 使用 UE5.9 和软件 Lumen，仅提供 Windows x64 离线版。行人与背景车辆沿预设路线移动。宣传片收录早期网页版与 UE5 画面，部分玩法如赛道仅见于旧版。

本作品为非官方艺术模拟。室内、设施及路线含创作处理，请勿用于实际导航或应急疏散。

环境素材来自 Poly Haven（CC0），访客采用 Microsoft Rocketbox（MIT），字形许可见 [OFL](OFL.txt)。更多说明见包内 Licenses 目录。仓库收录宣传站、预告与下载说明，完整 UE 工程未公开。
