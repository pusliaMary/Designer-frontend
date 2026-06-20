import { useState, useMemo } from 'react';
import Cookies from 'js-cookie';
import { AuthContext } from './auth-context';

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(() =>
        Boolean(Cookies.get('authToken'))
    );
    const [user, setUser] = useState(null);

    const login = (userData) => {
        setIsLoggedIn(true);
        setUser(userData);
    };

    const logout = () => {
        Cookies.remove('authToken');
        setIsLoggedIn(false);
        setUser(null);
    };

    const value = useMemo(
        () => ({
            isLoggedIn,
            user,
            login,
            logout,
        }),
        [isLoggedIn, user]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};