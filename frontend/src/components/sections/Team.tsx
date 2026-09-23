import { GraduationCap, Users } from 'lucide-react';
import { SectionShell } from '@/components/SectionShell';
import { Reveal } from '@/components/Reveal';
import { project, teamMembers } from '@/data/content';

export function Team() {
  return (
    <SectionShell
      id="team"
      eyebrow="The Team"
      title="Meet the Builders"
      subtitle={`Team ${project.teamName} from ${project.college}`}
      className="bg-white"
    >
      <div className="mx-auto max-w-4xl">
        {/* College badge */}
        <Reveal>
          <div className="mb-10 flex items-center justify-center">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-2.5">
              <GraduationCap className="h-5 w-5 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700">{project.college}</span>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, i) => (
            <Reveal key={member.name} delay={i * 80}>
              <div className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-5 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-lg">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 text-lg font-bold text-emerald-600 ring-1 ring-inset ring-emerald-200 transition-transform group-hover:scale-110">
                  {member.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{member.name}</h3>
                  <p className="text-sm text-slate-600">{member.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={500}>
          <div className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Users className="h-4 w-4 text-emerald-500" />
            <span>Team Name: {project.teamName}</span>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
