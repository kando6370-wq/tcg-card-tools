# TCG Card Tools

一个面向收藏者、卖家和开发者的轻量级英文工具站，帮助用户按卡牌尺寸和厚度查找合适的卡套与硬卡夹（Toploader）。项目由 **CardScanFox** 维护，工具、数据和来源说明均公开在本仓库中。

> **项目状态：** 首期工具已完成。GitHub Pages 是否已启用需要在仓库 Settings → Pages 中单独确认。当前项目不包含登录、后端、数据库、生产配置或用户数据。

## 在线地址

GitHub Pages 开启后，默认项目地址为：

<https://kando6370-wq.github.io/tcg-card-tools/>

需要先识别卡片时，可使用 CardScanFox 的 [Card Identifier](https://tcgcard.fun/card-identifier?utm_source=github&utm_medium=referral&utm_campaign=tcg_card_tools)。照片预评级入口为 [AI Card Grading](https://tcgcard.fun/ai-card-grading?utm_source=github&utm_medium=referral&utm_campaign=tcg_card_tools)。

## 工具范围

1. 按卡种或关键词查看常见标称尺寸；
2. 按实测宽高筛选可容纳的卡套参考；
3. 按实测厚度筛选硬卡夹参考；
4. 下载版本化 JSON 数据，并查看每条记录的来源和核对状态。

厚度未知时，工具会明确提示“需要补测”，不会把缺少厚度数据的记录当成安全推荐。购买前请核对厂商当前页面、包装和厚度限制。

## 仓库结构

```text
├── CONTRIBUTING.md
├── DATA_SOURCES.md
├── LICENSE
├── README.md
├── package.json
├── scripts/validate-data.mjs
├── .github/workflows/validate.yml
└── docs/
    ├── index.html
    ├── card-sizes.html
    ├── sleeves.html
    ├── toploaders.html
    ├── guide.html
    ├── data.html
    ├── styles.css
    ├── app.js
    ├── robots.txt
    ├── sitemap.xml
    └── data/
```

## 本地预览

需要 Node.js 20 或更高版本：

```bash
npm test
python -m http.server 8000 --directory docs
```

然后打开 <http://localhost:8000/>。不要直接用 `file://` 打开页面，因为浏览器会阻止脚本读取 JSON 数据。

## GitHub Pages 发布

在仓库中打开 **Settings → Pages**：选择 **Deploy from a branch**，分支选择 `main`，目录选择 `/docs`，保存后用未登录窗口测试实际 Pages 地址，以及项目子路径下的 CSS、脚本和 JSON。

GitHub Pages 部署成功不等于内容已经被搜索引擎收录；收录、搜索点击和第三方引用应分开记录。

## 数据与许可证边界

- `docs/data/card-dimensions.json` 保存常见标称尺寸，不能替代对具体卡片的实测；
- `docs/data/accessories.json` 保存卡套和硬卡夹的参考适配范围；
- 本仓库没有声称与任何卡牌、评级或配件厂商存在官方合作关系；
- 代码采用 MIT 许可证不代表第三方数据、商标和产品页面可以任意再授权。

数据来源、核对状态和纠错方式见 [DATA_SOURCES.md](DATA_SOURCES.md)。

## License

代码采用 [MIT License](LICENSE)。数据记录和第三方来源按照各自说明使用。