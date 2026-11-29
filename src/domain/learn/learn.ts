/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export interface LessonEntity extends BaseEntity {
  title: string;
  moduleTitle: string;
  durationMinutes: number;
  completed: boolean;
}

export interface CourseEntity extends BaseEntity {
  title: string;
  instrument: string;
  level: 'Iniciante' | 'Básico' | 'Intermediário' | 'Avançado';
  description: string;
  lessons: LessonEntity[];
}

export const INITIAL_COURSES: CourseEntity[] = [
  {
    id: 'course_guitar_1',
    title: 'Fundamentos da Guitarra e Violão',
    instrument: 'Violão / Guitarra',
    level: 'Iniciante',
    description: 'Aprenda a anatomia do instrumento, acordes abertos e ritmo fundamental.',
    lessons: [
      { id: 'les_1', title: 'Anatomia do Instrumento e Postura', moduleTitle: 'Módulo 1', durationMinutes: 15, completed: true, createdAt: new Date(), updatedAt: new Date() },
      { id: 'les_2', title: 'Acordes Maiores Básicos (C, G, D)', moduleTitle: 'Módulo 1', durationMinutes: 25, completed: false, createdAt: new Date(), updatedAt: new Date() },
      { id: 'les_3', title: 'Ritmo e Batida 4/4', moduleTitle: 'Módulo 2', durationMinutes: 20, completed: false, createdAt: new Date(), updatedAt: new Date() },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'course_theory_1',
    title: 'Teoria Musical Aplicada ao Músico',
    instrument: 'Teoria',
    level: 'Básico',
    description: 'Compreensão de escalas, intervalos, formação de acordes e campo harmônico.',
    lessons: [
      { id: 'les_4', title: 'O Sistema de Notas e Oitavas', moduleTitle: 'Módulo 1', durationMinutes: 15, completed: true, createdAt: new Date(), updatedAt: new Date() },
      { id: 'les_5', title: 'Intervalos Musicais e Semitons', moduleTitle: 'Módulo 1', durationMinutes: 30, completed: false, createdAt: new Date(), updatedAt: new Date() },
      { id: 'les_6', title: 'Formação de Tríades e Tétrades', moduleTitle: 'Módulo 2', durationMinutes: 35, completed: false, createdAt: new Date(), updatedAt: new Date() },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
