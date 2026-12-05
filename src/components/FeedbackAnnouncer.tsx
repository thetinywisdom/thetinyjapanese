/**
 * A polite live region that is always in the page, so screen readers announce
 * each new result ("Correct", "Incorrect, the answer is …"). It must exist
 * before its text changes; a region mounted together with its text is often
 * not read at all.
 */
export function FeedbackAnnouncer({ message }: { message: string }) {
  return (
    <p role="status" aria-live="polite" className="sr-only">
      {message}
    </p>
  );
}
