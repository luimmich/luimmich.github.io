# Lu Immich — Filosofia e Design

[Portfólio em português](https://luimmich.github.io/) · [English version](https://luimmich.github.io/en/)

Portfólio bilíngue de filosofia e design. O Eleventy gera HTML estático com Nunjucks e dados em JSON e JavaScript.

[Guia para agentes](AGENTS.md) · [Onde editar](#onde-editar) · [Público e voz](PRODUCT.md) · [Sistema visual](DESIGN.md)

## Rodar localmente

Use Node.js 24, a mesma versão do GitHub Actions. Na raiz do repositório, execute:

```sh
npm ci
npm start
```

Abra o endereço exibido no terminal (por padrão, `http://localhost:8080/`). O Eleventy acompanha as alterações em `src/` e gera o site em `_site/`. Faça as edições em `src/`.

## Onde editar

| Conteúdo | Arquivos em `src/` |
| --- | --- |
| Destaques da página inicial | `_data/home.json` |
| Publicações, grupos e livro especial | `_data/philosophy.json`, `_data/philosophy_groups.json` e `_data/philosophy_easter.json` |
| Categorias e imagens do arquivo de design | `_data/archive.json` |
| Páginas de projetos e arquivos originais | `pt/project-pages/`, `en/project-pages/` e `assets/project-files/` |
| Currículo e contatos | `_data/about.json`, `_includes/layouts/about.njk` e `_data/site.json` |
| Navegação, textos da interface e metadados | `_data/locales.js` e `_data/site.json` |
| Rotas e estrutura | `pt/`, `en/`, `_includes/base.njk` e `_includes/layouts/` |
| Menu, início e estante | `_includes/menu.js`, `_includes/home.js` e `_includes/philosophy.js` |
| Animações, arquivo e Asterismo | `assets/js/animations.js`, `assets/js/archive.js` e `assets/js/asterism.js` |
| Estilos | `assets/css/style.css` e arquivos por seção em `assets/css/` |

### Adicionar uma publicação

Inclua a obra em `pt` e `en` no arquivo `philosophy.json`. Use o mesmo `id` nas duas versões. Se a obra aparecer na página inicial, use esse identificador nos links de `home.json`: `/filosofia/#id` e `/en/philosophy/#id`. Preserve os identificadores já publicados para manter os links existentes.

### Adicionar um projeto

1. Use as páginas do K01 em [português](src/pt/project-pages/project-k01.njk) e [inglês](src/en/project-pages/project-k01.njk) como modelos. Em cada arquivo, defina `permalink` com a rota da própria página e `translatedUrl` com a rota da tradução.
2. Salve as imagens em `src/assets/project-files/`. Nas páginas, use o shortcode `image` com o caminho relativo a `src/assets/` e uma descrição no idioma da página. A [configuração do Eleventy](.eleventy.js) gera AVIF, WebP e JPEG e interrompe a compilação se faltar o texto alternativo.
3. Em `archive.json`, inclua o projeto na categoria correspondente dos dois idiomas. Confira `url`, `image` e `alt` em cada versão.

## Verificar e publicar

Os testes leem o HTML de `_site/`. Gere o site antes de executá-los:

```sh
npm run build
npm test
```

- [Site](test/site.test.js): links, âncoras, idiomas, entrada, temporizador e PDF do Asterismo.
- [Navegador](test/browser.test.js): menu, arquivo, início, filosofia e contatos em diferentes telas. Sem Chrome no caminho esperado, esses testes são pulados. Defina `CHROME_BIN` com o caminho do executável.

Ao testar `/`, a escolha salva no seletor de idioma tem prioridade. Sem preferência salva, o site mantém o português se o idioma do navegador começar com `pt` e redireciona os demais visitantes para `/en/`. O redirecionamento automático só ocorre na raiz.

O [GitHub Actions](.github/workflows/deploy.yml) publica `_site/` no GitHub Pages após build e testes bem-sucedidos. Disparo por push em `main` ou execução manual.
