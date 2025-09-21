import { createContext, useState, useEffect, useContext } from "react";
import type { ReactNode } from "react";
import type { User } from "../interfaces/user";

type AuthContextType = {
    user: User | null;
    setUser:React.Dispatch<React.SetStateAction<User | null>>
    token: string | null;
    isAuthenticated: boolean;
    login: (userData: User, token: string, expiresAt: number) => void;
    logout: () => void;
    loading: boolean;
};

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => {
    const context = useContext(AuthContext)
    if(!context){
        throw new Error("useAuth debo usarse dentro de un AuthProvider");
    }
    return context;
}

interface MyComponentProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: MyComponentProps) => {

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        const savedToken = localStorage.getItem('token');
        const savedExpiresAt = localStorage.getItem("expires_at");
        if (savedUser && savedToken && savedExpiresAt) {
            const exp = parseInt(savedExpiresAt, 10) * 1000;
            if (Date.now() >= exp) {
                logout();
            } else {
                setUser(JSON.parse(savedUser));
                setToken(savedToken);
            }
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            const savedExpiresAt = localStorage.getItem("expires_at");
            if (savedExpiresAt) {
                const exp = parseInt(savedExpiresAt, 10) * 1000;
                if (Date.now() >= exp) {
                    logout();
                }
            }
        }, 60 * 1000);

        return () => clearInterval(interval);
    }, []);

    const login = (userData: User, newToken: string, expiresAt: number) => {
        setUser(userData);
        setToken(newToken);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', newToken);
        localStorage.setItem("expires_at", expiresAt.toString());
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        localStorage.removeItem("expires_at");
    };

    return (
        <AuthContext.Provider value={{ user,setUser, token, isAuthenticated: !!user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}