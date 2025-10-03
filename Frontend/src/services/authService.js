import React from "react";
import api from './api';
import { ENDPOINTS } from '../utils/constants';

export const authService = {
  register: async (formData) => {
    const response = await api.post(ENDPOINTS.REGISTER, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post(ENDPOINTS.LOGIN, credentials);
    
    // Backend se galat structure aa raha hai to fix karo
    const userData = response.data.message || response.data.data;
    
    if (userData.accessToken) {
      localStorage.setItem('accessToken', userData.accessToken);
      localStorage.setItem('user', JSON.stringify(userData.user));
    }
    
    // Consistent structure return karo
    return {
      ...response.data,
      data: userData
    };
  },

  logout: async () => {
    const response = await api.post(ENDPOINTS.LOGOUT);
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get(ENDPOINTS.CURRENT_USER);
    return response.data;
  },

  updateAccount: async (data) => {
    const response = await api.patch(ENDPOINTS.UPDATE_ACCOUNT, data);
    return response.data;
  },

  changePassword: async (data) => {
    const response = await api.patch(ENDPOINTS.CHANGE_PASSWORD, data);
    return response.data;
  },

  updateAvatar: async (formData) => {
    const response = await api.patch(ENDPOINTS.UPDATE_AVATAR, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};