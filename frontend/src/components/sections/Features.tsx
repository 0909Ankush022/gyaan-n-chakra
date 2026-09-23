import {
  ClipboardCheck, Route, Gauge, BookOpen, LineChart,
  FileQuestion, Sparkles, LayoutDashboard, PlayCircle,
} from 'lucide-react';
import { SectionShell } from '@/components/SectionShell';
import { Reveal } from '@/components/Reveal';
import { features } from '@/data/content';

const iconMap: Record<string, typeof ClipboardCheck> = {
  ClipboardCheck, Route, Gauge, BookOpen, LineChart,
  FileQuestion, Sparkles, LayoutDashboard, PlayCircle,
};

export function Features() {
  return (
    <SectionShell
      id="features"
      eyebrow="Key Features"
      title="Everything the Platform Does"
      subtitle="From the first diagnostic to continuous adaptation, each feature serves a single goal: keep the learner in the right cycle at the right level."
      className="bg-white"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, i) => {
          const Icon = iconMap[feature.icon] ?? ClipboardCheck;
          return (
            <Reveal key={feature.title} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-lg hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-600 ring-1 ring-inset ring-emerald-200 transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feature.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
