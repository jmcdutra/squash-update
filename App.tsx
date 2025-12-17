import React from 'react';
import MaintenancePage from './components/MaintenancePage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-black text-foreground antialiased relative overflow-hidden selection:bg-white/20">
        
        {/* Spotlight Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/[0.03] blur-[120px] rounded-full pointer-events-none" />
        
        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] pointer-events-none" />
        
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black pointer-events-none" />
        
        <main className="flex-1 flex items-center justify-center relative z-10 p-6">
          <MaintenancePage />
        </main>
    </div>
  );
};

export default App;