export const createFormValidator = (rules) => {
  return (formData) => {
    const errors = {};

    Object.keys(rules).forEach(field => {
      const fieldRules = rules[field];
      const value = formData[field];

      fieldRules.forEach(rule => {
        const validation = rule(value, formData);
        if (!validation.isValid) {
          errors[field] = validation.error;
        }
      });
    });

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  };
};

export const validateFormField = (value, rules) => {
  for (const rule of rules) {
    const validation = rule(value);
    if (!validation.isValid) {
      return validation;
    }
  }
  return { isValid: true, error: null };
};

