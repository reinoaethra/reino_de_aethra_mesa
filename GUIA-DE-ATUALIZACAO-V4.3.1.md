# Reino de Aethra — Guia de atualização v4.3.1

## Objetivo

A v4.3.1 amplia a Biblioteca de Dados 3D com dois modelos STL enviados pelo usuário: um D6 Ixalan e um sólido de 12 faces identificado no arquivo original como `decaedro.stl`. A análise geométrica confirma que esse segundo modelo é um **dodecaedro regular**, portanto foi integrado como D12.

A atualização é incremental sobre a v4.3.0. Não altera campanhas, contas, regras, tabelas, funções SQL ou configurações do Supabase.

## Arquivos que devem ser publicados

Substitua os seguintes arquivos na raiz do repositório:

- `index.html`
- `app.js`
- `styles.css`
- `assets/js/aethra-dice-3d.js`

Adicione ou atualize os seguintes arquivos mantendo exatamente a estrutura de pastas:

```text
assets/
  dice/
    d6_ixalan.stl
    d6_ixalan_faces.json
    d10_pentagonal_bipyramid.stl
    d12_dodecahedron.stl
    d12_dodecahedron_faces.json
    d20_ixalan.stl
    d20_ixalan_faces.json
  js/
    aethra-dice-3d.js
preview-dados-3d.html
```

Os arquivos D10, D20 e seus metadados já existentes devem ser mantidos. O pacote inclui cópias atualizadas para facilitar a publicação, mas a pasta `assets/dice/` deve continuar contendo todos os quatro modelos.

## Publicação pelo GitHub, sem Node.js

1. Baixe e extraia o ZIP.
2. Abra o repositório do Reino de Aethra no GitHub.
3. Substitua `index.html`, `app.js`, `styles.css` e `assets/js/aethra-dice-3d.js`.
4. Envie os arquivos STL e JSON para `assets/dice/`, criando a pasta caso necessário.
5. Envie `preview-dados-3d.html` para a raiz do repositório.
6. Faça o commit das alterações.
7. Aguarde a publicação do GitHub Pages e abra o site com recarga forçada (`Ctrl + F5`).

**Não substitua:** `config.js`, mapas, imagens, dados da campanha ou a pasta `supabase/`.

## Como testar

Abra a página:

`https://reinoaethra.github.io/reino_de_aethra_mesa/preview-dados-3d.html`

Teste, nesta ordem:

1. `1d6`: deve carregar o corpo STL Ixalan e apresentar uma das seis faces numeradas.
2. `1d12`: deve carregar o dodecaedro STL e mostrar a face final correta.
3. `1d10`: confirme que a bipirâmide pentagonal continua funcionando.
4. `1d20`: confirme que o D20 Ixalan mantém seus relevos e numeração.
5. `2d6` e `2d12`: confira a apresentação de vários dados.
6. Troque os quatro temas e repita os testes.
7. Repita em computador e celular.

A animação apresenta o valor sorteado pelo sistema; ela não realiza um segundo sorteio. As placas numéricas são posicionadas por metadados das faces, e a colisão usa apenas os vértices compactos do sólido-base.

## Banco de dados

Não execute SQL. Não há migração para a v4.3.1.

## Requisitos e observações

- Requer WebGL 2 e acesso aos módulos externos usados pelo motor 3D.
- Os modelos STL e os arquivos JSON são carregados localmente pelo GitHub Pages.
- Se um modelo ou seus metadados não puderem ser carregados, o sistema mantém o fallback geométrico da biblioteca.
- O D6 enviado tinha dois pequenos componentes triangulares desconectados; para a biblioteca foi preservado o corpo principal fechado e removidos esses fragmentos isolados.
- O arquivo `decaedro.stl` contém um sólido de 12 faces pentagonais e foi renomeado para `d12_dodecahedron.stl` no pacote para evitar ambiguidade.
