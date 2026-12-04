# Eduardo Argenta — portfólio

**No ar: https://argentaa.github.io/**

Página única, estática (HTML + CSS + JS), sem build e sem framework.
Tema escuro por padrão: fundo carvão quente, texto osso, um vermelho de acento, títulos em grotesk e texto corrido em serifa de jornal.

## Rodar local

```bash
cd portfolio-argenta
python3 -m http.server 8777
# abra http://127.0.0.1:8777
```

Não precisa de npm, bundler nem servidor com runtime.

## Estrutura

```
index.html      conteúdo e estrutura (uma página)
styles.css      todo o visual, responsivo e prefers-reduced-motion
app.js          relógio, barra de progresso, reveals, preview do índice, cursor
assets/         screenshots dos sistemas, conversa do Chefito e og.jpg
```

## O que está no site

- **Índice com 9 projetos**, setor na margem e preview flutuante da tela real no hover.
- **4 estudos de caso**: Argelog, Chefito, Portal da Procuradoria (sem link público) e Dental IA.
- **Chefito** com painel da bateria de testes e uma conversa de teste lado a lado.
- **Outros trabalhos** em lista com linhas pontilhadas: Atlética, Conecta Seberi, Lab Dentista, Hermes Helper, Vida+ UK, Vital Compliance, Certificados.
- **Como eu trabalho** em prosa, stack em lista de definição, contato direto.

Sistemas internos abrem um `mailto` pedindo demonstração, nunca um link que 404.

## Como editar

| Quero mudar | Onde |
|---|---|
| Nome, headline, texto do hero | `index.html`, seção `.hero` |
| Projetos do índice | `index.html`, `#indexList` (`data-img` é o preview) |
| Estudos de caso | `index.html`, seção `.cases` |
| Lista secundária | `index.html`, `.rows` |
| E-mail e links | `index.html`, `#contato` + JSON-LD no `<head>` |
| Cores | `styles.css`, `:root` (`--paper`, `--ink`, `--accent`) |
| Fontes | `<link>` do Google Fonts no `<head>` |

O preview do Chefito (`assets/chefito.webp`) é uma captura do próprio bloco de conversa: se mudar as mensagens no HTML, vale regerar a imagem.

## Deploy

Publicado no GitHub Pages: repositório `Argentaa/argentaa.github.io`, branch `main` na raiz.
Cada `git push` na `main` republica em ~1 minuto.

Também funciona em qualquer host estático. `og:image` e `canonical` apontam para `https://argentaa.github.io/`.

## Pendências conscientes

- E-mail no site: `eduardoma890@gmail.com` (veio do histórico do git). Trocar se o contato público for outro.
- A print do Argelog foi capturada do código atual rodando localmente, com dados de demonstração (a faixa amarela na imagem avisa isso).
- O painel do Chefito é o relatório real da bateria e2e de setembro de 2026.
- Portal, EME e Dental usam capturas de outubro/novembro de 2026.
- A conversa do Chefito é um trecho editado de um teste real, com nome e endereço fictícios.
- Nenhum dado de cliente real aparece nas imagens além de nomes de destino e números agregados.