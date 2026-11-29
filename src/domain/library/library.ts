/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export interface ChordSheetEntity extends BaseEntity {
  title: string;
  artist: string;
  originalKey: string;
  currentKey: string;
  bpm: number;
  timeSignature: string;
  content: string; // Cifra com marcações de acordes
  repertoireCategory: 'Estudo' | 'Ensaio' | 'Apresentação' | 'Favoritos';
}

export const INITIAL_CHORD_SHEETS: ChordSheetEntity[] = [
  {
    id: 'sheet_1',
    title: 'Asa Branca',
    artist: 'Luiz Gonzaga',
    originalKey: 'G',
    currentKey: 'G',
    bpm: 100,
    timeSignature: '2/4',
    content: '[Verse]\nG                   D7\nQuando o verde dos olhos de a minha\nG                 D7\nEra a alegria do meu coracao\nG                 C\nAte que um dia sem a despedida\nD7                             G\nA minha terra eu deixei com dor',
    repertoireCategory: 'Apresentação',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'sheet_2',
    title: 'Garota de Ipanema',
    artist: 'Tom Jobim / Vinícius de Moraes',
    originalKey: 'F',
    currentKey: 'F',
    bpm: 120,
    timeSignature: '4/4',
    content: '[Verse]\nFmaj7               G7(13)\nOlha que coisa mais linda, mais cheia de graça\nGm7                  Gb7(#11)        Fmaj7\nE ela que vem e que passa, num doço balanço...',
    repertoireCategory: 'Favoritos',
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
