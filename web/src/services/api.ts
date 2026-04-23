import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3000/api',
});

export function setToken(token: string) {
  api.defaults.headers.common.Authorization = `Bearer ${token}`;
}
