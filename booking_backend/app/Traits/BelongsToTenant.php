<?php

namespace App\Traits;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

trait BelongsToTenant
{
    protected static function bootBelongsToTenant(): void
    {
        static::creating(function (Model $model) {
            if (! app()->runningInConsole() && auth()->check()) {
                $model->tenant_id ??= auth()->user()->tenant_id;
            }
        });
    }

    protected static function booted(): void
    {
        // Auto-filter by tenant_id
        static::addGlobalScope('tenant', function (Builder $builder) {
            if (! app()->runningInConsole() && auth()->check()) {
                $builder->where(
                    $builder->getModel()->getTable() . '.tenant_id',
                    auth()->user()->tenant_id
                );
            }
        });
    }
}
