import api from "../axios";

export const changeRoll = async (id:string, isAdmin:boolean)=>{
    const response = await api.patch(`users/role/${id}`,{isAdmin});
    return response.data
}