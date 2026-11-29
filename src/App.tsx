/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Button, Card, Badge } from './presentation/design-system/components';
import { logger } from './shared/utils/logger';
import { createIdentity, IdentityEntity, VerificationLevel } from './domain/entities/identity';
import { createProfile, ProfileEntity, ProfileCategory } from './domain/entities/profile';
import { createOrganization, OrganizationEntity, OrganizationType, OrganizationRole } from './domain/entities/organization';
import { CorporateRole, hasPermission, Permission } from './domain/entities/authorization';
import { createAuditEvent, AuditEventEntity, AuditActionType } from './domain/entities/audit-event';
import { User, Shield, Users, Layers, Cpu, CheckCircle2, Lock, Key, Award, Activity, Globe } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'identity' | 'profiles' | 'organizations' | 'rbac' | 'audit'>('identity');

  // Initial Mock State representing authenticated session
  const [currentIdentity, setCurrentIdentity] = useState<IdentityEntity>(() => 
    createIdentity('id_nashix_01', 'nashix.hoo@virtuo.ecosystem', CorporateRole.FOUNDER_CEO)
  );

  const [profiles, setProfiles] = useState<ProfileEntity[]>([
    createProfile('prof_1', 'id_nashix_01', 'Nashix Hoo', 'nashixhoo', ProfileCategory.ARTIST_BAND, true),
    createProfile('prof_2', 'id_nashix_01', 'Prof. Nashix (Guitarra)', 'nashixguitar', ProfileCategory.TEACHER, false),
    createProfile('prof_3', 'id_nashix_01', 'Virtuo Records', 'virtuorecords', ProfileCategory.MUSIC_COMPANY, false),
  ]);

  const [activeProfileId, setActiveProfileId] = useState<string>('prof_1');

  const [organizations, setOrganizations] = useState<OrganizationEntity[]>([
    createOrganization('org_1', 'Virtuo Symphony Band', 'Virtuo Symphony', OrganizationType.BAND, 'id_nashix_01', 'Banda oficial do ecossistema Virtuo'),
    createOrganization('org_2', 'Virtuo Master Studio', 'Master Studio', OrganizationType.STUDIO, 'id_nashix_01', 'Estúdio de gravação e masterização'),
  ]);

  const [auditLogs, setAuditLogs] = useState<AuditEventEntity[]>([
    createAuditEvent('aud_1', 'id_nashix_01', AuditActionType.LOGIN, 'Login bem-sucedido via credenciais seguras', true),
    createAuditEvent('aud_2', 'id_nashix_01', AuditActionType.PROFILE_SWITCH, 'Alternação para o perfil: Virtuo Records', true),
    createAuditEvent('aud_3', 'id_nashix_01', AuditActionType.ORG_CREATED, 'Criação da organização: Virtuo Symphony Band', true),
  ]);

  const activeProfile = profiles.find(p => p.id === activeProfileId) || profiles[0];

  const handleSwitchProfile = (profileId: string) => {
    setActiveProfileId(profileId);
    const target = profiles.find(p => p.id === profileId);
    if (target) {
      logger.info(`Perfil alternado para: ${target.displayName} (${target.category})`, 'IdentityModule');
      const newAudit = createAuditEvent(
        `aud_${Date.now()}`,
        currentIdentity.id,
        AuditActionType.PROFILE_SWITCH,
        `Alternação para o perfil: ${target.displayName}`,
        true
      );
      setAuditLogs(prev => [newAudit, ...prev]);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-violet-500 selection:text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-900/40">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-wider bg-gradient-to-r from-white via-zinc-200 to-violet-400 bg-clip-text text-transparent">
                VIRTUO
              </span>
              <span className="block text-[10px] text-violet-400 uppercase tracking-widest font-semibold">
                CÓDIGO MESTRE 03/10 — IDENTIDADE & SEGURANÇA
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="emerald">Sessão Segura Ativa</Badge>
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs font-semibold text-zinc-200">{activeProfile.displayName}</span>
              <span className="text-[10px] text-violet-400">@{activeProfile.username} ({activeProfile.category})</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero banner */}
        <div className="mb-8 bg-gradient-to-r from-violet-950/50 via-zinc-900/50 to-zinc-900/90 p-6 sm:p-8 rounded-2xl border border-violet-500/20 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <Badge variant="violet" className="mb-2">Fundação de Identidade, Perfis & Organizações</Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              Ecossistema de Segurança e Governança
            </h1>
            <p className="text-zinc-400 text-sm max-w-2xl leading-relaxed">
              Separação rigorosa entre a identidade principal imutável, múltiplos perfis pessoais, entidades coletivas (bandas/estúdios) e controle de acesso RBAC + ABAC protegido no backend.
            </p>
          </div>
          <div className="flex flex-col gap-2 w-full sm:w-64 bg-zinc-950/80 p-4 rounded-xl border border-zinc-800">
            <span className="text-xs text-zinc-400 font-medium">Perfil Ativo no Momento:</span>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-violet-300">{activeProfile.displayName}</span>
              <Badge variant="cyan">{activeProfile.category}</Badge>
            </div>
            <span className="text-[11px] text-zinc-500 mt-1">Identidade: {currentIdentity.email}</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap border-b border-zinc-800 mb-8 gap-6">
          <button
            onClick={() => setActiveTab('identity')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'identity' ? 'border-violet-500 text-violet-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <User className="w-4 h-4" /> Identidade Principal
          </button>
          <button
            onClick={() => setActiveTab('profiles')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'profiles' ? 'border-violet-500 text-violet-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Users className="w-4 h-4" /> Perfis Múltiplos ({profiles.length})
          </button>
          <button
            onClick={() => setActiveTab('organizations')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'organizations' ? 'border-violet-500 text-violet-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Globe className="w-4 h-4" /> Organizações & Bandas ({organizations.length})
          </button>
          <button
            onClick={() => setActiveTab('rbac')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'rbac' ? 'border-violet-500 text-violet-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Key className="w-4 h-4" /> RBAC & ABAC (Founder CEO)
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'audit' ? 'border-violet-500 text-violet-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Activity className="w-4 h-4" /> Auditoria de Segurança ({auditLogs.length})
          </button>
        </div>

        {/* Tab 1: Identity */}
        {activeTab === 'identity' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card variant="glass">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <User className="text-violet-400 w-5 h-5" /> Dados da Identidade Principal
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between py-2 border-b border-zinc-800">
                  <span className="text-zinc-400">ID Único Imutável:</span>
                  <span className="font-mono text-zinc-200">{currentIdentity.id}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-800">
                  <span className="text-zinc-400">E-mail Principal:</span>
                  <span className="text-zinc-200">{currentIdentity.email}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-800">
                  <span className="text-zinc-400">Status da Conta:</span>
                  <Badge variant="emerald">{currentIdentity.status}</Badge>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-800">
                  <span className="text-zinc-400">Nível de Verificação:</span>
                  <Badge variant="cyan">{currentIdentity.verificationLevel}</Badge>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-zinc-400">Cargo Corporativo Interno:</span>
                  <Badge variant="violet">{currentIdentity.corporateRole}</Badge>
                </div>
              </div>
            </Card>

            <Card variant="glass">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Shield className="text-violet-400 w-5 h-5" /> Segurança & Credenciais
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                  <div>
                    <span className="font-medium text-zinc-200 block">Autenticação Multifator (MFA)</span>
                    <span className="text-xs text-zinc-400">Proteção reforçada para contas corporativas</span>
                  </div>
                  <Badge variant={currentIdentity.security.mfaEnabled ? 'emerald' : 'amber'}>
                    {currentIdentity.security.mfaEnabled ? 'Ativo' : 'Opcional'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                  <div>
                    <span className="font-medium text-zinc-200 block">E-mail Verificado</span>
                    <span className="text-xs text-zinc-400">Confirmação de contato oficial</span>
                  </div>
                  <Badge variant="emerald">Verificado</Badge>
                </div>
                <div className="p-4 rounded-lg bg-violet-950/20 border border-violet-500/20 text-xs text-zinc-300">
                  <p className="font-semibold text-violet-400 mb-1">Princípio do Menor Privilégio</p>
                  A identidade principal gerencia perfis de atuação e vínculos com organizações sem misturar permissões administrativas com a persona pública.
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Tab 2: Profiles */}
        {activeTab === 'profiles' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Users className="text-violet-400 w-5 h-5" /> Perfis Pessoais de Atuação
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                Uma única pessoa pode alternar livremente entre múltiplos perfis públicos sem exigir novo login ou alterar privilégios de segurança.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {profiles.map((profile) => {
                  const isCurrent = profile.id === activeProfileId;
                  return (
                    <div 
                      key={profile.id}
                      className={`p-5 rounded-xl border transition-all ${
                        isCurrent 
                          ? 'bg-violet-950/30 border-violet-500 shadow-lg shadow-violet-950/50' 
                          : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <Badge variant={isCurrent ? 'violet' : 'cyan'}>{profile.category}</Badge>
                        {isCurrent && <span className="text-[11px] font-semibold text-violet-400">ATIVO</span>}
                      </div>
                      <h4 className="font-bold text-zinc-100 text-base mb-1">{profile.displayName}</h4>
                      <p className="text-xs text-zinc-400 font-mono mb-4">@{profile.username}</p>
                      {!isCurrent && (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="w-full"
                          onClick={() => handleSwitchProfile(profile.id)}
                        >
                          Alternar para este Perfil
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Organizations */}
        {activeTab === 'organizations' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Globe className="text-violet-400 w-5 h-5" /> Entidades Coletivas & Organizações
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                Bandas, estúdios e escolas de música possuem identidades jurídicas/coletivas próprias, administradas por papéis específicos (`owner`, `admin`, `member`) com propriedade protegida.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {organizations.map((org) => (
                  <div key={org.id} className="p-6 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-lg text-zinc-100">{org.name}</h4>
                        <span className="text-xs text-violet-400">Nome Público: {org.publicName}</span>
                      </div>
                      <Badge variant="emerald">{org.type}</Badge>
                    </div>
                    <p className="text-sm text-zinc-400">{org.description}</p>
                    <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                      <span>Membros: {org.members.length}</span>
                      <span className="font-mono text-zinc-500">Proprietário: ID {org.ownerId}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: RBAC & ABAC */}
        {activeTab === 'rbac' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Key className="text-violet-400 w-5 h-5" /> RBAC & ABAC — Matriz de Permissões
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                O papel executivo <code className="text-violet-400">founder_ceo</code> possui autoridade corporativa máxima, validada no backend e protegida contra autodeclaração via frontend.
              </p>
              <div className="space-y-3">
                {[
                  { perm: Permission.MANAGE_PLATFORM, desc: 'Gerenciar parâmetros globais da plataforma' },
                  { perm: Permission.VIEW_AUDIT_LOGS, desc: 'Visualizar registros de auditoria e segurança' },
                  { perm: Permission.MANAGE_USERS, desc: 'Administrar identidades e contas de usuários' },
                  { perm: Permission.MODERATE_CONTENT, desc: 'Moderar publicações e transmissões' },
                  { perm: Permission.EXECUTE_FINANCIAL, desc: 'Aprovar transações e operações financeiras' },
                ].map((item, idx) => {
                  const allowed = hasPermission(currentIdentity.corporateRole, item.perm);
                  return (
                    <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/80 border border-zinc-800">
                      <div>
                        <span className="font-mono text-xs text-violet-400 block mb-1">{item.perm}</span>
                        <span className="text-sm text-zinc-200">{item.desc}</span>
                      </div>
                      <Badge variant={allowed ? 'emerald' : 'rose'}>
                        {allowed ? 'Permitido (Founder CEO)' : 'Negado'}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Audit */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Activity className="text-violet-400 w-5 h-5" /> Registros de Auditoria & Segurança
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                Histórico imutável de eventos críticos de autenticação, alternância de perfis e gestão de organizações.
              </p>
              <div className="space-y-3">
                {auditLogs.map((log) => (
                  <div key={log.id} className="p-4 rounded-lg bg-zinc-950/80 border border-zinc-800 flex items-center justify-between text-xs sm:text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <div>
                        <span className="font-bold text-zinc-200 block">{log.action}</span>
                        <span className="text-zinc-400">{log.details}</span>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">{new Date(log.createdAt).toLocaleTimeString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-900/40 py-6 text-center text-xs text-zinc-500">
        <p>VIRTUO Ecosystem • Fase 03 (Identidade, Autenticação, Perfis, Organizações e Segurança) • Founder & CEO: Nashix Hoo</p>
      </footer>
    </div>
  );
}
