# Lab 09 – Database Constraint Testing

## Objective
To verify that PostgreSQL database constraints prevent invalid and duplicate records.

## Database Constraints Tested

### 1. Positive Capacity Constraint
The `slots` table uses a CHECK constraint to ensure that capacity must be greater than zero.

**Test:** Inserted a slot with capacity 0.

**Result:** Rejected successfully.

### 2. Unique Day Constraint
The `slots` table uses a UNIQUE constraint on the day column.

**Test:** Attempted to insert another Monday slot.

**Result:** Duplicate day rejected successfully.

### 3. Unique Student Booking Constraint
The `bookings` table uses a composite UNIQUE constraint on `slot_id` and `student`.

**Test:** Attempted to book the same student twice in the same slot.

**Result:** Duplicate booking rejected successfully.

### 4. Foreign Key Constraint
The `bookings` table uses a foreign key referencing the `slots` table.

**Test:** Attempted to create a booking for a nonexistent slot ID (9999).

**Result:** Invalid reference rejected successfully.

## Conclusion
All four database constraint tests passed. The database successfully rejected invalid capacity values, duplicate office-hour days, duplicate student bookings, and bookings referencing nonexistent slots.

The tests confirmed that database-level constraints maintain data integrity.
## Task 4 – Booking Transactions and Rollback

### Objective
To ensure that booking operations are performed safely using database transactions.

### Successful Transaction
A booking was inserted for `Transaction Student` in slot 1.

**Result:** Transaction completed successfully.

### Failed Transaction
A second transaction attempted to insert the same student twice into slot 2.

**Result:** The database rejected the duplicate booking, and the transaction was rolled back.

### Rollback Verification
A SELECT query was executed to check whether `Rollback Student` remained in the bookings table.

**Result:** No partial booking remained.

### Conclusion
Transactions ensure database consistency. If an operation fails, all changes within that transaction are rolled back, preventing incomplete or inconsistent records.
## Task 5 – Query Performance and Indexing

### Objective
To compare database query performance before and after creating an index using EXPLAIN ANALYZE.

### Test Setup
- Inserted 5,000 sample feedback records.
- Tested a SELECT query filtering records by student name.
- Created an index named `feedback_name_idx` on the `feedback.name` column.

### Results Before Indexing
- Query plan: Sequential Scan.
- Execution time: 7.647 ms.
- Rows removed by filter: 4,999.
- The database scanned the feedback records to find the requested result.

### Results After Indexing
- Query plan: Index Scan.
- Execution time: 0.328 ms.
- Index used: `feedback_name_idx`.
- The database used the index to locate the requested record.

### Performance Comparison

The query execution time decreased from 7.647 ms to 0.328 ms.

This represents approximately 95.7% lower execution time, or a 23.3-times speedup in this test.

### Conclusion
Creating an index on the feedback name column significantly improved the measured query performance. EXPLAIN ANALYZE confirmed that PostgreSQL changed from a Sequential Scan to an Index Scan.
