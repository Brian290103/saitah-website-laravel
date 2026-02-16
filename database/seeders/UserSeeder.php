<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::factory()->create([
            'email' => 'super@gmail.com',
        ])->addRole('super');
        User::factory()->create([
            'email' => 'admin@gmail.com',
        ])->addRole('admin');

        $user1 = User::factory()->create([
            'email' => 'user@gmail.com',
        ])->addRole('user');

        $user2 = User::factory()->create([
            'email' => 'user2@gmail.com',
        ])->addRole('user');

        $user3 = User::factory()->create([
            'email' => 'user3@gmail.com',
        ])->addRole('user');

        User::factory(9)->create()->each(function ($user) {
            $user->addRole('user');

            // foreach ($this->departmentsArray as $dept) {
            //   foreach ($this->statusArray as $status) {
            //     $tickets = Ticket::factory(2)->create(['user_id' => $user->id, 'department_id' => $dept->id, 'ticket_status_id' => $status->id]);
            //   }
            // }
        });


    }
}
