import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class ErrorBoundary extends React.Component<
  {children: React.ReactNode},
  ErrorBoundaryState
> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = {hasError: false, message: ''};
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {hasError: true, message: error?.message || 'Lỗi không xác định'};
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8FAFC] p-8 text-[#182B49]">
          <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-6">
            <h1 className="text-lg font-bold text-red-700">
              Không thể hiển thị ứng dụng
            </h1>
            <p className="mt-2 text-sm text-slate-600">{this.state.message}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

(window as unknown as {__clearBootTimer?: () => void}).__clearBootTimer?.();

const rootEl = document.getElementById('root');
if (rootEl) {
  try {
    createRoot(rootEl).render(
      <ErrorBoundary>
        <App />
      </ErrorBoundary>,
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Lỗi khởi chạy ứng dụng';
    rootEl.textContent = `Không thể khởi chạy ứng dụng: ${msg}`;
  }
}
