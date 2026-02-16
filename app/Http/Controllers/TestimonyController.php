<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\Testimony;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class TestimonyController extends Controller
{
    public function index()
    {
        return Inertia::render('Testimony/Index', [
            'testimony' => Testimony::with(['media'])->latest()->get(),
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|max:255|unique:' . Testimony::class,
        ]);

        $testimony = new Testimony();

        $testimony->name = $request->input('name');
        $testimony->message = $request->input('message');
        $testimony->media_id = $request->input('image');
        $testimony->is_published = $request->input('isPublished');
        $testimony->slug = DashboardController::generateSlug($request->input('title'));

        $testimony->save();

        return response()->json(['success' => true, 'message' => 'Created Successfully']);

    }
    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => ['required', 'max:255', Rule::unique(Testimony::class)->ignore($id)],
        ]);


        $testimony = Testimony::findOrFail($id);

        $testimony->name = $request->input('name');
        $testimony->message = $request->input('message');
        $testimony->media_id = $request->input('image');
        $testimony->is_published = $request->input('isPublished');
        $testimony->slug = DashboardController::generateSlug($request->input('title'));

        $testimony->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }
    public function delete($id)
    {

        Testimony::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Deleted Successfully']);
    }
}