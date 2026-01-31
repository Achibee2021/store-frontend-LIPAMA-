import { createContext, useContext, useState } from "react";
import { api } from "../api/apiClient";

const AuthContext = createContext(null);

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(() => {
        const raw = localStorage.getItem("authUser");
        try {
            if (!raw || raw === 'undefined') {
            return null;
            }
            return JSON.parse(raw);
        } catch (error) {
            console.error("failed to parse authUser from localStorage:", error);
            return null
        }
    });

    const login = async (username, password) => {
            const res = await api.post("/auth/login", {username, password});

            const {access_token, user} = res.data

            localStorage.setItem("authToken", access_token);
            localStorage.setItem("authUser", JSON.stringify(user));

            api.defaults.headers.common["Authorization"] =`Bearer ${access_token}`;

            setUser(user)
        };

    const logout = async () => {
        try {
            await api.post("auth/logout");
        } catch(err) {
            console.log("Lougout Requaest failed", err)
        } finally {
            localStorage.removeItem("authToken");
            localStorage.removeItem("authUser");
            delete api.defaults.headers.common["Authorization"];
            setUser(null);
            window.location.href ="/login"
        }
        
    };

    return (
        <AuthContext.Provider
            value={{user,login,logout}}
        >
            {children}
        </AuthContext.Provider>
    );

};
export const useAuth = () => useContext(AuthContext);

export const CanAccess = ({roles, children}) => {
    const {user} = useAuth();

    if(!user || !roles.includes(user.role)) {
        return null;
    }
    return <>{children}</>
}