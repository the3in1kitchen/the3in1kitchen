# Phase 03C — Verified private member accounts
Date: 2026-12-29, Europe/Istanbul.

## Scope
Public email/password signup, email verification via one-time code, password sign-in, password recovery by code and global sign-out after password change, local sign-out, and private verified Supabase profile sync. The 203 recipes, 40 articles, homepage search, week challenge and read-only public social feed remain intact. Guest data stays separate. Member favorites can import guest favorites explicitly. Account sessions persist in sessionStorage within the open tab, not permanent localStorage. Non-synced photos, reviews and cook-log drafts are account-separated on the device; no public upload or posting is enabled. Profile data is never uploaded before server-authorized email verification. Account deletion requests are handled by the owner through the approved contact address rather than an automated privileged admin endpoint.

## Hosted production configuration
- Email signups and confirmation enabled; anonymous authenticated sign-ins disabled.
- Confirmation and recovery email templates send only an 8-digit one-time code through the previously verified Resend SMTP sender. OTP expiry 15 minutes, minimum password length 10. Existing secure password change/secure email change enabled.
- Conservative initial rate limits: 20 emails/hour globally, 10 signup/recovery requests/5 minutes/IP, 15 verifications/5 minutes/IP; 60 seconds between messages to same user. These may constrain initial simultaneous registrations. Free plan retained.
- Official @supabase/supabase-js 2.121.0 UMD vendored from npm with MIT license, exact package-lock and checksum (SHA-256): 4ec3b7e87b1e41c3b11e62ff3a5a066bb8f35cc18a9f06ea97e03ed58952b782. npm audit returned zero vulnerabilities at time of test. Browser uses public publishable key only; never embeds service role or SMTP secret.
- CSP restricts script and other resources, referrer policy no-referrer. Service-worker v17 only caches shell navigations without query strings; does not cache authenticated data requests.

## Verification before publication
- Actual owner-authorized production test email alias: signup without auto-session, received confirmation code, OTP verification, private profile insert, revision update, stale update rejection, password login from another client, persisted favorites, anonymous profile access denied, recovery email received, password reset, previous password rejected, new password accepted, signout. No test secrets committed.
- 31 existing checks, 13 club checks, 12 mocked SDK/browser account checks passed; structural catalog audit 203 recipes and 40 articles; 12 SQL isolation tests passed, no synthetic users remained. Live test account is retained as a private test fixture; no social posts created.
- Security advisor: leaked password protection is unavailable on Free; informational RLS-without-policy for intentionally private AI quota tables, plus unused-index performance notices for the not-yet-live social feed. No change to those tables. See https://supabase.com/docs/guides/auth/password-security for leaked-password plan availability.
- Local headless browser unavailable (official Chromium download failed); live frontend smoke test required after deployment. Actual Auth + Data API operations tested independently, no claim of full mobile device or offline testing.

## Deferred
Self-service account deletion, public posting, follower/like/recook/rosette interactions, additional languages. Offline changes are not guaranteed to persist when the tab closes; the UI warns of unsaved edits and supports export. Do not enable social writes without moderation and storage testing.
