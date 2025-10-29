import React from 'react';

export const AuthContext = React.createContext();

export const AuthProvider = ({ children }) => {
    // Try to hydrate user from localStorage for dev convenience
    const [user, setUser] = React.useState(() => {
        try {
            const stored = localStorage.getItem('fms_user');
            return stored ? JSON.parse(stored) : null;
        } catch (e) {
            return null;
        }
    });

    const login = (userData) => {
        setUser(userData);
        try { localStorage.setItem('fms_user', JSON.stringify(userData)); } catch (e) {}
    };

    const logout = () => {
        setUser(null);
        try { localStorage.removeItem('fms_user'); } catch (e) {}
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => React.useContext(AuthContext);