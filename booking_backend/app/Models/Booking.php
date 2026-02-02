<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Traits\BelongsToTenant;
use Carbon\Carbon;

class Booking extends Model
{
    use HasFactory, SoftDeletes, BelongsToTenant;

    // Allow mass assignment
    protected $fillable = [        
        'reference_number',
        'start_date',
        'status',
        'total_price',
        'currency',
        'customer',
    ]; //'user_id',

    protected $casts = [
        'start_date' => 'datetime:Y-m-d H:i:s',
        'end_date' => 'datetime:Y-m-d H:i:s',
    ];
    /**
     * Relations
     */
    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }


    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getStartDateAttribute($value)
    {
        // Simply return the formatted value for display
        return Carbon::parse($value)->format('Y-m-d'); // Adjust format as needed
    }
    
}
