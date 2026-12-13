# Deployment status — refreshed 2026-12-13

- No production deployment was performed during the December 13 audit.
- The Cloudflare deployment workflow is gated to a manual dispatch plus explicit repository variable `ALLOW_CLOUDFLARE_DEPLOY=true`; automatic PR/push deployment is disabled.
- This gate is a safety control, not a removal of Cloudflare dependencies. `src/server.ts`, Worker AI bindings, Cloudflare Vite/Wrangler tooling and hosted voice/provider routes remain in the codebase.
- Android APK CI passed on repair commit `87e8ded6e365a4ba321edfa4ccfd15a92b382bd7`. Artifact run: https://github.com/GiggleLootCoin/little-reds-big-studio-f36b7ec4/actions/runs/49136899949
- Artifact name: `little-reds-big-studio-apk-native`; expires 2027-01-12. It was not published to Gofile or GitHub Releases because the build came from the repair branch.
- The APK has not yet been installed and tested on the target device.
- Do not enable Cloudflare deployment or publish a production release until the hosting/provider architecture is reconciled with the user's constraints and device verification is complete.
