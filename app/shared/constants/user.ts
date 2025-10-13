import { ROLES } from './role';

import type { User } from '~/auth/auth.interface';

const USER_LOGGED: User = {
  id: '1',
  name: 'Test User',
  email: 'test@test.com',
  role: ROLES.USER,
};

export default USER_LOGGED;
