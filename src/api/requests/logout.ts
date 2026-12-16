import api from "../axios";

export const logOutUser = () => api.post("/users/logout", undefined, { timeout: 10000 });
