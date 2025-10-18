import {
  createContext,
  useContext,
  useEffect,
  useState,
  type JSX,
} from 'react';
import { useNavigate } from 'react-router';

import { PATHS } from '~/shared/constants/path';

import { authService } from './auth.service';

import type { SignInFormData, SignUpFormData, User } from './auth.interface';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (data: SignInFormData) => Promise<boolean>;
  signUp: (data: SignUpFormData) => Promise<boolean>;
  logout: () => void;
  refreshToken: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps): JSX.Element {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const isAuthenticated = !!user;

  useEffect(() => {
    void initializeAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initializeAuth = async (): Promise<void> => {
    try {
      setIsLoading(true);

      const accessToken = authService.getAccessToken();
      const refreshToken = authService.getRefreshToken();

      if (!accessToken || !refreshToken) {
        setIsLoading(false);
        logout();
        return;
      }

      const userData = await authService.getProfile();

      if (userData) {
        setUser(userData);
      }
    } catch (error) {
      console.error('Error inicializando autenticación:', error);
      authService.logout();
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (data: SignInFormData): Promise<boolean> => {
    try {
      setIsLoading(true);
      const userData = await authService.signIn(data);
      if (userData) {
        setUser(userData.user);

        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Error en signIn:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (data: SignUpFormData): Promise<boolean> => {
    try {
      setIsLoading(true);
      const userData = await authService.signUp(data);
      if (userData) {
        setUser(userData.user);

        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Error en signUp:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    authService.logout();
    setUser(null);

    void navigate(PATHS.AUTH.SIGNIN);
  };

  const refreshToken = async (): Promise<boolean> => {
    try {
      const userData = await authService.refreshToken();
      if (userData) {
        setUser(userData.user);
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Error refrescando token:', error);
      logout();
      return false;
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    signIn,
    signUp,
    logout,
    refreshToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
