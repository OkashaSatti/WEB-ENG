
# Web Engineering – Lab 08
# API Design and JSON APIs

## 1. Introduction

In Lab 08, the existing Next.js feedback application was extended with a JSON API.

The API exposes the feedback collection through:

`/api/feedback`

The API uses GET to retrieve feedback and POST to create new feedback.

The existing Lab 7 feedback page and Server Action are preserved.

## 2. Feedback Resource

Each feedback item contains three fields:

- id: Unique numeric identifier.
- name: Name of the person submitting feedback.
- message: Feedback message.

Example:

```json
{
  "id": 123,
  "name": "Ava",
  "message": "Helpful session"
}
```

The API does not expose filesystem paths or internal idempotency information.

## 3. HTTP Methods

### GET

GET retrieves feedback records without modifying stored data.

Endpoint:

`GET /api/feedback`

### POST

POST creates a new feedback item in the collection.

Endpoint:

`POST /api/feedback`

POST is used because a new member is being created inside the feedback collection. GET must not change data because it is intended for safe retrieval.

## 4. HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Successful retrieval or idempotent replay |
| 201 | Feedback successfully created |
| 400 | Malformed JSON, invalid query or invalid idempotency key |
| 409 | Idempotency key reused with different input |
| 422 | Valid JSON but invalid feedback fields |

## 5. Error Response Format

All API errors use a consistent JSON structure.

Example:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Name is required."
  }
}
```

Stack traces and internal filesystem information are not returned.

## 6. Offset Pagination

Offset pagination uses two query parameters:

- limit: Maximum number of records.
- offset: Number of records to skip.

Example:

`GET /api/feedback?limit=2&offset=0`

The default limit is 10 and the default offset is 0.

The maximum permitted limit is 50.

Results are sorted newest first.

Response format:

```json
{
  "data": [],
  "page": {
    "limit": 2,
    "offset": 0,
    "hasMore": false
  }
}
```

## 7. Cursor Pagination

Cursor pagination uses:

- limit: Maximum number of records.
- after: ID of the previous cursor.

Example:

`GET /api/feedback?limit=2&after=123`

Only records with IDs greater than the cursor are returned.

Results are sorted by ID in ascending order.

The response includes:

- hasMore: Indicates whether another page exists.
- nextCursor: ID to use for the next request.

Offset and after cannot be used together.

## 8. Offset vs Cursor Pagination

### Offset Pagination

Offset pagination skips a specified number of records.

Advantages:
- Simple to implement.
- Allows direct access to numbered pages.

Disadvantages:
- New records inserted between requests can shift page positions.
- Records can be repeated or skipped when navigating pages.

### Cursor Pagination

Cursor pagination uses the ID of the last returned record.

Advantages:
- Provides stable forward navigation for this lab.
- New records with larger IDs do not shift the existing cursor boundary.

Disadvantages:
- Does not provide convenient direct access to arbitrary page numbers.
- Requires a valid cursor ID.

### Comparison

If a new feedback record is inserted between page requests, offset pagination can return shifted results because the positions change.

Cursor pagination continues from the previous ID and does not repeat older records because it selects IDs greater than the cursor.

## 9. POST Validation

The POST endpoint validates:

- Name must be a non-empty string.
- Name must not exceed 80 characters.
- Message must be a non-empty string.
- Message must not exceed 1000 characters.
- Both values are trimmed.
- A valid Idempotency-Key header is required.

Malformed JSON returns 400.

Invalid feedback fields return 422.

## 10. Idempotency

The API uses the Idempotency-Key request header.

For a new key:
- A feedback item is created.
- The response status is 201 Created.
- The created item is returned.

For the same key and same normalized input:
- The original feedback item is returned.
- No duplicate is inserted.
- The response status is 200 OK.
- The response contains `Idempotency-Replayed: true`.

For the same key with different input:
- The request is rejected.
- The response status is 409 Conflict.

## 11. Storage Implementation

The existing `data/feedback.json` file is reused.

The existing Lab 7 `getFeedback()` and `saveFeedback()` functions are retained.

This allows feedback submitted through the Lab 7 Server Action and the new API to use the same collection.

The storage helper serializes writes within one Node.js process and uses a temporary file followed by rename.

## 12. Idempotency Storage Limitation

The idempotency store uses a process-local JavaScript Map.

Its limitations include:

- Data is lost when the server restarts.
- Different application instances have separate Maps.
- It does not provide distributed coordination.

For production use, a persistent database table with a unique constraint on the idempotency key and a transaction would be needed.

Safe concurrent requests across multiple instances would require shared storage and atomic operations.

## 13. API Testing and Evidence

Record the actual results after running the tests.

| Test | Expected Status | Observed Status |
|---|---|---|
| GET all feedback | 200 | Pending |
| GET offset pagination | 200 | Pending |
| GET cursor pagination | 200 | Pending |
| GET invalid limit | 400 | Pending |
| POST new feedback | 201 | Pending |
| POST repeated request | 200 | Pending |
| POST reused key with different data | 409 | Pending |
| POST malformed JSON | 400 | Pending |
| POST empty name | 422 | Pending |
| POST too-long message | 422 | Pending |
| POST without key | 400 | Pending |

### Request and Response Evidence

Insert screenshots of:

1. Successful feedback creation.
2. Idempotent replay.
3. Idempotency conflict.
4. Offset pagination.
5. Cursor pagination.
6. Invalid request responses.

### Selected Headers

Record the actual response headers from terminal or browser DevTools.

- Content-Type: application/json
- Idempotency-Replayed: true (on replay only)

## 14. Validation Commands

| Command | Purpose | Outcome |
|---|---|---|
| npm run build | Production build check | Pending |
| npm run lint | ESLint check | Pending |
| curl.exe | API request testing | Pending |

## 15. Conclusion

Lab 08 extended the existing Next.js application with a JSON API.

The implementation demonstrates REST-style resource handling, GET and POST Route Handlers, request validation, offset pagination, cursor pagination, and idempotent creation.

The existing Lab 7 feedback page remains part of the application.
