/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export enum AuditActionType {
  LOGIN = 'LOGIN',
  LOGOUT = 'LOGOUT',
  LOGIN_FAILED = 'LOGIN_FAILED',
  PASSWORD_RESET = 'PASSWORD_RESET',
  PROFILE_SWITCH = 'PROFILE_SWITCH',
  ORG_CREATED = 'ORG_CREATED',
  MEMBER_JOINED = 'MEMBER_JOINED',
  MEMBER_REMOVED = 'MEMBER_REMOVED',
  ROLE_CHANGED = 'ROLE_CHANGED',
  SECURITY_VIOLATION = 'SECURITY_VIOLATION',
}

export interface AuditEventEntity extends BaseEntity {
  identityId: string;
  action: AuditActionType;
  details: string;
  ipAddress?: string;
  success: boolean;
}

export function createAuditEvent(
  id: string,
  identityId: string,
  action: AuditActionType,
  details: string,
  success: boolean = true
): AuditEventEntity {
  const now = new Date();
  return {
    id,
    identityId,
    action,
    details,
    success,
    createdAt: now,
    updatedAt: now,
  };
}
