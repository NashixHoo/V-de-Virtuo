/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export interface PostComment extends BaseEntity {
  postId: string;
  authorName: string;
  content: string;
}

export interface CommunityPostEntity extends BaseEntity {
  authorName: string;
  authorUsername: string;
  authorCategory: string;
  content: string;
  postType: 'text' | 'music_share' | 'rehearsal_announcement' | 'question';
  likesCount: number;
  comments: PostComment[];
}

export const INITIAL_POSTS: CommunityPostEntity[] = [
  {
    id: 'post_1',
    authorName: 'Nashix Hoo',
    authorUsername: 'nashixhoo',
    authorCategory: 'Artista / Fundador',
    content: 'Acabamos de finalizar os arranjos para o novo projeto no Virtuo Create. A integração com o Music Core está fantástica para transposição rápida de tonalidades!',
    postType: 'music_share',
    likesCount: 14,
    comments: [
      { id: 'com_1', postId: 'post_1', authorName: 'Carlos Bass', content: 'Incrível! O motor harmônico facilitou muito os ensaios.', createdAt: new Date(), updatedAt: new Date() }
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'post_2',
    authorName: 'Prof. Ana Lima',
    authorUsername: 'analimamusic',
    authorCategory: 'Professora de Piano',
    content: 'Dica de teoria para hoje: Experimentem construir tétrades usando a escala menor harmônica. A sonoridade é marcante!',
    postType: 'question',
    likesCount: 8,
    comments: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
