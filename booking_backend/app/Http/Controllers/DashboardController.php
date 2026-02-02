<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Tenant;
use App\Models\Booking;
use Illuminate\Http\JsonResponse;
use Carbon\Carbon;

class DashboardController extends Controller
{
    //

    public function tenants(): JsonResponse
    {
        // Assuming you have a model named Option with 'id' and 'name' columns
        $options = Tenant::all(['id', 'name']); // Fetching only id and name columns

        // Return data as JSON
        return response()->json([
            'options' => $options
        ]);
    }

    public function overview(): JsonResponse
    {
        $totalBookings = Booking::withTrashed()->count();
        $activeBookings = Booking::where('status', 'active')->count();
        $cancelledBookings = Booking::where('status', 'cancelled')->count();
        $pendingBookings = Booking::where('status', 'pending')->count();

        return response()->json([
            'total_bookings'    => $totalBookings,
            'active_bookings'   => $activeBookings,
            'cancelled_bookings'=> $cancelledBookings,
            'pending_bookings'     => $pendingBookings,
        ]);
    }
    public function recentBookings(): JsonResponse
    {

        // $recent = Booking::with(['tenant' => function ($query) {
        //                 $query->select('id', 'name'); // Select specific columns from the tenant relation
        //             }])
        //             ->select('id', 'reference_number', 'status', 'total_price')  // Select columns from the Booking model
        //             ->latest()         // Order by the latest posts
        //             ->take(4)          // Limit to the latest 4 posts
        //             ->get();           // Retrieve the posts

        $recent = Booking::with('tenant')  // Eager load the 'comments' relation
                     ->latest()         // Order by the latest posts
                     ->take(4)          // Limit to the latest 4 posts
                     ->get();           // Retrieve the posts
        
        return response()->json($recent); // Return the posts as a JSON response
    }

    public function getMonthlyBooking(): JsonResponse
    {
        $sixMonthsAgo = Carbon::now()->subMonths(6)->startOfMonth();
        // Query bookings and group them by month
        $bookings = Booking::selectRaw('MONTH(created_at) as month, SUM(total_price) as total_amount')
            ->where('created_at', '>=', $sixMonthsAgo)
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        // Prepare chart labels and data
        $chartLabels = [];
        $chartData = [];

        // Generate the month labels for the last 6 months
        for ($i = 0; $i < 6; $i++) {
            $chartLabels[] = Carbon::now()->subMonths(5 - $i)->format('M'); // Last 6 months (e.g., Jan, Feb, ...)
        }

        // Initialize the data for each month with 0
        $chartData = array_fill(0, 6, 0);

        // Map the data from the query to the correct month
        foreach ($bookings as $booking) {
            // Find the index for the month (0 = 6 months ago, 5 = current month)
            $monthIndex = 5 - (Carbon::now()->month - $booking->month);

            // Assign the total amount to the corresponding month
            $chartData[$monthIndex] = $booking->total_amount;
        }

        // Return the data as JSON
        return response()->json([
            'labels' => $chartLabels,
            'data' => $chartData,
        ]);

    }
}
