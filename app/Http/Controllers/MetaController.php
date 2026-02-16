<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Http;


use Illuminate\Http\Request;

class MetaController extends Controller
{
    public function getMeta(Request $request)
    {
        // Retrieve the 'url' query parameter
        $href = $request->query('url');

        if (!$href) {
            return response()->json(['error' => 'Invalid href'], 400);
        }

        try {
            // Make the HTTP GET request
            $response = Http::get($href);
            $html = $response->body();

            // Parse the HTML to extract title, description, and image
            $title = '';
            $description = '';
            $imageUrl = '';

            if (preg_match('/<title>(.*?)<\/title>/', $html, $matches)) {
                $title = $matches[1];
            }

            if (preg_match('/<meta name="description" content="(.*?)"/', $html, $matches)) {
                $description = $matches[1];
            }

            if (preg_match('/<meta property="og:image" content="(.*?)"/', $html, $matches)) {
                $imageUrl = $matches[1];
            }

            // Return the data in the required format
            return response()->json([
                'success' => 1,
                'meta' => [
                    'title' => $title,
                    'description' => $description,
                    'image' => [
                        'url' => $imageUrl,
                    ],
                ],
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to fetch data'], 500);
        }
    }
}
