import {
  createContext,
  type JSX,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

interface State {
  isLoading: boolean;
}

type Action = { type: 'SET_LOADING'; payload: boolean };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

interface AuthContextType {
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  passwordRecovery: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const initialState: State = {
  isLoading: false,
};

export const AuthContextProvider = ({
  children,
}: {
  children: ReactNode;
}): JSX.Element => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const signIn = useCallback(async (email: string, password: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    console.log('Sign in data:', email, password);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    dispatch({ type: 'SET_LOADING', payload: false });
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    console.log('Sign up data:', email, password);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    dispatch({ type: 'SET_LOADING', payload: false });
  }, []);

  const passwordRecovery = useCallback(async (email: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    console.log('Password recovery data:', email);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    dispatch({ type: 'SET_LOADING', payload: false });
  }, []);

  const value = useMemo(
    () => ({
      isLoading: state.isLoading,
      signIn,
      signUp,
      passwordRecovery,
    }),
    [state.isLoading, signIn, signUp, passwordRecovery]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
