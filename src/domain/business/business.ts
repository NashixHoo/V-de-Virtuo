/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export enum ProductType {
  SUBSCRIPTION = 'SUBSCRIPTION',
  DIGITAL_GOOD = 'DIGITAL_GOOD',
  PRO_TOOL = 'PRO_TOOL',
  EDUCATIONAL_COURSE = 'EDUCATIONAL_COURSE',
}

export interface ProductItemEntity extends BaseEntity {
  name: string;
  description: string;
  type: ProductType;
  priceCents: number;
  currency: string;
  active: boolean;
}

export interface SubscriptionPlanEntity extends BaseEntity {
  name: string;
  interval: 'monthly' | 'yearly';
  priceCents: number;
  currency: string;
  features: string[];
}

export interface UserEntitlementEntity extends BaseEntity {
  identityId: string;
  productId: string;
  active: boolean;
  expiresAt?: Date;
}

export const INITIAL_PLANS: SubscriptionPlanEntity[] = [
  {
    id: 'plan_free',
    name: 'Virtuo Free',
    interval: 'monthly',
    priceCents: 0,
    currency: 'BRL',
    features: ['Afinador e Metrônomo Essenciais', 'Biblioteca básica (Cifras)', 'Participação na Community'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'plan_pro',
    name: 'Virtuo Pro',
    interval: 'monthly',
    priceCents: 2990, // R$ 29,90
    currency: 'BRL',
    features: ['Todas as ferramentas do Music Core ilimitadas', 'Cursos avançados no Virtuo Learn', 'Ferramentas de arranjo no Create', 'Gestão de Bandas avançada'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'plan_enterprise',
    name: 'Virtuo Enterprise / Escolas',
    interval: 'yearly',
    priceCents: 99900, // R$ 999,00 / ano
    currency: 'BRL',
    features: ['Licenciamento para Escolas e Estúdios', 'Painéis administrativos dedicados', 'Suporte prioritário', 'Relatórios pedagógicos e financeiros'],
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
