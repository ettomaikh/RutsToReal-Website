# Ruts to Real — Firestore Security Specification

## 1. Data Invariants
1. Published articles (`status == 'published'`) are readable by the public; draft articles (`status == 'draft'`) are readable and listable only by verified administrators.
2. Only verified administrators (`isAdmin()`) may create, update, or delete articles, and every write must satisfy `isValidArticle()` with strict key allowlists and server timestamps.
3. Public visitors may create contact inquiries (`inquiries/{inquiryId}`) only with `status == 'new'`, `privacyAccepted == true`, valid inquiry type, bounded lengths, and `createdAt == request.time`.
4. Contact inquiries contain PII (`fullName`, `email`, `message`) and are strictly unreadable (`get`, `list`) and unmodifiable by non-admins.
5. `admins/{uid}` cannot be self-created or modified by clients.

## 2. The Dirty Dozen Adversarial Payloads
1. Unauthenticated visitor attempts to list draft articles (`articles` without `status == 'published'`). -> `PERMISSION_DENIED`
2. Unauthenticated or non-admin signed-in user attempts to create or update an article. -> `PERMISSION_DENIED`
3. Signed-in user with unverified email matching admin email attempts admin write. -> `PERMISSION_DENIED`
4. Admin attempts to create an article with an extra ghost field (`isVerified: true`). -> `PERMISSION_DENIED`
5. Admin attempts to write an oversized `content` string (> 25,000 chars) or invalid `slug`. -> `PERMISSION_DENIED`
6. Admin attempts to mutate immutable `createdAt` or `authorUid` on article update. -> `PERMISSION_DENIED`
7. Visitor attempts to read or list `/inquiries` (PII exfiltration). -> `PERMISSION_DENIED`
8. Visitor submits an inquiry with `privacyAccepted: false`. -> `PERMISSION_DENIED`
9. Visitor submits an inquiry with `status: 'responded'` or ghost field `adminNotes: 'hacked'`. -> `PERMISSION_DENIED`
10. Visitor submits an inquiry with forged `createdAt` timestamp instead of `request.time`. -> `PERMISSION_DENIED`
11. Visitor submits an inquiry with a 1.5KB junk document ID (`!isValidId(inquiryId)`). -> `PERMISSION_DENIED`
12. Signed-in non-admin attempts to write themselves into `/admins/{uid}`. -> `PERMISSION_DENIED`
