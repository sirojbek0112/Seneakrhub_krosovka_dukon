import React from 'react';

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[#F5F5F0] dark:bg-[#101010] text-[#101010] dark:text-[#F5F5F0]">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#858585]">
            Display Error
          </p>
          <h1 className="mt-3 font-display font-bold uppercase text-5xl">
            Something went wrong
          </h1>
          <p className="mt-3 text-sm text-[#858585] max-w-md">
            An unexpected UI error occurred. Reload the page to restore SneakerHub.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#D6FF35] text-[#101010] cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
