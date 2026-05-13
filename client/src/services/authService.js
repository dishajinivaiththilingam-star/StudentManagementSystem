import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});


// LOGIN API
export const loginAdmin = async (data) => {

  const response = await API.post(
    "/auth/login",
    data
  );

  return response.data;
};