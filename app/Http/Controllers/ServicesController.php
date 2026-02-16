<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ServicesController extends Controller
{
    public function index()
    {
        return Inertia::render('Service/Index', [
            'resume' => Service::all(),
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|max:255|unique:' . Service::class,
            'subtitle' => 'required|max:255|unique:' . Service::class,
        ]);

        $service = new Service();

        $service->title = $request->input('title');
        $service->subtitle = $request->input('subtitle');
        $service->description = $request->input('description');
        $service->icon = $request->input('icon');
        $service->order = $request->input('order');
        $service->is_published = $request->input('isPublished');
        $service->slug = DashboardController::generateSlug($request->input('title'));

        $service->save();

        return response()->json(['success' => true, 'message' => 'Created Successfully']);

    }
    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => ['required', 'max:255', Rule::unique(Service::class)->ignore($id)],
            'subtitle' => ['required', 'max:255', Rule::unique(Service::class)->ignore($id)],
        ]);


        $service = Service::findOrFail($id);

        $service->title = $request->input('title');
        $service->subtitle = $request->input('subtitle');
        $service->description = $request->input('description');
        $service->icon = $request->input('icon');
        $service->order = $request->input('order');
        $service->is_published = $request->input('isPublished');
        $service->slug = DashboardController::generateSlug($request->input('title'));

        $service->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }
    public function delete($id)
    {

        Service::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Deleted Successfully']);
    }
}
