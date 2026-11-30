# Reino de Aethra — Guia dos recursos v4.3.1

## Biblioteca STL ampliada

A v4.3.1 passa a utilizar modelos STL para D6 e D12, além dos modelos D10 e D20 que já existiam na v4.3.0.

| Dado | Modelo | Geometria |
|---|---|---|
| D4 | Gerado pela biblioteca | Tetraedro |
| D6 | `d6_ixalan.stl` | Cubo Ixalan chanfrado |
| D8 | Gerado pela biblioteca | Octaedro |
| D10 | `d10_pentagonal_bipyramid.stl` | Bipirâmide pentagonal, 10 faces triangulares |
| D12 | `d12_dodecahedron.stl` | Dodecaedro regular, 12 faces pentagonais |
| D20 | `d20_ixalan.stl` | Icosaedro Ixalan detalhado |

### D6 Ixalan

O STL recebido contém uma malha principal fechada com 1.576 triângulos. Dois pequenos componentes triangulares desconectados foram descartados durante a preparação, sem remover o corpo principal.

O arquivo `d6_ixalan_faces.json` define os seis painéis numerados e os oito vértices compactos usados pelo colisor. Isso evita que os detalhes e relevos do modelo aumentem o custo da simulação física.

### D12 — dodecaedro

O arquivo recebido tinha o nome `decaedro.stl`, mas sua geometria contém 12 faces pentagonais, 20 vértices e 36 triângulos após triangulação. Por isso ele corresponde ao D12, não ao D10.

O arquivo foi incluído como `d12_dodecahedron.stl`. O metadado `d12_dodecahedron_faces.json` contém 12 polígonos pentagonais, seus centros, normais e 20 vértices de suporte para o colisor.

### D10 e D20 preservados

- D10 continua utilizando a bipirâmide pentagonal da versão 4.3.0.
- D20 continua utilizando o STL Ixalan de 6.750 triângulos e seus metadados próprios para as 20 faces.

## Numeração das faces

As faces são associadas aos valores pelo pareamento de normais opostas. A numeração lógica mantém os pares opostos:

- D6: faces opostas somam 7.
- D10: faces opostas somam 11.
- D12: faces opostas somam 13.
- D20: faces opostas somam 21.

Placas numéricas discretas são aplicadas às faces para garantir legibilidade e correspondência com o resultado oficial, mesmo quando a gravação original do STL tem outra disposição ou não é legível em todos os temas.

## Colisão e desempenho

O modelo visual mantém os detalhes do STL. A física não utiliza toda a malha detalhada:

- D6: colisor convexo com oito vértices de suporte.
- D10: usa os vértices do sólido-base.
- D12: colisor com os 20 vértices do dodecaedro.
- D20: colisor simplificado com 12 vértices, evitando colisão em milhares de triângulos de relevo.

D4 e D8 continuam usando geometrias poliédricas geradas e permanecem disponíveis mesmo sem arquivos STL.

## Temas

Os quatro acabamentos existentes continuam disponíveis: Ixalan bronze, Ouro de Aethra, Obsidiana e Prata glacial. Cada participante mantém sua preferência local, sem alterar o resultado ou a aparência escolhida por outros participantes.

## Resultado da rolagem

O sistema calcula e registra o resultado antes de iniciar a animação. O palco 3D apenas apresenta os valores já calculados. Na conclusão, a face voltada à câmera corresponde ao número sorteado, e o total exibido permanece o mesmo em todos os dispositivos para rolagens públicas.

## Limites desta versão

Esta atualização adiciona os dois modelos novos à biblioteca. D4 e D8 permanecem gerados pelo sistema até que sejam fornecidos STL específicos. Outros modelos podem ser incluídos em versões posteriores seguindo a mesma estrutura de malha, metadados de faces e vértices de colisão.
