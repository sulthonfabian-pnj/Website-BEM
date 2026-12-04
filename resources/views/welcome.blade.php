<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>BEM PNJ 2026 — Kabinet Simpul Perubahan | Politeknik Negeri Jakarta</title>
        <meta name="description" content="Website Resmi Badan Eksekutif Mahasiswa Politeknik Negeri Jakarta (BEM PNJ) Periode 2026 — Kabinet Simpul Perubahan. Pusat informasi, kajian strategis, advokasi, layanan mahasiswa, dan apresiasi prestasi IKM PNJ." />
        <meta name="theme-color" content="#01002A" />

        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.ico" />

        <!-- Google Fonts: Plus Jakarta Sans & DM Sans -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">

        <!-- React Hot Reloading -->
        @viteReactRefresh
        <!-- Vite Entrypoint -->
        @vite(['resources/js/main.jsx'])
    </head>
    <body class="font-dm bg-[#f8fafc] text-[#01002A] antialiased">
        <div id="root"></div>
    </body>
</html>