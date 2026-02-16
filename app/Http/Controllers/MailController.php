<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Mail\SendMail;
use App\Mail\SendMessageToEndUser;
use Illuminate\Support\Facades\Mail;
class MailController extends Controller
{
    public function contact()
    {
        return Inertia::render('Contact');
    }

    public function maildata(Request $request)
    {
        $name = $request->username;
        $email = $request->email;
        $sub = $request->subject;
        $mess = $request->message;
        $mailData = [
            'url' => 'https://evotoca.com/',
        ];
        $send_mail = "briansaitabau3@gmail.com";
        Mail::to($send_mail)->send(new SendMail($name, $email, $sub, $mess));
        $senderMessage = "thanks for your message , we will reply you in later";
        Mail::to( $email)->send(new
        SendMessageToEndUser($name,$senderMessage,$mailData));
        return response()->json(['success' => true, 'message' => 'Mail Send Successfully']);
    }
}
