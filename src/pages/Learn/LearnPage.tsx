// pages/Learn/LearnPage.tsx — Interactive Git command reference with 4 categories and dedicated lessons

import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Terminal,
  GitBranch,
  Globe,
  Cpu,
  ChevronRight,
} from 'lucide-react';

import { useGame } from '@/context/GameContext';
import {
  LESSON_CATEGORIES,
  type LessonCategoryId,
} from '@/data/lessons';

const CATEGORY_ICONS: Record<LessonCategoryId, typeof Terminal> = {
  'basic-commands': Terminal,
  branching: GitBranch,
  'remote-operations': Globe,
  'advanced-commands': Cpu,
};

export function LearnPage() {
  const { setActivePage } = useGame();
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<LessonCategoryId | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const selectedCategory = LESSON_CATEGORIES.find(
    (c) => c.id === selectedCategoryId,
  );
  const selectedLesson = selectedCategory?.lessons.find(
    (l) => l.id === selectedLessonId,
  );

  // 1. Dedicated Command Lesson View
  if (selectedCategory && selectedLesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-5">
        <button
          onClick={() => setSelectedLessonId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-panel-400 hover:text-panel-100 transition-colors min-h-[36px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to {selectedCategory.title}
        </button>

        <article className="bg-panel-900 border border-panel-700 rounded-lg p-5 md:p-6 space-y-6">
          {/* Header */}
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

          {/* Description and Purpose */}
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-panel-500">
              Description &amp; Purpose
            </h3>
            <p className="text-sm text-panel-100 leading-relaxed">
              {selectedLesson.description}
            </p>
            <div className="bg-panel-800 border border-panel-700 rounded-md p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-accent-500 mb-1">
                When to use it
              </div>
              <p className="text-xs text-panel-400 leading-relaxed">
                {selectedLesson.purpose}
              </p>
            </div>
          </section>

          {/* Syntax */}
          <section className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-panel-500">
              Syntax
            </h3>
            <pre className="bg-panel-950 border border-panel-700 rounded-md px-3.5 py-2.5 text-xs font-mono text-accent-500 overflow-x-auto">
              {selectedLesson.syntax}
            </pre>
          </section>

          {/* Parameters */}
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

          {/* Example */}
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

  // 2. Category Command List View
  if (selectedCategory) {
    const Icon = CATEGORY_ICONS[selectedCategory.id];
    return (
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-6 space-y-5">
        <button
          onClick={() => setSelectedCategoryId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-panel-400 hover:text-panel-100 transition-colors min-h-[36px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All Command Categories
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

  // 3. Four Category Options View (Basic Commands, Branching, Remote Operations, Advanced Commands)
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-accent-500" />
            <h2 className="text-lg font-semibold text-panel-100">Learn Git</h2>
          </div>
          <p className="text-xs text-panel-400 mt-1">
            Select a category to explore dedicated lessons with descriptions,
            syntax, and parameters for every command.
          </p>
        </div>

        <button
          onClick={() => setActivePage('overview')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-panel-900 hover:bg-panel-800 border border-panel-700 text-panel-400 hover:text-panel-100 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Overview
        </button>
      </div>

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
