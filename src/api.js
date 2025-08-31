import axios from "axios";

const apiUrl = "http://localhost:5000/api/students";

export const getStudents = () => axios.get(apiUrl);
export const addStudent = (student) => axios.post(`${apiUrl}/add`, student);
export const updateStudent = (id, data) => axios.put(`${apiUrl}/update/${id}`, data);
export const deleteStudent = (id) => axios.delete(`${apiUrl}/delete/${id}`);
