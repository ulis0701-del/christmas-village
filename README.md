# 小萊姆的聖誕村

從村口沿著六段雪地腳印走到木屋，敲門就會聽到聖誕老公公的祝福。屋內可以按「再聽一次」，也可以回村口重走。

[開啟 GitHub Pages 試玩](https://ulis0701-del.github.io/christmas-village/)

## 開場祝福

> 小萊姆，聖誕快樂！你自己跟著雪地腳印找到木屋了。遇到新事情，也可以慢慢試。爺爺替你加油！

祝福使用本機台灣華語男聲，調成清楚、溫和的長者語氣。嘴型取自 Blender 裡聖誕老公公的原有骨架。台詞和字幕的時間在 [timing.json](docs/assets/v9-r52/timing.json)。配音改稿時，從原始工作區重新產生 `visit.mp4` 和 `timing.json`。

## 家庭語音對話

家長輸入通行碼並確認陪同後，網頁會準備裝置上的華語關鍵詞模型。孩子點嘴巴開始說話，說完停一下，也可以點嘴巴提前結束這輪收音。聖誕老公公回答完會再聽一句。安靜一段時間或遇到沒辨識出的話題時，孩子可以點嘴巴再試。切到背景、關閉頁面或結束聊天時，頁面會停掉麥克風並清除對話。

這版可以聊麋鹿、雪、雪橇、聖誕樹和禮物，也聽得懂打招呼和道謝。聊完麋鹿可以接著問「牠吃什麼？」錄音只在瀏覽器記憶體裡辨識。用來生成回覆的資料是這輪的固定話題代碼與近三輪的話題代碼。應用伺服器只持久保存預算與保留款編號。回答使用 `gpt-6.2-sol` 和 `low` 推理，用 `gpt-realtime-2.1-mini` 的 Cedar 聲線讀出經審核的台詞。

語音聊天需要 HTTPS、支援 WebAssembly SIMD 與 AudioWorklet 的瀏覽器，以及麥克風權限。辨識模型約 25 MB，由同一網站提供，進屋後確認聊天才載入。新版從 `/topics/status` 檢查功能，透過 `/topics/turn` 傳送話題。

## 部署與啟用

- GitHub Pages 由 `main` 的 `/docs` 發布。語音 API 位於 [Cloudflare Worker](worker/worker.mjs)，使用綁定的 SQLite Durable Object 保留應用預算。
- `TOPIC_VOICE_ENABLED` 控制固定話題對話。OpenAI 專案採標準資料保留。 [API 資料控制](https://developers.openai.com/api/docs/guides/your-data)
- 在 Worker 的 Secrets 增加 `OPENAI_API_KEY` 與 `FAMILY_ACCESS_CODE`。使用獨立的 OpenAI 專案金鑰，以及至少 24 字元的隨機通行碼。
- `$10 USD` 為這個應用部署的累計預算。每輪在產生回覆前先原子保留上界，完成後按保守單價與實際文字用量結算。網路中斷或用量不明時保留原估，額度不足時會停止接受新輪次。OpenAI 費率變動時同步檢查 `worker/openai.mjs` 的成本上界。 [OpenAI API 費率](https://developers.openai.com/api/docs/pricing)

```sh
node --test
pnpm dlx wrangler@4.170.0 deploy --config worker/wrangler.jsonc
```

## 素材

戶外場景使用 Blender 與 Three.js，雪、木紋、樹皮與松枝使用 [Poly Haven CC0 素材](https://polyhaven.com/license)。聖誕老公公的人體底模使用 [MakeHuman CC0 核心資產](https://www.makehumancommunity.org/about/license.html)。

裝置上的華語關鍵詞辨識使用 Sherpaw 與 Sherpa-ONNX WenetSpeech 模型。 [授權及版本](docs/assets/voice-topics-v1/SOURCES.md)
