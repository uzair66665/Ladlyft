import React, {createContext, useContext, useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (token: string, expirationDate: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({children}: {children: React.ReactNode}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('accessToken');
      const expirationDate = await AsyncStorage.getItem('expirationDate');

      if (token && expirationDate) {
        const isTokenValid = new Date(expirationDate) > new Date();
        setIsAuthenticated(isTokenValid);
        if (!isTokenValid) {
          logout();
        }
      }
    };

    checkToken();
  }, []);

  const login = async (token: string, expirationDate: string) => {
    await AsyncStorage.setItem('accessToken', token);
    await AsyncStorage.setItem('expirationDate', expirationDate);
    setIsAuthenticated(true);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('accessToken');
    await AsyncStorage.removeItem('expirationDate');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{isAuthenticated, login, logout}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
