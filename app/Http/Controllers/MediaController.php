<?php


namespace App\Http\Controllers;

use App\Models\Folder;
use App\Models\Media;
use App\Models\User;
use Exception;
use Illuminate\Validation\Rule;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;


class MediaController extends Controller
{


    public function index()
    {
        // dd(Folder::first()->id);
        return redirect()->route('admin.media.folder', Folder::first()->id);
    }

    public function indexFolder($id)
    {
        return Inertia::render('Media/Index', [
            'folder' => Folder::findOrFail($id),
            'folders' => Folder::with(['media'])->get(),
            'assets' => Media::where('folder_id', $id)->latest()->paginate(12),
        ]);
    }


    public function storeFolder(Request $request)
    {
        $request->validate([
            'name' => 'required|max:255|unique:' . Folder::class,
        ]);

        $folder = new Folder();

        $folder->name = $request->input('name');
        $folder->slug = DashboardController::generateSlug($request->input('name'));

        $folder->save();

        return response()->json(['success' => true, 'message' => 'Created Successfully']);

    }

    public function storeAsset(Request $request)
    {
        $request->validate([
            'name' => 'required|max:255|unique:' . Folder::class,
        ]);

        $media = new Media();

        $media->name = $request->input('name');
        $media->alt = $request->input('alt');
        $media->folder_id = $request->input('folder_id');
        $media->url = $request->input('image');
        $media->slug = DashboardController::generateSlug($request->input('name'));

        $media->save();

        return response()->json(['success' => true, 'message' => 'Created Successfully']);

    }

    public function updateAsset(Request $request, $id)
    {
        $request->validate([
            'name' => ['required', 'max:255', Rule::unique(Folder::class)->ignore($id)],
        ]);


        $media = Media::findOrFail($id);

        $media->name = $request->input('name');
        $media->alt = $request->input('alt');
        $media->folder_id = $request->input('folder_id');
        $media->url = $request->input('image');
        $media->slug = DashboardController::generateSlug($request->input('name'));

        $media->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }
    public function updateFolder(Request $request, $id)
    {
        $request->validate([
            'name' => ['required', 'max:255', Rule::unique(Folder::class)->ignore($id)],
        ]);


        $folder = Folder::findOrFail($id);

        $folder->name = $request->input('name');
        $folder->slug = DashboardController::generateSlug($request->input('name'));

        $folder->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }

    public function deleteAsset($id)
    {

        Media::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Deleted Successfully']);
    }
    public function deleteFolder($id)
    {
        Folder::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Deleted Successfully']);
    }

    public function upload(Request $request)
    {
        try {
            // Get the file from the request
            $file = $request->file('file');

            // Create the uploads directory if it doesn't exist
            $directory = public_path(DashboardController::getUploadPath());
            if (!File::isDirectory($directory)) {
                File::makeDirectory($directory, 0755, true, true);
            }

            // Generate a unique filename for the file
            $fileName = Str::uuid()->toString() . '.' . $file->getClientOriginalExtension();

            // Move the file to the uploads directory
            // $file->move($directory, $fileName);
            //            $originalFileName = $file->getClientOriginalName();
            $file->move($directory, $fileName);

            // Get the URL of the uploaded file
            $fileUrl = asset(DashboardController::getUploadPath() . $fileName);

            // You can also save additional details about the file in your database if needed

            return response()->json(['success' => true, 'message' => 'File uploaded and saved successfully', 'url' => $fileUrl]);
        } catch (Exception $e) {
            return response()->json(['success' => false, 'message' => 'Failed to upload file.']);
        }
    }
}
