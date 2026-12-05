# pi-theme-endfield

[![check](https://github.com/ymh0000123/pi-theme-endfield/actions/workflows/check.yml/badge.svg)](https://github.com/ymh0000123/pi-theme-endfield/actions/workflows/check.yml)
[![release](https://img.shields.io/github/v/release/ymh0000123/pi-theme-endfield?color=fff500&labelColor=101110)](https://github.com/ymh0000123/pi-theme-endfield/releases)
[![license](https://img.shields.io/badge/license-MIT-101110?labelColor=e8e8e2)](LICENSE)

《明日方舟：终末地》官网那套**工业编辑风**配色，移植成 [Pi Coding Agent](https://pi.dev) 的 TUI 主题：
奶油纸底、墨黑文字、一个用来做信号的高饱和强调色。

**5 套强调色 × 亮/暗 = 10 个主题**，每个都是一份完整的 Pi 主题 JSON（51 个必填令牌 + 5 个可选令牌全部填满）。

![色板总览](docs/palette.svg)

| 配色 | 主题（亮 / 暗） | 强调色·作填充 | 强调色·作文字（亮 / 暗） |
| --- | --- | --- | --- |
| 谷地黄（默认） | `endfield-valley-light` / `-dark` | `#fff500` | `#6b5d00` / `#fff500` |
| 武陵青 | `endfield-wuling-light` / `-dark` | `#14d0d0` | `#006a6a` / `#14d0d0` |
| 重燃赤 | `endfield-ember-light` / `-dark` | `#ff3b2e` | `#b01f14` / `#ff3b2e` |
| 浸蓝 | `endfield-abyss-light` / `-dark` | `#7d6fff` | `#2831cc` / `#8274fe` |
| 基石蓝 | `endfield-foundation-light` / `-dark` | `#4b93ff` | `#1b3fb0` / `#4b93ff` |

## 安装

```bash
# 从 GitHub（推荐）
pi install git:github.com/ymh0000123/pi-theme-endfield

# 只试一次，不写进设置
pi -e git:github.com/ymh0000123/pi-theme-endfield
```

也可以手动安装——把 `themes/*.json` 复制到 `~/.pi/agent/themes/` 即可（文件名必须等于主题名，Pi 按名字发现主题）。

## 启用

```text
/settings → Theme → 选一个 endfield-* 主题
```

或写进 `~/.pi/agent/settings.json`：

```json
{ "theme": "endfield-valley-dark" }
```

**跟随终端明暗自动切换**（Pi 用 `light/dark` 这个格式，主题名本身不能含 `/`）：

```json
{ "theme": "endfield-valley-light/endfield-valley-dark" }
```

单次运行指定：`pi --use-theme endfield-abyss-dark`。

> 热重载只覆盖 `~/.pi/agent/themes/` 下**当前激活**的那份主题文件；通过包安装的主题改动后需要 `/reload`。

## 设计语言

上游 [dsh-theme-endfield](https://github.com/ymh0000123/dsh-theme-endfield) 的三条规则原样搬过来：

1. **纸与墨是主体，强调色是信号。** 强调色只用在「需要被看见的那一处」——选中行、焦点边框、链接、关键字——不铺大面积。
2. **全直角。** 这一条在 TUI 里由终端自己决定，主题管不到；主题能做的是不引入任何圆润的中间色阶。
3. **数字等宽。** 同样由终端字体决定。

中性色（纸 / 墨 / 线）与五套强调色**逐值取自上游**，没有重新调色。差异只出现在下面「与上游色板的差异」一节列出的 20 处。

### 令牌怎么落位

| 角色 | 亮色 | 暗色 | 落在哪些 Pi 令牌 |
| --- | --- | --- | --- |
| 纸底 | `#e8e8e2` | `#101110` | `export.pageBg`；终端底色本身由终端决定 |
| 面板 | `#f2f2ec` | `#181a18` | `customMessageBg`、`toolPendingBg`、`export.cardBg` |
| 沉底块 | `#dcddd6` | `#1e201d` | `userMessageBg` |
| 细线 / 重线 | `#d8d9d5` / `#b6b8b3` | `#343633` / `#4a4d49` | `borderMuted` / `border`、`mdHr`、`scrollbarTrack` |
| 正文 / 次要 | `#101110` / `#4a4c48` | `#f5f5f0` / `#898d89` | `text`、`toolTitle` / `muted`、`toolOutput`、`thinkingText`、`mdQuote` |
| 强调色 | 见上表 | 见上表 | `accent`、`borderAccent`、`mdHeading`、`mdListBullet`、`syntaxKeyword`、`customMessageLabel`、`thinkingHigh` |
| 语义色 | 成功 `#246e32` / 错误 `#b32e26` / 警告 `#895520` | `#4fbf5c` / `#ff6b61` / `#ffb700` | `success`、`error`、`warning`、`toolDiff*`、`syntaxString`、`bashMode` |

语法高亮需要三个「非本套」的色相（否则关键字和函数会撞成一个颜色），取自同一组终末地 KV：
函数 = 基石蓝、类型 = 浸蓝、数字 = 谷地黄；本套自己的色相会让位（谷地黄主题的数字改用武陵青，
浸蓝主题的类型改用武陵青，基石蓝主题的函数改用武陵青）。字符串用成功绿，变量用正文色，注释用极弱档。

### 三处需要单独说明的决策

**1. 亮色下沉、暗色提亮。** 奶油纸底上 `#fff500` 不是一种配色选择，而是一次抹除——黄字压纸只有 1.07:1。
所以亮色模式里凡是「强调色当文字」的地方都换成同色相的深色档（上游已经算好：`#6b5d00` / `#006a6a` / `#b01f14` / `#2831cc` / `#1b3fb0`）。
暗色模式方向相反，底是近黑，强调色直接用原色。`scripts/lib/spec.mjs` 里的 `ensureContrast()` 把这条规则算法化了：
不达标就沿「亮色朝墨色 / 暗色朝纸色」推到达标为止。

**2. 色调是求解出来的，不是配出来的。** 选中底、搜索命中底、工具成功/失败底都是「强调色压进底色」的半透明色调，
比例被三条边界夹出来：期望比例（选中 100% > 搜索 55% > 信息 28%，三层必须拉开）、可见性上限（选中 1.3:1、搜索 1.55:1）、
可读性下限（前景必须能在它上面读出来）。结果是：

- 亮色谷地黄的选中底一路升到 **100%**——实心信号黄 + 墨字 16.5:1，正是上游「实心强调底 + 墨色字」的原话；
- 暗色谷地黄反过来被压到 **10%**——它的原色太亮，任何更重的比例都会把次要文字推到门槛以下；
- 亮色的搜索底与信息底改用上游的「作填充压在纸上」那一档（`--edge-accent-onpaper`），
  因为谷地黄原色比纸还亮，混进纸里只会更接近纸（实测 1.02:1，形同不存在）。

**3. 次要文字在色调上的门槛按「谁真的会画在这块底上」给。** Pi 会把整行套上 `selectedBg`
（会话列表、树选择器都是 `theme.bg("selectedBg", line)`），而行内已经带着 `dim` / `muted` / `accent` 着色的片段。
所以这三档必须能在色调上读出来，但它们本来就是次要信息——Pi 自己的内置主题也只保证 `text` 在面板上过 4.5。
门槛表在 `scripts/lib/spec.mjs` 的 `SURFACE_GUARD`：正文 4.5、次要 3.5、极弱 2.0、强调标记 3.0；
语义色只出现在工具框里，因此只有 `toolSuccessBg` / `toolErrorBg` 对它们要求 4.5。

**思考强度阶梯**（`thinkingOff` → `thinkingMax`）是「中性 → 本套色相 → 警报」，不是内置主题那种色相渐变：
前三档是线与灰，第四档是本套强调色的中间调，第五档是强调色，第六七档落到警告与错误。
中档没有照抄上游的流光亮带——那一档在暗色下比强调色本身更亮（浸蓝 `#c6bfff` 11.08:1 vs `#7d6fff` 6.94:1），
放进阶梯会把「更强」读成「更弱」，所以改为按对比度求解，落在低档与高档的正中间。

## 与上游色板的差异

10 个主题合计 **20 处上游值被调整**，其余全部逐值一致（明细见 [docs/derivation.md](docs/derivation.md)）：

| 调整 | 数量 | 原因 |
| --- | --- | --- |
| 亮色语义色 `#2f9e44` / `#ff3b30` / `#d9822b` → `#246e32` / `#b32e26` / `#895520` | 5 个亮色主题 × 3 = 15 | 上游给的是**色块**值；Pi 里这三个令牌是文字色，亮色原值在纸底上只有 3.16:1 |
| 暗色浸蓝 `#7d6fff` → `#8274fe` | 5 个暗色主题各 1 处 | 浸蓝是五套里最暗的一套，压在色调背景上不足门槛，沿自身色相提亮一档（上游自己也是这么处理它的） |

另有 80 个**派生量**（上游没有对应角色）：极弱文字档、滚动条灰、思考阶梯中档、五块色调。

## 对比度

每个前景令牌都对它**可能落在的每一个背景**验算（底色、面板、沉底块、选中底、搜索命中底、用户消息、hook 消息、工具三种状态），
实测表见 [docs/contrast.md](docs/contrast.md)。当前余量最小的三项是
`warning` 在 `toolSuccessBg` 上的 **4.53:1**（门槛 4.5:1）。`node scripts/check.mjs` 会把全部判据钉成断言，不达标即失败。

## 已知限制

- **亮色主题要求终端底色是浅色。** Pi 主题不能设置终端背景，而本主题的 `text` 用的是显式墨色 `#101110`（不是终端默认色），
  所以在深色终端里用亮色主题会不可读——用 `light/dark` 自动模式或直接选暗色主题。
- 直角与等宽数字由终端决定，主题无法干预。
- 256 色终端下颜色会被近似；建议开 truecolor。
- 主题对象是 strict 的：`colors` 里不能加自定义键，共享色值请放进 `vars`（本仓库已全部走 `vars`）。

## 开发

```bash
npm run build   # 生成 themes/*.json、docs/palette.svg、docs/contrast.md、docs/derivation.md
npm run check   # 结构 + 对比度 + 色调可见性 + 阶梯 + 与 spec 一致性
npm test        # 上面两步（CI 跑的就是它）
```

`themes/` 与 `docs/` 下除 `palette.svg` 外的产物都是**生成物**，不要手改——改 `scripts/lib/spec.mjs` 后重新 `build`。

```text
pi-theme-endfield/
├── themes/                  # 10 个主题 JSON（产物）
├── scripts/
│   ├── lib/spec.mjs         # 唯一事实来源：上游色板 + 令牌映射 + 对比度规则
│   ├── lib/report.mjs       # 结构校验与对比度报告（check 与 build 共用）
│   ├── build.mjs            # 生成 themes/ 与 docs/
│   └── check.mjs            # 断言
├── docs/                    # palette.svg / contrast.md / derivation.md（产物）
├── .github/workflows/check.yml
└── package.json             # pi.themes 指向 ./themes/*.json
```

## 许可

MIT。配色与设计语言来自 [dsh-theme-endfield](https://github.com/ymh0000123/dsh-theme-endfield)（同为 MIT），
风格参考《明日方舟：终末地》官网；本仓库与鹰角网络无关联。
