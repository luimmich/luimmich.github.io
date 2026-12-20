# Lu Immich · Eleventy + Nunjucks

Edite `src/`; `_site/` é gerado. Mantenha PT e EN em paridade, inclusive links, `alt` e nomes acessíveis. Preserve URLs e IDs publicados.

## Leia só o necessário

- Conteúdo ou nova página → [mapa do README](readme.md#onde-editar). Comece pelo dado ou por um projeto equivalente.
- Público, voz ou prioridades → [PRODUCT.md](PRODUCT.md).
- Interface → seção relevante de [DESIGN.md](DESIGN.md#components) e CSS correspondente. Valores exatos no YAML inicial.
- Build, imagens ou cópia de arquivos → `.eleventy.js`.

Em `src/`, rotas ficam em `pt/` e `en/`; layouts em `_includes/layouts/`. Procure scripts embutidos em `_includes/` e externos em `assets/js/`. Evite carregar arquivos gerados, bibliotecas minificadas e históricos de auditoria.

## Validação

Node 24. Na primeira instalação: `npm ci`. Após mudar o site: `npm run build` antes de `npm test`. Confira testes pulados: `test/browser.test.js` precisa do Chrome (`CHROME_BIN`).
