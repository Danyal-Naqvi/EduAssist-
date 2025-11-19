/**
 * Shared validation functions
 */

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePassword = (password) => {
  return password && password.length >= 8;
};

const validatePhoneNumber = (phone) => {
  const re = /^(\+255|0)[67]\d{8}$/;
  return re.test(phone);
};

const validateRating = (rating) => {
  return rating >= 1 && rating <= 5;
};

module.exports = {
  validateEmail,
  validatePassword,
  validatePhoneNumber,
  validateRating
};
