import axios from "axios";

const API_URL = "http://localhost:8081/api";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// REQUEST INTERCEPTOR
api.interceptors.request.use(
    function(config) {
        var token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = "Bearer " + token;
        }
        return config;
    },
    function(error) {
        return Promise.reject(error);
    }
);

// RESPONSE INTERCEPTOR
api.interceptors.response.use(
    function(response) {
        return response;
    },
    function(error) {
        if (error && error.response) {
            console.error("API ERROR:", {
                status: error.response.status,
                data: error.response.data,
                url: error.config && error.config.url, // ✅ SAFE
            });

            if (error.response.status === 401) {
                localStorage.removeItem("token");
                window.location.href = "/login";
            }
        }
        return Promise.reject(error);
    }
);

// REGISTER
export const registerUser = async function(data) {
    try {
        var response = await api.post("/register", {
            name: data.name,
            email: data.email,
            password: data.password,
        });

        return response.data;
    } catch (error) {
        console.error("REGISTER ERROR:", error && error.response && error.response.data);
        throw (error && error.response && error.response.data) || { message: "Registration failed" };
    }
};

// LOGIN
export const login = async function(data) {
    try {
        var response = await api.post("/login", {
            email: data.email,
            password: data.password,
        });

        if (!response.data || !response.data.token) {
            throw new Error("Token not received from backend");
        }

        return response.data;
    } catch (error) {
        console.error("LOGIN ERROR:", error && error.response && error.response.data);
        throw (error && error.response && error.response.data) || { message: "Login failed" };
    }
};

// LOGOUT
export const logout = function() {
    localStorage.removeItem("token");
};

export default api;