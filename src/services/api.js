 const BASE_URL = 'https://api.oluwasetemi.dev';

export const api = {

  async saveDocument(title, content) {
    try {
      const response = await fetch(`${BASE_URL}/markdown`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          title, 
          content,
          createdAt: new Date().toISOString()
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to save document');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Save error:', error);
      throw error;
    }
  },

  async getDocuments() {
    try {
      const response = await fetch(`${BASE_URL}/markdown`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch documents');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Fetch error:', error);
      throw error;
    }
  },

  // Get single document
  async getDocument(id) {
    try {
      const response = await fetch(`${BASE_URL}/markdown/${id}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch document');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Fetch error:', error);
      throw error;
    }
  },

  // Delete document
  async deleteDocument(id) {
    try {
      const response = await fetch(`${BASE_URL}/markdown/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete document');
      }
      
      return true;
    } catch (error) {
      console.error('Delete error:', error);
      throw error;
    }
  }
};