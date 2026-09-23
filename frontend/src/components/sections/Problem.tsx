import { Users, Brain, TrendingDown, Eye } from 'lucide-react';
import { SectionShell } from '@/components/SectionShell';
import { Reveal } from '@/components/Reveal';
import { project, problemPoints } from '@/data/content';

const iconMap: Record<string, typeof Users> = {
  Users, Brain, TrendingDown, Eye,
};

export function Problem() {
  return (
    <SectionShell
      id="problem"
      eyebrow="The Problem"
      title="Same Course, Different Learners"
      subtitle={project.problemStatement}
      className="bg-white"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {problemPoints.map((point, i) => {
          const Icon = iconMap[point.icon] ?? Users;
          return (
            <Reveal key={point.title} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:border-rose-300 hover:bg-rose-50/30 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{point.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{point.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
