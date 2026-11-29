/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export enum ReportStatus {
  PENDING = 'PENDING',
  REVIEWED = 'REVIEWED',
  RESOLVED = 'RESOLVED',
  DISMISSED = 'DISMISSED',
}

export interface SafetyReportEntity extends BaseEntity {
  reporterId: string;
  targetId: string;
  targetType: 'post' | 'comment' | 'profile' | 'live' | 'message';
  category: 'spam' | 'harassment' | 'hate_speech' | 'copyright' | 'other';
  description: string;
  status: ReportStatus;
}

export const INITIAL_REPORTS: SafetyReportEntity[] = [
  {
    id: 'rep_1',
    reporterId: 'id_user_09',
    targetId: 'post_fake_99',
    targetType: 'post',
    category: 'spam',
    description: 'Publicação repetitiva com links externos não autorizados.',
    status: ReportStatus.PENDING,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
