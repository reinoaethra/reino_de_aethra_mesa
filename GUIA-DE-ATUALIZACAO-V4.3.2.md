# Reino de Aethra v4.3.2 — Guia de atualização

## O que muda

1. O resultado numérico do D20 deixa de aparecer no título assim que a rolagem é iniciada. Durante o lançamento, a janela mostra apenas “O dado está rolando...”. O valor, a indicação de sucesso crítico/falha crítica e o nome do aventureiro são apresentados no painel final, após a animação 3D terminar.
2. As Configurações foram organizadas em três seções: **Efeito Sonoro**, **Dados** e **Conexão**.
3. A seção Dados apresenta prévias tridimensionais do D20 usando o mesmo STL e os mesmos materiais do tema selecionado. Cada tema pode ser selecionado por cartão.
4. A seção Conexão contém os campos de URL do projeto e Publishable key, o botão para conectar ao Supabase e a opção de usar modo local.
5. O aviso técnico antigo sobre Secret/service_role foi removido da tela de Configurações.

## Arquivos a publicar no GitHub

Extraia o ZIP e, no repositório existente, substitua:

- `index.html`
- `app.js`
- `styles.css`
- `assets/js/aethra-dice-3d.js`
- `preview-dados-3d.html`

Mantenha a estrutura `assets/dice/` e preserve os quatro STL já existentes (D6, D10, D12 e D20) e seus arquivos de metadados. O ZIP inclui esses arquivos para que a pasta seja conferida e reposta se necessário.

No GitHub, use **Add file → Upload files** se preferir enviar os arquivos pelo navegador. Faça commit das alterações e aguarde o GitHub Pages publicar. Depois abra o site e pressione `Ctrl + F5`.

## Configurações depois da atualização

- **Efeito Sonoro:** abre a descrição e o botão para ativar/desativar os sons da mesa.
- **Dados:** mostra quatro temas com prévias 3D. Clique no cartão para aplicar o tema neste dispositivo.
- **Conexão:** preencha a URL e a Publishable key do projeto Supabase e clique em “Conectar no Supabase”. Para trabalhar sem sincronização, clique em “Usar modo local”.

As configurações de tema e som são locais ao navegador. A conexão Supabase continua armazenada conforme o comportamento anterior do projeto.

## Banco de dados

Esta atualização é apenas de interface e apresentação. **Não execute SQL e não altere funções, tabelas, políticas ou Edge Functions do Supabase.**

## Teste recomendado

1. Abra Configurações e entre em Efeito Sonoro. Ative e desative o controle.
2. Abra Dados, aguarde as prévias 3D carregarem e escolha cada tema.
3. Abra Conexão, confirme se a URL e a Publishable key atuais aparecem preenchidas.
4. Teste “Usar modo local” somente se desejar desconectar o Supabase neste dispositivo.
5. Em uma campanha de teste, faça uma rolagem pelo fluxo **Solicitar Rolagem** e outra por **Rolagem do Mestre**. Durante a animação, o valor não deve aparecer no título; ele deve surgir apenas quando o dado parar.
6. Faça uma rolagem universal para confirmar que seu fluxo continua funcionando como antes.

Se a prévia 3D não carregar, verifique se o navegador permite WebGL e se a rede permite acessar os módulos externos e os arquivos `assets/dice/`.
