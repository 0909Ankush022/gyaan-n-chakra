import { useState } from 'react';
import { SectionShell } from '@/components/SectionShell';
import { Reveal } from '@/components/Reveal';
import { DashboardDemoInner } from '@/components/DashboardDemoInner';
import { supabase } from '@/lib/supabase';

type Props = {
  savedSnapshot: { learner_name: string; assessment_score: number } | null;
};

export type DemoPhase = 'profile' | 'assessment' | 'analysis' | 'chapters' | 'cycle';

export function DashboardDemo({ savedSnapshot }: Props) {
  const [phase, setPhase] = useState<DemoPhase>('profile');
  const [learnerName, setLearnerName] = useState(savedSnapshot?.learner_name ?? '');
  const [result, setResult] = useState<import('@/data/content').AssessmentResult | null>(null);
  const [mode, setMode] = useState<'automatic' | 'manual'>('automatic');

  const handleSave = async (name: string, score: number) => {
    if (!supabase || !name) return;
    try {
      await supabase.from('learning_demo_snapshots').insert({
        learner_name: name,
        mode,
        assessment_score: score,
        snapshot: { phase: 'analysis', savedAt: new Date().toISOString() },
      });
    } catch {
      // Prototype — silently continue if persistence is unavailable
    }
  };

  const phaseOrder: DemoPhase[] = ['profile', 'assessment', 'analysis', 'chapters', 'cycle'];

  return (
    <SectionShell
      id="dashboard"
      eyebrow="Interactive Prototype"
      title="Try the Adaptive Engine"
      subtitle="Walk through a real learning cycle: enter your profile, take a diagnostic assessment, get performance analysis, see recommended chapters with video lectures, and receive your adapted next cycle."
      className="bg-gradient-to-b from-white to-emerald-50/50"
    >
      <Reveal>
        <div className="mx-auto max-w-5xl">
          {/* Phase indicator */}
          <div className="mb-8 flex items-center justify-center gap-1.5 sm:gap-3">
            {([
              { key: 'profile', label: 'Profile', icon: '👤' },
              { key: 'assessment', label: 'Assessment', icon: '📝' },
              { key: 'analysis', label: 'Analysis', icon: '🧠' },
              { key: 'chapters', label: 'Chapters', icon: '📚' },
              { key: 'cycle', label: 'Next Cycle', icon: '🔄' },
            ] as { key: DemoPhase; label: string; icon: string }[]).map((step, i) => {
              const active = phase === step.key;
              const passed = phaseOrder.indexOf(phase) > i;
              return (
                <div key={step.key} className="flex items-center gap-1.5 sm:gap-3">
                  <div className={`flex flex-col items-center gap-1.5 transition-all ${active ? 'scale-110' : ''}`}>
                    <div className={`flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full text-xs sm:text-base font-bold transition-all ${
                      active
                        ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/30'
                        : passed
                        ? 'bg-emerald-100 text-emerald-600 ring-1 ring-emerald-300'
                        : 'bg-slate-200 text-slate-400'
                    }`}>
                      {passed ? '✓' : step.icon}
                    </div>
                    <span className={`text-[10px] sm:text-xs font-medium ${active ? 'text-emerald-700' : passed ? 'text-slate-600' : 'text-slate-400'}`}>
                      {step.label}
                    </span>
                  </div>
                  {i < 4 && (
                    <div className={`h-0.5 w-4 sm:w-8 rounded-full transition-colors ${passed ? 'bg-emerald-400' : 'bg-slate-200'}`} />
                  )}
                </div>
              );
            })}
          </div>

          <DashboardDemoInner
            phase={phase}
            setPhase={setPhase}
            learnerName={learnerName}
            setLearnerName={setLearnerName}
            result={result}
            setResult={setResult}
            mode={mode}
            setMode={setMode}
            onSave={handleSave}
          />
        </div>
      </Reveal>
    </SectionShell>
  );
}
