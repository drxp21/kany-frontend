<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body {
            font-family: Helvetica, Arial, sans-serif;
            font-size: 12px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th {
            background-color: #333;
            color: white;
            padding: 8px;
            text-align: left;
        }
        td {
            padding: 8px;
            border: 1px solid #ccc;
        }
        .text-right {
            text-align: right;
        }
        .text-center {
            text-align: center;
        }
        .header {
            margin-bottom: 20px;
            border-bottom: 2px solid #333;
            padding-bottom: 10px;
        }
        .title {
            font-size: 20px;
            font-weight: bold;
        }
        .client-section {
            margin: 20px 0;
            padding: 10px;
            background-color: #f5f5f5;
        }
        .totals {
            width: 300px;
            margin-left: auto;
        }
        .totals td {
            padding: 5px 15px;
            border: none;
        }
        .total-row {
            background-color: #333;
            color: white;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div class="header">
        <table>
            <tr>
                <td style="width: 60%;">
                    <div class="title">{{ $config->nomSociete ?? 'E-tech Énergie' }}</div>
                    <small>{{ $config->ninea ?? '' }} {{ $config->rib ?? '' }}</small>
                </td>
                <td style="width: 40%; text-align: right;">
                    <div class="title">{{ strtoupper($document->type) }}</div>
                    <div>{{ $document->numeroDoc }}</div>
                    <small>{{ ucfirst($document->statut) }}</small>
                </td>
            </tr>
        </table>
    </div>

    <div class="client-section">
        <strong>Client:</strong> {{ $document->client->nom }} {{ $document->client->prenom }}<br>
        @if($document->client->addresse){{ $document->client->addresse }}<br>@endif
        @if($document->client->telephone)Tel: {{ $document->client->telephone }}@endif
        <br><br>
        <strong>Date:</strong> {{ \Carbon\Carbon::parse($document->dateDoc)->locale('fr')->translatedFormat('d F Y') }}
        <span style="margin-left: 30px;"><strong>Taxe:</strong> {{ $document->taxe }}%</span>
    </div>

    <table>
        <thead>
            <tr>
                <th style="width: 40px;">N°</th>
                <th>Produit</th>
                <th class="text-center" style="width: 60px;">Qté</th>
                <th class="text-right" style="width: 80px;">P.U.</th>
                <th class="text-right" style="width: 80px;">Total</th>
            </tr>
        </thead>
        <tbody>
            @if($document->ligneDocument && $document->ligneDocument->count() > 0)
                @php $totalHT = 0; @endphp
                @foreach($document->ligneDocument as $index => $ligne)
                    @php $totalHT += $ligne->sousTotal; @endphp
                    <tr>
                        <td>{{ $index + 1 }}</td>
                        <td>{{ $ligne->produit->nom }}</td>
                        <td class="text-center">{{ $ligne->quantite }}</td>
                        <td class="text-right">{{ number_format($ligne->prixUnitaire, 0, ',', ' ') }}</td>
                        <td class="text-right">{{ number_format($ligne->sousTotal, 0, ',', ' ') }}</td>
                    </tr>
                @endforeach
            @else
                <tr>
                    <td colspan="5" class="text-center">Aucun produit</td>
                </tr>
            @endif
        </tbody>
    </table>

    @if($document->ligneDocument && $document->ligneDocument->count() > 0)
    <table class="totals">
        @php
            $montantTaxe = $totalHT * ($document->taxe / 100);
            $totalTTC = $totalHT + $montantTaxe;
        @endphp
        <tr>
            <td class="text-right">Total HT:</td>
            <td class="text-right">{{ number_format($totalHT, 0, ',', ' ') }} FCFA</td>
        </tr>
        <tr>
            <td class="text-right">Taxe:</td>
            <td class="text-right">{{ number_format($montantTaxe, 0, ',', ' ') }} FCFA</td>
        </tr>
        <tr class="total-row">
            <td class="text-right">Total TTC:</td>
            <td class="text-right">{{ number_format($totalTTC, 0, ',', ' ') }} FCFA</td>
        </tr>
    </table>
    @endif

    <div style="margin-top: 40px; text-align: center; font-size: 10px; color: #888;">
        {{ $config->getMentionLegales() ?? '' }}<br>
        Généré le {{ \Carbon\Carbon::now()->locale('fr')->translatedFormat('d F Y H:i') }}
    </div>
</body>
</html>
