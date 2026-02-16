<?php

namespace App\Http\Controllers;

use App\Models\Wishlist;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WishlistController extends Controller
{
    public function index()
    {
        $wishlist = Wishlist::with('product')
            ->where('user_id', Auth()->user()->id)
            ->latest()
            ->get()
            ->map(function ($wishlistItem) {
                $product = $wishlistItem->product;
                if ($product) {
                    $product->sizes = json_decode($product->sizes);
                    $product->images = json_decode($product->images);
                    $product->colors = json_decode($product->colors);
                }
                return $wishlistItem;
            });

        return Inertia::render('User/Auth/Wishlist/Index', [
            'wishlist' => $wishlist,
        ]);
    }

    public function store($id)
    {


        // $request->validate([
        //     'email' => 'required|string|lowercase|email|max:255|unique:' . User::class,
        //     'emp_id' => 'required|max:255|unique:' . User::class,
        //     'phone' => 'required|max:255|unique:' . User::class,
        // ]);


        $wishlist = new Wishlist();

        $wishlist->product_id = $id;
        $wishlist->user_id = Auth()->user()->id;

        $wishlist->save();


        return response()->json(['success' => true, 'message' => 'Added to Wishlist Successfully']);

    }

    public function delete($id)
    {

        Wishlist::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'Product Removed form Wishlist Successfully']);
    }
}
