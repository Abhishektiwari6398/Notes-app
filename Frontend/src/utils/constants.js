import React from "react";
export const API_BASE_URL = 'http://localhost:8000/api/v1';

export const ENDPOINTS = {
  // Auth endpoints
  REGISTER: '/users/register',
  LOGIN: '/users/login',
  LOGOUT: '/users/logout',
  REFRESH_TOKEN: '/users/refresh-token',
  CURRENT_USER: '/users/current-user',
  UPDATE_ACCOUNT: '/users/update-account',
  CHANGE_PASSWORD: '/users/change-password',
  UPDATE_AVATAR: '/users/avatar',
  
  // Notes endpoints
  CREATE_NOTE: '/notes/create-notes',
  GET_NOTES: '/notes/getNotes',
  GET_NOTE_BY_ID: (id) => `/notes/${id}`,
  UPDATE_NOTE: (id) => `/notes/update-notes/${id}`,
  DELETE_NOTE: (id) => `/notes/delete-notes/${id}`,
};

export const TAG_COLORS = [
  'bg-blue-100 text-blue-800',
  'bg-green-100 text-green-800',
  'bg-yellow-100 text-yellow-800',
  'bg-red-100 text-red-800',
  'bg-purple-100 text-purple-800',
  'bg-pink-100 text-pink-800',
  'bg-indigo-100 text-indigo-800',
];

export const SORT_OPTIONS = [
  { value: 'createdAt-desc', label: 'Newest First' },
  { value: 'createdAt-asc', label: 'Oldest First' },
  { value: 'title-asc', label: 'Title (A-Z)' },
  { value: 'title-desc', label: 'Title (Z-A)' },
];