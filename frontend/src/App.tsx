import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Problem } from '@/components/sections/Problem';
import { Solution } from '@/components/sections/Solution';
import { Features } from '@/components/sections/Features';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { LearningCycle } from '@/components/sections/LearningCycle';
import { DashboardDemo } from '@/components/sections/DashboardDemo';
import { Impact } from '@/components/sections/Impact';
import { TechStack } from '@/components/sections/TechStack';
import { Team } from '@/components/sections/Team';
import { Footer } from '@/components/sections/Footer';

export default function App() {
  const [savedSnapshot, setSavedSnapshot] = useState<{ learner_name: string; assessment_score: number } | null>(null);

  useEffect(() => {
    if (!supabase) return;
    (async () => {
      const { data } = await supabase
        .from('learning_demo_snapshots')
        .select('learner_name, assessment_score')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (data) setSavedSnapshot(data);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-emerald-50/40 text-slate-800 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <HowItWorks />
        <LearningCycle />
        <DashboardDemo savedSnapshot={savedSnapshot} />
        <Impact />
        <TechStack />
        <Team />
      </main>
      <Footer />
    </div>
  );
}
