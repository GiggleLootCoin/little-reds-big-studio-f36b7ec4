# Little Red's Big Studio — completion audit (2026-12-13)

## Source of truth

- Repository: `GiggleLootCoin/little-reds-big-studio-f36b7ec4`
- Production branch: `main` (not modified by this audit)
- Repair branch: `fix/studio-ci-and-buddy-scope-20261213`
- Repair PR: [#163](https://github.com/GiggleLootCoin/little-reds-big-studio-f36b7ec4/pull/163) — draft, not merged.
- The Cookbook and other projects are out of scope.

## Recovered project requirements

- Android-first, installable Studio app; target Android 12 device.
- Buddy must converse normally, use the latest turn, retain useful memory, support hands-free microphone use and audible replies.
- Local GGUF Buddy is intended as an offline text-chat fallback.
- Preserve Red's selected voice and verify real audio, not just a success flag.
- Music, voice, image and video tools must produce real usable outputs.
- Prefer free/open approaches; do not silently introduce paid credits or new hosted dependencies.
- Earlier project constraints explicitly rejected reliance on Cloudflare, Supabase, Hugging Face, Colab/Kaggle, Netlify, Lovable and Replit. These constraints remain in force unless Red changes them.
- Do not merge old branches blindly, do not overwrite other projects, and do not claim a feature is complete without live/device verification.

## Repairs made on the repair branch

1. Fixed Buddy's local GGUF fallback variable scope and attachment guard.
2. Restored live speech recognition on the non-native capture fallback.
3. Repaired the malformed slash-normalisation regex used by the Studio runtime.
4. Prevented Buddy's cognitive system prompt from being appended twice when a system prompt already exists; memory facts are appended separately.
5. Stabilised current callback references and audio cleanup in the Buddy component.
6. Updated regression tests to match the current live-recognition, timeout, TTS registry and memory contracts.
7. Made the public ApplioX live contract test skip transient HTTP 503/service-unavailable states instead of misreporting an external outage as a code regression.
8. Updated vulnerable npm packages: Zod 4.6.7, Undici 7.30.4 and compatible transitive fixes. The refreshed lockfile reports zero vulnerabilities in the passing audit.
9. Aligned Java and Kotlin bytecode targets to Java 17.
10. Exposed Kotlin LocalBuddyBrain object methods to the JavaScript bridge with `@JvmStatic`.
11. Aligned APK verification with package `com.littleredbigstudio.app` and the product label “Little Red’s Big Studio”.
12. Disabled automatic Cloudflare deployment. A manual deployment requires an explicit repository variable; the PR does not deploy.
13. Restricted public Gofile publishing to a push on `main`; feature-branch builds only create private GitHub Actions artifacts.

## Verified CI results

All listed checks passed for repair commit `87e8ded6e365a4ba321edfa4ccfd15a92b382bd7`:

- Studio verification — passed.
- Official Station Contract — passed.
- Free Open Validation — passed.
- Security & Quality Gate — passed; dependency audit reported zero vulnerabilities.
- Android APK build — passed.
- APK alignment and signature verification — passed.
- APK package identity — `com.littleredbigstudio.app`.
- APK version — `1.0.906`.
- APK size — 24,231,991 bytes.
- APK SHA-256 — `4f32fb49a0e7898bc0a706b861ade6247c4949ceab7bdf9e15f71066bff7a426`.

Build run: https://github.com/GiggleLootCoin/little-reds-big-studio-f36b7ec4/actions/runs/49136899949

Artifact: `little-reds-big-studio-apk-native` (expires 2027-01-12). It is an Actions artifact, not a public release. No APK was published to Gofile or GitHub Releases from this feature branch.

## Repository housekeeping

- Closed 24 stale/superseded pull requests without merging their old snapshots. Their branches remain in GitHub history and can be reopened.
- Kept PR #161 (local GGUF verification), PR #162 (independent comparison build), and PR #163 (current repair).
- Three substantive issues remain open: #7 Android hands-free voice device verification, #10 production reference-audio voice-clone path, and #64 media/audio/email lifecycle hardening.

## Remaining blockers — do not mark production complete yet

### 1. Hosting/provider architecture conflicts with the user's constraints

The current source still contains Cloudflare Worker server routes and Workers AI bindings, Cloudflare Vite/Wrangler dependencies, and a Qwen3-TTS voice-clone gateway that uses a hosted Gradio/Hugging Face Space. The local GGUF model download URL is also hosted on Hugging Face. Supabase-related SQL artifacts remain in the repository; their active runtime use has not been fully reconciled.

The Cloudflare deployment workflow is now opt-in and was skipped by CI. That does not remove Cloudflare dependencies from the application runtime. The Android shell is locally packaged, but server-only endpoints such as voice cloning and some AI routes are not automatically available from the app-assets origin. Do not claim these paths work offline or without a backend.

### 2. Physical-device verification is still required

The APK has been built and cryptographically verified in CI, but it has not been installed and tested on the target Samsung Android device. Still verify:
- microphone and camera permission handshake;
- listen → transcribe → respond → speak → listen loop;
- selected Red voice playback and interruption/recovery;
- local GGUF download, memory use, load time, response time and offline operation;
- persistence after force-stop/restart;
- actual image, music and video output playback/export.

### 3. Red voice cloning is not production-verified

A Qwen3-TTS reference-audio route exists, but its hosted provider path and Worker transport conflict with the earlier no-Cloudflare/no-Hugging-Face constraint. A successful unit/contract test is not proof that the user's reference voice produces correct audio on the installed app.

### 4. Persistent memory scope

Buddy memory currently persists locally in the app/browser storage. Cross-device/account synchronisation is not established. Keep that distinction clear.

### 5. Media and account lifecycle

Automated contracts pass, but the full live output chain still needs verification: generated music-video files must contain a valid audio stream, and membership/email lifecycle delivery must be idempotent and fail safely. These remain tracked under issue #64.

## Safe next sequence

1. Decide how to replace or explicitly permit the currently used Cloudflare/Hugging Face server/provider paths.
2. Install the verified APK on the target Android device and run the real-device checklist.
3. Verify Red voice cloning, media outputs, and membership/email delivery end-to-end.
4. Reconcile PRs #161 and #162 only if they contain changes not already present in the current source.
5. Only then mark the project production-ready, remove the draft status, and merge/release deliberately.

No production branch merge or production deployment was performed in this audit.
