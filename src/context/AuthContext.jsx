import { createContext, useContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useLocalStorage(STORAGE_KEYS.USER, null);
    const [loading, setLoading] = useState(false);

    const login = (email, password) => {
        setLoading(true);
        // Mock login - in real app, call API
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email && password) {
                    const userData = {
                        id: 1,
                        email,
                        name: email.split('@')[0],
                    };
                    setUser(userData);
                    setLoading(false);
                    resolve(userData);
                } else {
                    setLoading(false);
                    reject(new Error('Invalid credentials'));
                }
            }, 500);
        });
    };

    const logout = () => {
        setUser(null);
    };

    const isAuthenticated = !!user;

    const value = {
        user,
        loading,
        isAuthenticated,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
};
