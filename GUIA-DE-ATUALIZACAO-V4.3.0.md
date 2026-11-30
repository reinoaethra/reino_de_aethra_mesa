# Reino de Aethra — Guia de atualização v4.3.0

## Objetivo

A v4.3.0 introduz uma biblioteca de modelos 3D locais para os dados fornecidos pelo proprietário do projeto. O D10 passa a utilizar a malha STL de uma bipirâmide pentagonal e o D20 utiliza o modelo STL Ixalan detalhado. Os demais dados continuam funcionando com as geometrias poliédricas geradas pelo motor 3D, até que novos modelos STL sejam disponibilizados.

## Antes de publicar

1. Faça uma cópia do repositório atual.
2. Preserve `config.js` e toda a pasta `assets/` que já existe.
3. Não execute novamente migrações SQL de versões anteriores. A v4.3.0 não exige alterações no Supabase.

## Arquivos a substituir

Na raiz do repositório GitHub Pages, substitua:

- `index.html`
- `app.js`
- `styles.css`

Substitua também:

- `assets/js/aethra-dice-3d.js`

## Arquivos novos

Adicione estes arquivos, mantendo exatamente os caminhos e nomes:

- `assets/dice/d10_pentagonal_bipyramid.stl`
- `assets/dice/d20_ixalan.stl`
- `assets/dice/d20_ixalan_faces.json`
- `preview-dados-3d.html` na raiz do site

Se a pasta `assets/dice/` ainda não existir, crie-a. Não altere a pasta `assets/maps/`, retratos, miniaturas, músicas ou demais imagens existentes.

## Publicação pelo site do GitHub (sem Node.js)

1. Abra o repositório do Reino de Aethra no GitHub.
2. Entre em `index.html`, `app.js` e `styles.css`; substitua o conteúdo pelos arquivos correspondentes do pacote e salve.
3. Para o módulo, abra `assets/js/aethra-dice-3d.js` e substitua o conteúdo.
4. Use **Add file → Upload files** para enviar os três arquivos de `assets/dice/`, mantendo o caminho `assets/dice/`.
5. Envie `preview-dados-3d.html` para a raiz do repositório.
6. Faça commit das alterações e aguarde a publicação do GitHub Pages.
7. Abra o site e faça uma recarga forçada com `Ctrl + F5`. Em celular, feche a aba antiga e abra o site novamente.

## Selecionar o tema dos dados

1. Entre no Reino de Aethra.
2. Abra **Configurações** (ícone de engrenagem).
3. Localize **Aparência dos dados**.
4. Escolha um dos quatro acabamentos: Ixalan bronze, Ouro de Aethra, Obsidiana ou Prata glacial.
5. A escolha fica salva apenas naquele navegador/dispositivo. Cada participante pode escolher seu próprio tema; os valores das rolagens públicas permanecem iguais para todos.

## Conferir os modelos

Após a publicação, abra a página de teste no endereço do seu site:

`/preview-dados-3d.html`

Exemplo de endereço completo, caso o repositório continue publicado no mesmo caminho:

`https://reinoaethra.github.io/reino_de_aethra_mesa/preview-dados-3d.html`

Experimente D10, D20 e também D4, D6, D8 e D12. O teste da página é local e não publica resultados na campanha.

## Compatibilidade e observações

- Não é necessário executar SQL, configurar Edge Functions, instalar Node.js ou alterar qualquer chave do Supabase.
- O visualizador requer navegador com WebGL 2 e acesso à rede para carregar Three.js e Rapier a partir de `esm.sh`.
- Os arquivos STL D10 e D20 são carregados do próprio GitHub Pages, não de um serviço externo.
- O D20 mantém sua malha detalhada de 6.750 triângulos para renderização. A física usa 12 vértices da forma-base para reduzir o custo de colisão.
- O D10 fornecido é uma bipirâmide pentagonal de 10 faces triangulares. As placas numéricas são geradas pelo jogo e associadas às faces para que o resultado oficial fique legível.
- O D4, D6, D8 e D12 ainda usam os modelos poliédricos gerados pelo motor. A ausência de STL não impede as rolagens.
- Se um STL não carregar, o motor utiliza uma geometria gerada de reserva para que a rolagem continue disponível.

## Reversão

Se precisar voltar temporariamente, restaure do backup os arquivos substituídos e remova apenas os três arquivos adicionados em `assets/dice/` e `preview-dados-3d.html`. Não remova os demais conteúdos da pasta `assets/`.
