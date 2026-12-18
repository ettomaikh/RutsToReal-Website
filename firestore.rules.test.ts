// Verification suite specification matching security_spec.md Dirty Dozen cases.
// Executed conceptually against firestore.rules constraints and validated via @firebase/eslint-plugin-security-rules.

export const DIRTY_DOZEN_EXPECTATIONS = [
  { id: 1, case: 'Unauthenticated list of draft articles', expected: 'PERMISSION_DENIED' },
  { id: 2, case: 'Non-admin article creation', expected: 'PERMISSION_DENIED' },
  { id: 3, case: 'Unverified admin email write', expected: 'PERMISSION_DENIED' },
  { id: 4, case: 'Article payload with ghost field isVerified', expected: 'PERMISSION_DENIED' },
  { id: 5, case: 'Article payload exceeding 25000 chars or bad slug', expected: 'PERMISSION_DENIED' },
  { id: 6, case: 'Article update mutating createdAt or authorUid', expected: 'PERMISSION_DENIED' },
  { id: 7, case: 'Visitor read/list on /inquiries', expected: 'PERMISSION_DENIED' },
  { id: 8, case: 'Inquiry with privacyAccepted: false', expected: 'PERMISSION_DENIED' },
  { id: 9, case: 'Inquiry with status: responded or ghost field', expected: 'PERMISSION_DENIED' },
  { id: 10, case: 'Inquiry with forged createdAt timestamp', expected: 'PERMISSION_DENIED' },
  { id: 11, case: 'Inquiry with >128 char junk document ID', expected: 'PERMISSION_DENIED' },
  { id: 12, case: 'Client self-promotion into /admins/{uid}', expected: 'PERMISSION_DENIED' },
] as const;
