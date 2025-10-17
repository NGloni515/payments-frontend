import type { ROLES } from '~/shared/constants/role';

export interface SignInFormData {
  email: string;
  password: string;
}
export interface SignUpFormData {
  email: string;
  password: string;
}

export interface PasswordRecoveryFormData {
  email: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: User;
}

export interface User {
  id: string;
  email: string;
  phone?: string | null;
  firstname: string;
  lastname: string;
  stripeCustomerId?: string;
  onboardingStatus: ONBOARDING_STATUS;
  status: STATUS;
  role?: ROLES;
}

export enum ONBOARDING_STATUS {
  APPROVED = 'APPROVED',
  PENDING = 'PENDING',
}

export enum STATUS {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}
