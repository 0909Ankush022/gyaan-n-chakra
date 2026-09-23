import { ScanSearch, ClipboardCheck, Route, RefreshCw, SlidersHorizontal } from 'lucide-react';
import { SectionShell } from '@/components/SectionShell';
import { Reveal } from '@/components/Reveal';
import { solutionPoints } from '@/data/content';

const iconMap: Record<string, typeof ScanSearch> = {
  ScanSearch, ClipboardCheck, Route, RefreshCw, SlidersHorizontal,
};

export function Solution() {
  return (
    <SectionShell
      id="solution"
      eyebrow="Our Solution"
      title="A Cycle That Learns About the Learner"
      subtitle="Instead of a fixed course, Gyaan-n-Chakra builds a personalized learning cycle for each student — then adapts it after every assessment based on deep performance analysis."
      className="bg-gradient-to-b from-white to-emerald-50/50"
    >
      <div className="grid gap-6 lg:grid-cols-5">
        {solutionPoints.map((point, i) => {
          const Icon = iconMap[point.icon] ?? ScanSearch;
          return (
            <Reveal key={point.title} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-emerald-100 bg-white p-6 transition-all hover:border-emerald-300 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 ring-1 ring-inset ring-emerald-200 transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-slate-900">{point.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{point.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
