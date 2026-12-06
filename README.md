# Eduardo May Argenta — página pessoal e currículo

**No ar: https://argentaa.github.io/**

Página única em HTML e CSS, sem JavaScript e sem framework. Uma coluna de leitura, texto em serifa, capturas reais dos sistemas. Tema escuro fixo (`#101010`).

O currículo fica em `curriculo.html` (fonte) e `curriculo.pdf` (uma página A4, gerada a partir do HTML).

## Rodar local

```bash
cd portfolio-argenta
python3 -m http.server 8777
# abra http://127.0.0.1:8777
```

## Estrutura

```
index.html      página pessoal: trabalho, notas, sobre, contato
styles.css      uma coluna, sem animação, responsivo
curriculo.html  currículo em A4 para impressão
curriculo.pdf   PDF de uma página (gerado do HTML)
assets/         argelog.webp, chefito.webp, seberi.webp, seberi-mapa.webp,
                portal.webp, dental.webp, og.jpg
```

## O que está na página

- **Trabalho**: lista de 10 projetos com setor, descrição curta e stack.
- **Notas**: cinco textos sobre Argelog, Chefito (painel + WhatsApp), Seberi+Limpa, Portal da Procuradoria e Dental IA, cada um com captura e legenda.
- **Sobre** e **contato** em prosa, sem cards.
- **Currículo em PDF** no menu e no contato.

## Regenerar o PDF do currículo

```bash
/root/.hermes/tools/chromium-1254/chrome-linux64/chrome \
  --headless=new --no-sandbox --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=curriculo.pdf file:///workspace/portfolio-argenta/curriculo.html
pdfinfo curriculo.pdf | grep Pages   # deve ser 1
```

Se passar de uma página, ajuste `font-size` do `body` ou as margens `h2`/`.entry` no CSS embutido de `curriculo.html`.

## Como editar

| Quero mudar | Onde |
|---|---|
| Introdução e formação | `index.html`, seção `.intro` |
| Projetos da lista | `index.html`, `.worklist` |
| Textos das notas | `index.html`, `#notas` |
| Contato | `index.html`, `#contato` + JSON-LD no `<head>` |
| Cores e medida | `styles.css`, `:root` (`--bg`, `--text`, `--measure`) |
| Currículo | `curriculo.html` e regerar o PDF |

## Deploy

GitHub Pages, repositório `Argentaa/argentaa.github.io`, branch `main` na raiz. Cada `git push` republica em ~1 minuto.

## Pendências conscientes

- E-mail público: `eduardoma890@gmail.com` (veio do histórico do git).
- A captura do Argelog é do código atual rodando localmente, com dados de demonstração; a faixa amarela na imagem avisa.
- A captura do Chefito é o painel de pedidos (`Dashboard-Restaurante-Github`) rodando local com Postgres descartável e dados de demonstração; nenhum dado de cliente real foi usado.
- Dental usa captura de outubro de 2026; Seberi+Limpa, de dezembro de 2026 (app em produção, localização no centro de Seberi) e o portal, de dezembro de 2026, rodando em instância local com dados fictícios (nenhum dado de cliente).
- O Portal da Procuradoria aparece sem link público.
