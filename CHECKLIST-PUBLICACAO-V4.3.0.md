# Checklist de publicação — Reino de Aethra v4.3.0

## Antes da publicação

- [ ] Fazer backup do repositório atual.
- [ ] Não substituir nem remover `config.js`.
- [ ] Preservar todas as pastas e imagens existentes em `assets/`.

## Arquivos

- [ ] Substituir `index.html`.
- [ ] Substituir `app.js`.
- [ ] Substituir `styles.css`.
- [ ] Substituir `assets/js/aethra-dice-3d.js`.
- [ ] Adicionar `assets/dice/d10_pentagonal_bipyramid.stl`.
- [ ] Adicionar `assets/dice/d20_ixalan.stl`.
- [ ] Adicionar `assets/dice/d20_ixalan_faces.json`.
- [ ] Adicionar `preview-dados-3d.html` na raiz.
- [ ] Fazer commit e aguardar a publicação do GitHub Pages.

## Testes após publicar

- [ ] Fazer `Ctrl + F5` no computador e reabrir o site no celular.
- [ ] Abrir Configurações e testar os quatro temas.
- [ ] Abrir `/preview-dados-3d.html`.
- [ ] Testar D10 com 1 e vários dados.
- [ ] Testar D20 e conferir a correspondência da placa superior com o resultado.
- [ ] Testar D4, D6, D8 e D12 para confirmar o funcionamento dos modelos gerados.
- [ ] Testar D20 público em duas janelas/dispositivos.
- [ ] Testar uma rolagem universal pública e outra privada.
- [ ] Confirmar que o fallback textual aparece se WebGL não estiver disponível.

## Supabase

- [ ] Nenhuma ação necessária. Esta versão não inclui SQL nem altera funções, políticas ou tabelas.
