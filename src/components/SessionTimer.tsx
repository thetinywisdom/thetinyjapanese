import { useSessionTimer } from "@/hooks/use-session-timer";

/**
 * The ticking clock lives in its own component, so the once-a-second update
 * re-renders only this span and not the whole practice card.
 */
export function SessionTimer({ active }: { active: boolean }) {
  const elapsed = useSessionTimer(active);
  return (
    <span role="timer" className="tabular-nums font-medium" aria-label={`Session time ${elapsed}`}>
      <span aria-hidden="true">⏱ </span>
      {elapsed}
    </span>
  );
}
