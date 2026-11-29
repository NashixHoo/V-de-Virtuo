# ADR-006: Arquitetura dos Módulos Band e Community no VIRTUO

## Contexto
O ecossistema VIRTUO necessita de ambientes colaborativos para bandas (*Virtuo Band*) e conexões sociais/educativas entre músicos (*Virtuo Community*).

## Problema
Como implementar colaboração musical coletiva e interações sociais sem recriar uma rede social genérica ou misturar perfis pessoais com entidades coletivas de bandas?

## Decisão
Implementar os domínios *Band* e *Community* com separação estrita:
1. **Virtuo Band:** Entidades coletivas independentes com membros, papéis (`owner`, `admin`, `member`), agenda de ensaios e repertórios compartilhados da *Library*.
2. **Virtuo Community:** Feed de publicações musicais, interações autenticadas, comentários e descoberta de músicos, respeitando as regras de privacidade e segurança.

## Consequências
- **Positivas:** Organização corporativa e colaborativa de bandas, comunidade focada estritamente em música e rigor no controle de permissões.
- **Negativas:** Nenhuma; arquitetura perfeitamente integrada aos domínios anteriores.
