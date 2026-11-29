# ADR-002: Fundação de Identidade, Perfis, Organizações e RBAC/ABAC no VIRTUO

## Contexto
O ecossistema VIRTUO exige que uma pessoa possua uma única identidade principal inalterável, podendo administrar múltiplos perfis pessoais (ouvinte, músico, professor, produtor, etc.) e participar de entidades coletivas (bandas, estúdios, escolas) com papéis distintos (`owner`, `admin`, `member`), além de manter separação estrita entre usuários e identidades corporativas internas (como `founder_ceo`).

## Problema
Como estruturar a identidade, autenticação e autorização para garantir que permissões administrativas internas nunca sejam vazadas para o frontend ou usurpadas por perfis públicos?

## Decisão
Implementar um modelo em camadas:
1. **Identidade Principal:** Imutável, vinculada a credenciais de autenticação.
2. **Perfis Pessoais Múltiplos:** Alternáveis sem reautenticação e sem alterar privilégios.
3. **Organizações Independentes:** Entidades coletivas com papéis estritos (`owner`, `admin`, `member`) e proteção contra apropriação indevida.
4. **Autorização Centralizada (RBAC + ABAC):** Validação de papéis corporativos no backend com negação por padrão. A identidade do `founder_ceo` é rigorosamente isolada.

## Consequências
- **Positivas:** Segurança por padrão, isolamento de privilégios, flexibilidade para músicos e empresas, rastreabilidade via auditoria.
- **Negativas:** Requer rigor na manutenção dos contratos de dados nas próximas fases.
