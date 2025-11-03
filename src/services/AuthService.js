import axios from "./axiosConfig";

const API_URL = "/auth";


const register = (data) => axios.post(`${API_URL}/register`, data);


const login = async (credentials) => {
  const response = await axios.post(`${API_URL}/login`, credentials);
  if (response.data && response.data.token) {
    localStorage.setItem("token", response.data.token);
  }
  return response;
};


const logout = () => {
  localStorage.removeItem("token");
};


const getToken = () => {
  return localStorage.getItem("token");
};


export default {
  register,
  login,
  logout,
  getToken,
};



