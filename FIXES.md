# Fixes

## Bug 1: App does not start
- File: src/models/ServiceRequest.js
- Why it happened: A comma was missing after the `priority` field, so Node threw a SyntaxError when loading the model.
- Fix: Added the missing comma.

## Bug 2: Students can use admin routes
- File: src/middleware/auth.js
- Why it happened: `requireAdmin` used `=` instead of `===`, so it set every user's role to admin and the check always passed.
- Fix: Changed it to `===`, so students now get 403.

## Bug 3: Students can read other students' requests
- File: src/routes/requests.js
- Why it happened: `GET /api/requests/:id` had no ownership check, although PUT and DELETE did.
- Fix: Added the same `isOwnerOrAdmin` check, which returns 403.

## Bug 4: Status can skip steps
- File: src/utils/workflow.js
- Why it happened: `canTransition` accepted any later status (`next > current`), so Submitted could jump straight to Closed.
- Fix: It now requires exactly the next step (`next === current + 1`).

## Bug 5: Unresolved statistics are too high
- File: src/routes/requests.js (list of open statuses added in src/utils/workflow.js)
- Why it happened: The query only left out `Resolved`, so `Closed` requests were counted as unresolved.
- Fix: It now counts only the open statuses: Submitted, Assigned and In Progress.

## Bug 6: Password hash is sent to the client
- File: src/models/User.js
- Why it happened: Register, login and `/me` return the whole user document, which includes the hashed password.
- Fix: Added a `toJSON` transform to the schema that removes `password` from every response.

## Bug 7: Bad ids return 500 and errors expose the stack trace
- File: src/middleware/errorHandler.js
- Why it happened: Mongoose errors have no status code, so they became 500, and the handler sent `err.stack` to the client.
- Fix: Invalid ids and validation errors return 400, duplicates return 409, and only a safe message is sent.

## Warning: Duplicate schema index on email
- File: src/models/User.js
- Why it happened: The email index was declared twice, by `unique: true` and by `userSchema.index()`.
- Fix: Removed the `userSchema.index()` line. `unique: true` still creates the index.
