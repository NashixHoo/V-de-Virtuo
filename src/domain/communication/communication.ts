/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export interface DirectMessageEntity extends BaseEntity {
  conversationId: string;
  senderId: string;
  senderName: string;
  content: string;
  read: boolean;
}

export interface ConversationEntity extends BaseEntity {
  participantOneId: string;
  participantTwoId: string;
  participantTwoName: string;
  lastMessage: string;
  unreadCount: number;
}

export const INITIAL_CONVERSATIONS: ConversationEntity[] = [
  {
    id: 'conv_1',
    participantOneId: 'id_nashix_01',
    participantTwoId: 'id_member_02',
    participantTwoName: 'Carlos Bass',
    lastMessage: 'Combinado para o ensaio de quarta-feira!',
    unreadCount: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
