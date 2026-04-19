import React, { useState } from 'react';
import { Plus, Loader2, Sparkles } from 'lucide-react';
import { classifyExpense } from '../lib/gemini';
import { Expense } from '../types';

interface ExpenseFormProps {
  onAdd: (expense: Omit<Expense, 'id'>) => void;
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ onAdd }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [isClassifying, setIsClassifying] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) return;

    setIsClassifying(true);
    const category = await classifyExpense(description);
    setIsClassifying(false);

    onAdd({
      description,
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString(),
    });

    setDescription('');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface p-8 rounded-3xl border border-border shadow-2xl space-y-6 mb-10 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
         <Sparkles className="w-24 h-24 text-primary" />
      </div>

      <div className="flex items-center gap-2">
        <div className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-lg uppercase tracking-widest border border-primary/20">
           Captura de Dados
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-2">
          <label className="block text-[10px] font-black text-text-light uppercase tracking-widest mb-3">O que você comprou?</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Aluguel, Supermercado..."
            className="w-full bg-zinc-900/50 border border-border rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-zinc-600 font-bold"
            required
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-text-light uppercase tracking-widest mb-3">Valor Total</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold text-sm">R$</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              className="w-full bg-zinc-900/50 border border-border rounded-xl pl-10 pr-4 py-3.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-zinc-600 font-black"
              required
            />
          </div>
        </div>
        <div className="flex items-end text-black">
          <button
            type="submit"
            disabled={isClassifying}
            className="w-full bg-primary text-black font-black py-3.5 rounded-xl text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 shadow-[0_10px_20px_rgba(255,107,0,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isClassifying ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Plus className="w-5 h-5 stroke-[3px]" />
            )}
            {isClassifying ? 'Processando...' : 'Adicionar'}
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 text-[10px] text-text-light font-bold uppercase tracking-wide bg-zinc-900/40 w-fit px-3 py-1.5 rounded-lg border border-white/5 italic">
        <Sparkles className="w-3 h-3 text-primary shrink-0" />
        IA ativa: Classificação automática via rede neural.
      </div>
    </form>
  );
};
