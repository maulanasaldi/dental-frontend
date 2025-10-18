import axios from "axios";
const API_URL = "http://localhost:8080/api/doctors";

export const getAllDoctors = () => axios.get(API_URL);
export const createDoctor = (data) => axios.post(API_URL, data);
export const updateDoctor = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteDoctor = (id) => axios.delete(`${API_URL}/${id}`);