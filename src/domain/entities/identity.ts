/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export enum AccountStatus {
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  DEACTIVATED = 'DEACTIVATED',
}

export enum VerificationLevel {
  UNVERIFIED = 'UNVERIFIED',
  CONTACT_VERIFIED = 'CONTACT_VERIFIED',
  IDENTITY_VERIFIED = 'IDENTITY_VERIFIED',
  PROFESSIONAL_VERIFIED = 'PROFESSIONAL_VERIFIED',
  ENTITY_VERIFIED = 'ENTITY_VERIFIED',
}

export interface SecurityPreferences {
  mfaEnabled: boolean;
  emailVerified: boolean;
  phoneVerified: boolean;
  lastPasswordChangeAt?: Date;
}

export interface IdentityEntity extends BaseEntity {
  email: string;
  status: AccountStatus;
  verificationLevel: VerificationLevel;
  security: SecurityPreferences;
  corporateRole?: string; // e.g. 'founder_ceo', 'director', 'support_agent' (Backend authorized only)
}

export function createIdentity(
  id: string,
  email: string,
  corporateRole?: string
): IdentityEntity {
  const now = new Date();
  return {
    id,
    email,
    status: AccountStatus.ACTIVE,
    verificationLevel: VerificationLevel.CONTACT_VERIFIED,
    security: {
      mfaEnabled: false,
      emailVerified: true,
      phoneVerified: false,
    },
    corporateRole,
    createdAt: now,
    updatedAt: now,
  };
}
