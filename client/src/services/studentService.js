import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});


// TOKEN
API.interceptors.request.use((req) => {

  const token = localStorage.getItem("token");

  if (token) {

    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});


// ADD STUDENT
export const addStudent = async (studentData) => {

  const response = await API.post(
    "/students",
    studentData
  );

  return response.data;
};