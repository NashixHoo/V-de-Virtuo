/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum CorporateRole {
  FOUNDER_CEO = 'founder_ceo',
  EXECUTIVE = 'executive',
  DIRECTOR = 'director',
  MANAGER = 'manager',
  COORDINATOR = 'coordinator',
  EMPLOYEE = 'employee',
  CONTRACTOR = 'contractor',
  SUPPORT_AGENT = 'support_agent',
  MODERATOR = 'moderator',
  SECURITY_SPECIALIST = 'security_specialist',
  AUDITOR = 'auditor',
}

export enum Permission {
  MANAGE_PLATFORM = 'manage:platform',
  VIEW_AUDIT_LOGS = 'view:audit_logs',
  MANAGE_USERS = 'manage:users',
  MODERATE_CONTENT = 'moderate:content',
  EXECUTE_FINANCIAL = 'execute:financial',
  MANAGE_ORGANIZATIONS = 'manage:organizations',
}

const CORPORATE_PERMISSIONS: Record<CorporateRole, Permission[]> = {
  [CorporateRole.FOUNDER_CEO]: [
    Permission.MANAGE_PLATFORM,
    Permission.VIEW_AUDIT_LOGS,
    Permission.MANAGE_USERS,
    Permission.MODERATE_CONTENT,
    Permission.EXECUTE_FINANCIAL,
    Permission.MANAGE_ORGANIZATIONS,
  ],
  [CorporateRole.EXECUTIVE]: [
    Permission.VIEW_AUDIT_LOGS,
    Permission.MANAGE_USERS,
    Permission.EXECUTE_FINANCIAL,
    Permission.MANAGE_ORGANIZATIONS,
  ],
  [CorporateRole.DIRECTOR]: [
    Permission.VIEW_AUDIT_LOGS,
    Permission.MANAGE_USERS,
    Permission.MANAGE_ORGANIZATIONS,
  ],
  [CorporateRole.MANAGER]: [
    Permission.MODERATE_CONTENT,
    Permission.MANAGE_ORGANIZATIONS,
  ],
  [CorporateRole.COORDINATOR]: [
    Permission.MODERATE_CONTENT,
  ],
  [CorporateRole.EMPLOYEE]: [],
  [CorporateRole.CONTRACTOR]: [],
  [CorporateRole.SUPPORT_AGENT]: [
    Permission.MANAGE_USERS,
  ],
  [CorporateRole.MODERATOR]: [
    Permission.MODERATE_CONTENT,
  ],
  [CorporateRole.SECURITY_SPECIALIST]: [
    Permission.VIEW_AUDIT_LOGS,
  ],
  [CorporateRole.AUDITOR]: [
    Permission.VIEW_AUDIT_LOGS,
  ],
};

export function hasPermission(corporateRole: string | undefined, permission: Permission): boolean {
  if (!corporateRole || !Object.values(CorporateRole).includes(corporateRole as CorporateRole)) {
    return false;
  }
  const permissions = CORPORATE_PERMISSIONS[corporateRole as CorporateRole] || [];
  return permissions.includes(permission);
}
