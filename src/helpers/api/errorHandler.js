import { handleApiError } from '../../types/api/apiError';
import { ERROR_MESSAGES } from '../../constants/messages/errorMessages';

export const handleError = (error, customMessage = null) => {
  const errorData = handleApiError(error);
  
  return {
    message: customMessage || errorData.message || ERROR_MESSAGES.SERVER_ERROR,
    code: errorData.code,
    status: errorData.status,
  };
};

export const logError = (error, context = '') => {
  console.error(`[${context}] Error:`, error);
  return handleError(error);
};

