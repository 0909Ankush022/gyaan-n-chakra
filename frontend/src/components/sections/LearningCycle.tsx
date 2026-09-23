import { FlaskConical, Eye, Lightbulb, Rocket } from 'lucide-react';
import { SectionShell } from '@/components/SectionShell';
import { Reveal } from '@/components/Reveal';
import { learningCycleStages } from '@/data/content';

const iconMap: Record<string, typeof FlaskConical> = {
  FlaskConical, Eye, Lightbulb, Rocket,
};

const colorMap: Record<string, { bg: string; text: string; ring: string; dot: string }> = {
  emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600', ring: 'ring-emerald-200', dot: 'bg-emerald-500' },
  sky: { bg: 'bg-sky-100', text: 'text-sky-600', ring: 'ring-sky-200', dot: 'bg-sky-500' },
  amber: { bg: 'bg-amber-100', text: 'text-amber-600', ring: 'ring-amber-200', dot: 'bg-amber-500' },
  rose: { bg: 'bg-rose-100', text: 'text-rose-600', ring: 'ring-rose-200', dot: 'bg-rose-500' },
};

export function LearningCycle() {
  return (
    <SectionShell
      id="learning-cycle"
      eyebrow="The Learning Cycle"
      title="Four Stages, Repeating"
      subtitle="Each personalized cycle is built on Kolb's experiential learning model — experience, reflection, conceptualisation, and experimentation — then the system adapts the next one."
      className="bg-white"
    >
      <div className="relative mx-auto max-w-5xl">
        {/* Cycle connector */}
        <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[320px] w-[320px] rounded-full border-2 border-dashed border-emerald-200" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {learningCycleStages.map((stage, i) => {
            const Icon = iconMap[stage.icon] ?? FlaskConical;
            const colors = colorMap[stage.color] ?? colorMap.emerald;
            return (
              <Reveal key={stage.stage} delay={i * 120}>
                <div className="group relative h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-emerald-300 hover:shadow-lg">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${colors.bg} ${colors.text} ring-1 ring-inset ${colors.ring} transition-transform group-hover:scale-110`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${colors.dot}`} />
                    <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Stage {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">{stage.stage}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{stage.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
