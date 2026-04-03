"use client";

import { useState, useMemo } from "react";
import {
  themes,
  interviewees,
  waves,
  responses,
  getResponsesForTheme,
  getResponsesForInterviewee,
  getAllTags,
} from "@/data/interviews";
import type { Interviewee, Wave } from "@/data/interviews";

type SortMode = "default" | "participant" | "length";
type ViewMode = "browse" | "compare" | "timeline";

function ParticipantBadge({ interviewee, size = "sm" }: { interviewee: Interviewee; size?: "sm" | "md" }) {
  const code = interviewee.name.split("-")[1] ?? interviewee.name;
  const dim = size === "sm" ? "h-8 w-8 text-[10px]" : "h-10 w-10 text-[11px]";
  return (
    <div
      className={`flex ${dim} items-center justify-center rounded-full font-bold shrink-0 font-[family-name:var(--font-geist-mono)] ${interviewee.colorBg} ${interviewee.colorBgDark} ${interviewee.color}`}
    >
      {code}
    </div>
  );
}

function ChatBubble({
  interviewee,
  text,
  tags,
  onClick,
  isSelected,
  compareMode,
  isComparing,
  onToggleCompare,
}: {
  interviewee: Interviewee;
  text: string;
  tags: string[];
  onClick: () => void;
  isSelected: boolean;
  compareMode: boolean;
  isComparing: boolean;
  onToggleCompare: () => void;
}) {
  return (
    <div className="flex gap-3 group animate-in">
      <button
        onClick={onClick}
        className={`shrink-0 mt-1 transition-transform hover:scale-105 ${
          isSelected ? "ring-2 ring-offset-2 ring-offset-background rounded-full" : ""
        }`}
        style={isSelected ? { ["--tw-ring-color" as string]: "currentColor" } : undefined}
        title={`${interviewee.name} — ${interviewee.role}, ${interviewee.organization} (${interviewee.tenure})`}
      >
        <ParticipantBadge interviewee={interviewee} />
      </button>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-1">
          <button
            onClick={onClick}
            className={`text-sm font-semibold hover:underline ${interviewee.color}`}
          >
            {interviewee.name}
          </button>
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500 truncate">
            {interviewee.role} &middot; {interviewee.tenure}
          </span>
          {compareMode && (
            <button
              onClick={(e) => { e.stopPropagation(); onToggleCompare(); }}
              className={`ml-auto shrink-0 h-4 w-4 rounded border flex items-center justify-center transition-colors ${
                isComparing
                  ? `${interviewee.colorBg} ${interviewee.colorBorder} ${interviewee.color}`
                  : "border-neutral-300 dark:border-neutral-600 hover:border-neutral-400"
              }`}
            >
              {isComparing && (
                <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M3.5 8l3 3 6-6" />
                </svg>
              )}
            </button>
          )}
        </div>
        <div
          className={`rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed transition-colors ${
            isSelected
              ? `${interviewee.colorBg} ${interviewee.colorBgDark} ${interviewee.colorBorder} ${interviewee.colorBorderDark} border`
              : "bg-neutral-100 dark:bg-neutral-800/80"
          }`}
        >
          {text}
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1.5 ml-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 rounded text-[10px] text-neutral-400 dark:text-neutral-500"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TimelineMatrix({
  interviewee,
  onClickResponse,
  onClickWave,
  selectedWaveId,
}: {
  interviewee: Interviewee;
  onClickResponse: (themeId: string) => void;
  onClickWave: (waveId: string) => void;
  selectedWaveId: string | null;
}) {
  return (
    <div className="animate-in">
      {/* Column headers */}
      <div className="grid grid-cols-[180px_1fr] md:grid-cols-[200px_1fr] gap-0">
        {/* Empty corner cell */}
        <div className="border-b border-neutral-200 pb-3 pr-4">
          <p className="text-[10px] font-medium text-neutral-400 uppercase tracking-widest">Theme</p>
        </div>
        {/* Wave column headers */}
        <div className="grid grid-cols-3 gap-0 border-b border-neutral-200 pb-3">
          {waves.map((w) => (
            <button
              key={w.id}
              onClick={() => onClickWave(w.id)}
              className={`text-center group transition-colors px-2 ${
                selectedWaveId === w.id ? "opacity-100" : "opacity-80 hover:opacity-100"
              }`}
            >
              <p className={`text-xs font-semibold transition-colors ${
                selectedWaveId === w.id ? "text-neutral-900" : "text-neutral-600 group-hover:text-neutral-900"
              }`}>{w.label}</p>
              <p className="text-[10px] text-neutral-400 font-[family-name:var(--font-geist-mono)]">{w.period}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Matrix rows — one per theme */}
      {waves.map((wave, waveIdx) => (
        <div key={wave.id}>
          {wave.themeIds.map((themeId, themeIdx) => {
            const theme = themes.find((t) => t.id === themeId)!;
            const response = responses.find((r) => r.intervieweeId === interviewee.id && r.themeId === themeId);
            const isFirstInWave = themeIdx === 0;
            const isLastInWave = themeIdx === wave.themeIds.length - 1;
            const rowDelay = waveIdx * wave.themeIds.length + themeIdx;

            return (
              <div
                key={themeId}
                className={`grid grid-cols-[180px_1fr] md:grid-cols-[200px_1fr] gap-0 ${
                  isLastInWave && waveIdx < waves.length - 1 ? "border-b border-neutral-300 border-dashed" : ""
                }`}
                style={{ animationDelay: `${rowDelay * 40}ms` }}
              >
                {/* Theme label (row header) */}
                <div className={`pr-4 py-3 flex flex-col justify-center ${
                  !isLastInWave ? "border-b border-neutral-100" : ""
                }`}>
                  <p className="text-[12px] font-medium text-neutral-700 leading-tight">{theme.label}</p>
                  <p className="text-[10px] text-neutral-400 leading-snug mt-0.5 hidden md:block">{theme.description}</p>
                </div>

                {/* Response cells — 3 columns, only the matching wave column has content */}
                <div className={`grid grid-cols-3 gap-0 ${
                  !isLastInWave ? "border-b border-neutral-100" : ""
                }`}>
                  {waves.map((colWave) => {
                    const isMatch = colWave.id === wave.id;
                    return (
                      <div key={colWave.id} className="py-3 px-2">
                        {isMatch && response ? (
                          <button
                            onClick={() => onClickResponse(themeId)}
                            className="w-full text-left group"
                          >
                            <div className={`rounded-lg px-3 py-2 text-xs leading-relaxed transition-colors border ${
                              selectedWaveId === colWave.id
                                ? `${interviewee.colorBg} ${interviewee.colorBorder}`
                                : "bg-neutral-50 border-neutral-200 group-hover:bg-neutral-100 group-hover:border-neutral-300"
                            }`}>
                              <p className="text-neutral-700 line-clamp-4 group-hover:text-neutral-900">
                                &ldquo;{response.text}&rdquo;
                              </p>
                            </div>
                            {response.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1 px-1">
                                {response.tags.map((tag) => (
                                  <span key={tag} className="px-1 py-0.5 rounded text-[9px] bg-neutral-100 text-neutral-400">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </button>
                        ) : (
                          <div className="h-full" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function WaveDetailPanel({
  wave,
  onClose,
}: {
  wave: Wave;
  onClose: () => void;
}) {
  const waveThemes = wave.themeIds.map((id) => themes.find((t) => t.id === id)!);
  return (
    <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-5 animate-in">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold">{wave.label} — {wave.period}</h3>
          <p className="text-xs text-neutral-400">All participants&apos; responses</p>
        </div>
        <button
          onClick={onClose}
          className="flex items-center gap-1 text-xs text-neutral-500 hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-neutral-100"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 4L4 12M4 4l8 8" />
          </svg>
          Close
        </button>
      </div>
      {waveThemes.map((theme) => {
        const themeResponses = getResponsesForTheme(theme.id);
        return (
          <div key={theme.id} className="mb-6 last:mb-0">
            <h4 className="text-xs font-semibold text-neutral-600 mb-1">{theme.label}</h4>
            <p className="text-[10px] text-neutral-400 mb-3">{theme.description}</p>
            <div className="space-y-3">
              {themeResponses.map((r) => (
                <div key={r.intervieweeId} className="flex gap-2">
                  <ParticipantBadge interviewee={r.interviewee} size="sm" />
                  <div className="flex-1 min-w-0">
                    <span className={`text-xs font-semibold ${r.interviewee.color}`}>{r.interviewee.name}</span>
                    <span className="text-[10px] text-neutral-400 ml-1.5">{r.interviewee.role}</span>
                    <div className="rounded-2xl rounded-tl-sm px-3 py-2 text-xs leading-relaxed bg-white border border-neutral-200 mt-1">
                      {r.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [selectedThemeId, setSelectedThemeId] = useState(themes[0].id);
  const [selectedInterviewee, setSelectedInterviewee] = useState<Interviewee | null>(null);
  const [compareIds, setCompareIds] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<ViewMode>("browse");
  const [sortMode, setSortMode] = useState<SortMode>("default");
  const [filterTag, setFilterTag] = useState<string | null>(null);
  const [selectedWaveId, setSelectedWaveId] = useState<string | null>(null);
  const [timelineParticipantId, setTimelineParticipantId] = useState<string>(interviewees[0].id);

  const timelineParticipant = interviewees.find((i) => i.id === timelineParticipantId)!;
  const selectedTheme = themes.find((t) => t.id === selectedThemeId)!;
  const themeResponses = getResponsesForTheme(selectedThemeId);
  const tags = getAllTags(selectedThemeId);

  const sortedResponses = useMemo(() => {
    const filtered = filterTag
      ? themeResponses.filter((r) => r.tags.includes(filterTag))
      : themeResponses;

    switch (sortMode) {
      case "participant":
        return [...filtered].sort((a, b) => a.interviewee.name.localeCompare(b.interviewee.name));
      case "length":
        return [...filtered].sort((a, b) => b.text.length - a.text.length);
      default:
        return filtered;
    }
  }, [themeResponses, sortMode, filterTag]);

  const intervieweeResponses = selectedInterviewee
    ? getResponsesForInterviewee(selectedInterviewee.id)
    : [];

  const compareResponses = useMemo(() => {
    if (compareIds.size === 0) return [];
    return themeResponses.filter((r) => compareIds.has(r.intervieweeId));
  }, [themeResponses, compareIds]);

  function toggleCompare(id: string) {
    setCompareIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleThemeChange(themeId: string) {
    setSelectedThemeId(themeId);
    setSelectedInterviewee(null);
    setFilterTag(null);
    if (viewMode !== "compare") {
      setCompareIds(new Set());
    }
  }

  return (
    <div className="min-h-screen bg-background font-[family-name:var(--font-geist-sans)]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800 bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded-full bg-foreground" />
            <h1 className="text-sm font-semibold tracking-tight">Gig Workers &amp; Regulation</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1.5">
              {interviewees.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedInterviewee(selectedInterviewee?.id === p.id ? null : p);
                    setViewMode("browse");
                  }}
                  title={`${p.name} — ${p.role}`}
                  className={`transition-transform hover:scale-110 ${
                    selectedInterviewee?.id === p.id ? "scale-110 ring-2 ring-foreground/20 rounded-full" : ""
                  }`}
                >
                  <ParticipantBadge interviewee={p} size="sm" />
                </button>
              ))}
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-[family-name:var(--font-geist-mono)]">
              {interviewees.length} participants
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8 flex gap-8">
        {/* Sidebar — themes or participants depending on view */}
        <nav className="hidden lg:block w-52 shrink-0">
          <div className="sticky top-24 space-y-0.5">
            {viewMode === "timeline" ? (
              <>
                <p className="text-[10px] font-medium text-neutral-400 uppercase tracking-widest mb-3 px-3">
                  Participants
                </p>
                {interviewees.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setTimelineParticipantId(p.id)}
                    className={`w-full px-3 py-2 rounded-lg text-left text-[13px] transition-all flex items-center gap-2 ${
                      timelineParticipantId === p.id
                        ? "bg-neutral-100 text-foreground font-medium"
                        : "text-neutral-500 hover:text-foreground hover:bg-neutral-50"
                    }`}
                  >
                    <span className={`inline-block h-2 w-2 rounded-full ${timelineParticipantId === p.id ? p.colorBg : "bg-neutral-300"}`} />
                    <span className="truncate">{p.name}</span>
                    <span className="text-[10px] text-neutral-400 truncate">{p.role}</span>
                  </button>
                ))}
              </>
            ) : (
              <>
                <p className="text-[10px] font-medium text-neutral-400 uppercase tracking-widest mb-3 px-3">
                  Themes
                </p>
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleThemeChange(t.id)}
                    className={`w-full px-3 py-2 rounded-lg text-left text-[13px] transition-all ${
                      selectedThemeId === t.id
                        ? "bg-neutral-100 dark:bg-neutral-800 text-foreground font-medium"
                        : "text-neutral-500 dark:text-neutral-400 hover:text-foreground hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </>
            )}
          </div>
        </nav>

        {/* Main content */}
        <main className={`flex-1 min-w-0 ${viewMode === "timeline" ? "max-w-5xl" : "max-w-3xl"}`}>
          {/* View toggle — always visible */}
          <section className="mb-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden text-xs">
              <button
                onClick={() => setViewMode("browse")}
                className={`px-3 py-1.5 transition-colors ${
                  viewMode === "browse"
                    ? "bg-foreground text-background"
                    : "text-neutral-500 hover:text-foreground"
                }`}
              >
                Browse
              </button>
              <button
                onClick={() => setViewMode("compare")}
                className={`px-3 py-1.5 transition-colors border-l border-neutral-200 dark:border-neutral-800 ${
                  viewMode === "compare"
                    ? "bg-foreground text-background"
                    : "text-neutral-500 hover:text-foreground"
                }`}
              >
                Compare
              </button>
              <button
                onClick={() => setViewMode("timeline")}
                className={`px-3 py-1.5 transition-colors border-l border-neutral-200 dark:border-neutral-800 ${
                  viewMode === "timeline"
                    ? "bg-foreground text-background"
                    : "text-neutral-500 hover:text-foreground"
                }`}
              >
                Timeline
              </button>
            </div>

            {viewMode !== "timeline" && (
              <>
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-background px-2.5 py-1.5 text-xs text-neutral-600 dark:text-neutral-300"
                >
                  <option value="default">Default order</option>
                  <option value="participant">Sort by participant</option>
                  <option value="length">Sort by length</option>
                </select>

                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {filterTag && (
                      <button
                        onClick={() => setFilterTag(null)}
                        className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-foreground text-background"
                      >
                        {filterTag} &times;
                      </button>
                    )}
                    {!filterTag &&
                      tags.slice(0, 6).map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setFilterTag(tag)}
                          className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                        >
                          {tag}
                        </button>
                      ))}
                  </div>
                )}
              </>
            )}
          </section>

          {/* ===== TIMELINE VIEW ===== */}
          {viewMode === "timeline" && (
            <>
              {/* Mobile participant selector */}
              <div className="lg:hidden mb-6">
                <select
                  value={timelineParticipantId}
                  onChange={(e) => { setTimelineParticipantId(e.target.value); setSelectedWaveId(null); }}
                  className="w-full rounded-lg border border-neutral-200 bg-background px-3 py-2 text-sm"
                >
                  {interviewees.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} — {p.role}</option>
                  ))}
                </select>
              </div>

              {/* Participant header */}
              <section className="mb-6">
                <div className="flex items-center gap-3">
                  <ParticipantBadge interviewee={timelineParticipant} size="md" />
                  <div>
                    <h2 className={`text-xl font-semibold tracking-tight ${timelineParticipant.color}`}>
                      {timelineParticipant.name}
                    </h2>
                    <p className="text-sm text-neutral-500 mt-0.5">
                      {timelineParticipant.role} &middot; {timelineParticipant.organization} &middot; {timelineParticipant.tenure}
                    </p>
                  </div>
                </div>
              </section>

              {/* Timeline matrix — themes (rows) × waves (columns) */}
              <TimelineMatrix
                interviewee={timelineParticipant}
                selectedWaveId={selectedWaveId}
                onClickResponse={(themeId) => {
                  setSelectedThemeId(themeId);
                  setSelectedInterviewee(timelineParticipant);
                  setViewMode("browse");
                }}
                onClickWave={(waveId) => setSelectedWaveId(selectedWaveId === waveId ? null : waveId)}
              />

              {/* Wave detail panel — shows all participants for selected wave */}
              {selectedWaveId && (
                <WaveDetailPanel
                  wave={waves.find((w) => w.id === selectedWaveId)!}
                  onClose={() => setSelectedWaveId(null)}
                />
              )}
            </>
          )}

          {/* ===== BROWSE / COMPARE VIEWS ===== */}
          {viewMode !== "timeline" && (
            <>
              {/* Mobile theme selector */}
              <div className="lg:hidden mb-6">
                <select
                  value={selectedThemeId}
                  onChange={(e) => handleThemeChange(e.target.value)}
                  className="w-full rounded-lg border border-neutral-200 dark:border-neutral-800 bg-background px-3 py-2 text-sm"
                >
                  {themes.map((t) => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </select>
              </div>

              {/* Theme header */}
              <section className="mb-6">
                <h2 className="text-xl font-semibold tracking-tight">{selectedTheme.label}</h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                  {selectedTheme.description}
                </p>
              </section>

              {/* Back to timeline button */}
              {selectedInterviewee && viewMode === "browse" && (
                <button
                  onClick={() => {
                    setTimelineParticipantId(selectedInterviewee.id);
                    setViewMode("timeline");
                    setSelectedInterviewee(null);
                  }}
                  className="mb-4 flex items-center gap-1.5 text-xs text-neutral-500 hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-neutral-100"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M10 4L6 8l4 4" />
                  </svg>
                  Back to Timeline
                </button>
              )}

              {/* Interviewee detail panel */}
              {selectedInterviewee && viewMode === "browse" && (
                <section className="mb-8 animate-in">
                  <div className={`rounded-xl border ${selectedInterviewee.colorBorder} ${selectedInterviewee.colorBorderDark} bg-neutral-50 dark:bg-neutral-900 p-5`}>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <ParticipantBadge interviewee={selectedInterviewee} size="md" />
                        <div>
                          <h3 className={`text-base font-semibold ${selectedInterviewee.color}`}>{selectedInterviewee.name}</h3>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            {selectedInterviewee.role} &middot; {selectedInterviewee.organization} &middot; {selectedInterviewee.tenure}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedInterviewee(null)}
                        className="flex items-center gap-1 text-xs text-neutral-500 hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      >
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M12 4L4 12M4 4l8 8" />
                        </svg>
                        Close
                      </button>
                    </div>
                    <div className="space-y-4">
                      {intervieweeResponses.map((r) => (
                        <div key={r.themeId}>
                          <p className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500 mb-1 ml-1">
                            {r.theme.label}
                          </p>
                          <div
                            className={`rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed ${
                              r.themeId === selectedThemeId
                                ? `${selectedInterviewee.colorBg} ${selectedInterviewee.colorBgDark} ${selectedInterviewee.colorBorder} ${selectedInterviewee.colorBorderDark} border`
                                : "bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700"
                            }`}
                          >
                            {r.text}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {/* Compare view */}
              {viewMode === "compare" && compareIds.size > 0 && (
                <section className="mb-8">
                  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-5">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
                        Comparing {compareIds.size} responses
                      </p>
                      <button
                        onClick={() => setCompareIds(new Set())}
                        className="text-xs text-neutral-400 hover:text-foreground transition-colors"
                      >
                        Clear
                      </button>
                    </div>
                    <div className="space-y-4">
                      {compareResponses.map((r) => (
                        <div key={r.intervieweeId} className="flex gap-3 animate-in">
                          <ParticipantBadge interviewee={r.interviewee} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline gap-2 mb-1">
                              <span className={`text-sm font-semibold ${r.interviewee.color}`}>
                                {r.interviewee.name}
                              </span>
                              <span className="text-[11px] text-neutral-400">
                                {r.interviewee.role} &middot; {r.interviewee.tenure}
                              </span>
                            </div>
                            <div className={`rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed border ${r.interviewee.colorBg} ${r.interviewee.colorBgDark} ${r.interviewee.colorBorder} ${r.interviewee.colorBorderDark}`}>
                              {r.text}
                            </div>
                            <div className="flex flex-wrap gap-1 mt-1.5 ml-1">
                              {r.tags.map((tag) => (
                                <span key={tag} className="px-1.5 py-0.5 rounded text-[10px] text-neutral-400">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {viewMode === "compare" && compareIds.size === 0 && (
                <div className="rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 p-8 text-center mb-8">
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Select participants below to compare their responses
                  </p>
                </div>
              )}

              {/* Chat-style response list */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    {viewMode === "compare" ? "Select to compare" : "Responses"}
                  </h3>
                  <span className="text-xs text-neutral-400 font-[family-name:var(--font-geist-mono)]">
                    {sortedResponses.length} of {interviewees.length}
                  </span>
                </div>
                <div className="space-y-5">
                  {sortedResponses.map((r) => (
                    <ChatBubble
                      key={r.intervieweeId}
                      interviewee={r.interviewee}
                      text={r.text}
                      tags={r.tags}
                      isSelected={selectedInterviewee?.id === r.intervieweeId}
                      compareMode={viewMode === "compare"}
                      isComparing={compareIds.has(r.intervieweeId)}
                      onClick={() => {
                        if (viewMode === "compare") {
                          toggleCompare(r.intervieweeId);
                        } else {
                          setSelectedInterviewee(
                            selectedInterviewee?.id === r.intervieweeId ? null : r.interviewee
                          );
                        }
                      }}
                      onToggleCompare={() => toggleCompare(r.intervieweeId)}
                    />
                  ))}
                </div>
              </section>
            </>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800 mt-16">
        <div className="mx-auto max-w-7xl px-6 py-6 text-xs text-neutral-400">
          Gig Workers &amp; Regulation — Qualitative Interview Data
        </div>
      </footer>
    </div>
  );
}
