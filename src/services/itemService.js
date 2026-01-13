// FOR BE DEV PURPOSES ONLY ADD API DATA HERE

import { sanitizeItem } from '../utils';

export class EnhancedItemService {
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async getAllItems(filters = { page: 1, limit: 50 }) {
    try {
      await this.delay(500);
      
      
      const mockItems = [
        {
          id: '1',
          title: 'Black Wallet',
          description: 'Found near the main entrance. Contains ID cards some cash.',
          category: 'Accessories',
          location: 'Main Building Lobby',
          dateFound: '2024-01-15',
          imageUrl: IMAGE_UPLOAD.PLACEHOLDER,
          contactInfo: 'security@campus.edu',
          status: 'found',
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        }
      ];
      
      return mockItems.map(sanitizeItem).filter(Boolean);
    } catch (error) {
      throw new Error('Failed to fetch items from server');
    }
  }

  async uploadImage(file) {
    try {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = (e) => resolve({
          url: e.target.result,
          publicId: `img_${Date.now()}`
        });
        
        reader.onerror = () => reject(new Error('Failed to read image file'));
        reader.readAsDataURL(file);
      });
    } catch (error) {
      console.error('Image upload failed:', error);
      throw new Error('Failed to upload image. Please try again.');
    }
  }
}

export const enhancedItemService = new EnhancedItemService();