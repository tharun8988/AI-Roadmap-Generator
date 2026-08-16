import api from "../utils/api";

const login = (credentials) => {
    return api.post("/auth", credentials);
};

const getCurrentUser = () => {
    return api.get("/auth/me");
};

const logout = () => {
    return api.post("/logout");
};

export default {
    login,
    getCurrentUser,
    logout
};