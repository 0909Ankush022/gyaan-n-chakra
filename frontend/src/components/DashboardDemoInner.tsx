import { useState } from 'react';
import {
  User, Target, Clock, BookHeart, ArrowRight, ChevronLeft,
  CheckCircle2, AlertCircle, TrendingUp, Sparkles, Gauge,
  FlaskConical, Eye, Lightbulb, Rocket, Save, RefreshCw, SlidersHorizontal,
  Bot, PlayCircle, BookOpen, ChevronDown, ChevronUp, Cpu,
  Brain, Waves, Calculator, Grid3x3, Microscope, BarChart3, Puzzle, RotateCw, Award,
} from 'lucide-react';
import {
  assessmentQuestions, allChapters, type AssessmentResult, type Chapter,
} from '@/data/content';
import type { DemoPhase } from '@/components/sections/DashboardDemo';

type Props = {
  phase: DemoPhase;
  setPhase: (p: DemoPhase) => void;
  learnerName: string;
  setLearnerName: (n: string) => void;
  result: AssessmentResult | null;
  setResult: (r: AssessmentResult | null) => void;
  mode: 'automatic' | 'manual';
  setMode: (m: 'automatic' | 'manual') => void;
  onSave: (name: string, score: number) => void;
};

export function DashboardDemoInner({
  phase, setPhase, learnerName, setLearnerName,
  result, setResult, mode, setMode, onSave,
}: Props) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentQ, setCurrentQ] = useState(0);
  const [profile, setProfile] = useState({
    level: 'Intermediate',
    goal: 'Exam Preparation',
    time: '1-2 hours/day',
    interest: 'Science & Technology',
  });
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  // ---- Phase: Profile ----
  if (phase === 'profile') {
    return (
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 sm:p-8 animate-scale-in shadow-lg shadow-emerald-100/30">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 ring-1 ring-emerald-200">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Learner Profile</h3>
            <p className="text-xs text-emerald-600">This helps personalize your learning path</p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Your Name</label>
            <input
              type="text"
              value={learnerName}
              onChange={(e) => setLearnerName(e.target.value)}
              placeholder="Enter your name to begin"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200 transition-all"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Current Level</label>
              <select
                value={profile.level}
                onChange={(e) => setProfile({ ...profile, level: e.target.value })}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Target className="h-4 w-4 text-emerald-500" /> Learning Goal
              </label>
              <select
                value={profile.goal}
                onChange={(e) => setProfile({ ...profile, goal: e.target.value })}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              >
                <option>Exam Preparation</option>
                <option>Skill Building</option>
                <option>Conceptual Clarity</option>
                <option>General Knowledge</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-emerald-500" /> Available Time
              </label>
              <select
                value={profile.time}
                onChange={(e) => setProfile({ ...profile, time: e.target.value })}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              >
                <option>30 min/day</option>
                <option>1-2 hours/day</option>
                <option>2-4 hours/day</option>
                <option>Weekends only</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                <BookHeart className="h-4 w-4 text-emerald-500" /> Interest Area
              </label>
              <select
                value={profile.interest}
                onChange={(e) => setProfile({ ...profile, interest: e.target.value })}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              >
                <option>Science & Technology</option>
                <option>Mathematics</option>
                <option>Language & Arts</option>
                <option>Social Studies</option>
              </select>
            </div>
          </div>

          {/* Mode selector */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Adaptation Mode</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setMode('automatic')}
                className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all ${
                  mode === 'automatic'
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                    : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400'
                }`}
              >
                <Sparkles className="h-4 w-4" /> Automatic (System-driven)
              </button>
              <button
                onClick={() => setMode('manual')}
                className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all ${
                  mode === 'manual'
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                    : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" /> Manual (Learner-driven)
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            if (learnerName.trim()) setPhase('assessment');
          }}
          disabled={!learnerName.trim()}
          className="mt-6 group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-teal-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Start Assessment
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
        {!learnerName.trim() && (
          <p className="mt-2 text-center text-xs text-slate-400">Enter your name to continue</p>
        )}
      </div>
    );
  }

  // ---- Phase: Assessment ----
  if (phase === 'assessment') {
    const q = assessmentQuestions[currentQ];
    const progress = ((currentQ + 1) / assessmentQuestions.length) * 100;

    const handleAnswer = (optionIndex: number) => {
      const newAnswers = { ...answers, [q.id]: optionIndex };
      setAnswers(newAnswers);
      if (currentQ < assessmentQuestions.length - 1) {
        setTimeout(() => setCurrentQ(currentQ + 1), 300);
      } else {
        setTimeout(() => {
          const skillMap: Record<string, { correct: number; total: number; type: string }> = {};
          assessmentQuestions.forEach((question) => {
            const skill = question.skill;
            if (!skillMap[skill]) skillMap[skill] = { correct: 0, total: 0, type: question.type };
            skillMap[skill].total++;
            if (newAnswers[question.id] === question.correct) skillMap[skill].correct++;
          });

          const score = assessmentQuestions.reduce(
            (acc, question) => acc + (newAnswers[question.id] === question.correct ? 1 : 0),
            0
          );
          const total = assessmentQuestions.length;

          const skillBreakdown = Object.entries(skillMap).map(([skill, data]) => ({
            skill,
            correct: data.correct,
            total: data.total,
            type: data.type,
          }));

          const strengths = skillBreakdown
            .filter((s) => s.correct / s.total >= 0.5)
            .map((s) => s.skill);
          const weaknesses = skillBreakdown
            .filter((s) => s.correct / s.total < 0.5)
            .map((s) => s.skill);

          const reasoningScore = skillBreakdown
            .filter((s) => s.type === 'reasoning')
            .reduce((acc, s) => acc + s.correct / s.total, 0);
          const applicationScore = skillBreakdown
            .filter((s) => s.type === 'application')
            .reduce((acc, s) => acc + s.correct / s.total, 0);
          const conceptualScore = skillBreakdown
            .filter((s) => s.type === 'conceptual')
            .reduce((acc, s) => acc + s.correct / s.total, 0);

          let recommendation: string;
          let focus: string;
          let difficulty: 'Foundational' | 'Intermediate' | 'Advanced';
          let format: string;
          let recommendedChapters: string[];

          if (conceptualScore >= 0.7 && applicationScore < 0.5) {
            recommendation = 'Good theoretical understanding but poor practical application. Next cycle should emphasize experimentation and application-based activities.';
            focus = 'Application & Experimentation';
            difficulty = 'Intermediate';
            format = 'Problem-based + Hands-on practice';
            recommendedChapters = ['ch1', 'ch4', 'ch6'];
          } else if (conceptualScore < 0.5) {
            recommendation = 'Struggling with fundamental concepts. Next cycle introduces additional conceptual explanations, examples, and guided practice.';
            focus = 'Conceptual Foundations';
            difficulty = 'Foundational';
            format = 'Visual explanations + Guided examples';
            recommendedChapters = ['ch3', 'ch1', 'ch2'];
          } else if (reasoningScore < 0.5) {
            recommendation = 'Reasoning ability needs development. Next cycle includes pattern-based exercises and logical deduction practice.';
            focus = 'Logical Reasoning';
            difficulty = 'Intermediate';
            format = 'Pattern recognition + Deduction drills';
            recommendedChapters = ['ch2', 'ch1', 'ch4'];
          } else if (score / total >= 0.8) {
            recommendation = 'Consistently high performance. Next cycle progressively increases complexity and introduces advanced project-based learning.';
            focus = 'Advanced Application';
            difficulty = 'Advanced';
            format = 'Project-based + Open-ended problems';
            recommendedChapters = ['ch5', 'ch6', 'ch2'];
          } else {
            recommendation = 'Balanced performance with room to grow. Next cycle maintains current difficulty with targeted practice on weaker skills.';
            focus = 'Targeted Skill Building';
            difficulty = 'Intermediate';
            format = 'Mixed practice + Reflection prompts';
            recommendedChapters = ['ch1', 'ch2', 'ch3', 'ch4'];
          }

          const adaptedCycle = {
            focus,
            difficulty,
            format,
            activities: [
              { stage: 'Concrete Experience', icon: 'FlaskConical', activity: difficulty === 'Foundational' ? 'Start with a real-world example that illustrates the core concept' : 'Explore a complex scenario requiring multi-step reasoning' },
              { stage: 'Reflective Observation', icon: 'Eye', activity: `Guided reflection on ${weaknesses[0]?.toLowerCase() ?? 'approach'} and common pitfalls` },
              { stage: 'Abstract Conceptualisation', icon: 'Lightbulb', activity: difficulty === 'Foundational' ? 'Build mental models with visual diagrams and analogies' : 'Connect principles to form a general framework' },
              { stage: 'Active Experimentation', icon: 'Rocket', activity: focus.includes('Application') ? 'Apply to 3 new real-world problems with immediate feedback' : 'Solve practice problems with increasing complexity' },
            ],
          };

          const analysis: AssessmentResult = {
            score,
            total,
            skillBreakdown,
            analysis: {
              strengths: strengths.length ? strengths : ['Consistent effort'],
              weaknesses: weaknesses.length ? weaknesses : ['Minor gaps in speed'],
              trend: score / total >= 0.7 ? 'Improving' : score / total >= 0.4 ? 'Steady' : 'Needs support',
              recommendation,
            },
            recommendedChapters,
            adaptedCycle,
          };

          setResult(analysis);
          onSave(learnerName, score);
          setPhase('analysis');
        }, 400);
      }
    };

    return (
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 sm:p-8 animate-scale-in shadow-lg shadow-emerald-100/30">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-slate-900">
              Question {currentQ + 1} of {assessmentQuestions.length}
            </h3>
            <span className="text-sm text-emerald-600 font-medium">{q.skill}</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <p className="text-lg text-slate-900 leading-relaxed mb-6">{q.question}</p>

        <div className="space-y-3">
          {q.options.map((option, i) => {
            const selected = answers[q.id] === i;
            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all ${
                  selected
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/30'
                }`}
              >
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  selected ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        {currentQ > 0 && (
          <button
            onClick={() => setCurrentQ(currentQ - 1)}
            className="mt-5 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-emerald-700 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>
        )}
      </div>
    );
  }

  // ---- Phase: Analysis ----
  if (phase === 'analysis' && result) {
    const pct = Math.round((result.score / result.total) * 100);
    return (
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 sm:p-8 animate-scale-in shadow-lg shadow-emerald-100/30">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white ring-1 ring-emerald-300">
            <Bot className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
            </span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Performance Analysis</h3>
            <p className="text-xs text-emerald-600">Deep analysis beyond the score — for {learnerName}</p>
          </div>
        </div>

        {/* Score gauge */}
        <div className="mb-6 flex items-center gap-6 rounded-xl border border-slate-200 bg-slate-50/50 p-5">
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
            <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgb(226 232 240)" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="42" fill="none"
                stroke="url(#gradLight)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(pct / 100) * 264} 264`}
                className="transition-all duration-1000"
              />
              <defs>
                <linearGradient id="gradLight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgb(16 185 129)" />
                  <stop offset="100%" stopColor="rgb(13 148 136)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute text-center">
              <span className="text-2xl font-bold text-slate-900">{pct}%</span>
              <span className="block text-xs text-slate-500">{result.score}/{result.total}</span>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              <span className="text-sm font-medium text-slate-700">Trend: {result.analysis.trend}</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{result.analysis.recommendation}</p>
          </div>
        </div>

        {/* Skill breakdown */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-1.5">
            <Cpu className="h-4 w-4 text-emerald-500" /> Skill Breakdown
          </h4>
          <div className="space-y-3">
            {result.skillBreakdown.map((skill) => {
              const skillPct = Math.round((skill.correct / skill.total) * 100);
              const isWeak = skillPct < 50;
              return (
                <div key={skill.skill}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-slate-700">{skill.skill}</span>
                    <span className={`text-xs font-medium ${isWeak ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {skill.correct}/{skill.total}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        isWeak ? 'bg-rose-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${skillPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-700">Strengths</span>
            </div>
            <ul className="space-y-1">
              {result.analysis.strengths.map((s) => (
                <li key={s} className="text-sm text-slate-700 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-4 w-4 text-rose-600" />
              <span className="text-sm font-semibold text-rose-700">Weaknesses</span>
            </div>
            <ul className="space-y-1">
              {result.analysis.weaknesses.map((w) => (
                <li key={w} className="text-sm text-slate-700 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500" /> {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setPhase('chapters')}
            className="group flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-teal-500 transition-all"
          >
            See Recommended Chapters
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => {
              setAnswers({});
              setCurrentQ(0);
              setResult(null);
              setPhase('assessment');
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:border-emerald-300 transition-all"
          >
            <RefreshCw className="h-4 w-4" /> Retake
          </button>
        </div>
      </div>
    );
  }

  // ---- Phase: Chapters ----
  if (phase === 'chapters' && result) {
    const recommended = allChapters.filter((ch) => result.recommendedChapters.includes(ch.id));
    const others = allChapters.filter((ch) => !result.recommendedChapters.includes(ch.id));
    const displayed = [...recommended, ...others];

    const iconMap: Record<string, typeof FlaskConical> = {
      FlaskConical, Brain, Waves, Calculator, Grid3x3, Microscope,
      BarChart3, Puzzle, RotateCw, Award,
    };

    return (
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 sm:p-8 animate-scale-in shadow-lg shadow-emerald-100/30">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 ring-1 ring-emerald-200">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Recommended Chapters</h3>
            <p className="text-xs text-emerald-600">Personalized for {learnerName} based on assessment analysis</p>
          </div>
        </div>

        {/* Recommendation banner */}
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <Bot className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
          <p className="text-sm text-slate-700">
            <span className="font-semibold text-emerald-700">Recommendation:</span> Based on your performance analysis, we suggest starting with {recommended[0]?.title ?? 'the first chapter'}. Each chapter includes theory and a video lecture to help you learn at your own pace.
          </p>
        </div>

        {/* Chapter cards */}
        <div className="space-y-4">
          {displayed.map((chapter: Chapter, i) => {
            const isRecommended = result.recommendedChapters.includes(chapter.id);
            const isExpanded = expandedChapter === chapter.id;
            const isPlaying = playingVideo === chapter.id;
            const ThumbIcon = iconMap[chapter.videoThumbIcon] ?? FlaskConical;

            return (
              <div
                key={chapter.id}
                className={`rounded-xl border transition-all animate-slide-in-right ${
                  isRecommended
                    ? 'border-emerald-300 bg-emerald-50/30 shadow-md shadow-emerald-100/40'
                    : 'border-slate-200 bg-slate-50/30'
                }`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Chapter header */}
                <div className="flex items-center gap-4 p-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${chapter.videoThumbColor} shadow-md`}>
                    <ThumbIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-base font-semibold text-slate-900">{chapter.title}</h4>
                      {isRecommended && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
                          <Sparkles className="h-3 w-3" /> Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{chapter.subject} · {chapter.difficulty} · {chapter.videoDuration}</p>
                  </div>
                  <button
                    onClick={() => setExpandedChapter(isExpanded ? null : chapter.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-emerald-600 hover:border-emerald-300 transition-all"
                  >
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                </div>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="border-t border-slate-200 p-4 space-y-4 animate-fade-in">
                    {/* Reason */}
                    <div className="flex items-start gap-2 rounded-lg bg-emerald-50/50 p-3">
                      <Bot className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <p className="text-xs text-slate-600">{chapter.reason}</p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-600 leading-relaxed">{chapter.description}</p>

                    {/* Topics */}
                    <div>
                      <h5 className="text-xs font-semibold text-slate-700 mb-2">Topics Covered:</h5>
                      <div className="flex flex-wrap gap-2">
                        {chapter.topics.map((topic) => (
                          <span key={topic} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Theory */}
                    <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
                      <h5 className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-emerald-500" /> Theory
                      </h5>
                      <p className="text-sm text-slate-600 leading-relaxed">{chapter.theory}</p>
                    </div>

                    {/* Video lecture placeholder */}
                    <div className="rounded-xl overflow-hidden border border-slate-200">
                      <div
                        className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${chapter.videoThumbColor} cursor-pointer group`}
                        onClick={() => setPlayingVideo(isPlaying ? null : chapter.id)}
                      >
                        {!isPlaying && (
                          <>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                            <div className="relative flex flex-col items-center gap-3">
                              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-xl transition-transform group-hover:scale-110">
                                <PlayCircle className="h-8 w-8 text-emerald-600" />
                              </div>
                              <span className="text-sm font-semibold text-white drop-shadow">Play Video Lecture</span>
                            </div>
                            <span className="absolute bottom-3 right-3 rounded-md bg-black/50 px-2 py-1 text-xs font-medium text-white">
                              {chapter.videoDuration}
                            </span>
                          </>
                        )}
                        {isPlaying && (
                          <div className="relative flex flex-col items-center gap-3 animate-fade-in">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-xl animate-pulse-slow">
                              <PlayCircle className="h-8 w-8 text-emerald-600" />
                            </div>
                            <div className="text-center">
                              <span className="text-sm font-semibold text-white drop-shadow block">{chapter.videoTitle}</span>
                              <span className="text-xs text-white/80">[Video lecture placeholder — embed your video here]</span>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 bg-white px-4 py-3">
                        <PlayCircle className="h-4 w-4 text-emerald-500" />
                        <span className="text-sm font-medium text-slate-700">{chapter.videoTitle}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => setPhase('cycle')}
            className="group flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-teal-500 transition-all"
          >
            See Adapted Cycle
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => setPhase('analysis')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:border-emerald-300 transition-all"
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </button>
        </div>
      </div>
    );
  }

  // ---- Phase: Cycle ----
  if (phase === 'cycle' && result) {
    const iconMap: Record<string, typeof FlaskConical> = {
      FlaskConical, Eye, Lightbulb, Rocket,
    };
    const colorMap: Record<string, string> = {
      'Concrete Experience': 'from-emerald-400 to-emerald-600',
      'Reflective Observation': 'from-sky-400 to-sky-600',
      'Abstract Conceptualisation': 'from-amber-400 to-amber-600',
      'Active Experimentation': 'from-rose-400 to-rose-600',
    };

    return (
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 sm:p-8 animate-scale-in shadow-lg shadow-emerald-100/30">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 ring-1 ring-emerald-200">
            <RefreshCw className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Your Adapted Learning Cycle</h3>
            <p className="text-xs text-emerald-600">
              {mode === 'automatic' ? 'System-generated based on your assessment' : 'Manual mode — you can customize this'}
            </p>
          </div>
        </div>

        {/* Cycle summary */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
            <div className="flex items-center gap-2 mb-1">
              <Target className="h-4 w-4 text-emerald-500" />
              <span className="text-xs font-medium text-slate-500">Focus Area</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">{result.adaptedCycle.focus}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
            <div className="flex items-center gap-2 mb-1">
              <Gauge className="h-4 w-4 text-emerald-500" />
              <span className="text-xs font-medium text-slate-500">Difficulty</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">{result.adaptedCycle.difficulty}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
            <div className="flex items-center gap-2 mb-1">
              <BookHeart className="h-4 w-4 text-emerald-500" />
              <span className="text-xs font-medium text-slate-500">Format</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">{result.adaptedCycle.format}</p>
          </div>
        </div>

        {/* Cycle stages */}
        <div className="space-y-4">
          {result.adaptedCycle.activities.map((activity, i) => {
            const Icon = iconMap[activity.icon] ?? FlaskConical;
            const gradient = colorMap[activity.stage] ?? 'from-emerald-400 to-emerald-600';
            return (
              <div
                key={i}
                className="flex gap-4 rounded-xl border border-slate-200 bg-slate-50/50 p-4 animate-slide-in-right"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-md`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Stage {i + 1}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">{activity.stage}</h4>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{activity.activity}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mode note */}
        {mode === 'manual' && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4">
            <SlidersHorizontal className="h-5 w-5 shrink-0 text-sky-600 mt-0.5" />
            <p className="text-sm text-slate-700">
              <span className="font-semibold text-sky-700">Manual Mode:</span> You can modify any stage of this cycle. The recommendation is shown as a starting point — adjust activities, difficulty, or format to match your preference.
            </p>
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              setAnswers({});
              setCurrentQ(0);
              setResult(null);
              setPhase('assessment');
            }}
            className="group flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-teal-500 transition-all"
          >
            <RefreshCw className="h-5 w-5" />
            Start New Cycle
          </button>
          <button
            onClick={() => setPhase('profile')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:border-emerald-300 transition-all"
          >
            <User className="h-4 w-4" /> New Profile
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
          <Save className="h-3.5 w-3.5" />
          <span>Your last session was saved to the demo database</span>
        </div>
      </div>
    );
  }

  return null;
}
