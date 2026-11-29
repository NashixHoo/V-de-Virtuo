# ADR-005: Arquitetura dos Módulos Learn, Library e Create no VIRTUO

## Contexto
O ecossistema VIRTUO exige três módulos pilares para sustentar a jornada do músico: educação estruturada (*Learn*), biblioteca de cifras e repertórios (*Library*) e ambiente de composição e arranjo (*Create*).

## Problema
Como estruturar esses três domínios sem acoplamento excessivo, garantindo que todos consumam de forma limpa os serviços do *Music Core* (Fase 05)?

## Decisão
Implementar os três domínios de forma independente, consumindo a camada compartilhada do Music Core:
1. **Virtuo Learn:** Cursos e aulas organizados pedagogicamente com acompanhamento de progresso.
2. **Virtuo Library:** Repertórios e cifras com metadados e suporte a alteração de tonalidade em tempo real.
3. **Virtuo Create:** Projetos de composição musical divididos em seções harmônicas e controle de versão.

## Consequências
- **Positivas:** Separação clara de responsabilidades, reutilização da teoria musical e facilidade de manutenção.
- **Negativas:** Nenhuma; a arquitetura respeita rigorosamente o Clean Design System.
