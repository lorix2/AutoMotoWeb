import api from './api'

export const getUsers = async () => {
    const response = await api.get('/users/');
    return response.data
}

export const getUser = async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data
}

export const createUser = async (user) => {
    const response = await api.post('/users/',user);
    return response.data
}

export const loginUser = async (credentials) => {
  const response = await api.post('/users/login', credentials);
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post('/users/logout');
  return response.data;
};

export const modifyUser = async (user) => {
    const response = await api.put(`/users/${user.id}`,user);
    return response.data
}

export const deleteUser = async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data
}

export const updateUser = async (userId, userData) => {
  const response = await api.put(`/users/${userId}`, userData);
  return response.data;
};

export const promoteUser = async (userId) => {
  const response = await api.patch(`/users/${userId}/promote`);
  return response.data;
};

export const demoteUser = async (userId) => {
  const response = await api.patch(`/users/${userId}/demote`);
  return response.data;
};