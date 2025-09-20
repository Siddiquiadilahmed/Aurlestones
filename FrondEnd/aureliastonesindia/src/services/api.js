import axios from "axios";

const BASE_URL = "http://localhost:8080/api/auth"; // Spring Boot backend

// User Registration
export const registerUser = (userData) => {
  return axios.post(`${BASE_URL}/register`, userData);
};

// Login (User/Admin)
export const loginUser = (loginData) => {
  return axios.post(`${BASE_URL}/login`, loginData);
};
