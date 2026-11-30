# Notas de lançamento — Reino de Aethra v4.3.0

## Objetivo

Ampliar a apresentação das rolagens com modelos 3D fornecidos pelo proprietário do projeto e estabelecer uma biblioteca de dados extensível, com temas locais e geometrias de reserva.

## Novidades

- D10 utiliza a malha STL da bipirâmide pentagonal fornecida.
- D20 utiliza o modelo STL Ixalan detalhado fornecido, preservando seus relevos.
- Metadados geométricos do D20 posicionam as 20 placas de resultado nas faces corretas.
- Colisor simplificado para o D20 reduz o custo físico sem descartar o modelo visual detalhado.
- Quatro temas visuais selecionáveis em Configurações; cada navegador salva sua preferência.
- D4, D6, D8 e D12 continuam utilizando poliedros gerados, sem interromper as rolagens enquanto novos STL não forem disponibilizados.
- Página independente `preview-dados-3d.html` para testar dados e temas sem registrar eventos em uma campanha.
- Fallback de geometria gerada se um modelo STL não puder ser carregado.

## Compatibilidade

- Base funcional: v4.2.9.
- Mantém D20, Rolador Universal, rolagens públicas e privadas e sincronização existente.
- Não modifica campanhas, contas, economia, árvores de habilidades ou tabelas do Supabase.
- Não exige migração SQL, Edge Function, Node.js ou nova configuração no Supabase.
- Preservar `config.js` e os demais arquivos/pastas existentes do repositório.

## Testes

- Sintaxe de `app.js` e do módulo 3D verificada.
- 25 testes automatizados de regressão e recursos aprovados.
- STL D10 verificado como malha fechada com 10 faces triangulares.
- STL D20 verificado com 6.750 triângulos; seus 20 metadados de faces e 12 vértices de suporte foram conferidos.
- A validação final de renderização WebGL deve ser realizada no GitHub Pages, no navegador e nos dispositivos usados pela companhia.

## Limites conhecidos

- Ainda não há arquivos STL fornecidos para D4, D6, D8 ou D12; esses tipos usam geometria gerada.
- A aparência do tema é local a cada dispositivo; os resultados continuam compartilhados.
- O visualizador depende de WebGL 2 e do carregamento de Three.js e Rapier via `esm.sh`.
- O STL D10 recebido é uma bipirâmide pentagonal, não um trapezoedro de dez faces em formato de pipa; o jogo adiciona placas de resultado próprias às dez faces triangulares.
