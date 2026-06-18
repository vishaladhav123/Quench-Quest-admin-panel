import axios from "axios";


const API = axios.create({
  baseURL: "http://192.168.1.41:8000/api",
});


API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    console.log("TOKEN SENT →", token); // DEBUG (IMPORTANT)

    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Dashboard
export const getDashboard = () => API.get("/dashboard/");

// Volunteers
export const getVolunteers = (page = 1, search = "") =>
  API.get(`/dashboard/volunteers/?page=${page}&search=${search}`);

// Total volunteers
export const getTotalVolunteers = () =>
  API.get("/dashboard/volunteers/");

// Search users
export const searchUsers = (query) =>
  API.get(`/website/users/?query=${query}`);

// Profile update (PATCH with token)
export const updateProfile = (payload) =>
  API.patch("/auth/profile/", payload);

// admin login
export const adminLogin = (data) =>
  API.post("/auth/sisuser/login/", data);

export const getProfile = () =>
  API.get("/auth/profile/");

export const addVolunteer = (data) =>
  API.post("/dashboard/volunteers/", data);

export const updateVolunteer = (id, data) =>
  API.patch(`/dashboard/volunteers/${id}/`, data);