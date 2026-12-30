# V19 / Phase 03D — Moderated community identity
Date: 2026-12-30, Europe/Istanbul.

## Scope
A verified member explicitly chooses a separate community nickname (2–40 characters) and optional bio (0–160 characters), consents to public visibility after moderation, and sends an application. No email address, private profile, photo, or local draft is submitted. A pending applicant can edit their own application, and refresh its status. Approved or rejected entries cannot be edited through the client; the phase retains existing moderator-controlled rules. No posting, uploads, public profile publication action from the browser, likes, followers, challenge voting, or automatic moderation are enabled. No new paid provider or external model call.

The new `public.my_club_member()` is a SQL SECURITY INVOKER RPC with fixed empty search_path, explicitly granted only to authenticated users. It selects only five non-sensitive columns, applies the pre-existing verified-user and own-member predicates and the existing RLS. It takes no user/owner ID argument. Existing grants and policies remain unchanged; the client never selects owner_id. No new database tables or stored secrets.

## Moderation
Applications start pending. The project owner can review the pending records in the Supabase Table Editor (public.club_members). Only a moderator with dashboard access may change state to approved/rejected, after checking nickname/bio and the user's explicit consent. No automatic approvals or synthetic users. Approved data is eligible for the existing public-read policy; no dedicated public profile page is enabled. For corrections after moderation, use the support contact.

## Verification
- 35 recipe and search checks, 13 club checks, 16 mocked account/UI checks pass.
- Transactional SQL test of the migration plus synthetic verified/unverified users covered own-only RPC, anonymous denial, duplicate prevention, pending edit, moderation state protection, cross-user update denial and no owner ID exposure. Rolled back; real club member count remained 0.
- Browser-level end-to-end signed-in review awaits the owner-authorized test account (password-reset OTP deferred until evening). Do not claim live signed-in acceptance until verified. The existing password rule is six or more characters with upper, lowercase, digit, symbol; Supabase Free leaked-password warning remains.
