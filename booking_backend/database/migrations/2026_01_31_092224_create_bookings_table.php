<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();

            // Add tenant_id foreign key first
            $table->foreignId('tenant_id')->constrained('tenants')->onDelete('cascade');

            // Existing user_id foreign key
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            
            // Core Booking Details
            $table->string('reference_number')->unique();
            $table->dateTime('start_date');
            $table->dateTime('end_date');
            
            // Status Management
            $table->enum('status', ['pending', 'confirmed', 'cancelled', 'completed'])
                  ->default('pending')
                  ->index();
            
            // Financials
            $table->decimal('total_price', 10, 2);
            $table->string('currency', 3)->default('USD');

            // Metadata
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->softDeletes();

            // Composite Index for Pagination + Filtering performance
            $table->index(['created_at', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
