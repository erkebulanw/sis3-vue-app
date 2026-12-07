import api from './client'

export const getRecipes = (limit = 12, skip = 0) =>
  api.get('/recipes', { params: { limit, skip } }).then((r) => r.data)

export const getRecipe = (id) => api.get(`/recipes/${id}`).then((r) => r.data)

export const addRecipe = (data) => api.post('/recipes/add', data).then((r) => r.data)

export const updateRecipe = (id, data) => api.put(`/recipes/${id}`, data).then((r) => r.data)

export const deleteRecipe = (id) => api.delete(`/recipes/${id}`).then((r) => r.data)