import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { MarkdownDocument } from '../types';
import { Button } from '../components/ui/Button';
import { Trash2, FileText } from 'lucide-react';

export default function SavedDocs() {
  const [documents, setDocuments] = useState<MarkdownDocument[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      const response = await api.getDocuments();
      setDocuments(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load documents');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this document?')) {
      return;
    }

    try {
      await api.deleteDocument(id);
      setDocuments(documents.filter((doc) => doc.id !== id));
    } catch (err) {
      alert('Failed to delete document');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading documents...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Button variant="destructive" className="">
          <FileText className="mr-2 h-4 w-4" />
          {error}
        </Button>
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <FileText className="h-16 w-16 text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold mb-2">No saved documents</h2>
        <p className="text-gray-600">Start creating and saving documents to see them here.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Saved Documents</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="border rounded-lg p-4 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-xl font-semibold truncate flex-1">
                {doc.title}
              </h3>
              <Button
                variant="ghost"
                size="sm"
                className=""
                onClick={() => handleDelete(doc.id)}
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>
            
            {doc.createdAt && (
              <p className="text-sm text-gray-500 mb-2">
                Created: {new Date(doc.createdAt).toLocaleDateString()}
              </p>
            )}
            
            <Button 
              variant="outline" 
              size="sm"
              className=""
            >
              <FileText className="mr-2 h-4 w-4" />
              View
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}