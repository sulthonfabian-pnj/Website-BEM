<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>BEM PNJ</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        
        <!-- React Hot Reloading -->
        @viteReactRefresh
        <!-- Vite Entrypoint -->
        @vite(['resources/js/main.jsx'])
    </head>
    <body>
        <div id="root"></div>
    </body>
</html>
