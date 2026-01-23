import axios from 'axios';
import { appParams } from '@/lib/app-params';

const { appId, token } = appParams;

// Use environment variable or default to localhost:3001
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

// Create axios instance
const axiosInstance = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
    'X-App-Id': appId
  }
});

// Add token to requests if available
if (token) {
  axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

// Response interceptor to handle errors consistently
axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      const customError = Object.assign(
        new Error(error.response.data?.message || error.message),
        {
          status: error.response.status,
          data: error.response.data
        }
      );
      throw customError;
    } else if (error.request) {
      // The request was made but no response was received
      throw new Error('No response from server');
    } else {
      // Something happened in setting up the request that triggered an Error
      throw new Error(error.message);
    }
  }
);

// Entity API wrapper
class EntityAPI {
  constructor(entityName) {
    this.entityName = entityName;
    this.baseUrl = `/entities/${entityName.toLowerCase()}`;
  }

  async list(orderBy = '-created_date') {
    return await axiosInstance.get(this.baseUrl, {
      params: { order_by: orderBy }
    });
  }

  async get(id) {
    return await axiosInstance.get(`${this.baseUrl}/${id}`);
  }

  async create(data) {
    return await axiosInstance.post(this.baseUrl, data);
  }

  async update(id, data) {
    return await axiosInstance.put(`${this.baseUrl}/${id}`, data);
  }

  async delete(id) {
    return await axiosInstance.delete(`${this.baseUrl}/${id}`);
  }
}

// API client object
export const apiClient = {
  entities: {
    Participant: new EntityAPI('Participant')
  },
  // Direct axios access for custom requests
  request: axiosInstance
};

export default apiClient;
