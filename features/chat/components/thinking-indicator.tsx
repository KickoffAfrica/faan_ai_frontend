export function ThinkingIndicator() {
  return (
    <div className="flex items-center py-1" aria-live="polite" aria-busy="true">
      <span className="sr-only">Looking up an answer</span>
      <span
        className="size-2.5 rounded-full bg-primary motion-safe:animate-heartbeat"
        aria-hidden="true"
      />
    </div>
  );
}
