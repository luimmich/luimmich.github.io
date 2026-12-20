# Lu Immich — Filosofia e Design

[Portfólio em português](https://luimmich.github.io/) · [English version](https://luimmich.github.io/en/)

O site reúne publicações de filosofia, projetos de design e currículo. O Eleventy gera páginas estáticas a partir de templates Nunjucks e dados em JSON e JavaScript.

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
| Publicações e grupos de filosofia | `_data/philosophy.json` e `_data/philosophy_groups.json` |
| Categorias e imagens do arquivo de design | `_data/archive.json` |
| Páginas de projetos e arquivos originais | `pt/project-pages/`, `en/project-pages/` e `assets/project-files/` |
| Currículo e contatos | `_data/about.json`, `_includes/layouts/about.njk` e `_data/site.json` |
| Navegação, textos da interface e metadados | `_data/locales.js` e `_data/site.json` |
| Estrutura compartilhada, estilos e interações | `_includes/base.njk`, `_includes/layouts/`, `assets/css/` e `assets/js/` |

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

A [suíte de testes](test/site.test.js) verifica links internos, âncoras, idioma dos links e animação de entrada. Também testa o temporizador e a exportação de PDF do Asterismo. Confira os textos e as imagens nas duas versões.

Ao testar `/`, a escolha salva no seletor de idioma tem prioridade. Sem preferência salva, o site mantém o português se o idioma do navegador começar com `pt` e redireciona os demais visitantes para `/en/`. O redirecionamento automático só ocorre na raiz.

Cada push para `main` aciona o [fluxo de publicação](.github/workflows/deploy.yml). Ele instala as dependências, gera o site, executa os testes e publica `_site/` no GitHub Pages se as etapas anteriores passarem. Também é possível iniciá-lo manualmente pelo GitHub Actions.

Consulte [PRODUCT.md](PRODUCT.md) para entender o público e as prioridades editoriais e [DESIGN.md](DESIGN.md) para conferir tipografia, componentes e comportamento responsivo.
