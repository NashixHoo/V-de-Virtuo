/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export enum BroadcasterStatus {
  NOT_REQUESTED = 'NOT_REQUESTED',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  SUSPENDED = 'SUSPENDED',
}

export enum LiveStatus {
  SCHEDULED = 'SCHEDULED',
  LIVE = 'LIVE',
  ENDED = 'ENDED',
}

export interface BroadcasterAuthorization extends BaseEntity {
  identityId: string;
  status: BroadcasterStatus;
  category: string;
  approvedBy?: string;
}

export interface LiveStreamEntity extends BaseEntity {
  title: string;
  description: string;
  broadcasterName: string;
  status: LiveStatus;
  category: string;
  viewersCount: number;
}

export const INITIAL_LIVES: LiveStreamEntity[] = [
  {
    id: 'live_1',
    title: 'Masterclass de Harmonia Funcional com Violão',
    description: 'Análise aprofundada de acordes dominantes e substituições diatônicas.',
    broadcasterName: 'Nashix Hoo',
    status: LiveStatus.LIVE,
    category: 'Aula ao Vivo',
    viewersCount: 42,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
