import { Download, Upload, Save, Trash2, FileText } from 'lucide-react';
import { Button } from './ui/Button';

/**
 * Toolbar Component - Main action buttons
 * Includes file operations for bonus marks
 */
export const Toolbar = ({ 
  onSave, 
  onClear, 
  onDownload, 
  onUpload,
  hasUnsavedChanges = false 
}) => {
  return (
    <header 
      className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm"
      role="banner"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        {/* Logo/Title */}
        <div className="flex items-center gap-2 mr-auto">
          <FileText className="w-6 h-6 text-blue-600" />
          <h1 className="text-xl font-bold text-gray-900">
            Markdown Preview
          </h1>
          {hasUnsavedChanges && (
            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
              Unsaved
            </span>
          )}
        </div>
        
        {/* Action Buttons */}
        <nav className="flex items-center gap-2" role="navigation" aria-label="Main actions">
          <Button
            variant="ghost"
            onClick={onUpload}
            aria-label="Import markdown file"
            title="Import .md file"
          >
            <Upload className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Import</span>
          </Button>
          
          <Button
            variant="ghost"
            onClick={onDownload}
            aria-label="Export markdown file"
            title="Download as .md file"
          >
            <Download className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Export</span>
          </Button>
          
          <Button
            variant="ghost"
            onClick={onSave}
            aria-label="Save to local storage"
            title="Save to local storage"
          >
            <Save className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Save</span>
          </Button>
          
          <Button
            variant="outline"
            onClick={onClear}
            aria-label="Clear editor"
            title="Clear all content"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Clear</span>
          </Button>
        </nav>
      </div>
    </header>
  );
};