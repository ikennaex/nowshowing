// services/axiosClient.js
// Single shared axios instance for all admin API calls.
// Every request carries credentials so the admin's session cookie is sent.

import axios from 'axios';
import { baseUrl } from '../baseUrl';

const axiosClient = axios.create({
  baseURL: baseUrl || '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Normalizes backend error shapes into a single readable message so UI
// components don't each need to know the error payload structure.
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
