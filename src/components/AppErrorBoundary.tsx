import { Component, type ErrorInfo, type ReactNode } from "react";

interface State {
  error: Error | null;
}

/** Last line of defence: a readable page with a way out instead of a blank screen. */
export class AppErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Page crashed", error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    const home = import.meta.env.BASE_URL;
    return (
      <main className="min-h-screen bg-background text-foreground grid place-items-center p-6">
        <div className="max-w-md space-y-4 text-center">
          <h1 className="font-serif text-3xl">This page stopped working</h1>
          <p className="text-muted-foreground">
            Your progress is saved in this browser and is not affected. Reload the page to try again.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              Reload page
            </button>
            <a href={home} className="rounded-md border px-4 py-2 text-sm font-medium">
              Go to the home page
            </a>
          </div>
        </div>
      </main>
    );
  }
}
