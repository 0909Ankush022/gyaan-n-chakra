import { Brain, ArrowRight, Sparkles, RefreshCw, Bot } from 'lucide-react';
import { project } from '@/data/content';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background */}
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/60 via-white/80 to-emerald-50/40" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-emerald-300/20 blur-[120px]" />
      <div className="absolute top-1/3 right-1/4 h-[300px] w-[300px] rounded-full bg-teal-300/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-4 py-1.5 text-sm text-emerald-700 backdrop-blur-sm animate-fade-in shadow-sm">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <span>SIH {project.sihId} · {project.problemStatementCategory}</span>
          </div>

          <h1 className="mt-8 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight animate-fade-up">
            <span className="ai-gradient-text">{project.name}</span>
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-semibold text-slate-700 animate-fade-up" style={{ animationDelay: '100ms' }}>
            {project.tagline}
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed animate-fade-up" style={{ animationDelay: '200ms' }}>
            {project.subtitle}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '300ms' }}>
            <a
              href="#dashboard"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-emerald-500/25 hover:from-emerald-400 hover:to-teal-500 transition-all"
            >
              Experience the Demo
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white/70 px-7 py-3.5 text-base font-semibold text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50 transition-all backdrop-blur-sm shadow-sm"
            >
              <RefreshCw className="h-5 w-5 text-emerald-500" />
              How It Works
            </a>
          </div>
        </div>

        {/* Live indicator */}
        <div className="relative mx-auto mt-12 max-w-md animate-fade-up" style={{ animationDelay: '350ms' }}>
          <div className="flex items-center justify-center gap-2.5 rounded-full border border-emerald-200 bg-white/60 py-2 px-5 backdrop-blur-sm">
            <div className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
            <Bot className="h-4 w-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-700">Adaptive Engine — Live</span>
          </div>
        </div>

        {/* Cycle visual */}
        <div className="relative mx-auto mt-16 max-w-3xl animate-fade-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-center">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              {[
                { label: 'Experience', color: 'from-emerald-400 to-emerald-600', icon: '🧪' },
                { label: 'Reflect', color: 'from-sky-400 to-sky-600', icon: '👁️' },
                { label: 'Conceptualise', color: 'from-amber-400 to-amber-600', icon: '💡' },
                { label: 'Experiment', color: 'from-rose-400 to-rose-600', icon: '🚀' },
              ].map((stage) => (
                <div key={stage.label} className="flex flex-col items-center gap-3">
                  <div className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${stage.color} text-2xl shadow-lg`}>
                    {stage.icon}
                  </div>
                  <span className="text-sm font-medium text-slate-600">{stage.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Brain className="h-4 w-4 text-emerald-500" />
            <span>The Kolb Learning Cycle — adapted continuously</span>
          </div>
        </div>
      </div>
    </section>
  );
}
