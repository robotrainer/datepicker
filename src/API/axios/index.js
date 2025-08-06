import axios from 'axios';

const axiosOpts = {
  baseURL: process.env.production
    ? document.location.origin
    : process.env.apiOrigin || 'localhost',
  timeout: 60000,
  withCredentials: !process.env.production,
};

const instance = axios.create(axiosOpts);

const responseHandler = (response, options = {}) => {
  if (options.error) {
    return Promise.reject(response);
  }

  const data = response.data?.d || {};

  if (data?.session === 0) {
    return Promise.reject('401 Unauthorized');
  }

  if (data?.success === 0) {
    return Promise.reject(response);
  }

  return response;
};

instance.interceptors.response.use(responseHandler, (err) =>
  responseHandler(err.response, { error: true })
);

export default instance;
