import api from './api';

export const sessionService = {
  getSession: async (sessionId) => {
    const response = await api.get(`/sessions/${sessionId}`);
    return response.data;
  },

  updateSession: async (sessionId, data) => {
    const response = await api.put(`/sessions/${sessionId}`, data);
    return response.data;
  },

  cancelSession: async (sessionId) => {
    const response = await api.delete(`/sessions/${sessionId}`);
    return response.data;
  },

  completeSession: async (sessionId) => {
    const response = await api.post(`/sessions/${sessionId}/complete`);
    return response.data;
  }
};
