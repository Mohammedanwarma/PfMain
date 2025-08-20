import { baseUrl } from "./baseUrl";
import commonApi from "./commonApi";


export const regUserApi = async (data) => {
    return await commonApi(`${baseUrl}reg`, "POST", "", data)
}
export const loginUserApi = async (data) => {
    return await commonApi(`${baseUrl}login`, "POST", "", data)
}

export const updateProfileApi = async (data, header) => {
    return await commonApi(`${baseUrl}updateprofile`, "PUT", header, data);
}

export const addProjectApi = async (data) => {
    const headers = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`,
        "Content-Type": "multipart/form-data"
    };

    return await commonApi(`${baseUrl}addproject`, "POST", headers, data);
}
export const userProjectsApi = async (data) => {
    const headers = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`,
        "Content-Type": "application/json"
    };

    return await commonApi(`${baseUrl}userprojects`, "GET", headers, data);
}

export const deleteProjectApi = async (id) => {
    const headers = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`,
        "Content-Type": "application/json"
    };
     return await commonApi(`${baseUrl}deleteproject/${id}`, "DELETE", headers,{});
}

export const editProjectApi=async(id,data,header)=>{
    return await commonApi(`${baseUrl}editproject/${id}`,"PUT",header,data)
}

export const allProjectsApi=async()=>{
    return await commonApi(`${baseUrl}allprojects/`,"GET","","")
}

