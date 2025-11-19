import api from './api';

export const studentService = {
  getProfile: async () => {
    const response = await api.get('/students/profile');
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await api.put('/students/profile', data);
    return response.data;
  },

  searchTutors: async (filters) => {
    const response = await api.get('/students/tutors', { params: filters });
    return response.data;
  },

  bookSession: async (sessionData) => {
    const response = await api.post('/students/sessions', sessionData);
    return response.data;
  },

  getSessions: async () => {
    const response = await api.get('/students/sessions');
    return response.data;
  }
};
