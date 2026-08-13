import React, { useState } from 'react';
import { useRabbitStore } from '../store/useRabbitStore';
import { TOPOLOGY_PRESETS } from '../utils/presets';
import { Play, Pause, RotateCcw, BookOpen, Wifi, WifiOff, Gauge, FileText } from 'lucide-react';
import { GuideModal } from './GuideModal';
import { useLang } from '../lib/i18n';

export const Header: React.FC = () => {
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const isRunning = useRabbitStore((s) => s.isRunning);
  const setIsRunning = useRabbitStore((s) => s.setIsRunning);
  const simSpeed = useRabbitStore((s) => s.simSpeed);
  const setSimSpeed = useRabbitStore((s) => s.setSimSpeed);
  const networkInterrupted = useRabbitStore((s) => s.networkInterrupted);
  const setNetworkInterrupted = useRabbitStore((s) => s.setNetworkInterrupted);
  const metrics = useRabbitStore((s) => s.metrics);
  const resetSimulation = useRabbitStore((s) => s.resetSimulation);
  const loadPreset = useRabbitStore((s) => s.loadPreset);
  const tutorialActive = useRabbitStore((s) => s.tutorialActive);
  const setTutorialActive = useRabbitStore((s) => s.setTutorialActive);

  // Hook ngôn ngữ
  const { lang, setLang, t } = useLang();

  return (
    <>
      <header className="h-14 border-b border-slate-800 flex items-center justify-between px-5 bg-[#111827] z-20 shrink-0 select-none">
        {/* Brand & Version */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.4)]">
            <div className="w-4 h-4 border-2 border-white rotate-45" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
              Rabbit<span className="text-orange-500">Lab</span>
              <span className="text-[10px] font-mono font-medium bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">
                v2.4 REALTIME SIM
              </span>
            </h1>
          </div>
        </div>

        {/* Real-time Ticker Metrics */}
        <div className="hidden lg:flex items-center gap-6 border-x border-slate-800 px-6">
          <div className="text-center">
            <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">{t('header.publishRate')}</p>
            <p className="text-xs font-mono font-bold text-purple-400">{metrics.publishRate * Math.round(simSpeed)} msg/s</p>
          </div>
          <div className="text-center">
            <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">{t('header.consumeRate')}</p>
            <p className="text-xs font-mono font-bold text-sky-400">{metrics.consumeRate * Math.round(simSpeed)} msg/s</p>
          </div>
          <div className="text-center">
            <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">{t('header.totalReady')}</p>
            <p className="text-xs font-mono font-bold text-orange-400">{metrics.totalReady}</p>
          </div>
          <div className="text-center">
            <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">{t('header.unacked')}</p>
            <p className="text-xs font-mono font-bold text-yellow-400">{metrics.totalUnacked}</p>
          </div>
        </div>

        {/* Control Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Toggle: pill [EN | VI] */}
          <div className="flex items-center bg-slate-900 border border-slate-700 rounded-full p-0.5 text-[10px] font-mono font-bold shrink-0">
            <button
              id="lang-toggle-en"
              onClick={() => setLang('en')}
              className={`px-2.5 py-0.5 rounded-full transition-all duration-200 ${
                lang === 'en'
                  ? 'bg-orange-500 text-white shadow-[0_0_8px_rgba(249,115,22,0.5)]'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              EN
            </button>
            <button
              id="lang-toggle-vi"
              onClick={() => setLang('vi')}
              className={`px-2.5 py-0.5 rounded-full transition-all duration-200 ${
                lang === 'vi'
                  ? 'bg-orange-500 text-white shadow-[0_0_8px_rgba(249,115,22,0.5)]'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              VI
            </button>
          </div>

          {/* Documentation Guide Button */}
          <button
            onClick={() => setIsGuideOpen(true)}
            className="px-2.5 py-1.5 rounded text-xs font-bold flex items-center gap-1.5 bg-orange-950/60 hover:bg-orange-900/80 text-orange-300 border border-orange-500/40 transition-all shadow-[0_0_10px_rgba(249,115,22,0.15)]"
          >
            <FileText className="w-3.5 h-3.5 text-orange-400" />
            <span className="hidden sm:inline">{t('header.guide')}</span>
          </button>

          {/* Preset Selector */}
          <select
            onChange={(e) => loadPreset(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded px-2.5 py-1.5 font-mono focus:outline-none focus:border-orange-500"
          >
            <option value="">{t('header.loadPreset')}</option>
            {TOPOLOGY_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* Speed Selector */}
          <div className="hidden md:flex items-center bg-slate-900 border border-slate-800 rounded p-0.5">
            <Gauge className="w-3.5 h-3.5 text-slate-500 ml-1.5 mr-1" />
            {[0.5, 1, 2, 4].map((s) => (
              <button
                key={s}
                onClick={() => setSimSpeed(s)}
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded transition-all ${
                  simSpeed === s ? 'bg-orange-500 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

          {/* Network Interruption Toggle */}
          <button
            onClick={() => setNetworkInterrupted(!networkInterrupted)}
            title={networkInterrupted ? t('header.netDownTitle') : t('header.netOkTitle')}
            className={`px-2.5 py-1.5 rounded text-xs font-bold flex items-center gap-1.5 border transition-all ${
              networkInterrupted
                ? 'bg-rose-950/80 border-rose-500 text-rose-200 animate-pulse'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600'
            }`}
          >
            {networkInterrupted ? <WifiOff className="w-3.5 h-3.5 text-rose-400" /> : <Wifi className="w-3.5 h-3.5 text-emerald-400" />}
            <span className="hidden sm:inline">{networkInterrupted ? t('header.netDown') : t('header.netOk')}</span>
          </button>

          {/* Play / Pause Toggle */}
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1.5 transition-all ${
              isRunning
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                : 'bg-amber-600 hover:bg-amber-500 text-white'
            }`}
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? t('header.running') : t('header.paused')}</span>
          </button>

          {/* Guided Tutorial */}
          <button
            onClick={() => setTutorialActive(!tutorialActive)}
            className={`px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1.5 border transition-all ${
              tutorialActive
                ? 'bg-purple-600 text-white border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                : 'bg-slate-800 hover:bg-slate-700 text-purple-300 border-purple-500/40'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t('header.tutorial')}</span>
          </button>

          {/* Reset */}
          <button
            onClick={resetSimulation}
            title="Reset Topology to Default"
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1.5 rounded text-xs font-bold border border-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Guide Documentation Modal */}
      <GuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </>
  );
};
