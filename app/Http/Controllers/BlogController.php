<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Models\BlogCategory;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function index()
    {
        $blogs = Blog::with(['BlogCategory', 'media'])->latest()->get();
        // $blogs = $blogs->map(function ($blog) {
        //     $blog->description = json_encode($blog->description);
        //     return $blog;
        // });
        return Inertia::render('Blog/Index', [
            'blogs' => $blogs,
            'allCategories' => BlogCategory::all(),
            'categories' => BlogCategory::where('is_published', true)->get(),
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|max:255|unique:' . Blog::class,
            'subtitle' => 'required|max:255|unique:' . Blog::class,
        ]);

        $blog = new Blog();

        $blog->title = $request->input('title');
        $blog->subtitle = $request->input('subtitle');
        $blog->description = json_encode($request->input('description'));
        $blog->media_id = $request->input('image');
        $blog->blog_category_id = $request->input('blog_category_id');
        $blog->tags = $request->input('tags');
        $blog->is_published = $request->input('isPublished');
        $blog->slug = DashboardController::generateSlug($request->input('title'));

        $blog->save();

        return response()->json(['success' => true, 'message' => 'Created Successfully']);

    }
    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => ['required', 'max:255', Rule::unique(Blog::class)->ignore($id)],
            'subtitle' => ['required', 'max:255', Rule::unique(Blog::class)->ignore($id)],
        ]);


        $blog = Blog::findOrFail($id);

        $blog->title = $request->input('title');
        $blog->subtitle = $request->input('subtitle');
        $blog->description = json_encode($request->input('description'));
        $blog->media_id = $request->input('image');
        $blog->blog_category_id = $request->input('blog_category_id');
        $blog->tags = $request->input('tags');
        $blog->is_published = $request->input('isPublished');
        $blog->slug = DashboardController::generateSlug($request->input('title'));

        $blog->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }
    public function delete($id)
    {

        Blog::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Deleted Successfully']);
    }


    public function storeCategory(Request $request)
    {
        $request->validate([
            'title' => 'required|max:255|unique:' . BlogCategory::class,
        ]);

        $category = new BlogCategory();

        $category->title = $request->input('title');
        $category->is_published = $request->input('isPublished');
        $category->slug = DashboardController::generateSlug($request->input('title'));

        $category->save();

        return response()->json(['success' => true, 'message' => 'Created Successfully']);

    }
    public function updateCategory(Request $request, $id)
    {
        $request->validate([
            'title' => ['required', 'max:255', Rule::unique(BlogCategory::class)->ignore($id)],
        ]);


        $category = BlogCategory::findOrFail($id);

        $category->title = $request->input('title');
        $category->is_published = $request->input('isPublished');
        $category->slug = DashboardController::generateSlug($request->input('title'));

        $category->update();

        return response()->json(['success' => true, 'message' => 'Updated Successfully']);
    }
    public function deleteCategory($id)
    {

        BlogCategory::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Deleted Successfully']);
    }
}

