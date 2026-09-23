import { Brain, Github, Mail } from 'lucide-react';
import { project } from '@/data/content';

export function Footer() {
  return (
    <footer className="border-t border-emerald-100 bg-emerald-50/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 shadow-lg shadow-emerald-500/20">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">{project.name}</span>
            </div>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-xs">
              {project.tagline}. An SIH {project.sihId} prototype for {project.problemStatementCategory}.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Navigate</h4>
            <ul className="space-y-2">
              <li><a href="#problem" className="text-sm text-slate-600 hover:text-emerald-700 transition-colors">Problem</a></li>
              <li><a href="#solution" className="text-sm text-slate-600 hover:text-emerald-700 transition-colors">Solution</a></li>
              <li><a href="#features" className="text-sm text-slate-600 hover:text-emerald-700 transition-colors">Features</a></li>
              <li><a href="#dashboard" className="text-sm text-slate-600 hover:text-emerald-700 transition-colors">Dashboard Demo</a></li>
              <li><a href="#team" className="text-sm text-slate-600 hover:text-emerald-700 transition-colors">Team</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Project</h4>
            <ul className="space-y-2">
              <li className="text-sm text-slate-600">SIH ID: {project.sihId}</li>
              <li className="text-sm text-slate-600">{project.college}</li>
              <li className="text-sm text-slate-600">Team: {project.teamName}</li>
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-200 bg-white text-slate-600 hover:text-emerald-700 hover:border-emerald-300 transition-all">
                <Github className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-200 bg-white text-slate-600 hover:text-emerald-700 hover:border-emerald-300 transition-all">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-emerald-100 pt-6 text-center">
          <p className="text-xs text-slate-500">
            Built for Smart India Hackathon {new Date().getFullYear()} · Internal Round Prototype · {project.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
