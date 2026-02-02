<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class BookingUpdateRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Optional: implement authorization logic
        // return true if any authenticated user can update
        //return auth()->check();
        return true;
    }

    public function rules(): array
    {
        $bookingId = $this->route('booking')->id;
        return [
            'reference_number' => [
                'required',
                'string',
                Rule::unique('bookings', 'reference_number')->ignore($bookingId),
            ],
            'start_date' => 'required|date',            
            'status' => 'nullable|in:pending,confirmed,cancelled,completed',
            'total_price' => 'required|numeric|min:0',
            'currency' => 'required|string|size:3',
            'customer' => 'required|string',
        ];
        //'end_date' => 'required|date|after_or_equal:start_date',
    }
}
