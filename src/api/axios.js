import axios from "axios";

const api = axios.create({
  baseURL: "https://scentify-api-production.up.railway.app/api", 
  timeout: 10000,
});

export default api;
