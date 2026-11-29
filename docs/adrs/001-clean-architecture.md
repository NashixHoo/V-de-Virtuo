# ADR-001: Adoção de Clean Architecture e Domínios Modulares no VIRTUO

## Contexto
O VIRTUO é um ecossistema abrangente de tecnologia musical que engloba ferramentas de áudio em tempo real, educação, criação, colaboração para bandas, redes sociais, lives e um painel de controle corporativo (*Control Center*). À medida que o sistema cresce para suportar Web, Android e iOS, uma arquitetura monomassa sem separação de responsabilidades tornaria o código insustentável.

## Problema
Como estruturar o código-base de forma a garantir manutenibilidade, testabilidade, independência de frameworks externos (como React e Firebase) nas regras de negócio, e clareza na divisão entre domínios empresariais?

## Opções Consideradas
1. **Monolito acoplado em pastas planas (Componentes misturados com lógica de dados e UI):** Descartado por gerar alta manutenibilidade e baixo acoplamento.
2. **Clean Architecture com Camadas Modulares (Domain, Application, Infrastructure, Presentation):** Escolhido por garantir isolamento de domínio, testabilidade de regras de negócio e escalabilidade progressiva.

## Decisão
Adotar **Clean Architecture** combinada com **Domain-Driven Design (DDD)** modular para separar claramente:
- **Domain:** Entidades puras, objetos de valor e regras de negócio sem dependências externas.
- **Application:** Casos de uso, orquestração e DTOs.
- **Infrastructure:** Integrações técnicas (Firebase, Firestore, Storage, Web Audio API, HTTP).
- **Presentation:** Telas, componentes visuais e Design System.

## Consequências
- **Positivas:** Alta coesão, facilidade para escrever testes unitários de domínio, clareza na adição de novos módulos nas fases seguintes.
- **Negativas:** Leve aumento inicial de boilerplate, compensado pela previsibilidade arquitetural.

## Alternativas Descartadas
- Microserviços (desnecessários na escala atual e prematuros).
