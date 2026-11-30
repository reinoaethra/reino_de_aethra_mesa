# Reino de Aethra — Guia dos recursos v4.3.0

## Biblioteca de dados 3D

A v4.3.0 adiciona modelos STL ao palco tridimensional das rolagens. O sistema continua calculando os resultados antes de iniciar a animação; a física e a orientação visual apenas apresentam o valor já determinado.

### Modelos reais incluídos

| Dado | Modelo utilizado | Detalhes |
|---|---|---|
| D10 | `d10_pentagonal_bipyramid.stl` | Bipirâmide pentagonal fechada, com 10 faces triangulares. |
| D20 | `d20_ixalan.stl` | Modelo Ixalan detalhado, com 6.750 triângulos e relevos nas faces. |

O D20 acompanha um arquivo de metadados geométricos, `d20_ixalan_faces.json`, com centros, normais e vértices de suporte das 20 faces. As placas numeradas são posicionadas sobre as faces e associadas ao valor oficial da rolagem. Isso assegura que o número mostrado na face voltada para cima corresponda ao resultado calculado, mesmo que a numeração em relevo do modelo original tenha outra disposição.

### Dados sem STL

D4, D6, D8 e D12 continuam utilizando geometrias poliédricas construídas pelo Three.js. Elas mantêm numeração nas faces, colisões, rotação, resultado e temas. Não é necessário ter STL para que esses dados funcionem.

Quando novos arquivos forem fornecidos, os modelos podem ser incluídos à biblioteca sem substituir o fluxo de rolagem, desde que sejam preparados os metadados de faces e colisão correspondentes.

## Temas visuais

O menu **Configurações → Aparência dos dados** permite selecionar:

- **Ixalan bronze:** acabamento bronze escuro, medalhões escuros e numeração dourada. É o tema inicial.
- **Ouro de Aethra:** corpo em ouro e numeração dourada clara.
- **Obsidiana:** corpo grafite escuro, detalhes frios e numeração azul-prateada.
- **Prata glacial:** corpo prateado, medalhões azulados e numeração clara.

A preferência é local ao navegador. Isso permite que cada participante personalize a aparência sem alterar o dado, a fórmula ou o resultado exibido aos demais.

## Como as rolagens funcionam

1. O sistema determina os valores e registra/publica o resultado conforme a modalidade de rolagem.
2. O palco 3D recebe o tipo de dado e o valor que precisa mostrar.
3. O módulo carrega o STL local, quando disponível, ou constrói a geometria de reserva.
4. A simulação física anima os dados sobre a mesa vista de cima.
5. A face correspondente ao valor final é orientada para a câmera e identificada por sua placa numérica.
6. A interface apresenta o total e a composição da rolagem.

A animação não sorteia novamente e não altera o resultado registrado. Rolagens públicas continuam com os mesmos valores para todos; cada tela pode usar o tema visual escolhido localmente. Rolagens privadas continuam restritas à interface que as recebeu.

## Desempenho

O modelo do D20 mantém os detalhes de superfície na renderização, mas utiliza um colisor convexo simplificado de 12 vértices na física. Assim, a simulação não precisa calcular colisões em milhares de triângulos gravados. D10 utiliza o colisor convexo correspondente à bipirâmide.

O motor limita a resolução do canvas e usa fallback cinemático 3D caso o mecanismo físico não carregue. Se WebGL 2 estiver indisponível, a interface mantém o resultado textual da rolagem.

## Página de demonstração

`preview-dados-3d.html` permite escolher o tipo de dado, quantidade, bônus, tema e descrição. Ela faz rolagens locais de demonstração e não grava eventos na campanha.
