import { API_CONFIG } from '../../constants/config/apiConfig';
import { buildUrl, createRequestOptions, fetchWithRetry } from '../../helpers/api/apiHelper';
import { getAuthHeaders } from '../../helpers/auth/authHelper';
import { handleError } from '../../helpers/api/errorHandler';

class ApiClient {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
  }

  async request(endpoint, options = {}) {
    const url = buildUrl(endpoint);
    const headers = {
      ...getAuthHeaders(),
      ...options.headers,
    };

    const requestOptions = createRequestOptions(
      options.method || 'GET',
      options.data,
      headers
    );

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);
      requestOptions.signal = controller.signal;

      const response = await fetchWithRetry(url, requestOptions);
      clearTimeout(timeoutId);

      const data = await response.json();

      if (!response.ok) {
        throw handleError({ response: { status: response.status, data } });
      }

      return data;
    } catch (error) {
      if (error.name === 'AbortError') {
        throw handleError({ message: 'Request timeout' });
      }
      throw handleError(error);
    }
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  post(endpoint, data, options = {}) {
    return this.request(endpoint, { ...options, method: 'POST', data });
  }

  put(endpoint, data, options = {}) {
    return this.request(endpoint, { ...options, method: 'PUT', data });
  }

  patch(endpoint, data, options = {}) {
    return this.request(endpoint, { ...options, method: 'PATCH', data });
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }
}

export const apiClient = new ApiClient();
export default apiClient;

