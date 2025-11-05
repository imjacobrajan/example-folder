import { useState } from 'react';
import useAuthStore from '../../stores/auth/authStore';
import { validateLoginForm } from '../../helpers/validation/validationHelper';

export const useLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const { login, isLoading, error } = useAuthStore();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateLoginForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    try {
      await login(formData);
      return { success: true };
    } catch (error) {
      setErrors({ submit: error.message });
      return { success: false, error };
    }
  };

  return {
    formData,
    errors,
    isLoading,
    error,
    handleChange,
    handleSubmit,
    setFormData,
    setErrors,
  };
};

