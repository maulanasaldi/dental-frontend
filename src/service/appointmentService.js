import axios from "axios";
const API_URL = "http://localhost:8080/api/appointments";

export const getAllAppointments = () => axios.get(API_URL);
export const createAppointment = (data) => axios.post(API_URL, data);
export const deleteAppointment = (id) => axios.delete(`${API_URL}/${id}`);