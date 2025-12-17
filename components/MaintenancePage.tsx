import React from 'react';
import { ArrowRight, Activity, Globe } from 'lucide-react';

// Ícone do Discord em SVG inline para garantir a marca correta e qualidade
const DiscordIcon = ({ className }: { className?: string }) => (
  <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.419 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.419 0 1.334-.946 2.419-2.157 2.419z"/>
  </svg>
);

const MaintenancePage: React.FC = () => {
  return (
    <div className="w-full max-w-[420px] mx-auto flex flex-col items-center text-center animate-fade-in px-6">
      
      {/* Visual Indicator */}
      <div className="mb-10 relative group">
        <div className="absolute inset-0 bg-white/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative h-16 w-16 rounded-2xl bg-gradient-to-b from-zinc-800 to-zinc-950 border border-zinc-800 flex items-center justify-center shadow-2xl">
          <Activity className="w-6 h-6 text-zinc-100" />
        </div>
      </div>

      {/* Main Content */}
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-zinc-500 mb-6">
        Em manutenção
      </h1>
      
      <p className="text-zinc-400 text-base leading-relaxed mb-10 font-normal">
        Estamos atualizando e melhorando a nossa infraestrutura. Por favor, volte mais tarde! :)
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <a 
          href="https://discord.gg/BuCQrJaU" 
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 px-6 rounded-lg bg-zinc-100 text-zinc-950 font-medium hover:bg-white transition-all duration-200 flex items-center justify-center gap-2 group flex-1 shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_-5px_rgba(255,255,255,0.4)]"
        >
          <DiscordIcon className="w-5 h-5" />
          <span>Discord</span>
          <ArrowRight className="w-4 h-4 opacity-50 -ml-1 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
        </a>
      </div>

      {/* Footer Info / Status Line */}
      <div className="mt-16 pt-6 border-t border-zinc-900/50 w-full flex items-center justify-between">
        <div className="flex items-center gap-2">
           <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono font-medium">
            Módulo de Proteção
          </span>
        </div>
        <span className="text-[10px] text-zinc-600 font-mono">
          ONLINE
        </span>
      </div>

    </div>
  );
};

export default MaintenancePage;