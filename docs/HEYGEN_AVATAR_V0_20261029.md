# SUES Avatar V0 — 2026-10-29

Branch: feat/heygen-avatar-api-v0-20261029. Isolated implementation, NOT deployed.

## Implemented
- Authenticated routes: GET /api/avatar/heygen/capabilities, GET /api/avatar/heygen/avatars, POST /api/avatar/heygen/generate, GET /api/avatar/heygen/videos/:id.
- HeyGen V3 server-side adapter with x-api-key never sent to browser.
- Requested output: avatar_iii, 9:16, 1080p, mp4. Actual provider acceptance requires API account.
- Minimal page /avatar (not integrated in core editor UI), script or public HTTPS audio URL, manual video ID polling and provider MP4 link.
- Existing editor sessions, Origin and custom request header preserved.
- Paid video creation requires BOTH env HEYGEN_ALLOW_PAID_GENERATION=true AND checked approval on the page. With flag unset the generation endpoint is fail-closed.
- No upload of local recordings; voice audio must already be hosted in a provider-accessible HTTPS URL.
- No autonomous creation/consent flow for the Digital Twin; owner must complete authorization through HeyGen.
- No local MP4 import or processing by cinematic Director yet. Video URL can be opened from result.
- Environment key is intentionally NOT configured; no billable request has been made.

## Configuration (future, after entitlement and costs verified)
- HEYGEN_API_KEY: secret server environment variable, never in git or frontend.
- HEYGEN_ALLOW_PAID_GENERATION: default false. Flip only after acceptance + quota and test approval.
- Account must expose owned, consented Digital Twin and compatible Avatar III video generation.
- Launch authenticated editor server, then navigate to /avatar.
- Provider engine selection and output options are currently based on public V3 schema; not yet proven with authenticated generation.

## Checks
- node --check src/editor-server.js; node --check web/avatar.js
- node --test tests/heygen-avatar.test.js => 4 pass / 0 fail with mocked network.
- npm test => 251 pass / 36 fail (287 total) on this VPS worktree. Many fail on missing ffmpeg (ENOENT). Baseline comparison not completed; cannot claim full regression suite green.
- No deployment, no paid calls, no actual MP4.
- IMPORTANT: Before real paid tests, validate response shape, model entitlement, idempotency and billed minutes. Add preflight cost cap and automatic media download as follow-up work.

## Next action
Obtain a HeyGen API key through owner's authorized account (do not paste in chat), verify GET /v3/avatars and Avatar III entitlement; finish payment guardrails, then approve a 10–15s paid render. Only after that enable live generation and integrate actual MP4 into library and editor.

## Look discovery
- GET /v3/avatars/looks?avatar_type=digital_twin&ownership=private returns owned Digital Twin looks; use each look ID, not the avatar group ID, in /v3/videos.
- UI filters supported_api_engines for avatar_iii; also allows manual look IDs.
- Voice ID can be omitted to use the avatar's default voice as documented.

## 2026-12-16 — V1.1 provider refresh (isolated branch, not deployed)
- Avatar V selected by default in standalone UI; Avatar 6, 6 Turbo, IV and III selectable. New engines require matching completed Digital Twin look, confirmed by a provider GET before billable POST. III legacy behavior retained.
- Read-only account preflight: node scripts/heygen-preflight.mjs. GET /v3/users/me and paginated private Digital Twin looks only; no key values or email printed. Missing key fails closed (exit 2). Key absent in shell and checked service/config paths.
- Local MP3/WAV upload route (32 MB cap, authenticated session, same-origin request, explicit separate transfer consent) returns asset ID only. Provider may return a public asset URL; no audio sent in validation. Script/audio URL/audio asset mutually exclusive.
- Existing environment and per-request payment gate preserved, no paid calls made. Cost cap/idempotency and full FableCut native handoff still pending, as is live browser acceptance. Do not enable billing until approved.
- Official schemas checked: https://developers.heygen.com/avatar-v.md , https://developers.heygen.com/audio-to-video.md , https://developers.heygen.com/docs/upload-assets.md , https://developers.heygen.com/user-profile.md .
- 10/10 focused Node tests passed on VPS with mocked provider; syntax and git diff --check pass. No full-suite or live-provider acceptance claimed.
- Next: owner enters API key through a secure server secret channel (never chat, command arguments, or git); preflight actual balance and owned look engines; request specific cost authorization for short pilot; verify MP4 and native FableCut import in private QA before rollout.
