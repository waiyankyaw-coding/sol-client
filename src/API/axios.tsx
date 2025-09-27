import axios from "axios";

const getCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return decodeURIComponent(parts.pop()!.split(';').shift()!);
  return null;
};

const API = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true
});

API.interceptors.request.use(config => {
  // Auto-fix URL if missing leading slash
  if (!config.url?.startsWith('/')) {
    config.url = '/' + config.url;
  }

  // Inject CSRF token from cookie
  const token = getCookie('XSRF-TOKEN');
  if (token) {
    config.headers['X-XSRF-TOKEN'] = token;
  }

  return config;
});

export default API;
