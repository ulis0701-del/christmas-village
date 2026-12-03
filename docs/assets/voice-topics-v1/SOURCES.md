# On-device speech assets

The runtime and model are distributed under Apache-2.0. See [LICENSE](LICENSE).

- `recognizer.js` bundles the `@sherpaw/kws@0.3.0` core and the `@sherpaw/preloader@0.3.0` loader as browser ESM using esbuild 0.28.0. Its exports are `createKeywordSpotter`, `initKWSModule`, and `loadData`. [Sherpaw source](https://github.com/moeru-ai/sherpaw)
- `prebuilt/kws.wasm` is the unmodified WASM distributed in [the pinned npm package](https://registry.npmjs.org/@sherpaw/kws/-/kws-0.3.0.tgz).
- `preload.data` and `preload.json` are the upstream `preload.data` and `preload.js.metadata` from the [pinned model pack](https://huggingface.co/moeru-ai/sherpa-onnx-kws-zipformer-wenetspeech-3.3M-2024-01-01/tree/9b3856fe1cb0c5a460b68303ef2645bcbcfbc021). The pack contains the [Sherpa-ONNX WenetSpeech 3.3M model](https://k2-fsa.github.io/sherpa/onnx/kws/pretrained_models/index.html).
