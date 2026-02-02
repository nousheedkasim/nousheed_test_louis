<?php

namespace App\Observers;

use App\Models\Booking;
use App\Models\BookingLog;
use Illuminate\Support\Facades\Auth;

class BookingObserver
{
    public function created(Booking $booking)
    {
        $this->log($booking, 'created', null, $booking);
    }

    public function updated(Booking $booking)
    {
        $this->log(
            $booking,
            'updated',
            $booking->getOriginal(),
            $booking->getChanges()
        );
    }

    public function deleted(Booking $booking)
    {
        $this->log($booking, 'cancelled', $booking, null);
    }

    protected function log($booking, $action, $old, $new)
    {
        BookingLog::create([
            'tenant_id'   => $booking->tenant_id,
            'booking_id'  => $booking->id,
            'action'      => $action,
            'old_status'  => $old['status'] ?? null,
            'new_status'  => $new['status'] ?? null,
            'performed_by' => Auth::id(),
            'ip_address'  => request()->ip(),
            'user_agent'  => request()->userAgent(),
            'performed_at'=> now(),
            'old_value'   => $old,
            'new_value'   => $new,
        ]);
    }
}
