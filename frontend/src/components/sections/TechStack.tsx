import { Code, Palette, Database, Brain, RefreshCw, Zap } from 'lucide-react';
import { SectionShell } from '@/components/SectionShell';
import { Reveal } from '@/components/Reveal';
import { techStack } from '@/data/content';

const iconMap: Record<string, typeof Code> = {
  Code, Palette, Database, Brain, RefreshCw, Zap,
};

export function TechStack() {
  return (
    <SectionShell
      id="tech-stack"
      eyebrow="Technology Stack"
      title="Built With Modern Tools"
      subtitle="Adaptive logic meets modern web technologies and a reliable database layer."
      className="bg-gradient-to-b from-emerald-50/50 to-white"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((tech, i) => {
          const Icon = iconMap[tech.icon] ?? Code;
          return (
            <Reveal key={tech.name} delay={i * 80}>
              <div className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-emerald-300 hover:shadow-lg">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-600 ring-1 ring-inset ring-emerald-200 transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{tech.name}</h3>
                  <p className="text-sm text-slate-600">{tech.category}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
