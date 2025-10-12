import { getApiBaseUrl, getHeaders, handleResponse } from '~/shared/utils';
import { STORAGE_KEYS } from '~/shared/utils/storage.util';

import type {
  SignInFormData,
  SignUpFormData,
  PasswordRecoveryFormData,
} from './auth.interface';

const API_BASE_URL = getApiBaseUrl();

interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
  };
}

interface MessageResponse {
  message: string;
}

export const authService = {
  async signIn(data: SignInFormData): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/local/signin`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });

    const result = await handleResponse<AuthResponse>('signIn', response);

    if (result.token) {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, result.token);
    }

    return result;
  },

  async signUp(data: SignUpFormData): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/local/signup`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });

    const result = await handleResponse<AuthResponse>('signUp', response);

    if (result.token) {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, result.token);
    }

    return result;
  },

  async passwordRecovery(
    data: PasswordRecoveryFormData
  ): Promise<MessageResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/password-recovery`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });

    return handleResponse<MessageResponse>('passwordRecovery', response);
  },

  logout(): void {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  getToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },
};

export default authService;
