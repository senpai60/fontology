import axios from 'axios'

const SERVER_URI= import.meta.env.VITE_SERVER_URI

export const fontsApi = axios.create({
    baseURL:`${SERVER_URI}/fonts`,
    withCredentials:true,
})