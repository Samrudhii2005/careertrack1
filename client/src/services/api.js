import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

export const getErrorMessage = (error) => {
  if (error.response) {
    return error.response.data?.message || 'Something went wrong. Please try again.';
  }
  if (error.request) {
    return 'Cannot reach the server. Check that the backend is running.';
  }
  return error.message || 'Unexpected error.';
};

export const getFieldErrors = (error) => {
  const list = error.response?.data?.errors;
  if (!Array.isArray(list)) return {};
  return Object.fromEntries(list.map((item) => [item.field, item.message]));
};

const withoutEmpty = (params) =>
  Object.fromEntries(Object.entries(params).filter(([, value]) => value !== '' && value != null));

export const fetchApplications = async (params = {}) => {
  const res = await api.get('/applications', { params: withoutEmpty(params) });
  return res.data.data;
};

export const fetchApplication = async (id) => {
  const res = await api.get(`/applications/${id}`);
  return res.data.data;
};

export const fetchStats = async () => {
  const res = await api.get('/applications/stats');
  return res.data.data;
};

export const createApplication = async (payload) => {
  const res = await api.post('/applications', payload);
  return res.data.data;
};

export const updateApplication = async (id, payload) => {
  const res = await api.put(`/applications/${id}`, payload);
  return res.data.data;
};

export const deleteApplication = async (id) => {
  await api.delete(`/applications/${id}`);
};