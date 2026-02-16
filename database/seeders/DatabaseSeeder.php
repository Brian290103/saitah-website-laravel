<?php

namespace Database\Seeders;

use App\Models\Department;
use App\Models\Folder;
use App\Models\Media;
use App\Models\Product;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\Resume;
use App\Models\Service;
use App\Models\Ticket;
use App\Models\TicketStatus;
use App\Models\User;
use Illuminate\Database\Seeder;
use Nette\Utils\Random;

class DatabaseSeeder extends Seeder
{
  /**
   * Seed the application's database.
   */
  protected $pMediaArray = [];
  protected $pCatArray = [];

  public function run(): void
  {
    $this->call(LaratrustSeeder::class);
    $this->call(UserSeeder::class);

    Folder::factory()->create([
      'name' => 'primary',
    ]);
    Folder::factory()->create([
      'name' => 'blog',
    ]);
    Folder::factory()->create([
      'name' => 'projects',
    ]);

    $this->call(MediaSeeder::class);

    $media1 = Media::factory()->create([
      'name' => 'Project 1',
      'alt' => 'project image',
      'url' => '/uploads/projects/project-01.png',
      'folder_id' => Folder::first(),
    ]);
    $media2 = Media::factory()->create([
      'name' => 'Project 2',
      'alt' => 'project image',
      'url' => '/uploads/projects/project-02.png',
      'folder_id' => Folder::first(),
    ]);
    $media3 = Media::factory()->create([
      'name' => 'Project 3',
      'alt' => 'project image',
      'url' => '/uploads/projects/project-04.png',
      'folder_id' => Folder::first(),
    ]);
    $media4 = Media::factory()->create([
      'name' => 'Project 4',
      'alt' => 'project image',
      'url' => '/uploads/projects/project-05.png',
      'folder_id' => Folder::first(),
    ]);
    $media5 = Media::factory()->create([
      'name' => 'Project 5',
      'alt' => 'project image',
      'url' => '/uploads/projects/project-05.png',
      'folder_id' => Folder::first(),
    ]);

    $this->pMediaArray = [$media1, $media2, $media3, $media4, $media5];


    $this->call(ResumeSeeder::class);
    $this->call(ServiceSeeder::class);
    // $this->call(ProjectCategorySeeder::class);

    $pCat1 = ProjectCategory::factory()->create([
      'title' => 'Apps',
      'is_published' => true,
    ]);
    $pCat2 = ProjectCategory::factory()->create([
      'title' => 'Websites',
      'is_published' => true,
    ]);
    $pCat3 = ProjectCategory::factory()->create([
      'title' => 'Designs',
      'is_published' => true,
    ]);
    $pCat4 = ProjectCategory::factory()->create([
      'title' => 'Networking',
      'is_published' => true,
    ]);

    $this->pCatArray = [$pCat1, $pCat2, $pCat3, $pCat4];

    foreach ($this->pMediaArray as $media) {
      Project::factory(2)->create([
        'media_id' => $media->id,
        'project_category_id' => $pCat1->id,
      ]);
      Project::factory(2)->create([
        'media_id' => $media->id,
        'project_category_id' => $pCat2->id,
      ]);
      Project::factory(2)->create([
        'media_id' => $media->id,
        'project_category_id' => $pCat3->id,
      ]);
      Project::factory(2)->create([
        'media_id' => $media->id,
        'project_category_id' => $pCat4->id,
      ]);
    }




    $this->call(SocialSeeder::class);
    $this->call(BlogCategorySeeder::class);
    $this->call(SettingsSeeder::class);
    $this->call(PagesSeeder::class);


  }
}
