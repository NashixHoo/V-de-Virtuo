/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Button, Card, Badge } from './presentation/design-system/components';
import { logger } from './shared/utils/logger';
import { INITIAL_PLANS, SubscriptionPlanEntity } from './domain/business/business';
import { DollarSign, CreditCard, ShieldCheck, CheckCircle2, TrendingUp, Package, Music } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'plans' | 'catalog' | 'entitlements' | 'analytics'>('plans');
  const [plans] = useState<SubscriptionPlanEntity[]>(INITIAL_PLANS);
  const [currentPlan, setCurrentPlan] = useState<string>('plan_free');

  const handleSelectPlan = (planId: string) => {
    setCurrentPlan(planId);
    logger.info(`Plano comercial selecionado: ${planId}`, 'BusinessModule');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-violet-500 selection:text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-900/40">
              <Music className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-wider bg-gradient-to-r from-white via-zinc-200 to-violet-400 bg-clip-text text-transparent">
                VIRTUO BUSINESS
              </span>
              <span className="block text-[10px] text-violet-400 uppercase tracking-widest font-semibold">
                FASE 09 DE 10 — MONETIZAÇÃO E CRESCIMENTO
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="emerald">Sandbox Seguro Ativo</Badge>
            <span className="text-xs text-zinc-400 hidden sm:inline">Founder & CEO: Nashix Hoo</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Banner */}
        <div className="mb-8 bg-gradient-to-r from-violet-950/60 via-zinc-900/60 to-zinc-900/90 p-6 sm:p-8 rounded-2xl border border-violet-500/30 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <Badge variant="violet" className="mb-2">Monetização & Sustentabilidade Econômica</Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              Estrutura Comercial do Virtuo
            </h1>
            <p className="text-zinc-400 text-sm max-w-2xl leading-relaxed">
              Catálogo de produtos digitais, gestão de assinaturas, motor de preços ($R\$$ em centavos inteiros) e verificação de direitos de acesso (*Entitlements*) protegidos no backend.
            </p>
          </div>
          <div className="flex flex-col gap-2 w-full sm:w-64 bg-zinc-950/90 p-4 rounded-xl border border-zinc-800">
            <span className="text-xs text-zinc-400 font-medium">Plano Atual da Conta:</span>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-violet-300 uppercase">{plans.find(p => p.id === currentPlan)?.name}</span>
              <Badge variant="cyan">Ativo</Badge>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap border-b border-zinc-800 mb-8 gap-6">
          <button
            onClick={() => setActiveTab('plans')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'plans' ? 'border-violet-500 text-violet-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <CreditCard className="w-4 h-4" /> Planos & Assinaturas
          </button>
          <button
            onClick={() => setActiveTab('catalog')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'catalog' ? 'border-violet-500 text-violet-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Package className="w-4 h-4" /> Catálogo Comercial
          </button>
          <button
            onClick={() => setActiveTab('entitlements')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'entitlements' ? 'border-violet-500 text-violet-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Direitos (Entitlements)
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'analytics' ? 'border-violet-500 text-violet-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <TrendingUp className="w-4 h-4" /> Indicadores Financeiros
          </button>
        </div>

        {/* Tab 1: Plans */}
        {activeTab === 'plans' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const isCurrent = plan.id === currentPlan;
              const formattedPrice = (plan.priceCents / 100).toLocaleString('pt-BR', { style: 'currency', currency: plan.currency });
              return (
                <Card 
                  key={plan.id} 
                  variant="glass" 
                  className={`flex flex-col justify-between transition-all ${
                    isCurrent ? 'border-violet-500 shadow-xl shadow-violet-950/50' : 'border-zinc-800'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-zinc-100">{plan.name}</h3>
                      {isCurrent && <Badge variant="violet">Seu Plano</Badge>}
                    </div>
                    <div className="text-3xl font-extrabold text-violet-400 mb-6">
                      {formattedPrice} <span className="text-xs text-zinc-400 font-normal">/ {plan.interval === 'monthly' ? 'mês' : 'ano'}</span>
                    </div>
                    <ul className="space-y-3 mb-6 text-xs text-zinc-300">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {!isCurrent && (
                    <Button variant="primary" className="w-full" onClick={() => handleSelectPlan(plan.id)}>
                      Assinar / Selecionar Plano
                    </Button>
                  )}
                </Card>
              );
            })}
          </div>
        )}

        {/* Tab 2: Catalog */}
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card variant="glass">
                <Badge variant="violet" className="mb-2">Produto Digital</Badge>
                <h3 className="text-lg font-bold text-zinc-100 mb-1">Pack Avançado de Arranjos</h3>
                <p className="text-sm text-zinc-400 mb-4">Biblioteca exclusiva com 50 progressões harmônicas avançadas para o Virtuo Create.</p>
                <div className="flex justify-between items-center pt-3 border-t border-zinc-800">
                  <span className="font-mono text-emerald-400 font-bold">R$ 49,90</span>
                  <Button size="sm" variant="secondary">Adquirir Produto</Button>
                </div>
              </Card>

              <Card variant="glass">
                <Badge variant="cyan" className="mb-2">Serviço Empresarial</Badge>
                <h3 className="text-lg font-bold text-zinc-100 mb-1">Licenciamento para Escolas</h3>
                <p className="text-sm text-zinc-400 mb-4">Acesso institucional para professores e alunos com relatórios pedagógicos centralizados.</p>
                <div className="flex justify-between items-center pt-3 border-t border-zinc-800">
                  <span className="font-mono text-cyan-400 font-bold">Sob Consulta</span>
                  <Button size="sm" variant="secondary">Solicitar Proposta</Button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Tab 3: Entitlements */}
        {activeTab === 'entitlements' && (
          <div className="space-y-6">
            <Card variant="glass">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <ShieldCheck className="text-violet-400 w-5 h-5" /> Verificação de Direitos (Entitlements)
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                O motor comercial valida no backend se o usuário possui direito ativo a ferramentas premium, mantendo a separação estrita entre acesso comercial e privilégios administrativos.
              </p>
              <div className="space-y-3">
                <div className="p-4 rounded-lg bg-zinc-950/80 border border-zinc-800 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-zinc-200 block mb-1">Acesso ao Music Core Avançado</span>
                    <span className="text-zinc-400">Verificação de licença ativa</span>
                  </div>
                  <Badge variant={currentPlan !== 'plan_free' ? 'emerald' : 'amber'}>
                    {currentPlan !== 'plan_free' ? 'Concedido' : 'Restrito (Plano Free)'}
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Tab 4: Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <Card variant="glass">
                <span className="text-xs text-zinc-400 block mb-1">Receita Recorrente (MRR)</span>
                <span className="text-3xl font-extrabold text-emerald-400 font-mono">R$ 0,00</span>
                <span className="text-[11px] text-zinc-500 mt-2 block">Sandbox / Sem cobranças reais</span>
              </Card>
              <Card variant="glass">
                <span className="text-xs text-zinc-400 block mb-1">Assinantes Ativos</span>
                <span className="text-3xl font-extrabold text-violet-400 font-mono">0</span>
                <span className="text-[11px] text-zinc-500 mt-2 block">Operação inicial enxuta</span>
              </Card>
              <Card variant="glass">
                <span className="text-xs text-zinc-400 block mb-1">Churn Rate</span>
                <span className="text-3xl font-extrabold text-cyan-400 font-mono">0.0%</span>
                <span className="text-[11px] text-zinc-500 mt-2 block">Estabilidade financeira</span>
              </Card>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-900/40 py-6 text-center text-xs text-zinc-500">
        <p>VIRTUO BUSINESS • Fase 09 • Founder & CEO: Nashix Hoo</p>
      </footer>
    </div>
  );
}
