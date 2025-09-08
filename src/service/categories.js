import BaseApiService from '../BaseApiService';

class CategoryService extends BaseApiService {
  constructor() {
    super('categories');
  }

  async getTasksByCategory(categoryId) {
    return this.query({ categoryId });
  }
}

export const categoryService = new CategoryService();
