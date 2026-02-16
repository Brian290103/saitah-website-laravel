<?php

namespace App\Http\Controllers;

use App\Models\Settings;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingsController extends Controller
{
    public function index()
    {
        return Inertia::render('Settings/Index', [
            'settings' => Settings::with(['media'])->first()

        ]);
    }

    public function update(Request $request, $id)
    {

        $settings = Settings::findOrFail($id);

        $settings->logo_name = $request->input('logo_name');
        $settings->media_id = $request->input('image');
        $settings->username = $request->input('username');
        $settings->skills = $request->input('skills');
        $settings->about_short = $request->input('about_short');
        $settings->about_long = $request->input('about_long');
        $settings->cv = $request->input('cv');
        $settings->experience = $request->input('experience');
        $settings->completed_projects = $request->input('completed_projects');
        $settings->happy_clients = $request->input('happy_clients');
        $settings->location = $request->input('location');
        $settings->phone = $request->input('phone');
        $settings->email = $request->input('email');

        $settings->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }


}