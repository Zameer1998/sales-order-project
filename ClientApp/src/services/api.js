import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // <-- change if your API uses other port
  headers: { 'Content-Type': 'application/json' }
})

export default api
