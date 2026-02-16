<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UsersController extends Controller
{
    public function indexAdmin()
    {
        return Inertia::render('Admin/Users/Admins/Index', [
            'users' => User::whereHasRole('admin')->orderBy('created_at', 'desc')->get()
        ]);
    }
    public function createAdmin()
    {
        return Inertia::render('Admin/Users/Admins/Create');
    }

    public function storeAdmin(Request $request)
    {


        $request->validate([
            'email' => 'required|string|lowercase|email|max:255|unique:' . User::class,
            'emp_id' => 'required|max:255|unique:' . User::class,
            'phone' => 'required|max:255|unique:' . User::class,
        ]);


        $user = new User();

        $user->emp_id = $request->input('emp_id');
        $user->firstname = $request->input('firstname');
        $user->lastname = $request->input('lastname');
        $user->gender = $request->input('gender');
        $user->email = $request->input('email');
        $user->country = $request->input('country');
        $user->phone = $request->input('phone');
        $user->image = $request->input('image');
        $user->address = $request->input('address');
        $user->password = Hash::make("password");

        $user->save();

        $user->addRole('admin');

        return response()->json(['success' => true, 'message' => 'User Created Successfully']);

    }
    public function editAdmin($id)
    {
        return Inertia::render('Admin/Users/Admins/Edit', [
            'user' => User::findOrFail($id)
        ]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', Rule::unique(User::class)->ignore($id)],
            'emp_id' => ['required', 'max:255', Rule::unique(User::class)->ignore($id)],
            'phone' => ['required', 'max:255', Rule::unique(User::class)->ignore($id)],
        ]);


        $user = User::findOrFail($id);

        $user->emp_id = $request->input('emp_id');
        $user->firstname = $request->input('firstname');
        $user->lastname = $request->input('lastname');
        $user->gender = $request->input('gender');
        $user->email = $request->input('email');
        $user->country = $request->input('country');
        $user->phone = $request->input('phone');
        $user->image = $request->input('image');
        $user->address = $request->input('address');
        $user->password = Hash::make("password");

        $user->update();

        return response()->json(['success' => true, 'message' => 'User Updated Successfully']);
    }

    public function delete($id)
    {

        User::findOrFail($id)->delete();

        return response()->json(['success' => true, 'message' => 'User Deleted Successfully']);
    }



    // HODS MANAGEMENT
    public function indexHod()
    {
        return Inertia::render('Admin/Users/Hods/Index', [
            'users' => User::with(['department'])->whereHasRole('hod')->orderBy('created_at', 'desc')->get()
        ]);
    }
    public function createHod()
    {
        return Inertia::render('Admin/Users/Hods/Create');
    }

    public function storeHod(Request $request)
    {


        $request->validate([
            'email' => 'required|string|lowercase|email|max:255|unique:' . User::class,
            'emp_id' => 'required|max:255|unique:' . User::class,
            'phone' => 'required|max:255|unique:' . User::class,
        ]);


        $user = new User();

        $user->emp_id = $request->input('emp_id');
        $user->firstname = $request->input('firstname');
        $user->lastname = $request->input('lastname');
        $user->gender = $request->input('gender');
        $user->email = $request->input('email');
        $user->country = $request->input('country');
        $user->phone = $request->input('phone');
        $user->image = $request->input('image');
        $user->address = $request->input('address');
        $user->password = Hash::make("password");

        $user->save();

        $user->addRole('hod');

        return response()->json(['success' => true, 'message' => 'User Created Successfully']);

    }
    public function editHod($id)
    {
        return Inertia::render('Admin/Users/Hods/Edit', [
            'user' => User::findOrFail($id)
        ]);
    }


    // TEAM MANAGEMENT
    public function indexTeam()
    {
        return Inertia::render('Admin/Users/Teams/Index', [
            'users' => User::whereHasRole('team')->orderBy('created_at', 'desc')->get()
        ]);
    }
    public function createTeam()
    {
        return Inertia::render('Admin/Users/Teams/Create');
    }

    public function storeTeam(Request $request)
    {


        $request->validate([
            'email' => 'required|string|lowercase|email|max:255|unique:' . User::class,
            'emp_id' => 'required|max:255|unique:' . User::class,
            'phone' => 'required|max:255|unique:' . User::class,
        ]);


        $user = new User();

        $user->emp_id = $request->input('emp_id');
        $user->firstname = $request->input('firstname');
        $user->lastname = $request->input('lastname');
        $user->gender = $request->input('gender');
        $user->email = $request->input('email');
        $user->country = $request->input('country');
        $user->phone = $request->input('phone');
        $user->image = $request->input('image');
        $user->address = $request->input('address');
        $user->password = Hash::make("password");

        $user->save();

        $user->addRole('team');

        return response()->json(['success' => true, 'message' => 'User Created Successfully']);

    }
    public function editTeam($id)
    {
        return Inertia::render('Admin/Users/Teams/Edit', [
            'user' => User::findOrFail($id)
        ]);
    }

    // USERS MANAGEMENT
    public function indexUser()
    {
        return Inertia::render('Admin/Users/Users/Index', [
            'users' => User::whereHasRole('user')->orderBy('created_at', 'desc')->get()
        ]);
    }
    public function createUser()
    {
        return Inertia::render('Admin/Users/Users/Create');
    }

    public function storeUser(Request $request)
    {


        $request->validate([
            'email' => 'required|string|lowercase|email|max:255|unique:' . User::class,
            'emp_id' => 'required|max:255|unique:' . User::class,
            'phone' => 'required|max:255|unique:' . User::class,
        ]);


        $user = new User();

        $user->emp_id = $request->input('emp_id');
        $user->firstname = $request->input('firstname');
        $user->lastname = $request->input('lastname');
        $user->gender = $request->input('gender');
        $user->email = $request->input('email');
        $user->country = $request->input('country');
        $user->phone = $request->input('phone');
        $user->image = $request->input('image');
        $user->address = $request->input('address');
        $user->password = Hash::make("password");

        $user->save();

        $user->addRole('user');

        return response()->json(['success' => true, 'message' => 'User Created Successfully']);

    }
    public function editUser($id)
    {
        return Inertia::render('Admin/Users/Users/Edit', [
            'user' => User::findOrFail($id)
        ]);
    }


}
