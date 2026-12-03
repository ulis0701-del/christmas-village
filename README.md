# 小萊姆的聖誕村

從村口沿著六段雪地腳印走到木屋，敲門就會聽到聖誕老公公的祝福。屋內可以按「再聽一次」，也可以回村口重走。

[開啟 GitHub Pages 試玩](https://ulis0701-del.github.io/christmas-village/)

## 開場祝福

> 小萊姆，聖誕快樂！你自己跟著雪地腳印找到木屋了。遇到新事情，也可以慢慢試。爺爺替你加油！

祝福使用本機台灣華語男聲，調成清楚、溫和的長者語氣。嘴型取自 Blender 裡聖誕老公公的原有骨架。台詞和字幕的時間在 [timing.json](docs/assets/v9-r52/timing.json)。配音改稿時，從原始工作區重新產生 `visit.mp4` 和 `timing.json`。

## 語音對話

聽完祝福後，點聖誕老公公的嘴巴或「跟老公公說話」。首次使用時，請允許瀏覽器開啟麥克風。看到「我在聽」後開始說，說完停一下就會送出。聖誕老公公回答完會再聽一句。沒聽清時，可以再說一次或點選畫面上的話題。切到背景、關閉頁面或按「結束聊天」都會停止收音。

這版可以聊麋鹿、雪、雪橇、聖誕樹和禮物，也能回答麋鹿會不會飛、麋鹿吃什麼、誰拉雪橇、老公公住哪裡和聖誕節是哪一天。聊完麋鹿可以接著問「牠吃什麼？」畫面會在等待時顯示辨識到的話題，沒認出問題時可點選畫面上的問句。錄音只在瀏覽器記憶體裡辨識。用來生成回覆的資料是這輪的固定話題代碼與近三輪的話題代碼。應用伺服器只持久保存預算與保留款編號。回答使用 `gpt-6.2-sol` 和 `low` 推理，用 `gpt-realtime-2.1-mini` 的 Cedar 聲線讀出經審核的台詞。

語音聊天需要 HTTPS、支援 WebAssembly SIMD 與 AudioWorklet 的瀏覽器，以及麥克風權限。辨識模型約 25 MB，由同一網站提供，首次點擊開始聊天才載入。公開版用 `/public-voice/status` 檢查功能，透過 `/public-voice/turn` 傳送話題。

## 部署與啟用

- GitHub Pages 由 `main` 的 `/docs` 發布。語音 API 位於 [Cloudflare Worker](worker/worker.mjs)，使用綁定的 SQLite Durable Object 保留應用預算。
- `TOPIC_VOICE_ENABLED` 控制固定話題對話。OpenAI 專案採標準資料保留。 [API 資料控制](https://developers.openai.com/api/docs/guides/your-data)
- 在 Worker 的 Secrets 增加獨立專案使用的 `OPENAI_API_KEY`。公開對話透過 Cloudflare 限制同一來源短時間內的請求量。
- `$10 USD` 為這個應用部署的累計預算。每輪在產生回覆前先原子保留上界，完成後按保守單價與實際文字用量結算。網路中斷或用量不明時保留原估，額度不足時會停止接受新輪次。OpenAI 費率變動時同步檢查 `worker/openai.mjs` 的成本上界。 [OpenAI API 費率](https://developers.openai.com/api/docs/pricing)

```sh
node --test
pnpm dlx wrangler@4.170.0 deploy --config worker/wrangler.jsonc
```

## 素材

戶外場景使用 Blender 與 Three.js，雪、木紋、樹皮與松枝使用 [Poly Haven CC0 素材](https://polyhaven.com/license)。聖誕老公公的人體底模使用 [MakeHuman CC0 核心資產](https://www.makehumancommunity.org/about/license.html)。

裝置上的華語關鍵詞辨識使用 Sherpaw 與 Sherpa-ONNX WenetSpeech 模型。 [授權及版本](docs/assets/voice-topics-v1/SOURCES.md)
