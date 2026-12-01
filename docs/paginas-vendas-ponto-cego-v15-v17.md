# Páginas de vendas O Ponto Cego — v15, v16 e v17

Páginas de venda do ingresso O Ponto Cego (12/12, R$ 47), uma versão por variação de copy, com a identidade visual da v11 (`/opc/v11/h1/1/f`).

| Versão | Variação | Dobras | URL local | URL de produção |
|---|---|---|---|---|
| v15 | B — direta | 6 | http://localhost:3000/opc/v15/h1/1/f | https://opcr.aliancadivergente.com.br/opc/v15/h1/1/f |
| v16 | C — média | 9 | http://localhost:3000/opc/v16/h1/1/f | https://opcr.aliancadivergente.com.br/opc/v16/h1/1/f |
| v17 | D — emocional | 6 | http://localhost:3000/opc/v17/h1/1/f | https://opcr.aliancadivergente.com.br/opc/v17/h1/1/f |

O texto de origem está em `docs/ponto-cego-copy-variacoes.txt`.

## Como rodar

```bash
cd blind-spot
npm ci --legacy-peer-deps   # o pnpm-lock.yaml está desatualizado (axios) e falha com --frozen-lockfile
npm run dev
```

Abra uma das URLs locais acima. Os parâmetros da URL (`?utm_source=...`) são repassados para o checkout.

## Estrutura

Cada versão segue o padrão das demais pastas em `app/opc/[version]/`:

```
v15/
  index.tsx            # Formv15: lê o headline da URL e monta o link de checkout
  container.tsx        # ordem das dobras
  headline.tsx         # título do topo por id (h1)
  hero-section.tsx     # Dobra 1
  biography.tsx        # Dobra "Quem conduz"
  footer.tsx           # rodapé da v11
  ui.tsx               # componentes visuais (seções, botão, preço, garantia, FAQ, galeria) e fontes
  fold/                # demais dobras
  config/
    checkout-config.ts       # link Hotmart + repasse de parâmetros
    testimonials-config.ts   # imagens dos depoimentos (public/v15/depoimentos)
```

- Rota registrada em `app/opc/[version]/[headline]/[theme]/[temperature]/[[...slug]]/page.tsx` (`v15`, `v16`, `v17`), **sem** o `SplashScreenOdp`: o splash pré-carrega 3,6 MB de imagens de outras páginas e segurava a página por até 5 s. As demais versões continuam com o splash.
- Cada pasta é independente (como v13/v14): alterar a v15 não muda a v16 nem a v17.

### Dobras por versão

- **v15 (B):** Topo → O problema → O que você leva + depoimentos → Quem conduz → Oferta e garantia → Dúvidas rápidas.
- **v16 (C):** Topo → Não é falta de esforço → O que é o ponto cego + depoimentos → É para você se → Como é o dia → Quem conduz → Oferta → Garantia e fechamento → Dúvidas.
- **v17 (D):** Topo → A cena → Se melhorar, estraga + depoimentos → Quem conduz (1ª pessoa) → O dia e a oferta → A decisão e as dúvidas.

## Visual

- Paleta da v11: fundo `#07232C`, dourado `#C0964B`, creme `#E5E1D1`, rodapé `#104448`, botão em degradê `#008C57 → #00A96B`.
- Fontes: Spectral (títulos) e Bricolage Grotesque (botões) via `next/font/google` em `ui.tsx`; Raleway vem do `app/layout.tsx`.
- Recursos em `public/v15/` (compartilhados pelas três versões). Os fundos vêm de `public/v11/`; as fotos do "Quem conduz" são recortes sem fundo exportados do Figma (0,5×), cortados abaixo dos braços e com a base rente à imagem, para descer por trás da borda rasgada seguinte:

| Arquivo | Origem | Uso |
|---|---|---|
| `hero-desktop.webp` | `bg_primeira_dobra_desktop.png` | fundo do topo no desktop (≥1024px) |
| `hero-ramon-mobile.webp` | recorte do mesmo fundo | foto do Ramon abaixo do botão no celular |
| `paper.webp` | `bg_segunda_dobra_desktop.png` | textura das seções de papel |
| `seal.webp` | idem, selo com fundo transparente | selo decorativo nas seções de papel (desktop) |
| `torn-paper-to-dark.webp` / `torn-dark-to-paper.webp` | idem (o `dark-to-paper` tem a faixa escura transparente) | bordas rasgadas entre seções |
| `ramon-bio-v15.webp` | Figma "Agentes Divergentes", camada `DSC02659 2` (braços cruzados, sério) | "Quem conduz" da v15 |
| `ramon-bio-v16.webp` | Figma, camada `DSC02656 2` (mão no queixo) | "Quem conduz" da v16 |
| `ramon-bio-v17.webp` | Figma, camada `DSC02645 2` (sentado, de frente) | "Quem conduz" da v17 |
| `depoimentos/opc-{31,33..38}.webp` | prints da página WordPress OPC V7 (500×1124, recomprimidos) | galerias de depoimentos |
| `logo.svg` | `public/v11/logo.svg` | rodapé |

- Depoimentos: no celular (<768px) um por vez, na largura do botão (limitado a 85% da altura da tela), com pontos indicando a posição; a partir de 768px, vários lado a lado com rolagem.
- Responsivo: layout de celular até 1023px, desktop a partir de 1024px; o rodapé só vira três colunas a partir de 1024px. Testado em 1440, 1024, 768 e 390px: sem rolagem horizontal, sem sobreposição, CLS 0.
- Títulos com `text-wrap: balance` e parágrafos/listas com `text-wrap: pretty` (no `PageShell`), para evitar palavra sozinha na última linha.
- Desempenho: todas as imagens têm `width`/`height` (espaço reservado antes de carregar); a foto do topo do celular não é baixada no desktop (`<picture>`) e o selo não é baixado no celular (`loading="lazy"` + `hidden`).

## Checkout e rastreamento

- Link: `https://pay.hotmart.com/L108648501A` (o mesmo da página WordPress OPC | OD | V7 | HIP4), igual nas três versões.
- Todos os parâmetros da URL atual são acrescentados ao link do checkout.
- Clique em qualquer botão envia `begin_checkout` ao `dataLayer` (GTM já carregado no layout), com `cta_label` e `page_path`.

## Pendências antes de publicar

1. **"Como assisto?"** — v16: "Online e ao vivo. O acesso chega por e-mail e no grupo do WhatsApp." e v17: "Online e ao vivo." marcados como "a confirmar".
   Ao confirmar, ajuste `a` e remova `pending: true` em `fold/faq-section.tsx` (v16) e `fold/decision-faq-section.tsx` (v17).
2. **Checkout por variação** — com o mesmo link nas três, a separação de vendas depende das UTMs/`src`. Se houver links diferentes, trocar em `config/checkout-config.ts` de cada versão.

## Diferenças de forma em relação ao documento

O texto é o do documento, com estas decisões tomadas na revisão:

- **Removidos:** o vídeo "O Ponto Cego em 1 minuto" (v16), a pergunta "Fica gravado?" (v15, v16, v17) e a galeria "depoimentos de quem assistiu online" da v16 (Dobra 7), que repetia as mesmas imagens da Dobra 3.
- **v16, Dobra 2:** botão "Quero enxergar o meu" completado para "Quero enxergar o meu ponto cego".
- **v17, Dobra 6:** só um botão, depois das dúvidas.

Mudanças apenas de apresentação:

- Linha do topo dividida em marca ("O Ponto Cego", no alto) e linha de data/horário (na v15, logo depois do título, como no documento).
- Preço com espaço ("R$ 47") e "500" riscado.
- "Ramon Galimberti, mentor da Aliança Divergente." dividido em nome (título) e "Mentor da Aliança Divergente.". Nas três versões o nome fica acima da chamada "Quem conduz" (na v17 ele era assinatura no fim do relato).
- Oferta (v15 e v17): cartão com preço e itens, a garantia ao lado (desktop) ou abaixo (celular), e o botão depois da garantia, na ordem do documento. O cartão não tem selo "90% de desconto" (o documento só traz "De R$ 500 por R$ 47" nessas dobras).
- Agenda da v16 ("MANHÃ: … · TARDE: …") em dois cartões.
- Rótulos de dobra usados como chamada pequena: "Quem conduz", "O que é o ponto cego", "Como é o dia"; títulos "Dúvidas rápidas" (v15) e "Dúvidas" (v16, v17).
- Linhas internas do documento não publicadas: "(colocar um X no 500)", "Narrativa: …" da Variação D, "[CONFIRMAR]", "[galeria…]" (inclusive "[galeria: depoimentos de quem assistiu online]") e "[vídeo…]".

## Prompt para continuar no VS Code (Claude Code)

Para aplicar uma nova versão do documento de copy:

```
Contexto: no repositório blind-spot, as páginas de vendas O Ponto Cego estão em
app/opc/[version]/v15 (Variação B), v16 (Variação C) e v17 (Variação D).
Leia docs/paginas-vendas-ponto-cego-v15-v17.md antes de começar.

Tarefa: compare o documento de copy anterior (docs/ponto-cego-copy-variacoes.txt)
com o documento novo que vou colar abaixo. Liste as diferenças por variação e por
dobra. Depois aplique somente as mudanças de texto nos componentes da versão
correspondente (headline.tsx, hero-section.tsx, biography.tsx, fold/*.tsx),
mantendo os componentes de ui.tsx, as classes e a estrutura. Se uma variação
ganhar ou perder dobras, ajuste container.tsx e crie/remova o arquivo em fold/
seguindo o padrão dos existentes. Não altere v11–v14 nem public/v11.
Ao terminar, substitua docs/ponto-cego-copy-variacoes.txt pelo documento novo,
rode npm run dev e confira /opc/v15/h1/1/f, /opc/v16/h1/1/f e /opc/v17/h1/1/f
em 1440, 1024, 768 e 390px.

[cole aqui o documento novo]
```
