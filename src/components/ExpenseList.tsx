import React from 'react';
import { Expense } from '../types';
import { format, parseISO } from 'date-fns';
import { ShoppingBag, Coffee, Car, Home, Film, Heart, GraduationCap, Package, MoreHorizontal, Trash2 } from 'lucide-react';

const CATEGORY_ICONS: Record<string, any> = {
  Food: Coffee,
  Transport: Car,
  Rent: Home,
  Utilities: Package,
  Entertainment: Film,
  Health: Heart,
  Education: GraduationCap,
  Shopping: ShoppingBag,
  Others: MoreHorizontal,
};

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDelete }) => {
  const sortedExpenses = [...expenses].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="space-y-4">
      {sortedExpenses.length === 0 ? (
        <div className="text-center py-20 bg-zinc-900/30 rounded-3xl border-2 border-dashed border-border text-text-light font-bold text-sm uppercase tracking-widest">
          Vazio. Comece a monitorar.
        </div>
      ) : (
        sortedExpenses.map((expense) => {
          const Icon = CATEGORY_ICONS[expense.category] || CATEGORY_ICONS.Others;
          return (
            <div 
              key={expense.id}
              className="group bg-zinc-900/40 p-5 rounded-2xl flex items-center justify-between hover:bg-zinc-800/60 transition-all border border-transparent hover:border-white/5"
            >
              <div className="flex items-center gap-5">
                <div className="p-3.5 bg-zinc-900 text-primary rounded-xl group-hover:bg-primary group-hover:text-black transition-all transform group-hover:rotate-6 shadow-inner">
                  <Icon className="w-5 h-5 stroke-[2.5px]" />
                </div>
                <div>
                  <h4 className="font-black text-white text-base tracking-tight">{expense.description}</h4>
                  <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mt-1">
                    {expense.category} • {format(parseISO(expense.date), 'dd MMM, HH:mm')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className="font-black text-lg text-white tabular-nums">
                  - R$ {expense.amount.toFixed(2)}
                </span>
                <button 
                  onClick={() => onDelete(expense.id)}
                  className="p-2 text-zinc-600 hover:text-danger hover:bg-danger/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
