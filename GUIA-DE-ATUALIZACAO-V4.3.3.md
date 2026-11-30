# Reino de Aethra — atualização v4.3.3

## Objetivo

A v4.3.3 acrescenta dois temas de escrita para os dados 3D e entrega o **Livro dos Dados**, que funciona como índice ilustrado para decifrar todos os símbolos.

## Novos temas

- **Runas de Aethra**: 20 glifos angulares autorais, cada um representando diretamente um valor de 1 a 20.
- **Numerais Élficos**: 20 glifos curvos autorais, cada um representando diretamente um valor de 1 a 20.

A escrita é somente visual. Os valores, modificadores, fórmulas e resultados não mudam. Após a animação, o painel continua mostrando o resultado em algarismos comuns. O D20, o Rolador Universal, as rolagens públicas e as reservadas usam o tema local escolhido no dispositivo.

## Instalação pelo GitHub (sem Node.js)

1. Baixe e extraia o ZIP da v4.3.3.
2. No repositório do GitHub Pages, substitua `index.html`, `app.js` e `styles.css` pelos arquivos do pacote.
3. Substitua `assets/js/aethra-dice-3d.js`.
4. Adicione `assets/js/aethra-number-scripts.js`.
5. Adicione `assets/dice/aethra-number-scripts.json`.
6. Preserve os arquivos STL e metadados já existentes em `assets/dice/` (D6, D10, D12 e D20).
7. Preserve `config.js`, mapas e demais arquivos do projeto.
8. Faça commit e aguarde a publicação do GitHub Pages. Depois, recarregue o site com `Ctrl + F5`.

**Não há migração SQL nem alteração do Supabase nesta versão.** A seleção do tema é salva localmente em cada dispositivo.

## Livro dos Dados

O PDF e o DOCX editável estão na pasta `books/` do pacote. O livro apresenta os 20 símbolos rúnicos e os 20 numerais élficos, com a equivalência numérica de cada um, além de tabelas comparativas e exemplos para D4, D6, D8, D10, D12 e D20.

## Como testar

1. Abra Configurações → Dados.
2. Selecione **Runas de Aethra** e confira a prévia 3D.
3. Selecione **Numerais Élficos** e confira a prévia 3D.
4. Faça uma rolagem D20, uma rolagem universal `2d6` e uma `1d12` em cada tema.
5. Confira que as faces exibem os glifos e que o resultado numérico continua aparecendo no painel depois que os dados param.
6. Repita em outra conta/dispositivo: cada participante pode usar seu próprio tema; a rolagem e seus valores oficiais continuam idênticos.
7. Abra `preview-dados-3d.html` para experimentar os seis temas sem registrar uma rolagem na campanha.

## Requisitos

O visualizador usa WebGL 2 e importa Three.js/Rapier por CDN, conforme as versões anteriores. Se WebGL ou o CDN estiver bloqueado, o jogo mantém o resultado textual; os dados não perdem seu valor oficial.
