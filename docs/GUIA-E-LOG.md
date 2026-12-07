# Sites por nicho — guia de acesso e log (2026-12-07)

## Onde está tudo
- **Código (fonte de verdade):** https://github.com/Djturzin/sites-por-nicho (público desde 07/12/2026, por causa do Pages)
- **Sites no ar + índice com miniaturas:** https://djturzin.github.io/sites-por-nicho/
- **Cada site:** `https://djturzin.github.io/sites-por-nicho/sites/<slug>/`
- **Backup em zip no Drive:** https://drive.google.com/file/d/1_D9OKZLl8tuseba6jyPd-uXB_XIH2dB9/view (estado em 07/12/2026). Existe também o zip antigo `sites-por-nicho.zip`, anterior às correções de raio: pode apagar.
- A pasta de trabalho do Claude é temporária. Vale o GitHub.

## Como pedir ao Claude para continuar
Diga: "repositório Djturzin/sites-por-nicho, site <slug>, faça X". Ele clona do GitHub e continua.
Rodar localmente: `node serve.js` (porta 8080, ou `PORT=8795 node serve.js`) e abrir `http://127.0.0.1:8080/`.

## Estrutura
- `index.html`: índice com miniaturas ao vivo (iframes), filtro por categoria e busca.
- `sites/<slug>/index.html`, `style.css`, `main.js` (+ `img/`): um site por nicho.
- `tools/scan-radius.html`: scanner de raios aninhados (`?sites=slug1,slug2`; resultado em `#o`).
- `serve.js`: servidor estático. `README.md`: visão geral.

## Os 37 sites (slug)
advogado, saude, beleza, designer, musico, fotografo, personal, restaurante, imoveis, contador, infoproduto, ecommerce, hospital, psicologo, dermato, veterinario, fisio, orto, otica, arquiteto, construtora, coach, agencia, financas, idiomas, casamento, buffet, pousada, viagens, tatuagem, academia, floricultura, joalheria, livraria, cafeteria, bike, escola-arte.

## Regras do projeto (decididas pelo usuário)
1. Sites de página única, pt-BR, humanizados, muito motion design, seções sticky/sobrepostas; **estética e estrutura diferentes em cada site**. WebGL/Three.js só quando fizer sentido.
2. **Higgsfield só para imagens, nunca para 3D.** 3D = WebGL/Three.js procedural.
3. Bolo 3D (restaurante): mostra o bolo cortado com recheio, texturas de alta fidelidade; **sem opção "Desenho"**.
4. Fotos de pratos/imóveis/etc. são imagens de exemplo geradas por IA (aviso no rodapé).
5. **Raio aninhado concêntrico:** raio interno = max(6px, raio externo − padding − borda). Use variáveis CSS e `calc()`. Conferir com `tools/scan-radius.html`.
6. Sempre manter o índice com miniatura de cada site.

## Log do que foi feito
- Criados 12 sites originais e depois 25 novos por nicho (sessões em segundo plano), todos mantidos.
- Bolo 3D procedural em Three.js (`sites/restaurante/cake3d.js`), no lugar do GLB gerado por IA (removido).
- Rodapés com aviso de imagens de exemplo (beleza, imoveis, restaurante).
- Índice raiz com miniaturas ao vivo.
- Backup: commit no GitHub (repo privado, depois público) e zips no Drive.
- Varredura de raios nos 37 sites: 130 achados, corrigidos em 24 sites por 7 sessões; reescaneado: sobrou 1 achado proposital (`#ring` no dermato, 390px). Commit `02d95ab`.
- GitHub Pages ligado na `main` (pasta raiz).

## Pendências / não verificado
- Número de WhatsApp é de exemplo (`5500000000000`): trocar nos sites antes de divulgar.
- Conferência visual das correções de raio foi parcial; o scanner cobre tudo.
- Não testados: larguras de tablet, `prefers-reduced-motion` em todos, áudio e menu hambúrguer da escola-arte, tatuagem em revisão final.
- Texto "O desenho muda na hora" no montador de bolo ainda diz "desenho" (opcional trocar por "O bolo muda na hora").
- Créditos do Higgsfield estavam baixos (~100).
