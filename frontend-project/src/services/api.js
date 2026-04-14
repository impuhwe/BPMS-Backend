import axios from 'axios'

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('bpmsToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

const login = async (username, password) => {
  const response = await apiClient.post('/login', { username, password })
  return response.data
}

const getOwners = async () => {
  const response = await apiClient.get('/owners')
  return response.data
}

const createOwner = async (name, phone) => {
  const response = await apiClient.post('/owners', { name, phone })
  return response.data
}

const updateOwner = async (id, name, phone) => {
  const response = await apiClient.put(`/owners/${id}`, { name, phone })
  return response.data
}

const deleteOwner = async (id) => {
  const response = await apiClient.delete(`/owners/${id}`)
  return response.data
}

const getBuses = async () => {
  const response = await apiClient.get('/buses')
  return response.data
}

const createBus = async (plateNumber, busType, owner) => {
  const response = await apiClient.post('/buses', { plateNumber, busType, owner })
  return response.data
}

const updateBus = async (id, plateNumber, busType, owner) => {
  const response = await apiClient.put(`/buses/${id}`, { plateNumber, busType, owner })
  return response.data
}

const deleteBus = async (id) => {
  const response = await apiClient.delete(`/buses/${id}`)
  return response.data
}

const getSpaces = async () => {
  const response = await apiClient.get('/parking-spaces')
  return response.data
}

const createSpace = async (spaceNumber, location, pricePerDay) => {
  const response = await apiClient.post('/parking-spaces', { spaceNumber, location, pricePerDay })
  return response.data
}

const updateSpace = async (id, spaceNumber, location, pricePerDay) => {
  const response = await apiClient.put(`/parking-spaces/${id}`, { spaceNumber, location, pricePerDay })
  return response.data
}

const deleteSpace = async (id) => {
  const response = await apiClient.delete(`/parking-spaces/${id}`)
  return response.data
}

const getParkingRecords = async () => {
  const response = await apiClient.get('/parking-records')
  return response.data
}

const createParkingRecord = async (plateNumber, spaceNumber, durationDays) => {
  const response = await apiClient.post('/parking-records', { plateNumber, spaceNumber, durationDays })
  return response.data
}

const deleteParkingRecord = async (id) => {
  const response = await apiClient.delete(`/parking-records/${id}`)
  return response.data
}

const getPayments = async () => {
  const response = await apiClient.get('/payments')
  return response.data
}

const createPayment = async (parkingID, receivedBy) => {
  const response = await apiClient.post('/payments', { parkingID, receivedBy })
  return response.data
}

export default {
  login,
  getOwners,
  createOwner,
  updateOwner,
  deleteOwner,
  getBuses,
  createBus,
  updateBus,
  deleteBus,
  getSpaces,
  createSpace,
  updateSpace,
  deleteSpace,
  getParkingRecords,
  createParkingRecord,
  deleteParkingRecord,
  getPayments,
  createPayment,
}
