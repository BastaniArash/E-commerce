import api from "../axios";

export const getAdminAllUsers = async () =>{
    const response = await api.get(`/users`);
    return response.data
}