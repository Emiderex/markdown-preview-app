export interface MarkdownDocument {
  id: string;
  title: string;
  content: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;  // ← Add this line
}

export interface PreviewProps {
  html: string;
  isLoading?: boolean;
  className?: string;
}

export interface ToolbarProps {
  onSave: () => void;
  onClear: () => void;
  onDownload: () => void;
  onUpload: () => void;
  hasUnsavedChanges?: boolean;
}