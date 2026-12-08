import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Unexpected rendering error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white p-8 text-center font-sans text-[#16181d]">
          <div className="max-w-md border border-slate-200 p-6">
            <h1 className="text-xl font-semibold mb-2">
              Atharva Pathology Lab &amp; Surya Skin Clinic
            </h1>
            <p className="text-sm text-slate-600 mb-4">
              The page encountered a display issue ({this.state.message}). Please refresh or contact us directly at +91 94228 67266.
            </p>
            <a
              href="tel:+919422867266"
              className="inline-block px-5 py-2.5 bg-[#001639] text-white text-sm"
            >
              Call +91 94228 67266
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
