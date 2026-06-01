import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen w-screen items-center justify-center bg-navy-950">
          <div className="glass-card max-w-md p-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/10">
              <AlertTriangle size={32} className="text-rose-400" />
            </div>
            <h2 className="mb-2 text-xl font-bold text-navy-100">
              Navigation Error
            </h2>
            <p className="mb-6 text-sm text-navy-400">
              An unexpected error occurred in the application. Please try refreshing.
            </p>
            <p className="mb-6 rounded-lg bg-navy-800/60 p-3 font-mono text-xs text-rose-400">
              {this.state.error?.message || 'Unknown error'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              <RefreshCw size={16} />
              Restart Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
