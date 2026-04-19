/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Expense, UserSettings } from './types';
import { Dashboard } from './components/Dashboard';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { Settings } from './components/Settings';
import { LayoutDashboard, Wallet, Settings as SettingsIcon, TrendingDown, TrendingUp, DollarSign, MessageCircle, Calendar, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const INITIAL_EXPENSES: Expense[] = [
  { id: '1', description: 'Mercado Semanal', amount: 350.50, category: 'Food', date: new Date().toISOString() },
  { id: '2', description: 'Uber Trabalho', amount: 25.00, category: 'Transport', date: new Date().toISOString() },
  { id: '3', description: 'Netflix', amount: 55.90, category: 'Entertainment', date: new Date().toISOString() },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'expenses' | 'settings'>('dashboard');
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('settings');
    return saved ? JSON.parse(saved) : {
      whatsappNumber: '',
      whatsappAlertsEnabled: false,
      agendaSyncEnabled: false,
      currency: 'BRL',
    };
  });

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings));
  }, [settings]);

  const totalSpent = useMemo(() => expenses.reduce((sum, e) => sum + e.amount, 0), [expenses]);
  const dailyAverage = useMemo(() => expenses.length > 0 ? totalSpent / 30 : 0, [totalSpent, expenses]);

  const addExpense = (newExpense: Omit<Expense, 'id'>) => {
    const expenseWithId: Expense = {
      ...newExpense,
      id: Math.random().toString(36).substr(2, 9),
    };
    setExpenses(prev => [expenseWithId, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const shareOnWhatsApp = () => {
    const message = `📊 *GastoFácil - Resumo Financeiro*\n\nTotal Gasto: R$ ${totalSpent.toFixed(2)}\nMédia Diária: R$ ${dailyAverage.toFixed(2)}\nTotal de Transações: ${expenses.length}\n\n📲 Monitore seus gastos com GastoFácil!`;
    const url = `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="flex min-h-screen bg-bg text-text-dark selection:bg-primary/30">
      {/* Sidebar Navigation */}
      <nav className="w-20 lg:w-64 bg-surface border-r border-border flex flex-col p-4 lg:p-6 fixed h-full z-20">
        <div className="flex items-center gap-3 mb-12 px-2">
           <div className="p-2 bg-primary rounded-xl shadow-[0_0_20px_rgba(255,107,0,0.3)]">
              <TrendingUp className="w-6 h-6 text-black" />
            </div>
          <span className="text-xl font-black text-white tracking-tighter hidden lg:block">MONITORAGASTOS</span>
        </div>

        <div className="space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center justify-center lg:justify-start gap-3 px-4 py-4 rounded-2xl font-bold transition-all ${activeTab === 'dashboard' ? 'bg-primary text-black shadow-lg shadow-primary/20 scale-105' : 'text-text-light hover:text-white hover:bg-white/5'}`}
          >
            <LayoutDashboard className="w-5 h-5 shrink-0" />
            <span className="hidden lg:block">Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveTab('expenses')}
            className={`w-full flex items-center justify-center lg:justify-start gap-3 px-4 py-4 rounded-2xl font-bold transition-all ${activeTab === 'expenses' ? 'bg-primary text-black shadow-lg shadow-primary/20 scale-105' : 'text-text-light hover:text-white hover:bg-white/5'}`}
          >
            <Wallet className="w-5 h-5 shrink-0" />
            <span className="hidden lg:block">Histórico</span>
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center justify-center lg:justify-start gap-3 px-4 py-4 rounded-2xl font-bold transition-all ${activeTab === 'settings' ? 'bg-primary text-black shadow-lg shadow-primary/20 scale-105' : 'text-text-light hover:text-white hover:bg-white/5'}`}
          >
            <SettingsIcon className="w-5 h-5 shrink-0" />
            <span className="hidden lg:block">Ajustes</span>
          </button>
        </div>

        <div className="mt-auto pt-6 border-t border-border hidden lg:block">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-zinc-800 border border-border flex items-center justify-center font-bold text-primary">CS</div>
            <div>
              <div className="text-xs font-bold text-white">Carlos Silva</div>
              <div className="text-[10px] text-text-light uppercase tracking-widest font-bold">Plano Pro</div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 ml-20 lg:ml-64 p-4 lg:p-10">
        <main className="grid grid-cols-1 xl:grid-cols-[1fr_350px] gap-10">
          <div>
            <header className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl font-black text-white tracking-tight mb-2 uppercase">Visão Geral</h1>
                <p className="text-text-light text-sm font-medium">Controle total dos seus ativos e despesas mensais.</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-black bg-zinc-900 border border-border px-4 py-2 rounded-full text-text-light uppercase tracking-widest">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Sincronizado
              </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="group bg-surface p-7 rounded-3xl border border-border hover:border-primary/50 transition-all shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                   <DollarSign className="w-20 h-20 text-white" />
                </div>
                <div className="text-xs font-black text-text-light uppercase tracking-widest mb-3">Saldo Devedor (Mes)</div>
                <div className="text-4xl font-black text-white">R$ {totalSpent.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                <div className="mt-4 flex items-center gap-2 text-primary font-bold text-sm">
                   <TrendingUp className="w-4 h-4" />
                   +12.5% em relação a Março
                </div>
              </div>
              <div className="group bg-surface p-7 rounded-3xl border border-border hover:border-secondary/50 transition-all shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                   <TrendingDown className="w-20 h-20 text-white" />
                </div>
                <div className="text-xs font-black text-text-light uppercase tracking-widest mb-3">Economia Planejada</div>
                <div className="text-4xl font-black text-secondary">R$ 800,00</div>
                <div className="mt-4 flex items-center gap-2 text-text-light font-bold text-sm">
                   Meta: R$ 1.200,00
                </div>
              </div>
            </div>

            <ExpenseForm onAdd={addExpense} />

            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-10 mt-10"
                >
                  <Dashboard expenses={expenses} />
                  <div className="bg-surface rounded-3xl border border-border p-8 shadow-2xl">
                    <div className="flex items-center justify-between mb-8">
                      <div className="text-lg font-black text-white uppercase tracking-tighter">Últimas Transações</div>
                      <button className="text-xs font-bold text-primary hover:underline uppercase tracking-widest">Ver tudo</button>
                    </div>
                    <ExpenseList expenses={expenses} onDelete={deleteExpense} />
                  </div>
                </motion.div>
              )}

              {activeTab === 'expenses' && (
                <motion.div
                  key="expenses"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-8 bg-white rounded-xl border border-border p-6 shadow-sm"
                >
                  <ExpenseList expenses={expenses} onDelete={deleteExpense} />
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-8"
                >
                  <Settings 
                    settings={settings} 
                    onUpdate={setSettings} 
                    onShareWhatsApp={shareOnWhatsApp}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Panel */}
          <aside className="space-y-8">
            <div className="bg-primary text-black p-8 rounded-3xl shadow-[0_20px_40px_rgba(255,107,0,0.2)] transition-all hover:-translate-y-1">
              <div className="font-black text-2xl mb-4 tracking-tighter uppercase leading-none">
                 Suporte Instantâneo
              </div>
              <p className="text-sm text-black/80 mb-8 font-medium leading-relaxed">Conecte sua conta ao WhatsApp para receber alertas em tempo real e suporte exclusivo.</p>
              <button 
                onClick={shareOnWhatsApp}
                className="w-full bg-black text-white font-black py-4 rounded-2xl text-xs uppercase tracking-widest shadow-xl hover:bg-zinc-900 transition-all border border-black active:scale-95"
              >
                Ativar WhatsApp
              </button>
            </div>

            <div className="bg-surface p-8 rounded-3xl border border-border shadow-2xl">
              <div className="text-xs font-black text-white uppercase mb-6 tracking-widest opacity-60">Alertas Inteligentes</div>
              <div className="space-y-6">
                <div className="flex gap-4 items-start p-4 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-black text-sm shrink-0 shadow-inner">!</div>
                  <div>
                    <div className="font-black text-xs text-white uppercase tracking-tighter">Limite Crítico</div>
                    <div className="text-[11px] text-text-light font-medium mt-1">Lazer: 92% do orçamento mensal consumido.</div>
                  </div>
                </div>
                <div className="flex gap-4 items-start p-4 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-inner">i</div>
                  <div>
                    <div className="font-black text-xs text-white uppercase tracking-tighter">Nova Despesa</div>
                    <div className="text-[11px] text-text-light font-medium mt-1">Assinatura mensal detectada: R$ 55,90.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface p-8 rounded-3xl border border-border shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                 <Calendar className="w-20 h-20 text-white" />
              </div>
              <div className="text-xs font-black text-white uppercase mb-6 tracking-widest opacity-60">Calendário Integrado</div>
              <div className="space-y-4">
                <div className="bg-zinc-900/80 border-l-4 border-primary p-4 rounded-r-2xl">
                  <div className="font-black text-xs text-white uppercase tracking-tighter">Vencimento: Aluguel</div>
                  <div className="text-[11px] text-text-light font-medium mt-1">Amanhã • R$ 2.400,00</div>
                </div>
                <div className="bg-zinc-900/30 border-l-4 border-zinc-700 p-4 rounded-r-2xl opacity-40">
                  <div className="font-black text-xs text-white uppercase tracking-tighter">Planejamento</div>
                  <div className="text-[11px] text-text-light font-medium mt-1">Sexta • 10:00</div>
                </div>
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
