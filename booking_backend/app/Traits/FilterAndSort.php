<?php
namespace App\Traits;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

trait FilterAndSort
{
    public function applyFiltersAndSort(Builder $query, Request $request, array $searchScopeMap = [])
    {
        if ($request->filled('search')) {
        $search = $request->search;
        $query->where(function ($q) use ($searchScopeMap, $search) {
            foreach ($searchScopeMap as $column => $scope) {
                // Apply search to all columns in the searchScopeMap
                $q->orWhere(function($innerQ) use ($column, $scope, $search) {
                    $scope($innerQ, $search);
                });
            }
        });
    }

         // 2. Dynamic Filters (other filters like status, date range, etc.)
        $filters = json_decode($request->query('filters', '[]'), true);
        foreach ($filters as $filter) {
            $column = $filter['column'] ?? null;
            $condition = $filter['condition'] ?? null;
            $value = $filter['value'] ?? null;

            if (!$column || !$condition || $value === null) continue;

            match ($condition) {
                'contains'   => $query->where($column, 'LIKE', "%{$value}%"),
                'equals'     => $query->where($column, $value),
                'startsWith' => $query->where($column, 'LIKE', "{$value}%"),
                'endsWith'   => $query->where($column, 'LIKE', "%{$value}"),
                default      => null
            };
        }

        // 2. Status Filter
        if ($request->filled('status')) {
            $status = $request->status; // The status filter value
            $query->where('status', $status); // Apply filter to the 'status' column
        }

        // 3. Date Range Filter (startDate and endDate)
        if ($request->filled('startDate') && $request->filled('endDate')) {
            $startDate = $request->startDate;
            $endDate = $request->endDate;
            // Assuming the column you're filtering by is 'created_at', adjust it if needed
            $query->whereBetween('created_at', [$startDate, $endDate]);
        }


        // 3. Sorting
            $sortBy = $request->input('sortBy', 'id');  // Default sortBy column is 'id'
            $sortOrder = $request->input('sortOrder', 'asc');  // Default sort order is 'asc'
            
            // Apply the sorting if sortBy is provided
            if ($sortBy) {
                $query->orderBy($sortBy, $sortOrder);
            } else {
                // If no sortBy parameter, default to ordering by 'id' in descending order
                $query->orderBy('id', 'desc');
            }

        return $query;
    }
}