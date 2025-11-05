export const ApiErrorCodes = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
};

export const handleApiError = (error) => {
  if (error.response) {
    return {
      code: error.response.status,
      message: error.response.data?.message || 'An error occurred',
      status: error.response.status,
    };
  }
  if (error.request) {
    return {
      code: ApiErrorCodes.NETWORK_ERROR,
      message: 'Network error. Please check your connection.',
      status: 0,
    };
  }
  return {
    code: ApiErrorCodes.SERVER_ERROR,
    message: error.message || 'An unexpected error occurred',
    status: 500,
  };
};

