/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseEntity } from '../../shared/types';

export enum CorporatePillar {
  CORPORATE = 'VIRTUO CORPORATE',
  BUSINESS = 'VIRTUO BUSINESS',
  TECHNOLOGY = 'VIRTUO TECHNOLOGY',
  EXPERIENCE = 'VIRTUO EXPERIENCE',
  OPERATIONS = 'VIRTUO OPERATIONS',
}

export interface DepartmentInfo {
  id: string;
  name: string;
  pillar: CorporatePillar;
  description: string;
  leadRole: string;
  activeProjectsCount: number;
  status: 'active' | 'pending_setup' | 'standby';
}

export const VIRTUO_DEPARTMENTS: DepartmentInfo[] = [
  // 1. Corporate
  { id: 'exec_office', name: 'Executive Office', pillar: CorporatePillar.CORPORATE, description: 'Painel executivo, visão estratégica e deliberações do CEO.', leadRole: 'founder_ceo', activeProjectsCount: 4, status: 'active' },
  { id: 'corp_gov', name: 'Corporate Governance', pillar: CorporatePillar.CORPORATE, description: 'Organograma, políticas, alçadas e deliberações.', leadRole: 'founder_ceo', activeProjectsCount: 2, status: 'active' },
  { id: 'legal_compliance', name: 'Legal & Compliance', pillar: CorporatePillar.CORPORATE, description: 'Contratos, LGPD, direitos autorais e conformidade.', leadRole: 'legal_counsel', activeProjectsCount: 1, status: 'active' },
  
  // 2. Business
  { id: 'business_ops', name: 'Business Operations', pillar: CorporatePillar.BUSINESS, description: 'Processos comerciais, rotinas e fornecedores.', leadRole: 'business_lead', activeProjectsCount: 2, status: 'active' },
  { id: 'product_portfolio', name: 'Product Portfolio', pillar: CorporatePillar.BUSINESS, description: 'Roadmap, ciclo de vida e requisitos dos módulos do Virtuo.', leadRole: 'product_lead', activeProjectsCount: 10, status: 'active' },
  { id: 'marketing_growth', name: 'Marketing & Growth', pillar: CorporatePillar.BUSINESS, description: 'Aquisição, campanhas e posicionamento de marca.', leadRole: 'growth_lead', activeProjectsCount: 2, status: 'standby' },
  { id: 'partnerships', name: 'Partnerships', pillar: CorporatePillar.BUSINESS, description: 'Parcerias com artistas, escolas e produtoras.', leadRole: 'partnerships_lead', activeProjectsCount: 1, status: 'standby' },
  { id: 'finance_treasury', name: 'Finance & Treasury', pillar: CorporatePillar.BUSINESS, description: 'Planejamento financeiro, orçamento e fluxo de caixa.', leadRole: 'cfo', activeProjectsCount: 0, status: 'pending_setup' },

  // 3. Technology
  { id: 'engineering', name: 'Engineering', pillar: CorporatePillar.TECHNOLOGY, description: 'Arquitetura, repositórios, codebases e quality assurance.', leadRole: 'cto', activeProjectsCount: 10, status: 'active' },
  { id: 'infra_sre', name: 'Infrastructure & SRE', pillar: CorporatePillar.TECHNOLOGY, description: 'Disponibilidade, monitoramento e continuidade de serviços.', leadRole: 'sre_lead', activeProjectsCount: 3, status: 'active' },
  { id: 'risk_security', name: 'Risk & Security', pillar: CorporatePillar.TECHNOLOGY, description: 'Gestão de riscos, acessos privilegiados e incidentes.', leadRole: 'ciso', activeProjectsCount: 2, status: 'active' },
  { id: 'data_analytics', name: 'Data & Analytics', pillar: CorporatePillar.TECHNOLOGY, description: 'Métricas, relatórios e governança de dados.', leadRole: 'data_lead', activeProjectsCount: 1, status: 'standby' },

  // 4. Experience
  { id: 'community_ops', name: 'Community Operations', pillar: CorporatePillar.EXPERIENCE, description: 'Moderação, saúde da comunidade e relacionamento.', leadRole: 'community_lead', activeProjectsCount: 1, status: 'standby' },
  { id: 'customer_exp', name: 'Customer Experience', pillar: CorporatePillar.EXPERIENCE, description: 'Suporte, atendimento e satisfação.', leadRole: 'cx_lead', activeProjectsCount: 1, status: 'standby' },
  { id: 'audio_prod', name: 'Audio Production', pillar: CorporatePillar.EXPERIENCE, description: 'Produção musical, motores de áudio e bibliotecas.', leadRole: 'audio_lead', activeProjectsCount: 2, status: 'active' },
  { id: 'media_prod', name: 'Media Production', pillar: CorporatePillar.EXPERIENCE, description: 'Conteúdo audiovisual e transmissões.', leadRole: 'media_lead', activeProjectsCount: 1, status: 'standby' },

  // 5. Operations
  { id: 'people_hr', name: 'People & HR', pillar: CorporatePillar.OPERATIONS, description: 'Gestão de pessoas, onboarding e estrutura de equipe.', leadRole: 'hr_lead', activeProjectsCount: 0, status: 'pending_setup' },
  { id: 'audit_quality', name: 'Audit & Quality', pillar: CorporatePillar.OPERATIONS, description: 'Auditorias internas, controles e conformidade de processos.', leadRole: 'chief_auditor', activeProjectsCount: 3, status: 'active' },
  { id: 'creative_dept', name: 'Creative Department', pillar: CorporatePillar.OPERATIONS, description: 'Design system, identidade visual e direção criativa.', leadRole: 'creative_director', activeProjectsCount: 2, status: 'active' },
  { id: 'knowledge_center', name: 'Knowledge Center', pillar: CorporatePillar.OPERATIONS, description: 'Documentação institucional, manuais e ADRs.', leadRole: 'knowledge_lead', activeProjectsCount: 5, status: 'active' },
];

export enum ApprovalStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export interface ApprovalWorkflowEntity extends BaseEntity {
  title: string;
  departmentId: string;
  requester: string;
  status: ApprovalStatus;
  justification: string;
}

export function createApprovalWorkflow(
  id: string,
  title: string,
  departmentId: string,
  requester: string,
  justification: string
): ApprovalWorkflowEntity {
  const now = new Date();
  return {
    id,
    title,
    departmentId,
    requester,
    status: ApprovalStatus.PENDING,
    justification,
    createdAt: now,
    updatedAt: now,
  };
}
