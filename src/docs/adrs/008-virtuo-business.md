# ADR-008: Arquitetura do VIRTUO BUSINESS (Monetização e Planos)

## Contexto
O ecossistema VIRTUO precisa de uma base comercial estruturada (*Virtuo Business*) para gerenciar planos de assinatura, catálogo de produtos, entitlements (direitos de acesso) e faturamento de forma segura e desacoplada dos privilégios de administração.

## Problema
Como implementar lógica de planos pagos e entitlements sem expor endpoints de faturamento no frontend ou misturar assinaturas comerciais com cargos de privilégio corporativo?

## Decisão
Implementar o domínio *Virtuo Business* com separação estrita:
1. **Entitlements Centrais:** O direito de acesso a recursos premium é validado no backend por meio de registros de entitlements, independentemente do RBAC corporativo (`founder_ceo`).
2. **Preços em Centavos:** Todos os valores monetários são representados em centavos inteiros (ex: `2990` para R$ 29,90) para evitar erros de ponto flutuante.
3. **Webhooks Idempotentes:** Confirmações de pagamento e renovações de assinatura dependem de fontes confiáveis (webhooks validados com idempotência).

## Consequências
- **Positivas:** Segurança financeira, clareza nos direitos de acesso, flexibilidade para múltiplos planos e conformidade econômica.
- **Negativas:** Nenhuma; arquitetura perfeitamente integrada aos princípios de segurança das fases anteriores.
