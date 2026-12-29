# Phase 02B — Verified personal accounts (database deployed; public signup not enabled)

The current site keeps local profile and backup data working. Public account buttons remain disabled
until all production acceptance criteria pass. Never store credentials or service-role credentials
in GitHub Pages. Supabase Auth handles password hashing and email verification.

## Database
- A private row per verified account; PostgreSQL RLS isolates each account, with no anonymous access.
- Profile snapshot uses the existing backup contract. The server constrains the envelope and size;
  the front end must validate individual values using the catalog and the backup validator.
- Revision and timestamp belong to the database. Client updates must use a revision match to detect
  multi-device conflicts; if no rows are returned, fetch newer data and let the user resolve the conflict.
- Sign-out clears account-specific in-memory and cached state without silently overwriting guest state.
- Never sync reviews or photos until their privacy, upload, moderation and deletion flows exist.

## Production activation gate
1. Create the selected free project; verify health and inspect the existing tables.
2. Apply SQL migration. Validate with rolled-back synthetic-user integration tests for anonymous,
   unconfirmed users, verified users, cross-user access, invalid snapshots, revision and deletion.
3. Configure HTTPS site and allowed auth redirect URLs for https://the3in1kitchen.com/;
   choose a restrictive allowlist, no broad wildcard.
4. Configure production SMTP in Supabase (e.g. Resend). Verify sender domain and DNS requirements.
   Development SMTP is not a public signup service. Do not commit SMTP credentials.
5. Integrate a pinned supported Supabase client. Enforce the authentication/sync gate. Verify
   sign-up, public inbox delivery, confirmation link, password sign-in/reset, sign-out, deletion,
   persisted favorites and plans on a second device, and offline/error behavior.
6. Run security advisors, app regression checks and actual live browser/email flow tests before enabling.
7. Deploy only tested changes, with distinct staged status for dependencies which are not configured.

## Completed 2026-12-28

- Free Frankfurt Supabase project created; ACTIVE_HEALTHY.
- Migration `create_verified_kitchen_profiles` applied successfully.
- 12 SQL integration scenarios passed; zero synthetic users and zero profile rows remained after rollback.
- Supabase security and performance advisors returned no findings.
- Browser authentication, public SMTP and cloud sync remain disabled pending the production acceptance gate.

These tests validate the database access rules and snapshot envelope, not end-to-end login or email delivery.

## 29.12.2026 güncelleme
Frankfurt projesinde özel Resend SMTP bağlandı ve gönderici alt alan adı doğrulandı. İzinli test daveti gerçek posta kutusuna Delivered olarak teslim edildi; doğrulama ve ilk Auth oturumu veritabanında onaylandı. Parola giriş/sıfırlama ve site içi senkronizasyon henüz etkinleştirilmedi. Sosyal kulüp kimliği ayrı ve açık takma ad tablosunda planlandı; auth e-posta adresi genel akışa çıkmaz.
