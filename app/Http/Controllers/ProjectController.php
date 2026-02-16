<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\ProjectCategory;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index()
    {
        return Inertia::render('Project/Index', [
            'projects' => Project::with(['projectCategory', 'media'])->latest()->get(),
            'allCategories' => ProjectCategory::all(),
            'categories' => ProjectCategory::where('is_published', true)->get(),
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|max:255|unique:' . Project::class,
            'subtitle' => 'required|max:255|unique:' . Project::class,
        ]);

        $project = new Project();

        $project->title = $request->input('title');
        $project->subtitle = $request->input('subtitle');
        $project->description = json_encode($request->input('description'));
        $project->media_id = $request->input('image');
        $project->link = $request->input('link');
        $project->project_category_id = $request->input('project_category_id');
        $project->is_published = $request->input('isPublished');
        $project->slug = DashboardController::generateSlug($request->input('title'));

        $project->save();

        return response()->json(['success' => true, 'message' => 'Created Successfully']);

    }
    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => ['required', 'max:255', Rule::unique(Project::class)->ignore($id)],
            'subtitle' => ['required', 'max:255', Rule::unique(Project::class)->ignore($id)],
        ]);


        $project = Project::findOrFail($id);

        $project->title = $request->input('title');
        $project->subtitle = $request->input('subtitle');
        $project->description = json_encode($request->input('description'));
        $project->media_id = $request->input('image');
        $project->link = $request->input('link');
        $project->project_category_id = $request->input('project_category_id');
        $project->is_published = $request->input('isPublished');
        $project->slug = DashboardController::generateSlug($request->input('title'));

        $project->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }
    public function delete($id)
    {

        Project::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Deleted Successfully']);
    }

    public function storeCategory(Request $request)
    {
        $request->validate([
            'title' => 'required|max:255|unique:' . ProjectCategory::class,
        ]);

        $category = new ProjectCategory();

        $category->title = $request->input('title');
        $category->is_published = $request->input('isPublished');
        $category->slug = DashboardController::generateSlug($request->input('title'));

        $category->save();

        return response()->json(['success' => true, 'message' => 'Created Successfully']);

    }
    public function updateCategory(Request $request, $id)
    {
        $request->validate([
            'title' => ['required', 'max:255', Rule::unique(ProjectCategory::class)->ignore($id)],
        ]);


        $category = ProjectCategory::findOrFail($id);

        $category->title = $request->input('title');
        $category->is_published = $request->input('isPublished');
        $category->slug = DashboardController::generateSlug($request->input('title'));

        $category->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }
    public function deleteCategory($id)
    {

        ProjectCategory::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Deleted Successfully']);
    }
}

