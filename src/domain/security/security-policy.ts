/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { logger } from '../../shared/utils/logger';

export enum SecurityRole {
  USER = 'user',
  MUSICIAN = 'musician',
  TEACHER = 'teacher',
  MODERATOR = 'moderator',
  EMPLOYEE = 'employee',
  FOUNDER_CEO = 'founder_ceo',
}

export interface SecurityContext {
  uid: string;
  email: string;
  role: SecurityRole;
  isEmailVerified: boolean;
}

/**
 * Avalia políticas ABAC + RBAC no backend/serviço
 */
export function evaluateAccessPolicy(
  context: SecurityContext,
  requiredRole: SecurityRole,
  resourceOwnerId?: string
): boolean {
  // Fail secure by default
  if (!context || !context.uid) {
    logger.warn('Tentativa de acesso sem contexto de segurança válido', 'SecurityPolicy');
    return false;
  }

  // Founder CEO has absolute corporate authority
  if (context.role === SecurityRole.FOUNDER_CEO) {
    return true;
  }

  // RBAC hierarchy check
  if (context.role === requiredRole) {
    return true;
  }

  // ABAC: Resource ownership check
  if (resourceOwnerId && context.uid === resourceOwnerId) {
    return true;
  }

  logger.warn('Acesso negado por política de segurança', 'SecurityPolicy', {
    uid: context.uid,
    requiredRole,
    userRole: context.role,
  });

  return false;
}

export function sanitizeInput(input: string): string {
  return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '').trim();
}
