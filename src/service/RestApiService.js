class RestApiService {
  constructor(resource) {
    this.resource = resource;
    this.baseURL = 'http://localhost:3001';
  }

  async request(endpoint = '', options = {}) {
    const url = `${this.baseURL}/${this.resource}${endpoint}`;
    
    const defaultOptions = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const config = {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...options.headers,
      },
    };

    if (config.body) {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // For DELETE requests, there might be no content
      if (response.status === 204 || response.headers.get('content-length') === '0') {
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed for ${url}:`, error);
      throw error;
    }
  }

  async getAll() {
    return this.request();
  }

  async get(id) {
    return this.request(`/${id}`);
  }

  async create(data) {
    return this.request('', {
      method: 'POST',
      body: data,
    });
  }

  async update(id, data) {
    return this.request(`/${id}`, {
      method: 'PUT',
      body: data,
    });
  }

  async patch(id, data) {
    return this.request(`/${id}`, {
      method: 'PATCH',
      body: data,
    });
  }

  async delete(id) {
    return this.request(`/${id}`, {
      method: 'DELETE',
    });
  }

  // Helper method for queries
  async query(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`?${queryString}`);
  }
}

export default RestApiService;
