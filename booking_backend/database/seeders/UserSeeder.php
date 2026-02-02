<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserSeeder extends Seeder
{
    public function run()
    {
        // Example user 1
        User::create([
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'password' => Hash::make('password123'), // ✅ bcrypt password
            'tenant_id' => 1
        ]);

        // Example user 2
        User::create([
            'name' => 'Jane Smith',
            'email' => 'jane@example.com',
            'password' => Hash::make('secret123'), // ✅ bcrypt password
            'tenant_id' => 1
        ]);

        // Add more users as needed
    }
}
