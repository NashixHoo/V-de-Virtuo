/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export interface BandMember {
  identityId: string;
  name: string;
  role: 'owner' | 'admin' | 'member' | 'collaborator';
  instrument: string;
}

export interface RehearsalEvent extends BaseEntity {
  bandId: string;
  title: string;
  date: string;
  location: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
}

export interface BandWorkspaceEntity extends BaseEntity {
  name: string;
  publicName: string;
  genre: string;
  description: string;
  members: BandMember[];
  rehearsals: RehearsalEvent[];
}

export const INITIAL_BANDS: BandWorkspaceEntity[] = [
  {
    id: 'band_1',
    name: 'Virtuo Fusion Project',
    publicName: 'Virtuo Fusion',
    genre: 'Jazz Fusion / Instrumental',
    description: 'Projeto colaborativo focado em fusão de ritmos brasileiros com jazz contemporâneo.',
    members: [
      { identityId: 'id_nashix_01', name: 'Nashix Hoo', role: 'owner', instrument: 'Guitarra / Direção' },
      { identityId: 'id_member_02', name: 'Carlos Bass', role: 'admin', instrument: 'Baixo Elétrico' },
    ],
    rehearsals: [
      { id: 'reh_1', bandId: 'band_1', title: 'Ensaio Geral - Repertório Novo', date: '2026-12-05 20:00', location: 'Virtuo Master Studio', status: 'scheduled', createdAt: new Date(), updatedAt: new Date() }
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
