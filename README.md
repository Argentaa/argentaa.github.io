# Eduardo Argenta — portfólio

**No ar: https://argentaa.github.io/**

Site de portfólio em página única, estático (HTML + CSS + JS), sem build e sem dependência de framework.
Estética editorial escura: tipografia grande, verde-ácido, índice interativo com preview das telas reais e três estudos de caso.

## Rodar local

```bash
cd portfolio-argenta
python3 -m http.server 8777
# abra http://127.0.0.1:8777
```

Não precisa de npm, bundler nem servidor com runtime. Qualquer host estático serve.

## Estrutura

```
index.html      conteúdo e estrutura (uma página)
styles.css      todo o visual, responsivo e prefers-reduced-motion
app.js          relógio, barra de progresso, reveals, preview do índice, cursor
assets/         screenshots dos sistemas + og.jpg (card de compartilhamento)
```

## O que está no site

- **Índice (8 projetos)** com preview flutuante no hover e status (`no ar`, `em uso`, `open source`, `publicado`).
- **3 estudos de caso**: Argelog, Portal da Procuradoria e Dental IA — problema, o que foi construído, resultado.
- **Também construí**: EME Móveis, Atlética UFSM, Conecta Seberi, Hermes Helper, Vida+ UK, Lab Dentista.
- **Método** em 4 passos, **stack** por área e **contato**.

Todos os links externos foram verificados (HTTP 200). Sistemas internos abrem um e-mail pedindo demonstração em vez de um link quebrado.

## Como editar

| Quero mudar | Onde |
|---|---|
| Nome, headline, texto do hero | `index.html`, seção `.hero` |
| Projetos do índice | `index.html`, `#indexList` (cada `<a class="idx">`; `data-img` é o preview) |
| Estudos de caso | `index.html`, seção `.cases` |
| Cards secundários | `index.html`, `.more-grid` |
| E-mail e links | `index.html`, seção `#contato` + JSON-LD no `<head>` |
| Cores | `styles.css`, bloco `:root` (`--ink`, `--bone`, `--lime`) |
| Fontes | `<link>` do Google Fonts no `<head>` |

Para trocar uma screenshot, substitua o arquivo em `assets/` mantendo o mesmo nome (ou atualize o `src`/`data-img`).

## Deploy

Publicado no GitHub Pages: repositório `Argentaa/argentaa.github.io`, branch `main` na raiz.
Cada `git push` na `main` republica em ~1 minuto.

Também funciona em qualquer host estático:

- **GitHub Pages**: já ativo (Settings → Pages, branch `main`, pasta `/`).
- **Netlify / Vercel / Cloudflare Pages**: arraste a pasta ou conecte o repositório; sem comando de build, output `.`.
- **Dokploy/Traefik**: um container `nginx:alpine` com a pasta montada já resolve.

`og:image` e `canonical` já apontam para `https://argentaa.github.io/`. Se mudar de domínio, atualize os dois e o JSON-LD.

## Pendências conscientes

- E-mail no site: `eduardoma890@gmail.com` (veio do histórico do git). Trocar se o contato público for outro.
- Screenshots do Argelog, Portal e EME são de out/2026; vale recapturar se as telas mudaram.
- Nenhum dado de cliente real aparece nas imagens além de nomes de destino e números agregados.