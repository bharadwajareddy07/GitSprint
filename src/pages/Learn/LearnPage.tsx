// pages/Learn/LearnPage.tsx — Foundations lesson + 4 Git command categories

import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Terminal,
  GitBranch,
  Globe,
  Cpu,
  ChevronRight,
  Check,
  Layers,
} from 'lucide-react';

import { useGame } from '@/context/GameContext';
import {
  LESSON_CATEGORIES,
  type LessonCategoryId,
} from '@/data/lessons';
import {
  FOUNDATION_SECTIONS,
  COMMON_TERMINOLOGY,
  GIT_VS_GITHUB_COMPARISON,
} from '@/data/foundationsLesson';

const CATEGORY_ICONS: Record<LessonCategoryId, typeof Terminal> = {
  'basic-commands': Terminal,
  branching: GitBranch,
  'remote-operations': Globe,
  'advanced-commands': Cpu,
};

type CompareMode = 'split' | 'git' | 'github';

export function LearnPage() {
  const { setActivePage } = useGame();
  const [showFoundations, setShowFoundations] = useState(false);
  const [compareMode, setCompareMode] = useState<CompareMode>('split');
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<LessonCategoryId | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const selectedCategory = LESSON_CATEGORIES.find(
    (c) => c.id === selectedCategoryId,
  );
  const selectedLesson = selectedCategory?.lessons.find(
    (l) => l.id === selectedLessonId,
  );

  // 1. Git & GitHub Foundations Lesson View
  if (showFoundations) {
    const showGit = compareMode === 'split' || compareMode === 'git';
    const showGithub = compareMode === 'split' || compareMode === 'github';

    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-6">
        <button
          onClick={() => setShowFoundations(false)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-panel-400 hover:text-panel-100 transition-colors min-h-[36px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Learn
        </button>

        <div className="bg-panel-900 border border-panel-700 rounded-lg p-5 md:p-6 space-y-6">
          <div className="border-b border-panel-700 pb-4">
            <div className="text-[11px] font-medium text-accent-500 uppercase tracking-wider">
              Getting Started
            </div>
            <h2 className="text-xl font-semibold text-panel-100 mt-1">
              Git &amp; GitHub Foundations
            </h2>
            <p className="text-xs text-panel-400 mt-1">
              Version control concepts, workflow, terminology, and how Git and
              GitHub work together.
            </p>
          </div>

          {/* Interactive Git vs GitHub Comparison */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-panel-500">
                Interactive Git vs GitHub Comparison
              </h3>
              <div className="inline-flex rounded-md border border-panel-700 bg-panel-950 p-0.5">
                {(
                  [
                    { id: 'split', label: 'Side by Side' },
                    { id: 'git', label: 'Git' },
                    { id: 'github', label: 'GitHub' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setCompareMode(tab.id)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                      compareMode === tab.id
                        ? 'bg-accent-500 text-white'
                        : 'text-panel-400 hover:text-panel-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`grid gap-3 ${
                compareMode === 'split' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {showGit && (
                <div className="bg-panel-950 border border-panel-700 rounded-md p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-panel-100">
                      {GIT_VS_GITHUB_COMPARISON.git.name}
                    </span>
                    <span className="text-[11px] font-mono text-accent-500">
                      Local Tool
                    </span>
                  </div>
                  <p className="text-xs text-panel-400 mb-3">
                    {GIT_VS_GITHUB_COMPARISON.git.role}
                  </p>
                  <ul className="space-y-1.5">
                    {GIT_VS_GITHUB_COMPARISON.git.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs text-panel-100"
                      >
                        <Check className="w-3.5 h-3.5 text-accent-500 flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {showGithub && (
                <div className="bg-panel-950 border border-panel-700 rounded-md p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-panel-100">
                      {GIT_VS_GITHUB_COMPARISON.github.name}
                    </span>
                    <span className="text-[11px] font-mono text-accent-500">
                      Cloud Platform
                    </span>
                  </div>
                  <p className="text-xs text-panel-400 mb-3">
                    {GIT_VS_GITHUB_COMPARISON.github.role}
                  </p>
                  <ul className="space-y-1.5">
                    {GIT_VS_GITHUB_COMPARISON.github.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs text-panel-100"
                      >
                        <Check className="w-3.5 h-3.5 text-accent-500 flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* Core Concept Sections */}
          <div className="space-y-4">
            {FOUNDATION_SECTIONS.map((sec) => (
              <section
                key={sec.id}
                className="bg-panel-950/60 border border-panel-700 rounded-md p-4 space-y-2"
              >
                <h3 className="text-sm font-semibold text-panel-100">
                  {sec.title}
                </h3>
                <p className="text-xs text-panel-400 leading-relaxed">
                  {sec.body}
                </p>
                {sec.points && (
                  <ul className="pt-1 space-y-1">
                    {sec.points.map((pt) => (
                      <li
                        key={pt}
                        className={`text-xs ${
                          sec.id === 'upload-to-github'
                            ? 'font-mono text-accent-500'
                            : 'text-panel-100'
                        }`}
                      >
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Common Git and GitHub Terminology */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-panel-500">
              Common Git &amp; GitHub Terminology
            </h3>
            <div className="border border-panel-700 rounded-md divide-y divide-panel-700 overflow-hidden">
              {COMMON_TERMINOLOGY.map((item) => (
                <div
                  key={item.term}
                  className="bg-panel-950/50 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4"
                >
                  <span className="text-xs font-semibold text-panel-100 sm:w-44 flex-shrink-0">
                    {item.term}
                  </span>
                  <span className="text-xs text-panel-400 leading-relaxed">
                    {item.definition}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // 2. Dedicated Command Lesson View
  if (selectedCategory && selectedLesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-5">
        <button
          onClick={() => setSelectedLessonId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-panel-400 hover:text-panel-100 transition-colors min-h-[36px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {selectedCategory.title}
        </button>

        <article className="bg-panel-900 border border-panel-700 rounded-lg p-5 md:p-6 space-y-6">
          <div className="border-b border-panel-700 pb-4">
            <div className="text-[11px] font-medium text-accent-500 uppercase tracking-wider">
              {selectedCategory.title}
            </div>
            <h2 className="text-xl font-semibold font-mono text-panel-100 mt-1">
              {selectedLesson.command}
            </h2>
            <p className="text-sm text-panel-400 mt-1">
              {selectedLesson.summary}
            </p>
          </div>

          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-panel-500">
              Description &amp; Purpose
            </h3>
            <p className="text-sm text-panel-100 leading-relaxed">
              {selectedLesson.description}
            </p>
            <div className="bg-panel-800 border border-panel-700 rounded-md p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-accent-500 mb-1">
                Purpose
              </div>
              <p className="text-xs text-panel-400 leading-relaxed">
                {selectedLesson.purpose}
              </p>
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-panel-500">
              Syntax
            </h3>
            <pre className="bg-panel-950 border border-panel-700 rounded-md px-3.5 py-2.5 text-xs font-mono text-accent-500 overflow-x-auto">
              {selectedLesson.syntax}
            </pre>
          </section>

          <section className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-panel-500">
              Parameters &amp; Flags
            </h3>
            <div className="border border-panel-700 rounded-md divide-y divide-panel-700 overflow-hidden">
              {selectedLesson.parameters.map((param) => (
                <div
                  key={param.flag}
                  className="bg-panel-950/50 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-4"
                >
                  <code className="text-xs font-mono text-panel-100 sm:w-44 flex-shrink-0">
                    {param.flag}
                  </code>
                  <span className="text-xs text-panel-400 leading-relaxed">
                    {param.description}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-panel-500">
              Example
            </h3>
            <pre className="bg-panel-950 border border-panel-700 rounded-md px-3.5 py-2.5 text-xs font-mono text-panel-100 overflow-x-auto">
              $ {selectedLesson.example}
            </pre>
          </section>
        </article>
      </div>
    );
  }

  // 3. Category Command List View
  if (selectedCategory) {
    const Icon = CATEGORY_ICONS[selectedCategory.id];
    return (
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-6 space-y-5">
        <button
          onClick={() => setSelectedCategoryId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-panel-400 hover:text-panel-100 transition-colors min-h-[36px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Categories
        </button>

        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-md bg-panel-900 border border-panel-700 flex items-center justify-center flex-shrink-0">
            <Icon className="w-4 h-4 text-accent-500" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-panel-100">
              {selectedCategory.title}
            </h2>
            <p className="text-xs text-panel-400 mt-0.5">
              {selectedCategory.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {selectedCategory.lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => setSelectedLessonId(lesson.id)}
              className="group bg-panel-900 hover:bg-panel-800/70 border border-panel-700 hover:border-panel-600 rounded-lg p-4 text-left transition-colors flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-sm font-mono font-semibold text-panel-100">
                  {lesson.command}
                </div>
                <p className="text-xs text-panel-400 mt-1 line-clamp-2">
                  {lesson.summary}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-panel-500 group-hover:text-accent-500 flex-shrink-0 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 4. Learn Landing View: Starting Foundations Lesson + 4 Command Categories
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-accent-500" />
            <h2 className="text-lg font-semibold text-panel-100">Learn Git</h2>
          </div>
          <p className="text-xs text-panel-400 mt-1">
            Start with Git &amp; GitHub foundations or pick a command category.
          </p>
        </div>

        <button
          onClick={() => setActivePage('overview')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-panel-900 hover:bg-panel-800 border border-panel-700 text-panel-400 hover:text-panel-100 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>
      </div>

      {/* Starting Lesson Card: Git & GitHub Foundations */}
      <button
        onClick={() => setShowFoundations(true)}
        className="w-full group bg-panel-900 hover:bg-panel-800/70 border border-accent-500/40 rounded-lg p-5 text-left transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-md bg-accent-500/15 border border-accent-500/30 flex items-center justify-center flex-shrink-0">
            <Layers className="w-5 h-5 text-accent-500" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-accent-500 uppercase tracking-wider">
              Start Here · Lesson 01
            </div>
            <h3 className="text-base font-semibold text-panel-100 mt-0.5">
              Git &amp; GitHub Foundations
            </h3>
            <p className="text-xs text-panel-400 mt-1">
              Version control, Git vs GitHub comparison, local vs remote
              repositories, workflow, and terminology.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 text-xs font-medium text-accent-500 flex-shrink-0">
          Open lesson
          <ChevronRight className="w-4 h-4" />
        </span>
      </button>

      {/* Four Command Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {LESSON_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.id];
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategoryId(category.id)}
              className="group bg-panel-900 hover:bg-panel-800/70 border border-panel-700 hover:border-accent-500/40 rounded-lg p-5 text-left transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-9 h-9 rounded-md bg-panel-800 border border-panel-700 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-accent-500" />
                  </div>
                  <span className="text-[11px] font-mono text-panel-500">
                    {category.lessons.length} lessons
                  </span>
                </div>
                <h3 className="text-base font-semibold text-panel-100">
                  {category.title}
                </h3>
                <p className="text-xs text-panel-400 mt-1.5 leading-relaxed">
                  {category.subtitle}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-panel-700 flex items-center justify-between text-xs font-medium text-panel-400 group-hover:text-accent-500 transition-colors">
                <span>Explore commands</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
