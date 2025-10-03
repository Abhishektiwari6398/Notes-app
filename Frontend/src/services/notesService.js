import React from "react";
import api from './api';
import { ENDPOINTS } from '../utils/constants';

export const notesService = {
  createNote: async (noteData) => {
    const response = await api.post(ENDPOINTS.CREATE_NOTE, noteData);
    return response.data;
  },

  getNotes: async (params = {}) => {
    const response = await api.get(ENDPOINTS.GET_NOTES, { params });
    return response.data;
  },

  getNoteById: async (id) => {
    const response = await api.get(ENDPOINTS.GET_NOTE_BY_ID(id));
    return response.data;
  },

  updateNote: async (id, noteData) => {
    const response = await api.patch(ENDPOINTS.UPDATE_NOTE(id), noteData);
    return response.data;
  },

  deleteNote: async (id) => {
    const response = await api.delete(ENDPOINTS.DELETE_NOTE(id));
    return response.data;
  },
};