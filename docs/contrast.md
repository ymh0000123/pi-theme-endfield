# 对比度实测

> 本文件由 `node scripts/build.mjs` 生成，请勿手改。
> 判据与 `node scripts/check.mjs` 完全一致：每个前景令牌对它**可能落在的每一个背景**
> （底色、选中底、搜索命中底、用户消息、hook 消息、工具三种状态）取最低值。

门槛：正文类 4.5:1（AA），`dim` / `syntaxComment` / `borderAccent` 3:1（非文字或刻意弱化）。

### endfield-valley-light

| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |
| --- | --- | --- | --- | --- |
| `warning` | `#895520` | 4.54:1 @ `userMessageBg` | 4.53:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `success` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCodeBlock` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffAdded` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxString` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `error` | `#b32e26` | 4.60:1 @ `userMessageBg` | 4.59:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffRemoved` | `#b32e26` | 4.60:1 @ `userMessageBg` | 4.59:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `dim` | `#7a7c77` | 3.09:1 @ `userMessageBg` | 2.81:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxComment` | `#7a7c77` | 3.09:1 @ `userMessageBg` | 2.81:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxNumber` | `#006a6a` | 4.70:1 @ `userMessageBg` | 4.28:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `accent` | `#6b5d00` | 4.81:1 @ `userMessageBg` | 4.38:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `customMessageLabel` | `#6b5d00` | 4.81:1 @ `userMessageBg` | 4.38:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdHeading` | `#6b5d00` | 4.81:1 @ `userMessageBg` | 4.38:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdListBullet` | `#6b5d00` | 4.81:1 @ `userMessageBg` | 4.38:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxKeyword` | `#6b5d00` | 4.81:1 @ `userMessageBg` | 4.38:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `muted` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.78:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `thinkingText` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.78:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `customMessageText` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.78:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolOutput` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.78:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLinkUrl` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.78:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdQuote` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.78:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolDiffContext` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.78:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxOperator` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.78:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxPunctuation` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.78:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdCode` | `#2831cc` | 6.39:1 @ `userMessageBg` | 5.82:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxType` | `#2831cc` | 6.39:1 @ `userMessageBg` | 5.82:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdLink` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 5.86:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxFunction` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 5.86:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `borderAccent` | `#6b5d00` | 4.81:1 @ `userMessageBg` | 4.38:1 @ `searchMatchBg` | 3:1 / 3:1 |
| `text` | `#101110` | 13.84:1 @ `userMessageBg` | 12.60:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `userMessageText` | `#101110` | 13.84:1 @ `userMessageBg` | 12.60:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `toolTitle` | `#101110` | 13.84:1 @ `userMessageBg` | 12.60:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `syntaxVariable` | `#101110` | 13.84:1 @ `userMessageBg` | 12.60:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `searchMatchText` | `#101110` | 13.84:1 @ `userMessageBg` | 12.60:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |

| 思考强度 | 色值 | 对底色对比度 |
| --- | --- | --- |
| `thinkingOff` | `#d8d9d5` | 1.15:1 |
| `thinkingMinimal` | `#b6b8b3` | 1.63:1 |
| `thinkingLow` | `#83857f` | 3.03:1 |
| `thinkingMedium` | `#796c19` | 4.30:1 |
| `thinkingHigh` | `#6b5d00` | 5.35:1 |

### endfield-valley-dark

| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |
| --- | --- | --- | --- | --- |
| `dim` | `#686b68` | 3.04:1 @ `userMessageBg` | 2.39:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxComment` | `#686b68` | 3.04:1 @ `userMessageBg` | 2.39:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `mdCode` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.62:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxType` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.62:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `muted` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.83:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `thinkingText` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.83:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `customMessageText` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.83:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolOutput` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.83:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLinkUrl` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.83:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdQuote` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.83:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolDiffContext` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.83:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxOperator` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.83:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxPunctuation` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.83:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLink` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.25:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxFunction` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.25:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `error` | `#ff6b61` | 5.88:1 @ `userMessageBg` | 5.48:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffRemoved` | `#ff6b61` | 5.88:1 @ `userMessageBg` | 5.48:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `success` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCodeBlock` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffAdded` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxString` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxNumber` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.74:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `warning` | `#ffb700` | 9.40:1 @ `userMessageBg` | 8.75:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `accent` | `#fff500` | 14.31:1 @ `userMessageBg` | 11.26:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `customMessageLabel` | `#fff500` | 14.31:1 @ `userMessageBg` | 11.26:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdHeading` | `#fff500` | 14.31:1 @ `userMessageBg` | 11.26:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdListBullet` | `#fff500` | 14.31:1 @ `userMessageBg` | 11.26:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxKeyword` | `#fff500` | 14.31:1 @ `userMessageBg` | 11.26:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `text` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.81:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `userMessageText` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.81:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `toolTitle` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.81:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `syntaxVariable` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.81:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `searchMatchText` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.81:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `borderAccent` | `#fff500` | 14.31:1 @ `userMessageBg` | 11.26:1 @ `searchMatchBg` | 3:1 / 3:1 |

| 思考强度 | 色值 | 对底色对比度 |
| --- | --- | --- |
| `thinkingOff` | `#343633` | 1.55:1 |
| `thinkingMinimal` | `#4a4d49` | 2.21:1 |
| `thinkingLow` | `#6b6e6a` | 3.66:1 |
| `thinkingMedium` | `#cac304` | 10.20:1 |
| `thinkingHigh` | `#fff500` | 16.50:1 |

### endfield-wuling-light

| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |
| --- | --- | --- | --- | --- |
| `warning` | `#895520` | 4.54:1 @ `userMessageBg` | 4.53:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `success` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCodeBlock` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffAdded` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxString` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `error` | `#b32e26` | 4.60:1 @ `userMessageBg` | 4.59:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffRemoved` | `#b32e26` | 4.60:1 @ `userMessageBg` | 4.59:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `dim` | `#7a7c77` | 3.09:1 @ `userMessageBg` | 2.58:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxComment` | `#7a7c77` | 3.09:1 @ `userMessageBg` | 2.58:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `accent` | `#006a6a` | 4.70:1 @ `userMessageBg` | 3.93:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `customMessageLabel` | `#006a6a` | 4.70:1 @ `userMessageBg` | 3.93:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdHeading` | `#006a6a` | 4.70:1 @ `userMessageBg` | 3.93:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdListBullet` | `#006a6a` | 4.70:1 @ `userMessageBg` | 3.93:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxKeyword` | `#006a6a` | 4.70:1 @ `userMessageBg` | 3.93:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxNumber` | `#6b5d00` | 4.81:1 @ `userMessageBg` | 4.03:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `muted` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.31:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `thinkingText` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.31:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `customMessageText` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.31:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolOutput` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.31:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLinkUrl` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.31:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdQuote` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.31:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolDiffContext` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.31:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxOperator` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.31:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxPunctuation` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 5.31:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdCode` | `#2831cc` | 6.39:1 @ `userMessageBg` | 5.35:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxType` | `#2831cc` | 6.39:1 @ `userMessageBg` | 5.35:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdLink` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 5.39:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxFunction` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 5.39:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `borderAccent` | `#006a6a` | 4.70:1 @ `userMessageBg` | 3.93:1 @ `searchMatchBg` | 3:1 / 3:1 |
| `text` | `#101110` | 13.84:1 @ `userMessageBg` | 11.58:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `userMessageText` | `#101110` | 13.84:1 @ `userMessageBg` | 11.58:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `toolTitle` | `#101110` | 13.84:1 @ `userMessageBg` | 11.58:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `syntaxVariable` | `#101110` | 13.84:1 @ `userMessageBg` | 11.58:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `searchMatchText` | `#101110` | 13.84:1 @ `userMessageBg` | 11.58:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |

| 思考强度 | 色值 | 对底色对比度 |
| --- | --- | --- |
| `thinkingOff` | `#d8d9d5` | 1.15:1 |
| `thinkingMinimal` | `#b6b8b3` | 1.63:1 |
| `thinkingLow` | `#83857f` | 3.03:1 |
| `thinkingMedium` | `#1e7a7a` | 4.14:1 |
| `thinkingHigh` | `#006a6a` | 5.22:1 |

### endfield-wuling-dark

| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |
| --- | --- | --- | --- | --- |
| `dim` | `#686b68` | 3.04:1 @ `userMessageBg` | 2.34:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxComment` | `#686b68` | 3.04:1 @ `userMessageBg` | 2.34:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `mdCode` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.53:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxType` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.53:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `muted` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.74:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `thinkingText` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.74:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `customMessageText` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.74:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolOutput` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.74:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLinkUrl` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.74:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdQuote` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.74:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolDiffContext` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.74:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxOperator` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.74:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxPunctuation` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.74:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLink` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.15:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxFunction` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.15:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `error` | `#ff6b61` | 5.88:1 @ `userMessageBg` | 5.48:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffRemoved` | `#ff6b61` | 5.88:1 @ `userMessageBg` | 5.48:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `success` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCodeBlock` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffAdded` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxString` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `accent` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.58:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `customMessageLabel` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.58:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdHeading` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.58:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdListBullet` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.58:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxKeyword` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.58:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `warning` | `#ffb700` | 9.40:1 @ `userMessageBg` | 8.75:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `borderAccent` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.58:1 @ `searchMatchBg` | 3:1 / 3:1 |
| `syntaxNumber` | `#fff500` | 14.31:1 @ `userMessageBg` | 10.99:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `text` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.52:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `userMessageText` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.52:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `toolTitle` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.52:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `syntaxVariable` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.52:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `searchMatchText` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.52:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |

| 思考强度 | 色值 | 对底色对比度 |
| --- | --- | --- |
| `thinkingOff` | `#343633` | 1.55:1 |
| `thinkingMinimal` | `#4a4d49` | 2.21:1 |
| `thinkingLow` | `#6b6e6a` | 3.66:1 |
| `thinkingMedium` | `#13acac` | 6.78:1 |
| `thinkingHigh` | `#14d0d0` | 9.88:1 |

### endfield-ember-light

| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |
| --- | --- | --- | --- | --- |
| `warning` | `#895520` | 4.54:1 @ `userMessageBg` | 4.53:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `success` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCodeBlock` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffAdded` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxString` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `error` | `#b32e26` | 4.60:1 @ `userMessageBg` | 4.59:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffRemoved` | `#b32e26` | 4.60:1 @ `userMessageBg` | 4.59:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `dim` | `#7a7c77` | 3.09:1 @ `userMessageBg` | 2.27:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxComment` | `#7a7c77` | 3.09:1 @ `userMessageBg` | 2.27:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxNumber` | `#6b5d00` | 4.81:1 @ `userMessageBg` | 3.54:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `accent` | `#b01f14` | 5.03:1 @ `userMessageBg` | 3.70:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `customMessageLabel` | `#b01f14` | 5.03:1 @ `userMessageBg` | 3.70:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdHeading` | `#b01f14` | 5.03:1 @ `userMessageBg` | 3.70:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdListBullet` | `#b01f14` | 5.03:1 @ `userMessageBg` | 3.70:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxKeyword` | `#b01f14` | 5.03:1 @ `userMessageBg` | 3.70:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `muted` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `thinkingText` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `customMessageText` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolOutput` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLinkUrl` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdQuote` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolDiffContext` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxOperator` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxPunctuation` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdCode` | `#2831cc` | 6.39:1 @ `userMessageBg` | 4.70:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxType` | `#2831cc` | 6.39:1 @ `userMessageBg` | 4.70:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdLink` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 4.74:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxFunction` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 4.74:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `borderAccent` | `#b01f14` | 5.03:1 @ `userMessageBg` | 3.70:1 @ `searchMatchBg` | 3:1 / 3:1 |
| `text` | `#101110` | 13.84:1 @ `userMessageBg` | 10.18:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `userMessageText` | `#101110` | 13.84:1 @ `userMessageBg` | 10.18:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `toolTitle` | `#101110` | 13.84:1 @ `userMessageBg` | 10.18:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `syntaxVariable` | `#101110` | 13.84:1 @ `userMessageBg` | 10.18:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `searchMatchText` | `#101110` | 13.84:1 @ `userMessageBg` | 10.18:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |

| 思考强度 | 色值 | 对底色对比度 |
| --- | --- | --- |
| `thinkingOff` | `#d8d9d5` | 1.15:1 |
| `thinkingMinimal` | `#b6b8b3` | 1.63:1 |
| `thinkingLow` | `#83857f` | 3.03:1 |
| `thinkingMedium` | `#ba4339` | 4.32:1 |
| `thinkingHigh` | `#b01f14` | 5.59:1 |

### endfield-ember-dark

| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |
| --- | --- | --- | --- | --- |
| `dim` | `#686b68` | 3.04:1 @ `userMessageBg` | 2.29:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxComment` | `#686b68` | 3.04:1 @ `userMessageBg` | 2.29:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `mdCode` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.46:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxType` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.46:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `accent` | `#ff3b2e` | 4.62:1 @ `userMessageBg` | 3.49:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `customMessageLabel` | `#ff3b2e` | 4.62:1 @ `userMessageBg` | 3.49:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdHeading` | `#ff3b2e` | 4.62:1 @ `userMessageBg` | 3.49:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdListBullet` | `#ff3b2e` | 4.62:1 @ `userMessageBg` | 3.49:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxKeyword` | `#ff3b2e` | 4.62:1 @ `userMessageBg` | 3.49:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `muted` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `thinkingText` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `customMessageText` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolOutput` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLinkUrl` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdQuote` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolDiffContext` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxOperator` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxPunctuation` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLink` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.07:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxFunction` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.07:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `error` | `#ff6b61` | 5.88:1 @ `userMessageBg` | 5.48:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffRemoved` | `#ff6b61` | 5.88:1 @ `userMessageBg` | 5.48:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `borderAccent` | `#ff3b2e` | 4.62:1 @ `userMessageBg` | 3.49:1 @ `searchMatchBg` | 3:1 / 3:1 |
| `success` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCodeBlock` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffAdded` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxString` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `warning` | `#ffb700` | 9.40:1 @ `userMessageBg` | 8.75:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxNumber` | `#fff500` | 14.31:1 @ `userMessageBg` | 10.79:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `text` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.31:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `userMessageText` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.31:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `toolTitle` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.31:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `syntaxVariable` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.31:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `searchMatchText` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.31:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |

| 思考强度 | 色值 | 对底色对比度 |
| --- | --- | --- |
| `thinkingOff` | `#343633` | 1.55:1 |
| `thinkingMinimal` | `#4a4d49` | 2.21:1 |
| `thinkingLow` | `#6b6e6a` | 3.66:1 |
| `thinkingMedium` | `#e9372b` | 4.55:1 |
| `thinkingHigh` | `#ff3b2e` | 5.33:1 |

### endfield-abyss-light

| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |
| --- | --- | --- | --- | --- |
| `warning` | `#895520` | 4.54:1 @ `userMessageBg` | 4.53:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `success` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCodeBlock` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffAdded` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxString` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `error` | `#b32e26` | 4.60:1 @ `userMessageBg` | 4.59:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffRemoved` | `#b32e26` | 4.60:1 @ `userMessageBg` | 4.59:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `dim` | `#7a7c77` | 3.09:1 @ `userMessageBg` | 2.23:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxComment` | `#7a7c77` | 3.09:1 @ `userMessageBg` | 2.23:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `mdCode` | `#006a6a` | 4.70:1 @ `userMessageBg` | 3.40:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxType` | `#006a6a` | 4.70:1 @ `userMessageBg` | 3.40:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxNumber` | `#6b5d00` | 4.81:1 @ `userMessageBg` | 3.48:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `muted` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.59:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `thinkingText` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.59:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `customMessageText` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.59:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolOutput` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.59:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLinkUrl` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.59:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdQuote` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.59:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolDiffContext` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.59:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxOperator` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.59:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxPunctuation` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.59:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `accent` | `#2831cc` | 6.39:1 @ `userMessageBg` | 4.62:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `customMessageLabel` | `#2831cc` | 6.39:1 @ `userMessageBg` | 4.62:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdHeading` | `#2831cc` | 6.39:1 @ `userMessageBg` | 4.62:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdListBullet` | `#2831cc` | 6.39:1 @ `userMessageBg` | 4.62:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxKeyword` | `#2831cc` | 6.39:1 @ `userMessageBg` | 4.62:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdLink` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 4.66:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxFunction` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 4.66:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `borderAccent` | `#2831cc` | 6.39:1 @ `userMessageBg` | 4.62:1 @ `searchMatchBg` | 3:1 / 3:1 |
| `text` | `#101110` | 13.84:1 @ `userMessageBg` | 10.01:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `userMessageText` | `#101110` | 13.84:1 @ `userMessageBg` | 10.01:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `toolTitle` | `#101110` | 13.84:1 @ `userMessageBg` | 10.01:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `syntaxVariable` | `#101110` | 13.84:1 @ `userMessageBg` | 10.01:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `searchMatchText` | `#101110` | 13.84:1 @ `userMessageBg` | 10.01:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |

| 思考强度 | 色值 | 对底色对比度 |
| --- | --- | --- |
| `thinkingOff` | `#d8d9d5` | 1.15:1 |
| `thinkingMinimal` | `#b6b8b3` | 1.63:1 |
| `thinkingLow` | `#83857f` | 3.03:1 |
| `thinkingMedium` | `#4950d0` | 5.11:1 |
| `thinkingHigh` | `#2831cc` | 7.11:1 |

### endfield-abyss-dark

| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |
| --- | --- | --- | --- | --- |
| `dim` | `#686b68` | 3.04:1 @ `userMessageBg` | 2.32:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxComment` | `#686b68` | 3.04:1 @ `userMessageBg` | 2.32:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `accent` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.51:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `customMessageLabel` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.51:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdHeading` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.51:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdListBullet` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.51:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxKeyword` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.51:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `muted` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.72:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `thinkingText` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.72:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `customMessageText` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.72:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolOutput` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.72:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLinkUrl` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.72:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdQuote` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.72:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolDiffContext` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.72:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxOperator` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.72:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxPunctuation` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.72:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLink` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.13:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxFunction` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.13:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `error` | `#ff6b61` | 5.88:1 @ `userMessageBg` | 5.48:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffRemoved` | `#ff6b61` | 5.88:1 @ `userMessageBg` | 5.48:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `borderAccent` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.51:1 @ `searchMatchBg` | 3:1 / 3:1 |
| `success` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCodeBlock` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffAdded` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxString` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCode` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.55:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxType` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.55:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `warning` | `#ffb700` | 9.40:1 @ `userMessageBg` | 8.75:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxNumber` | `#fff500` | 14.31:1 @ `userMessageBg` | 10.94:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `text` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.47:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `userMessageText` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.47:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `toolTitle` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.47:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `syntaxVariable` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.47:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `searchMatchText` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.47:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |

| 思考强度 | 色值 | 对底色对比度 |
| --- | --- | --- |
| `thinkingOff` | `#343633` | 1.55:1 |
| `thinkingMinimal` | `#4a4d49` | 2.21:1 |
| `thinkingLow` | `#6b6e6a` | 3.66:1 |
| `thinkingMedium` | `#776ae6` | 4.50:1 |
| `thinkingHigh` | `#8274fe` | 5.30:1 |

### endfield-foundation-light

| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |
| --- | --- | --- | --- | --- |
| `warning` | `#895520` | 4.54:1 @ `userMessageBg` | 4.53:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `success` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCodeBlock` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffAdded` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxString` | `#246e32` | 4.58:1 @ `userMessageBg` | 4.57:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `error` | `#b32e26` | 4.60:1 @ `userMessageBg` | 4.59:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffRemoved` | `#b32e26` | 4.60:1 @ `userMessageBg` | 4.59:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `dim` | `#7a7c77` | 3.09:1 @ `userMessageBg` | 2.27:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxComment` | `#7a7c77` | 3.09:1 @ `userMessageBg` | 2.27:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `mdLink` | `#006a6a` | 4.70:1 @ `userMessageBg` | 3.46:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxFunction` | `#006a6a` | 4.70:1 @ `userMessageBg` | 3.46:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxNumber` | `#6b5d00` | 4.81:1 @ `userMessageBg` | 3.54:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `muted` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `thinkingText` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `customMessageText` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolOutput` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLinkUrl` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdQuote` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolDiffContext` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxOperator` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxPunctuation` | `#4a4c48` | 6.35:1 @ `userMessageBg` | 4.67:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdCode` | `#2831cc` | 6.39:1 @ `userMessageBg` | 4.71:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxType` | `#2831cc` | 6.39:1 @ `userMessageBg` | 4.71:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `accent` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 4.74:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `customMessageLabel` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 4.74:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdHeading` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 4.74:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdListBullet` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 4.74:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxKeyword` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 4.74:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `borderAccent` | `#1b3fb0` | 6.44:1 @ `userMessageBg` | 4.74:1 @ `searchMatchBg` | 3:1 / 3:1 |
| `text` | `#101110` | 13.84:1 @ `userMessageBg` | 10.18:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `userMessageText` | `#101110` | 13.84:1 @ `userMessageBg` | 10.18:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `toolTitle` | `#101110` | 13.84:1 @ `userMessageBg` | 10.18:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `syntaxVariable` | `#101110` | 13.84:1 @ `userMessageBg` | 10.18:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `searchMatchText` | `#101110` | 13.84:1 @ `userMessageBg` | 10.18:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |

| 思考强度 | 色值 | 对底色对比度 |
| --- | --- | --- |
| `thinkingOff` | `#d8d9d5` | 1.15:1 |
| `thinkingMinimal` | `#b6b8b3` | 1.63:1 |
| `thinkingLow` | `#83857f` | 3.03:1 |
| `thinkingMedium` | `#3c5ab8` | 5.10:1 |
| `thinkingHigh` | `#1b3fb0` | 7.16:1 |

### endfield-foundation-dark

| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |
| --- | --- | --- | --- | --- |
| `dim` | `#686b68` | 3.04:1 @ `userMessageBg` | 2.33:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `syntaxComment` | `#686b68` | 3.04:1 @ `userMessageBg` | 2.33:1 @ `searchMatchBg` | 3:1 / 2:1 |
| `mdCode` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.52:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxType` | `#8274fe` | 4.59:1 @ `userMessageBg` | 3.52:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `muted` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.73:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `thinkingText` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.73:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `customMessageText` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.73:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolOutput` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.73:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdLinkUrl` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.73:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `mdQuote` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.73:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `toolDiffContext` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.73:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxOperator` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.73:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `syntaxPunctuation` | `#898d89` | 4.87:1 @ `userMessageBg` | 3.73:1 @ `searchMatchBg` | 4.5:1 / 3.5:1 |
| `accent` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.14:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `customMessageLabel` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.14:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdHeading` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.14:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `mdListBullet` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.14:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxKeyword` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.14:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `error` | `#ff6b61` | 5.88:1 @ `userMessageBg` | 5.48:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffRemoved` | `#ff6b61` | 5.88:1 @ `userMessageBg` | 5.48:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `success` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `mdCodeBlock` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `toolDiffAdded` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxString` | `#4fbf5c` | 6.99:1 @ `userMessageBg` | 6.50:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `borderAccent` | `#4b93ff` | 5.41:1 @ `userMessageBg` | 4.14:1 @ `searchMatchBg` | 3:1 / 3:1 |
| `mdLink` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.56:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `syntaxFunction` | `#14d0d0` | 8.57:1 @ `userMessageBg` | 6.56:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `warning` | `#ffb700` | 9.40:1 @ `userMessageBg` | 8.75:1 @ `toolSuccessBg` | 4.5:1 / 4.5:1 |
| `syntaxNumber` | `#fff500` | 14.31:1 @ `userMessageBg` | 10.96:1 @ `searchMatchBg` | 4.5:1 / 3:1 |
| `text` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.49:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `userMessageText` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.49:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `toolTitle` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.49:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `syntaxVariable` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.49:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |
| `searchMatchText` | `#f5f5f0` | 15.01:1 @ `userMessageBg` | 11.49:1 @ `searchMatchBg` | 4.5:1 / 4.5:1 |

| 思考强度 | 色值 | 对底色对比度 |
| --- | --- | --- |
| `thinkingOff` | `#343633` | 1.55:1 |
| `thinkingMinimal` | `#4a4d49` | 2.21:1 |
| `thinkingLow` | `#6b6e6a` | 3.66:1 |
| `thinkingMedium` | `#4382e0` | 4.96:1 |
| `thinkingHigh` | `#4b93ff` | 6.23:1 |

