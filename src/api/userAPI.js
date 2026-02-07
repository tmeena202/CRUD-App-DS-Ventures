import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";
const API_URL = `${BASE.replace(/\/$/, "")}/users`;

export const getUsers = async () => {
  return await axios.get(API_URL);
};

export const addUser = async (user) => {
  return await axios.post(API_URL, user);
};

export const updateUser = async (id, user) => {
  return await axios.put(`${API_URL}/${id}`, user);
};

export const deleteUser = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};
