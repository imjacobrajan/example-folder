export const createApiResponse = (data, message = '', success = true) => ({
  success,
  data,
  message,
  timestamp: new Date().toISOString(),
});

export const createApiError = (message, code = 'ERROR', status = 400) => ({
  success: false,
  error: {
    message,
    code,
    status,
  },
  timestamp: new Date().toISOString(),
});

