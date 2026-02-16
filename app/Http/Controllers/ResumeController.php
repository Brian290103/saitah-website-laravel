<?php

namespace App\Http\Controllers;

use App\Models\Resume;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ResumeController extends Controller
{
    public function index()
    {
        return Inertia::render('Resume/Index', [
            'resume' => Resume::all(),
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|max:255|unique:' . Resume::class,
            'subtitle' => 'required|max:255|unique:' . Resume::class,
        ]);

        $resume = new Resume();

        $resume->title = $request->input('title');
        $resume->subtitle = $request->input('subtitle');
        $resume->description = $request->input('description');
        $resume->icon = $request->input('icon');
        $resume->order = $request->input('order');
        $resume->is_published = $request->input('isPublished');
        $resume->time = $request->input('time');
        $resume->slug = DashboardController::generateSlug($request->input('title'));

        $resume->save();

        return response()->json(['success' => true, 'message' => 'Created Successfully']);

    }
    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => ['required', 'max:255', Rule::unique(Resume::class)->ignore($id)],
            'subtitle' => ['required', 'max:255', Rule::unique(Resume::class)->ignore($id)],
        ]);


        $resume = Resume::findOrFail($id);

        $resume->title = $request->input('title');
        $resume->subtitle = $request->input('subtitle');
        $resume->description = $request->input('description');
        $resume->icon = $request->input('icon');
        $resume->order = $request->input('order');
        $resume->time = $request->input('time');
        $resume->is_published = $request->input('isPublished');
        $resume->slug = DashboardController::generateSlug($request->input('title'));

        $resume->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }
    public function delete($id)
    {

        Resume::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Deleted Successfully']);
    }

}
