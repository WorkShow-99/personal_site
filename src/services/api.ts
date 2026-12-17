import axios from "axios";
import { getAccessToken, setAccessToken } from "./tokenStore";

// const API_URL = "http://127.0.0.1:8000"; // Adjust this to your backend API URL if needed
export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:8000";
  
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

const refreshApi = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


api.interceptors.response.use(response=> response, 
    async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && originalRequest && !originalRequest._retry && !originalRequest.url?.includes("/auth/login") && !originalRequest.url?.includes("/auth/refresh")) {
            originalRequest._retry = true;
            try{
                const response   = await refreshApi.post('/auth/refresh');
                const newToken = response.data.access_token;
                setAccessToken(newToken);
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return api(originalRequest);
            }
            catch (refreshError) {
                setAccessToken(null);
                window.dispatchEvent(new Event('auth:session-expired'));
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
});

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (
//       error.response?.status === 401 &&
//       originalRequest &&
//       !originalRequest._retry &&
//       !originalRequest.url?.includes("/auth/login") &&
//       !originalRequest.url?.includes("/auth/refresh")
//     ) {
//       originalRequest._retry = true;

//       try {
//         const response = await refreshApi.post(
//           "/auth/refresh"
//         );

//         const newToken = response.data.access_token;

//         setAccessToken(newToken);

//         originalRequest.headers.Authorization =
//           `Bearer ${newToken}`;

//         return api(originalRequest);
//       } catch (refreshError) {
//         setAccessToken(null);
//         window.dispatchEvent(
//           new Event("auth:session-expired")
//         );

//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

export default api;