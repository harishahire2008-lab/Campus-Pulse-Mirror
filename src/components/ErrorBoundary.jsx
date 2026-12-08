import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { clearAllCampusStorage } from '../utils/storage';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected render error' };
  }

  handleResetAndReload = () => {
    clearAllCampusStorage();
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#DAE0E6] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#EDEFF1] max-w-md w-full p-6 text-center shadow-lg space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-extrabold text-[#1A1A1B]">
              Something went wrong in the portal
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              {this.state.errorMessage}. You can safely reload or reset local saved notes to restore
              the default CampusPulse dataset.
            </p>
            <div className="flex gap-2 justify-center">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded-full text-xs font-bold bg-[#0079D3] text-white cursor-pointer"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Local Cache
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
