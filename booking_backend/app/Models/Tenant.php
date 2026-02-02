<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Model;

class Tenant extends Model
{
    public function booking(): HasMany
    {
        return $this->hasMany(Booking::class);
    }
}
