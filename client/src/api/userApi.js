import API from "./axios";

// GET PROFILE
export const getProfile = () => {
  return API.get("/users/profile");
};

// UPDATE PROFILE
export const updateProfile = (data) => {
  return API.put("/users/profile", data);
};
