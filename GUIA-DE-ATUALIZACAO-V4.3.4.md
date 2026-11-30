# Reino de Aethra — atualização v4.3.4

## Retratos dos NPCs

Esta atualização completa a galeria visual dos sete personagens não jogáveis principais. Foram adicionados retratos próprios para:

- **Capitã Maera Voss** — comandante da guarda portuária, retratada diante do porto e de navios sob céu tempestuoso.
- **Arquivista Vaelis** — estudioso élfico dos arquivos de cristal, com vestes arcanas e um tomo luminoso.
- **Oráculo Asha** — voz do Templo Solar, com adornos solares e colunas douradas ao fundo.
- **Mestre Ferreiro Brann** — guardião das Forjas Antigas, em sua oficina entre brasas e ferramentas.

Ilyra Avelorn, Tovin Ferromar e Irmão Cael mantêm seus retratos já existentes. Os sete NPCs agora usam a mesma estrutura de exibição: lista de personagens encontrados, janela de diálogo, exploração do mundo e painel do mestre.

## Instalação no GitHub Pages

1. Baixe e extraia `reino-de-aethra-atualizacao-v4.3.4.zip`.
2. No repositório do site, substitua `index.html` e `app.js` pelos arquivos da atualização.
3. Envie a pasta `assets/portraits/` com os quatro novos arquivos. Se a pasta já existir, **adicione** os arquivos; não apague os retratos anteriores.
4. Preserve `config.js`, os arquivos de mapas, os demais retratos e os arquivos já existentes em `assets/dice/`.
5. Faça commit e aguarde a publicação do GitHub Pages.
6. Abra o site e atualize com `Ctrl + F5`.

## Banco de dados e compatibilidade

- Nenhuma migração SQL.
- Nenhuma alteração necessária no Supabase.
- Nenhuma alteração no estado salvo das campanhas.
- Não substitua nem publique `config.js` a partir deste pacote.

## Arquivos novos

- `assets/portraits/npc-maera.webp`
- `assets/portraits/npc-vaelis.webp`
- `assets/portraits/npc-asha.webp`
- `assets/portraits/npc-brann.webp`
