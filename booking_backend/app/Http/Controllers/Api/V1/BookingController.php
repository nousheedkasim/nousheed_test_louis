<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\BookingStoreRequest;
use App\Http\Requests\BookingUpdateRequest;
use App\Models\Booking;
use App\Services\BookingService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Traits\FilterAndSort;

class BookingController extends Controller
{
    
    use FilterAndSort;
    protected BookingService $service;

    public function __construct(BookingService $service)
    {
        $this->service = $service;
        $this->middleware('auth:sanctum'); // Sanctum middleware
    }

    /**
     * GET /api/v1/bookings
     */
    public function index(Request $request)
    {
        
        $query = Booking::select(
                    'id',
                    'reference_number',
                    'start_date',
                    'status',
                    'total_price',
                    'currency',
                    'customer'
                );

        // Define search rules specific to User
        $searchScopeMap = [
            'total_price'          => fn ($q, $search) => $q->where('total_price', 'like', "%{$search}%"),
            'reference_number'   => fn ($q, $search) => $q->where('reference_number', 'like', "%{$search}%"),
        ];

        // Use the reusable trait method
        $this->applyFiltersAndSort($query, $request, $searchScopeMap);

        $bookings = $query->paginate($request->get('per_page', 10));

        // Return standardized JSON
        return response()->json([
            'data' => $bookings->items(),
            'meta' => [
                'total' => $bookings->total(),
                'last_page' => $bookings->lastPage(),
                'current_page' => $bookings->currentPage(), // Add this
                'per_page'     => $bookings->perPage(),      // Add this
            ]
        ]);

    }


    /**
     * POST /api/v1/bookings
     */
    public function store(BookingStoreRequest $request): JsonResponse
    {
        try {
            // Validate request data
            $validatedData = $request->validated();
            
            
            // Attempt to create a booking
            $booking = $this->service->create($validatedData);
            
            // If successful, return success response
            return response()->json([
                'message' => 'Booking created successfully',
                'data'    => $booking,
            ], 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            // Catch validation errors and return a proper response
            return response()->json([
                'error' => 'Validation failed',
                'message' => $e->getMessage(),
                'errors' => $e->errors(), // Display specific validation errors
            ], 422);
        } catch (\Exception $e) {
            // Catch all other exceptions and log them
            \Log::error('Booking creation failed: ' . $e->getMessage());
            return response()->json([
                'error' => 'Internal Server Error',
                'message' => 'Something went wrong while creating the booking.',
            ], 500);
        }
    }


    
    /**
     * GET /api/v1/bookings/{id}
     */
    public function show(Booking $booking)
    {
        return response()->json($booking);
    }

//     public function show($id)
// {
//     $booking = Booking::withoutGlobalScopes()->find($id);
//     return response()->json($booking);
// }

    /**
     * PUT /api/v1/bookings/{id}
     */
    public function update(BookingUpdateRequest $request, Booking $booking): JsonResponse
    {
        $updatedBooking = $this->service->update($booking, $request->validated());

        return response()->json([
            'message' => 'Booking updated successfully',
            'data'    => $updatedBooking,
        ]);
    }

    /**
     * DELETE /api/v1/bookings/{id}
     */
    public function destroy(Booking $booking)
    {
        $this->service->cancelBooking($booking);
        return response()->json(['message' => 'Booking cancelled']);
    }

    /**
     * GET /api/v1/analytics/bookings
     */
    public function analytics()
    {
        $data = $this->bookingService->getBookingAnalytics();
        return response()->json($data);
    }

    
}
