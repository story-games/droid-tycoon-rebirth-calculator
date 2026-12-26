# Backlog

Backlog do Droid Tycoon Rebirth Calculator: uma página única (`index.html`) que ajuda quem joga o
mapa Droid Tycoon, do Fortnite, a ver de quais droids precisa para evoluir.

## Estrutura

- `_epicas/`: épicas (visão e critérios de sucesso). Nunca mudam de pasta.
- `<estado>/<id>/item.md`: itens de trabalho. **O estado do item é a pasta onde ele está.**

Estados: `refining → ready → in-progress → qa → done`, mais as bandejas `blocked` e `cancelled`.

Para mudar o estado, mova a pasta do item com `git mv` e atualize o campo `status:` do `item.md` no
mesmo commit.

## Itens novos

Um item nasce como esboço em `refining/`, sem critérios de aceitação. Os critérios saem do refinamento
com o usuário, uma pergunta de cada vez, e só com eles o item vai para `ready/`.
