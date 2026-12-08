
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import API from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [token, setToken] = useState(
    () => sessionStorage.getItem('station360_token')
  );

  const [loading, setLoading] = useState(true);

  const logout = () => {
    sessionStorage.removeItem('station360_token');
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    const restoreSession = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await API.get('/auth/profile', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setUser(response.data.data);
      } catch (error) {
        logout();
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const register = async (userData) => {
    const response = await API.post('/auth/register', userData);

    const { token: newToken, user: newUser } = response.data;

    sessionStorage.setItem('station360_token', newToken);
    setToken(newToken);
    setUser(newUser);

    return newUser;
  };

  const login = async (credentials) => {
    const response = await API.post('/auth/login', credentials);

    const { token: newToken, user: loggedInUser } = response.data;

    sessionStorage.setItem('station360_token', newToken);
    setToken(newToken);
    setUser(loggedInUser);

    return loggedInUser;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        register,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
};
