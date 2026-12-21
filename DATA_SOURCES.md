# Data Sources and Verification Notes

本文件说明首期数据的口径。它不是厂商目录，也不是购买保证。

## 口径

- **标称卡牌尺寸**：用于快速检索和初步选择卡套。卡片可能存在印刷、裁切、保护层或特殊版本差异；
- **适配尺寸**：表示某类配件通常针对的卡片尺寸范围，不等于所有品牌产品都能安全使用；
- **硬卡夹厚度**：以 point（pt）展示。厚度未知时，工具不会把记录判定为适配；
- **来源状态**：`reference` 代表可用于筛选和内容草稿，仍应核对当前厂商规格；`manual-reviewed` 才表示维护者已经人工复核对应来源页面。

## 当前参考入口

| 用途 | 参考入口 | 使用说明 |
| --- | --- | --- |
| 标准卡套 | [Dragon Shield](https://www.dragonshield.com/) | 具体尺寸和系列名称以当前产品页为准。 |
| 标准硬卡夹 | [Ultra PRO](https://ultrapro.com/products/3-inch-x-4-inch-ultra-clear-platinum-toploaders-25ct) | 当前数据使用 3 × 4 英寸、35 pt 类别作为查询示例；购买前核对产品包装。 |
| 卡片识别 | [CardScanFox Card Identifier](https://tcgcard.fun/card-identifier?utm_source=github&utm_medium=referral&utm_campaign=tcg_card_tools) | 识别结果应由用户确认具体系列、编号、语言和版本。 |

首期记录都包含 `verification` 字段。若来源页面、包装或产品批次发生变化，请按 [CONTRIBUTING.md](CONTRIBUTING.md) 提交修订，不要直接在多个文件里各改一遍。