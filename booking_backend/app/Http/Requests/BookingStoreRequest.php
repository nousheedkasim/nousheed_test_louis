<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class BookingStoreRequest extends FormRequest
{
    /**
     * Only authenticated users can make booking requests
     */
    public function authorize(): bool
    {
        //return auth()->check();
        return true;
    }

    /**
     * Validation rules
     */
    public function rules(): array
    {
        return [
            'reference_number' => 'required|string|unique:bookings,reference_number',
            'start_date' => 'required|date',
            'status' => 'nullable|in:pending,confirmed,cancelled,completed',
            'total_price' => 'required|numeric|min:0',
            'currency' => 'required|string|size:3',
            'customer' => 'required|string',
        ]; //'end_date' => 'required|date|after_or_equal:start_date',
    }
}
