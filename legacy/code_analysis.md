# Code Analysis

## 1. Security vulnerabilities

- **SQL injection in booking query**
  - **Issue:** Direct concatenation of `$_GET['id']` into SQL.
  - **Why problematic:** Allows attackers to manipulate queries and access/modify data.
  - **Fix:** Use prepared statements with bound parameters and cast `id` to integer.

- **SQL injection in customer query**
  - **Issue:** Email interpolated directly into SQL string.
  - **Why problematic:** Same injection risk as above.
  - **Fix:** Use prepared statements and bind the email parameter.

- **Lack of input validation**
  - **Issue:** `id` and `site_id` are not validated.
  - **Why problematic:** Unexpected types/values can cause logic errors or be used in attacks.
  - **Fix:** Cast to integers and enforce minimum valid values.

## 2. Code quality issues

- **Global DB connection**
  - **Issue:** `$con` is created in `config.php` and used globally.
  - **Why problematic:** Hard to test, tightly coupled, unclear lifecycle.
  - **Fix:** Introduced `createDbConnection()` and explicit connection creation.

- **Mixed responsibilities**
  - **Issue:** Business logic, DB access, and HTTP response in one script.
  - **Why problematic:** Hard to maintain and extend.
  - **Fix:** While keeping a single file for compatibility, logic is now clearly segmented and reusable helpers are in `config.php`.

## 3. Performance problems

- **`SELECT *` usage**
  - **Issue:** Fetches all columns unnecessarily.
  - **Why problematic:** Wastes bandwidth and memory, especially as schema grows.
  - **Fix:** Explicitly select required columns in the booking query.

- **Unnecessary work on invalid IDs**
  - **Issue:** Code could proceed even when `id` is invalid.
  - **Why problematic:** Wastes DB resources.
  - **Fix:** Early return when `booking_id <= 0`.

## 4. Best practice violations

- **No prepared statements**
  - **Issue:** All queries are string-concatenated.
  - **Why problematic:** Security and maintainability issues.
  - **Fix:** All dynamic queries converted to prepared statements.

- **Inconsistent error handling**
  - **Issue:** `die()` in config, silent failures elsewhere.
  - **Why problematic:** Unpredictable behavior and poor observability.
  - **Fix:** Use exceptions in config and catch them in `legacy_booking.php`, with logging hook.

## 5. Backward compatibility

- **Input interface:** Still uses `id` and `site_id` from `$_GET`.
- **Output format:** Still returns JSON with `booking` and `customer` keys.
- **Behavior:** When booking not found, returns `booking: null`, `customer: null` as before.