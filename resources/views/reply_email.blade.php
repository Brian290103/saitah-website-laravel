@component('mail::message')
    # Hi {{ $name }},
    {{ $senderMessage }}

    I have received your email. I will try to quickly respond.

    @component('mail::button', ['url' => $mailData['url']])
        Visit Our Website
    @endcomponent

    Thanks,
    {{ config('app.name') }}
@endcomponent
