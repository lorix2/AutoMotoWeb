import api from './api'

export const getBikes = async () => {
    const response = await api.get('/bikes/');
    return response.data
}

export const createBike = async (bikeData) => {
    const response = await api.post('/bikes/', bikeData)
    return response.data
}

export const getBikeById = async (id) => {
  const response = await api.get(`/bikes/${id}`);
  return response.data;
};

export const updateBike = async (id, bikeData) => {
  const response = await api.put(`/bikes/${id}`, bikeData);
  return response.data;
};

export const deleteBike = async (id) => {
  await api.delete(`/bikes/${id}`);
};

export const checkBikeOwned = async (id) => {
  const response = await api.get(`/bikes/${id}/owned`);
  return response.data.owned;
};

export const toggleBikeOwned = async (id) => {
  const response = await api.post(`/bikes/${id}/owned`);
  return response.data.owned;
};

export const getMyBikes = async () => {
  const response = await api.get("/bikes/mine");
  return response.data;
};
