# Known issues — refreshed 2026-12-13

See [COMPLETION-AUDIT-2026-12-13.md](./COMPLETION-AUDIT-2026-12-13.md) for the full evidence and repair history.

1. Cloudflare Worker/Workers AI and Hugging Face/Gradio dependencies remain in the runtime despite the user's earlier instruction not to rely on those services. Automatic Cloudflare deployment is disabled, but the application architecture still needs migration.
2. Android APK CI now passes, but installation and operation on the target Samsung Android device have not been verified.
3. Local GGUF model download/load/performance/offline operation is unverified on device; the current model URL is hosted on Hugging Face.
4. Red reference-audio cloning uses a hosted Qwen3-TTS route and has not been verified in the installed APK.
5. Buddy memory is local to the app/browser storage; cross-device/account sync is not implemented/verified.
6. Actual generated music-video audio-stream validation and membership/email idempotency still need end-to-end verification (issue #64).
7. Android hands-free voice loop still requires physical-device testing (issue #7).
8. Old pull requests were closed as superseded without merging; retained branches can be reopened. PRs #161 and #162 remain for separate verification/comparison; PR #163 contains current repairs.

Do not represent any of the above as complete based solely on static tests or CI.
