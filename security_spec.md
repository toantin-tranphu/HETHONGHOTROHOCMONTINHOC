# Security Specification (Phase 0)

## 1. Data Invariants
1. **Strict Submission Schema**: Every document in `/submissions/{submissionId}` must contain the exact 22 allowed keys (`hasAll` + `hasOnly`), match `id == submissionId`, and conform to field types and size limits (`student_name <= 120`, `essay_answer <= 5000`, etc.).
2. **Identity Integrity**: When signed in, `uid` in `/submissions/{submissionId}` must equal `request.auth.uid`; when submitted by an unauthenticated student in class, `uid` must be `""` (empty string) so no client can spoof another user's `uid`.
3. **PII & Score Protection**: Unauthenticated users and other students cannot `get`, `list`, `update`, or `delete` `/submissions/{submissionId}`. Only verified teacher administrators (`isAdmin()`, requiring `request.auth.token.email_verified == true` for the school teacher email or membership in `/admins/{uid}`) or the owning authenticated submitter (`resource.data.uid == request.auth.uid`) may read submissions.
4. **Immutability & Temporal Integrity**: `createdAt` must equal `request.time`, and submitted exam records cannot be updated (`allow update: if false`).
5. **Admin Isolation**: Only existing verified admins can add or remove `/admins/{userId}` entries; no user can self-promote to admin.

## 2. The "Dirty Dozen" Attack Payloads (Expected: PERMISSION_DENIED)
1. **Shadow Field Injection**: Creating `/submissions/sub-1` with an extra field `"isAdmin": true` -> rejected by `keys().hasOnly(...)`.
2. **Identity Spoofing on Create**: Unauthenticated user creating `/submissions/sub-2` with `"uid": "teacher-uid"` -> rejected by `(isSignedIn() ? data.uid == request.auth.uid : data.uid == '')`.
3. **Cross-User UID Spoofing**: Authenticated student `uidA` creating `/submissions/sub-3` with `"uid": "uidB"` -> rejected by `data.uid == request.auth.uid`.
4. **ID Poisoning**: Creating `/submissions/../../../etc/passwd` or a 500-char document ID -> rejected by `isValidId(submissionId)`.
5. **ID Mismatch**: Creating `/submissions/sub-4` with `"id": "sub-999"` -> rejected by `incoming().id == submissionId`.
6. **Client Timestamp Forgery**: Creating `/submissions/sub-5` with a backdated `createdAt` timestamp instead of `request.time` -> rejected by `data.createdAt == request.time`.
7. **Denial-of-Wallet Oversized Essay**: Creating `/submissions/sub-6` with a 50,000-character `essay_answer` -> rejected by `data.essay_answer.size() <= 5000`.
8. **Array Type Poisoning**: Creating `/submissions/sub-7` with `multiple_answers: ["evil", 999]` -> rejected by `data.multiple_answers.hasOnly([-1, 0, 1, 2, 3])`.
9. **Blanket List Scraping**: Unauthenticated or non-admin student calling `getDocs(collection(db, "submissions"))` without `where("uid", "==", auth.uid)` -> rejected by `allow list: if isAdmin() || (isSignedIn() && existing().uid == request.auth.uid)`.
10. **Score Tampering via Update**: Student attempting `updateDoc` on `/submissions/sub-1` to change `score` to `10` -> rejected by `allow update: if false`.
11. **Unverified Admin Email Spoof**: User with `email == "toantin@tranphudlk.edu.vn"` and `email_verified == false` reading `/submissions` -> rejected by `request.auth.token.email_verified == true`.
12. **Self-Assigned Admin Escalation**: Student writing to `/admins/{theirUid}` with `{ email: "...", role: "admin" }` -> rejected by `allow create: if isAdmin() ...`.
