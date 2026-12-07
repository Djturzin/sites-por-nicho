# Sites por nicho

37 sites single-page em pt-BR, cada um com conceito, layout e interações próprios (HTML/CSS/JS estático; GSAP, ScrollTrigger e Lenis por CDN; Three.js por CDN quando há 3D).

- `index.html`: índice com miniatura ao vivo de cada site, filtro por categoria e busca.
- `sites/<nicho>/`: cada site (`index.html`, `style.css`, `main.js`, mais `img/` quando há fotos).
- `serve.js`: servidor estático local.
- `_v1/`: primeira versão dos 12 sites originais (histórico).
- `build.js`, `data.js`, `shared/`: gerador da v1. **Não rode `build.js`**: ele sobrescreve os sites atuais.

## Rodar localmente

```
node serve.js            # http://127.0.0.1:8080
PORT=3000 node serve.js  # outra porta
```

Abra o índice e clique em um cartão. É preciso estar online (as bibliotecas vêm de CDN).

## Observações

- Todas as marcas, números, depoimentos e endereços são fictícios. WhatsApp é placeholder (`5500000000000`).
- As fotos do fotógrafo, restaurante, beleza e imóveis são imagens de exemplo geradas por IA.
- O bolo 3D do restaurante é procedural em Three.js (`sites/restaurante/cake3d.js`).

## Raio aninhado (regra do projeto)

Elemento arredondado dentro de outro arredondado deve ser **concêntrico**:

```
raio-interno = max(6px, raio-externo − padding − borda)
```

No CSS: `border-radius: max(6px, calc(var(--r) - var(--pad) - var(--bw, 0px)))`. Para checar todos os sites, abra `tools/scan-radius.html` (ou `?sites=slug1,slug2`) com o servidor rodando; ele lista quem passou do raio ideal.
