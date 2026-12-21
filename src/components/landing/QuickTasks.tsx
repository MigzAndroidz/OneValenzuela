"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { TASK_ICONS, TONES } from "@/components/ui/icons";
import { AUDIENCES, QUICK_TASKS, type AudienceId } from "@/data/tasks";
import { useLang } from "@/lib/i18n/LanguageProvider";

export const AUDIENCE_PANEL_ID = "quick-tasks-panel";

export function AudienceTabs({ value, onChange }: { value: AudienceId; onChange: (a: AudienceId) => void }) {
  const { t, l } = useLang();
  const ids = AUDIENCES.map((a) => a.id);

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const i = ids.indexOf(value);
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (i + 1) % ids.length;
    if (e.key === "ArrowLeft") next = (i - 1 + ids.length) % ids.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = ids.length - 1;
    if (next === null) return;
    e.preventDefault();
    onChange(ids[next]);
    document.getElementById(`audience-tab-${ids[next]}`)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={t("audienceTabs")}
      className="mx-auto flex max-w-full gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-slate-100/80 p-1 [scrollbar-width:none]"
    >
      {AUDIENCES.map((a) => {
        const active = a.id === value;
        return (
          <button
            key={a.id}
            id={`audience-tab-${a.id}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={AUDIENCE_PANEL_ID}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(a.id)}
            onKeyDown={onKeyDown}
            className={`relative shrink-0 rounded-xl px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition sm:px-4 ${
              active ? "bg-white text-vz-blue-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {l(a.label)}
            {active ? <span aria-hidden className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-vz-red" /> : null}
          </button>
        );
      })}
    </div>
  );
}

export function QuickTasks({ audience }: { audience: AudienceId }) {
  const { t, l } = useLang();
  const meta = AUDIENCES.find((a) => a.id === audience)!;
  const tasks = QUICK_TASKS[audience];

  return (
    <section
      id={AUDIENCE_PANEL_ID}
      role="tabpanel"
      aria-labelledby={`audience-tab-${audience}`}
      className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">{t("quickTasks")}</h2>
          <p className="text-xs text-slate-600">{t("quickTasksSub")}</p>
        </div>
        <span data-testid="audience-badge" className="shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-vz-blue-900">
          {l(meta.badge)}
        </span>
      </div>

      <ul data-testid="quick-tasks" className="mt-5 flex flex-1 flex-col gap-3">
        {tasks.map((task, i) => {
          const Icon = TASK_ICONS[task.icon];
          return (
            <li key={task.href + i}>
              <Link
                href={task.href}
                className={`group flex items-center gap-3.5 rounded-2xl border p-3.5 transition hover:-translate-y-0.5 hover:shadow-md ${
                  i === 0 ? "border-blue-200 bg-blue-50/50" : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ring-1 ${TONES[task.tone]}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900">{l(task.title)}</span>
                  <span className="block truncate text-xs text-slate-600">{l(task.subtitle)}</span>
                </span>
                <ArrowRight className={`size-4 shrink-0 transition group-hover:translate-x-0.5 ${i === 0 ? "text-vz-blue" : "text-slate-400"}`} aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>

      <Link href="/services" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-vz-blue hover:underline">
        {t("allGuides")} <ArrowRight className="size-4" aria-hidden />
      </Link>
    </section>
  );
}
