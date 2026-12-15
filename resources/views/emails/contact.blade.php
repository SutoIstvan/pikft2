<!DOCTYPE html>
<html lang="hu">
<head>
    <meta charset="UTF-8">
    <title>Ajánlatkérés</title>
</head>
<body>
    <h1>Új üzenet az ajánlatkérés űrlapról</h1>
    <p><strong>Név:</strong> {{ $data['name'] }}</p>
    <p><strong>Cégnév:</strong> {{ $data['company'] ?? '' }}</p>
    <p><strong>Email:</strong> {{ $data['email'] }}</p>
    <p><strong>Telefon:</strong> {{ $data['phone'] ?? '' }}</p>
    <p><strong>Szolgáltatás:</strong> {{ $data['service'] ?? '' }}</p>
    @if (! empty($data['business_year']))
        <p><strong>Rendelkezik 1 lezárt üzleti évvel:</strong> {{ $data['business_year'] }}</p>
    @endif
    @if (! empty($data['company_location']))
        <p><strong>Cég székhelye:</strong> {{ $data['company_location'] }}</p>
    @endif
    @if (! empty($data['webshop']))
        <p><strong>Rendelkezik már webáruházzal:</strong> {{ $data['webshop'] }}</p>
    @endif
    <p><strong>Rövid leírása, üzenet:</strong></p>
    <p>{!! nl2br(e($data['message'] ?? '')) !!}</p>
</body>
</html>
