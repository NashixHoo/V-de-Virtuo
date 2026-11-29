/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export interface ProjectSection {
  id: string;
  name: string; // ex: 'Verso', 'Refrão'
  progression: string; // ex: 'C - Am - F - G'
  bars: number;
}

export interface MusicProjectEntity extends BaseEntity {
  name: string;
  key: string;
  bpm: number;
  timeSignature: string;
  status: 'draft' | 'in_progress' | 'completed';
  sections: ProjectSection[];
  version: number;
}

export const INITIAL_PROJECTS: MusicProjectEntity[] = [
  {
    id: 'proj_1',
    name: 'Projeto Acústico Em Minor',
    key: 'Em',
    bpm: 96,
    timeSignature: '4/4',
    status: 'in_progress',
    sections: [
      { id: 'sec_1', name: 'Intro', progression: 'Em - C - G - D', bars: 8 },
      { id: 'sec_2', name: 'Verso 1', progression: 'Em - G - C - B7', bars: 16 },
      { id: 'sec_3', name: 'Refrão', progression: 'C - G - D - Em', bars: 16 },
    ],
    version: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
