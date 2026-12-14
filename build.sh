#!/bin/sh
# Usado pelo Cloudflare Pages: publica só os arquivos do site (nada da pasta supabase).
rm -rf dist && mkdir -p dist && cp index.html marca.html app.js estilo.css config.js mapa.js diario.js calendario.js relatorios.js ficha.js painel.js cosmos.js landing.js tour.js ceu.webm ceu.mp4 ceu.jpg astronomy.min.js manifest.webmanifest sw.js icone-192.png icone-512.png icone-512-mask.png icone-180.png favicon.png _headers dist/
