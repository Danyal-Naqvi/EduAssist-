import api from './api';

export const tutorService = {
  getProfile: async () => {
    const response = await api.get('/tutors/profile');
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await api.put('/tutors/profile', data);
    return response.data;
  },

  getModules: async () => {
    const response = await api.get('/tutors/modules');
    return response.data;
  },

  updateAvailability: async (availability) => {
    const response = await api.put('/tutors/availability', availability);
    return response.data;
  },

  getSessionRequests: async () => {
    const response = await api.get('/tutors/session-requests');
    return response.data;
  },

  respondToRequest: async (requestId, response) => {
    const res = await api.post(`/tutors/session-requests/${requestId}`, response);
    return res.data;
  }
};
