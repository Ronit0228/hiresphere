import axios from "axios";
import { jwtDecode } from "jwt-decode";

const api = axios.create({
    baseURL: import.meta.env.VITE_LOCAL_BACKEND_URL,
    withCredentials: true
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach((prom) => {
        if(error) {
            prom.reject(error);
        } else {
            prom.resolve(token)
        }
    });

    failedQueue = [];
};

api.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem("accessToken");
        const isAuthCall = config.url.includes("/api/auth/");

        if (accessToken && !isAuthCall) {
            try {
                const { exp } = jwtDecode(accessToken);
                const isExpired = Date.now() >= exp * 1000;

                if (isExpired) {
                    localStorage.removeItem("accessToken");
                } else {
                    config.headers.Authorization = `Bearer ${accessToken}`;
                }
            } catch {
                localStorage.removeItem("accessToken");
            }
        }
        return config;
    },

    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => {
        return response;
    },
    
    async (error) => {
        
        const originalRequest = error.config;
        const isRefreshCall = originalRequest.url.includes("/api/auth/refresh");

        if(error.response?.status == 401 && !originalRequest._retry && !isRefreshCall) {
            
            const accessToken = localStorage.getItem("accessToken");

             // New user — no token at all, don't attempt refresh, just reject
            if(!accessToken) {
                return Promise.reject(error);
            }
            
            // Token exists but expired — attempt refresh
            if(isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({resolve, reject})
                })
                .then((token) => {
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return api(originalRequest);
                })
                .catch((err) => Promise.reject(err));
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const refreshTokenResponse = await axios.post(
                    `${import.meta.env.VITE_LOCAL_BACKEND_URL}/api/auth/refresh`,
                    {},
                    {
                        withCredentials: true
                    }
                );

                const newAccessToken = refreshTokenResponse.data.accessToken;
                localStorage.setItem("accessToken", newAccessToken);

                processQueue(null, newAccessToken);

                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return api(originalRequest);

            } catch(refreshTokenError) {
                processQueue(refreshTokenError, null);
                localStorage.removeItem("accessToken");
                window.location.href = "/login" // only fires if token existed but refresh failed
                return Promise.reject(refreshTokenError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
)

export default api;