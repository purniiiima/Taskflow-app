import API from "./axios";

export const getTasks = () => API.get("/tasks");

export const createTask = (task) => API.post("/tasks", task);

export const updateTask = (id, updatedTask) =>
  API.put(`/tasks/${id}`, updatedTask);

export const deleteTask = (id) => API.delete(`/tasks/${id}`);
