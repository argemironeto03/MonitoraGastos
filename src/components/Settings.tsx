import React from 'react';
import { MessageCircle, Calendar, ShieldCheck, Share2 } from 'lucide-react';
import { UserSettings } from '../types';

interface SettingsProps {
  settings: UserSettings;
  onUpdate: (settings: UserSettings) => void;
  onShareWhatsApp: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ settings, onUpdate, onShareWhatsApp }) => {
  return (
    <div className="space-y-8">
      <div className="bg-surface p-10 rounded-3xl border border-border shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
           <ShieldCheck className="w-32 h-32 text-white" />
        </div>

        <h3 className="text-2xl font-black text-white mb-10 uppercase tracking-tighter">
          Configurações de Acesso
        </h3>

        <div className="space-y-10">
          <div className="flex items-start justify-between gap-10">
            <div className="flex gap-5">
              <div className="p-4 bg-secondary/10 text-secondary rounded-2xl border border-secondary/20 shadow-inner">
                <MessageCircle className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-black text-white uppercase text-sm tracking-tight">WhatsApp Inteligente</h4>
                <p className="text-xs text-text-light mt-1 font-medium max-w-sm leading-relaxed">Notificações por push direto no WhatsApp para cada nova transação identificada.</p>
                <input 
                  type="text"
                  placeholder="Seu número com DDI/DDD"
                  value={settings.whatsappNumber}
                  onChange={(e) => onUpdate({ ...settings, whatsappNumber: e.target.value })}
                  className="mt-4 block w-full text-sm border-border rounded-xl p-3.5 bg-zinc-900 shadow-inner focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-zinc-600 font-bold"
                />
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-2">
              <input 
                type="checkbox" 
                checked={settings.whatsappAlertsEnabled}
                onChange={(e) => onUpdate({ ...settings, whatsappAlertsEnabled: e.target.checked })}
                className="sr-only peer" 
              />
              <div className="w-14 h-7 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary shadow-inner"></div>
            </label>
          </div>

          <div className="flex items-start justify-between gap-10">
            <div className="flex gap-5">
              <div className="p-4 bg-primary/10 text-primary rounded-2xl border border-primary/20 shadow-inner">
                <Calendar className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-black text-white uppercase text-sm tracking-tight">Sincronização Ativa</h4>
                <p className="text-xs text-text-light mt-1 font-medium max-w-sm leading-relaxed">Alertas de faturas e lembretes de pagamento injetados na sua conta automaticamente.</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-2">
              <input 
                type="checkbox" 
                checked={settings.agendaSyncEnabled}
                onChange={(e) => onUpdate({ ...settings, agendaSyncEnabled: e.target.checked })}
                className="sr-only peer" 
              />
              <div className="w-14 h-7 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary shadow-inner"></div>
            </label>
          </div>
        </div>

        <div className="mt-12 pt-10 border-t border-border">
          <button 
            onClick={onShareWhatsApp}
            className="w-full bg-primary text-black font-black py-4 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.01] active:scale-95 transition-all shadow-[0_20px_40px_rgba(255,107,0,0.15)] uppercase text-sm tracking-widest"
          >
            <Share2 className="w-6 h-6 stroke-[3px]" />
            Validar Conexão WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};
