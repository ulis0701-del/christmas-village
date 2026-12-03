# Mandarin question recognition

The [Apache 2.0 license](LICENSE) applies to the recognizer and the Mandarin model.

- `recognizer.js` bundles `@sherpaw/asr@0.3.0` as browser ESM with esbuild 0.28.0. `prebuilt/asr.wasm` is the runtime from that npm package. [Sherpaw source](https://github.com/moeru-ai/sherpaw)
- `model.onnx` and `tokens.txt` are the unchanged INT8 model and vocabulary from the [Sherpa-ONNX small Mandarin CTC archive](https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-zipformer-small-ctc-zh-int8-2025-04-01.tar.bz2). Archive SHA-256 is `b3b309f7ce4a737195fcc6963ea19b0653a7d3401580af5ae0d3e284cbb71f0b`. [Model card](https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-small-ctc-zh-int8-2025-04-01/tree/763e4e5169ede1a08c65ee03b20ee6adb797ad0a)
- The browser fetches the model from the same site and decodes 16 kHz mono speech in a dedicated Worker. The Worker returns text to the page.
