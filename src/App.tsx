import React, { useEffect } from 'react';
import { useRabbitStore } from './store/useRabbitStore';
import { Header } from './components/Header';
import { SidebarNodeLibrary } from './components/SidebarNodeLibrary';
import { RabbitCanvas } from './components/Canvas/RabbitCanvas';
import { NodeInspector } from './components/Inspector/NodeInspector';
import { EventLogPanel } from './components/Inspector/EventLogPanel';
import { BottomDrawer } from './components/BottomPanel/BottomDrawer';
import { TutorialModal } from './components/TutorialModal';

export default function App() {
  const tickSimulation = useRabbitStore((s) => s.tickSimulation);

  // Simulation Game Loop (~20 ticks per second)
  useEffect(() => {
    let lastTime = performance.now();
    const interval = setInterval(() => {
      const now = performance.now();
      const delta = now - lastTime;
      lastTime = now;
      tickSimulation(delta);
    }, 50);

    return () => clearInterval(interval);
  }, [tickSimulation]);

  return (
    <div className="h-screen w-screen bg-[#0F172A] text-slate-300 font-sans flex flex-col overflow-hidden select-none">
      {/* Header Bar */}
      <Header />

      {/* Main Studio Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Node Library Sidebar */}
        <SidebarNodeLibrary />

        {/* Central Interactive Message-Flow Canvas */}
        <main className="flex-1 relative overflow-hidden">
          <RabbitCanvas />
        </main>

        {/* Right Inspector & Event Stream Sidebar */}
        <aside className="w-64 border-l border-slate-800 bg-[#0B0F1A] flex flex-col shrink-0 overflow-hidden">
          <NodeInspector />
          <EventLogPanel />
        </aside>
      </div>

      {/* Bottom Message Stream & Metrics Drawer */}
      <BottomDrawer />

      {/* Interactive Guided Learning Modal */}
      <TutorialModal />
    </div>
  );
}
