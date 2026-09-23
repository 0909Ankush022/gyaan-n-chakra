import { Target, Repeat, Gauge, Hand, RefreshCw, SlidersHorizontal, Brain, Route } from 'lucide-react';
import { SectionShell } from '@/components/SectionShell';
import { Reveal } from '@/components/Reveal';
import { impactStats, impactPoints } from '@/data/content';

const iconMap: Record<string, typeof Target> = {
  Target, Repeat, Gauge, Hand, RefreshCw, SlidersHorizontal, Brain, Route,
};

export function Impact() {
  return (
    <SectionShell
      id="impact"
      eyebrow="Impact & Benefits"
      title="Why This Matters"
      subtitle="The platform doesn't just deliver content — it creates a continuous feedback loop where every learner improves in the way that works best for them."
      className="bg-white"
    >
      {/* Stats */}
      <div className="mb-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {impactStats.map((stat, i) => {
          const Icon = iconMap[stat.icon] ?? Target;
          return (
            <Reveal key={stat.label} delay={i * 100}>
              <div className="rounded-2xl border border-emerald-100 bg-gradient-to-b from-emerald-50/80 to-white p-6 text-center shadow-sm">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 ring-1 ring-inset ring-emerald-200">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mt-4 text-3xl font-bold text-slate-900">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-600">{stat.label}</div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Impact points */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {impactPoints.map((point, i) => {
          const Icon = iconMap[point.icon] ?? Target;
          return (
            <Reveal key={point.title} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-lg">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 ring-1 ring-inset ring-emerald-200 transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{point.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{point.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
