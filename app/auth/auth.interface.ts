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

export interface User {
  id: string;
  email: string;
  name: string;
  role: ROLES;
}
