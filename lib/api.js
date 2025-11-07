import axios from "axios";

const api = axios.create({
    baseURL: 'https://api.pedrohenrick.com.br'
});

api.interceptors.request.use(function (config) {
    if (typeof window !== "undefined") {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
}, function (error) {
    return Promise.reject(error);
});


export default api;