import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const getUsers = () => API.get("/users");
export const getUser = (id) => API.get(`/users/${id}`);
export const createUser = (data) => API.post("/users", data);
export const updateUser = (id, data) => API.put(`/users/${id}`, data);
export const deleteUser = (id) => API.delete(`/users/${id}`);

export const getClasses = () => API.get("/classes");
export const getClass = (id) => API.get(`/classes/${id}`);
export const createClass = (data) => API.post("/classes", data);
export const updateClass = (id, data) => API.put(`/classes/${id}`, data);
export const deleteClass = (id) => API.delete(`/classes/${id}`);

export const getSubjects = () => API.get("/subjects");
export const getSubject = (id) => API.get(`/subjects/${id}`);
export const createSubject = (data) => API.post("/subjects", data);
export const updateSubject = (id, data) => API.put(`/subjects/${id}`, data);
export const deleteSubject = (id) => API.delete(`/subjects/${id}`);

export const getCampuses = () => API.get("/campuses");
export const getCampus = (id) => API.get(`/campuses/${id}`);
export const createCampus = (data) => API.post("/campuses", data);
export const updateCampus = (id, data) => API.put(`/campuses/${id}`, data);
export const deleteCampus = (id) => API.delete(`/campuses/${id}`);

export default API;