import axios from "axios";

const API = axios.create({
  baseURL: "https://job-tracker-backend-1e5t.onrender.com/api",
});

export default API;