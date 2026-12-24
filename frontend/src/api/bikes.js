import api from './api'

export const getBikes = async () => {
    const response = await api.get('/bikes/');
    return response.data
}