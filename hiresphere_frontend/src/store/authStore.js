import { jwtDecode } from "jwt-decode";
import { create } from "zustand";

const useAuthStore = create((set) => ({
    user: null,
    token: localStorage.getItem("accessToken") || null,
    registerEmail: null,
    personalDetails: null,

    login: (token) => {
        localStorage.setItem("accessToken", token);
        const decoded = jwtDecode(token);
        set({
            token, 
            user: {
                id: decoded.id,
                email: decoded.sub,
                fullName: decoded.fullName,
                role: decoded.role,
            }
        });
    },

    logout: () => {
        localStorage.removeItem("accessToken")
        set({
            user: null, 
            token: null
        });
    },

    setPersonalDetails: (data) => {
        set({personalDetails: data})
    },
    
    setUser: (user) => {
        set({ user });
    },

    setRegisterEmail: (email) => {
        set({registerEmail : email})
    },

}));

export default useAuthStore;