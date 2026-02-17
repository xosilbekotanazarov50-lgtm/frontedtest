import axios from 'axios';
import WebApp from '@twa-dev/sdk';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add Telegram initData to every request
apiClient.interceptors.request.use(
  (config) => {
    // Get Telegram WebApp initData
    const initData = WebApp.initData;
    
    if (initData) {
      config.headers.Authorization = initData;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('Unauthorized - Invalid Telegram auth');
      WebApp.showAlert('Ошибка авторизации. Перезапустите приложение.');
    } else if (error.response?.status === 429) {
      WebApp.showAlert('Слишком много запросов. Попробуйте позже.');
    } else if (error.response?.status >= 500) {
      WebApp.showAlert('Ошибка сервера. Попробуйте позже.');
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
