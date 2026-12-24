<!doctype html>
<html lang="hu"><meta charset="utf-8">
<style>
@page {margin:48px 45px 67px}
body{font:12px "DejaVu Sans";color:#172e47}
header{background:#122c49;color:white;border-left:7px solid #ff743b;padding:20px}
h1{font-size:24px;margin:6px 0}
h2{font-size:16px;margin:22px 0 5px}
p{margin:4px 0;word-wrap:break-word}
table{width:100%;border-collapse:collapse;font-size:11px;margin-top:18px}
th,td{text-align:right;padding:8px 5px;border-bottom:1px solid #dfe6ee}
th{background:#e8eff6}th:first-child,td:first-child{text-align:left}
small{color:#526a80}
section{page-break-inside:avoid}
footer{position:fixed;bottom:-38px;color:#903214;border-top:1px solid #e8ab85;width:100%;padding-top:8px;font-size:10px}
</style>
<body>
<footer>BELSŐ TERVEZET • Jóváhagyásra vár • {{ strtoupper(substr($id,0,8)) }}</footer>
<header>PAKSI INFORMATIKA &nbsp; / &nbsp; DIMOP Plusz 1.2.6/{{ $v['program'] }}
<h1>Ajánlattervezet</h1>{{ now()->format('Y. m. d.') }} &nbsp; · &nbsp; {{ strtoupper(substr($id,0,8)) }}</header>
<h2>{{ $v['company'] }}</h2>
<p>{{ $v['contact'] }} &nbsp; · &nbsp; {{ $v['tax'] }}</p>
<p>{{ $v['email'] }} &nbsp; · &nbsp; {{ $v['phone'] }}</p>
<p>{{ $v['settlement']==='gross'?'Bruttó':'Nettó' }} elszámolás @if(!empty($v['project'])) · {{ $v['project'] }} @endif</p>
@php($ft = fn($n)=>number_format($n,0,',',' ').' Ft')
<table><thead><tr><th>Eszköz</th><th>Db</th><th>Nettó egységár</th><th>Nettó összeg</th><th>Bruttó összeg</th></tr></thead>
<tbody>@foreach($items as $item)
<tr><td>{{ $item['name'] }}<br><small>{{ $item['sku'] }}</small></td><td>{{ $item['qty'] }}</td><td>{{ $ft($item['unit']) }}</td><td>{{ $ft($item['qty']*$item['unit']) }}</td><td>{{ $ft($item['sum']) }}</td></tr>
@endforeach</tbody></table>
<section><table>
<tr><td>Nettó összesen</td><td>{{ $ft($net) }}</td></tr>
<tr><td>Áfa (27%)</td><td>{{ $ft($gross-$net) }}</td></tr>
<tr><th>Bruttó végösszeg</th><th>{{ $ft($gross) }}</th></tr>
<tr><td>Ebből a keret feletti rész (bruttó)</td><td>{{ $ft($extra) }}</td></tr>
</table>
<p><small>A ráfizetés a végösszeg része. Az árak és a pályázati megfelelőség ellenőrzésre várnak. A számítás a B konstrukció kereteivel készült.</small></p></section>
</body></html>
