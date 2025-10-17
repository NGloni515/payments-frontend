import { STORAGE_KEYS } from '~/shared/constants/storage-keys';
import { getApiBaseUrl, getHeaders, handleResponse } from '~/shared/utils';

import {
  type SignInFormData,
  type SignUpFormData,
  type PasswordRecoveryFormData,
  type AuthResponse,
  type User,
  ONBOARDING_STATUS,
  STATUS,
} from './auth.interface';

const API_BASE_URL = getApiBaseUrl();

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

    // const result = await handleResponse<AuthResponse>('signIn', response);
    const result = signInResponse;

    if (result.access_token) {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, result.access_token);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, result.refresh_token);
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

    if (result.access_token) {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, result.access_token);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, result.refresh_token);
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

  async getProfile(): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      headers: getHeaders(true),
    });

    // return await handleResponse<User>('getProfile', response);
    return userProfileResponse;
  },

  async refreshToken(): Promise<AuthResponse> {
    const refreshTokenValue = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);

    if (!refreshTokenValue) {
      throw new Error('No refresh token available');
    }

    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ refreshToken: refreshTokenValue }),
    });

    const result = await handleResponse<AuthResponse>('refreshToken', response);

    if (result.access_token) {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, result.access_token);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, result.refresh_token);
    }

    return result;
  },

  logout(): void {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  },

  isAuthenticated(): boolean {
    return (
      !!localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) &&
      !!localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)
    );
  },

  getAccessToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  },

  getRefreshToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  },
};

export default authService;

const signInResponse: AuthResponse = {
  access_token:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI3OGQ3OTBhZS05NWYyLTQ5MWItYjMzNS1hZWMzZjYyYzhmNWQiLCJlbWFpbCI6ImpvbmF0aGFuQGNheWVuYXRlY2guY29tIiwiZmlyc3RuYW1lIjoiQXJhdWpvIiwibGFzdG5hbWUiOiJKb25hdGhhbiIsInN0cmlwZUN1c3RvbWVySWQiOiJjdXNfU3N2UVZ0QksweG9sNFUiLCJvbmJvYXJkaW5nU3RhdHVzIjoiQVBQUk9WRUQiLCJzdGF0dXMiOiJBQ1RJVkUiLCJpYXQiOjE3NjAxMjU3OTcsImV4cCI6MTc2MDIxMjE5NywiYXVkIjoiZXJsaS11c2VycyIsImlzcyI6ImVybGktYmFja2VuZCJ9.Ruuoraeujk0liwvsj6dshKOWGgTOzXFpNcKLVM-tDwI',
  refresh_token:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI3OGQ3OTBhZS05NWYyLTQ5MWItYjMzNS1hZWMzZjYyYzhmNWQiLCJlbWFpbCI6ImpvbmF0aGFuQGNheWVuYXRlY2guY29tIiwiZmlyc3RuYW1lIjoiQXJhdWpvIiwibGFzdG5hbWUiOiJKb25hdGhhbiIsInN0cmlwZUN1c3RvbWVySWQiOiJjdXNfU3N2UVZ0QksweG9sNFUiLCJvbmJvYXJkaW5nU3RhdHVzIjoiQVBQUk9WRUQiLCJzdGF0dXMiOiJBQ1RJVkUiLCJpYXQiOjE3NjAxMjU3OTcsImV4cCI6MTc2MDczMDU5NywiYXVkIjoiZXJsaS11c2VycyIsImlzcyI6ImVybGktYmFja2VuZCJ9.8Imn_3Q4dL7hnhRNdnzwaYIiUizcXKg0hy4J2B2z14A',
  user: {
    id: '78d790ae-95f2-491b-b335-aec3f62c8f5d',
    email: 'jonathan@cayenatech.com',
    firstname: 'Araujo',
    lastname: 'Jonathan',
    stripeCustomerId: 'cus_SsvQVtBK0xol4U',
    onboardingStatus: ONBOARDING_STATUS.APPROVED,
    status: STATUS.ACTIVE,
  },
};

const userProfileResponse: User = {
  id: '78d790ae-95f2-491b-b335-aec3f62c8f5d',
  firstname: 'Araujo',
  lastname: 'Jonathan',
  email: 'jonathan@cayenatech.com',
  phone: null,
  status: STATUS.ACTIVE,
  onboardingStatus: ONBOARDING_STATUS.APPROVED,
};
