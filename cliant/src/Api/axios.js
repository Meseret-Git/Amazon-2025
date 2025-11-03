import axios from "axios";
const axiosInstance = axios.create({
  // express
  // baseURL: "http://localhost:3000",

  //using render
  baseURL: "https://amazon-api-backend-q7f9.onrender.com/",
});
export { axiosInstance };
