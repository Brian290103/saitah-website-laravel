<?php

namespace App\Http\Controllers;

use App\Models\Social;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class SocialController extends Controller
{
    public function index()
    {
        return Inertia::render('Social/Index', [
            'social' => Social::all(),
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|max:255|unique:' . Social::class,
            'url' => 'required|max:255|unique:' . Social::class,
        ]);

        $social = new Social();

        $social->title = $request->input('title');
        $social->url = $request->input('url');
        $social->icon = $request->input('icon');
        $social->is_published = $request->input('isPublished');
        $social->slug = DashboardController::generateSlug($request->input('title'));

        $social->save();

        return response()->json(['success' => true, 'message' => 'Created Successfully']);

    }
    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => ['required', 'max:255', Rule::unique(Social::class)->ignore($id)],
            'url' => ['required', 'max:255', Rule::unique(Social::class)->ignore($id)],
        ]);


        $social = Social::findOrFail($id);

        $social->title = $request->input('title');
        $social->url = $request->input('url');
        $social->icon = $request->input('icon');
        $social->is_published = $request->input('isPublished');
        $social->slug = DashboardController::generateSlug($request->input('title'));

        $social->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }
    public function delete($id)
    {

        Social::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Deleted Successfully']);
    }

}
