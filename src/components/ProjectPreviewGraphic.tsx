interface ProjectPreviewGraphicProps {
  slug: "ecoquest" | "cuelingo-studio" | "tubeforge-studio";
  horizontal?: boolean;
}

export function ProjectPreviewGraphic({
  slug,
  horizontal = false,
}: ProjectPreviewGraphicProps) {
  if (slug === "ecoquest") {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-background)] p-5 sm:p-6"
      >
        {/* Subtle Swiss grid dots */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(var(--color-border) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        {/* Mini App Window */}
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm">
          {/* Top chrome */}
          <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
              <span className="ml-2 font-mono text-[10px] text-[var(--color-muted-foreground)]">
                ecoquest.app / dashboard
              </span>
            </div>
            <span className="rounded bg-[var(--color-accent-soft)] px-2 py-0.5 font-mono text-[9px] font-medium text-[var(--color-accent)]">
              RBAC · JWT
            </span>
          </div>

          {/* Dashboard Body */}
          <div className="grid flex-1 grid-cols-12 gap-3 p-3.5">
            {/* Sidebar */}
            <div className="col-span-3 hidden flex-col gap-2 border-r border-[var(--color-border-subtle)] pr-3 sm:flex">
              <div className="h-2.5 w-14 rounded bg-[var(--color-accent)]/25" />
              <div className="mt-1 h-2 w-full rounded bg-[var(--color-border)]" />
              <div className="h-2 w-4/5 rounded bg-[var(--color-border-subtle)]" />
              <div className="h-2 w-3/4 rounded bg-[var(--color-border-subtle)]" />
              <div className="mt-auto rounded border border-[var(--color-border-subtle)] p-2">
                <div className="h-1.5 w-8 rounded bg-[var(--color-muted-foreground)]/40" />
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-border-subtle)]">
                  <div className="h-full w-3/4 rounded-full bg-[var(--color-accent)]" />
                </div>
              </div>
            </div>

            {/* Main Metrics + Chart */}
            <div className="col-span-12 flex flex-col gap-2.5 sm:col-span-9">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "STREAK", value: "14d", width: "w-4/5" },
                  { label: "ECO PTS", value: "2,480", width: "w-2/3" },
                  { label: "QUESTS", value: "8 / 10", width: "w-5/6" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-background)]/60 p-2"
                  >
                    <div className="font-mono text-[8px] tracking-wider text-[var(--color-muted-foreground)]">
                      {stat.label}
                    </div>
                    <div className="mt-0.5 font-heading text-xs font-bold text-[var(--color-foreground)]">
                      {stat.value}
                    </div>
                    <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[var(--color-border-subtle)]">
                      <div className={`h-full ${stat.width} rounded-full bg-[var(--color-accent)]`} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Activity Sparkline Panel */}
              <div className="flex flex-1 items-end justify-between gap-2 rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-background)]/60 p-3">
                <svg
                  viewBox="0 0 240 64"
                  className="h-full max-h-16 w-full overflow-visible"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="ecoSpark" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 50 L36 42 L72 46 L108 26 L144 30 L180 14 L216 18 L240 8 L240 64 L0 64 Z"
                    fill="url(#ecoSpark)"
                  />
                  <path
                    d="M0 50 L36 42 L72 46 L108 26 L144 30 L180 14 L216 18 L240 8"
                    stroke="#3B82F6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="180" cy="14" r="3" fill="#2563EB" />
                  <circle cx="240" cy="8" r="3.5" fill="#3B82F6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "tubeforge-studio") {
    return (
      <div
        aria-hidden="true"
        className={`relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-background)] p-5 sm:p-6 ${
          horizontal ? "md:h-full md:aspect-auto md:border-b-0 md:border-r" : ""
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(var(--color-border) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        {/* Mini TubeForge Studio Window */}
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm">
          {/* Top chrome */}
          <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
              <span className="ml-2 font-mono text-[10px] text-[var(--color-muted-foreground)]">
                tubeforge.studio · GPU CUDA
              </span>
            </div>
            <span className="rounded bg-[var(--color-accent)] px-2 py-0.5 font-mono text-[9px] font-medium text-white">
              WHISPER v3
            </span>
          </div>

          {/* 24-Segment Pipeline LED Meter */}
          <div className="border-b border-[var(--color-border-subtle)] bg-[var(--color-background)]/55 px-3.5 py-2.5">
            <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
              <span>Pipeline · 4K MP4 + FFmpeg + Whisper</span>
              <span className="text-[var(--color-accent)]">75% STREAMING</span>
            </div>
            <div className="mt-1.5 flex items-center gap-1">
              {Array.from({ length: 24 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2 flex-1 rounded-[2px] ${
                    idx < 18
                      ? "bg-[var(--color-accent)]"
                      : "bg-[var(--color-border)]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Split Body: Live Whisper Cues + Compute Queue */}
          <div className="grid flex-1 grid-cols-12 divide-x divide-[var(--color-border-subtle)]">
            <div className="col-span-7 flex flex-col gap-2 p-3">
              <div className="font-mono text-[8px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
                Live Whisper Stream · VAD + OpenCC
              </div>
              <div className="rounded border border-[var(--color-accent)]/40 bg-[var(--color-accent-soft)] p-2">
                <div className="flex items-center justify-between font-mono text-[8px] text-[var(--color-accent)]">
                  <span>#018 · 00:42 → 00:46</span>
                  <span>STREAMING</span>
                </div>
                <div className="mt-1.5 h-2 w-11/12 rounded bg-[var(--color-foreground)]/30" />
                <div className="mt-1 h-2 w-3/4 rounded bg-[var(--color-foreground)]/20" />
              </div>
              <div className="rounded border border-[var(--color-border-subtle)] p-2">
                <div className="font-mono text-[8px] text-[var(--color-muted-foreground)]">
                  #019 · 00:46 → 00:50 · JIEBA SPLIT
                </div>
                <div className="mt-1.5 h-2 w-4/5 rounded bg-[var(--color-border)]" />
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-2 p-3">
              <div className="font-mono text-[8px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
                FastAPI Queues
              </div>
              <div className="rounded border border-[var(--color-border-subtle)] bg-[var(--color-background)]/60 p-2">
                <div className="font-mono text-[8px] text-[var(--color-muted-foreground)]">
                  DEVICE
                </div>
                <div className="mt-0.5 font-mono text-[10px] font-semibold text-[var(--color-foreground)]">
                  CUDA int8_fp16
                </div>
              </div>
              <div className="rounded border border-[var(--color-border-subtle)] bg-[var(--color-background)]/60 p-2">
                <div className="font-mono text-[8px] text-[var(--color-muted-foreground)]">
                  CONCURRENCY
                </div>
                <div className="mt-0.5 font-mono text-[10px] font-semibold text-[var(--color-accent)]">
                  3x DL + 1x GPU
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-background)] p-5 sm:p-6"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(var(--color-border) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Mini Translator Workspace Window */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
            <span className="ml-2 font-mono text-[10px] text-[var(--color-muted-foreground)]">
              cuelingo.studio · episode_01.srt
            </span>
          </div>
          <span className="rounded bg-[var(--color-accent)] px-2 py-0.5 font-mono text-[9px] font-medium text-white">
            GEMINI AI
          </span>
        </div>

        {/* Waveform Timeline Strip */}
        <div className="border-b border-[var(--color-border-subtle)] bg-[var(--color-background)]/55 px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] text-[var(--color-accent)]">
              00:01:14,200
            </span>
            <div className="flex flex-1 items-center gap-[3px]">
              {[22, 48, 34, 70, 88, 52, 30, 66, 94, 60, 42, 76, 54, 30, 62, 82, 45, 28, 56, 38, 68, 40, 24].map(
                (height, idx) => (
                  <span
                    key={idx}
                    style={{ height: `${Math.max(4, Math.round(height * 0.22))}px` }}
                    className={`flex-1 rounded-full ${
                      idx >= 4 && idx <= 11
                        ? "bg-[var(--color-accent)]"
                        : "bg-[var(--color-border)]"
                    }`}
                  />
                )
              )}
            </div>
            <span className="font-mono text-[9px] text-[var(--color-muted-foreground)]">
              WEBVTT
            </span>
          </div>
        </div>

        {/* Side-by-side Subtitle Rows */}
        <div className="grid flex-1 grid-cols-2 divide-x divide-[var(--color-border-subtle)]">
          <div className="flex flex-col gap-2 p-3">
            <div className="font-mono text-[8px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
              Source · English
            </div>
            <div className="rounded border border-[var(--color-accent)]/40 bg-[var(--color-accent-soft)] p-2">
              <div className="font-mono text-[8px] text-[var(--color-accent)]">
                #042 · 01:14 → 01:17
              </div>
              <div className="mt-1 h-2 w-11/12 rounded bg-[var(--color-foreground)]/30" />
              <div className="mt-1 h-2 w-2/3 rounded bg-[var(--color-foreground)]/20" />
            </div>
            <div className="rounded border border-[var(--color-border-subtle)] p-2">
              <div className="font-mono text-[8px] text-[var(--color-muted-foreground)]">
                #043 · 01:18 → 01:21
              </div>
              <div className="mt-1 h-2 w-4/5 rounded bg-[var(--color-border)]" />
            </div>
          </div>

          <div className="flex flex-col gap-2 p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
                Translated · IndexedDB
              </span>
            </div>
            <div className="rounded border border-[var(--color-accent)]/40 bg-[var(--color-accent-soft)] p-2">
              <div className="font-mono text-[8px] text-[var(--color-accent)]">
                #042 · DEDUPED
              </div>
              <div className="mt-1 h-2 w-10/12 rounded bg-[var(--color-accent)]/55" />
              <div className="mt-1 h-2 w-3/5 rounded bg-[var(--color-accent)]/35" />
            </div>
            <div className="rounded border border-[var(--color-border-subtle)] p-2">
              <div className="font-mono text-[8px] text-[var(--color-muted-foreground)]">
                #043 · BATCH 04
              </div>
              <div className="mt-1 h-2 w-5/6 rounded bg-[var(--color-border)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
