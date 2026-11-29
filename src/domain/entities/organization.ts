/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export enum OrganizationType {
  BAND = 'BAND',
  MUSIC_GROUP = 'MUSIC_GROUP',
  STUDIO = 'STUDIO',
  MUSIC_SCHOOL = 'MUSIC_SCHOOL',
  PRODUCER = 'PRODUCER',
  COMPANY = 'COMPANY',
  PROJECT = 'PROJECT',
  COLLECTIVE = 'COLLECTIVE',
}

export enum OrganizationRole {
  OWNER = 'owner',
  ADMIN = 'admin',
  EDITOR = 'editor',
  COMMUNITY_MANAGER = 'community_manager',
  MEMBER = 'member',
  COLLABORATOR = 'collaborator',
}

export interface OrganizationMember {
  identityId: string;
  role: OrganizationRole;
  joinedAt: Date;
  invitedBy: string;
}

export interface OrganizationEntity extends BaseEntity {
  name: string;
  publicName: string;
  type: OrganizationType;
  description?: string;
  ownerId: string; // Identidade proprietária (nunca assumida automaticamente)
  members: OrganizationMember[];
  isActive: boolean;
}

export function createOrganization(
  id: string,
  name: string,
  publicName: string,
  type: OrganizationType,
  ownerIdentityId: string,
  description?: string
): OrganizationEntity {
  const now = new Date();
  return {
    id,
    name,
    publicName,
    type,
    description,
    ownerId: ownerIdentityId,
    members: [
      {
        identityId: ownerIdentityId,
        role: OrganizationRole.OWNER,
        joinedAt: now,
        invitedBy: ownerIdentityId,
      },
    ],
    isActive: true,
    createdAt: now,
    updatedAt: now,
  };
}
