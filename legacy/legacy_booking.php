<?php
/**
 * Refactored Booking System
 *
 * Backward-compatible with legacy_booking.php:
 * - Input:  id (GET), site_id (GET)
 * - Output: JSON { booking: ..., customer: ... }
 */

declare(strict_types=1);

header('Content-Type: application/json');

include_once 'config.php';

$booking = null;
$customer = null;

// Basic input validation with sane defaults
$booking_id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
$site_id    = isset($_GET['site_id']) ? (int) $_GET['site_id'] : 1;

// If booking_id is invalid, just return nulls (backward compatible behavior)
if ($booking_id <= 0) {
    echo json_encode([
        'booking'  => null,
        'customer' => null,
    ]);
    exit;
}

try {
    global $MAIN_DB_CONFIG;

    // Main DB connection
    $con = createDbConnection($MAIN_DB_CONFIG);

    // Get booking from main database using prepared statement
    $stmt = mysqli_prepare($con, 'SELECT id, email, booking_date, status, created_at, updated_at FROM bookings WHERE id = ?');
    if (!$stmt) {
        throw new Exception('Failed to prepare booking query');
    }

    mysqli_stmt_bind_param($stmt, 'i', $booking_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $booking = mysqli_fetch_assoc($result) ?: null;
    mysqli_stmt_close($stmt);

    if ($booking) {
        // Get site-specific DB config
        $db_config = getSiteDbConfig($site_id);

        if ($db_config) {
            // Connect to site database
            $con2 = createDbConnection($db_config);

            // Get customer details from site database using prepared statement
            $stmt2 = mysqli_prepare($con2, 'SELECT * FROM customers WHERE email = ?');
            if ($stmt2) {
                mysqli_stmt_bind_param($stmt2, 's', $booking['email']);
                mysqli_stmt_execute($stmt2);
                $result2  = mysqli_stmt_get_result($stmt2);
                $customer = mysqli_fetch_assoc($result2) ?: null;
                mysqli_stmt_close($stmt2);
            }

            mysqli_close($con2);
        }

        // Update booking status in main database using prepared statement
        $new_status = 'confirmed';
        $stmt3 = mysqli_prepare($con, 'UPDATE bookings SET status = ?, updated_at = NOW() WHERE id = ?');
        if ($stmt3) {
            mysqli_stmt_bind_param($stmt3, 'si', $new_status, $booking_id);
            mysqli_stmt_execute($stmt3);
            mysqli_stmt_close($stmt3);

            // Keep in-memory booking status consistent with DB
            $booking['status'] = $new_status;
        }
    }

    mysqli_close($con);
} catch (Throwable $e) {
    // For production, log the error instead of exposing it
    // error_log($e->getMessage());
    // Keep backward-compatible output shape (no error field added)
}

// Final JSON response
echo json_encode([
    'booking'  => $booking,
    'customer' => $customer,
]);