<?php

namespace App\Services;

use App\Models\Booking;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class BookingService
{
    /**
     * Create a new booking
     */
    public function create(array $data): Booking
    {
        return Booking::create([
            ...$data,
            'start_date' => Carbon::parse($data['start_date'])->format('Y-m-d H:i:s'),
            'status' => $data['status'] ?? 'pending',
        ]);
    }

    /**
     * Update existing booking
     */
   public function update(Booking $booking, array $data): Booking
{
    if (isset($data['start_date'])) {
        $data['start_date'] = Carbon::parse($data['start_date'])->format('Y-m-d H:i:s');
    }

    // if (isset($data['end_date'])) {
    //     $data['end_date'] = Carbon::parse($data['end_date'])->format('Y-m-d H:i:s');
    // }

    $booking->update($data);

    return $booking;
}

    /**
     * Cancel a booking (soft delete)
     */
    public function cancelBooking(Booking $booking): bool
    {
        return $booking->delete();
    }

    /**
     * Fetch analytics data from secondary DB
     */
    public function getBookingAnalytics()
    {
        return DB::connection('analytics') // secondary DB
            ->table('booking_log')
            ->select('action', DB::raw('count(*) as total'))
            ->groupBy('action')
            ->get();
    }
}
