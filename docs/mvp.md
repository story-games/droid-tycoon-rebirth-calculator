# Escopo da v0.1.0 (MVP)

Uma página única (`index.html`) que responde: **"o que eu preciso para renascer, e quais droids ainda vão ser úteis?"**

## Entrada

- **Caminho**: 1 a 6.
- **Nível de renascimento atual**: 0 a 40.
- **Nível alvo**: até onde a pessoa pretende ir neste caminho, no máximo 40. Define o que ainda é útil e o que pode ser vendido.

## Tela

1. **Próximo renascimento**, em destaque: créditos, os 3 droids com a variante mínima e o que é desbloqueado.
2. **O que ainda será pedido** até o nível alvo, com filtro por nome do droid, raridade e variante.
3. **O que pode ser vendido**: droids que não são mais pedidos até o nível alvo (regra em [rebirth-rules.md](rebirth-rules.md#quando-um-droid-pode-ser-vendido)).
4. **Tabelas completas** dos 6 caminhos, com os mesmos filtros.
5. **Como usar**: explicação curta, incluindo como descobrir o próprio caminho.

No nível 40 não há próximo renascimento a mostrar nesta versão. A página deve dizer isso, e não que o jogo acabou.

## Fora do MVP

| Versão | O que entra |
|---|---|
| v0.2.0 | Estoque de droids da pessoa, salvo no `localStorage` |
| v0.3.0 | Níveis acima de 40 |

## Decisões

- O filtro é duplo: raridade (Common a Mythic) e variante (Base a Kyber), porque são conceitos diferentes no jogo.
- "Pode vender" depende do nível alvo escolhido, e não de um limite fixo.
