export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 8;
};

export const validatePhoneNumber = (phone) => {
  const re = /^(\+255|0)[67]\d{8}$/;
  return re.test(phone);
};

export const validateRequired = (value) => {
  return value && value.trim() !== '';
};
