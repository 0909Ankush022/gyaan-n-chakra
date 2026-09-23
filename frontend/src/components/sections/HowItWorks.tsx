import {
  UserPlus, ClipboardCheck, Brain, BookOpen,
  GraduationCap, FileQuestion, RefreshCw,
} from 'lucide-react';
import { SectionShell } from '@/components/SectionShell';
import { Reveal } from '@/components/Reveal';
import { workflowSteps } from '@/data/content';

const iconMap: Record<string, typeof UserPlus> = {
  UserPlus, ClipboardCheck, Brain, BookOpen,
  GraduationCap, FileQuestion, RefreshCw,
};

export function HowItWorks() {
  return (
    <SectionShell
      id="how-it-works"
      eyebrow="How It Works"
      title="The Continuous Feedback Loop"
      subtitle="The learner profiles, gets assessed, receives performance analysis, gets chapter recommendations with video lectures, follows a personalized cycle, is tested, and receives an improved next cycle — then the loop repeats."
      className="bg-gradient-to-b from-emerald-50/50 to-white"
    >
      <div className="relative">
        {/* Connecting line */}
        <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-200/0 via-emerald-300/50 to-emerald-200/0" />

        <div className="grid gap-8 lg:grid-cols-7">
          {workflowSteps.map((step) => {
            const Icon = iconMap[step.icon] ?? UserPlus;
            return (
              <Reveal key={step.step} delay={step.step * 80}>
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white ring-2 ring-emerald-300 text-emerald-600 transition-transform hover:scale-110 shadow-md">
                    <Icon className="h-5 w-5" />
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{step.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Loop arrow */}
        <Reveal delay={700}>
          <div className="mt-12 flex items-center justify-center gap-3 text-sm text-slate-500">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-emerald-400/40" />
            <RefreshCw className="h-4 w-4 text-emerald-500 animate-spin" style={{ animationDuration: '4s' }} />
            <span className="font-medium text-emerald-700">The cycle repeats — each time, smarter</span>
            <RefreshCw className="h-4 w-4 text-emerald-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }} />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-emerald-400/40" />
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
