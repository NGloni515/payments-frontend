import {
  type RouteConfig,
  index,
  route,
  layout,
} from '@react-router/dev/routes';

import { PATHS } from './shared/path';

export default [
  index('routes/home.tsx'),
  route(PATHS.THEME, 'routes/theme.tsx'),
  layout('routes/auth.layout.tsx', [
    route(PATHS.AUTH.SIGNIN, 'routes/auth.signin.tsx'),
    route(PATHS.AUTH.SIGNUP, 'routes/auth.signup.tsx'),
    route(PATHS.AUTH.PASSWORD_RECOVERY, 'routes/auth.password-recovery.tsx'),
  ]),
] satisfies RouteConfig;
