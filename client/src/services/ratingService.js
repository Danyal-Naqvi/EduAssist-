import api from './api';

export const ratingService = {
  createRating: async (ratingData) => {
    const response = await api.post('/ratings', ratingData);
    return response.data;
  },

  getTutorRatings: async (tutorId) => {
    const response = await api.get(`/ratings/tutor/${tutorId}`);
    return response.data;
  },

  getSessionRating: async (sessionId) => {
    const response = await api.get(`/ratings/session/${sessionId}`);
    return response.data;
  }
};
