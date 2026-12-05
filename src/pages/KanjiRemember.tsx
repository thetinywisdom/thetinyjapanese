import { useEffect, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useRemember } from "@/features/kanji-remember/RememberContext";
import { RememberFilterBar } from "@/components/kanji-remember/RememberFilterBar";
import { RememberCard } from "@/components/kanji-remember/RememberCard";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const KanjiRemember = () => {
  const { state, poolSize, startSession, startCriticalSession, criticalCount, reset } = useRemember();
  const finished = state.status === "finished";
  const idle = state.status === "idle" || finished;
  const [searchParams, setSearchParams] = useSearchParams();
  const autoStartedRef = useRef(false);

  const correct = state.history.filter((r) => r.correct).length;

  useEffect(() => {
    if (autoStartedRef.current) return;
    if (searchParams.get("critical") === "1" && criticalCount > 0 && idle) {
      autoStartedRef.current = true;
      if (finished) reset();
      startCriticalSession();
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, criticalCount, idle, finished, reset, startCriticalSession, setSearchParams]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="practice-shell py-6 space-y-5 pb-16">
        {idle ? (
          <>
            <div className="text-center py-6">
              <h1 className="font-serif text-3xl md:text-4xl mb-2">Kanji remember</h1>
              <p className="text-sm text-muted-foreground">
                Multiple choice — meaning, reading, or kanji. JLPT N5–N1.
              </p>
              <Link
                to="/kanji"
                className="inline-flex min-h-6 items-center mt-3 text-xs text-[hsl(var(--accent))] hover:underline"
              >
                Or type the reading instead →
              </Link>
              <Link
                to="/kanji/write"
                className="flex min-h-6 w-fit items-center mt-1 text-xs text-[hsl(var(--accent))] hover:underline"
              >
                Or learn to write kanji →
              </Link>
            </div>

            {finished && (
              <div className="rounded-lg border bg-card p-4 text-sm text-center space-y-1">
                <p className="font-serif text-lg">
                  Score: {correct} / {state.history.length}
                </p>
                <Link to="/progress" className="text-xs text-[hsl(var(--accent))] underline hover:text-[hsl(var(--accent))]/80">
                  View progress
                </Link>
              </div>
            )}

            <p className="text-xs text-muted-foreground text-center">
              {poolSize} kanji in selected levels
            </p>

            <RememberFilterBar />
            <Button
              className="w-full h-14 text-base bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))] hover:bg-[hsl(var(--accent))]/90"
              onClick={() => {
                if (finished) reset();
                startSession();
              }}
              disabled={poolSize === 0}
            >
              {finished ? "Start another session" : "Start session"}
            </Button>
            {criticalCount > 0 ? (
              <Button
                variant="outline"
                className="w-full h-12 text-sm border-[hsl(var(--accent))]/40 text-[hsl(var(--accent))] hover:bg-transparent hover:text-[hsl(var(--accent))] hover:border-[hsl(var(--accent))]"
                onClick={() => {
                  if (finished) reset();
                  startCriticalSession();
                }}
              >
                Practice {Math.min(criticalCount, state.filters.sessionLength)} critical item{criticalCount === 1 ? "" : "s"}
              </Button>
            ) : (
              <p className="text-xs text-muted-foreground text-center">
                No critical kanji items — nice work.
              </p>
            )}
            <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
              A kanji becomes “critical” after you've seen it at least twice and got it right less than 60% of the time.
            </p>
          </>
        ) : (
          <>
            <RememberCard />
            <p className="text-center">
              <button
                type="button"
                onClick={reset}
                className="text-xs text-muted-foreground hover:text-foreground underline"
              >
                Need to take a break? End session
              </button>
            </p>
            <details className="text-xs">
              <summary className="cursor-pointer text-muted-foreground py-2">
                Adjust filters
              </summary>
              <div className="mt-2">
                <RememberFilterBar />
              </div>
            </details>
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
};

export default KanjiRemember;
