import React from 'react';
import { FileText, Download, Save, Home } from 'lucide-react';

interface HeaderProps {
  currentStep?: string;
  onSave?: () => void;
  onExport?: () => void;
  onHome?: () => void;
  isSaving?: boolean;
  isExporting?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  currentStep,
  onSave,
  onExport,
  onHome,
  isSaving = false,
  isExporting = false
}) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <button
              onClick={onHome}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              <FileText className="h-8 w-8" />
              <span className="font-bold text-xl">CVGen Pro</span>
            </button>
            {currentStep && (
              <div className="hidden sm:flex items-center space-x-2">
                <span className="text-gray-400">|</span>
                <span className="text-sm text-gray-600">{currentStep}</span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-3">
            {onSave && (
              <button
                onClick={onSave}
                disabled={isSaving}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? 'Sauvegarde...' : 'Sauvegarder'}
              </button>
            )}
            
            {onExport && (
              <button
                onClick={onExport}
                disabled={isExporting}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Download className="h-4 w-4 mr-2" />
                {isExporting ? 'Export...' : 'Exporter PDF'}
              </button>
            )}

            {onHome && (
              <button
                onClick={onHome}
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Home className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;