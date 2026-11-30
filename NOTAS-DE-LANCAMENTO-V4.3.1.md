# Reino de Aethra — Notas de lançamento v4.3.1

## Destaques

- Adicionado o D6 Ixalan por STL, com malha principal fechada e seis faces numeradas.
- Adicionado o D12 por STL, utilizando o dodecaedro fornecido no arquivo `decaedro.stl`.
- Criados metadados específicos para faces e colisores compactos de D6 e D12.
- Mantidos os modelos STL D10 e D20 da v4.3.0.
- Atualizada a página `preview-dados-3d.html` para documentar os quatro modelos importados.
- Atualizadas as chaves de cache para v4.3.1.

## Observação sobre o arquivo decaedro.stl

Embora o nome do arquivo de origem seja `decaedro.stl`, a inspeção da malha encontrou 12 faces pentagonais e 20 vértices. O sólido é um dodecaedro regular e foi associado ao D12.

## Compatibilidade

- Atualização incremental sobre v4.3.0.
- Sem alteração no Supabase.
- Sem migração SQL.
- Sem mudança nas fórmulas ou no cálculo dos resultados.
- Temas locais preservados.
- Fallback geométrico preservado para D4 e D8 e para falhas de carregamento STL.

## Validação realizada

- D6: 1.576 triângulos no STL de produção, malha principal fechada, 6 metadados de face e 8 vértices de suporte.
- D10: 10 triângulos, malha fechada.
- D12: 36 triângulos, malha fechada, 12 faces pentagonais e 20 vértices de suporte.
- D20: 6.750 triângulos no STL original e 20 metadados de face.
- Sintaxe de `app.js` e do motor 3D verificada.
- Teste automatizado `v431-stl-dice-library-tests.cjs` aprovado.
