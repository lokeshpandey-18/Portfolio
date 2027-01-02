import {
  BookOpen,
  CheckCircle2,
  Heart,
  Image as ImageIcon,
  Lock,
  Music2,
  Play,
  ShoppingBag,
  Sliders,
  Sparkles,
  Terminal,
  Type,
  WifiOff,
} from 'lucide-react';
import { ProjectPreviewType } from '../../data/projects';

export function ProjectPreview({ type }: { type: ProjectPreviewType }) {
  switch (type) {
    case 'fido':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FAF7F2] via-[#F4EFE6] to-[#EAE2D3] p-5">
          {/* Mock Browser Header */}
          <div className="flex items-center justify-between rounded-t-xl border border-black/5 bg-white/90 px-3 py-2 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-neutral-300" />
              <span className="h-2 w-2 rounded-full bg-neutral-300" />
              <span className="h-2 w-2 rounded-full bg-neutral-300" />
            </div>
            <span className="font-mono text-[10px] text-neutral-500">fidocollection.vercel.app</span>
            <ShoppingBag className="h-3.5 w-3.5 text-neutral-700" />
          </div>

          {/* Storefront Content Mock */}
          <div className="flex-1 rounded-b-xl border-x border-b border-black/5 bg-white/85 p-4">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
              <span className="font-display text-xs font-bold tracking-[0.18em] text-neutral-900">
                FIDO
              </span>
              <div className="flex gap-3 text-[9px] font-medium uppercase tracking-wider text-neutral-500">
                <span>Shop</span>
                <span>Ethnic</span>
                <span>Style Match</span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {[
                { label: 'Festive Edit', tone: 'from-[#E8DDD0] to-[#D4C2AE]', tag: 'New' },
                { label: 'Ethnic Wear', tone: 'from-[#DDE3EA] to-[#C2CEDB]', tag: 'Trending' },
                { label: 'Collection', tone: 'from-[#E7E0EA] to-[#D3C6DA]', tag: 'Featured' },
              ].map((card) => (
                <div key={card.label} className="overflow-hidden rounded-lg border border-neutral-100 bg-white">
                  <div className={`relative h-20 bg-gradient-to-br ${card.tone} p-2`}>
                    <span className="rounded-full bg-white/90 px-1.5 py-0.5 text-[8px] font-semibold text-neutral-800">
                      {card.tag}
                    </span>
                  </div>
                  <div className="p-2">
                    <p className="truncate text-[10px] font-semibold text-neutral-800">{card.label}</p>
                    <div className="mt-1 h-1.5 w-10 rounded-full bg-neutral-200" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between rounded-lg bg-neutral-900 px-3 py-2 text-[10px] text-white">
              <span>Wishlist • Checkout • Order Tracking</span>
              <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[9px]">PWA</span>
            </div>
          </div>
        </div>
      );

    case 'codelens':
      return (
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0F131B] p-4 font-mono text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
              <span className="ml-2 text-[10px] text-slate-400">CodeLens Teacher</span>
            </div>
            <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[9px] text-blue-300">
              Hinglish / English
            </span>
          </div>

          <div className="mt-3 grid flex-1 grid-cols-5 gap-2.5">
            {/* Code Lines */}
            <div className="col-span-3 space-y-1.5 rounded-lg bg-[#151B27] p-3 text-[10px] leading-relaxed">
              <p className="text-slate-400">
                <span className="mr-2 text-slate-600">01</span>
                <span className="text-purple-400">function</span>{' '}
                <span className="text-blue-400">sum</span>(arr) {'{'}
              </p>
              <p className="rounded bg-accent/20 px-1 text-slate-200 ring-1 ring-accent/40">
                <span className="mr-2 text-slate-400">02</span>
                <span className="text-purple-400">let</span> total = 0;
              </p>
              <p className="text-slate-300">
                <span className="mr-2 text-slate-600">03</span>
                <span className="text-purple-400">for</span> (n of arr) total += n;
              </p>
              <p className="text-slate-300">
                <span className="mr-2 text-slate-600">04</span>
                <span className="text-purple-400">return</span> total;
              </p>
              <p className="text-slate-400">
                <span className="mr-2 text-slate-600">05</span>
                {'}'}
              </p>
            </div>

            {/* Explanation & Quiz Side Panel */}
            <div className="col-span-2 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
              <div>
                <p className="text-[9px] uppercase tracking-wider text-blue-300">Line 02 Explain</p>
                <p className="mt-1 font-sans text-[10px] leading-snug text-slate-300">
                  Ek variable <code className="text-emerald-300">total</code> banaya gaya hai jo 0 se start hota hai.
                </p>
              </div>
              <div className="rounded bg-emerald-500/15 px-2 py-1 text-[9px] text-emerald-300">
                ✓ Dynamic Quiz Ready
              </div>
            </div>
          </div>
        </div>
      );

    case 'rrb':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EEF2FC] via-[#F7F7F4] to-[#E6ECFB] p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-white shadow-sm">
                <BookOpen className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-xs font-bold text-ink">RRB NTPC CBT-1</p>
                <p className="text-[10px] text-muted">Offline Exam Prep</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[10px] font-medium text-emerald-700 shadow-sm ring-1 ring-emerald-200">
              <WifiOff className="h-3 w-3" />
              Offline Ready
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {['Mathematics', 'General Intelligence', 'General Awareness', 'Mock Practice'].map(
              (topic) => (
                <div
                  key={topic}
                  className="flex items-center justify-between rounded-xl border border-border bg-surface p-3 shadow-sm"
                >
                  <span className="text-[11px] font-semibold text-ink">{topic}</span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                </div>
              )
            )}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl border border-accent/20 bg-surface/90 px-3.5 py-2.5">
            <span className="font-mono text-[10px] text-muted">RRB-NTPC-UG-Prep.apk</span>
            <span className="rounded-md bg-accent px-2 py-0.5 text-[10px] font-semibold text-white">
              Capacitor Android
            </span>
          </div>
        </div>
      );

    case 'luckymusic':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F2F1FD] via-[#EEF2FC] to-[#F7F7F4] p-4">
          {/* Android Phone Frame */}
          <div className="flex w-[196px] flex-col rounded-[28px] border-[5px] border-[#1E222A] bg-[#14171F] p-3 text-white shadow-elevated">
            <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-white/20" />
            <div className="flex items-center justify-between text-[8px] text-slate-400">
              <span>Lucky Music</span>
              <span className="text-emerald-400">BT Connected</span>
            </div>

            {/* Album Visual */}
            <div className="mt-2.5 flex items-center gap-2.5 rounded-2xl bg-gradient-to-br from-accent/35 to-violet-soft/35 p-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <Music2 className="h-5 w-5 text-white" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-semibold">Bhajan Playlist</p>
                <p className="truncate text-[8px] text-blue-200">05:00 AM – 09:00 AM</p>
              </div>
            </div>

            {/* Animated Bars */}
            <div className="mt-3 flex h-7 items-end justify-center gap-1">
              {[40, 85, 55, 100, 65, 90, 45, 75].map((h, i) => (
                <span
                  key={i}
                  className="w-1.5 rounded-full bg-accent/90"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            {/* Schedule Strip */}
            <div className="mt-2.5 space-y-1 rounded-xl bg-white/5 p-2 text-[8px] text-slate-300">
              <div className="flex justify-between">
                <span>Pahadi</span>
                <span className="text-slate-400">09:00 AM – 06:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Bhajan</span>
                <span className="text-slate-400">06:00 PM – 09:00 PM</span>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between px-1">
              <span className="font-mono text-[8px] text-slate-400">PIN Admin</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent">
                <Play className="ml-0.5 h-3 w-3 fill-white text-white" />
              </span>
            </div>
          </div>

          {/* Floating Feature Tags */}
          <div className="ml-4 hidden flex-col gap-2 sm:flex">
            {['Kotlin + Compose', 'Media3 ExoPlayer', 'SD Card Support', 'Auto Schedule'].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-lg border border-border bg-surface px-2.5 py-1.5 font-mono text-[10px] font-medium text-ink shadow-sm"
                >
                  {chip}
                </span>
              )
            )}
          </div>
        </div>
      );

    case 'canvastext':
      return (
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#ECECE7] p-4">
          {/* Toolbar */}
          <div className="flex items-center justify-between rounded-t-xl border border-border bg-surface px-3 py-2">
            <div className="flex items-center gap-2 text-[10px] font-semibold text-ink">
              <Type className="h-3.5 w-3.5 text-accent" />
              CanvasText Studio
            </div>
            <div className="flex items-center gap-2 text-muted">
              <ImageIcon className="h-3.5 w-3.5" />
              <Sliders className="h-3.5 w-3.5" />
              <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[9px] font-medium text-accent">
                OCR + Inpaint
              </span>
            </div>
          </div>

          {/* Split Canvas Before / After */}
          <div className="grid flex-1 grid-cols-5 gap-2 rounded-b-xl border-x border-b border-border bg-white/80 p-3">
            <div className="col-span-3 flex flex-col justify-between rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-3">
              <div className="flex justify-between text-[9px] font-mono text-neutral-500">
                <span>BEFORE</span>
                <span>AFTER</span>
              </div>
              <div className="my-auto grid grid-cols-2 gap-2">
                <div className="rounded bg-neutral-200/80 p-2 text-center">
                  <span className="font-serif text-xs text-neutral-500 line-through">Old Text</span>
                </div>
                <div className="rounded bg-accent-soft p-2 text-center ring-1 ring-accent/30">
                  <span className="font-display text-xs font-bold text-accent">Matched</span>
                </div>
              </div>
              <div className="text-[9px] text-neutral-500">Background texture preserved</div>
            </div>

            <div className="col-span-2 space-y-2 rounded-lg border border-border bg-surface p-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-subtle">Properties</p>
              <div className="space-y-1.5 text-[9px]">
                <div className="flex justify-between rounded bg-canvas px-2 py-1">
                  <span className="text-muted">Font</span>
                  <span className="font-medium text-ink">Auto</span>
                </div>
                <div className="flex justify-between rounded bg-canvas px-2 py-1">
                  <span className="text-muted">Size</span>
                  <span className="font-mono text-ink">0.5px</span>
                </div>
                <div className="flex justify-between rounded bg-canvas px-2 py-1">
                  <span className="text-muted">Export</span>
                  <span className="font-mono text-ink">PDF/PNG</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'quizverses':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#F2F1FD] via-[#EEF2FC] to-[#F7F7F4] p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-soft text-white shadow-sm">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-xs font-bold text-ink">QuizVerse</p>
                <p className="text-[10px] text-muted">Gamified Quiz &amp; Trivia</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>

          <div className="mt-4 rounded-xl border border-border bg-surface p-3.5 shadow-sm">
            <p className="font-mono text-[9px] uppercase tracking-wider text-violet-soft">
              Aptitude Quiz
            </p>
            <p className="mt-1 text-xs font-semibold text-ink">
              Interactive gamified trivia &amp; aptitude challenges
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {['Live on Netlify', 'Vibe Coded'].map((tag) => (
                <div
                  key={tag}
                  className="rounded-lg bg-canvas px-2.5 py-1.5 text-center font-mono text-[10px] font-medium text-ink"
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>

          <p className="mt-3 truncate font-mono text-[10px] text-subtle">
            aptitudequizverse.netlify.app
          </p>
        </div>
      );

    case 'wedding':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FBF8F3] via-[#F5EEE5] to-[#EDE2D4] p-5">
          <div className="relative flex w-full max-w-[260px] flex-col items-center rounded-2xl border border-[#DFD2C0] bg-white/90 px-6 py-6 text-center shadow-card">
            <Sparkles className="h-4 w-4 text-[#B69567]" />
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.26em] text-[#9A7F58]">
              Private Invitation
            </p>
            <h4 className="mt-2 font-serif text-xl italic text-neutral-800">
              A Celebration of Love
            </h4>
            <div className="my-3 h-px w-12 bg-[#DFD2C0]" />
            <Heart className="h-4 w-4 text-[#C28D7B]" />
            <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2.5 py-1 text-[9px] font-medium text-neutral-600">
              <Lock className="h-2.5 w-2.5" />
              Details Kept Private
            </div>
          </div>
        </div>
      );

    case 'student':
      return (
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#12161E] p-4 font-mono text-[10px] text-slate-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Terminal className="h-3.5 w-3.5 text-accent" />
              <span>student_records.c</span>
            </div>
            <span className="text-[9px] text-emerald-400">CLI Ready</span>
          </div>
          <div className="mt-3 space-y-1.5 leading-relaxed">
            <p className="text-blue-300">=== Student Record Management ===</p>
            <p className="text-slate-300">[1] Add Student Record</p>
            <p className="text-slate-300">[2] View All Records</p>
            <p className="text-slate-300">[3] Search / Update Record</p>
            <p className="text-slate-300">[4] Delete Record</p>
            <p className="text-slate-400">[5] Save &amp; Exit (Persistent File)</p>
            <p className="pt-2 text-emerald-400">
              $ select_option &gt; <span className="animate-pulse">_</span>
            </p>
          </div>
        </div>
      );
  }
}
