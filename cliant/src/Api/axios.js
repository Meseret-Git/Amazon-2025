import axios from "axios";
const axiosInstance = axios.create({
  

  // express
  baseURL: "http://localhost:3000",

  //using render
 
});
export { axiosInstance };
