import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F1E9] flex items-center justify-center px-6 py-20">
          <div className="max-w-lg w-full bg-white border border-[#49365F]/15 p-8 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#718477] mb-3">
              Ruts to Real
            </p>
            <h1 className="font-serif text-3xl text-[#49365F] mb-4">
              Something needs a moment of attention
            </h1>
            <p className="text-sm text-[#554864] leading-relaxed mb-6">
              We encountered an unexpected issue while loading this page. Please refresh or return to the homepage.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="px-6 py-3 bg-[#49365F] text-[#F5F1E9] text-sm font-medium tracking-wide hover:bg-[#342546] transition-colors"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
