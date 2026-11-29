/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export enum ProfileCategory {
  LISTENER = 'LISTENER',
  MUSICIAN = 'MUSICIAN',
  SINGER = 'SINGER',
  ARTIST_BAND = 'ARTIST_BAND',
  TEACHER = 'TEACHER',
  PRODUCER = 'PRODUCER',
  COMPOSER = 'COMPOSER',
  CONTENT_CREATOR = 'CONTENT_CREATOR',
  MUSIC_COMPANY = 'MUSIC_COMPANY',
  OTHER = 'OTHER',
}

export interface ProfileEntity extends BaseEntity {
  identityId: string; // Vínculo com a identidade principal
  displayName: string;
  username: string;
  bio?: string;
  avatarUrl?: string;
  category: ProfileCategory;
  instruments?: string[];
  isPublic: boolean;
  isPrimary: boolean;
}

export function createProfile(
  id: string,
  identityId: string,
  displayName: string,
  username: string,
  category: ProfileCategory,
  isPrimary: boolean = false
): ProfileEntity {
  const now = new Date();
  return {
    id,
    identityId,
    displayName,
    username,
    category,
    instruments: [],
    isPublic: true,
    isPrimary,
    createdAt: now,
    updatedAt: now,
  };
}
