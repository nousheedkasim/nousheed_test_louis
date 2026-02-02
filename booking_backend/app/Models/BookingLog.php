<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BookingLog extends Model
{
    protected $connection = 'mysql_secondary';
    protected $table = 'booking_log';

    protected $fillable = [
        'tenant_id',
        'booking_id',
        'action',
        'old_status',
        'new_status',
        'performed_by',
        'ip_address',
        'user_agent',
        'performed_at',
        'old_value',
        'new_value',
    ];

    protected $casts = [
        'old_value' => 'array',
        'new_value' => 'array',
        'performed_at' => 'datetime',
    ];

    public $timestamps = true;
}

