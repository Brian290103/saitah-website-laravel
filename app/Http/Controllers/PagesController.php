<?php

namespace App\Http\Controllers;

use App\Models\Pages;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class PagesController extends Controller
{
    public function index()
    {
        return Inertia::render('SEO/Index', [
            'pages' => Pages::with(['media'])->latest()->get(),
        ]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => ['required', 'max:255', Rule::unique(Pages::class)->ignore($id)],
        ]);


        $pages = Pages::findOrFail($id);

        $pages->name = $request->input('name');
        $pages->title = $request->input('title');
        $pages->description = $request->input('description');
        $pages->keywords = $request->input('keywords');
        $pages->media_id = $request->input('image');

        $pages->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }


}