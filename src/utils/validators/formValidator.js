export const validateRequired = (value) => {
  if (value === null || value === undefined || value === '') {
    return { isValid: false, error: 'This field is required' };
  }
  if (typeof value === 'string' && value.trim() === '') {
    return { isValid: false, error: 'This field is required' };
  }
  return { isValid: true, error: null };
};

export const validateMinLength = (value, minLength) => {
  if (value.length < minLength) {
    return { isValid: false, error: `Must be at least ${minLength} characters` };
  }
  return { isValid: true, error: null };
};

export const validateMaxLength = (value, maxLength) => {
  if (value.length > maxLength) {
    return { isValid: false, error: `Must be no more than ${maxLength} characters` };
  }
  return { isValid: true, error: null };
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
  if (!phoneRegex.test(phone)) {
    return { isValid: false, error: 'Please enter a valid phone number' };
  }
  return { isValid: true, error: null };
};

export const validateNumber = (value, min = null, max = null) => {
  const num = Number(value);
  if (isNaN(num)) {
    return { isValid: false, error: 'Must be a valid number' };
  }
  if (min !== null && num < min) {
    return { isValid: false, error: `Must be at least ${min}` };
  }
  if (max !== null && num > max) {
    return { isValid: false, error: `Must be no more than ${max}` };
  }
  return { isValid: true, error: null };
};

