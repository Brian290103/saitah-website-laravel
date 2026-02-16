<?php

namespace Database\Seeders;

use App\Models\Blog;
use App\Models\BlogCategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BlogCategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    protected $bCatArray = [];

    public function run(): void
    {
        $bgCat1 = BlogCategory::factory()->create([
            'title' => 'Coding',
            'is_published' => true,
        ]);
        $bgCat2 = BlogCategory::factory()->create([
            'title' => 'AI',
            'is_published' => true,
        ]);
        $bgCat3 = BlogCategory::factory()->create([
            'title' => 'Networking',
            'is_published' => true,
        ]);

        $this->bCatArray = [$bgCat1, $bgCat2, $bgCat3];


        foreach ($this->bCatArray as $cat) {
            Blog::factory(10)->create([
                'blog_category_id' => $cat->id,
            ]);

        }

    }
}
