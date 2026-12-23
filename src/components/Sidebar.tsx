import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Search,
  Trophy,
  X,
} from 'lucide-react';
import type { Lesson, SectionId } from '../types/curriculum';
import { computeLessonMastery, useProgress } from '../store/progressStore';

interface SidebarProps {
  lessons: Lesson[];
  activeLessonId: string;
  onSelectLesson: (id: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

type FilterMode = 'all' | 'incomplete' | 'bookmarked';

const SECTION_META: { id: SectionId; title: string }[] = [
  { id: 'c-tutorial', title: 'C Tutorial' },
  { id: 'c-pointers', title: 'C Pointers' },
  { id: 'c-functions', title: 'C Functions' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  lessons,
  activeLessonId,
  onSelectLesson,
  mobileOpen,
  onCloseMobile,
}) => {
  const { state } = useProgress();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    'C Syntax': true,
  });

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lessons.filter((lesson) => {
      const m = computeLessonMastery(lesson, state);
      if (filter === 'incomplete' && m.status === 'mastered') return false;
      if (filter === 'bookmarked' && !m.bookmarked) return false;
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.toLowerCase().includes(q) ||
        (lesson.group?.toLowerCase().includes(q) ?? false) ||
        lesson.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [lessons, query, filter, state]);

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  const renderLessonButton = (lesson: Lesson, indented = false) => {
    const mastery = computeLessonMastery(lesson, state);
    const active = lesson.id === activeLessonId;
    const isChallenge = lesson.kind === 'challenge';

    return (
      <button
        key={lesson.id}
        type="button"
        onClick={() => {
          onSelectLesson(lesson.id);
          onCloseMobile();
        }}
        className={`group flex w-full items-center justify-between gap-2 rounded-xl py-2 pr-2.5 text-left text-[13px] transition cursor-pointer ${
          indented ? 'pl-7' : 'pl-3'
        } ${
          active
            ? 'bg-rose-600 font-semibold text-white shadow-xs'
            : 'text-rose-950/85 hover:bg-rose-100/80 dark:text-rose-100/85 dark:hover:bg-plum-800/80'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2">
          {/* Status Indicator */}
          {mastery.status === 'mastered' ? (
            <CheckCircle2
              className={`h-4 w-4 shrink-0 ${
                active ? 'text-emerald-200' : 'text-emerald-600 dark:text-emerald-400'
              }`}
            />
          ) : mastery.status === 'in-progress' ? (
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                active
                  ? 'border-rose-200 bg-white/25'
                  : 'border-rose-500 bg-rose-100 dark:border-rose-400 dark:bg-rose-950'
              }`}
              title={`In Progress (${mastery.percent}%)`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  active ? 'bg-white' : 'bg-rose-600 dark:bg-rose-400'
                }`}
              />
            </span>
          ) : isChallenge ? (
            <Trophy
              className={`h-3.5 w-3.5 shrink-0 ${
                active ? 'text-amber-200' : 'text-amber-600 dark:text-amber-400'
              }`}
            />
          ) : (
            <Circle
              className={`h-3.5 w-3.5 shrink-0 ${
                active
                  ? 'text-rose-200/80'
                  : 'text-rose-300 dark:text-plum-700'
              }`}
            />
          )}
          <span className="truncate">{lesson.shortTitle ?? lesson.title}</span>
        </span>

        <span className="flex shrink-0 items-center gap-1">
          {mastery.status === 'in-progress' && (
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                active
                  ? 'bg-white/20 text-white'
                  : 'bg-rose-100 text-rose-700 dark:bg-plum-800 dark:text-rose-300'
              }`}
            >
              {mastery.percent}%
            </span>
          )}
          {mastery.bookmarked && (
            <Bookmark
              className={`h-3.5 w-3.5 fill-current ${
                active ? 'text-amber-200' : 'text-rose-500 dark:text-rose-400'
              }`}
            />
          )}
        </span>
      </button>
    );
  };

  const renderSectionItems = (sectionId: SectionId) => {
    const items = filteredLessons.filter((l) => l.section === sectionId);
    if (items.length === 0) return null;

    const nodes: React.ReactNode[] = [];
    let i = 0;

    while (i < items.length) {
      const item = items[i];
      if (item.group) {
        const groupName = item.group;
        const groupItems: Lesson[] = [];
        while (i < items.length && items[i].group === groupName) {
          groupItems.push(items[i]);
          i++;
        }

        const containsActive = groupItems.some((g) => g.id === activeLessonId);
        const isOpen =
          query.trim().length > 0 ||
          containsActive ||
          Boolean(expandedGroups[groupName]);
        const groupMasteredCount = groupItems.filter(
          (g) => computeLessonMastery(g, state).status === 'mastered'
        ).length;

        nodes.push(
          <div key={`group-${groupName}`} className="my-0.5">
            <button
              type="button"
              onClick={() => toggleGroup(groupName)}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] font-semibold text-rose-950 transition hover:bg-rose-100/80 dark:text-rose-100 dark:hover:bg-plum-800/80 cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                {isOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 text-rose-500" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-rose-500" />
                )}
                <span>{groupName}</span>
              </span>
              <span className="font-mono text-[10px] font-semibold text-rose-700/70 dark:text-rose-300/70">
                {groupMasteredCount}/{groupItems.length}
              </span>
            </button>
            {isOpen && (
              <div className="mt-0.5 space-y-0.5">
                {groupItems.map((g) => renderLessonButton(g, true))}
              </div>
            )}
          </div>
        );
      } else {
        nodes.push(renderLessonButton(item, false));
        i++;
      }
    }

    return nodes;
  };

  const sidebarContent = (
    <div className="flex h-full flex-col border-r border-rose-200/80 bg-[#f9f1f4] dark:border-plum-800 dark:bg-[#1a1320]">
      {/* Search + Filters */}
      <div className="space-y-2.5 border-b border-rose-200/70 p-3.5 dark:border-plum-800">
        <div className="flex items-center justify-between lg:hidden">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-200">
            Curriculum
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1 text-rose-800 hover:bg-rose-100 dark:text-rose-200 dark:hover:bg-plum-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-rose-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, printf, pointers..."
            className="w-full rounded-xl border border-rose-200 bg-white py-2 pl-8.5 pr-8 text-xs text-rose-950 placeholder:text-rose-400 focus:border-rose-400 focus:outline-none dark:border-plum-700 dark:bg-plum-900 dark:text-rose-50 dark:placeholder:text-rose-300/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-rose-400 hover:text-rose-700 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-1 rounded-xl bg-rose-100/70 p-1 dark:bg-plum-900">
          {(['all', 'incomplete', 'bookmarked'] as FilterMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFilter(mode)}
              className={`rounded-lg py-1 text-[11px] font-semibold capitalize transition cursor-pointer ${
                filter === mode
                  ? 'bg-white text-rose-900 shadow-xs dark:bg-plum-800 dark:text-rose-100'
                  : 'text-rose-800/70 hover:text-rose-950 dark:text-rose-200/70 dark:hover:text-rose-50'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Lesson List */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {filteredLessons.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-rose-200 p-5 text-center text-xs text-rose-800/70 dark:border-plum-800 dark:text-rose-200/70">
            No matching lessons found.
          </div>
        ) : (
          SECTION_META.map((sec) => {
            const rendered = renderSectionItems(sec.id);
            if (!rendered) return null;
            return (
              <div key={sec.id}>
                <div className="mb-2 px-3 text-[11px] font-extrabold uppercase tracking-widest text-rose-600/90 dark:text-rose-400">
                  {sec.title}
                </div>
                <div className="space-y-0.5">{rendered}</div>
              </div>
            );
          })
        )}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden w-72 shrink-0 lg:block">
        <div className="sticky top-16 h-[calc(100vh-4rem)]">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex bg-plum-950/50 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        >
          <div
            className="h-full w-72 max-w-[85vw]"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
