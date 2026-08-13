import React from 'react';
import { useRabbitStore } from '../store/useRabbitStore';
import { TUTORIAL_STEPS } from '../utils/presets';
import { useLang } from '../lib/i18n';
import confetti from 'canvas-confetti';
import { BookOpen, CheckCircle, ArrowRight, ArrowLeft, X, Sparkles, Play } from 'lucide-react';

export const TutorialModal: React.FC = () => {
  const tutorialActive = useRabbitStore((s) => s.tutorialActive);
  const setTutorialActive = useRabbitStore((s) => s.setTutorialActive);
  const tutorialStepIndex = useRabbitStore((s) => s.tutorialStepIndex);
  const setTutorialStep = useRabbitStore((s) => s.setTutorialStep);
  const loadPreset = useRabbitStore((s) => s.loadPreset);
  const { t } = useLang();

  if (!tutorialActive) return null;

  const currentStep = TUTORIAL_STEPS[tutorialStepIndex] || TUTORIAL_STEPS[0];
  const isLast = tutorialStepIndex === TUTORIAL_STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      setTutorialActive(false);
    } else {
      const nextIdx = tutorialStepIndex + 1;
      setTutorialStep(nextIdx);
      if (TUTORIAL_STEPS[nextIdx]?.topologyPresetKey) {
        loadPreset(TUTORIAL_STEPS[nextIdx].topologyPresetKey);
      }
    }
  };

  const handlePrev = () => {
    if (tutorialStepIndex > 0) {
      const prevIdx = tutorialStepIndex - 1;
      setTutorialStep(prevIdx);
      if (TUTORIAL_STEPS[prevIdx]?.topologyPresetKey) {
        loadPreset(TUTORIAL_STEPS[prevIdx].topologyPresetKey);
      }
    }
  };

  const handleLoadStepPreset = () => {
    if (currentStep.topologyPresetKey) {
      loadPreset(currentStep.topologyPresetKey);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="bg-[#0F172A] border border-slate-800 rounded-xl max-w-xl w-full p-6 shadow-2xl space-y-5 text-slate-200 relative">
        {/* Close Button */}
        <button
          onClick={() => setTutorialActive(false)}
          className="absolute top-4 right-4 text-slate-500 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Step Indicator Header */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500 flex items-center justify-center text-purple-400 font-bold text-sm">
            {currentStep.id}
          </div>
          <div>
            <p className="text-[10px] uppercase font-mono tracking-wider text-purple-400 font-bold">
              {t('tutorial.header')} ({tutorialStepIndex + 1} of {TUTORIAL_STEPS.length})
            </p>
            <h2 className="text-base font-bold text-white">{currentStep.title}</h2>
          </div>
        </div>

        {/* Concept Box */}
        <div className="p-3 bg-purple-950/30 border border-purple-500/30 rounded-lg">
          <p className="text-[11px] font-bold text-purple-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            {t('tutorial.concept')}: {currentStep.concept}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">{currentStep.description}</p>
        </div>

        {/* Action Instructions */}
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg space-y-2">
          <p className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" />
            {t('tutorial.tryIt')}
          </p>
          <p className="text-xs text-slate-200">{currentStep.instructions}</p>
          <p className="text-[10px] text-slate-400 italic">{t('tutorial.goal')}: {currentStep.expectedGoal}</p>
        </div>

        {/* Topology Auto-Loader Button */}
        <button
          onClick={handleLoadStepPreset}
          className="w-full bg-slate-800 hover:bg-slate-700 border border-purple-500/40 text-purple-200 py-2 rounded text-xs font-bold flex items-center justify-center gap-2 transition-all"
        >
          <Play className="w-3.5 h-3.5 text-purple-400" />
          {t('tutorial.loadTopology')} {currentStep.id}
        </button>

        {/* Progress Dots & Nav Buttons */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-4">
          <div className="flex gap-1.5">
            {TUTORIAL_STEPS.map((_, idx) => (
              <div
                key={idx}
                onClick={() => setTutorialStep(idx)}
                className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
                  idx === tutorialStepIndex
                    ? 'bg-purple-500 ring-2 ring-purple-400'
                    : 'bg-slate-800 hover:bg-slate-700'
                }`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              disabled={tutorialStepIndex === 0}
              className="px-3 py-1.5 rounded text-xs font-bold border border-slate-700 bg-slate-900 text-slate-300 disabled:opacity-40 flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t('tutorial.prev')}
            </button>
            <button
              onClick={handleNext}
              className="px-4 py-1.5 rounded text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white flex items-center gap-1 shadow-[0_0_12px_rgba(168,85,247,0.4)]"
            >
              <span>{isLast ? t('tutorial.complete') : t('tutorial.next')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
