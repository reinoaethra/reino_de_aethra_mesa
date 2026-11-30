# Reino de Aethra v4.3.2 — Guia dos recursos

## 1. Rolagem de D20 com revelação no final

A rolagem continua sendo calculada pelo sistema antes da animação, garantindo que o resultado oficial não dependa da física visual. A mudança desta versão é de apresentação: durante o lançamento, a interface não mostra o número nem classifica o resultado como crítico. Depois que o motor 3D termina a simulação e conclui o assentamento do dado, o painel final revela o valor e a classificação.

Isso vale para o D20 iniciado por **Solicitar Rolagem**, para a **Rolagem do Mestre** e para os resultados naturais de ações de combate que usam o mesmo visualizador.

O Rolador Universal já seguia essa sequência e permanece inalterado: os valores individuais e a soma são exibidos no painel final.

## 2. Configurações em três seções

### Efeito Sonoro

Apresenta uma explicação do que os sons fazem e um controle para ativar ou desativar os efeitos sonoros de dados, combate, confirmações e eventos. A preferência fica salva neste navegador. O volume da Central de Música é independente e continua sendo controlado no próprio painel de música.

### Dados

Apresenta quatro temas:

- Ixalan bronze — acabamento metálico bronze/dourado.
- Ouro de Aethra — acabamento dourado.
- Obsidiana — acabamento escuro com detalhes azulados.
- Prata glacial — acabamento prateado e azul.

Cada cartão mostra uma prévia WebGL estática de um D20 construído com o mesmo STL e os mesmos materiais usados na rolagem. A escolha é salva neste dispositivo e não altera a rolagem ou o número visto pelos outros participantes.

### Conexão

Reúne os campos da URL do projeto e da Publishable key, o botão **Conectar no Supabase** e a ação **Usar modo local**. A tela apresenta também o estado atual da conexão. A opção local remove a configuração salva neste dispositivo e desliga o backend nesta sessão, como no comportamento anterior.

O aviso técnico destacado da tela antiga foi removido. A chave pública continua sendo o campo de conexão utilizado pelo cliente do navegador.

## 3. Privacidade e sincronização

A escolha de tema e a preferência de efeito sonoro são configurações locais. O tema de um jogador não muda o tema escolhido por outro. Resultados públicos continuam sendo compartilhados pela campanha; a animação apenas revela o resultado oficial após o lançamento terminar.

## 4. Limitações da prévia

As miniaturas dos temas são renderizadas em WebGL usando o D20 real do pacote. Navegadores sem WebGL ou redes que bloqueiem a biblioteca 3D podem mostrar a representação de fallback. Isso não altera os cálculos nem os resultados de dados.
