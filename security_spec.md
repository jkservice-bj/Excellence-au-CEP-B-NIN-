# Security Specification & Test-Driven Development (TDD) for Excellence au CEP Bénin

## 1. Data Invariants
1. **User Identity Isolation**: A pupil can only read, create, and update their own user profile document at `/users/{userId}` where `request.auth.uid == userId`.
2. **Progress Data Isolation**: A pupil can only read, create, and update their own progress data at `/user_data/{userId}` where `request.auth.uid == userId`.
3. **No Cross-User Access**: It is mathematically impossible for pupil A (`uid_A`) to view, modify, list, or overwrite the scores, bookmarks, or profile of pupil B (`uid_B`).
4. **No Blanket Reads**: Listing all users or all user data is strictly forbidden (no enumeration).
5. **ID & Payload Sanitization**: User IDs must adhere to standard alphanumeric constraints (`^[a-zA-Z0-9_\\-]+$` max 128 chars).

## 2. The Dirty Dozen Payloads (Designed to be Rejected)
1. **Payload 1 (Identity Spoofing in /users)**: Unauthenticated write to `/users/student123`.
2. **Payload 2 (Cross-User Read in /users)**: User `student_A` attempting to read `/users/student_B`.
3. **Payload 3 (Cross-User Write in /users)**: User `student_A` attempting to overwrite `/users/student_B`.
4. **Payload 4 (Ghost Fields Injection in /users)**: Writing to `/users/student123` with unauthorized admin flag `{ role: "admin", isAdmin: true }`.
5. **Payload 5 (Oversized ID in /users)**: Attempting to create a document with an ID longer than 128 characters.
6. **Payload 6 (Global Collection Scraping)**: Running an open `getDocs(collection(db, "users"))` query to scrape all student emails.
7. **Payload 7 (Unauthenticated Progress Read)**: Unauthenticated read from `/user_data/student123`.
8. **Payload 8 (Cross-User Progress Overwrite)**: User `student_A` attempting to overwrite scores in `/user_data/student_B`.
9. **Payload 9 (Cross-User Progress Read)**: User `student_A` attempting to read `/user_data/student_B`.
10. **Payload 10 (Global Progress Scraping)**: Querying `collection(db, "user_data")` to view all pupils' scores.
11. **Payload 11 (Oversized Payload / Denial of Wallet)**: Injecting 2MB of junk text into `bookmarks` or `name`.
12. **Payload 12 (Unknown Path Intrusion)**: Attempting to read or write to arbitrary paths like `/admins/hacker` or `/system/config`.

All 12 attacks are blocked by the strict default-deny and owner-bound rules.
