import axios from "axios";

const BASE_URL = "http://localhost:8081/api/prs";

// ===============================
// Dashboard APIs
// ===============================

export const getSummary = () =>
  axios.get(`${BASE_URL}/summary`);

export const getByStatus = (status) =>
  axios.get(`${BASE_URL}/status/${status}`);

export const getAllPRs = () =>
  axios.get(`${BASE_URL}/filter`);

// ===============================
// Advanced Search API
// ===============================
// Search by department, user, status, date
export const searchPOs = (params) => {
  return axios.get(`${BASE_URL}/filter`, { params });
};
