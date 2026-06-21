# 📚 英文學習 App (English Learning App)

一個免安裝、純前端的英文學習小工具。用瀏覽器打開 `index.html` 即可使用，手機與電腦皆可。

## 功能

- **單字卡**：英文單字 + KK 音標 + 詞性 + 中文 + 例句，點卡片翻面，可朗讀發音。
- **測驗**：看英文選中文，多選一，自動記錄正確率。
- **拼字練習**：看中文（並可聽發音）輸入英文拼字。
- **學習進度**：已學單字數、正確率、作答數，資料存在瀏覽器本機（localStorage）。
- **多單字庫**：基礎 1000 字、日常生活、商務職場，可隨時切換。

## 使用方式

直接用瀏覽器開啟 `index.html`，無需安裝任何套件或啟動伺服器。

```
english-learning-app/
├── index.html   # 頁面結構
├── style.css    # 樣式
├── app.js       # 主要邏輯
└── words.js     # 單字資料庫
```

## 新增單字

編輯 `words.js`，在對應的單字庫 `words` 陣列中加入：

```js
{ word: "example", phonetic: "/ɪɡˈzæmpəl/", pos: "n.", zh: "例子",
  example: "This is an example.", exampleZh: "這是一個例子。" }
```

也可以在 `WORD_DECKS` 新增一整組單字庫。

## 技術

純 HTML / CSS / JavaScript，無外部相依套件。發音使用瀏覽器內建的 Web Speech API。
