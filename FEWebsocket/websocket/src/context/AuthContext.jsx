import { createContext, useContext, useState } from "react";
import { useRecoilState, useSetRecoilState } from "recoil";
import { userState } from "../recoil/user";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useRecoilState(userState);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => useContext(AuthContext);
