# Current release gate — 29 November 2026

**Overall decision: HOLD — no upload, schedule, publication or public automation is authorized.**

## Git and pull requests

- Implementation branch `codex/marketing-machine-audit-fixes`, HEAD `a7e9bd136639fb5af1bb63314dded82318eba83a`; main and merge base `3795519ccbf58fd02d74458624b58dd2e44a88c0`.
- Divergence: **5,861 ahead / 0 behind**; PR #1 reports **592 changed files**.
- [PR #1](https://github.com/clickerrish-art/YT-AUTO-VISE/pull/1): **OPEN / DRAFT / UNMERGED / mergeable=true**.
- [PR #7](https://github.com/clickerrish-art/YT-AUTO-VISE/pull/7): **OPEN / DRAFT / UNMERGED / mergeable=false**, head `7449c1b61dcd26811ee6e6d416a02180a7f1c1ec`, 19 changed files; zero exact-head Actions runs and zero combined-status contexts.
- Main branch API reports `protected=false`. No branch protection was changed; no main write, merge, close, ready-for-review change, rebase, reset, force-push or history rewrite occurred.

## Exact-SHA CI — `a7e9bd136639fb5af1bb63314dded82318eba83a`

**18 Actions runs: 17 success, 1 failure, 0 active; combined status contexts: 0.**

- [Automation 46240117472](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46240117472): 1,159/1,159 Node tests passed across 194 files; zero failures/skips; locked install, npm audit (0 vulnerabilities), FFmpeg/ffprobe, syntax and campaign/queue safeguards passed.
- [Isolated baseline 46240117618](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46240117618): main passed 54 Node / 8 Python; candidate passed 1,159 Node / 113 Python; all installs and test commands exited 0.
- Content quality, metadata, queue readiness, dashboard browser E2E (41/41), deployment recovery, runner bridge, durable state, read-only staging, branch inventory, Meta read-only and Nature Frontiers safety workflows passed.
- [Production readiness 46240117536](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46240117536): **HOLD — 35 blockers**. Its fail-closed workflow failure is expected and is not a test-suite regression.

## Acceptance and matrices

- Stored 89-row status totals remain **71 PASS / 0 FAIL / 8 NOT_TESTED / 10 BLOCKED**; full requirement re-evaluation is incomplete.
- Ten selected current-head rows were refreshed: **68 PASS / 0 FAIL / 8 NOT_TESTED / 1 PASS_STAGING / 12 BLOCKED** across the current-head classification.
- API matrix: 50 routes; 41 PASS / 0 NOT_TESTED / 9 BLOCKED; 50/50 auth-negative checks. API-001 remains BLOCKED.
- Dashboard matrix: 121 controls, 17 forms, 104 form-owned, 17 standalone, 15 cross-cutting dimensions; browser E2E 41/41 PASS. DASH-001 remains NOT_TESTED pending exhaustive per-control acceptance.

## YouTube spacing and destination

- Last complete authenticated SonicVhibez history check remains 23 November: one public 20-second legacy Short, zero private/unlisted items. Last known publication: **22 October 2026, 17:05:56 SAST**.
- Historical elapsed gap to 29 November 10:03:19 SAST is **37 days, 16 hours, 57 minutes, 23 seconds**. This is not current clearance: post-23-November history and the full destination schedule are not visible; owner upload-attempt attestation is stale after 18 November.
- **72-hour spacing UNVERIFIED.** No timestamp assigned; no scheduling or publication.

## Promotional drafts and Metricool

- Week of 30 November: two existing private DRAFT_ONLY Shorts; no third added.
- Week of 7 December: two private DRAFT_ONLY Shorts (011/012), with qualitative SEO evidence only and approved Vault direct-sales disclosure.
- Week of 11 January: Short 022 added beside 021; exactly two private DRAFT_ONLY Shorts.
- No final MP4, approved narration, synchronized captions or final thumbnail verified. No publication timestamps.
- Historical 8,456 monthly-search / 18 competition vidIQ estimate is not re-verified and is not current SEO evidence. No measured volume was available.
- Metricool exposes only Nature Frontiers SA brand 8094526; scheduled-post query 29 November–28 February returned zero. Legacy 7545638 returns 403. Draft inventory and provider autoPublish flags are not exposed; Nature Frontiers provider-side draft/auto-publish state remains UNVERIFIED. Local publishing-disabled/dry-run/emergency-stop flags remain in place.

Public publishing, scheduling, uploads, account reconnection, paid spend and auto-publishing remain disabled. HeyGen was not used. Safari affiliate remains inactive. Original media, rights, approved narration, final assets, hash-bound human review, fresh YouTube history/attempt attestation and destination-safe end-to-end test remain blockers.

**Next action:** continue owner-independent exact-SHA API/dashboard acceptance work while keeping release HOLD; do not schedule until complete SonicVhibez history and destination queue are inspectable.

---

# Historical release gate — 28 November 2026

**Decision: HOLD.** No SonicVhibez upload, schedule, publication or public automation is authorized.

- **Implementation branch:** `codex/marketing-machine-audit-fixes`
- **Observed pre-fix HEAD:** `549e025b9f48fc3874fbfe74ad101a4b12d95706`
- **Main / merge base:** `3795519ccbf58fd02d74458624b58dd2e44a88c0` (untouched)
- **Divergence:** **5,852 ahead / 0 behind**, 591 changed files.
- **PR #1:** OPEN / DRAFT / UNMERGED / mergeable=true; 591 files.
- **PR #7:** OPEN / DRAFT / UNMERGED / mergeable=false; 19 files; no exact-head Actions runs or combined status returned.

## Exact-HEAD verification

- Actions: **18 runs; 12 success / 6 failure / 0 active**; combined status contexts: **0**.
- Node regression [46123447684](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46123447684): **1,153 passed / 6 failed / 0 skipped** across 194 files. The six failures are stale acceptance-register evidence-note assertions at lines 42, 70, 94, 122, 143 and 173. npm audit: **0 vulnerabilities**. Python tests were not reached.
- Dashboard E2E [46123447748](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46123447748): **41/41 passed**.
- Deployment recovery [46123447810](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46123447810), runner bridge [46123447654](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46123447654), durable state [46123447645](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46123447645), durable-state PR [46123447604](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46123447604), staging smoke [46123447635](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46123447635) and branch inventory [46123447612](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46123447612): PASS.
- Production readiness [46123447609](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46123447609): **HOLD — 35 blockers**. Not a production pass.

## Acceptance snapshot

- Stored requirements: **71 PASS / 0 FAIL / 8 NOT_TESTED / 10 BLOCKED**; full row-level re-evaluation remains incomplete.
- Current-head classification: **67 PASS / 1 FAIL / 8 NOT_TESTED / 1 PASS_STAGING / 12 BLOCKED**.
- API: 50 routes; last route-specific evidence **41 PASS / 0 NOT_TESTED / 9 BLOCKED**, 50/50 authentication-negative; no new current-head positive route acceptance. API-001 remains BLOCKED.
- Dashboard: 121 controls / 17 forms / 104 form-owned / 17 standalone / 15 cross-cutting; browser E2E 41/41 PASS, while DASH-001 remains NOT_TESTED.

## Publication and channel safety

The latest complete authenticated YouTube history is 23 November: one public 20-second legacy Short, zero private/unlisted videos and no scheduled timestamp. The last known publication was 22 October 2026 at 17:05:56 Africa/Johannesburg. The historical gap to 28 November 09:38:59 is **36 days, 16 hours, 33 minutes, 03 seconds**, but the destination schedule and post-23-November history are not visible and the owner upload-attempt attestation is stale. **The mandatory 72-hour spacing check is UNVERIFIED; do not schedule.**

Metricool exposes Nature Frontiers SA only (brandId 8094526), with zero scheduled posts in the checked 28 November–28 February window. Legacy brand 7545638 is 403; draft inventory and provider autoPublish flags are not exposed. The correct SonicVhibez channel identity appears separately in the connected YouTube channel list, but it is not a Metricool destination. Nature Frontiers local Facebook/Instagram configs remain publishing-disabled, dry-run and emergency-stopped.

The 30 November week already has two private DRAFT_ONLY Shorts, both linked to the Vault with its owner-approved direct-sales disclosure. Search evidence is qualitative only; no measured global volume. No new Short, final render, thumbnail, upload or schedule was created. The Prompt Pack and 90-Day Blueprint remain disclosure-held; Safari affiliate remains inactive.

**Release remains HOLD** pending original creator-captured footage and rights, owner-approved narration, final MP4/captions/thumbnail, exact-hash human review, fresh YouTube history and attempt attestation, complete SonicVhibez destination schedule, positive destination verification and a destination-safe end-to-end test. Keep PR #1 open/draft/unmerged; do not alter main or enable publishing.

---

# Historical pre-fix release gate — 28 November 2026

**Decision: HOLD.** No SonicVhibez upload, schedule, publication or public automation is authorized.

- **Implementation branch:** `codex/marketing-machine-audit-fixes`
- **Observed HEAD:** `ee1dae17fb242d7427c0edd0d9d5113a7d32b584`
- **Main / merge base:** `3795519ccbf58fd02d74458624b58dd2e44a88c0` (untouched)
- **Divergence:** **5,851 ahead / 0 behind**, 591 changed files.
- **PR #1:** OPEN / DRAFT / UNMERGED / mergeable=true; 591 files.
- **PR #7:** OPEN / DRAFT / UNMERGED / mergeable=false; 19 files; no exact-head Actions runs or combined status returned.

## Exact-HEAD verification

- Actions: **17 runs; 11 success / 6 failure / 0 active**; combined status contexts: **0**.
- Node regression [46121693024](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46121693024): **1,158 passed / 1 failed / 0 skipped** across 194 files. The sole failure is a stale schema assertion at `test/master-acceptance-register.test.mjs:60`; the register stores `branchHead` and `ci.automation`, not the old `exactSourceTestSha` / `nodeTests.passed` fields. npm audit: **0 vulnerabilities**. Python tests were not reached.
- Dashboard E2E [46121693023](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46121693023): **41/41 passed**.
- Deployment recovery [46121693215](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46121693215), runner bridge [46121693221](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46121693221), durable state [46121693190](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46121693190), durable-state PR [46121693124](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46121693124), staging smoke [46121693025](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46121693025) and branch inventory [46121693213](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46121693213): PASS.
- Production readiness [46121693155](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/46121693155): **HOLD — 35 blockers**. Not a production pass.

## Acceptance snapshot

- Stored requirements: **71 PASS / 0 FAIL / 8 NOT_TESTED / 10 BLOCKED**; full row-level re-evaluation remains incomplete.
- Current-head classification: **67 PASS / 1 FAIL / 8 NOT_TESTED / 1 PASS_STAGING / 12 BLOCKED**.
- API: 50 routes; last route-specific evidence **41 PASS / 0 NOT_TESTED / 9 BLOCKED**, 50/50 authentication-negative; no new current-head positive route acceptance. API-001 remains BLOCKED.
- Dashboard: 121 controls / 17 forms / 104 form-owned / 17 standalone / 15 cross-cutting; browser E2E 41/41 PASS, while DASH-001 remains NOT_TESTED.

## Publication and channel safety

The latest complete authenticated YouTube history is 23 November: one public legacy Short, zero private/unlisted videos and no scheduled timestamp. The last known publication was 22 October 2026 at 17:05:56 Africa/Johannesburg. The historical gap to 28 November 09:38:59 is **36 days, 16 hours, 33 minutes, 03 seconds**, but the destination schedule and post-23-November history are not visible and the owner upload-attempt attestation is stale. **The mandatory 72-hour spacing check is UNVERIFIED; do not schedule.**

Metricool exposes Nature Frontiers SA only (brandId 8094526), with zero scheduled posts in the checked 28 November–28 February window. Legacy brand 7545638 is 403; draft inventory and provider autoPublish flags are not exposed. The correct SonicVhibez channel identity appears separately in the connected YouTube channel list, but it is not a Metricool destination. Nature Frontiers local Facebook/Instagram configs remain publishing-disabled, dry-run and emergency-stopped.

The 30 November week already has two private DRAFT_ONLY Shorts, both linked to the Vault with its owner-approved direct-sales disclosure. Search evidence is qualitative only; no measured global volume. No new Short, final render, thumbnail, upload or schedule was created. The Prompt Pack and 90-Day Blueprint remain disclosure-held; Safari affiliate remains inactive.

**Release remains HOLD** pending original creator-captured footage and rights, owner-approved narration, final MP4/captions/thumbnail, exact-hash human review, fresh YouTube history and attempt attestation, complete SonicVhibez destination schedule, positive destination verification and a destination-safe end-to-end test. Keep PR #1 open/draft/unmerged; do not alter main or enable publishing.

---

# Historical release gate — 26 November 2026

**Decision: HOLD.** No SonicVhibez upload, schedule, publication or public automation is authorized.

**Tested source/test SHA:** `f547cecf9c330791a1dfe677da072cdfb50058e2`  
**Implementation branch:** `codex/marketing-machine-audit-fixes`  
**Main / merge base:** `3795519ccbf58fd02d74458624b58dd2e44a88c0` (untouched)  
**Divergence:** 5,829 ahead / 0 behind; 589 changed files.  
**PR #1:** OPEN / DRAFT / UNMERGED / mergeable=true; 589 files.  
**PR #7:** OPEN / DRAFT / UNMERGED / mergeable=false; 19 files; no exact-head Actions runs returned.  
**Branch protection:** GitHub branches API reports disabled on main and implementation branch.

## Exact-SHA evidence

- Automation/security: 1,154 Node tests across 194 files; 113 Python tests; zero failures/skips; npm audit zero — [45781400262](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400262).
- Dashboard E2E: 41/41 — [45781400241](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400241).
- Main/candidate isolated baseline: PASS — [45781400353](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400353).
- Content quality PASS — [45781400025](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400025).
- Metadata PASS — [45781400303](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400303).
- Queue readiness PASS_FAIL_CLOSED — [45781400108](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400108); dispatch remains unauthorized.
- Deployment recovery PASS — [45781400056](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400056).
- Runner-bridge safety PASS — [45781400046](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400046).
- Durable-state unit and PR checks PASS — [45781400284](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400284), [45781400333](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400333).
- Production readiness: **HOLD — 35 blockers** — [45781400178](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/45781400178). This expected fail-closed result is not a release pass.

The combined-status endpoint returned no legacy status contexts; the Actions runs above are the exact-SHA evidence.

## Acceptance snapshot

- Requirements: 89 total; stored status **71 PASS / 8 NOT_TESTED / 10 BLOCKED / 0 FAIL**; current-head evidence classification **68 PASS / 8 NOT_TESTED / 1 PASS_STAGING / 12 BLOCKED**. The 26 November refresh updates source/test evidence only; no full 89-row requirement re-evaluation or external acceptance promotion occurred.
- API: 50 routes; **41 PASS / 0 NOT_TESTED / 9 BLOCKED**, 50/50 authentication-negative checks PASS. API-001 remains BLOCKED overall.
- Dashboard: 121 controls / 17 forms / 104 form-owned / 17 standalone; 41/41 browser journeys PASS. DASH-001 remains NOT_TESTED overall.

## Publication and channel safety

The latest complete read-only SonicVhibez inventory is 23 November 2026: one public legacy Short `LjePS02hA1o`, published 22 October 2026 at 17:05:56 Africa/Johannesburg; zero private/unlisted videos and no scheduled timestamp. The last owner attestation for manual/local/third-party attempts expired 18 November. Since a current destination queue and post-23-November history cannot be inspected, the promotional 72-hour spacing check is **UNVERIFIED**. Do not schedule.

Metricool currently exposes only Nature Frontiers SA (brandId 8094526), not SonicVhibez/Sonic Fire YouTube. Its scheduled-post query returned zero posts for 26 November–15 January; draft inventory is not exposed. Nature Frontiers Facebook/Instagram configs remain disabled, dry-run and emergency-stopped. No Nature Frontiers post was changed.

The promotional plan remains capped at two drafts per week with publication and scheduling disabled. The two 30 November drafts were refined; no additional item, media render or thumbnail asset was created. The Vault's direct-sales disclosure is approved for that product only. The Prompt Pack and 90-Day Blueprint remain disclosure/compliance-held. Safari affiliate remains inactive.

**Release remains blocked** by original creator-captured footage and rights evidence, owner-approved narration/audio, final MP4/captions/thumbnail, exact-hash human review, fresh YouTube OAuth/history and attempt attestation, complete destination queue inspection, and a destination-safe end-to-end test. Do not merge PR #1, alter main, enable publishing or bypass any gate.

---

# Historical release gate — 19 November 2026
**Tested source/test SHA:** `3912a7c8af6d0e72950a2b18566a3267e789cc5f`  
**Implementation branch:** `codex/marketing-machine-audit-fixes`  
**Main:** `2cd6f223b6b673c030974c7f27c5ddf6f41e8b38` (untouched)  
**Merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627`  
**Divergence at tested source SHA:** 4464 ahead / 9 behind.  
**PR #1:** OPEN / DRAFT / UNMERGED / mergeable=true; 445 changed files.  
**PR #7:** OPEN / DRAFT / UNMERGED / mergeable=false; 19 changed files. PR #7 head `7449c1b61dcd26811ee6e6d416a02180a7f1c1ec` has no exact-head Actions runs returned in this check.

## Exact-SHA verification

- Automation/security: **171/171 Node test files passed; Python 84/84 passed; zero skips** — [44488024623](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024623).
- Content quality: **1,015/1,015 Node tests passed; zero skips; npm audit reported 0 vulnerabilities** — [44488024846](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024846).
- Dashboard Chromium E2E: **33/33 passed** — [44488024652](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024652).
- Production-quality scorecard tests: **12/12 passed; zero skips** — [44488024710](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024710).
- Queue readiness: **PASS**, 16 items remain held and publishing is disabled — [44488024512](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024512).
- Metadata validation: PASS — [44488024620](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024620).
- Isolated main/candidate baseline: PASS — [44488024852](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024852).
- Cloudflare durable-state unit checks: PASS — [44488024675](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024675).
- Runner-bridge safety: PASS — [44488024662](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024662).
- Deployment recovery smoke: PASS — [44488024713](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024713).
- Branch inventory: PASS — [44488024695](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024695).
- Nature Frontiers local draft package: PASS, 16 topics — [44488024888](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024888).
- Cloudflare durable-state PR checks: PASS — [44488024844](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024844).
- Production readiness: **HOLD — 21 blockers**, expected fail-closed result — [44488024703](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44488024703).

The combined-status endpoint returned no legacy status contexts; the links above are the actual exact-SHA GitHub Actions runs. The production-readiness workflow is a fail-closed HOLD, not a passing production gate.

## Acceptance status — conservative, no new PASS promoted

- Requirements register: its checked-in per-row `CurrentHeadStatus` fields last count **67 PASS / 0 FAIL / 9 NOT_TESTED / 13 BLOCKED** (last recorded 18 November). The 19 November exact-SHA regression suite passed, but this run did not re-evaluate all 89 requirements individually; these counts are retained as last-recorded, not claimed as newly revalidated.
- API matrix: 48 protected routes; exact-SHA authentication-negative checks **48/48 PASS**. Positive route acceptance is conservatively **0 PASS / 42 NOT_TESTED / 6 BLOCKED** for this current-head refresh; API-001 remains NOT_TESTED overall.
- Dashboard: **120 controls, 17 forms, 103 form-owned, 17 standalone**; the last field-level form snapshot is 11 PASS / 6 BLOCKED. Browser E2E is 33/33 PASS on the exact source/test SHA. DASH-001 remains NOT_TESTED overall.
- SCHED-001 remains NOT_TESTED because current complete YouTube public/private/unlisted history, upload-attempt reconciliation and the correct destination schedule cannot be inspected.
- DEPLOY-001 and GIT-002 remain NOT_TESTED; no merge, branch rewrite or main edit was performed.

## Production HOLD — 21 blockers

1. Short render manifest footagePath missing: media/next-short-footage.mp4.
2. Short render manifest narrationPath missing: media/next-short-narration.mp3.
3. Short footage licence evidence is not real and human-verified.
4. Short narration licence evidence is not real and human-verified.
5. Short rightsConfirmed is not owner-confirmed.
6. Short complianceReviewed is not human-confirmed.
7. Long-form footage missing: media/long-form-001-footage.mp4.
8. Long-form narration missing: media/long-form-drafts/long-001-narration-final.mp3.
9. Long-form captions missing: long-form-001-captions-final.srt.
10. Long-form footage licence evidence is not real and human-verified.
11. Long-form narration licence evidence is not real and human-verified.
12. Long-form rightsConfirmed is not owner-confirmed.
13. Long-form complianceReviewed is not human-confirmed.
14. Metadata is not human-reviewed and READY_FOR_PRIVATE_UPLOAD.
15. Metadata rights confirmation is missing.
16. Metadata compliance review is missing.
17. Final Short MP4 missing: media/next-short.mp4.
18. YouTube OAuth refresh is blocked by invalid_grant.
19. YouTube upload-capable scope is not independently verified.
20. Complete owner-reviewed public/private/unlisted SonicVhibez history is missing, stale or inconsistent.
21. Local, workflow and owner-attested upload-attempt reconciliation is missing, stale or incomplete.

## Safety and operating constraints

- Public publishing, private upload and scheduling remain disabled. No media was rendered, uploaded, scheduled or published in this run.
- Keep the three supplied Selar links in their current approval states: Wildlife Creator's Vault approved; Prompt Pack and 90-Day Blueprint remain disclosure-held candidates.
- Metricool exposes only Nature Frontiers SA brand `8094526`; its future scheduled-post query returned zero posts, but its draft inventory is not exposed. Do not use it for SonicVhibez promotions.
- Keep Safari affiliate campaign inactive until its exact HTTPS destination, disclosure and explicit owner approval are supplied.
- Scheduled GitHub workflows execute from `main`; PR-branch cron definitions are not active production automation.
- Preserve `test/restore-facebook-draft-history.test.mjs` and `tests/restore-state.test.mjs`. No secrets were changed or requested.

---

# 18 November 2026 — current exact-head release gate

**Source/test SHA:** `3c67fbef9a48ba77774240a30bdb7aecde43320c`  
**Implementation branch:** `codex/marketing-machine-audit-fixes`  
**Main:** `2cd6f223b6b673c030974c7f27c5ddf6f41e8b38` (untouched)  
**Merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627`  
**Divergence:** 4,316 ahead / 9 behind; PR #1 changed files: 432.  
**PR #1:** OPEN, DRAFT, UNMERGED, mergeable=true. **PR #7:** OPEN, DRAFT, UNMERGED, mergeable=false (19 files).

## Exact-SHA results

- Content quality: 983/983 Node tests passed, 0 failed, 0 skipped — https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44263192731
- Automation/security: 171/171 Node test files passed; Python 84/84 passed; 0 skips; npm audit reported 0 vulnerabilities — https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44263192728
- Dashboard Chromium E2E: 33/33 journeys passed — https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44263192946
- Cloudflare durable-state checks: PASS — https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44263192982
- Runner-bridge safety: PASS — https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44263192928
- Deployment recovery smoke: PASS — https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44263192945
- Branch inventory: PASS — https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44263192732
- Metadata validation: PASS — https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44263193030
- Lockfile verification: PASS — https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44263183353
- Production readiness: expected fail-closed HOLD, 19 genuine blockers — https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44263192630
- Queue readiness: still IN_PROGRESS at run 44263192685; no completion claimed.

Queue readiness run 44263192685 remains in progress. The production-readiness failure is an intentional fail-closed HOLD, not a test-pass: the current artifact reports 19 blockers. No media was rendered, uploaded, scheduled or published.

## Current acceptance status

- Requirement register current-head statuses: **15 PASS / 0 FAIL / 63 NOT_TESTED / 11 BLOCKED**.
- API matrix: 48 protected routes; current exact-SHA authentication-negative matrix **48/48 PASS**; positive business acceptance **0 PASS / 42 NOT_TESTED / 6 BLOCKED**. API-001 remains NOT_TESTED overall.
- Dashboard inventory: 120 controls, 17 forms, 103 form-owned controls, 17 standalone controls; Chromium E2E 33/33 PASS on the exact source/test SHA. DASH-001 remains NOT_TESTED overall.
- SCHED-001 remains NOT_TESTED because complete current YouTube history and destination queue cannot be refreshed while OAuth is invalid and Metricool brand mapping is mixed.
- STATE-001 is staging-only PASS; DEPLOY-001 remains NOT_TESTED; GIT-002 semantic review remains NOT_TESTED.

## Production stop conditions

All public publishing remains disabled. No private upload is authorized. The 19 current blockers are listed in `docs/GO_LIVE_BLOCKERS.md`. Keep Nature Frontiers separate from SonicVhibez, keep Safari inactive, and do not schedule until the exact SonicVhibez-only destination and full timestamp history are inspectable.

---

# 17 November 2026 — exact current candidate hold

**Implementation branch:** `621d11d76242e5f5964291371d119ad09e44b94e` (the application-code safety change is `43b17b877a5cb7f1c5770a91a2a54f1f565755d4`; the latest commit adds the December 14 draft/test). **main:** `69fdf35c90f980c142be3aaffa863304bc7eaa25`. **Merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627`. **Divergence:** 3,989 ahead / 4 behind / 383 changed files. PR #1 remains OPEN/DRAFT/UNMERGED (mergeable, 383 changed files). PR #7 remains OPEN/DRAFT/UNMERGED (not mergeable, 19 changed files; no exact-head Actions runs were returned for its head). GitHub reports branch protection disabled on both the implementation branch and main. No main edit, merge, close, ready-state change, reset, rebase, force-push or history rewrite occurred.

## Exact-SHA CI — `621d11d76242e5f5964291371d119ad09e44b94e`

- Automation/security: **163/163 Node test files passed; 45/45 Python tests passed; zero skips** — [44044525874](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525874).
- Content quality: PASS — [44044525726](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525726).
- npm audit: **0 vulnerabilities** — [44044525861](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525861).
- Metadata validation: PASS; unreviewed metadata remains fail-closed — [44044525861](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525861).
- Dashboard Chromium: **33/33 passed** — [44044525925](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525925).
- Queue readiness: PASS; 16 items remain held and public publishing is disabled — [44044525741](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525741).
- Cloudflare durable-state unit checks: PASS — [44044525786](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525786).
- Cloudflare runner-bridge safety tests: PASS — [44044525859](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525859).
- Deployment recovery smoke: PASS — [44044526064](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044526064).
- Isolated main/candidate baseline: PASS — [44044525821](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525821).
- Non-destructive branch inventory: PASS — [44044525978](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525978).
- Production readiness: **HOLD — 9 blockers**, intentionally not bypassed — [44044525901](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44044525901).

## Acceptance snapshot — do not overstate

The stored requirements register is still the 16 November snapshot on tested SHA `57769fa219fe98b52f8b182f3849206ac3c8110c`: **89 requirements = 70 PASS / 0 FAIL / 9 NOT_TESTED / 10 BLOCKED**; it has not been freshly reconciled item-by-item on this SHA. The stored API route snapshot is also from that SHA: **48 routes = 42 PASS / 0 NOT_TESTED / 6 BLOCKED; 48/48 authentication-negative checks passed**. API-001 remains NOT_TESTED overall. The current dashboard run is 33/33, but DASH-001 remains NOT_TESTED across 120 controls and 17 forms. SCHED-001, DEPLOY-001 and GIT-002 remain NOT_TESTED; SCHED-003 remains BLOCKED.

## Current private-upload blockers — keep publishing disabled

1. Owner-approved feasible cadence mode and timezone-qualified approval reference are missing.
2. Complete current public/private/unlisted/scheduled YouTube history and all pending/uncertain upload attempts are not reconciled; read-only OAuth returns `invalid_grant`.
3. Genuine `content/render-manifest.json` and per-asset rights evidence are missing.
4. Genuine `content/long-form-render-manifest.json` and long-form asset/rights evidence are missing.
5. Final metadata has not received human review or `READY_FOR_PRIVATE_UPLOAD` approval.
6. Media rights are not verified; do not set `rightsConfirmed=true`.
7. Content/compliance review is incomplete; do not set `complianceReviewed=true`.
8. Final `media/next-short.mp4` is missing.
9. Read-only YouTube identity/uploads inventory is blocked by OAuth `invalid_grant`.

The 11 promotional Shorts in the draft plan remain private/DRAFT_ONLY, at most two per preparation week, with publication and scheduling disabled and no publication timestamps. The newly added December 14 analytics Short is held because the 90-Day Blueprint disclosure remains UNVERIFIED. The Vault's disclosure is owner-approved; the Prompt Pack and 90-Day Blueprint disclosures are not.

Metricool currently exposes only Nature Frontiers SA brand `8094526` with Facebook and Instagram, not SonicVhibez YouTube. Its scheduled-post query returned no posts for the inspected range; the integration exposes no draft inventory, so existing Nature Frontiers draft flags cannot be independently confirmed this run. The connected YouTube handle `@sonicvhibez` maps to channel ID `UCSlkuPfHH78oGC1o418HV4w`, matching the stale repository history snapshot, but that does not provide a SonicVhibez Metricool schedule.

**No video was rendered, uploaded, scheduled or published.** Scheduled GitHub workflows execute from main; this PR branch is not production automation. Safari affiliate promotion remains inactive. No paid service or quota was used.

---

# 16 November 2026 — exact candidate release checklist

**Application/test candidate:** `57769fa219fe98b52f8b182f3849206ac3c8110c`; subsequent commits in this documentation refresh do not change source or tests. **main:** `69fdf35c90f980c142be3aaffa863304bc7eaa25`, unchanged. PR #1 remains open, draft and unmerged.

## Verified candidate gates

- [x] Automation/security: 917 Node tests, 45 Python tests, zero skips; npm audit 0 vulnerabilities — [43942293152](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942293152).
- [x] Content quality: 917/917 — [43942302023](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942302023).
- [x] Dashboard browser: 33/33 — [43942301932](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942301932).
- [x] Metadata validation: fail-closed templates verified — [43942302103](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942302103).
- [x] Queue validation: 16 held items; no queue mutation or publishing — [43942301833](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942301833).
- [x] Cloudflare read-only staging smoke and durable-state checks — [43942293152](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942293152), [43942301818](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942301818).
- [x] Deployment recovery: 2/2 — [43942302049](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942302049).
- [x] Isolated exact main/candidate baseline — [43942301927](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942301927).
- [x] Non-destructive inventory: 3,943 ahead / 4 behind / 372 changed files; no history mutation — [43942302072](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942302072).
- [x] Nature Frontiers local draft and Instagram safety validation only; no provider publication — [43942301897](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942301897), [43942302234](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942302234).

## Mandatory release gates still OPEN

- [ ] Owner-approved feasible publication cadence. The requested 2 long-form + 1 Short weekly conflicts with 72-hour minimum spacing; no approval exists for the proposed 216-hour rolling cycle.
- [ ] Valid owner-authorized YouTube OAuth; current refresh returns `invalid_grant`.
- [ ] Independently verified SonicVhibez channel identity and complete public/private/unlisted/scheduled history plus all uncertain attempts.
- [ ] Genuine final Short and long-form MP4s; complete rights-backed render manifests and exact hashes.
- [ ] Verified footage, narration, music and sound-effect rights and permitted-use evidence.
- [ ] Human approval of factual accuracy, metadata, captions, thumbnail, compliance and final media hashes.
- [ ] Authorized private-only upload, provider-side read-back and any native Short-parent association. No upload has been attempted.
- [ ] Nature Frontiers Meta identity renewal in secure secret storage if that separate integration is required; current token expired (HTTP 401 / error 190 / subcode 463). Keep all publishing disabled.
- [ ] Owner verification of branch protection and required checks; integration cannot read the protection endpoint (403).
- [ ] Complete field-level DASH-001, all-route API-001 and branch semantic GIT-002 acceptance. Current sub-gates are not full acceptance.

**Production readiness [43942301842](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43942301842) correctly reports HOLD — 9 blockers.** Keep public/unattended publishing disabled, keep the queue held, and do not merge PR #1. No paid service, GPU, trial, provider mutation, upload, Meta post, Metricool write or destructive Git operation was used.

---

# 15 November 2026 — exact source/test SHA release-gate refresh

**Exact tested source/test SHA:** `12c28787923384d5ba767614c89c09b4b328cd9a`. **main:** `69fdf35c90f980c142be3aaffa863304bc7eaa25` · **merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627` · **divergence at tested SHA:** 3,569 ahead / 4 behind · **PR #1 files:** 328. PR #1 is open, draft and unmerged. PR #7 is open with 13 changed files; draft metadata is not exposed. Documentation-only commits follow the tested SHA; application source/test changes are covered by the exact-SHA run below.

## Current exact-SHA verification

- [Automation/security](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156887): 141/141 Node test files, 44 Python tests, zero skips, npm audit 0 vulnerabilities.
- [Content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156782): 786/786, zero skips.
- [Dashboard Chromium E2E](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156787): 29/29 after rerunning one transient TTS `ECONNRESET`.
- [Metadata validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156795): 141/141 Node test files.
- [Queue readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156819): 16 held items, publishing disabled.
- [Cloudflare durable-state unit checks](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156892): 9/9.
- [Deployment recovery](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156937): 2/2.
- [Isolated baseline](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156932): PASS on exact main and candidate SHAs.
- [Branch inventory](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156810): 3,569 ahead / 4 behind / 328 final-tree changes; no destructive reconciliation.
- [Nature Frontiers local draft validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156803): PASS; provider draft creation skipped.
- [Production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692156841): HOLD — 7 required evidence/owner blockers.
- [Meta Page identity](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43692157035): blocked by expired Meta session token, HTTP 401 / error 190 / subcode 463.

The current API matrix has **45/45 authentication-negative checks passing** on this exact SHA, while API-001 remains NOT_TESTED overall: 37 route-level business acceptances are not current-head PASS and 8 routes remain blocked. Dashboard E2E is 29/29, but DASH-001 remains NOT_TESTED because not every control/form has exhaustive success, validation, authorization, persistence and restart evidence.

## Remaining mandatory release gates

- [ ] Refresh complete SonicVhibez public/private/unlisted/scheduled YouTube history and the pending/uncertain upload-attempt ledger.
- [ ] Verify a distinct SonicVhibez/Sonic Fire YouTube destination in Metricool; only Nature Frontiers SA brand `8094526` is returned, with a mixed-brand YouTube identity.
- [ ] Obtain genuine rights-cleared footage, narration, music and sound assets; create final MP4, thumbnail and render manifests.
- [ ] Complete factual, legal, rights, caption, metadata and thumbnail human review against exact final hashes.
- [ ] Approve viewer-facing direct-sales disclosures for the Prompt Pack and 90-Day Blueprint. The Vault disclosure alone is approved.
- [ ] Complete authenticated Cloudflare Node-to-Worker persistence, audit, concurrency and restart verification.
- [ ] Refresh the expired Meta session only through secure GitHub Actions secrets if the separate Nature Frontiers verification is required.
- [ ] Verify branch protection independently; the permission endpoint remains 403.

## Publication safety and spacing

- [x] No publishing, scheduling, upload, Meta post, Metricool write or account reconnection was performed.
- [x] Public/unattended publishing remains disabled; Safari affiliate remains inactive.
- [x] Ten planned Shorts remain private and DRAFT_ONLY, exactly two per week, with no publication timestamps. The 16-item production queue remains held/review-pending with no schedule timestamps.
- [ ] **72-hour spacing remains UNVERIFIED.** The only current repository history snapshot is dated 10 November 2026 and records one public Short at 22 October 2026, 17:05:56 SAST. The known interval to 15 November 2026, 09:44:45 SAST is 23 days, 16 hours, 38 minutes, 49 seconds, but the complete current history, pending upload attempts and safe destination schedule were not inspected. Do not assign a slot or schedule a next video.

GitHub scheduled workflows execute from `main`; PR-branch schedules are not production automation. Keep PR #1 open/draft/unmerged and do not reset, rebase, force-push or destructively reconcile the 4-commit divergence.

---

# 15 November 2026 — release gate refresh

**Code/test change:** `3e302319d35ca738df421148b357afc7038f8e93`. **Last full CI-tested SHA:** `44a909db7c9ab60e9c62e7b92f3e028a88675619`. **Observed implementation branch before this documentation refresh:** `e4d46dcfe1141019f868259caeb2758ef784a525`. **main:** `69fdf35c90f980c142be3aaffa863304bc7eaa25` · **merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627` · **divergence:** 3,566 ahead / 4 behind · **PR #1 changed files:** 328.

## Engineering evidence

- The last full CI-tested SHA `44a909` passed 140/140 Node test files, 44 Python tests, zero skips and npm audit with 0 vulnerabilities ([automation/security](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43690430117)).
- Content quality passed 784/784 with zero skips ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43690430168)).
- Dashboard Chromium E2E passed 29/29 ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43690430119)).
- Queue readiness, metadata validation, Cloudflare durable-state unit checks (9/9), deployment recovery (2/2), isolated main/candidate baseline, non-destructive branch inventory and local Nature Frontiers draft validation passed.
- The newer code/test SHA `3e302319d35ca738df421148b357afc7038f8e93` adds Cloudflare Access header precedence protection. Its focused local Node test passed **2/2**. GitHub Actions and combined status returned no exact-SHA run for `3e302`; current-head full CI remains **NOT_TESTED**.
- Production readiness on `44a909` remains **HOLD — 7 blockers**; [run 43690430158](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43690430158) correctly failed closed. The Nature Frontiers Meta identity workflow failed because its session token expired ([run 43690430169](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43690430169)); no token was exposed.

## Required owner-controlled gates

- [ ] Refresh complete SonicVhibez public/private/unlisted/scheduled YouTube history and the pending/uncertain upload-attempt ledger immediately before any upload.
- [ ] Verify the separate SonicVhibez/Sonic Fire YouTube destination in Metricool; the only returned brand is Nature Frontiers SA, with a mixed-brand YouTube network ID.
- [ ] Obtain and inspect genuine final rights-cleared footage, narration, music and sound assets.
- [ ] Create and verify the final Short MP4, matching thumbnail and render manifest; none exists at the observed branch head.
- [ ] Human-review the full video, narration, facts, captions, rights and thumbnail; do not set approval flags from placeholders.
- [ ] Recheck the exact Selar listing and seller. The Vault direct-sales disclosure is approved; Prompt Pack and 90-Day Blueprint disclosures remain unapproved.
- [ ] Configure/verify Cloudflare Access service-token-backed Node-to-Worker integration and complete real persistence, audit, concurrency and restart evidence.
- [ ] Refresh the expired Nature Frontiers Meta token only through the secure GitHub Actions secret store if that separate Meta verification is required.
- [ ] Independently verify branch protection; current permission inspection returns 403.

## Publication and queue safety

- [x] The plan remains draft-only, private, capped at two Shorts per week, and contains no publication timestamps.
- [x] The repository queue has 16 held/review-pending items and no publication timestamps.
- [x] Public/unattended publishing remains disabled; Safari affiliate remains inactive.
- [x] No YouTube upload, public publication, live schedule, Metricool mutation or Meta publication was performed.
- [ ] **Spacing check remains UNVERIFIED.** The only owner-confirmed history snapshot is dated 10 November and records one public Short at 22 October 2026, 17:05:56 SAST. The known elapsed interval to 15 November 2026, 09:44:45 SAST is 23 days, 16 hours, 38 minutes, 49 seconds, but complete current history, uncertain upload attempts and the correct destination schedule are not available. Do not schedule or calculate a next slot from this stale snapshot.

The current branch's schedule workflows execute from `main`; a PR-branch schedule is not active production automation. Keep PR #1 open/draft/unmerged and do not reconcile its 3,566/4 divergence destructively.

---

# 14 November 2026 — Release gate evidence at source/test SHA 806b784

**Candidate:** `806b784d36e084f2621f586b52cae4939aea56e3` · **PR #1:** OPEN / DRAFT / UNMERGED · **main:** `fa00d28e7f58911482686e4ad69fac9f4701a2e6` unchanged · **comparison:** 3,549 ahead / 2 behind · 324 changed files · merge base `45352b73bb6cc4787b2a49988b575afb754ab627`.

## Verified engineering checks

- [x] 140/140 Node test files pass, zero skips.
- [x] 44 Python tests pass.
- [x] npm audit reports zero vulnerabilities.
- [x] Promotional plan validation passes; 10 private drafts across five weeks, no more than two per week.
- [x] Queue policy: 72 elapsed-hour minimum and 216-hour rolling cycle; publishing disabled.
- [x] Queue readiness: 784/784 tests, zero skips; 16 queue items.
- [x] Content quality: 784/784 tests, zero skips.
- [x] Chromium dashboard acceptance: 29/29.
- [x] Cloudflare durable-state unit tests: 9/9.
- [x] Deployment recovery smoke: two tests pass.
- [x] Metadata fail-closed validation passes; unreviewed metadata and asset-register examples remain blocked.
- [x] Non-destructive branch inventory and isolated main/candidate baseline comparison pass.
- [x] Nature Frontiers local draft package validates; no provider write was made.
- [x] npm lockfile verification passes.

## Release gates still HOLD

- [ ] Independently reconcile full YouTube public/private/unlisted/scheduled history and all pending/uncertain upload attempts using current authorized evidence.
- [ ] Verify SonicVhibez/Sonic Fire as a distinct YouTube destination in Metricool; the current connected brand is Nature Frontiers SA with Facebook/Instagram only.
- [ ] Create and verify real Short MP4, thumbnail and render manifest; no such assets exist at candidate SHA.
- [ ] Create long-form render manifest only after real assets and rights are verified.
- [ ] Obtain genuine rights evidence for footage, narration and music; complete human factual, compliance and playback review.
- [ ] Recheck the exact Vault Selar page/seller. Keep the other two product disclosures on HOLD.
- [ ] Refresh the expired Nature Frontiers Meta access token directly in GitHub Actions secrets if that separate integration is required.
- [ ] Configure Cloudflare Access service tokens and verify authenticated remote persistence, audit, concurrency and restart recovery.
- [ ] Independently verify branch protection; GitHub API currently returns 403 to this integration.

## Publishing and queue controls

- [x] Public publishing disabled.
- [x] Unattended publishing disabled.
- [x] Safari affiliate campaign remains inactive with no approved destination.
- [x] No Metricool post created, edited or scheduled.
- [x] No YouTube upload or publication attempted.
- [x] No main edit, PR merge, reset, rebase, force-push or destructive reconciliation.
- [x] All proposed promotional content remains private and `DRAFT_ONLY`; no publication timestamp is assigned.
- [ ] Do not schedule until the destination's complete history and queue can be inspected and every publication gap is calculated at **72 full hours or more** in Africa/Johannesburg.

The passing engineering checks do not override the owner-controlled production gates. Scheduled GitHub workflows execute from `main`; the PR branch's schedule is not active production automation.

---

# 13 November 2026 — Short 011 prepared; Cloudflare route tests and CI verified

**Source/test SHA:** `8daa78c0cdd25a2f08dd73310cae4a65c16b4279`. Current branch head before this documentation commit: `2211a5e5957678b91e8899a9ca0d3ad632297a47`.  
**PR #1:** OPEN · DRAFT · UNMERGED. **main:** `fa00d28e7f58911482686e4ad69fac9f4701a2e6` unchanged. **Merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627`.  
**Branch comparison at source/test SHA:** 3,527 ahead / 2 behind · 323 PR files. No main edit, merge, reset, rebase, force-push or destructive reconciliation.

## Promotional content

Added `sonicvhibez-short-011-wildlife-broll` for the week beginning **7 December 2026**. The plan now has nine private `DRAFT_ONLY` Shorts: two each for 9, 16, 23 and 30 November, and one for 7 December. Every week remains at or below the two-Short cap. Publication and scheduling are disabled; no publication timestamps were added.

- **SEO title:** Wildlife Documentary B-Roll: 3 Shots That Save the Edit
- **Primary phrase:** wildlife documentary B-roll
- **Runtime target:** 55 seconds; 133-word narration draft.
- **Script:** habitat context, natural movement and detail cutaways; no baiting, chasing or staged animal behaviour.
- **Product:** Complete YouTube Wildlife Creator's Vault — `https://selar.com/0u19v8u99l`.
- **Description:** starts with the primary phrase, includes the exact Selar link, an ADVERTISEMENT label and the owner-approved direct-sales disclosure: “This product is sold through my own Selar business; purchases generate revenue for my business.” This approval applies only to the Vault.
- **Hashtags:** `#WildlifeFilmmaking #WildlifeDocumentary #WildlifeVideo #Broll #YouTubeCreator`.
- **Thumbnail direction:** three genuine, rights-cleared frames (habitat, naturally recorded movement, detail); text “DON'T MISS B-ROLL”. No thumbnail asset or rendered MP4 is claimed.

### Search intent

Current qualitative evidence supports B-roll/cutaways, shot variety and ethical wildlife filming: [World Nomads wildlife-filmmaking masterclass](https://member.worldnomads.com/explore/guides/wildlife-filmmaking), [Concolor Media shot types](https://www.concolormedia.com/en/blog/types-of-shots-wildlife-video/), and [Serengeti African Tours filming guide](https://serengetiafricantours.com/how-to-film-a-wildlife-documentary-on-your-safari/). [AquaExposure's storytelling guide](https://www.aquaexposure.com/nl/blog/onderwatervideo-storytelling-duik-vertellen) supports the general use of B-roll for context and atmosphere. No measured global volume or competition is claimed. vidIQ had three credits remaining, below its five-credit keyword call cost.

### Validation fix

The first content-quality run on `14c201a` failed because the existing freshness test used a fixed 12 November reference time and treated Short 011's 13 November research timestamp as future-dated. Commit `8daa78c` made the test reference time derive from the latest checked-in evidence, retained stale/future threshold tests, and added a Short 011-specific regression. The corrected exact-source [content-quality run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387665) passed **783/783, zero failures, zero skips**.

## Cloudflare state routes

Commit `82d7382` added integration tests for `GET /api/state/backups`, `POST /api/state/backup` and `POST /api/state/restore`: when remote Cloudflare state is not configured, all three return 503, local state remains byte-identical, and no revision/pending metadata is created. Restore validation rejects missing confirmation, blank backup IDs, zero/fractional/string expected revisions and stale revisions before any remote restore call.

The API matrix remains **45 protected routes / 45 authentication-negative PASS / 37 overall PASS / 8 BLOCKED**. The three Cloudflare state routes remain BLOCKED overall because authenticated Node-to-Worker success, durable persistence, audit, concurrency and restart acceptance still need Cloudflare Access service-token configuration. The matrix does not overstate negative-path tests as full route acceptance.

## Exact-source CI results

At source/test SHA `8daa78c`:
- [Content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387665): **783/783 PASS**, zero skips.
- [Automation/security](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387638): **140/140 Node test files**, 44 Python tests, zero skips; npm audit **0 vulnerabilities**.
- [Dashboard Chromium E2E](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387699): **29/29 PASS**.
- [Queue readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387624): PASS — 16 queue items, 72-hour minimum, 216-hour rolling cycle, publishing disabled.
- [Cloudflare Worker durable state](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387762): **9/9 PASS**.
- [Deployment recovery](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387826): PASS.
- [Branch inventory](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387613): PASS, non-destructive.
- [Nature Frontiers local draft validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387616): PASS, local-only; no Meta API write.
- [Isolated main/candidate baseline](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387657): PASS; exact main and candidate tests completed and the comparison artifact was uploaded.
- [Metadata validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387880): PASS; the default checker remains fail-closed and unreviewed examples remain blocked.
- [Production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43385387595): HOLD/expected fail-closed result.

## Destination and spacing

- Metricool exposes one mixed brand labelled Nature Frontiers (`7545638`). Its YouTube channel ID `UCSlkuPfHH78oGC1o418HV4w` matches read-only vidIQ SonicVibes/`@sonicvhibez`. Nature Frontiers' own YouTube channel ID `UC41xXhw22o6Q2I2pTKB2kOg` is different. The SonicVhibez channel identity is matched, but no separate SonicVhibez-only Metricool brand exists; no Metricool write was attempted.
- The scheduled-post query returned 20 future Nature Frontiers records, all `draft=true` and `autoPublish=false`; all have Facebook provider entries and one also has Instagram with auto-publishing false. No YouTube provider row appeared. All were left unchanged. The scheduled-post endpoint does not return already-published records.
- Fresh read-only vidIQ inventory returned one public Short, zero private and zero unlisted videos, no scheduledPublishAt value and no next page. Last actual publication: **22 October 2026, 17:05:56 SAST**. At **13 November 2026, 09:10:21 SAST**, elapsed time was **21 days, 16 hours, 4 minutes, 25 seconds**. Metricool showed no YouTube scheduled provider row. The inspected interval exceeds 72 hours; no next slot was proposed. Pending/uncertain upload-attempt reconciliation remains a pre-upload gate.
- No final promotional MP4 or thumbnail is verified. HeyGen's previously exhausted monthly free allowance was not bypassed; no paid generation, upload, publication, live scheduling, account reconnection or auto-publishing change occurred.
- Vault seller Click 47 was last verified 9 November; its page could not be freshly reopened today. Prompt Pack and 90-Day Blueprint disclosures remain HOLD.

## Remaining release blockers

1. Complete pending/uncertain upload-attempt reconciliation before any upload.
2. Genuine rights-cleared footage, narration and music; final render manifests, MP4 and thumbnail; human factual, rights, compliance, playback and thumbnail review.
3. Product-specific disclosure approval for the Prompt Pack and 90-Day Blueprint.
4. Authenticated Node-to-Cloudflare state access using Cloudflare Access service-token credentials; no secrets were requested or entered in chat.
5. Per-operation private-upload authorization and final secure OAuth/upload-receipt verification.
6. Full semantic review of the divergent branch history; branch protection remains unverified because the GitHub protection endpoint is unavailable to this connection.

Public/unattended publishing remains disabled. GitHub scheduled workflows execute from `main`; PR-branch CI is verification evidence, not production automation.

---

# 12 November 2026 — second November 30 creator-education Short and current provider checkpoint

**Branch before this documentation update:** `codex/marketing-machine-audit-fixes` at `7e8bd9b9bb0fbe6505ffde9afa571c8e6e02c0c0`.  
**Tested content/test commit:** `8464dbfe901feeadd83a1b919315247c06ee22a7`; the current branch also contains a plan-note-only descendant.  
**PR #1:** OPEN · DRAFT · UNMERGED. **main:** `fa00d28e7f58911482686e4ad69fac9f4701a2e6` unchanged. **Merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627`.  
**Branch comparison:** 3,521 ahead / 2 behind · 323 PR files. No main edit, merge, reset, rebase, force-push or destructive reconciliation.

## Draft-only promotional content

- Added `sonicvhibez-short-010-wildlife-shot-list` to the week beginning 30 November 2026: title **“Wildlife Documentary Shot List: 3 Shots to Plan”**, primary phrase **“wildlife documentary shot list”**, 123-word script, approximately 55-second target, exact approved Vault Selar URL, five hashtags, thumbnail direction and production checklist.
- The item is `DRAFT_ONLY`, private and has no publication/scheduling timestamp. It uses the product-specific owner-approved direct-sales disclosure verbatim. This approval applies only to the Complete YouTube Wildlife Creator's Vault.
- The plan now has eight creator-education Shorts: two each for weeks beginning 9, 16, 23 and 30 November. Every week remains at or below the two-Short cap. Publication and scheduling remain disabled.
- Search evidence for Short 010 is qualitative web-search intent, not measured global volume: current indexed guides discuss wildlife shot lists, establishing/medium/detail sequences and ethical filming. Sources: [Concolor Media](https://www.concolormedia.com/en/blog/types-of-shots-wildlife-video/), [Africa Media](https://africa-media.org/careers/how-to-get-the-best-shots-for-your-wildlife-documentary/), and [KiliSherpas](https://kilisherpas.com/blogs/how-to-film-a-wildlife-documentary-on-your-safari-in-tanzania). vidIQ had 3 credits remaining; its keyword-research call costs 5 credits, so no new volume/competition estimate was claimed.
- The Full Video Creation Prompt Pack and YouTube Success Blueprint remain disclosure HOLD. The Vault disclosure is not transferable.
- Seller Click 47 was last verified against the Vault's exact Selar page on 9 November 2026. A fresh direct page open on 12 November was inaccessible, so seller/listing details were not re-certified today.

## Exact-source CI for the content/test change

At content/test commit `8464dbfe901feeadd83a1b919315247c06ee22a7`:

- [Automation/security](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181711777) — passed; 140/140 Node test files, 0 failures/0 skips; 44 Python tests passed; npm audit found 0 vulnerabilities; promotional-plan validation reported **8 SonicVhibez Short drafts**, weekly cap enforced, publication/scheduling disabled.
- [Content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181712777) — 781/781 passed, 0 failures/0 skips.
- [Dashboard Chromium E2E](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181711600) — 29/29 passed.
- [Queue readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181711576), [Cloudflare durable-state](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181711786), [deployment recovery](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181711880), [isolated main/candidate baseline](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181711865), [branch inventory](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181711555), [metadata validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181711603), and [local Nature Frontiers draft validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181711674) — passed. Nature Frontiers validation is local-only; it did not write to Meta.
- [Production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43181711761) — intentional HOLD/failure because owner-controlled production evidence remains incomplete. The queue workflow also records live YouTube history as BLOCKED for any upload. These CI results do not authorize upload or publication.

## Metricool, destination and spacing

- Metricool returned one brand, `Nature Frontiers` (`7545638`). Its `youtubeData` is SonicVibes channel `UCSlkuPfHH78oGC1o418HV4w`, matching vidIQ's `@sonicvhibez`; Nature Frontiers' own YouTube channel is a different ID, `UC41xXhw22o6Q2I2pTKB2kOg`. There is no separate SonicVhibez-only Metricool brand, so no post was created. The mixed brand's Facebook/Instagram networks remain Nature Frontiers only.
- The read-only Metricool schedule query returned 21 records and no YouTube provider rows. Eight future product-promotion records are `draft=true` and `autoPublish=false`. One earlier Vault promotion is already published to Facebook (11 November, 17:00 SAST; `autoPublish=false`); it was not changed. No Metricool record was created, edited, approved, cancelled or published in this run.
- The latest complete YouTube upload inventory remains the owner-reviewed 10 November 2026 snapshot: one public Short, zero private and zero unlisted. Its known actual publication time is 22 October 2026, 17:05:56 SAST. The elapsed gap to 12 November 2026, 10:11:06 SAST is **497 hours, 5 minutes, 10 seconds**. This historical gap exceeds 72 hours, but current complete history and the pending/uncertain upload-attempt ledger were not refreshed today. **Spacing clearance remains UNVERIFIED; no slot is approved and no scheduling is permitted.**
- No finished promotional MP4 or final thumbnail was verified. No video was rendered, uploaded or published; no paid generation or account reconnection was attempted.

## Remaining gates

1. Refresh complete public/private/unlisted SonicVhibez history and reconcile every pending/uncertain upload attempt immediately before any authorized upload.
2. Produce genuine rights-cleared footage, narration and music; create real render manifests and final MP4/thumbnail assets.
3. Complete human factual, rights, compliance, metadata, thumbnail and full-playback review against final asset hashes.
4. Obtain product-specific disclosure approval for the Prompt Pack and 90-Day Blueprint.
5. Complete authenticated Node-to-Cloudflare backup/restore route acceptance and operational rollback evidence.
6. Complete human semantic review of the 3,521-commit divergence and verify branch-protection state; the protection endpoint remains unavailable to this connection.

No public/unattended publishing, upload, schedule, account reconnection, paid generation or live provider mutation occurred. GitHub scheduled workflows execute from `main`; PR-branch CI is verification evidence, not production automation.

---

# Latest release-gate checkpoint — 12 November 2026

**Tested source/content commit:** `312cda20e4c7f2486367d5d4fcc82730ff8c9d30` · documentation-only checkpoint follows this commit.  
**Implementation branch:** `codex/marketing-machine-audit-fixes` · **PR #1:** OPEN · DRAFT · UNMERGED.  
**main:** `fa00d28e7f58911482686e4ad69fac9f4701a2e6` unchanged · **merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627`.  
**Divergence:** 3,518 ahead / 2 behind · PR changed files: 323.

## Exact-source implementation and CI

- Prepared Short 009 for the week beginning 30 November: 55-second target, 126-word script, title `How to Fact-Check Wildlife Videos Before You Publish`, primary phrase `how to fact-check wildlife videos`, exact approved Selar Vault link, owner-approved direct-sales disclosure, five hashtags, thumbnail direction, research sources and production checklist. It is private, `DRAFT_ONLY`, has no publication timestamp and does not exceed the two-Short weekly cap.
- The plan now contains seven Shorts: two each for weeks beginning 9, 16 and 23 November, and one for 30 November. No publication or scheduling dates are assigned.
- Keyword evidence is qualitative web-search intent, not measured volume. vidIQ had three credits remaining; its keyword-research and owned-upload-history calls each cost five credits, so no volume figures or fresh complete upload inventory are claimed. The validator now rejects keyword evidence older than 14 days or more than five minutes in the future.
- At exact source/content SHA `312cda20e4c7f2486367d5d4fcc82730ff8c9d30`: 140/140 Node test files passed, 44 Python tests passed, npm audit 0 vulnerabilities, content-quality 780/780 passed with zero failures/skips, dashboard Chromium 29/29 passed, queue readiness passed, deployment recovery passed, Cloudflare state passed, metadata passed, isolated baseline passed, branch inventory passed, local Nature Frontiers draft validation passed and lockfile validation passed.
- Production readiness [run 43179567491](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/43179567491) remains HOLD with seven blockers. No readiness claim is made.

## Products and disclosure

- The Complete YouTube Wildlife Creator's Vault is the only product with an owner-approved exact viewer-facing direct-sales disclosure: “This product is sold through my own Selar business; purchases generate revenue for my business.” Seller Click 47 was last verified in the product registry on 9 November 2026; the Selar page could not be freshly reopened through the web reader in this run.
- The Full Video Creation Prompt Pack Premium Edition and The YouTube Success Blueprint 90-Day Creator System remain candidate records with disclosure HOLD. The Vault approval is not transferable.
- Safari and generic external-affiliate campaigns remain INACTIVE. The exact approved Selar destination remains `https://selar.com/0u19v8u99l`.

## Destination, Metricool and publication spacing

- vidIQ identifies SonicVibes `@sonicvhibez`, channel `UCSlkuPfHH78oGC1o418HV4w`; the same channel ID is exposed as Metricool's YouTube network under its sole brand record, labelled Nature Frontiers (`7545638`). Nature Frontiers' own YouTube channel is separate: `UC41xXhw22o6Q2I2pTKB2kOg`. No separate SonicVhibez-only Metricool brand exists; no Metricool write was attempted.
- A fresh Metricool read returned 21 records. Eight future Selar/product-promotion records are Facebook-only pending drafts with `draft=true` and `autoPublish=false`; one earlier Vault promotion was already published to Facebook on 11 November at 17:00 SAST. No YouTube provider record appeared. No existing record was changed.
- The latest complete YouTube history snapshot remains the read-only inventory from 10 November 2026 04:35:06Z: one public Short, zero private and zero unlisted; its actual publication was 22 October 2026 17:05:56 SAST. At 12 November 2026 09:54:29 SAST, 496h 48m 33s had elapsed. This historical interval exceeds 72 hours, but the current complete history and pending/uncertain upload ledger were not refreshed. Full spacing clearance remains **UNVERIFIED**. Do not schedule or upload.
- The current Metricool schedule contains no SonicVhibez YouTube provider record. The local promotional plan has no publication timestamps and publication/scheduling flags remain false.

## Remaining production gates

- Independently reconcile current public/private/unlisted YouTube history and every pending/uncertain upload attempt before any authorized private upload.
- Genuine rights-cleared footage, narration and music; shot-level rights review; real Short/long-form render manifests; final `media/next-short.mp4`; final hashes.
- Human factual, metadata, rights, compliance and full-playback review.
- Product-specific disclosure approval for Prompt Pack and Success Blueprint.
- Complete authenticated Node-to-Cloudflare backup/restore acceptance and deployment/rollback evidence.
- Full semantic Git review and branch-protection verification remain outstanding.

Public/unattended publishing remains disabled. No video was rendered, uploaded, scheduled or published; no account was reconnected, no paid generation was attempted and no existing Metricool record was changed. GitHub scheduled workflows execute from `main`, not from the PR branch.

---

# Latest release-gate checkpoint — 11 November 2026

**Tested code/test commit:** `a6ec55317f0890601e9206c68c61a933c359b946`  
**Documentation head before this checkpoint update:** `a2c1cf642b890d49b63e0ac07d4bdffc56271120`  
**Implementation branch:** `codex/marketing-machine-audit-fixes` · **PR #1:** OPEN · DRAFT · UNMERGED  
**main:** `fa00d28e7f58911482686e4ad69fac9f4701a2e6` unchanged · **merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627`  
**Divergence at checkpoint:** 3,516 ahead / 2 behind · PR changed files: 323. This checkpoint update is documentation-only; it does not change source/test code.

## Owner-independent implementation completed

- Added `test/api-route-acceptance-matrix.test.mjs`. It checks all 45 source-derived protected API method/path pairs exactly once, reconciles inventory and acceptance counts, requires authentication-negative PASS on every route, and preserves unknown branch-protection status as `null`.
- Refreshed `docs/API_ROUTE_ACCEPTANCE_MATRIX.json` with the current branch comparison and exact-head evidence. The matrix still records 37 PASS / 8 BLOCKED; the new consistency test does not upgrade any blocked route.
- The source/test commit `a6ec55317f0890601e9206c68c61a933c359b946` passed CI, and its documentation-only descendant passed the same checks on the exact current head `4f489e5e822e9a0b485076732567719b075b243f`.

## Exact-head CI evidence

- [Content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556610): 778/778 Node tests, zero failures and zero skips.
- [Automation/security](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556801): 140/140 Node test files, 44 Python tests, zero skips, npm audit 0 vulnerabilities, JavaScript syntax and Python compilation checks passed.
- [Dashboard Chromium E2E](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556532): 29/29 passed.
- [Queue readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556675): PASS; 16 queue items, 72-hour elapsed minimum, 216-hour rolling long-form/long-form/Short cycle, publishing disabled.
- [Cloudflare durable-state checks](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556459), [metadata validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556436), [isolated main/candidate baseline](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556533), [branch inventory](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556445), [deployment recovery](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556572) and [local Nature Frontiers draft-package validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556490) passed. Nature Frontiers validation is local-only; it made no Meta API write.
- [Production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42987556794): HOLD — 7 blockers. The workflow intentionally fails closed; this is not a production pass.

## Promotional workflow and SEO

- Six creator-education Shorts remain `DRAFT_ONLY`, each targeting about 55 seconds: two for each week beginning 9, 16 and 23 November. The weekly maximum of two is met; no publication timestamp has been added.
- Short 005 and Short 007 use the Complete YouTube Wildlife Creator's Vault and its owner-approved direct-sales disclosure. Shorts 003/008 (Prompt Pack) and 004/006 (90-Day Blueprint) remain disclosure HOLD. Approval is product-specific and is not transferred.
- Seller Click 47 was last verified on 9 November. The Vault's direct-sales disclosure was owner-approved on 10 November. The other two products are owner-confirmed direct-sales candidates but their viewer-facing disclosure remains unverified. The separate campaign-management record still lacks its exact preview approval receipt and remains draft-only.
- Current qualitative search-intent checks support niche validation, ethical wildlife photography, YouTube outlining and structured script prompts. No current measured search volume or competition is claimed: vidIQ reports 3 credits remaining, below the 5-credit keyword-research call cost. Existing 7–8 November volume estimates remain historical provider estimates.
- Safari and generic external-affiliate campaigns remain INACTIVE. The exact approved Selar destination remains `https://selar.com/0u19v8u99l`.

## Destination, schedule and 72-hour rule

- The verified promotional YouTube account is SonicVibes `@sonicvhibez`, channel `UCSlkuPfHH78oGC1o418HV4w`. Nature Frontiers is a separate YouTube channel `UC41xXhw22o6Q2I2pTKB2kOg`; it is not a promotional target.
- Metricool still exposes one brand record labelled Nature Frontiers (`7545638`), but its YouTube network ID matches SonicVibes. The same brand record contains Nature Frontiers Facebook/Instagram connections; no separate SonicVhibez-only brand exists. No Metricool write was attempted.
- A fresh Metricool read returned 20 scheduled records through 20 January 2027. Nine product-promotion records are Facebook and/or Instagram items with `status=PENDING`, `draft=false`, `autoPublish=false`; they are **not drafts**. Eleven other records are drafts with auto-publishing disabled. No YouTube provider record appeared; no record was changed.
- The latest complete authenticated YouTube uploads inventory is the read-only verification from 10 November 2026 04:35:06Z: one public Short, zero private and zero unlisted. Its actual publication was `2026-10-22T15:05:56Z` (17:05:56 SAST). At 11 November 2026 10:33:00 SAST, 473h 27m 04s had elapsed.
- The local queue has 16 items with no publication timestamps and `publishingEnabled=false`; all six promotional Shorts have `publicationAt=null`. The YouTube Studio scheduled queue and upload-attempt ledger were not independently refreshed in this run. The 72-hour gap from the last known upload is exceeded, but full next-slot clearance remains **UNVERIFIED**. Do not schedule or upload.

## Remaining release gates

- Complete current public/private/unlisted history and reconcile all pending/uncertain upload attempts immediately before any authorized private upload.
- Genuine rights-cleared footage, narration and music; real Short and long-form render manifests; final `media/next-short.mp4`; final hashes.
- Human metadata, factual, rights, playback and compliance review. No review flag may be set without actual review.
- Owner-approved exact viewer-facing disclosures for the Prompt Pack and 90-Day Blueprint; no transfer of the Vault disclosure approval.
- Cloudflare backup/restore routes require the configured endpoint, operator token and Cloudflare Access service-token credentials. Real Meta Page identity/provider acceptance remains external.
- Public/unattended publishing remains disabled. Safari remains inactive. No upload, publication, live scheduling, account reconnection, paid generation, existing-post mutation or main-branch change occurred.

GitHub scheduled workflows execute from `main`; PR-branch workflow runs are CI evidence, not active production automation.

---

# Latest release-gate checkpoint — 10 November 2026

**Current source/test candidate:** `102e83cae844abfbc6f6cf51f1628e9a8e5011cc`  
**Implementation branch:** `codex/marketing-machine-audit-fixes` · **PR #1:** OPEN · DRAFT · UNMERGED  
**main:** `fa00d28e7f58911482686e4ad69fac9f4701a2e6` unchanged · **merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627`  
**Divergence:** 3,498 ahead / 2 behind · PR changed files: 318. No main edit, merge, reset, rebase, force-push or destructive reconciliation.

## Owner-independent implementation completed

- The promotional Short validator now derives disclosure requirements from the exact product-registry approval record instead of forcing every product to remain on the same generic hold.
- For a product whose registry disclosure is `OWNER_APPROVED`, the draft must carry the exact matching approval timestamp and reference, an `ADVERTISEMENT` identifier and exact approved wording in the description, and the exact wording in the narration after an advertisement identifier.
- Products whose disclosure remains `UNVERIFIED` stay on `HOLD`; the rule does not transfer one product's approval to another.
- Short 005 (`How to Make a Wildlife Documentary: 3 Storytelling Shots`) now includes the owner-approved direct-sales disclosure for the Complete YouTube Wildlife Creator's Vault in its narration and description. It remains `DRAFT_ONLY`, 55-second target, with no publication timestamp.
- The first implementation candidate `e2f64208a527ae022a3520846d89a453594258e2` exposed three test assertions about disclosure ordering and a test fixture selecting the newly approved item. Those failures were corrected in `102e83cae844abfbc6f6cf51f1628e9a8e5011cc`; only the corrected exact-head results below are current.

## Exact-head CI evidence

- Content quality: [PASS — 776/776 Node tests, zero failures/skips](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42783860662).
- Automation/security: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42783860621) — 139/139 Node test files, 44 Python tests, npm audit 0 vulnerabilities, FFmpeg, JavaScript syntax and Python compilation checks.
- Dashboard Chromium E2E: [PASS — 29/29](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42783860732).
- Queue readiness: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42783860664) — 16 queue items; rolling long-form → long-form → Short policy; 72 elapsed-hour minimum; 216-hour cycle; publishing disabled.
- Cloudflare durable-state unit checks: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42783860619) — 9/9.
- Isolated main/candidate baseline: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42783860598).
- Non-destructive branch inventory: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42783860694).
- Deployment recovery smoke: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42783860979).
- Nature Frontiers local draft-package validation: [PASS, local-only](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42783860840); no provider-side post was created or changed.
- Metadata validation: still in progress at this checkpoint; no PASS is claimed.
- Production readiness: [HOLD — 7 blockers](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42783860889). This is the intentional fail-closed result.

## Promotional workflow and external gates

- The checked-in plan contains four creator-education drafts: two for the week of 9 November and two for the week of 16 November. The two-item weekly cap is respected; no fifth item or publication timestamp was added.
- Fresh keyword evidence is qualitative web-search intent only. No current measured volume or competition is claimed because the vidIQ five-credit keyword-research call was unavailable. Wildlife sequence guidance, structured YouTube script templates and 90-day planning templates support the selected lessons; see the corresponding source notes in `content/promotional-short-plan.json`.
- The latest authenticated YouTube inventory is complete as of 10 November 2026 04:35:06Z: one public Short, zero private and zero unlisted. The only known actual publication was 22 October 2026 17:05:56 SAST. At the 10 November 10:23:27 SAST inspection time, the elapsed interval was 449h 17m 31s. The upload-attempt ledger still requires immediate pre-upload reconciliation.
- Metricool exposes only Nature Frontiers brand `7545638`, with a SonicVibes YouTube channel field but no distinct SonicVhibez-only brand. Nine future records were returned through 10 February 2027; all are `draft=false` and `autoPublish=true`. Five are creator-product promotions; they are Facebook/Instagram records, not a verified SonicVhibez YouTube queue. No records were changed.
- Therefore the destination schedule and full 72-hour clearance remain UNVERIFIED; no publication date, live queue or schedule was created.
- Public/unattended publishing remains disabled. Safari remains inactive. No upload, publication, live scheduling, account reconnection, paid generation or existing-post mutation occurred.
- The seven current production blockers are listed in `docs/GO_LIVE_BLOCKERS.md`: final MP4 and rights-bound render manifests are absent; rights and compliance review plus human approval are incomplete; upload-attempt reconciliation is required immediately before any authorized private upload.

GitHub scheduled workflows execute from `main`; PR-branch runs are CI evidence, not active production automation.

---

## Follow-up verification — 8 November 2026

The test-only follow-up at `b149254a3d5b080be704790fa26529067e88a24a` corrects the dashboard UI contract test for delegated Cloudflare restore-button events. Exact-HEAD CI now passes 130/130 Node test files, 34 Python tests, 712/712 content-quality tests, 27/27 Chromium journeys, 8/8 Cloudflare state tests, queue readiness, metadata validation, isolated baseline, branch inventory, deployment recovery and lockfile checks. Production readiness remains **HOLD — 24 blockers**. Full run links and owner/acceptance gates are in [CURRENT_RELEASE_EVIDENCE_2026-11-08.md](CURRENT_RELEASE_EVIDENCE_2026-11-08.md). No main edit, merge, upload, publication, live schedule, account reconnection or existing Metricool record mutation occurred.

---

# Latest release-gate checkpoint — 8 November 2026

**Exact code/test candidate:** `6c71814aebc8a384badef8ebecd8ada67c76cb93`  
**Decision:** **HOLD / NOT PRODUCTION READY**. This checkpoint does not authorize merge, upload, scheduling or publication.  
**main:** `fa00d28e7f58911482686e4ad69fac9f4701a2e6` · **merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627` · **compare:** 3,150 ahead / 2 behind / 284 changed files.  
**PR #1:** OPEN · DRAFT · UNMERGED.

## Implementation verified on exact code/test candidate

- [x] Dashboard inventory ignores markup-like script/style strings; current static inventory is 118 controls, 17 forms and 49 routes.
- [x] Protected-route auth matrix covers 12 GET and 33 mutating API routes; unconfigured Cloudflare backup endpoints fail closed with an explicit 503.
- [x] Cloudflare integration test captures the ready server base URL; browser control count and backup controls are covered.
- [x] Promotional-plan validator accepts measured vidIQ estimates with caveats or qualitative HTTPS-cited search evidence without invented volume.
- [x] Three creator-education Short drafts are stored: 2 for 9 November, 1 for 16 November; all target about 55 seconds, remain DRAFT_ONLY, and have no publication timestamps.
- [x] Weekly maximum of 2 is enforced; publication and scheduling remain disabled.

## Exact-SHA CI

- [x] Automation/security [42460609571](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609571): 130/130 Node, 34 Python, zero skips, npm audit 0 vulnerabilities.
- [x] Content quality [42460609479](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609479): 712/712, zero failures/skips.
- [x] Chromium E2E [42460609449](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609449): 26/26.
- [x] Cloudflare durable-state unit checks [42460609491](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609491): 8/8.
- [x] Queue readiness [42460609549](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609549), metadata fail-closed validation [42460609489](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609489), isolated baseline [42460609494](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609494), branch inventory [42460609455](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609455), deployment recovery smoke [42460609598](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609598) and local Nature Frontiers draft-package validation [42460609492](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609492): PASS. The Nature Frontiers check is local-only, not provider-side creation/read-back.
- [ ] Production readiness [42460609465](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42460609465): HOLD — 24 blockers; intentionally fail-closed.

## Remaining acceptance gates

- [ ] DASH-001 — exhaustive dashboard control/form business journeys.
- [ ] API-001 — full route-by-route success, validation, persistence, audit, concurrency and restart acceptance.
- [ ] SCHED-001 — complete remote public/private/unlisted history, uncertain-attempt reconciliation, spacing and recovery acceptance.
- [ ] STATE-001 — configured durable remote state plus backup/restore failure injection and rollback acceptance.
- [ ] DEPLOY-001 — clean install, upgrade, rollback and recovery drills.
- [ ] GIT-002 — semantic review of the 3,150-commit divergence; inventory alone is not approval.
- [ ] Product compensation classification and exact viewer-facing disclosure approval for each Selar product.
- [ ] Distinct SonicVhibez/Sonic Fire YouTube-only destination and inspectable schedule.
- [ ] Genuine rights-cleared media/manifests, final MP4/thumbnail, human playback/compliance review, secure OAuth identity and per-operation private-upload authorization.
- [ ] Nature Frontiers future Metricool records must be owner-reviewed: six are pending with `draft=false` and `autoPublish=true`; they were not modified.

Full evidence: [CURRENT_RELEASE_EVIDENCE_2026-11-08.md](CURRENT_RELEASE_EVIDENCE_2026-11-08.md).

---

# Latest release-gate checkpoint — 7 November 2026

**Exact application/source/test candidate:** `9e04b6bf86784665a48e2b0f8c48b6b48287ec6c`  
**Decision:** **HOLD / NOT PRODUCTION READY**. This checkpoint records implementation and CI evidence; it does not authorize merge, upload, scheduling or publication.  
**main:** `fa00d28e7f58911482686e4ad69fac9f4701a2e6` · **merge base:** `45352b73bb6cc4787b2a49988b575afb754ab627` · **tested-candidate compare:** 2,985 ahead / 2 behind / 269 changed files.  
**PR #1:** OPEN · DRAFT · UNMERGED.

## Implementation verified on the exact candidate

- [x] Worker cooldown persistence failure retains the process lock; restart is blocked before a new dispatch API request.
- [x] Regression test covers HTTP 409 plus failed cooldown write and proves the durable restart stop signal.
- [x] Two supplied candidate Selar products have owner-confirmed SonicVhibez brand authorization; compensation/disclosure gates remain held.
- [x] Promotional Short plan validates exactly 2 draft items for the week of 9 November, no publication timestamps and no scheduling/publication.
- [x] SEO keyword evidence refreshed from vidIQ on 7 November; provider-estimated monthly searches are explicitly caveated.

## Exact-SHA CI

- [x] Automation/security [42351724517](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42351724517): 635 Node tests, 34 Python tests, zero skips, npm audit 0 vulnerabilities; Short-plan validation PASS.
- [x] Content quality [42351723953](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42351723953): PASS.
- [x] Chromium dashboard E2E [42351723872](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42351723872): 26/26 PASS.
- [x] Metadata [42351723937](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42351723937): PASS.
- [x] Isolated main/candidate baseline [42351723921](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42351723921): PASS.
- [x] Non-destructive branch inventory [42351723910](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42351723910): PASS; not semantic review.
- [x] Nature Frontiers local draft validation [42351723901](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42351723901): PASS; local-only, not provider-side creation/read-back.
- [x] Queue readiness [42351723885](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42351723885): PASS for the non-mutating preparation workflow.
- [ ] Production readiness [42351723913](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/42351723913): HOLD / fail-closed; this is not a production pass.

## Remaining acceptance gates

- [ ] DASH-001 — exhaustive dashboard control/form business journeys.
- [ ] API-001 — full route-by-route success, validation, persistence, audit, concurrency and restart acceptance.
- [ ] SCHED-001 — retry, cancellation, dead-letter, lease and restart recovery drills.
- [ ] STATE-001 — backup/restore failure injection and rollback acceptance.
- [ ] DEPLOY-001 — clean install, upgrade, rollback and recovery drills.
- [ ] GIT-002 — semantic review of the 2,985-commit divergence; inventory alone is not approval.
- [ ] Owner-controlled product compensation classification and exact viewer-facing disclosure approval.
- [ ] Distinct SonicVhibez/Sonic Fire YouTube-only Metricool destination and inspectable schedule.
- [ ] Genuine rights-cleared media/manifests, final MP4/thumbnail, human playback/compliance review, secure OAuth identity and per-operation private-upload authorization.

Full live evidence: [CURRENT_RELEASE_EVIDENCE_2026-11-07.md](CURRENT_RELEASE_EVIDENCE_2026-11-07.md).

---

---

# Live release checkpoint — 5 November 2026

**Exact tested source/test candidate:** `3e988b8019946cddda40975ec8d9d992e907e9bb`  
**Current branch HEAD:** `3e988b8019946cddda40975ec8d9d992e907e9bb`  
**Decision:** **HOLD / NOT PRODUCTION READY**. This documentation update does not authorize merge, upload, schedule or publication.

## Exact-SHA engineering evidence

- [x] Cancelled/rejected terminal job states are excluded from active job-slot reservation checks.
- [x] The shared reservation predicate is applied to reservation collection and all explicit draft/job slot-conflict checks.
- [x] Regression verifies active job reservation still blocks a duplicate (409, state unchanged).
- [x] Regression verifies an explicitly cancelled direct job releases its date for a replacement job.
- [x] 535/535 Node tests, zero failures/skips — [content quality run 41994223850](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41994223850).
- [x] 16 Python tests, npm audit 0 vulnerabilities, FFmpeg/ffprobe, JS syntax and Python compilation — [automation run 41994223823](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41994223823).
- [x] Chromium E2E 26/26 — [41994223963](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41994223963).
- [x] Metadata, isolated baseline, branch inventory, local draft validation and lockfile workflows passed — [metadata](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41994223877), [baseline](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41994223874), [inventory](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41994223840), [local draft validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41994223873), [lockfile](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41994218493).
- [ ] Production readiness: 12 blockers remain; [run 41994223917](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41994223917) correctly holds and retains the [diagnostic artifact](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41994223917/artifacts/13399372187).

## Remaining acceptance and owner gates

- [ ] DASH-001 — exhaustive dashboard control/form business acceptance.
- [ ] API-001 — full route-by-route success, validation, persistence, audit, concurrency and restart acceptance.
- [ ] SCHED-001 — retry, cancellation, dead-letter and restart recovery drills.
- [ ] STATE-001 — backup/restore failure injection and rollback acceptance.
- [ ] DEPLOY-001 — clean install, upgrade, rollback and recovery drills.
- [ ] GIT-002 — semantic review of the 2,613-commit divergence; inventory alone is not approval.
- [ ] Owner cadence decision, remote YouTube public/private/unlisted history and uncertain-attempt reconciliation, genuine rights-cleared assets/manifests, final MP4, human review, secure OAuth configuration and verified channel identity.
- [ ] Resolve the mixed Metricool brand mapping and the 7 future Nature Frontiers records (`draft=false`, `autoPublish=true`) through owner-directed account administration. Do not mutate those records in this workflow.
- [ ] Confirm the Wildlife Creator's Vault's Nature Frontiers wording is authorized for SonicVhibez; verify affiliate/paid relationship before disclosure is finalized.

Main remains `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`. Branch is 2,613 ahead / 2 behind / 233 changed files. PR #1 remains open, draft and unmerged. Branch protection is disabled. Public publishing remains disabled; Safari remains inactive. GitHub scheduled workflows execute from main, not from this PR branch.

---

# Current execution checkpoint — 4 November 2026

This checkpoint supersedes older live-state snapshots below. Historical entries remain for traceability. The exact tested source/test candidate is separated from this documentation-only refresh.

## Exact tested source/test candidate

- Source/test SHA: `c7fa402671528da06a180914d04a88a719766321`.
- New implementation: `scripts/dashboard-server.mjs` now converts dispatchable-job wall-clock slots with the strict IANA-aware `localDateTimeToIso` helper. Impossible legacy dates or malformed times fall back to `createdAt` instead of allowing `Date.parse` to normalize an invalid calendar date.
- New integration test: `test/dashboard-dispatchable-ordering.integration.test.mjs` seeds deliberately contradictory creation and schedule ordering, verifies chronological Johannesburg slot ordering, verifies invalid 31 November fallback, and confirms the authenticated `GET /api/jobs/dispatchable` response is read-only byte-for-byte with publishing disabled.

## Exact-SHA CI evidence

- Automation/security [41791967846](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41791967846): **PASS** — 108/108 Node test files, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe, JavaScript syntax and Python compilation passed.
- Dashboard Chromium E2E [41791967793](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41791967793): **PASS — 22/22 journeys**.
- Content quality [41791967824](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41791967824): **PASS**.
- Metadata [41791967873](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41791967873): **PASS**.
- Isolated main/candidate baseline [41791967771](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41791967771): **PASS**.
- Non-destructive branch inventory [41791967981](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41791967981): **PASS — inventory only; human semantic review remains open**.
- Nature Frontiers local draft-package validation [41791967914](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41791967914): **PASS for local validation only**; provider-side Meta draft creation/read-back was skipped.
- Production readiness [41791967832](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41791967832): **HOLD / fail-closed with 13 blockers**. This is not a production pass.

## Live Git state at the source/test candidate

- Main: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`.
- Compare: **2,528 ahead / 2 behind / 225 changed files**.
- PR #1: **OPEN, DRAFT, UNMERGED**. Branch protection is disabled. Main was not changed; no merge, reset, rebase, force-push or destructive reconciliation occurred.

## Current external and operational blockers

- Metricool exposes only Nature Frontiers brand `7545638`; no distinct SonicVhibez/Sonic Fire brand is selectable. Eight future Nature Frontiers records were returned; four are promotions for the supplied creator products (11, 14, 18 and 25 November 2026). All eight records have `draft=false` and `autoPublish=true`. They were not modified. Nature Frontiers is not an authorized SonicVhibez destination.
- vidIQ exposes channel title `SonicVibes`, handle `@sonicvhibez`, and ID `UCSlkuPfHH78oC1o418HV4w`. The owned-video history endpoint rejected this ID because it does not satisfy that endpoint's required channel-ID length pattern. Complete public/private/unlisted timestamp history therefore remains **UNVERIFIED**; do not schedule or claim a 72-hour clearance.
- The current destination schedule is not inspectable through a distinct SonicVhibez Metricool brand. Publication spacing remains **UNVERIFIED**.
- The existing 13 production blockers remain fail-closed, including verified channel identity and complete history/uncertain-upload reconciliation, genuine rights-cleared assets/manifests, human review, final media, secure OAuth configuration, and owner-approved cadence.
- No video upload, publication, new schedule, Metricool mutation, account reconnection, spend, public publishing enablement, or Safari activation occurred.

---

# Latest release-gate evidence — 3 November 2026

- Tested source/test candidate: `423a670ea56ec38fb9ec5c174f95614c69ac72be`.
- Dashboard browser E2E: [41595436080](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41595436080), **22/22 journeys**; added all-104-control/16-form identity and accessible-name acceptance.
- Automation/security: [41595440424](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41595440424), **105/105 Node test files, 16 Python tests, zero skips**. Content quality, metadata, isolated baseline, inventory, local draft validation and lockfile checks pass.
- Production readiness: [41595440415](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41595440415), **HOLD / 13 blockers**. Passing tests do not satisfy all six acceptance gates.
- Current channel/destination mismatch, eight unsafe future Nature Frontiers schedules and exact owner-controlled blockers are recorded in [CURRENT_RELEASE_EVIDENCE_2026-11-03.md](CURRENT_RELEASE_EVIDENCE_2026-11-03.md).

---

# Latest exact-source execution — 2 November 2026 (stable publication-slot identity)

- Exact tested source/test commit: `f478c45f438057c8b8e535aa8c3f96dab138c347`; implementation change: `eea2e976d74ad7975ec4b1ae032c6115f0abc423`.
- `scripts/schedule-policy.mjs` now rejects a proposed publication slot without a stable, non-empty string ID. `test/schedule-policy.test.mjs` covers missing, null, empty and whitespace-only IDs.
- Exact-SHA automation/security [41410293978](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41410293978) **PASS**: 471 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities.
- Dashboard Chromium E2E [41410293965](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41410293965) **PASS**: 21/21 journeys. Content quality [41410293992](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41410293992), metadata [41410293971](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41410293971), isolated baseline [41410294028](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41410294028), branch inventory [41410294086](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41410294086), and local Nature Frontiers draft validation [41410293953](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41410293953) **PASS**; local validation is not provider-side draft creation/read-back.
- Production readiness [41410293985](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41410293985) remains **HOLD / fail-closed with 13 blockers**.
- Source/test SHA comparison: **2,471 ahead / 2 behind / 205 changed files**. Main remains `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`. PR #1 remains open, draft and unmerged; branch protection remains disabled.
- Remaining owner-independent acceptance: exhaustive dashboard controls (DASH-001), full route acceptance (API-001), queue retry/cancel/dead-letter/recovery (SCHED-001), restore failure injection (STATE-001), clean install/upgrade/rollback (DEPLOY-001), and human semantic review of the divergent history (GIT-002).
- Owner-controlled gates: verified SonicVhibez/Sonic Fire identity and complete public/private/unlisted history; uncertain-upload reconciliation; genuine rights-cleared media/manifests; human playback, metadata and compliance approval; final rendered Short; secure YouTube OAuth/channel configuration; feasible owner-approved cadence.
- Metricool still exposes only Nature Frontiers brand `7545638`; seven future Nature Frontiers product promotions remain `draft=false` and `autoPublish=true`. No records were changed; Nature Frontiers is not a SonicVhibez destination.
- No upload, publication, schedule mutation, campaign activation, spend, account reconnection, merge, main edit or auto-publishing enablement occurred. Public publishing remains disabled; Safari inactive; approved Selar URL unchanged.

---

# Latest release gate snapshot — 2 November 2026 (narration concurrency and HTTP test reliability)

This checkpoint records the exact tested source/test commit separately from the documentation-only evidence refresh that follows.

## Exact tested candidate

- Source/test SHA: `fadf7ed58d8d1be5dc2e7999152601702df58788`.
- Main: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`.
- Comparison at source/test verification: **2,468 ahead / 2 behind / 205 changed files**.
- PR #1 remains **OPEN, DRAFT, UNMERGED**. Branch protection is disabled. Main is unchanged.

## Exact-SHA CI

- [x] Automation/security [41407405492](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41407405492): **PASS** — 470 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe, JavaScript syntax and Python compilation passed.
- [x] Dashboard Chromium E2E [41407405548](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41407405548): **PASS — 21/21 journeys**.
- [x] Locked install [41407400521](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41407400521): **PASS — 470 Node tests, zero skips**.
- [x] Content quality [41407405429](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41407405429): **PASS**.
- [x] Metadata [41407405401](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41407405401): **PASS**.
- [x] Isolated exact main/candidate baseline [41407400530](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41407400530): **PASS**.
- [x] Non-destructive branch inventory [41407405498](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41407405498): **PASS**.
- [x] Nature Frontiers local draft validation [41407405395](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41407405395): **PASS for local validation only**; no provider-side draft creation/read-back.
- [ ] Production readiness [41407405453](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41407405453): **HOLD — 13 blockers**, fail-closed as designed; do not override.

## New implementation and acceptance evidence

- [x] `POST /api/jobs/narration` has real-dashboard concurrency coverage: two simultaneous identical requests produce one narration generation and one idempotent reuse; both responses share exact artifact hashes; one start/ready audit pair persists; publishing remains disabled.
- [x] Nine dashboard server fixtures reserve OS-selected ephemeral ports.
- [x] All 100 dashboard integration HTTP calls disable keep-alive so long operations cannot leave stale sockets for subsequent fetches.
- [x] The exact-source automation and lockfile suites pass on `fadf7ed58d8d1be5dc2e7999152601702df58788`; no skipped tests.
- [x] API route matrix updated to **28 PASS / 3 NOT_TESTED / 4 BLOCKED** across 35 protected routes; all 35 authentication-negative checks pass. API-001 remains NOT_TESTED overall.

## Remaining application acceptance

- [ ] DASH-001: exhaustive acceptance of all 101 dashboard controls and 15 forms, not just 21 browser journeys.
- [ ] API-001: complete success, validation, authorization, persistence, audit, concurrency and restart acceptance for every applicable route.
- [ ] SCHED-001: full retry/manual-retry/cancel/dead-letter/ordering/shutdown/recovery acceptance and verified live publication history.
- [ ] STATE-001: backup/restore transaction and corruption/interruption/disk-full failure injection and rollback.
- [ ] DEPLOY-001: clean installation, supported runtime, configuration, secret handling, startup, upgrade, rollback and recovery.
- [ ] GIT-002: human semantic review of the 2,468-ahead / 2-behind divergence. Automated inventory is not human semantic approval.
- [ ] Branch protection: owner/admin setup and verification.

## Production and owner-controlled gates

- [ ] 13 production-readiness blockers remain; see `docs/GO_LIVE_BLOCKERS.md`.
- [ ] Verified SonicVhibez/Sonic Fire YouTube identity and complete public/private/unlisted history.
- [ ] Genuine rights-cleared Short and long-form media/manifests, final `media/next-short.mp4`, and human playback review.
- [ ] Human-reviewed metadata, rights and compliance.
- [ ] Securely configured YouTube OAuth environment and exact channel ID; never place secrets in chat.
- [ ] Owner-approved feasible cadence and verified 72-hour history check.
- [ ] Meta Page identity/permissions and provider-side draft creation/read-back remain unverified.
- [ ] Seven future Nature Frontiers promotional records remain scheduled with `draft=false` and `autoPublish=true`; no remote changes were made. Nature Frontiers is not a SonicVhibez destination.
- [ ] Safari campaign remains inactive until its exact HTTPS destination, disclosure and owner approval are supplied.

## Safety

- [x] PR #1 open, draft and unmerged.
- [x] `main` unchanged; no merge/reset/rebase/force-push/destructive reconciliation.
- [x] Nature Frontiers is not a SonicVhibez YouTube target.
- [x] Public/unattended YouTube publishing disabled.
- [x] Facebook/Instagram live publishing remains disabled in application configuration.
- [x] Safari campaign inactive; approved Selar destination unchanged.
- [x] No upload, publication, campaign activation, visibility change, Metricool schedule mutation, spend or account reconnection occurred.
- [x] Scheduled GitHub workflows execute from `main`; PR-branch workflow runs are validation evidence, not active production automation.

**Release verdict: IMPLEMENTATION INCOMPLETE — NOT PRODUCTION READY.** Passing exact-SHA tests do not satisfy all application-wide acceptance gates.

---

# Previous release gate snapshot — 2 November 2026 (narration concurrency and port-isolation acceptance, superseded by the checkpoint above)

This checkpoint records the exact tested source/test commit separately from the documentation-only evidence refresh that follows.

## Exact tested candidate

- Source/test SHA: `976baed2ecae5c5674edaa8d87ddf58dc2302d25`.
- Main: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`.
- Comparison at source/test verification: **2,466 ahead / 2 behind / 205 changed files**.
- PR #1 remains **OPEN, DRAFT, UNMERGED**. Branch protection is disabled. Main is unchanged.

## Exact-SHA CI

- [x] Automation/security [41406591894](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41406591894): **PASS** — 470 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe, JavaScript syntax and Python compilation passed.
- [x] Dashboard Chromium E2E [41406591946](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41406591946): **PASS — 21/21 journeys**.
- [x] Locked install [41406582526](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41406582526): **PASS — 470 Node tests, zero skips**.
- [x] Content quality [41406591908](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41406591908): **PASS**.
- [x] Metadata [41406591973](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41406591973): **PASS**.
- [x] Isolated exact main/candidate baseline [41406582514](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41406582514): **PASS**.
- [x] Non-destructive branch inventory [41406591901](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41406591901): **PASS**.
- [x] Nature Frontiers local draft validation [41406591931](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41406591931): **PASS for local validation only**; no provider-side draft creation/read-back.
- [ ] Production readiness [41406591895](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41406591895): **HOLD — 13 blockers**, fail-closed as designed; do not override.

## New implementation and acceptance evidence

- [x] `POST /api/jobs/narration` has real-dashboard concurrency coverage: two simultaneous identical requests produce one narration generation and one idempotent reuse; both responses share exact artifact hashes; one start/ready audit pair persists; publishing remains disabled.
- [x] `test/dashboard-server.test.mjs` uses OS-selected ephemeral ports for nine isolated server fixtures, replacing random fixed-range port selection after a prior `UND_ERR_SOCKET` test failure.
- [x] The exact-source lockfile and automation suites pass on `976baed2ecae5c5674edaa8d87ddf58dc2302d25`; no skipped tests.
- [x] API route matrix updated to **28 PASS / 3 NOT_TESTED / 4 BLOCKED** across 35 protected routes; all 35 authentication-negative checks pass. API-001 remains NOT_TESTED overall.

## Remaining application acceptance

- [ ] DASH-001: exhaustive acceptance of all 101 dashboard controls and 15 forms, not just 21 browser journeys.
- [ ] API-001: complete success, validation, authorization, persistence, audit, concurrency and restart acceptance for every applicable route.
- [ ] SCHED-001: full retry/manual-retry/cancel/dead-letter/ordering/shutdown/recovery acceptance and verified live publication history.
- [ ] STATE-001: backup/restore transaction and corruption/interruption/disk-full failure injection and rollback.
- [ ] DEPLOY-001: clean installation, supported runtime, configuration, secret handling, startup, upgrade, rollback and recovery.
- [ ] GIT-002: human semantic review of the 2,466-ahead / 2-behind divergence. Automated inventory is not human semantic approval.
- [ ] Branch protection: owner/admin setup and verification.

## Production and owner-controlled gates

- [ ] 13 production-readiness blockers remain; see `docs/GO_LIVE_BLOCKERS.md`.
- [ ] Verified SonicVhibez/Sonic Fire YouTube identity and complete public/private/unlisted history.
- [ ] Genuine rights-cleared Short and long-form media/manifests, final `media/next-short.mp4`, and human playback review.
- [ ] Human-reviewed metadata, rights and compliance.
- [ ] Securely configured YouTube OAuth environment and exact channel ID; never place secrets in chat.
- [ ] Owner-approved feasible cadence and verified 72-hour history check.
- [ ] Meta Page identity/permissions and provider-side draft creation/read-back remain unverified.
- [ ] Seven future Nature Frontiers promotional records remain scheduled with `draft=false` and `autoPublish=true`; no remote changes were made. Nature Frontiers is not a SonicVhibez destination.
- [ ] Safari campaign remains inactive until its exact HTTPS destination, disclosure and owner approval are supplied.

## Safety

- [x] PR #1 open, draft and unmerged.
- [x] `main` unchanged; no merge/reset/rebase/force-push/destructive reconciliation.
- [x] Nature Frontiers is not a SonicVhibez YouTube target.
- [x] Public/unattended YouTube publishing disabled.
- [x] Facebook/Instagram live publishing remains disabled in application configuration.
- [x] Safari campaign inactive; approved Selar destination unchanged.
- [x] No upload, publication, campaign activation, visibility change, Metricool schedule mutation, spend or account reconnection occurred.
- [x] Scheduled GitHub workflows execute from `main`; PR-branch workflow runs are validation evidence, not active production automation.

**Release verdict: IMPLEMENTATION INCOMPLETE — NOT PRODUCTION READY.** Passing exact-SHA tests do not satisfy all application-wide acceptance gates.

---

# Previous release gate snapshot — 2 November 2026 (before ephemeral-port fix)

This checkpoint records the exact tested source/test commit separately from the documentation-only evidence refresh that follows.

## Exact tested candidate

- Source/test SHA: `3975131985fdc05095d04f73893e1741a1094bec`.
- Main: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`.
- Comparison at source/test verification: **2,464 ahead / 2 behind / 205 changed files**.
- PR #1 remains **OPEN, DRAFT, UNMERGED**. Branch protection is disabled. Main is unchanged.

## Exact-SHA CI

- [x] Automation/security [41405801467](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41405801467): **PASS** — 470 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe, JavaScript syntax and Python compilation passed.
- [x] Dashboard Chromium E2E [41405795766](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41405795766): **PASS — 21/21 journeys**.
- [x] Content quality [41405801455](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41405801455): **PASS**.
- [x] Metadata [41405795662](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41405795662): **PASS**.
- [x] Locked install [41405795653](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41405795653): **PASS**.
- [x] Isolated exact main/candidate baseline [41405801432](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41405801432): **PASS**.
- [x] Non-destructive branch inventory [41405801450](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41405801450): **PASS**.
- [x] Nature Frontiers local draft validation [41405801377](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41405801377): **PASS for local validation only**; no provider-side draft creation/read-back.
- [ ] Production readiness [41405801293](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41405801293): **HOLD — 13 blockers**, fail-closed as designed; do not override.

## New implementation and acceptance evidence

- [x] `POST /api/jobs/narration` now has real-dashboard concurrency coverage: two simultaneous identical requests produce one narration generation and one idempotent reuse; both responses share exact artifact hashes; one start/ready audit pair persists; publishing remains disabled.
- [x] The UI double-click single-flight check remains independently covered.
- [x] API route matrix updated to **28 PASS / 3 NOT_TESTED / 4 BLOCKED** across 35 protected routes; all 35 authentication-negative checks pass. API-001 remains NOT_TESTED overall.
- [x] Exact regression is in `browser-tests/dashboard.spec.mjs` on `3975131985fdc05095d04f73893e1741a1094bec`.

## Remaining application acceptance

- [ ] DASH-001: exhaustive acceptance of all 101 dashboard controls and 15 forms, not just 21 browser journeys.
- [ ] API-001: complete success, validation, authorization, persistence, audit, concurrency and restart acceptance for every applicable route.
- [ ] SCHED-001: full retry/manual-retry/cancel/dead-letter/ordering/shutdown/recovery acceptance and verified live publication history.
- [ ] STATE-001: backup/restore transaction and corruption/interruption/disk-full failure injection and rollback.
- [ ] DEPLOY-001: clean installation, supported runtime, configuration, secret handling, startup, upgrade, rollback and recovery.
- [ ] GIT-002: human semantic review of the 2,464-ahead / 2-behind divergence. Automated inventory is not human semantic approval.
- [ ] Branch protection: owner/admin setup and verification.

## Production and owner-controlled gates

- [ ] 13 production-readiness blockers remain; see `docs/GO_LIVE_BLOCKERS.md`.
- [ ] Verified SonicVhibez/Sonic Fire YouTube identity and complete public/private/unlisted history.
- [ ] Genuine rights-cleared Short and long-form media/manifests, final `media/next-short.mp4`, and human playback review.
- [ ] Human-reviewed metadata, rights and compliance.
- [ ] Securely configured YouTube OAuth environment and exact channel ID; never place secrets in chat.
- [ ] Owner-approved feasible cadence and verified 72-hour history check.
- [ ] Meta Page identity/permissions and provider-side draft creation/read-back remain unverified.
- [ ] Seven future Nature Frontiers promotional records remain scheduled with `draft=false` and `autoPublish=true`; no remote changes were made. Nature Frontiers is not a SonicVhibez destination.
- [ ] Safari campaign remains inactive until its exact HTTPS destination, disclosure and owner approval are supplied.

## Safety

- [x] PR #1 open, draft and unmerged.
- [x] `main` unchanged; no merge/reset/rebase/force-push/destructive reconciliation.
- [x] Nature Frontiers is not a SonicVhibez YouTube target.
- [x] Public/unattended YouTube publishing disabled.
- [x] Facebook/Instagram live publishing remains disabled in application configuration.
- [x] Safari campaign inactive; approved Selar destination unchanged.
- [x] No upload, publication, campaign activation, visibility change, Metricool schedule mutation, spend or account reconnection occurred.
- [x] Scheduled GitHub workflows execute from `main`; PR-branch workflow runs are validation evidence, not active production automation.

**Release verdict: IMPLEMENTATION INCOMPLETE — NOT PRODUCTION READY.** Passing exact-SHA tests do not satisfy all application-wide acceptance gates.

---

# Previous release gate snapshot — 1 November 2026, 08:00 UTC (superseded by the checkpoint above)

This snapshot supersedes older release snapshots below. The exact tested source/test candidate is recorded separately from the documentation-only evidence refresh that follows.

## Exact tested candidate

- Source/test SHA: `49c5814b4e8bfcea87bd44116f0371d1d8707cf1`.
- Main: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`.
- Compare: **2,384 ahead / 2 behind / 200 changed files**.
- PR #1 remains OPEN, DRAFT, UNMERGED. Branch protection is disabled. Main is unchanged.

## Exact-SHA CI

- [x] Automation/security [41286846866](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41286846866): PASS; 461 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe and syntax checks passed.
- [x] Content quality [41286846827](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41286846827): PASS, 461 tests, zero skips.
- [x] Metadata [41286846854](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41286846854): PASS, 461 tests, zero skips.
- [x] Dashboard Chromium E2E [41286846873](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41286846873): PASS, 20/20 journeys.
- [x] Isolated exact main/candidate baseline [41286846845](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41286846845): PASS.
- [x] Non-destructive branch inventory [41286846889](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41286846889): PASS.
- [x] Nature Frontiers local draft validation [41286846829](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41286846829): PASS for local validation only; no provider-side draft creation/read-back.
- [ ] Production readiness [41286846833](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41286846833): HOLD / 13 blockers; expected fail-closed result, do not override.

## New implementation and acceptance evidence

- [x] Multi-scene rendering now binds each planned scene to the exact source asset ID and sequence position; reordered source timelines are rejected before rendering. Regression test: `test/multi-scene-render.test.mjs`.
- [x] `POST /api/drafts/update`: concurrent edits to distinct drafts both succeed, each persists one authenticated audit event, restart read-back succeeds, unknown draft IDs return 404 without mutation, and publication remains disabled. Test: `test/dashboard-api-draft-update-concurrency.integration.test.mjs`.
- [x] Existing update route validation still rejects invalid dates and attempts to grant rights confirmation without state mutation.
- [x] The draft-update route is now **overall PASS** in the route matrix; route-level counts are **10 PASS / 21 NOT_TESTED / 4 BLOCKED** across 35 protected routes.

## API-001 route register

- 35 protected routes; 35 authentication-negative checks pass.
- 10 overall PASS / 21 NOT_TESTED / 4 BLOCKED.
- `POST /api/drafts/update` is PASS based on exact-SHA real-server success, validation, persistence, audit, concurrency and restart evidence.
- API-001 overall remains NOT_TESTED; 21 routes are still not fully accepted and four remain externally blocked.

## Remaining application acceptance

- [ ] DASH-001: exhaustive acceptance of all dashboard controls and forms.
- [ ] API-001: full success, validation, authorization, persistence, audit, concurrency and restart acceptance for every applicable route.
- [ ] SCHED-001: full retry/manual-retry/cancel/dead-letter/ordering/shutdown/recovery acceptance and verified live publication history.
- [ ] STATE-001: backup/restore transaction and corruption/interruption/disk-full failure injection and rollback.
- [ ] DEPLOY-001: clean installation, supported runtime, configuration, secret handling, startup, upgrade, rollback and recovery.
- [ ] GIT-002: human semantic review of the 2,384-ahead / 2-behind divergence. Automated inventory is not human semantic approval.
- [ ] Branch protection: owner/admin setup and verification.

## Production and owner-controlled gates

- [ ] 13 production-readiness blockers resolved independently (see `docs/GO_LIVE_BLOCKERS.md`).
- [ ] Verified SonicVhibez channel identity and complete public/private/unlisted history.
- [ ] Real Short and long-form rights-cleared media/manifests; final `media/next-short.mp4`.
- [ ] Genuine human metadata, rights, compliance and content review.
- [ ] YouTube OAuth secrets configured securely and exact channel ID verified.
- [ ] Owner-approved cadence decision and 72-hour history check.
- [ ] Meta Page identity/permissions and provider-side draft creation/read-back.
- [ ] Owner review of seven future external Metricool records; no remote changes made. All remain scheduled with auto-publishing enabled and are not drafts.
- [ ] Safari campaign remains inactive until its exact destination, disclosure and owner approval are supplied.

## Safety

- [x] PR #1 open, draft and unmerged.
- [x] `main` unchanged; no merge/reset/rebase/force-push/destructive reconciliation.
- [x] Nature Frontiers is not a SonicVhibez YouTube target.
- [x] Public/unattended YouTube publishing disabled.
- [x] Facebook/Instagram live publishing disabled in application configuration.
- [x] Safari campaign inactive; approved Selar destination unchanged.
- [x] No remote publishing, campaign activation, visibility or schedule mutation performed.

**Release verdict: IMPLEMENTATION INCOMPLETE — NOT PRODUCTION READY.** Passing exact-SHA tests do not satisfy all application-wide acceptance gates.

---

# Latest release gate snapshot — 1 November 2026, 07:44 UTC

This snapshot supersedes older release snapshots below. Exact-SHA results are recorded separately from owner-controlled production gates.

## Exact tested candidate

- Source/test SHA: `cc1f828fdff39d400156427e51868e0d40317c2c`.
- Main: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`.
- Compare at verification: **2,376 ahead / 2 behind / 199 changed files**.
- PR #1 remains OPEN, DRAFT, UNMERGED. Branch protection is disabled. Main is unchanged.

## Exact-SHA CI

- [x] Automation/security [41285809733](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41285809733): PASS; 459 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe, JavaScript syntax and Python compilation passed.
- [x] Content quality [41285809704](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41285809704): PASS.
- [x] Metadata [41285809693](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41285809693): PASS.
- [x] Dashboard Chromium E2E [41285809691](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41285809691): PASS, 20/20 journeys.
- [x] Isolated exact main/candidate baseline [41285809692](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41285809692): PASS.
- [x] Non-destructive branch inventory [41285809749](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41285809749): PASS.
- [x] Nature Frontiers local draft validation [41285809697](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41285809697): PASS for local validation only; no provider-side draft creation/read-back.
- [ ] Production readiness [41285809689](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41285809689): HOLD / 13 blockers; expected fail-closed result, do not override.

## New implementation and acceptance evidence

- [x] Rights evidence validation: timezone-qualified real timestamp; symlink-free regular source/licence files; non-empty files; SHA-256 digest format validation. Unit regression tests cover malformed dates, offsets, symlinks and digest results.
- [x] Rights verification API integration: unauthorized, missing-input, unknown-job, prohibited-use no-mutation, concurrent duplicate fencing, durable hash/audit persistence and restart recovery. Uses test-only fixtures, not genuine rights proof.
- [x] Production job creation now checks the authoritative configured day/format before creating a job; unsupported Thursday production jobs are rejected. Only Tuesday/long-form and Saturday/Short draft-preparation slots are configured. These are not publication slots.
- [x] Schedule configuration remains available to the subsequent 72-hour reservation check; exact-candidate automation/content/metadata/baseline/dashboard checks pass after the scope fix.

## API-001 route register

The latest matrix snapshot records 35 protected routes, 35 authentication-negative passes, 9 overall PASS, 22 NOT_TESTED and 4 BLOCKED. The rights-verification route is one of the nine PASS routes, based on its exact-SHA HTTP integration test. API-001 overall remains NOT_TESTED.

## Remaining application acceptance

- [ ] DASH-001: exhaustive acceptance of all dashboard controls and forms.
- [ ] API-001: full success, validation, authorization, persistence, audit, concurrency and restart acceptance for every applicable route.
- [ ] SCHED-001: full retry/manual-retry/cancel/dead-letter/ordering/shutdown/recovery acceptance and verified live publication history.
- [ ] STATE-001: backup/restore transaction and corruption/interruption/disk-full failure injection and rollback.
- [ ] DEPLOY-001: clean installation, supported runtime, configuration, secret handling, startup, upgrade, rollback and recovery.
- [ ] GIT-002: human semantic review of the 2,376-ahead / 2-behind divergence. Automated inventory is not human semantic approval.
- [ ] Branch protection: owner/admin setup and verification.

## Production and owner-controlled gates

- [ ] 13 production-readiness blockers resolved independently (see `docs/GO_LIVE_BLOCKERS.md`).
- [ ] Verified SonicVhibez channel identity and complete public/private/unlisted history.
- [ ] Real Short and long-form rights-cleared media/manifests; final `media/next-short.mp4`.
- [ ] Genuine human metadata, rights, compliance and content review.
- [ ] YouTube OAuth secrets configured securely and exact channel ID verified.
- [ ] Owner-approved feasible cadence decision and 72-hour history check.
- [ ] Meta Page identity/permissions and provider-side draft creation/read-back.
- [ ] Owner review of the eight external Metricool records; no remote changes made.
- [ ] Safari campaign remains inactive until its exact destination, disclosure and owner approval are supplied.

## Safety

- [x] PR #1 open, draft and unmerged.
- [x] `main` unchanged; no merge/reset/rebase/force-push/destructive reconciliation.
- [x] Nature Frontiers is not a SonicVhibez YouTube target.
- [x] Public/unattended YouTube publishing disabled.
- [x] Facebook/Instagram live publishing disabled.
- [x] Safari campaign inactive; approved Selar destination unchanged.
- [x] No remote publishing, campaign activation, visibility or schedule mutation performed.

**Release verdict: IMPLEMENTATION INCOMPLETE — NOT PRODUCTION READY.** Passing exact-SHA tests do not satisfy all application-wide acceptance gates.

---

# Latest release gate snapshot — 31 October 2026, 16:20 UTC

This snapshot supersedes older checkpoint values below; historical checklists are retained for traceability.

## Exact tested candidate

- Source/test SHA: `dea284d21b4e7a6923c46a201cd196ed39b72ffa`.
- Documentation branch head observed before this checklist update: `d6b2fa128adce8e10f087b523591f8870d6efec2`.
- Main SHA: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`.
- Compare: 2,337 ahead / 2 behind / 190 changed files.
- PR #1 remains OPEN, DRAFT, UNMERGED.

## Exact-SHA CI

- [x] Automation/security [41217848775](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41217848775): PASS; Node unit tests explicitly reported zero skips; normal install, dependency audit, renderer setup, campaign/review/queue checks, syntax and Python compilation passed.
- [x] Dashboard browser E2E [41217848763](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41217848763): PASS.
- [x] Content quality [41217848765](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41217848765): PASS.
- [x] Metadata [41217848778](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41217848778): PASS.
- [x] Isolated exact main/candidate baseline [41217848781](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41217848781): PASS.
- [x] Non-destructive branch inventory [41218088853](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41218088853): PASS (inventory only).
- [x] Nature Frontiers local draft validation [41218088797](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41218088797): PASS for local validation only; no provider-side draft creation/read-back.
- [ ] Production readiness [41218088805](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41218088805): HOLD / 13 blockers; expected fail-closed result, do not override.

## New route-level acceptance

- [x] Worker lease heartbeat, controlled FAILED completion, duplicate/stale token rejection, active/expired lease reaping, durable audit and restart read-back — exact SHA `4eb66910a93bf4b33843b91d9384e1f34bdc902b`, run [41216258636](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41216258636).
- [x] Content-job transition durable state/audit and invalid UPLOADING_PRIVATE no-mutation — exact SHA `9ff2de1f046e879f687f3767697e787214cc1e28`, run [41217247523](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41217247523).
- [x] Facebook draft local reevaluation and blocked-APPROVE/safe-REJECT workflow with reviewer audit — exact SHA `c533cd8fbf7153ccbf84ab94a2a919069b9abbe0`, run [41217525988](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41217525988).
- [x] Draft update persistence/audit and invalid-date/rights-promotion no-mutation — exact SHA `dea284d21b4e7a6923c46a201cd196ed39b72ffa`, run [41217848775](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41217848775).
- [x] Narration review synthetic fixture attestation, concurrent idempotency and one audit receipt — exact SHA `c533cd8`; not genuine human listening approval.
- [ ] Full SCHED-001 remains NOT_TESTED: retry, manual retry, cancellation, dead-letter, queue ordering, shutdown and all recovery scenarios remain.
- [ ] API-001 remains NOT_TESTED: 35 routes require complete applicable success, validation, authorization, persistence, audit, concurrency and restart acceptance.
- [ ] DASH-001 remains NOT_TESTED: 101 controls and 15 forms require exhaustive per-control acceptance.

## State, deployment and Git

- [ ] STATE-001 backup/restore transaction, corruption/interruption/disk-full failure injection and rollback.
- [ ] DEPLOY-001 clean installation, supported runtime, configuration, secret handling, startup, upgrade, rollback and recovery.
- [ ] GIT-002 human semantic review of the 2,337-ahead / 2-behind divergence. Automated inventory is not semantic approval.
- [ ] Branch protection: owner/admin verification; current branch protection is disabled.

## Production and owner-controlled gates

- [ ] 13 production-readiness blockers resolved independently (see `docs/GO_LIVE_BLOCKERS.md`).
- [ ] Verified SonicVhibez channel identity and complete public/private/unlisted history.
- [ ] Real Short and long-form rights-cleared media/manifests; final `media/next-short.mp4`.
- [ ] Genuine human metadata, rights, compliance and content review.
- [ ] YouTube OAuth secrets configured securely and exact channel ID verified.
- [ ] Owner-approved cadence decision.
- [ ] Meta Page identity/permissions and provider-side draft creation/read-back.
- [ ] Owner review of eight external Metricool schedules; no remote changes made.
- [x] Original `.bundle` dependency investigated: no `.bundle` file exists in the branch tree, and the inspected core backup/restore implementation plus restore-history tests do not consume or reference it. It is **not required for current application engineering or acceptance**. It remains outstanding only if the owner separately requires provenance/integrity verification or recovery of that external archive; no bundle verification is claimed.

## Safety

- [x] PR #1 open, draft and unmerged.
- [x] `main` unchanged; no merge/reset/rebase/force-push/destructive reconciliation.
- [x] Nature Frontiers is not a YouTube target.
- [x] Public/unattended YouTube publishing disabled.
- [x] Facebook/Instagram live publishing disabled.
- [x] Safari campaign inactive; approved Selar destination unchanged.
- [x] No remote publishing, campaign activation, visibility or schedule mutation performed.

**Release verdict: IMPLEMENTATION INCOMPLETE — NOT PRODUCTION READY.** Passing exact-SHA tests do not satisfy all application-wide acceptance gates.

---

Machine-readable API route acceptance register: `docs/API_ROUTE_ACCEPTANCE_MATRIX.json` — all 35 protected routes are inventoried; authentication-negative coverage is not a substitute for full route acceptance.

# Latest release gate snapshot — 31 October 2026, 12:27 UTC

Tested source/test candidate: `d9bdfbb4a79d4a1030edb208d8754fda88852c9b`.
Documentation updates after this candidate do not change application or test code.

## Exact-SHA CI

- [x] Automation/security [41201034162](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41201034162): 446 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe, JavaScript syntax and Python compilation passed.
- [x] Content quality [41201034134](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41201034134): 446 tests, 0 failures, 0 skips.
- [x] Metadata [41201034143](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41201034143): 446 tests, 0 failures, 0 skips.
- [x] Dashboard Chromium E2E [41201034132](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41201034132): 20/20 journeys.
- [x] Isolated main/candidate baseline [41201034192](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41201034192): PASS; Node and Python exit code 0 for both exact checkouts; artifact retained.
- [x] Non-destructive branch inventory [41201034144](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41201034144): PASS.
- [x] Nature Frontiers local draft validation [41201034174](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41201034174): local validation PASS; provider-side draft creation SKIPPED.
- [ ] Production readiness [41201034135](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41201034135): HOLD / 13 blockers; do not override.

## New worker acceptance

- [x] Two independent dashboard server processes race to claim one job; exactly one obtains the lease.
- [x] SIGKILL both processes and verify fresh-process recovery to `RECOVERY_REQUIRED`, cleared lease and exactly one recovery audit event.
- [x] Recorded as SCHED-WORKER-MULTIPROCESS-001 PASS on exact source/test candidate `d9bdfbb`.
- [ ] Full SCHED-001 remains NOT_TESTED: heartbeat, lease expiry, retry, queue ordering, publication history and full operational recovery remain.

## Application acceptance still incomplete

- [ ] DASH-001 exhaustive acceptance of 101 controls, 15 forms and all relevant dashboard states.
- [ ] API-001 full authorized success/failure/persistence/audit/concurrency/restart acceptance for all 35 protected API routes.
- [ ] STATE-001 complete backup/restore and crash-recovery acceptance, including power-loss/disk-full constraints.
- [ ] DEPLOY-001 clean checkout installation, persistent deployment, health/readiness, backup/restore and rollback drill.
- [ ] GIT-002 human semantic review of the 2,302-ahead / 2-behind branch divergence.
- [ ] Owner-approved feasible publication cadence and timestamped decision.
- [ ] Verified SonicVhibez YouTube identity, complete public/private/unlisted history and uncertain-attempt reconciliation.
- [ ] Genuine rights-cleared Short and long-form media manifests; final `media/next-short.mp4`.
- [ ] Genuine human metadata, rights and compliance approval.
- [ ] YouTube OAuth and exact channel environment configuration.
- [ ] Native YouTube Related video evidence without changing private visibility.
- [ ] Verified Meta Page/Instagram provider-side draft creation and remote read-back.
- [ ] Owner review of eight live Metricool Nature Frontiers promotional schedules; seven currently PENDING and all eight are `draft=false`, `autoPublish=true`. No remote schedule was changed.
- [x] Original `.bundle` dependency investigated: no `.bundle` file exists in the branch tree, and the inspected core backup/restore implementation plus restore-history tests do not consume or reference it. It is **not required for current application engineering or acceptance**. It remains outstanding only if the owner separately requires provenance/integrity verification or recovery of that external archive; no bundle verification is claimed.

## Git and safety

- [x] PR #1 remains open, draft and unmerged.
- [x] `main` remains unchanged.
- [x] No merge, reset, rebase, force-push, branch deletion or destructive reconciliation.
- [x] Nature Frontiers remains prohibited as a YouTube target.
- [x] Public/unattended YouTube publishing and application-side Meta publishing remain disabled.
- [x] Safari remains inactive; approved Selar URL unchanged.
- [ ] Branch protection: owner/admin verification still required; do not infer enabled protection.

**Release verdict: IMPLEMENTATION INCOMPLETE — ENGINEERING WORK REMAINS.** The exact-SHA tests above are passing, but they do not establish full dashboard/API/scheduler/state/deployment acceptance or production readiness.

---

## Current release gate snapshot — 30 October 2026, 09:36 SAST

- [x] Exact source/test candidate b31149df440a4c02cb2d7541b4894dcd916b8796 verified; PR #1 HEAD at this snapshot is ef3eadd005a811f9596e1cc12fa58beaf4770a03, a documentation-only descendant.
- [x] Nature Frontiers Facebook/Instagram product-promotion hard block v2 implemented in both draft evaluation and final-payload policy; all three supplied Selar URLs and the named Wildlife Creator Vault are covered by regression tests.
- [x] Automation/security: 426 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe and syntax/compile checks passed.
- [x] Content quality PASS (426 tests); metadata PASS (426 tests); dashboard browser E2E PASS (15 Chromium journeys); isolated main/candidate baseline PASS; non-destructive branch inventory PASS.
- [x] Nature Frontiers local draft-package validation PASS; external Meta provider draft creation/read-back remains skipped and BLOCKED_EXTERNAL.
- [x] Documentation-only PR HEAD ef3eadd005a811f9596e1cc12fa58beaf4770a03 workflows: automation/security, content quality, metadata, 15 Chromium journeys, isolated baseline, branch inventory and local draft validation PASS; production readiness remains blocked with 13 prerequisites.
- [ ] Branch protection and required checks: GitHub branch metadata currently reports protected=false; owner/admin setup is required.
- [ ] Production readiness: 13 blockers remain; current workflow correctly fails closed. No publishing bypass is permitted.
- [ ] DASH-001 exhaustive control/form/route behavior acceptance.
- [ ] STATE-001 complete transaction-boundary crash/restart and power-loss acceptance.
- [ ] SCHED-001 complete queue/history/concurrency/restart acceptance.
- [ ] GIT-002 human semantic review of the divergent branch and restore-test incident.
- [ ] DEPLOY-001 clean install, monitoring, backup/restore and rollback drill.
- [ ] Verified SonicVhibez/Sonic Fire channel identity and complete public/private/unlisted upload history.
- [ ] Genuine rights-cleared media, final approximately 55-second MP4, human review, and exact per-operation private-upload authorization.
- [ ] Owner-controlled Metricool review: eight existing Nature Frontiers Facebook/Instagram promotional posts remain scheduled with draft=false and autoPublish=true; this code change does not modify them.

**Release verdict: NOT READY.** Do not enable publishing, change remote schedules, merge PR #1, or edit main to satisfy this checklist. See CURRENT_RELEASE_EVIDENCE_2026-10-30.md.
## Latest exact-SHA dashboard API authentication acceptance — 29 October 2026, 13:25 UTC

- **Tested source/test SHA:** `9229671e82180eadb92411cdd5ac9e649da79fdb`. Application implementation is unchanged; regression coverage now includes protected read and mutating API declarations.
- **Implemented:** `test/dashboard-server.test.mjs` derives protected API routes from the source inventory and verifies missing and invalid operator tokens return HTTP 401 with an authentication error before validation or mutation on all **35 protected API route declarations: 28 mutating routes and 7 GET routes**.
- **Exact-SHA automation/security PASS:** [run 40881209227](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40881209227) — 421 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe and syntax/compilation checks passed.
- **Exact-SHA acceptance workflows:** [content quality PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40881209267), [metadata PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40881209407), [dashboard browser E2E PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40881209155), [isolated main/candidate baseline PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40881198843), [non-destructive branch inventory PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40881209440).
- [Production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40881209299) remains BLOCKED/fail-closed. [Nature Frontiers draft workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40881209154) passed local candidate validation, but its external `create-draft-package` job was SKIPPED; no live Meta draft/read-back is proven.
- This closes the protected API authentication negative-path slice only. **DASH-001 remains NOT_TESTED**: all 105 controls and 15 forms and every route still need behavior-specific success, validation, repeat/concurrency, persistence, failure/recovery, audit and accessibility acceptance.
- Live refs at the tested candidate: `main=fa00d28e7f58911482686e4ad69fac9f4701a2e6`, merge base `45352b73bb6cc4787b2a49988b575afb754ab627`, 2,120 ahead / 2 behind / 178 changed files. PR #1 remains open, draft and unmerged.
- No live upload/post, campaign activation, visibility change, Metricool schedule mutation, PR merge, main edit or destructive Git operation occurred. Public/unattended YouTube and live Meta publishing remain disabled; Nature Frontiers remains prohibited as a YouTube target; Safari remains inactive.

## Latest exact-SHA dashboard authorization acceptance — 29 October 2026, 13:20 UTC

- **Tested source/test SHA:** `02fd8f03b4730dca5c01974809314bf2e7f84678`. The application code is unchanged by this checkpoint; the regression test expands the dashboard mutation-route authorization matrix.
- **Implemented:** `test/dashboard-server.test.mjs` now discovers all 28 declared mutating API routes and verifies that both missing and invalid operator tokens receive HTTP 401 and an authentication error before request validation or state mutation.
- **Exact-SHA evidence:** [automation/security](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40880532626) PASS — 421 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities. [Content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40880532402) PASS, [metadata](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40880532528) PASS, [dashboard browser E2E](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40880532606) PASS, [isolated main/candidate baseline](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40880532588) PASS, and [non-destructive branch inventory](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40880532386) PASS.
- [Production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40880532384) remains blocked/fail-closed. [Nature Frontiers draft workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40880532420) passed local validation, but does not prove real provider-side draft creation/read-back.
- This closes only the missing/invalid-authentication negative-path slice for mutating routes. **DASH-001 remains NOT_TESTED** because all controls/forms/routes still need their complete behavior-specific success, validation, duplicate/concurrency, durable-state, failure/recovery, audit and accessibility acceptance.
- Live refs at this candidate: `main=fa00d28e7f58911482686e4ad69fac9f4701a2e6`, merge base `45352b73bb6cc4787b2a49988b575afb754ab627`, 2,118 ahead / 2 behind / 178 changed files. PR #1 remains open, draft and unmerged.
- No live upload/post, campaign activation, visibility change, Metricool schedule mutation, PR merge, main edit or destructive Git operation occurred. Public/unattended YouTube and live Meta publishing remain disabled; Nature Frontiers remains prohibited as a YouTube target; Safari remains inactive.

## Controlled restore termination — exact candidate 1e55ac4e231db83fa77b6a5f8b5d50997e992c79

- [x] Separate child process terminated after a dashboard-state destination commit; recovery restored byte-exact original state and cleared the journal after operator-confirmed stale-lock cleanup.
- [x] 414 Node tests passed, zero failures and zero skips — [content quality workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831466179).
- [x] Automation/security, 16 Python tests, FFmpeg/ffprobe, locked install and npm audit zero vulnerabilities — [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831466090).
- [x] 15 Chromium dashboard E2E tests — [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831466165).
- [x] Metadata — [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831466158); isolated baseline — [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831466115).
- [ ] Kill/restart coverage at every transaction boundary, disk-full/permission faults, power-loss durability and deployment rollback remain incomplete.
- [ ] Production readiness remains blocked — [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831466131).

## Exact-SHA verification update — 29 October 2026

- [x] Backup output symlink-ancestor regression implemented and covered by the mandatory Node suite at source/test candidate `6c08cf0e49647babe3583bedb2d44fffb660cd8f`.
- [x] Content quality: 413 Node tests, 0 failures, 0 skips — [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831016430).
- [x] Automation/security: 413 Node tests, 16 Python tests, locked installation, FFmpeg/ffprobe checks and npm audit with 0 vulnerabilities — [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831016434).
- [x] Dashboard browser E2E: 15 Chromium tests — [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831016429).
- [x] Metadata validation — [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831016477).
- [x] Isolated main/candidate baseline — [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831016435).
- [ ] Production readiness — intentionally blocked until mandatory prerequisites are proven; [workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40831016439).
- [ ] Exhaustive dashboard/API acceptance, process-kill/power-loss recovery, deployment rollback, complete branch reconciliation and external provider acceptance remain open.

## Current gate status — 28 October 2026, 20:46 UTC

- Latest tested source/test candidate: `379dd09a5990db6c64e94a51f9d7606013e2604d`.
- Passed on that exact SHA: automation/security (411 Node tests, 0 failures, 0 skips, npm audit 0 vulnerabilities), metadata validation, content quality, dashboard browser E2E and isolated main/candidate baseline. See [current release evidence](CURRENT_RELEASE_EVIDENCE_2026-10-28.md).
- Backup rejects a new snapshot when a restore journal remains, and separate-process lock contention is covered. This is targeted recovery evidence, not a complete crash/power-loss/deployment rollback drill.
- Acceptance register: **46 PASS / 8 NOT_TESTED / 8 BLOCKED_EXTERNAL**. `DASH-001` and `STATE-001` remain NOT_TESTED; external YouTube/Meta prerequisites remain blocked.
- Production readiness [failed closed as expected](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40764633515). Do not mark release gates complete from unit/CI passes alone.
- Live main: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`; live branch compare at checkpoint: 2,036 ahead / 2 behind / 174 changed files. PR #1 remains open, draft and unmerged.

---

## Exact-candidate dashboard request-size fix — 28 October 2026

- Live implementation/test candidate: `852eb1087cc4a06bafb80d70760ec9915817fe79`; current PR #1 was open, draft and unmerged at verification. `main` remained `fa00d28e7f58911482686e4ad69fac9f4701a2e6`.
- Implemented in `scripts/dashboard-server.mjs`: oversized JSON request bodies above 16KB now return HTTP 413 (Payload Too Large), rather than falling through to generic HTTP 400. `test/dashboard-server.test.mjs` now asserts 413 and retains assertions that the request is rejected without leaking the local state path.
- Exact-candidate automation/security: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40675312590), 401 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe 6.1.1.
- Exact-candidate content quality: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40675312539), 401/401 tests and zero skips.
- Exact-candidate metadata: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40675312486), 401/401 tests and zero skips.
- Exact-candidate dashboard browser E2E: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40675312668), 15 Chromium journeys. This does not close exhaustive per-control/per-route acceptance; `DASH-001` remains `NOT_TESTED`.
- Production readiness: [BLOCKED/fail-closed](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40675312615). Meta draft workflow: [local validation passed](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40675312494), but external draft creation was skipped.
- Exact-candidate isolated baseline comparison: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40675312543). Both exact main and candidate locked installs, Node tests and Python tests exited 0. [Artifact 12809887903](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40675312543/artifacts/12809887903); ZIP SHA-256 `56159f21e0f951549990e321bc824d25977662a876e489d2c26e5ad134132b4a`.
- Git comparison at the implementation/test candidate: `main=fa00d28e7f58911482686e4ad69fac9f4701a2e6`, merge base `45352b73bb6cc4787b2a49988b575afb754ab627`, 1,967 ahead / 2 behind / 172 changed files. This is not a completed full divergence review.
- Safety remains unchanged: no live upload/post, campaign activation, visibility change, PR merge, edit to `main`, or destructive Git operation. Nature Frontiers remains prohibited as a YouTube target; public/unattended YouTube and live Meta publishing remain disabled; Safari remains inactive; approved Selar destination remains unchanged.



## Latest verified implementation checkpoint — 28 October 2026

- **Exact source/test candidate:** `986fe282b84c14f72d7c735c46259ca15722b858`. Source fix commit: `fbef6bc3f42d65fc712b2db3831bcaa4326cdfae`.
- **Fix implemented:** `validatePublicationSlot` no longer substitutes `createdAt` for missing `scheduledAt` on active reservations. Queued, queued-for-publication, pending-schedule, scheduled, uploading, uncertain and recovery-required states now fail closed when the reservation timestamp is absent.
- **Regression:** `test/schedule-policy.test.mjs`, test “active reservations never fall back to createdAt when scheduledAt is missing”.
- **Exact-SHA automation/security:** [397 Node tests passed, 0 failures, 0 skips; 16 Python tests passed; npm audit reported 0 vulnerabilities](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40659295493).
- **Exact-SHA content quality:** [397/397 Node tests passed, 0 skips](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40659295386).
- **Exact-SHA metadata validation:** [397/397 Node tests passed, 0 skips](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40659295376).
- **Dashboard browser E2E:** [15 Chromium journeys passed](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40659295383). This is not full per-control/per-route acceptance; keep `DASH-001` `NOT_TESTED`.
- **Isolated main/candidate baseline:** [passed](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40659295381); [artifact 12802324377](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40659295381/artifacts/12802324377), ZIP SHA-256 `6e4d1a3e8dcb5414cb45abab91daab9f47fa67bfe4c0b887763a24821fe51419`.
- **Production readiness:** [blocked, correctly fail-closed](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40659295494); [diagnostic artifact 12802583446](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40659295494/artifacts/12802583446). Do not treat this expected safety block as a test-suite pass.
- **Meta/Metricool:** [workflow passed its local validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40659295394), but that does not establish an external draft artifact or alter the separately observed eight live scheduled records.
- **Live Git state at the source/test checkpoint:** `main` `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`; 1,898 commits ahead, 2 behind, 171 changed files; PR #1 open, draft and unmerged. Subsequent evidence-document commits are documentation-only; do not treat them as newly tested source/test changes.
- **Still blocked:** full dashboard/API acceptance; exhaustive divergence/history review; owner-approved feasible cadence; genuine rights-cleared production media and hash-bound human approval; verified SonicVhibez OAuth/channel identity and complete remote history; native Short Related-video eligibility; genuine Meta draft create/read-back; external scheduled-post owner decision; full recovery/deployment drills; branch protection verification.
- No live upload/post, visibility change, campaign activation, merge, edit to `main`, or destructive Git operation was performed.

---

## Exact source/test candidate — eab2e53440fa7c2ce611c4608b67c019a59ca5c7 (28 October 2026)

- **Schedule-history hardening:** `evaluateNextPublication` rejects remote `published`, `public`, `private` and `unlisted` history when `actualPublishedAt`/`publishedAt` are missing, even if `createdAt` or `scheduledAt` exists. A separate test confirms `publishedAt` remains a valid actual timestamp alias.
- **Dashboard mobile acceptance:** added a real Chromium test that connects the dashboard at 320px and asserts both document and body widths do not exceed the viewport. Browser suite passed 15/15 journeys.
- Automation/security: [396 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40651430244). Content quality: [396/396, zero skips](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40651430186). Metadata: [396/396, zero skips](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40651430267). Lockfile/FFmpeg integration: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40651423326). Browser E2E: [15 Chromium journeys](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40651430378).
- Isolated main/candidate baseline: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40651430324); artifact ID `12799084851`, ZIP SHA-256 `${baselineSha}`.
- Production readiness [correctly remains blocked](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40651430301) by mandatory prerequisites. Meta draft workflow [passed local validation but skipped external draft creation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40651430170).
- Main `${main}`; merge base `${mergeBase}`; candidate divergence 1,892 ahead / 2 behind / 170 changed files. PR #1 remains open, draft and unmerged.
- `DASH-001` remains `NOT_TESTED`. Real media/rights/human approval, verified YouTube/Meta identities and operations, owner-approved feasible cadence, complete operational recovery/deployment drills, branch protection and full branch-history review remain open. No live upload/post, visibility change, campaign activation, merge, `main` edit or destructive Git operation occurred.

---

Exact candidate automated suites passed, including the browser mobile viewport regression; the production-readiness workflow remains blocked as expected. This does not close DASH-001, real production media/human approval, full operational recovery/deployment drills, external platform prerequisites or branch-history review.

---

## Exact-candidate checkpoint — e38e2fe7a5c13a71077bcab6bc3c337eb341d3cd (28 October 2026)

- Fixed `scripts/schedule-policy.mjs` so `evaluateNextPublication` no longer treats `createdAt` as a publication timestamp. Added regression coverage for `published`, `public`, `private` and `unlisted` remote states where only creation/scheduled timestamps exist.
- Automation/security: [395 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650536588).
- Content quality: [395 Node tests, 0 failures, 0 skips](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650536513). Metadata: [395 Node tests, 0 failures, 0 skips](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650536515). Lockfile/FFmpeg integration: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650532906). Dashboard browser E2E: [14 Chromium journeys](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650536704).
- Isolated main/candidate baseline: [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650536584); artifact ID `12798704730`. Production readiness [remains blocked](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650536632); Meta workflow [passed local validation but skipped external draft creation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650536549).
- Live refs at candidate: main `fa00d28e7f58911482686e4ad69fac9f4701a2e6`, merge base `45352b73bb6cc4787b2a49988b575afb754ab627`, 1,887 ahead / 2 behind / 170 changed files. PR #1 remains open, draft and unmerged.
- `DASH-001` remains `NOT_TESTED`; full dashboard/API acceptance, genuine rights-cleared production assets and human approval, owner-approved cadence, external YouTube/Meta verification, complete operational recovery/deployment drills, branch protection and full divergence review remain open. No live upload/post, visibility change, campaign activation, merge, `main` edit or destructive Git operation occurred.

---

Exact-candidate automated suites passed; the production-readiness workflow correctly remains blocked. This checkpoint does not close the dashboard/API matrix, real production-media/human-review gate, full operational recovery/deployment drills, external account/platform prerequisites or branch-history review.

---

## PR-head revalidation — `914f4e461982836737439e4fa7e8721916aa2e32` (source/test candidate `96cb4b06704915c7ee4fb2f0feb1796b41823301`)

- [x] Automation/security 384 Node tests, 0 failed/0 skipped; 16 Python tests; npm audit 0 vulnerabilities ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40603127074)).
- [x] Content quality 384/384, zero skips ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40603126998)).
- [x] Metadata 384/384, zero skips ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40603126864)).
- [x] Browser E2E 13 Chromium journeys ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40603127058)).
- [x] Lockfile verification, FFmpeg/ffprobe and 384/384 Node tests ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40603121347)).
- [x] Isolated baseline and retained artifact SHA-256 recorded ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40603126970)).
- [ ] Exhaustive dashboard/API acceptance remains incomplete.
- [ ] Production readiness blocked; external Meta draft job skipped.
- [ ] Branch protection owner verification and full Git history reconciliation remain open.

## Exact tested candidate — `96cb4b06704915c7ee4fb2f0feb1796b41823301`

- [x] Dashboard malformed-JSON and >16KB request rejection assertions added; error responses checked for state-path disclosure.
- [x] Concurrent same-slot reservation acceptance test added: exactly one reservation, one conflict and one audit event.
- [x] Lockfile workflow installs FFmpeg and ffprobe before the full Node suite.
- [x] Automation/security: 384 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40602641429)).
- [x] Content quality 384/384 with zero skips ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40602641482)).
- [x] Metadata 384/384 with zero skips ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40602641432)).
- [x] Browser E2E: 13 Chromium journeys ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40602641446)).
- [x] Isolated baseline PASS ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40602641414)).
- [x] Lockfile clean install + FFmpeg integration + complete Node suite 384/384 ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40602634490)).
- [ ] Exhaustive dashboard/API control acceptance remains incomplete; DASH-001 stays NOT_TESTED.
- [ ] Production readiness remains BLOCKED by 13 prerequisites ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40602641438)).
- [ ] External Meta draft creation remains unverified because its job was skipped ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40602641541)).
- [ ] Full Git history reconciliation, deployment/restore drills, external identity/media/rights/human approval and owner cadence decision remain open.

---

## Latest exact tested candidate — `b2686b888dabf6099d25aff59d288a514b3caffe`

- [x] Restore operations serialized by exclusive cross-process lock; competing lock fails closed.
- [x] Restore lock-contention and failure-cleanup regression tests pass in the exact candidate.
- [x] Automation/security: 379 Node tests, 0 failures, 0 skips; 16 Python tests; normal install; npm audit 0 vulnerabilities; FFmpeg/syntax/compile checks pass ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40593628190)).
- [x] Content quality 379/379, zero skips ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40593628137)).
- [x] Metadata/schedule 379/379, zero skips ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40593628366)).
- [x] Dashboard E2E 13 Chromium journeys ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40593628079)).
- [x] Isolated main/candidate baseline ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40593628185)).
- [ ] Production readiness: BLOCKED by 13 prerequisites ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40593628122)).
- [ ] External Meta draft integration: draft-creation job skipped; no external draft proof ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40593628361)).
- [ ] Exhaustive dashboard/API control acceptance, production media/rights/human approvals, verified YouTube identity/history/authorized upload, native Short-parent association, Meta identities/draft operation, owner cadence approval, full deployment/rollback drills and branch divergence review remain unresolved.

## Latest exact-SHA release checkpoint — `b1989a764e54400cddb55158b998c5a375972321`

- [x] Stage all changed restore files before destination commits; persist journal in configured state directory.
- [x] Roll back a previously committed new file after injected second-destination rename failure.
- [x] Restore original dashboard-state bytes after an injected later commit failure.
- [x] Recover interrupted restore journal after restart; require explicit retry rather than silently replaying the restore.
- [x] Dashboard refuses startup while an interrupted restore journal remains.
- [x] Automation/security: [run 40591305237](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40591305237), 378 Node tests passed, 0 failed, 0 skipped; 16 Python tests passed; normal lifecycle install; npm audit 0 vulnerabilities.
- [x] Content quality: [run 40591305355](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40591305355), 378 tests, 0 skips.
- [x] Metadata: [run 40591305087](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40591305087), 378 tests, 0 skips.
- [x] Dashboard E2E: [run 40591305138](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40591305138), 13 Chromium tests.
- [x] Isolated main/candidate baseline: [run 40591305219](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40591305219); [artifact](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40591305219/artifacts/12773494010).
- [ ] Production readiness — BLOCKED by 13 real prerequisites: [run 40591305218](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40591305218).
- [ ] Full power-loss/operational restore and rollback drills, cross-process uncertain remote-operation recovery, exhaustive dashboard/API acceptance, genuine media/rights/human approvals, verified YouTube/Meta external operations, owner-approved cadence and branch divergence reconciliation.

**Verdict remains IMPLEMENTATION PARTIAL / NOT PRODUCTION READY.**

---

## Latest exact-SHA checkpoint — `31b5f56415b51280baa11418c56ef3c2b1280006`

- [x] Restore stages every changed file before committing any destination and writes a durable recovery journal.
- [x] Injected second-destination rename failure rolls back the earlier committed destination.
- [x] Simulated interrupted restore journal is reconciled after restart; operation stops and requires explicit retry.
- [x] Exact candidate automation/security: [run 40590357469](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40590357469), 376 Node tests passed, 0 failed, 0 skipped; 16 Python tests passed; normal lifecycle install; npm audit 0 vulnerabilities.
- [x] Content quality: [run 40590357580](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40590357580), 376 tests, 0 skips.
- [x] Metadata: [run 40590357601](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40590357601), 376 tests, 0 skips.
- [x] Dashboard E2E: [run 40590357460](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40590357460), 13 Chromium tests.
- [x] Isolated main/candidate baseline: [run 40590357407](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40590357407); [artifact](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40590357407/artifacts/12773761331).
- [ ] Production readiness — BLOCKED by 13 real prerequisites: [run 40590357522](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40590357522).
- [ ] Full power-loss/operational restore, cross-process concurrency, uncertain remote-operation recovery, isolated deployment/rollback, exhaustive dashboard API acceptance, genuine production media and human approval, verified YouTube/Meta external operations, owner-approved cadence and Git divergence reconciliation.

**Verdict remains IMPLEMENTATION PARTIAL / NOT PRODUCTION READY.**

---

## Latest exact-SHA release checkpoint — 27 October 2026

- [x] Exact candidate Node suite: 374 passed, 0 failed, 0 skipped in automation, content-quality and metadata workflows.
- [x] Normal lifecycle-script install, npm audit (0 reported vulnerabilities), JavaScript/Python checks, FFmpeg renderer integration.
- [x] Dashboard browser E2E: 13 Chromium journeys (not exhaustive control/API acceptance).
- [x] Isolated main/candidate baseline workflow passed: [run 40588392118](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40588392118); [artifact](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40588392118/artifacts/12772897547).
- [x] Added and ran synthetic multi-scene FFmpeg integration test on exact candidate `ac97c8860700dcbfedfb367d4dfbc0c654164479`.
- [ ] Production readiness — BLOCKED by 13 real prerequisites: [run 40588392139](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40588392139).
- [ ] Exhaustive dashboard control/API acceptance and dedicated Short-parent browser/API journey.
- [ ] Cross-process concurrency, crash/restart, ambiguous remote operation, full backup/restore and rollback drills.
- [ ] Genuine final media, rights/provenance, full playback/compliance review and exact-hash human approvals.
- [ ] Verified SonicVhibez channel identity/OAuth, complete remote history reconciliation and explicit single-use private-upload authorization/receipt.
- [ ] Native Related-video association verified or accurately blocked as external.
- [ ] Verified Meta Page/Instagram identity/permissions and real draft-only external integration; live publishing disabled.
- [ ] Owner-approved feasible cadence, repository protection/required checks, and non-destructive divergence reconciliation.

**Verdict remains IMPLEMENTATION PARTIAL / NOT PRODUCTION READY.** Details: [current release evidence](CURRENT_RELEASE_EVIDENCE_2026-10-27.md).

---

## Latest verified implementation and CI checkpoint — 27 October 2026, 21:28 UTC

**Exact tested candidate SHA:** `466605be027f531d1c6143a6d1f42e1bf4c2ffcc`. The candidate includes strict Short-parent approval timestamp validation, FFmpeg installation in the content-quality and metadata workflows, and explicit zero-skip assertions in the automation, content-quality and metadata workflows.

- **Automation/security PASS:** [run 40586772617](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586772617): 373 Node tests passed, 0 failed, 0 skipped; 16 Python tests passed; normal lifecycle-script install, npm audit 0 vulnerabilities, FFmpeg renderer integration, JS syntax and Python compilation passed.
- **Content quality PASS:** [run 40586772612](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586772612): 373 tests, 0 failures, 0 skips. **Metadata validation PASS:** [run 40586772614](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586772614): 373 tests, 0 failures, 0 skips. Both jobs install FFmpeg/ffprobe and fail if the Node test summary does not explicitly report zero skips.
- **Dashboard browser E2E PASS:** [run 40586772627](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586772627), 13 Chromium journeys.
- **Isolated main/candidate baseline PASS:** [run 40586772619](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586772619); [retained baseline artifact](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586772619/artifacts/12772562360).
- **Facebook workflow PASS for local deterministic draft validation only:** [run 40586772611](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586772611); external `create-draft-package` remains skipped, so no live Meta integration is accepted.
- **Production readiness BLOCKED:** [run 40586772604](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586772604), fail-closed with 13 genuine production prerequisites.

### Latest implementation fixes

1. Parent relationship and native association approval timestamps must be strict, calendar-valid ISO timestamps with explicit timezones. Regression tests reject timezone-free values, impossible dates and invalid UTC offsets.
2. FFmpeg is installed in content-quality and metadata CI jobs, removing the previous renderer integration skip.
3. CI explicitly fails if the automation, content-quality or metadata Node test summary does not report zero skipped tests.

**Verdict: automated code and CI acceptance pass on this exact candidate SHA; implementation remains partial and production acceptance is blocked.** Genuine rights-cleared media, human approvals, independently verified SonicVhibez identity and complete remote history, secure runtime credentials, owner-approved cadence, live Meta draft creation and complete operational recovery/deployment drills remain unproven.

No upload, post, campaign activation, visibility change, merge, main edit or destructive Git operation occurred. PR #1 remains open, draft and unmerged.

---

## Latest verified implementation and workflow checkpoint — 27 October 2026, 21:25 UTC

**Exact tested candidate SHA:** `9310d961311871c3f6e9d2b1271735129fe45d31`. **Application-code fix:** `ebd4f334683237878bac742e052767faabb4f632`. **CI fixes:** `1702513c9d32e22b99dd218054ce693b246402c7` and `9310d961311871c3f6e9d2b1271735129fe45d31`.

- **Automation/security PASS:** [run 40586342797](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586342797): 373 Node tests passed, 0 failed, 0 skipped; 16 Python tests passed; normal lifecycle-script install, npm audit 0 vulnerabilities, FFmpeg renderer integration, JS syntax and Python compilation passed.
- **Content quality PASS:** [run 40586342818](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586342818): 373 Node tests, 0 failures, 0 skips. **Metadata validation PASS:** [run 40586342777](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586342777): 373 Node tests, 0 failures, 0 skips. Both workflows now install FFmpeg/ffprobe before testing; previously each had one FFmpeg-dependent skip.
- **Dashboard browser E2E PASS:** [run 40586342774](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586342774), 13 Chromium journeys.
- **Isolated main/candidate baseline PASS:** [run 40586342909](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586342909); [retained comparison artifact](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586342909/artifacts/12772391880).
- **Facebook workflow PASS for local deterministic draft validation only:** [run 40586342799](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586342799); remote `create-draft-package` was skipped, so no live Meta integration is accepted.
- **Production readiness BLOCKED:** [run 40586342805](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40586342805), fail-closed with 13 genuine production prerequisites.

### Implementation fixes

1. Short-to-parent relationship approval and native-association verification timestamps now require strict calendar-valid ISO timestamps with explicit timezones; regression cases reject timezone-free timestamps, impossible dates and invalid UTC offsets.
2. Content-quality and metadata workflows install FFmpeg and ffprobe rather than silently skipping the real renderer integration test.

**Verdict: automated code and CI acceptance pass on the exact tested candidate SHA; implementation is partial and production acceptance remains blocked.** Genuine media/rights, human approvals, verified channel identity and full remote history, secure runtime credentials, owner-approved cadence, live Meta draft creation and full recovery/deployment drills remain unproven.

No upload, post, campaign activation, visibility change, merge, main edit or destructive Git operation occurred. PR #1 remains open, draft and unmerged.

---

## Latest verified implementation checkpoint — 27 October 2026, 21:19 UTC

**Exact source/test SHA:** `9abc4a46ed3ea6e3368ad7af5f24c587baee9411`. **Application code commit:** `ebd4f334683237878bac742e052767faabb4f632`. The new timestamp-hardening regression test passed on the exact source/test SHA.

- **Automation/security PASS:** [run 40585444830](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40585444830): 373 Node tests passed, 0 failed, 0 skipped; 16 Python tests passed; normal lifecycle-script dependency install, npm audit with 0 vulnerabilities, FFmpeg renderer integration, JS syntax checks and Python compilation passed.
- **Dashboard browser E2E PASS:** [run 40585444732](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40585444732), 13 Chromium journeys against the local dashboard/backend.
- **Content quality PASS:** [run 40585444874](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40585444874). **Metadata PASS:** [run 40585444697](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40585444697). Each of these two workflow-specific test invocations skipped one FFmpeg-dependent test because FFmpeg was absent in those jobs; the automation workflow installed FFmpeg and ran the full 373-test candidate suite with zero skips.
- **Isolated main/candidate baseline PASS:** [run 40585444803](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40585444803). The retained comparison artifact is [available here](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40585444803/artifacts/12771906551).
- **Facebook workflow PASS for local draft validation only:** [run 40585444973](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40585444973); external `create-draft-package` was skipped, so no real Meta integration is accepted.
- **Production readiness BLOCKED:** [run 40585444822](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40585444822); fail-closed report identifies 13 outstanding production prerequisites.

### Implementation change

Short-to-parent relationship approval timestamps and native Related-video verification timestamps now use the strict shared ISO timestamp validator, rejecting timezone-free timestamps, impossible calendar dates and invalid UTC offsets. Regression coverage is in [test commit](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/9abc4a46ed3ea6e3368ad7af5f24c587baee9411).

**Verdict: automated code checks pass at this exact SHA; overall implementation is partial and production acceptance remains blocked.** Genuine production media/rights, human approvals, verified SonicVhibez identity and complete remote history, secure runtime credentials, owner-approved cadence, actual Meta draft integration and full operational recovery/deployment drills are not replaced by CI results. PR #1 remains open, draft and unmerged. No upload, post, campaign activation, visibility change, merge, main edit or destructive Git operation occurred.

---

## Unverified follow-up code checkpoint — 27 October 2026

A new source/test change was committed after the last verified SHA. The latest **verified** source/test SHA remains `4ee5a6c8f1dded39d97d9b30dd70f9e0df2b32cd`. New code commit `ebd4f334683237878bac742e052767faabb4f632` tightens Short-to-parent approval timestamps, and test commit `9abc4a46ed3ea6e3368ad7af5f24c587baee9411` adds regression cases for timezone-free timestamps, impossible dates and invalid offsets. **The new source/test SHA is NOT TESTED**: no workflow runs were returned for it, and a local clone could not be fetched because this environment could not resolve github.com. Do not attribute the previous passing test counts to this newer SHA.

The latest test candidate requires CI to run before acceptance: `9abc4a46ed3ea6e3368ad7af5f24c587baee9411`. Production readiness remains blocked. PR #1 remains open, draft and unmerged; no external publishing or destructive Git operation was performed.

---

## Current release checkpoint — 27 October 2026

## Latest implementation checkpoint — 27 October 2026, 21:08 UTC

Exact source/test SHA: `4ee5a6c8f1dded39d97d9b30dd70f9e0df2b32cd`. Automation/security PASS: 372 Node tests, 0 failures/skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg renderer integration passed. Dashboard E2E passed 13 Chromium journeys; content quality, metadata validation and isolated baseline passed. Main baseline: 54 Node / 8 Python; candidate: 372 Node / 16 Python; zero failures/skips, all exit codes 0. The metadata workflow itself skipped one FFmpeg-dependent test because FFmpeg was absent there; the automation and baseline workflows ran all candidate tests without skips. [Exact-SHA evidence and workflow links](CURRENT_RELEASE_EVIDENCE_2026-10-27.md).

Implementation fixes: strict timezone-qualified script-approval timestamps; readiness JSON now identifies checked paths, evidence type and control ownership, explicitly labels external YouTube history as unverified by the read-only checker, and redacts absolute external `QUEUE_PATH` values. A preceding interim commit failed on a syntax error; it was corrected and the final exact SHA was re-tested.

Production readiness still correctly reports 13 blockers. No live Meta integration is proven because the external draft job was skipped. Genuine media/rights/human approval, verified channel identity and full history, one-operation private-upload authorization/receipt, owner cadence approval and recovery/deployment drills remain outstanding. PR #1 is open, draft and unmerged. At the tested checkpoint, `main=fa00d28e7f58911482686e4ad69fac9f4701a2e6`, merge base `45352b73bb6cc4787b2a49988b575afb754ab627`, divergence 1,734 ahead / 2 behind / 163 changed files. `test/restore-facebook-draft-history.test.mjs` remains present and tested. No publication, campaign activation, visibility change, merge or destructive Git operation occurred.

**Verdict: IMPLEMENTATION PARTIAL / PRODUCTION ACCEPTANCE BLOCKED.**

---


Exact application/test SHA: `081999d2a7f3afb2ef013a840e01982b21084db2`. PR #1 remains open, draft and unmerged. `main` remains `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`; live divergence 1,709 ahead / 2 behind / 163 changed files. No removed or renamed files appear in the live compare, and `test/restore-facebook-draft-history.test.mjs` is preserved.

Latest engineering change: private-parent Short relationship validation now fails closed by default; only the explicit private-upload and relationship-binding paths may persist a private parent with native Related video status `BLOCKED_EXTERNAL`. It does not claim a successful native association. Regression coverage is included.

Exact-SHA checks: automation/security PASS (368 Node, 0 failures, 0 skipped; 16 Python; npm audit 0 vulnerabilities), content quality PASS, metadata validation PASS, local Facebook draft-package validation PASS (not live Meta integration), isolated main/candidate baseline PASS. Dashboard browser E2E was pending when this note was recorded. Production readiness is BLOCKED / fail-closed (13 blockers), not a passing release gate.

Production remains blocked by genuine media and rights/playback approval, verified SonicVhibez identity and complete remote history, one-operation private upload authorization/receipt, native Short-parent eligibility, live authorized Meta/Instagram integration, owner-approved feasible cadence, and complete operational recovery/deployment acceptance. No upload or post occurred; public/unattended YouTube and Facebook live publishing remain disabled; Safari remains inactive.

---
## Newer exact-SHA acceptance result — 27 October 2026

**Exact application/test SHA:** `3690ec82b52263cb2da2378f8aba9a5b19658a8f`; latest application-code commit `d465c03cb3b12ee68000192089165f326121e8eb`. The PR HEAD at this evidence snapshot was `57ce7714ccdabbb149a95c56c3e3e0f5468f3f28`; subsequent documentation-only commits do not alter the tested application or tests. `main=fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`; divergence at that snapshot: 1,698 ahead / 2 behind / 163 changed files. No removed or renamed files appear in the live compare, and `test/restore-facebook-draft-history.test.mjs` is preserved.

### Verified results for the exact source/test SHA

- **Automation/security — PASS:** [run 40575972741](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972741): 367 Node tests passed, 0 failed, 0 skipped; 16 Python tests passed; `npm ci` with normal lifecycle scripts succeeded; Google API import passed; `npm audit` reported 0 vulnerabilities; JavaScript syntax, Python compilation, campaign/disclosure, metadata-safety and queue checks passed.
- **Dashboard browser E2E — PASS:** [run 40575972740](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972740): 13 Chromium journeys against the real local dashboard/backend.
- **Content quality — PASS:** [run 40575972899](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972899).
- **Metadata validation — PASS:** [run 40575972743](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972743).
- **Isolated main/candidate baseline — PASS:** [run 40575972749](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972749): main Node 54/54 passed; candidate Node exit code 0 with 366 passed, 0 failed and 1 skipped; main Python 8 passed and candidate Python 16 passed. The isolated baseline runner could not install FFmpeg, so one candidate renderer integration test was explicitly skipped there; the main automation/security run installed FFmpeg and completed 367/367 Node tests with no skips.
- **Production readiness — BLOCKED:** [run 40575972751](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972751), as required while production prerequisites are missing.
- **Facebook draft workflow — PASS for local deterministic draft-package validation only:** [run 40575973011](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575973011). This is not a live Meta API/Page integration.

### Acceptance decision

The retained-output/manifest guards and regression tests now pass the full automation/security suite. This does not prove genuine production media, full human playback/rights approval, authenticated SonicVhibez OAuth identity and complete remote history, an authorized private-upload receipt, eligible native Short-parent association, live Meta integration, owner-approved cadence, or all recovery/deployment drills. YouTube's [official Related video rule](https://support.google.com/youtube/answer/14075157?hl=en) requires the selected parent to be public or unlisted; a private parent cannot be linked. Do not change visibility to bypass this.

**Verdict: CODE ACCEPTANCE PARTIAL / PRODUCTION ACCEPTANCE BLOCKED.** No live YouTube upload or Facebook post occurred; public/unattended YouTube publishing, Facebook live publishing and Safari campaigns remain disabled.

---

## Current exact-SHA release checkpoint — 27 October 2026

- [x] Guard dashboard rendering against overwriting existing video/thumbnail outputs.
- [x] Guard dashboard rendering against overwriting retained per-job render manifests.
- [x] Guard direct renderer destinations against overwriting existing regular files.
- [x] Add regression tests for retained manifest/output preservation.
- [x] Dashboard browser E2E — [PASS, 13 Chromium journeys](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972740).
- [x] Content quality — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972899).
- [x] Metadata — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972743).
- [ ] Automation/security — [IN PROGRESS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972741); unit-test step not yet started at note time.
- [ ] Isolated main/candidate baseline — [IN PROGRESS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972749).
- [ ] Production readiness — [BLOCKED](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40575972751).
- [ ] Real Meta draft-only integration — not proven; the successful workflow only validates a local draft package.
- [ ] Genuine media, human playback, verified YouTube identity/history, authorized private receipt, eligible native Short-parent association, owner-approved cadence, and recovery/deployment acceptance.

Exact source/test SHA: `3690ec82b52263cb2da2378f8aba9a5b19658a8f`; latest application-code SHA: `d465c03cb3b12ee68000192089165f326121e8eb`. PR #1 remains open/draft/unmerged; `main` remains unchanged. See [current release evidence](CURRENT_RELEASE_EVIDENCE_2026-10-27.md).

---

# Latest release gate checkpoint — 27 October 2026

Exact tested source/test SHA: `71555f20cc5fbd24658f50e82da5544eeed1a622`; application-code commit: `cb9118e8cadaa72c6be334031e250e4ceb44d02c`; regression-test commit: `71555f20cc5fbd24658f50e82da5544eeed1a622`.

- [x] Schedule reservation hardening: `queued_for_publication` and `pending_schedule` now participate in 72-hour and same-local-date collision checks.
- [x] Automation/security — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40465705566): 338 Node tests, 16 Python safety tests, 0 reported npm vulnerabilities.
- [x] Dashboard browser E2E — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40465705587): 12 Chromium tests.
- [x] Content quality — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40465705622).
- [x] Metadata validation — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40465705503).
- [x] Isolated main/candidate baseline — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40465705450).
- [ ] Production readiness — **BLOCKED**, not a release pass: [run 40465705498](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40465705498).
- [ ] Nature Frontiers Facebook draft integration — **SKIPPED**, not a pass: [run 40465705576](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40465705576).

Owner-controlled gates still open: genuine rights-cleared media and final human review; verified SonicVhibez OAuth/channel identity and complete visibility history; reconciliation of uncertain uploads and one-operation private-upload authorization; native Short-parent evidence; verified Meta Page and non-skipped draft execution; feasible owner-approved cadence; recovery/backup/restore/deployment drills; full divergent-history and branch-governance review.

Keep all live/public publishing disabled, Safari inactive, PR #1 open/draft/unmerged, and `main` unchanged.

---

# Latest release gate checkpoint — 26 October 2026

Exact tested source/test SHA: `9982caed6bee7f8d01740acff5162b94988b2e59`; latest application-code commit: `1aeca29026c6965fe13ff206f8cc097f7d4fa038`.

- [x] Content-quality validation on exact SHA — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40400971141).
- [x] Metadata validation on exact SHA — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40400970942).
- [x] Dashboard browser E2E on exact SHA — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40400971057).
- [x] Isolated main/candidate baseline on exact SHA — [PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40400971265).
- [ ] Automation/security — still in progress at last observation: [run 40400971091](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40400971091).
- [ ] Production readiness — blocked: [run 40400971139](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40400971139).
- [ ] Facebook daily draft — skipped, not an integration pass: [run 40400971146](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40400971146).

Still required: approved feasible cadence; verified YouTube identity/history and uncertain-attempt reconciliation; genuine rights-cleared manifests and final media; human realism/factual/audio/caption review; parent-link success/recovery acceptance; credentials and one-shot private-upload evidence; verified Meta Page and non-skipped draft run; operational recovery/deployment drills and branch governance. Keep all live/public publishing disabled.

---

# Current release gate decision — 26 October 2026

Latest tested source/test SHA: `8d754b0a01c81ce1957ba25a7c8112eaa2e8a1b4`; last application-code SHA: `f0bf2278cd093859cbee49ac473e828c6ff785a9`. Automation/security, 11 Chromium dashboard journeys, content quality, metadata and isolated baseline **PASS** on the exact tested SHA. Production readiness **BLOCKED**; Facebook draft workflow **SKIPPED**. Details and run links: `docs/CURRENT_RELEASE_EVIDENCE_2026-10-26.md`.

Still open: successful parent binding plus stale-hash/wrong-channel/reorder/concurrency/restart/backup-restore journeys; actual rights-cleared exports and human playback review; full script/narration/caption/render/originality checks; verified YouTube OAuth/history and authorized one-operation private upload; verified Meta Page and successful draft workflow; owner-approved feasible cadence; recovery/rollback/deployment drills; divergent-history review and branch governance. Keep public/unattended YouTube, Facebook live publishing and Safari campaigns disabled. PR #1 open/draft/unmerged.

---

# Current release gate decision — 26 October 2026

**Release is not approved.** Current exact tested source/test SHA: `f3cae44edcc9094bf2f294ff46d583c556462548`; latest evidence and blocker details are in `docs/CURRENT_RELEASE_EVIDENCE_2026-10-26.md`. Automation/security, content-quality, metadata, 11-journey dashboard E2E and isolated baseline passed on that SHA. Production readiness is blocked and Facebook draft workflow was skipped.

Required release gates still open: successful Short-parent end-to-end/recovery acceptance; real final rights-cleared media with human playback review; complete script/narration/caption/render and originality gates; verified SonicVhibez OAuth and full upload history; explicit one-operation private-upload authorization and verified receipt; verified Meta Page and successful draft-only workflow; owner-approved feasible cadence; complete concurrency/backup/restore/rollback/deployment drills; divergent-history review and branch protection/required-check governance.

Keep public/unattended YouTube publishing, Facebook live publishing and Safari campaigns disabled. Keep PR #1 open, draft and unmerged. Never equate BLOCKED or SKIPPED with PASS.

---

## Latest live checkpoint — 26 October 2026: parent source evidence and exact-SHA acceptance

**Application-code SHA:** `02eb5c42b81b479223fd32c262247d75ecf5472d`. **Exact tested source/test SHA:** `02eb5c42b81b479223fd32c262247d75ecf5472d`. **PR HEAD at this checkpoint:** `2f455314d4f75dafe8b9b309ead0040570158e09` (documentation-only descendant after the tested source/test SHA).

- **Live Git state:** `main` `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`; **1,447 ahead / 2 behind / 148 changed files**. PR #1 remains **OPEN, DRAFT, UNMERGED**.
- **Automation/security — PASS:** [run 40325797435](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325797435): 319 Node tests passed, 0 failed/skipped; 8 Python safety tests passed; normal/locked install, syntax/compile checks passed; npm audit reported 0 vulnerabilities.
- **Content quality — PASS:** [run 40325797106](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325797106). **Metadata — PASS:** [run 40325797283](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325797283). **Dashboard browser E2E — PASS:** [run 40325797233](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325797233), 11 Chromium journeys. **Isolated main/candidate baseline — PASS:** [run 40325797285](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325797285), Node/Python commands exited 0 for both main and candidate.
- **Production readiness — BLOCKED:** [run 40325797317](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325797317). **Nature Frontiers Facebook draft — SKIPPED:** [run 40325797165](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325797165), not integration evidence.
- **Implementation:** dashboard requires the exact parent quality-evidence path; backend validates source-scene IDs and time ranges; relationship digest includes evidence path/hash; uploader rechecks evidence immediately before remote insert. Successful binding with genuine approved media/receipt remains **NOT TESTED end-to-end**.
- **Remaining blockers:** genuine final exports and human realism/playback review; integrated narration/caption/render/review; YouTube OAuth/channel/history reconciliation; native Related video while parent is private; verified Meta Page and non-skipped draft; feasible owner-approved cadence; exhaustive recovery/deployment drills and full divergent-history review.
- **Safety:** public/unattended YouTube and Facebook live publishing remain disabled; Safari campaigns remain inactive; approved Selar URL remains `https://selar.com/0u19v8u99l`. No live upload/post, campaign activation, visibility change, merge or destructive Git operation occurred.

**Verdict: CODE ACCEPTANCE PARTIAL / PRODUCTION ACCEPTANCE BLOCKED.**

---

## Live checkpoint — 26 October 2026: Short-parent source-evidence binding

**Application-code SHA:** `02eb5c42b81b479223fd32c262247d75ecf5472d`. **Exact tested source/test SHA:** `02eb5c42b81b479223fd32c262247d75ecf5472d`. **Latest workflow-only PR HEAD at this checkpoint:** `baa1fcfee7e71082a187746bae65c7c3d0730650`; it bounds optional FFmpeg installation in the isolated-baseline workflow and does not change application code or tests.

- **Live Git state at the code checkpoint:** PR #1 HEAD `baa1fcfee7e71082a187746bae65c7c3d0730650`; `main` `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`; **1,438 ahead / 2 behind / 148 changed files**. PR #1 remains **OPEN, DRAFT, UNMERGED**.
- **Automation/security — PASS:** [run 40325185979](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325185979): 319 Node tests passed, 0 failed/skipped; 8 Python safety tests passed; normal/locked install, syntax/compile checks passed; npm audit reported 0 vulnerabilities.
- **Content quality — PASS:** [run 40325185867](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325185867). **Metadata — PASS:** [run 40325185858](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325185858). **Isolated main/candidate baseline — PASS:** [run 40325185901](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325185901), main and candidate Node/Python commands exited 0.
- **Dashboard browser E2E:** **PASS on exact source/test SHA `02eb5c4`** — [run 40324089738](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40324089738), 11 Chromium journeys. The workflow for the latest workflow-only PR HEAD `baa1fcf` was **IN PROGRESS at last query**: [run 40325186030](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325186030); do not report that run as completed.
- **Production readiness — BLOCKED:** [run 40325185869](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325185869). **Nature Frontiers Facebook draft — SKIPPED:** [run 40325185929](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40325185929), not external-integration evidence.
- **New enforcement:** dashboard parent binding requires the exact parent quality-evidence path; backend checks scene IDs/time ranges against the explicit long-form timeline; relationship digest includes the evidence path and SHA-256; private upload rechecks evidence bytes and source segments immediately before remote insert. Successful relationship binding with real approved media/receipt remains **NOT TESTED end-to-end**.
- **Remaining blockers:** genuine rights-cleared final exports and human playback/realism review; integrated narration/caption/multi-scene render/review; verified SonicVhibez OAuth/channel identity and complete YouTube history/uncertain-attempt reconciliation; native Related video while parent is private; verified Meta Page and successful non-skipped draft; feasible owner-approved cadence; exhaustive dashboard/recovery/backup/restore/concurrency/deployment drills; full divergent-history review and branch governance.
- **Safety:** public/unattended YouTube and Facebook live publishing remain disabled; Safari campaigns remain inactive; approved Selar URL remains `https://selar.com/0u19v8u99l`. No live upload/post, campaign activation, visibility change, merge or destructive Git operation occurred.

**Verdict: CODE ACCEPTANCE PARTIAL / PRODUCTION ACCEPTANCE BLOCKED.**

---

## Latest implementation checkpoint — 26 October 2026: explicit Short-to-parent review and upload binding

**Application source SHA:** `cabd24f750cf68bb801538bc959f9f61e4c03cdf`. **Exact tested source/test-tree SHA:** `defe68872edc1a24e404a17a4e997e98708826b6` (the application source at this SHA includes the same code plus updated regression fixtures). PR HEAD at the start of this checkpoint was `defe68872edc1a24e404a17a4e997e98708826b6`; subsequent documentation-only commits are separate. `main`: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`; divergence at this checkpoint: 1,411 ahead / 2 behind / 144 changed files. PR #1 remains open, draft and unmerged.

### Latest code behavior
- Added a strict Short-parent relationship schema and validator with exact child/parent content IDs, revisions, media and metadata hashes, parent approval digest, verified remote parent video ID, canonical URL, verified SonicVhibez channel identity/title/privacy, same publication cycle, explicit source-scene segments, reviewer/timestamp/notes, tamper-evident relationship evidence and separate native Related video status.
- Added authenticated `POST /api/jobs/parent-relationship`. It requires explicit child and parent media paths, a human-approved long-form parent, a verified private-upload ledger/receipt, matching media/metadata hashes, matching explicit publication-cycle ID, child metadata naming the exact parent ID and canonical URL, and explicit reviewer confirmation plus notes. It stores an audit event and marks native Related video `BLOCKED_EXTERNAL` for a private parent.
- Lifecycle approval and upload-approval validation reject a missing, stale, cross-channel or mismatched parent relationship. The uploader rechecks child/media/metadata/approval hashes, all related artifacts, authenticated channel identity and exact remote parent ID/title/channel/privacy immediately before the irreversible insert. Upload attempt/receipt evidence stores the parent IDs, relationship digest and native Related video status.
- Regression coverage now includes missing/stale relationships, wrong parent/channel/URL, cycle mismatch, invalid native feature claims, upload-approval binding, and mocked parent reconciliation. No test performs a real upload.
- The relationship API is not yet exposed as a dedicated dashboard control and has no dedicated browser journey covering successful bind, stale-parent mutation and restart persistence. Do not treat the entire Short lifecycle as accepted.

### Exact-SHA CI evidence
- Automation/security **PASS** — 312 Node tests, 8 Python safety tests, locked install/compile checks, npm audit 0 vulnerabilities: [run 40311601185](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40311601185).
- Content quality **PASS** — 312 tests, 0 failures: [run 40311600981](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40311600981).
- Metadata validation **PASS**: [run 40311601046](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40311601046).
- Dashboard browser E2E **PASS** — 10 Chromium journeys: [run 40311602123](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40311602123).
- Isolated main/candidate baseline **PASS**: [run 40311601026](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40311601026).
- Production readiness **BLOCKED** — 13 blockers remain, including complete remote history/uncertain-attempt reconciliation: [run 40311601074](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40311601074).
- Nature Frontiers Facebook draft workflow **SKIPPED**, not integration evidence: [run 40311601171](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40311601171).

### Remaining blockers
No genuine rights-cleared final exports or human playback approval; YouTube OAuth/channel identity and complete upload history remain unverified; no owner-approved feasible cadence; native Related video remains blocked while the parent is private; Meta Page identity/draft integration is unverified; the complete script-to-narration/captions/multi-scene-render/review pipeline, exhaustive dashboard matrix, full divergent-history review, backup/restore and deployment drills remain incomplete. Public/unattended YouTube and Facebook publishing remain disabled; Safari remains inactive.

**Verdict: CODE ACCEPTANCE BLOCKED / PRODUCTION ACCEPTANCE BLOCKED.**

---

## Latest implementation checkpoint — 26 October 2026: explicit Short-to-parent binding

**Exact tested application-code SHA:** `9766a5181eeb3a055357bbc8551af2e6f0fdb6f8`. The later release-document commits, if any, are documentation-only and do not change this application code. Live `main`: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`; comparison at this checkpoint: 1,396 ahead / 2 behind / 144 changed files. PR #1 remains open, draft and unmerged.

### Implemented in this checkpoint
- Added `scripts/short-parent-relationship.mjs`: explicit parent/child content IDs, exact child and parent media/metadata hashes, parent approval hash, verified remote video ID, canonical watch URL, SonicVhibez channel identity, remote title/privacy verification, shared publication cycle, source scene segments, reviewer/timestamp, tamper-evident relationship evidence digest, and an honest separate native Related video status.
- Integrated the relationship into lifecycle approval and private-upload approval validation. A Short without a current, exact relationship cannot pass the approval gate.
- Added authenticated `POST /api/jobs/parent-relationship`. It requires explicit child and parent media paths, a human-approved long-form parent, an actual verified private-upload ledger entry and receipt, matching parent media/metadata hashes, matching explicit publication cycle, and child metadata that names the exact parent ID and canonical URL. It rechecks parent receipt and hashes before Short review.
- Updated `scripts/upload-private.mjs` to reject missing/stale parent bindings, revalidate the exact child/metadata/approval and related-artifact hashes immediately before the remote insert, recheck authenticated SonicVhibez identity, and independently re-fetch the exact parent video to verify ID, title, channel and privacy. The receipt/attempt ledger records parent content ID, remote parent ID, relationship digest and native Related video status.
- Added focused relationship and uploader tests; updated isolated upload tests to use a mock verified parent. Tests use fixtures only and do not upload real media.
- A private parent is explicitly marked `BLOCKED_EXTERNAL` for native YouTube Related video. The code does not change visibility or claim that a description URL proves the native feature.

### Exact-SHA workflow evidence
- Automation/security **PASS** — 312 Node tests, 8 Python safety tests, clean install/compile checks, npm audit 0 vulnerabilities: [run 40310763040](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40310763040).
- Content quality **PASS** — 312 tests, 0 failures: [run 40310763155](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40310763155).
- Metadata validation **PASS**: [run 40310763002](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40310763002).
- Dashboard browser E2E **PASS** — 10 Chromium journeys against the real local dashboard/backend: [run 40310762992](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40310762992).
- Isolated main/candidate baseline **PASS**: [run 40310762998](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40310762998).
- Production readiness **BLOCKED**, as required by unresolved real prerequisites: [run 40310763178](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40310763178).
- Nature Frontiers Facebook draft workflow **SKIPPED**, not integration evidence: [run 40310763123](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40310763123).

### Remaining limitations
- The parent-binding API has unit and full-suite coverage, but no dedicated browser journey yet exercises successful parent binding, stale-parent mutation and the entire Short-to-parent-to-approval sequence. The visible dashboard has not yet gained a dedicated parent-binding control.
- No real parent receipt, channel identity, rights-cleared media, full playback approval or native Related video evidence was created during tests.
- Full script-to-narration/captions/multi-scene render/review lifecycle, exhaustive dashboard-control coverage, full divergent-history review, backup/restore and deployment drills remain incomplete.
- Owner must provide a feasible, timestamped cadence approval and verify YouTube/Meta accounts. Public/unattended YouTube and Facebook live publishing remain disabled; Safari remains inactive.
- **Verdict remains CODE ACCEPTANCE BLOCKED / PRODUCTION ACCEPTANCE BLOCKED.** Automated code checks pass on the exact application-code SHA, but the full acceptance criteria are not satisfied.

---

> **Current source/test checkpoint — `2686612d9982e0094cd25759e9a73fe466585634` (25 October 2026).** Dashboard validation now executes strict format-specific media validators, and private-upload approval rechecks the exact validated captions hash and binds the MP4, thumbnail, captions and metadata hashes. A regression test verifies the live dashboard returns HTTP 400 and persists no passing result when a Short's frame rate is invalid; lifecycle tests reject approvals with missing captions or failed technical validation. Exact-SHA evidence: [automation/security PASS — 280 Node tests, 0 failures, 8 Python safety tests, npm audit 0 vulnerabilities](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40229940102), [real-dashboard Chromium E2E PASS — 10 tests on this exact SHA](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40229935212), [isolated main/candidate baseline PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40229935210), [metadata PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40229940142), and [content quality PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40229940079). [Production readiness remains BLOCKED](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40229940077) by owner-controlled prerequisites; the [Nature Frontiers Facebook draft workflow was SKIPPED](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40229940225), not integration evidence. Exhaustive dashboard control coverage, fault-injection/recovery/deployment drills, genuine rights-cleared media, authenticated YouTube/Meta identities, owner-approved feasible cadence, full history review and branch governance remain unresolved. Public/unattended YouTube and Facebook live publishing remain disabled; Safari remains inactive; no upload, post, campaign activation or merge occurred. `main` remains `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`; divergence at this source/test checkpoint is 1,208 ahead / 2 behind / 124 changed files. PR #1 remains open/draft/unmerged.

> **Latest verified code checkpoint — 25 October 2026:** Candidate `8146666ec32d5496dd0af6fb93a79fbd3284bf8f` includes symlink-/traversal-safe readiness prerequisite checks, a corrected readiness CI gate that compares retained exit codes, and Facebook idea-date validation returning HTTP 400 for malformed/impossible dates without mutating drafts. Exact-candidate evidence: [automation/security — 276 Node tests, 0 failures, 8 Python tests, 0 reported dependency vulnerabilities](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40223472179), [browser E2E — 9 passed](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40223472355), [content quality PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40223472244), [metadata PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40223472262), and [locked install PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40223467206). [Production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40223472230) correctly records exit codes 2/2 and remains **BLOCKED** on genuine prerequisites; the [Facebook draft workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40223472186) was **SKIPPED**, not passed. These results apply to this exact candidate; the final PR HEAD's separate checks remain authoritative.

> **Latest verified code checkpoint — 25 October 2026:** Source/test candidate `dfad17c87c6473a81ac65baa67ac7f694e2c7b29` adds symlink- and traversal-safe readiness file checks and corrects the readiness workflow to compare retained line-delimited exit codes. Exact-candidate evidence: [automation/security — 276 Node tests, 0 failures, 8 Python tests, 0 reported dependency vulnerabilities](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40222702143), [browser E2E — 8 passed](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40222702124), [content quality PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40222702109), [metadata PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40222702097), and [locked install PASS](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40222697980). [Production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40222702175) correctly records exit codes 2/2 and remains **BLOCKED** on genuine prerequisites; the [Facebook draft workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40222702166) was **SKIPPED**, not passed. These results apply only to this exact candidate until the final PR HEAD's checks complete.

> **Cadence decision blocker — 25 October 2026:** The requested target of two long-form videos plus one Short per week is mathematically incompatible with a 72-hour minimum between consecutive publications: three cyclic gaps require at least 216 hours (9 days), versus 168 hours in a week. `config/weekly-content-plan.json` now records the requested target and `cadenceDecision.status=OWNER_DECISION_REQUIRED`; `npm run validate:schedule` reports the conflict, and production readiness blocks publication until a feasible mode is explicitly owner-approved. Draft-generation triggers are not publication times. Public/unattended publishing remains disabled.

## Authoritative current checkpoint — 25 October 2026

**Current source/test candidate:** `4819a6ed6553a87913aa8edc07a0aca09979831e`. **Documentation descendant before this refresh:** `600def0df653963c55560eb98461f4af2ba5c16e`. Documentation updates do not change application code; every final PR HEAD must still have its own CI verified.

- [Automation/security on source/test SHA](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40211909067): **PASS** — 267 Node tests, 0 failures, 0 skipped; 8 Python tests; normal lifecycle-script install isolation passed; dependency audit reported 0 vulnerabilities; JavaScript syntax and Python compilation passed.
- [Dashboard browser E2E](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40211909103): **PASS** — 8 Chromium tests against the local dashboard/backend.
- [Metadata](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40211909068) and [content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40211909057): **PASS**.
- [Production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40211909066): **BLOCKED** by required owner-controlled prerequisites.
- [Facebook draft workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40211909117): **SKIPPED**, not live Page integration evidence.
- Restore safety fix: `scripts/restore-state.mjs` rejects symlinked backup files and ancestors, opens the backup without following a final-component symlink where supported, and inspects every destination path component from the filesystem root. Regression tests in `tests/restore-state.test.mjs` cover a symlinked backup file, symlinked backup parent, symlinked destination root, regular backup read and explicit confirmation. See [implementation](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/73cf186a988d8a6fbc636298a4da6d7b78e15745), [destination-ancestor hardening](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/4dd3f1ea11e4619ed3b85e9add38a1a31af53cd1), [backup-path tests](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/832482f1ad8068421f7c4894bb5e5ac956a36a93), [destination-ancestor regression](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/4819a6ed6553a87913aa8edc07a0aca09979831e). Portable path-based APIs cannot eliminate every ancestor TOCTOU race; use an isolated restore environment.
- Dashboard mapping: [DASHBOARD_CONTROL_ACCEPTANCE_MATRIX.md](DASHBOARD_CONTROL_ACCEPTANCE_MATRIX.md). The acceptance register includes `RESTORE-001` and retains untested/external requirements as unresolved.
- Git state before this docs refresh: PR #1 open, draft and unmerged; `main` remains `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`; 1,135 commits ahead, 2 behind, 118 changed files. Full branch-only patch review remains incomplete; do not reconcile destructively.
- **Decision: CODE ACCEPTANCE BLOCKED / PRODUCTION BLOCKED.** Exact-`main` isolated baseline, exhaustive dashboard journeys, full divergent-history review, concurrency/recovery/backup/deployment drills, genuine media and rights/human review, verified SonicVhibez OAuth/history, one-shot upload authorization/receipt, and verified Nature Frontiers Page/draft workflow remain unresolved.
- Safety: public/unattended YouTube publishing and Facebook live publishing remain disabled; Safari remains inactive; only approved Selar URL is `https://selar.com/0u19v8u99l`. No upload, post, campaign activation, merge or destructive Git operation occurred.

> Older checkpoint sections below are historical unless they match the exact SHA and workflow evidence above. Do not treat their counts or "current" labels as current evidence.

---

## Latest evidence checkpoint — application-code SHA `eda0dbb7be1cfb2e71155d7478f1875739078340` (25 October 2026)

This checkpoint records the application changes at the SHA above. Later documentation-refresh commits do not change application source; their own exact-SHA CI must be checked before treating them as the final candidate.

- **Current branch/PR at source checkpoint:** `codex/marketing-machine-audit-fixes`; PR #1 open, draft, unmerged. `main` remains untouched. Merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`; comparison: 1,104 commits ahead, 2 behind, 116 changed files. The 1,104 branch-only commits have not all been independently reviewed; do not reconcile history destructively.
- **Implemented media path hardening:** new `scripts/safe-media-path.mjs`; Short and long-form renderers reject symlinked manifests, inputs, output files and output ancestors; export validators reject symlinked media; media preflight rejects symlinked media/metadata; thumbnail generation rejects symlinked source/output paths and creates its title sidecar exclusively with restrictive permissions.
- **Regression coverage:** `test/safe-media-path.test.mjs`, `test/render-thumbnail.test.mjs`, additional cases in `test/render-long-form.test.mjs`, `test/validate-short-export.test.mjs` and `test/validate-long-form-export.test.mjs`. Existing Short renderer contract test was updated to assert the safe resolver is used.
- **Exact-SHA automation/security:** [run 40207797361](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40207797361) **PASS** — 262 Node tests, 0 failures, 0 skipped; 8 Python tests; clean isolated install and npm audit with 0 reported vulnerabilities.
- **Exact-SHA dashboard browser E2E:** [run 40207797321](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40207797321) **PASS** — 8 browser tests.
- **Other checks:** [metadata 40207797357](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40207797357) **PASS**; [content quality 40207797355](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40207797355) **PASS**.
- **Production readiness:** [run 40207797310](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40207797310) **BLOCKED as designed** because owner/account/history/media/approval prerequisites are not present. This is not a code-test pass or production acceptance.
- **Facebook draft workflow:** [run 40207797368](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40207797368) **SKIPPED**; this is not Page identity verification or successful draft integration.
- **Safety:** no upload, live Facebook post, campaign activation, merge or destructive Git operation was performed. Public/unattended YouTube publishing and Facebook live publishing remain disabled; Safari remains inactive.
- **Still unaccepted:** complete dashboard-control coverage; exhaustive branch-history review and safe reconciliation plan; cross-process and crash-recovery drills; genuine rendered Short and long-form artifacts with rights evidence; authenticated SonicVhibez identity and complete remote history; Nature Frontiers Page verification/draft workflow; deployment, monitoring, backup/restore and rollback drills.
- **Decision at this source checkpoint:** **CODE ACCEPTANCE BLOCKED / PRODUCTION BLOCKED**. Recheck exact-SHA workflows for the final documentation-refresh HEAD before release decisions.

# Release gate checklist

## Historical implementation checkpoint — superseded by the latest verified checkpoint above

This checkpoint supersedes earlier "current" SHA and CI summaries below; historical entries are retained for traceability. Authoritative details and requirement classification are in [Current Release Evidence](CURRENT_RELEASE_EVIDENCE_2026-10-25.md).

- Candidate tested: `58f9255740903fefc0e0ac410d5adf308480f59d`; PR #1 remains open, draft and unmerged.
- Live comparison: 1,044 ahead, 2 behind, 110 changed files; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`; main `fa00d28e7f58911482686e4ad69fac9f4701a2e6`.
- Changes: structured read-only readiness JSON with stable blocker IDs/severity/resolution; `npm run readiness:json`; CI retains JSON plus text diagnostics and fails closed if they disagree. Commits: [11adb103](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/11adb10335ed96c898cd82c8205054a0a40b2187), [fd3d8c4](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/fd3d8c4c0fbd14b7df0a8a150a43ba969d1c32e1), [fbbee4f](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/fbbee4f49b12267384e979aa7dc36bf6c301d612), [df64774](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/df64774f056da696fdedcaaad52a9654c504483d), [58f9255](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/58f9255740903fefc0e0ac410d5adf308480f59d).
- CI on candidate `58f9255740903fefc0e0ac410d5adf308480f59d`: [automation/security 40188274695](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40188274695) PASS — 245 Node tests, 0 failed/0 skipped, 8 Python tests, clean normal and locked installs, 0 npm audit vulnerabilities across 49 packages; [browser 40188274674](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40188274674) PASS — 7 Chromium journeys; [metadata 40188274667](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40188274667) PASS; [content 40188274693](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40188274693) PASS.
- [Production readiness 40188274678](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40188274678) is **BLOCKED as required**; [artifact 12597386549](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40188274678/artifacts/12597386549) retains text and JSON reports. [Facebook draft 40188274716](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40188274716) was skipped on the PR event.
- **Decision remains CODE ACCEPTANCE BLOCKED / PRODUCTION BLOCKED.** Full branch patch review, exhaustive dashboard controls, genuine media/rights/human approval, live SonicVhibez identity/history, separately authorized private upload, Facebook Page/default-branch draft acceptance, recovery/deployment drills and owner approval remain unresolved. Public/unattended YouTube and live Facebook publishing remain disabled; Safari stays inactive; approved Selar URL only: `https://selar.com/0u19v8u99l`.


## Historical acceptance checkpoint — superseded by the latest verified checkpoint above

**Decision: CODE ACCEPTANCE BLOCKED / PRODUCTION BLOCKED.** Automated checks pass on the exact code/test SHA below, but full dashboard-control acceptance, complete divergent-history review, isolated recovery drills, real-account integration and deployment acceptance remain incomplete.

### Exact Git state
- Implementation branch: `codex/marketing-machine-audit-fixes`; tested code/test SHA: `e56e3f5a328590a2b54849299a9fabc09df02f25`.
- Current PR HEAD will be a documentation-only descendant of this tested candidate; see [live PR metadata](https://github.com/clickerrish-art/YT-AUTO-VISE/pull/1).
- `main`: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`.
- At the tested code/test candidate, comparison was **1,036 ahead, 2 behind, 110 changed files**; subsequent documentation-only commits add no application-code changes. Use the live PR metadata for the current-head comparison. The full branch-only history has not been reviewed patch by patch. PR #1 remains open, draft and unmerged. No direct `main` edit or destructive history operation was performed.

### Exact-SHA CI
- [Automation/security — run 40181771250](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40181771250): **PASS** — 244 Node tests, 0 failed/0 skipped; 8 Python tests; locked and normal `npm ci`; Google API import; JS syntax/Python compilation; 16 queue items; `npm audit`: 0 vulnerabilities across 49 packages.
- [Browser E2E — run 40181771259](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40181771259): **PASS** — 7 Chromium journeys against the local dashboard/backend; not every visible control is covered.
- [Content quality — run 40181771275](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40181771275): **PASS**.
- [Metadata — run 40181771283](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40181771283): **PASS**.
- [Production readiness — run 40181771257](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40181771257): **BLOCKED as required: 12 mandatory blockers**; retained diagnostic [artifact 12594570724](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40181771257/artifacts/12594570724).
- [Facebook daily draft — run 40181771276](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40181771276): **SKIPPED** on PR event; not default-branch acceptance evidence.

### Code fixes in this candidate
- Approval artifact directory creation now uses component-by-component symlink/non-directory checks before nested writes. Four new path-safety tests cover safe creation, symlink ancestors, file ancestors and dashboard use of the guard.
- Validation-task start and result persistence now use the cross-process state lock. A durable `RUNNING` record prevents duplicate launches across two dashboard processes sharing state; the regression test exercises concurrent submissions.
- Facebook Page verification now reports success/failure in a dedicated accessible status area, so refreshing the dashboard cannot erase the operation result; the new browser regression verifies persistent blocked feedback.
- Private upload workflow now uses lockfile-enforced `npm ci --ignore-scripts` and the built-in `${{ github.token }}` for restoring the prior attempt ledger; `test/ci-lockfile.test.mjs` asserts both settings.
- Existing approval transaction rollback, atomic JSON path checks, Facebook history restoration safeguards, dashboard handler wiring, schedule/queue invariants and publishing safety tests remain covered.

### Acceptance and owner actions
- [x] Exact-SHA automation, install, dependency audit, content and metadata checks pass.
- [x] Seven browser journeys pass.
- [x] Public/unattended YouTube publishing and Facebook live publishing remain disabled.
- [ ] Full dashboard-control browser acceptance and complete branch-history review/reconciliation.
- [ ] Isolated crash, rollback, backup/restore and deployment drills with retained evidence.
- [ ] Genuine rights-cleared Short/long-form media, validated manifests/checksums and human review.
- [ ] Verified SonicVhibez OAuth/channel identity, remote-history reconciliation, one-shot authorization and verified private-upload receipt.
- [ ] Verified Nature Frontiers Page permissions and successful default-branch Facebook draft run with retained artifact.
- [ ] Production monitoring, backup, emergency stop and deployment acceptance.

No real YouTube upload, public post or live Facebook post was performed. The sole approved Selar destination remains `https://selar.com/0u19v8u99l`; Safari campaigns remain inactive. See [the current release evidence](CURRENT_RELEASE_EVIDENCE_2026-10-25.md).

## Historical checkpoints (superseded; retained for audit trail)


## Live release assessment — 24 October 2026

**Latest application-code candidate:** `df5d28560a757fb185a020982f981fb1ce6722c7` (Google API client dependency and lockfile upgrade). Exact-head checks passed on `36b9e34285a9becb3ad3305f1147b5e831d7bf16`, a documentation-only descendant containing the same application code and dependency tree.
**PR #1:** [open, draft, unmerged](https://github.com/clickerrish-art/YT-AUTO-VISE/pull/1).
**Branch comparison at exact test head `36b9e34285a9becb3ad3305f1147b5e831d7bf16`:** 896 commits ahead, 2 behind `main`; 94 changed files; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`; `main` HEAD `fa00d28e7f58911482686e4ad69fac9f4701a2e6`. Do not merge, reset, force-push, or rewrite divergent history without the owner's explicit decision.

### Exact-SHA evidence

- [Automation validation — run 40125752411](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40125752411): **PASS** on exact test head `36b9e34285a9becb3ad3305f1147b5e831d7bf16`; **206 Node tests passed, 0 failed, 0 skipped**; Python safety tests: **8 passed**; 16 queued topics passed safe-state/destination checks; campaign validation, JavaScript syntax and Python compilation passed. A clean isolated normal lifecycle-script `npm ci` passed and `googleapis` imported successfully.
- [Metadata validation — run 40125752409](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40125752409): **PASS** on the same exact test head.
- [Content quality — run 40125752405](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40125752405): **PASS** on the same exact test head.
- [Locked install/lockfile validation — run 40125748862](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40125748862): **PASS** on the same exact test head; clean locked installation and configuration checks passed.
- [Production-readiness diagnostic — run 40125752527](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40125752527): **BLOCKED as intended** because mandatory production prerequisites remain unresolved. The `sonicvhibez-readiness-report` artifact was retained (artifact ID `12573171174`; expires 23 November 2026). This is not a readiness pass.
- [Nature Frontiers Facebook draft — run 40125752399](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40125752399): **SKIPPED** on the pull-request event. No default-branch draft or retained default-branch artifact is established by this run.

### Implemented in this audit

- The read-only readiness CLI exits with status 2 when mandatory gates are blocked and prints the complete blocker report; it exits 0 only when checks find no blockers.
- The dashboard readiness parser accepts the explicit blocked status and preserves actionable blockers rather than collapsing them into a generic validator error.
- The production-readiness workflow uses Node.js 24, runs for relevant pull-request paths, retains its diagnostic artifact, and fails the readiness gate while production prerequisites remain blocked.
- Pull-request validation workflows check out the exact pull-request head SHA rather than GitHub's synthetic merge ref. The automation workflow also verifies a normal lifecycle-script install in a clean temporary checkout with no credentials in its environment.
- Publication minimum spacing is configuration-driven across schedule validation, readiness checks, dashboard checks and the pre-upload history gate. The default remains 72 hours. The configured value must be finite, positive and at most 8,760 hours; cycle duration must equal the configured gap multiplied by the three-item cycle, and schedule, queue and spacing policy must agree. A regression test confirms a consistent 96-hour configuration is accepted.
- Upgraded `googleapis` from `^144.0.0` to `^188.0.0`; the lockfile now resolves `googleapis 188.0.0`, `gaxios 8.3.2` and `googleapis-common 9.3.1`. Exact-head npm audit reports **0 vulnerabilities** across all severities. The four previously reported moderate advisories are resolved in the audited lockfile; live OAuth/API account acceptance remains unverified.
- Publication cadence remains a rolling `long_form → long_form → short` cycle; the default 72-hour gap means at least 216 hours across three cyclic gaps. Tuesday/Saturday triggers are draft preparation only; no three-posts-per-week promise is made.

### Branch-divergence reconciliation

The live comparison is 896 ahead / 2 behind at the exact test head, with merge base `45352b73bb6cc4787b2a49988b575afb754ab627`. The two base-only commits are file-only test churn: `71578dafc24e5d48173dce3f4e392e18e42aa40e` added `test/restore-facebook-draft-history.test.mjs` (117 lines), and `fa00d28e7f58911482686e4ad69fac9f4701a2e6` removed that same test file. They do not change runtime code. The implementation branch lacks this dedicated test file; owner review should decide whether to reintroduce its cross-run history-restoration coverage as a separately reviewed test. No merge, reset, force-push or history rewrite was performed.

### Historical acceptance register — superseded by latest verified checkpoint

| Gate | Status | Evidence / next action |
|---|---|---|
| Node.js automated tests | PASS | 207 passed, 0 failed, 0 skipped on exact test head. |
| Python safety tests | PASS | 8 passed on exact test head. |
| Campaign, queue, schedule, syntax and compilation checks | PASS | Exact-head automation workflow above. |
| Normal lifecycle-script installation | PASS | Isolated clean checkout, no credentials, normal `npm ci`, and `googleapis` import passed. |
| Dependency audit | PASS | `npm audit`: 0 info, 0 low, 0 moderate, 0 high, 0 critical; total 0. |
| Configurable publication spacing | PASS | Default 72 hours; schedule, queue, dashboard, readiness and upload history gate use the validated configured value. |
| Readiness reporting fails closed | PASS | CLI returns status 2 with actionable blockers; dashboard returns HTTP 503 while mandatory production prerequisites are missing. |
| Clean-start dashboard/browser acceptance | NOT RUN | Exercise every visible control, authentication failure, API persistence, restart and error paths using the real app. |
| Real Short and long-form production media | OWNER ACTION REQUIRED | Supply genuine assets, completed manifests, rights evidence, checksums, full renders, full-file decode reports and human playback review bound to final hashes. |
| YouTube OAuth and channel identity | OWNER ACTION REQUIRED | Configure secrets securely, verify authenticated channel is SonicVhibez, retrieve complete public/private/unlisted history and reconcile uncertain attempts. |
| Private upload | OWNER ACTION REQUIRED | No live upload attempted. Require one-operation authorization, durable pre-insert ledger, private-only request and remotely verified private receipt. |
| Facebook integration | OWNER ACTION REQUIRED | Verify Nature Frontiers Page identity, token scopes and default-branch draft/artifact retention; live publishing remains disabled. |
| Backup/restore/restart drill | OWNER ACTION REQUIRED | Perform isolated restore and interruption/restart/concurrency tests; retain logs and checksums. |
| Branch divergence/test-file incident | OWNER ACTION REQUIRED | Review whether to restore the dedicated test coverage; no history rewrite or merge performed. |
| Production acceptance | BLOCKED | Mandatory media, identity, integration, recovery and owner-approval gates remain open. |

**Safety defaults:** public and unattended YouTube publishing remain disabled; a private upload requires explicit operation-specific authorization; Facebook live publishing remains disabled with dry-run and emergency-stop safeguards; the only approved Selar destination is `https://selar.com/0u19v8u99l`; Safari affiliate campaigns remain inactive.

**Verdict:** automated code checks and dependency audit pass on the stated exact test head; **CODE-LEVEL ACCEPTANCE REMAINS BLOCKED** pending remaining runtime verification. **PRODUCTION ACCEPTANCE IS BLOCKED.**

---

## Historical checkpoint material


- Tested code SHA: `bb9c8d115979ab5aff48ed0ee3ca9afe1bc0fd05`; implementation branch `codex/marketing-machine-audit-fixes`.
- PR #1 remains open, draft and unmerged: https://github.com/clickerrish-art/YT-AUTO-VISE/pull/1.
- Branch comparison at this checkpoint: 746 commits ahead, 2 behind `main`; base HEAD `fa00d28e7f58911482686e4ad69fac9f4701a2e6`. Preserve the accidental test-file add/delete incident for owner review; no merge or history rewrite was performed.
- Exact-SHA CI passed:
  - Automation validation [run 40100702894](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40100702894): 160 Node tests passed, 0 failed/skipped; 8 Python safety tests passed; `npm ci --ignore-scripts`, campaign/queue checks, JavaScript syntax and Python compilation passed.
  - Content quality [run 40100702959](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40100702959): 160 Node tests passed, 0 failed/skipped.
  - Metadata validation [run 40100702955](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40100702955): 160 Node tests passed, 0 failed/skipped; schedule validation, readiness and captions checks passed.
  - Nature Frontiers daily Facebook draft [run 40100702958](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40100702958): skipped on the PR branch; not default-branch acceptance.
- Rolling publication policy: `long_form → long_form → short`; minimum 72 elapsed hours between consecutive actual publications and 216 hours across the three cyclic gaps. Tuesday/Saturday triggers are draft preparation only. Completed ledger receipts are not re-counted as future slots; an exclusive upload lock prevents concurrent inserts and fails closed after a crash.
- Live uploads now require a separate one-shot authorization bound to the job ID, final video hash, metadata hash, approval hash and verified channel ID. Authorization ID is persisted before insert and cannot be reused. This automated gate does not replace live owner credentials, rights evidence or human approval.
- All eleven inspected workflows now use `actions/checkout@v7` and `actions/setup-node@v7` where applicable, with Node.js 24 and setup-node caching explicitly disabled. Package engine floor is Node.js >=22. The exact SHA above passed on those updated actions.
- Dependency audit remains 4 moderate, 0 high/critical: `gaxios`, `googleapis`, `googleapis-common`, `uuid`. No unsafe major dependency upgrade was applied.
- CI installation used `npm ci --ignore-scripts`; unrestricted lifecycle-script installation was not tested.
- Production acceptance remains BLOCKED: required real short/long manifests and asset register are absent, `media/next-short.mp4` is absent, genuine licence evidence and human final-hash playback approval are not available, live SonicVhibez OAuth/history reconciliation and a separately authorized private upload/remote receipt have not occurred, Meta identity/default-branch artifact remains unverified, and owner-accepted backup/restore drill is outstanding.

---


# Release evidence snapshot — prior checkpoint cb6ca43b7723d903c3e6b78fd3ed662a13498b04 (2026-10-24)

This section records evidence from the preceding branch checkpoint; the commit containing this correction is documentation-only and is not covered by the run links below. See PR #1 for the live branch HEAD and exact current-HEAD workflow links. This is not production acceptance.

- At the preceding evidence checkpoint the implementation branch was `codex/marketing-machine-audit-fixes`, based on `main` at `45352b73bb6cc4787b2a49988b575afb754ab627`. Re-fetch live refs from PR #1 before relying on current counts. PR #1 remains open, draft and unmerged. The last code/test checkpoint remains `703a7d380a63f0d379ca17f0b920279597ea58be`.
- At checkpoint `586e5404ceabf399375e59fc0adad95389367408`, the following PR workflows succeeded: [automation validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40084868763), [metadata validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40084868753), [content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40084868796). The lockfile verification run is [40084865929](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40084865929). The lockfile workflow ran `npm ci --ignore-scripts`, 112 Node tests, schedule/campaign validators and syntax checks; it did not execute the lockfile refresh/commit steps because no refresh was needed.
- The automation log at checkpoint `586e5404ceabf399375e59fc0adad95389367408` reports 112 Node tests passed, 0 failed, 0 skipped; Python safety tests: 8 passed. Campaign validation passed, 16 queued topics were held for review, public publishing was disabled, and JavaScript/Python syntax checks passed.
- The automation install at that checkpoint used `npm ci --ignore-scripts` (46 packages added, 47 audited). Plain `npm ci` without `--ignore-scripts` has not been verified.
- Current npm audit: 4 moderate, 0 high, 0 critical. Affected packages/ranges reported by the audit: `gaxios` 6.4.0–6.7.1 (via `uuid`); `googleapis` 33.0.0–149.0.0 (via `googleapis-common`); `googleapis-common` <=7.2.0 (via `uuid`); `uuid` <11.1.1 (v3/v5/v6 buffer bounds-check advisory). npm reports the available `googleapis` fix as 178.0.0, a major upgrade. Do not upgrade blindly; evaluate runtime compatibility and rerun the full suite. Dependency tree is not vulnerability-free.
- Production acceptance remains **BLOCKED**: the rolling cycle and fail-closed history gate are implemented but live channel history/OAuth have not been accepted; genuine assets, retained rights evidence and final-hash human review are absent; one explicitly authorized private upload/remote receipt is unverified; owner-run restart/backup/restore acceptance is outstanding. Safari remains inactive pending exact HTTPS destination, truthful disclosure and explicit owner approval.
- Public publishing remains disabled. GitHub Actions success does not prove that scheduled workflows are active on `main`, and does not prove production media, real rights, live OAuth, upload acceptance or restore acceptance.
- The malformed content-quality URL formerly in PR #1 was corrected to run [40084868796](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40084868796).

---

## Verified code/test checkpoint and documentation-refresh status — 2026-10-24

- The most recent code/test checkpoint is `703a7d380a63f0d379ca17f0b920279597ea58be`; it passed all three validation workflows: [automation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40084232036), [metadata](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40084232050), and [content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40084232178). Logs show 112 Node tests passed, 0 failed, 0 skipped; Python safety tests and syntax/compilation checks also passed.
- A subsequent documentation-only refresh on this branch updated the evidence sections. Its current branch HEAD and its own CI runs are recorded in PR #1; do not mistake the code/test checkpoint above for the documentation commit SHA.
- The [lockfile workflow](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40084228825) passed on the code/test checkpoint, including `npm ci --ignore-scripts`, Node tests, schedule/campaign validation and syntax checks. Plain `npm ci` without `--ignore-scripts` remains unverified.
- The latest verified automation audit reports four moderate npm advisories involving `gaxios`, `googleapis`, `googleapis-common` and `uuid`, with no high/critical findings. The available Google API client fix is a major version upgrade and needs compatibility testing. Do not describe dependencies as vulnerability-free.
- Production acceptance remains blocked by owner-supplied genuine rights-cleared media, full decode and human playback review bound to final hashes, secure live SonicVhibez OAuth identity verification, a complete owner-reviewed channel-history reconciliation, one explicitly authorized private upload with a remotely verified private-status receipt, and owner-run restart/backup-restore acceptance. Safari remains inactive until exact HTTPS destination, truthful disclosure and explicit owner approval exist.
- Public publishing remains disabled. The rolling `long_form → long_form → short` publication cycle requires at least 72 complete elapsed hours between each consecutive actual publication (216 hours minimum for three cyclic gaps). Tuesday/Saturday remains draft preparation only; it is not represented as publication cadence.

## Historical checkpoint — superseded by the verified code/test checkpoint above


## Historical checkpoint — superseded by the latest verified checkpoint


# Release gate checklist — SonicVhibez Marketing Machine

## Historical publication-spacing acceptance snapshot — 24 October 2026

Tuesday/Saturday workflow slots are draft-preparation triggers only. Publication follows the rolling `long_form → long_form → short` cycle with at least 72 complete elapsed hours between each consecutive actual publication; three cyclic gaps require at least 216 hours. The upload gate retrieves the authenticated uploads playlist and requires a complete owner-reviewed reconciliation of remote IDs, actual timestamps, formats and public/private/unlisted visibility, plus a clear attempt ledger. Missing history or unresolved attempts blocks upload. Public publishing remains disabled.


Keep each item unchecked until evidence has actually been inspected. Automated tests and mocks do not close real-world acceptance gates.

## Historical checkpoint — superseded by the latest verified checkpoint above

The code/test commit `62b1bd599d63c3ab1d55b6a6660740fbf3d44157` passed all three GitHub Actions validation workflows with 100 passed, 0 failed, 0 skipped in each: [automation validation and clean install](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40079495157), [metadata/schedule validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40079495128), and [content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40079495162). The automation run completed `npm ci --ignore-scripts` (46 packages added, 47 audited) and Python compilation.

The later documentation checkpoint `b505a260570afb23de637d599868e55376a827aa` also passed all three workflows with 100 passed, 0 failed, 0 skipped: [automation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40079034769), [metadata/schedule](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40079034706), and [content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40079034728). It was documentation-only relative to the tested code/test commit.

The implemented safeguards include: full production preflight at dashboard readiness; required operator identity in audit events; rights-record hash verification and rechecking retained source/licence file checksums before upload; checksummed backup/restore of state, audit history, rights records, review approvals, upload attempts and receipts; and fail-closed refusal to overwrite a different upload ledger. `.gitignore` excludes local secrets, state, rights records, backups and generated media.

These are automated/code-level checks, not proof of genuine licence authenticity, human playback review, real wildlife renders or a live YouTube upload. Public publishing remains disabled; PR #1 remains open, draft and unmerged.

## Repository and automation
- [ ] Re-fetch and record branch/PR head SHA; PR #1 remains open and unmerged.
- [ ] Public publishing remains disabled.
- [ ] `npm ci --ignore-scripts` and `npm test` pass on the candidate SHA; record exit codes and test counts.
- [ ] Run `npm run check`, `npm run validate:schedule`, `npm run validate:campaigns`, `npm run check:captions`, and `npm run readiness`; record outcomes.
- [ ] Workflow cron values agree with `config/weekly-content-plan.json`; schedules create drafts only.
- [ ] Dashboard starts on loopback with actual operator credentials; unauthenticated calls fail and authenticated actions persist/audit.
- [ ] Restart recovery, slot idempotency/conflict, and backup/restore are verified.

## Real production artifacts
- [ ] Both production manifests point to present, non-empty, validated source files.
- [ ] Each asset has retained original licence/permission evidence and checksums.
- [ ] Commercial YouTube use, attribution, restrictions and expiry were checked by an identified reviewer.
- [ ] Narration, captions, metadata and edit match; wildlife claims are fact-checked.
- [ ] Short: 50–60 seconds, 1080×1920, H.264/AAC, full-file decode and measurable audio.
- [ ] Long-form: 6–10 minutes, 16:9, supported video/audio codecs and full-file decode.
- [ ] Thumbnail is a real file derived from the final rendered artifact and has a checksum.
- [ ] Video, thumbnail, captions, metadata and rights-evidence hashes are recorded.
- [ ] Human playback inspection and synthetic/altered-media disclosure review are complete.
- [ ] Authenticated human approval binds the exact artifact hashes and current metadata/rights versions.

## Private YouTube upload
- [ ] OAuth credentials remain in a secure environment/secret store, never browser code or chat.
- [ ] Authenticated API confirms exact title `SonicVhibez` and independently confirmed channel ID.
- [ ] Artifact package and explicit per-operation operator confirmation are present.
- [ ] Durable upload attempt is written before remote insert.
- [ ] Request explicitly sets `privacyStatus: private`; no public/unlisted fallback.
- [ ] Exact remote video is re-fetched and channel ownership/private visibility verified.
- [ ] Durable receipt and ledger are persisted; uncertain outcomes are reconciled before retry.

## Campaign compliance
- [ ] Selar destination is exactly `https://selar.com/0u19v8u99l` with accurate visible disclosure.
- [ ] Safari remains inactive unless exact HTTPS destination, disclosure and owner approval are retained.
- [ ] No unsupported sales, SEO-score, monetization or wildlife-event claims.
- [ ] Nature Frontiers is never selected as a target.

**Decision: BLOCKED** if any required real-world gate remains unchecked. Passing mock tests never substitutes for a genuine render, rights verification, human review or remote private-upload verification.


## Historical branch checkpoint — 24 October 2026 (superseded)

Branch HEAD at the latest verified documentation checkpoint: `54680587e71b5c84074a2c681ed8e95d919a87fd`. The three PR validation workflows passed on this exact SHA: [automation validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40079578167), [metadata/schedule validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40079578180), and [content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40079578198). Each reported 100 passed, 0 failed, 0 skipped. The automation workflow verified `npm ci --ignore-scripts` and Python compilation. The metadata workflow deliberately verifies that production checks fail closed while production metadata is incomplete; it is not a production-readiness pass.

These CI results do not close owner-controlled media, rights, human playback, OAuth/channel identity, private upload, or operational restore gates. PR #1 remains open, draft and unmerged; public publishing remains disabled. Recheck this section against the current HEAD before relying on it after future commits.


## Historical implementation checkpoint — superseded by the latest verified checkpoint above

- Historical checkpoint only: `4ba995bc51ed2ae0513bc312865713a73e0e3160`. This predates the rolling-cycle and history-gate changes and is **not** current release evidence; check the exact latest branch HEAD and its CI before acceptance.
- [Automation validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40081305593), [content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40081305540), and [metadata/schedule validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40081305556) all passed on that code HEAD. Each ran 106 tests: 107 passed, 0 failed, 0 skipped. Automation also passed `npm ci --ignore-scripts` (46 packages added, 47 audited) and Python safety tests. Metadata validation explicitly confirms that `npm run check` fails closed while real production metadata is incomplete; this is not a release-readiness pass.
- Tuesday/Saturday are draft-preparation triggers only. The rolling publication cycle is long-form → long-form → Short with at least 72 elapsed hours between actual publications. The pre-upload gate requires complete remote public/private/unlisted history and reconciliation of uncertain attempts; live acceptance remains blocked until owner evidence and authorization are supplied.
- PR #1 remains open, draft and unmerged. Public publishing remains disabled. No production MP4, thumbnail, rights clearance, human playback acceptance, live OAuth identity check, private upload receipt, or owner-run restore acceptance is claimed.
- Remaining owner-controlled gates: genuine rights-cleared source assets and completed manifests; rendered/decoded media and human review; secure OAuth identity verification for SonicVhibez; explicit per-operation private-upload authorization; operational backup/restore acceptance. Safari remains inactive until exact destination, disclosure, and owner approval exist.


## Historical release evidence snapshot — 24 October 2026 (superseded)

Current tested code candidate: `9dd102f9636a5ba71c797cf79c104d3616cbe14e`. Exact-SHA automation validation [40122567804](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40122567804) passed with advisories: 205 Node tests passed, 0 failed, 0 skipped; 8 Python safety tests passed; 16 queue topics validated; JavaScript syntax and Python compilation passed. Metadata [40122567802](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40122567802), content quality [40122567799](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40122567799), and locked installation [40122564222](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40122564222) passed. Daily Facebook draft [40122567717](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40122567717) was **SKIPPED** on the PR event and does not prove a default-branch artifact. The restore code now rejects symlinked destination paths before writing, with regression tests in `test/backup-restore.test.mjs`. Four moderate dependency advisories remain. This snapshot is historical for the tested code candidate; see [the current release register](GO_LIVE_BLOCKERS.md) for owner actions and production blockers. This docs-only update is not represented by the run links above; its exact-head CI is recorded in PR #1 after completion. Verdict: **CODE-LEVEL ACCEPTANCE BLOCKED; PRODUCTION ACCEPTANCE BLOCKED**.

## Addendum — regression restoration verification (24 October 2026, 20:10 UTC)

This addendum supersedes the earlier branch-count and test-file notes above where they conflict.

- Current implementation branch commit at the time of verification: `c507b63abfa336165865ad01cf6354ae50254f04`.
- [Automation validation run 40128537077](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40128537077) completed **PASS** on that exact SHA: **209 Node tests passed, 0 failed, 0 skipped**. This includes the restored `test/restore-facebook-draft-history.test.mjs` regression tests for successful cross-run artifact restoration, malformed-archive fail-closed behaviour, HTTPS-only API configuration and oversized-response rejection.
- [Production readiness run 40128537135](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40128537135) produced and retained a diagnostic artifact (artifact ID `12574685153`, expires 23 November 2026), then exited nonzero because mandatory production gates remain blocked. This is the intended fail-closed result, **not** production acceptance.
- The regression test was recovered from historical commit `71578dafc24e5d48173dce3f4e392e18e42aa40e` and committed separately; no merge, reset, force-push or history rewrite was performed.
- The branch now has **898 commits ahead, 2 behind** `main`, with **95 changed files**. Merge base remains `45352b73bb6cc4787b2a49988b575afb754ab627`; `main` was `fa00d28e7f58911482686e4ad69fac9f4701a2e6` at this comparison.
- Browser-driven dashboard acceptance, genuine media and rights review, real YouTube OAuth/channel/history reconciliation, an explicitly authorized private upload, Facebook default-branch draft artifact verification, and owner-controlled recovery/restart drills remain **NOT RUN / BLOCKED**. No external post or upload was performed.

The above is CI evidence for commit `c507b63abfa336165865ad01cf6354ae50254f04`. Any later code or documentation commit requires its own exact-SHA checks before it can be described as the latest verified head. Production remains **BLOCKED**.


## Historical exact-candidate checkpoint — 24 October 2026

Candidate tested: `7490e0caa966861ba16a6af023fb45d0914d9a34`.

- PASS: [automation validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40129571307), 211 Node tests, 8 Python safety tests, 16 queued-topic checks, normal clean install and zero npm audit advisories.
- PASS: [metadata validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40129571317); [content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40129571311).
- BLOCKED by design: [production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40129571315). Required live history, verified channel, genuine assets/rights and owner approvals remain unresolved.
- SKIPPED: [Facebook daily draft on PR event](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40129571331); default-branch artifact and Page identity are not verified.
- A dashboard UI contract regression test now guards against stale cadence text and derives day/format options from the backend schedule. This is not a substitute for browser-driven end-to-end testing.
- Still NOT RUN / OWNER ACTION REQUIRED: browser E2E; genuine fully decoded Short and long-form exports plus rights evidence and final-hash-bound approval; live SonicVhibez OAuth/channel/history verification; separately authorized private-upload receipt; real Nature Frontiers Page verification and retained default-branch draft; isolated restore/restart/concurrency/rollback drills.
- Safety state unchanged: public and unattended YouTube publishing disabled; Facebook live publishing disabled; only approved Selar URL is `https://selar.com/0u19v8u99l`; Safari remains inactive; no real upload/post occurred. PR #1 stays open, draft and unmerged.


## Browser acceptance and security checkpoint — 24 October 2026

Source candidate: `e1afbdc51745ef18e47f12a93629674c76dc73a0`.

- **PASS**: [Playwright Chromium browser E2E](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40130547249), 1 test. It connected to the actual local dashboard/backend, created and re-read a draft/job, verified duplicate rejection and blocked `/readyz`, and confirmed no horizontal page overflow at 375px.
- **PASS**: [automation validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40130550675): 211 Node tests, 8 Python safety tests, clean install, 16 queue topics and zero npm audit advisories.
- **PASS**: [metadata validation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40130550684); [content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40130550761).
- **BLOCKED by design**: [production readiness](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40130550732), due missing live account/history evidence, rights-cleared production media and approvals.
- **SKIPPED**: [Facebook draft PR run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40130550704); a default-branch retained draft and verified Page identity are still missing.
- The first browser run caught a genuine mobile overflow from long unbroken Meta status messages. The CSS was repaired and the exact-source browser run passed. Playwright was upgraded from 1.55.0 after npm audit exposed high-severity advisories; version 1.64.1 and the refreshed lockfile audit clean.
- This local browser test does not prove live YouTube/Meta integrations, production media rights, a private upload, Facebook draft artifact on `main`, or owner-controlled recovery drills. Those gates remain outstanding; no external upload/post occurred.


### Git reconciliation remains a separate owner gate

The two base-only commits are `71578dafc24e5d48173dce3f4e392e18e42aa40e` (adds `test/restore-facebook-draft-history.test.mjs`) and `fa00d28e7f58911482686e4ad69fac9f4701a2e6` (reverts that exact file). The current `main` tree lacks this test; the implementation branch restores it at `c507b63abfa336165865ad01cf6354ae50254f04`, and the exact-candidate Node suite passes.

The implementation branch is 926 commits ahead and 2 behind; only the first 250 branch-only commit records are returned by GitHub’s comparison response, with repeated documentation/workflow commit subjects visible. A complete commit-by-commit history audit has **not** been completed. Do not reconcile history implicitly. Owner must review the 99-file tree diff and explicitly choose how to handle the divergent history before any merge/rebase/cherry-pick operation.


## Approval-artifact rollback regression checkpoint — 25 October 2026

**Code/test candidate:** `85f4ececcdedc576c66dccf6103180fe0f2e9c72` (this documentation update is a later documentation-only descendant).

### Defect fixed and regression evidence
- Found a transaction edge case in `scripts/approval-artifact-transaction.mjs`: if the exclusive hard-link publication succeeded but removing its temporary hard link failed, the function threw while leaving the final approval artifact visible. That could make an operation appear failed while an uploadable-looking approval remained.
- The transaction now removes the final path it exclusively created when any later publication step fails, then cleans up the temporary path. If rollback itself fails, it reports that failure explicitly rather than hiding it.
- Added regression coverage in `test/approval-artifact-transaction.test.mjs` for injected temporary-link cleanup failure. The final approval path and temporary file must both be absent after the failed operation.
- Isolated local execution of the four approval transaction tests: **4 passed, 0 failed, 0 skipped**. This is focused local evidence, not a substitute for the full application suite.
- Exact candidate CI: [automation/security run 40168535857](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40168535857) **PASS** — 224 Node tests passed, 0 failed, 0 skipped; 8 Python safety tests passed; normal clean `npm ci`, Google API import, syntax/compile/campaign/queue checks passed; `npm audit` reported 0 vulnerabilities. [Browser E2E run 40168535886](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40168535886) **PASS** — 3 Chromium tests against the real local dashboard/backend. [Metadata run 40168535856](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40168535856) and [content quality run 40168535873](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40168535873) **PASS**.
- [Production readiness run 40168535859](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40168535859) **BLOCKED as intended**; its diagnostic artifact [12589466617](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40168535859/artifacts/12589466617) is retained through 24 November 2026. The workflow fails because mandatory production gates remain unresolved; that is not a code-test failure and not a release pass. [Facebook draft run 40168535861](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40168535861) was **SKIPPED** on the PR event and is not default-branch acceptance evidence.
- Git comparison at this code/test checkpoint: **957 commits ahead, 2 behind**, 105 changed files; merge base `45352b73bb6cc4787b2a49988b575afb754ab627`; `main` remains `fa00d28e7f58911482686e4ad69fac9f4701a2e6`. PR #1 remains open, draft and unmerged. No merge, rebase, reset, force-push, cherry-pick or history rewrite was performed.

### Acceptance decision
The approval transaction defect is fixed and covered, and the exact candidate's automation, browser, metadata and content-quality checks pass. **The overall project remains IMPLEMENTATION INCOMPLETE; production acceptance is BLOCKED.** Genuine rights-cleared Short and long-form media and completed manifests, final-hash-bound human approval, verified SonicVhibez OAuth/channel identity and complete remote-history reconciliation, explicit authorization for one private upload and verified remote receipt, verified Nature Frontiers Page access and a successful default-branch Facebook draft artifact, isolated backup/restore/interruption/concurrency/rollback drills, full divergent-history review and production deployment verification remain unresolved. Public/unattended YouTube publishing and Facebook live publishing remain disabled; only approved Selar URL is `https://selar.com/0u19v8u99l`; Safari campaigns remain inactive. No real YouTube upload or Facebook post was performed.


## Historical implementation checkpoint — 25 October 2026 (superseded by latest verified checkpoint)

**Exact tested application-code SHA:** `6b05beb4461ddf3065f05b56742a306fa4433ec2`. This checkpoint was tested by GitHub Actions on the exact SHA. Documentation-only descendants, if any, do not change the application code; do not describe this as CI for a later source change.

### Newly implemented fix
The dashboard previously wrote state to a temporary file and renamed it without explicitly flushing the file contents or parent-directory entry. The approval flow relies on state persistence completing before an uploadable approval artifact is exposed, so a successful rename alone was insufficient evidence of durable persistence across a crash/power loss.

- Added `scripts/atomic-json-file.mjs` with exclusive temporary-file creation, restrictive permissions, file `fsync`, atomic rename, parent-directory `fsync`, and cleanup of pre-rename temporary files on failure.
- Updated `scripts/dashboard-server.mjs` so all durable dashboard-state writes use this helper.
- Added `test/atomic-json-file.test.mjs`: complete JSON and mode check; simulated temporary-write failure preserves old state and removes the temp file; simulated rename failure preserves old state and removes staged file; symlink destination is rejected without following it.
- The existing approval-artifact transaction remains ordered so durable state persistence occurs before final approval artifact publication. If state persistence fails, no final approval artifact is exposed.

### Exact-SHA CI evidence
- [Automation/security run 40169467609](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40169467609) **PASS**: 228 Node tests passed, 0 failed, 0 skipped; 8 Python safety tests passed; clean locked install and isolated normal lifecycle-script `npm ci` passed; campaign/destination, review-metadata, queue, JavaScript syntax and Python compilation checks passed; `npm audit` reported 0 info, 0 low, 0 moderate, 0 high and 0 critical advisories.
- [Browser E2E run 40169467597](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40169467597) **PASS**: 3 Chromium tests against the real local dashboard/backend, including authenticated draft persistence and duplicate rejection, campaign safeguards, blocked readiness/mobile overflow, and a separate real local server restart persistence test.
- [Metadata run 40169467568](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40169467568) **PASS**.
- [Content-quality run 40169467601](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40169467601) **PASS**.
- [Lockfile validation run 40169463693](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40169463693) **PASS**.
- [Production readiness run 40169467574](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40169467574) **BLOCKED as required**; its failure is the expected fail-closed result while mandatory production gates are unresolved, not a successful release gate.
- [Nature Frontiers Facebook draft run 40169467625](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40169467625) **SKIPPED** on the pull-request event; it is not default-branch draft acceptance evidence.

### Baseline and acceptance limitations
The pre-change baseline was not re-executed against the immediately preceding branch SHA before this patch. The last reported historical comparison was 224 Node tests / 8 Python tests on a different code candidate; it is not presented as a same-SHA baseline. Current exact-SHA evidence is 228 Node / 8 Python tests.

Current branch SHA at the code checkpoint: `6b05beb4461ddf3065f05b56742a306fa4433ec2`. `main`: `fa00d28e7f58911482686e4ad69fac9f4701a2e6`. Merge base: `45352b73bb6cc4787b2a49988b575afb754ab627`. Live comparison: **967 commits ahead, 2 behind, 107 changed files**. PR #1 remains open, draft and unmerged. No merge, rebase, reset, force-push, cherry-pick or history rewrite was performed. The complete divergent patch history has not been reviewed line by line, so branch reconciliation is not accepted.

### Remaining release gates
**Code acceptance is PARTIALLY VERIFIED, not fully accepted. Production acceptance is BLOCKED.** The current test suite and three browser tests do not establish every visible control/API route or all recovery drills. Genuine rights-cleared Short and long-form media, final manifests and validation reports, human playback and hash-bound approval, verified SonicVhibez OAuth/channel identity and complete remote-history reconciliation, explicit authorization for one private upload and verified remote receipt, verified Nature Frontiers Page access and successful default-branch Facebook draft artifact, isolated backup/restore/interruption/concurrency/rollback drills, complete branch-history review and actual deployment/monitoring verification remain outstanding. No real YouTube upload or Facebook post was performed. Public/unattended YouTube publishing and Facebook live publishing remain disabled. Only approved Selar destination: `https://selar.com/0u19v8u99l`; Safari campaigns remain inactive.


## Additional content-quality release gates — 2026-10-26

- [ ] Both render manifests reference a complete `qualityEvidencePath`; render fails closed when it is missing.
- [ ] Script evidence passes measured depth, differentiated sections, sourced factual claims and similarity review.
- [ ] Provenance file hashes match exact source bytes; rights permissions are reviewed by a human.
- [ ] Recorded render seed and edit-plan hash reproduce the selected approved scenes.
- [ ] Audio profile report binds the exact narration bytes and passes loudness/true-peak/ducking/fade checks; transcript is human-verified.
- [ ] Full human playback review accepts realistic, continuous, non-misleading visuals and accurate narration; synthetic content is disclosed where required.
- [ ] Short's explicit parent revision/hash and canonical verified parent URL match the approved parent record.
- [ ] YouTube Studio native Related video association is separately verified and retained as evidence; internal linkage or description URL alone does not satisfy this item.

- [ ] Confirm the renderer does not loop source footage; source duration must cover the narration and strict export duration/decode validation must pass.
- [ ] Confirm the selected audio profile was applied and actual output MP4 loudness/true peak passed `validate-rendered-audio.mjs`; human listening remains mandatory.
- [ ] Confirm deterministic framing and subtle colour grade match the recorded seed/edit-plan evidence. Multi-scene timeline composition remains incomplete and must not be represented as implemented.


## Latest live checkpoint — 26 October 2026

Tested application/test SHA: `a912d3c724195fb1f3ca823d186cddf8b9b4f984`. Exact-SHA CI: automation/security **PASS** (306 Node tests, 0 failures/skips; 8 Python tests; npm audit 0 vulnerabilities; clean install/syntax checks) [run 40302828218](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40302828218); content quality **PASS** [40302828279](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40302828279); metadata **PASS** [40302828303](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40302828303); dashboard E2E **PASS** [10 tests, run 40302828398](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40302828398); isolated main/candidate baseline **PASS** [40302828254](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40302828254). Production readiness **BLOCKED** [40302828489](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40302828489); Facebook daily draft **SKIPPED** [40302828351](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40302828351).

Change: [`3dbccd1`](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/3dbccd19584cb9da81e646cb9c34a65184fcd47b) hardens script research input validation; [`a912d3c`](https://github.com/clickerrish-art/YT-AUTO-VISE/commit/a912d3c724195fb1f3ca823d186cddf8b9b4f984) adds regression tests proving malformed, insecure, placeholder and duplicate research records are rejected before provider access. Current PR HEAD after evidence-document updates is later than the tested SHA; those updates are documentation-only.

Current Git snapshot before these documentation updates: PR HEAD `a912d3c724195fb1f3ca823d186cddf8b9b4f984`, `main=fa00d28e7f58911482686e4ad69fac9f4701a2e6`, merge base `45352b73bb6cc4787b2a49988b575afb754ab627`, 1,322 ahead / 2 behind, 141 changed files. PR remains open/draft/unmerged. Full branch-only history review remains incomplete. Verdict remains **CODE ACCEPTANCE BLOCKED / PRODUCTION BLOCKED**: authoring is not lifecycle/dashboard integrated; renderer still does not compose a genuine multi-scene storyboard; no production media/rights/human playback evidence; YouTube/Meta identity and history are unverified; cadence decision and exhaustive recovery/deployment gates remain open. No external upload, post, campaign activation, merge, or destructive Git operation occurred.

## Evidence supplement — 27 October 2026

- [x] Asset provenance graph integrity is implemented and covered by unit and integrated regression tests on source/test SHA `28d326c474d2c4871f6e9f2f55f050dac9fe14bd`.
- [x] Exact-SHA automation/security, dashboard browser E2E, metadata and content-quality workflows passed: [automation](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40444442486), [browser E2E](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40444442543), [metadata](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40444442439), [content quality](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40444442512).
- [ ] Isolated main/candidate baseline was pending at this checkpoint: [run 40444442431](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40444442431).
- [ ] Production readiness remains blocked: [run 40444442464](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40444442464).
- [ ] Facebook draft workflow is skipped and does not establish integration: [run 40444442448](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40444442448).
- [ ] Full authored-job production integration remains a code defect: generated script -> narration -> captions -> scene rendering -> export validation is not connected end to end.
- [ ] Genuine rights-cleared final media, human full-playback review, verified YouTube identity/history/receipt, native Related video, Facebook Page/draft integration, feasible owner-approved cadence, full recovery/deployment tests, exhaustive dashboard coverage, divergent history review and repository governance remain outstanding.

No live publication, upload, visibility change, campaign activation, merge or destructive Git operation was performed. Safety switches remain off.

---

## Implementation checkpoint — 27 October 2026

Exact application/test SHA: `c5bfbbc7861616494c6b589604fa3797e673681a`.

- [x] Hash-bound human script review API and dashboard controls added.
- [x] Narration generation stage integrated with job-specific durable state, transcript/script hash checks, actual ffprobe duration, caption validators and no-overwrite partial-artifact behavior.
- [x] Authenticated narration audio/review bundle and hash-bound human narration review added.
- [x] Recovery-only narration reconciliation added; it does not retry TTS or overwrite partial artifacts.
- [x] Exact-SHA automation/security PASS: 336 Node tests, 16 Python tests, npm audit zero vulnerabilities — [run 40453030534](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40453030534).
- [x] Exact-SHA browser E2E PASS: 12 Chromium tests — [run 40453030615](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40453030615).
- [x] Content quality PASS — [run 40453030586](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40453030586).
- [x] Metadata validation PASS — [run 40453030574](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40453030574).
- [x] Isolated main/candidate baseline PASS — [run 40453030640](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40453030640).
- [ ] Complete authoring-to-render integration: **BLOCKED**. `POST /api/jobs/produce` still refuses authoring jobs; no per-job render plan integration or final video review.
- [ ] Real narration generated and reviewed; no live TTS output was accepted in CI.
- [ ] Real rights-cleared multi-scene export and full-playback realism review.
- [ ] Short-parent success/recovery with genuine approved parent and verified remote receipt.
- [ ] Verified SonicVhibez OAuth/channel/history and native Related video evidence.
- [ ] Verified Nature Frontiers Page and successful non-skipped draft integration.
- [ ] Owner-approved feasible cadence, complete recovery/deployment/rollback drills and full divergent-history review.
- [ ] Production readiness: **BLOCKED** — [run 40453031961](https://github.com/clickerrish-art/YT-AUTO-VISE). Facebook daily draft: **SKIPPED** — [run 40453030497](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40453030497).

The checkbox items marked complete are code/test checkpoints only. They do not supersede the blocked production acceptance items above.


## Addendum — exact-SHA checkpoint, 27 October 2026

- [x] Production-plan structural validator and tests added: scripts/production-plan.mjs, test/production-plan.test.mjs.
- [x] Authenticated production-plan submission/review API and hash-bound dashboard controls added.
- [x] API regression verifies exact approved script/narration bindings and rejects changed narration or source assets during review.
- [x] Browser assertion added for the production-plan form, persisted-plan preview and blocked feedback.
- [ ] Latest browser workflow including that added assertion: PENDING at the time of this addendum; do not reuse the prior 12-test result as evidence for the latest UI.
- [ ] Per-job quality-evidence generation and actual renderer integration: BLOCKED / NOT IMPLEMENTED.
- [ ] Final export validation and hash-bound human full-playback realism review: BLOCKED / NOT RUN.
- [ ] Real original/rights-cleared production media and real narration playback evidence: BLOCKED / NOT PROVIDED.
- [ ] Short-parent remote receipt/native Related video verification: BLOCKED.
- [ ] Verified OAuth/channel/history and private-upload receipt: BLOCKED.
- [ ] Verified Nature Frontiers Page identity/permissions and successful non-skipped draft-only integration: BLOCKED / SKIPPED.
- [ ] Metricool Nature Frontiers account reconciliation: BLOCKED; seven future auto-publishing posts and a pending public-metadata YouTube Short were observed; no external mutations made.
- [ ] Full divergent history, operational recovery, rollback, backup/restore and emergency-stop acceptance: NOT COMPLETE.

Exact code/test references:
- Application code SHA 6224218660a11fd59353dbab96d9963e429649bb; test tree 95a64fa88f668ba0f88cd2f4be394c9100c6ff53.
- Automation/security PASS [run 40487769081](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40487769081); content quality PASS [run 40488246239](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40488246239); metadata PASS [run 40488245972](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40488245972); isolated baseline PASS [run 40488246103](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40488246103); readiness BLOCKED [run 40488246069](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40488246069); Facebook daily draft SKIPPED [run 40488245959](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40488245959).

These code/test passes do not override any blocked production or external integration gate. Do not remove the /api/jobs/produce refusal until the approved per-job renderer and final-media review path is complete.


## Follow-up gate status — 27 October 2026

- [x] Enforce 72 elapsed hours as a hard minimum in readiness for every cadence mode.
- [x] Remove the shorter-spacing weekly target from supported owner approval options.
- [x] Add regression coverage and pass automation/security (364 Node tests, 16 Python tests, npm audit 0 vulnerabilities), content quality, metadata and 13 browser E2E tests on source/test SHA `47c839452fda99757a34dcb29865da9e967121af`.
- [x] Isolated main/candidate baseline **PASS** on source/test SHA `47c839452fda99757a34dcb29865da9e967121af`: [run 40537255841](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40537255841) and [run 40537264675](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40537264675).
- [ ] Production readiness: blocked until external identity/history, genuine production media, human approval, native Related video eligibility, Meta draft integration, owner cadence approval and recovery/deployment drills are proven.

Release decision remains **BLOCKED**.


## Follow-up release-gate checkpoint — 27 October 2026

- [x] Private-only Short review approval can preserve native Related-video status as `BLOCKED_EXTERNAL` without claiming association success.
- [x] Empty/vague `BLOCKED_EXTERNAL` explanations are rejected; regression test added.
- [x] Automation/security, content quality and metadata validation passed for source/test SHA `77921aca418b25bca0a9aa681281145b00c6d72f`.
- [ ] Dashboard browser E2E and isolated baseline were still in progress at the latest recorded observation; check their actual final outcomes.
- [ ] Production readiness remains blocked. No live Meta draft integration, authenticated channel/history verification, real approved media, authorized upload receipt, eligible native Related-video evidence, owner-approved cadence, or full recovery/deployment drill has been established.

## Exact source/test checkpoint — 28 October 2026

- [x] Automation/security [40606304386](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40606304386): PASS; 386 Node tests, 0 failures, 0 skips.
- [x] Content quality [40606304170](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40606304170): PASS; 386 Node tests, 0 failures, 0 skips; FFmpeg/ffprobe integration.
- [x] Metadata validation [40606304233](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40606304233): PASS.
- [x] Dashboard browser E2E [40606298746](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40606298746): PASS; 13 Chromium journeys.
- [x] Isolated main/candidate baseline [40606304157](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40606304157): PASS; both isolated installs, Node tests and Python tests exited 0. Artifact ID `12779819868`, ZIP SHA-256 `d47d9e6cd2b63a52e80195177251c0d04b7cdb110dcb5aae981451606abd7eb9`.
- [ ] Production readiness [40606304141](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40606304141): BLOCKED/FAILED by real prerequisites; do not override.
- [ ] External Meta draft acceptance [40606304174](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40606304174): local validation passed but external draft-creation job was skipped.
- [ ] Exhaustive dashboard/API acceptance: still NOT_TESTED; 105 controls and 38 route branches are inventory counts, not complete per-control acceptance.
- [ ] Genuine production media, rights, hash-bound human review, verified SonicVhibez identity/history, one-shot private upload receipt, owner-approved feasible cadence, native Related video eligibility/decision, Meta identities/actual draft, branch protection, and isolated deployment/backup/restore/rollback drills remain release gates.

**Tested source/test SHA:** `ce3ee82d48265ef16c39e5d9b84debd69709112a`. The following commits are documentation-only descendants and do not change source/test files. PR #1 remains open, draft and unmerged.



## Exact-SHA checkpoint — 44fe965a9b6a5d9d09043714acf08a378e86eb8c

- [x] Dashboard accessibility regression test added; all 14 Chromium journeys passed: https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40648087540.
- [x] Automation/security: 386 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities: https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40648087503.
- [x] Content quality and FFmpeg integration: 386 Node tests, 0 failures, 0 skips: https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40648087695.
- [x] Metadata validation and clean lockfile/FFmpeg verification passed: https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40648087634, https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40648082330.
- [x] Isolated main/candidate baseline passed; artifact ID 12798511239, ZIP SHA-256 fe5d86c58c0a07a3abb163257858ce69a6bad7f4030c8f3225338320a6af6307: https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40648087532.
- [ ] DASH-001 remains NOT_TESTED; inventory is not exhaustive acceptance.
- [ ] Production readiness remains blocked; external Meta draft creation was skipped: https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40648087721, https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40648087484.

## Exact-HEAD schedule-history and cadence-decision validation — 2026-10-28

- [x] Exact tested source/test candidate: `cfa4e3c3b18e8fd2e799a676f56b32ade766d072`.
- [x] Remote `published`, `public`, `private`, and `unlisted` records without `actualPublishedAt` or `publishedAt` fail closed; creation/planned timestamps are not publication evidence.
- [x] Both schedule validation entry points reject spacing overrides below 72 elapsed hours.
- [x] Owner-cadence validation requires an explicit owner-approved mode/reference and a mathematically feasible policy; it cannot waive the hard 72-hour gap.
- [x] Automation/security [40650196598](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650196598): 394 Node tests, 0 failures/0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe integration passed.
- [x] Content quality [40650196513](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650196513): 394/394 Node tests, zero skips.
- [x] Metadata [40650196606](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650196606): 394/394 Node tests, zero skips.
- [x] Dashboard E2E [40650196545](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650196545): 14 Chromium journeys.
- [x] Isolated main/candidate baseline [40650196481](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650196481): PASS for main and candidate.
- [ ] Production readiness [40650196516](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650196516) remains BLOCKED by 13 prerequisites.
- [ ] Nature Frontiers draft workflow [40650196549](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40650196549): local validation passed, but external draft creation was skipped.
- [ ] Metricool has eight upcoming Nature Frontiers Facebook/Instagram promotions with auto-publishing enabled. Owner must resolve them; this run did not alter existing scheduled posts.
- [ ] DASH-001 exhaustive dashboard/API acceptance, actual rights-cleared media and human review, verified YouTube identity/history, authorized private-upload receipt, external Meta acceptance, owner cadence approval, branch protection and operational recovery/deployment drills remain open.
- Full evidence: [CURRENT_RELEASE_EVIDENCE_2026-10-28.md](CURRENT_RELEASE_EVIDENCE_2026-10-28.md).


## Caption timestamp regression — exact source/test candidate 28 October 2026

**Source/test candidate:** `e5f866d910db3a572a280f59c4c9ba17d4061c7f`. The caption validator now rejects SRT timestamps with minute or second fields above 59, while still allowing hour values above 23, and reports invalid parsed values as invalid timestamps. Regression coverage includes `00:60:00,000`, `00:00:60,000`, and valid long timelines.

- Automation/security [40664139349](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40664139349): **PASS** — 401 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg 6.1.1.
- Content quality [40664139298](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40664139298): **PASS** — 401 Node tests, 0 failures, 0 skips.
- Metadata validation [40664139374](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40664139374): **PASS** — 401 Node tests, 0 failures, 0 skips.
- Dashboard Chromium E2E [40664139278](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40664139278): **PASS** — 15 browser journeys; not exhaustive per-control acceptance.
- Production readiness [40664139308](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40664139308): **BLOCKED/failed closed**, as intended when external prerequisites are absent.
- Facebook draft workflow [40664139317](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40664139317): local candidate validation passed; actual external draft creation job was **SKIPPED**.

An isolated baseline comparison for this exact source/test candidate has not yet been verified; the older baseline run must not be reused as proof for this candidate. The acceptance register records that limitation. This fix does not prove real media quality, caption-to-speech semantic alignment, rights ownership, or human playback approval.

At the candidate snapshot, `main=fa00d28e7f58911482686e4ad69fac9f4701a2e6`, merge base `45352b73bb6cc4787b2a49988b575afb754ab627`, divergence 1,936 ahead / 2 behind / 172 changed files. PR #1 remains open/draft/unmerged. The full branch-only history inventory remains incomplete. Production remains **BLOCKED**.

- [ ] Exact-candidate isolated main comparison still needs fresh evidence.


## Exact candidate verification update — 28 October 2026

- [x] Automation/security [40673471424](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40673471424): 401 Node tests, 0 failures/skips; 16 Python tests; npm audit 0 vulnerabilities; FFmpeg/ffprobe 6.1.1.
- [x] Content quality [40673471379](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40673471379): 401/401 tests, zero skips.
- [x] Metadata [40673471565](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40673471565): 401/401 tests, zero skips.
- [x] Dashboard Chromium E2E [40673471427](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40673471427): 15 journeys.
- [x] Isolated main/candidate baseline [40673471350](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40673471350); artifact [12809417525](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40673471350/artifacts/12809417525), SHA-256 `7c46f5156967ef944b8a602e47cc8bbd6e31e7608c6600cd5a9f898a040a7371`.
- [ ] Exhaustive dashboard control/mutating-route acceptance — remains incomplete; DASH-001 is not a pass.
- [ ] Production readiness [40673471449](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40673471449) — blocked by mandatory prerequisites.
- [ ] Actual Meta draft creation/read-back [40673471614](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/40673471614) — external draft creation skipped.
- [ ] Full branch divergence/history reconciliation, production media/rights/human playback approval, authenticated YouTube channel/history verification, native Short-parent association, owner cadence decision, live Metricool scheduled-post decision, and production deployment/recovery drill.
- Tested source/test SHA: `4d003f320df0f1d26c5b46dcb2a0c545cfec785c`; main remains `fa00d28e7f58911482686e4ad69fac9f4701a2e6`; PR #1 remains open/draft/unmerged.


## Dashboard inventory regression checkpoint — 29 October 2026

- [x] Multiline literal route inventory regression fixed and tested at 3b038b7f2af9b301135644778cfb9e8af21d6fb6.
- [x] Automation/security: 422 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities.
- [x] Content quality, metadata, dashboard browser E2E and branch inventory passed at the same source/test SHA.
- [ ] Isolated baseline comparison: run 40890110695 was still in progress at the evidence snapshot; verify its final result before accepting.
- [ ] DASH-001 full control/form/route behavior matrix remains incomplete.
- [ ] Production readiness remains blocked by external account/media/approval and operational prerequisites.


## Dashboard concurrency acceptance checkpoint — 29 October 2026

- [x] Static inventory detects multiline literal route declarations.
- [x] Simultaneous dashboard worker lease requests: one 200 grant, one 400 rejection, one durable claim audit event.
- [x] Exact-SHA automation/security: 422 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities.
- [x] Content quality, metadata, dashboard E2E, isolated baseline and branch inventory passed.
- [ ] Full DASH-001 per-control/form/route behavior matrix remains incomplete.
- [ ] Cross-process lease contention, restart recovery and operational deployment/rollback drill remain unaccepted.
- [ ] Production readiness remains blocked by unresolved external account, media, rights, approval and provider prerequisites.


## Exact-SHA concurrent draft/lease regression — 29 October 2026

- [x] Multiline dashboard route inventory regression covered.
- [x] Concurrent worker lease claims: one grant, one rejection, one durable audit event.
- [x] Concurrent duplicate draft submission: one creation, one conflict, one queue item and one production job.
- [x] Automation/security: 422 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities.
- [x] Content quality, metadata, dashboard browser E2E, isolated baseline and branch inventory passed.
- [ ] Exhaustive DASH-001 per-control/form/route acceptance remains incomplete.
- [ ] Cross-process worker contention and deployment/rollback drill remain unaccepted.
- [ ] Production readiness remains blocked by unresolved external account/media/rights/approval/provider prerequisites.


## Exact-SHA checkpoint — 29 October 2026

- [x] 423 Node tests passed with zero failures/skips; 16 Python tests passed; npm audit reported zero vulnerabilities.
- [x] Content quality, metadata, dashboard browser E2E, isolated main/candidate baseline and branch inventory passed at exact source/test SHA 713a876f0753b2200b69ebb566438728400ae017.
- [x] Facebook workflow now explicitly labels its output as local-only and marks Meta provider-side draft creation/read-back BLOCKED_EXTERNAL.
- [ ] Full DASH-001 per-control/form/route acceptance remains incomplete.
- [ ] Production readiness remains blocked by external account identity, genuine media/rights, owner approvals and provider-side acceptance evidence.


## Exact-SHA Facebook publishing safety checkpoint — 29 October 2026

- [x] Autonomous publisher workflow hardcodes `FACEBOOK_PUBLISH_ENABLED=NO`; config `publishingEnabled=false`, `dryRun=true`, `emergencyStop=true`.
- [x] Regression test covers the workflow and config safety boundary.
- [x] Daily draft workflow identifies itself as local-only and records provider-side creation/read-back as BLOCKED_EXTERNAL.
- [x] Exact-SHA automation/security: 424 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities.
- [x] Content quality, metadata, browser E2E, isolated baseline and branch inventory passed.
- [ ] Remote Meta Page draft creation/read-back remains blocked externally; no live publishing occurred.
- [ ] DASH-001 and production readiness remain incomplete/blocked.


## Exact-SHA checkpoint — strict rights timestamp validation — 29 October 2026

- [x] Rights verification timestamps reject timezone-free, impossible-calendar, invalid-offset and malformed values; valid timezone-qualified ISO timestamps remain accepted.
- [x] Exact source/test SHA `bd988fd5a1c565401f1c34ec94e1c59a4312d95a`: automation/security 425 Node tests, 0 failures, 0 skips; 16 Python tests; npm audit 0 vulnerabilities.
- [x] Content quality and metadata workflows passed; dashboard Chromium E2E passed 15 journeys; isolated baseline and non-destructive branch inventory passed.
- [x] Acceptance register refreshed to 68 requirements: 52 PASS, 8 NOT_TESTED, 8 BLOCKED_EXTERNAL.
- [ ] DASH-001 remains incomplete: 105 controls, 15 forms and 37 protected API routes do not yet have complete behavior-specific acceptance evidence.
- [ ] Production readiness remains blocked; the readiness workflow correctly fails closed. No live upload/post or provider-side Meta draft/read-back was performed.
- [ ] Cross-process crash/restart and deployment/rollback drills, genuine rights-cleared assets and human approval, authenticated YouTube identity/history, authorized private upload, native Related-video verification, owner decisions and full semantic Git reconciliation remain outstanding.


## Exact-SHA review receipt timestamp integrity — 29 October 2026

- [x] Review creation rejects invalid `reviewedAt` timestamps; `isReviewCurrent` rejects persisted review receipts with invalid timestamps.
- [x] Exact source/test SHA `115fe82252b4fa1ef1eb2f9587bf0653356a6dc9`: 426 Node tests, 0 failures/skips; 16 Python tests; npm audit 0 vulnerabilities.
- [x] Content quality, metadata, 15 Chromium journeys, isolated main/candidate baseline and branch inventory passed.
- [x] Acceptance register now has 69 requirements: 53 PASS, 8 NOT_TESTED, 8 BLOCKED_EXTERNAL.
- [ ] DASH-001 full behavior-specific control/form/route acceptance remains incomplete.
- [ ] Production readiness remains blocked by 13 prerequisites; provider-side Meta draft creation/read-back remains unperformed.
- [ ] Cross-process recovery and deployment/rollback drills, genuine media/rights/human approval, authenticated YouTube identity/history, authorized private upload, native Related-video verification, owner decisions and full semantic Git reconciliation remain outstanding.


## Exact-SHA dashboard campaign and readiness checkpoint — 30 October 2026

- [x] Dashboard async forms now have a shared single-flight guard; server-side idempotency remains authoritative.
- [x] Selar campaign preview persists pending URL/disclosure/fingerprint without mutating the currently approved destination/disclosure.
- [x] Selar activation requires explicit owner confirmation and an exact match to the stored preview fingerprint; approval receipt is bound to that fingerprint.
- [x] Deactivation clears pending preview state.
- [x] Real dashboard browser regression verifies double-click suppression, preview persistence after reload, rejection without explicit owner approval and successful activation with the exact saved preview.
- [x] Exact source/test candidate `521ed70a263c03df48f5b0ae1c6c726dd380ce92`: 436 Node tests passed, 0 failures; 16 Python tests passed; 17 Chromium browser journeys passed; npm audit 0 vulnerabilities.
- [x] Metadata, lockfile verification, isolated baseline and local Nature Frontiers draft validation passed.
- [ ] Only 3 of 15 dashboard forms currently have demonstrated successful browser journeys: campaign, draft and local Facebook draft. The remaining 12 are NOT_TESTED or BLOCKED; see `DASHBOARD_CONTROL_ACCEPTANCE_MATRIX.md`.
- [ ] DASH-001 remains NOT_TESTED; all 105 controls and 38 API routes are not yet fully behavior-accepted.
- [ ] Production readiness remains HOLD with 13 live prerequisites; see `GO_LIVE_BLOCKERS.md` and workflow [41135552805](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41135552805).
- [ ] SCHED-001, STATE-001, DEPLOY-001 and GIT-002 remain NOT_TESTED. Existing targeted passing tests do not substitute for full operational acceptance.
- [ ] Nature Frontiers provider-side draft creation/read-back remains external and unperformed. No Meta post, Instagram post, Metricool schedule change, YouTube upload or public publication was performed.


## Follow-up acceptance checkpoint — 30 October 2026

- [x] Isolated real-browser authoring journey: successful `authoringform` submission, source-bound generated script persisted, model similarity self-approval reset to `PENDING`, publishable remains false, exact retry reuses the result without a second provider call, and saved script remains visible after reload. Application/test candidate `1334f9380dafbf5f9e6cf272e1bd14feab0045f3`; browser workflow [41137041295](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41137041295) passed 18 Chromium journeys.
- [x] Isolated real-browser hash-bound script review: explicit APPROVE decision against the displayed script SHA-256 persists reviewer/reason/approval receipt; exact repeat reuses the same approval; publishable remains false. Test-only descendant `67edf6c84d716a236f457df8b13901eee896d195`; browser workflow [41137335224](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41137335224) passed all 18 Chromium journeys.
- [x] Exact application/test candidate `1334f9380dafbf5f9e6cf272e1bd14feab0045f3): automation/security [41137046863](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41137046863) passed 436 Node tests (0 failures/skips), 16 Python tests, npm audit 0 vulnerabilities, syntax and Python compilation; content quality [41137047075](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41137047075), metadata [41137046875](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41137046875), isolated baseline [41137046915](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41137046915), branch inventory [41137046955](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41137046955), and lockfile [41137041280](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41137041280) all passed.
- [ ] Five of 15 forms have successful end-to-end UI evidence: campaignform, draft, facebookdraftform, authoringform and scriptreviewform. Ten remain NOT_TESTED or BLOCKED. DASH-001 remains NOT_TESTED; all 105 controls and all 38 API routes remain incomplete as a full behavior acceptance set.
- [ ] SCHED-001, STATE-001, DEPLOY-001 and GIT-002 remain NOT_TESTED. No full operational deployment/rollback or human semantic review of the 2,230-commit divergence is claimed.
- [ ] The branch-only restore history test `test/restore-facebook-draft-history.test.mjs` remains present on the implementation branch and is absent from `main`; the compare API reports it as **added**, not deleted or renamed. Preserve it and the separate `tests/restore-state.test.mjs` variant pending human semantic review.
- [ ] Production readiness [41137046887](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41137046887) remains HOLD with 13 explicit prerequisites. The failure is expected fail-closed behavior, not a production acceptance pass.
- [ ] No real YouTube upload, Facebook/Instagram publication, Metricool schedule mutation, or campaign activation occurred.


## Follow-up acceptance checkpoint — narration review — 31 October 2026

- [x] Narration-review dashboard journey: browser workflow [41139006431](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41139006431) passed all 18 Chromium journeys on exact SHA `1fc956dbcbc1404286036a379b513bf9dbe3953a`. The journey verifies review bundle retrieval, displayed transcript/captions and hashes, required attestation fields, successful API submission, and persisted `APPROVED_FOR_RENDER` state with publication disabled. Its audio bytes are a synthetic, non-playable fixture; it does not verify real TTS or actual listening.
- [x] Narration-review retry safety: exact same-operator retry reuses the stored approval receipt only if the current script, script-approval receipt and all four narration artifact files still match their submitted hashes. Changed retry and tampered-artifact retry are rejected. API regression is covered by automation workflow [41139006397](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/41139006397) on the same exact SHA; 436 Node tests, 16 Python tests, 0 skipped, npm audit 0 vulnerabilities.
- [ ] Successful `narrationform` real TTS generation/reconciliation is still NOT_TESTED. The synthetic narration-review fixture is not evidence of TTS generation.
- [ ] Six of 15 dashboard forms have successful browser journeys; nine remain NOT_TESTED or BLOCKED. DASH-001 remains NOT_TESTED.


# 6 November 2026 — promotional Shorts draft-plan gate

- [x] A dedicated draft-only plan exists for the week beginning 9 November 2026 with exactly two ~55-second SonicVhibez creator-education Shorts.
- [x] The plan includes exact Prompt Pack and Success Blueprint Selar URLs, scripts, first-line keyword placement, vidIQ estimate evidence, hashtags, thumbnail direction and production checklists.
- [x] Only the Wildlife Creator's Vault remains `approved`; the other two products are `candidate` records. Seller Click 47 was rechecked on all three exact Selar pages on 6 November. SonicVhibez brand authorization, compensation type and disclosure remain unresolved for the candidates.
- [x] `npm run validate:promotional-shorts` enforces the two-per-week cap, SonicVhibez-only channel, Africa/Johannesburg timezone, 50–60-second target, exact product URL, verified seller evidence, keyword evidence, disclosure hold and no publication/schedule timestamps. Exact candidate `64a049e6a87fafff0d0c56e5a8b5791102de0bdf` passed this validator; the same step is pending on `eeaef86f76a46229a5994133c6a11b87e8c16164` at the time of this checkpoint.
- [x] The plan is draft preparation only. No publication date, YouTube queue item, Metricool post, upload or schedule was created.
- [ ] Do not promote until SonicVhibez brand authorization, affiliate/paid/no-compensation status and exact disclosure are owner-approved, final rights-cleared media and thumbnail exist, human review passes, and a separate SonicVhibez YouTube-only Metricool destination is verifiable.
- [ ] Do not schedule until complete YouTube public/private/unlisted history and the exact destination schedule are inspected and each proposed publication gap is explicitly at least 72 full hours in Africa/Johannesburg.

## Current external exception

Metricool brand `7545638` is still labelled Nature Frontiers and mixes its Facebook/Instagram/TikTok/Pinterest identities with the SonicVibes `@sonicvhibez` YouTube channel ID. Seven future Nature Frontiers posts were returned; all seven have `draft=false` and `autoPublish=true`, including four creator-product promotions. They were not changed because this workflow is not authorized to mutate existing scheduled posts. Treat this as an owner review item, not a passed draft-safety gate.


## 21 November 2026 — current exact-SHA release checkpoint

- [x] Updated the week of 23 November promotional Shorts keyword evidence using fresh qualitative search-intent research; no search volume or third-party SEO score was invented.
- [x] Kept exactly two `DRAFT_ONLY` Shorts for that week; `publicationEnabled=false`, `schedulingEnabled=false`, and no publication timestamps exist in the plan.
- [x] Exact SHA `61d116ede6c4abc9977078e88864d8571cdadccb`: automation/security passed 1,043 Node tests / 181 files, 87 Python tests, zero skips, npm audit 0 vulnerabilities, syntax/compilation, promotional Shorts validator, schedule/queue and campaign validation ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44884481167)).
- [x] Lockfile/clean-install workflow passed with 1,043 Node tests, schedule/campaign validation and syntax ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44884481144)); no lockfile commit was required.
- [x] Deployment recovery smoke passed 2/2 tests ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44884481161)); Cloudflare runner-bridge safety passed 4/4 tests ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44884481195)).
- [ ] No browser E2E on current SHA; latest 41/41 browser result is historical on `668a8779f8a2894f99ed935d0c8bf13f2f215e64`. DASH-001 remains NOT_TESTED.
- [ ] API-001 remains BLOCKED: 42/48 local routes PASS and 48/48 auth-negative checks PASS, but six provider/production routes remain BLOCKED.
- [ ] Production readiness remains HOLD with 19 blockers on parent SHA `764e2c74e0d7331e2d914498fc581ec034366c86` ([run](https://github.com/clickerrish-art/YT-AUTO-VISE/actions/runs/44883587818)); no current-head readiness pass is claimed.
- [ ] Metricool exposes only the Nature Frontiers SA brand, cross-mapped to the verified SonicVibes/@sonicvhibez YouTube ID; no separate SonicVhibez destination is available. Scheduled-post query returned zero items, but unscheduled draft flags and published history remain uninspectable.
- [ ] Last verified public Short was published 22 October 2026 at 17:05:56 SAST; 713.1 hours had elapsed by the 21 November check, but post-18-Nov owner attempt attestation and current destination schedule are missing. The 72-hour spacing gate remains UNVERIFIED; do not schedule.
- [ ] Refresh Click 47 seller evidence before its 14-day limit on 23 November 2026 at 09:49 SAST. Prompt Pack and Success Blueprint viewer-facing disclosures remain unapproved/unverified.
- [ ] Genuine media/rights, manifests, final MP4/thumbnail, human playback/compliance approval, current OAuth scope, upload-attempt reconciliation, private one-shot authorization, separate destination verification, full DASH-001 browser acceptance, production deployment/rollback and GIT-002 semantic review remain open.
- [x] No upload, publication, live schedule, account reconnection, existing-post mutation, paid spend or auto-publishing change occurred.
