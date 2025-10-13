import {
  type RouteConfig,
  index,
  route,
  layout,
} from '@react-router/dev/routes';

import { PATHS } from './shared/constants/path';

export default [
  index('routes/home.tsx'),
  layout('routes/auth.layout.tsx', [
    route(PATHS.AUTH.SIGNIN, 'routes/auth.signin.tsx'),
    route(PATHS.AUTH.SIGNUP, 'routes/auth.signup.tsx'),
    route(PATHS.AUTH.PASSWORD_RECOVERY, 'routes/auth.password-recovery.tsx'),
  ]),
  layout('routes/main.layout.tsx', [
    route(PATHS.DASHBOARD, 'routes/dashboard.tsx'),
    route(PATHS.CLIENTES, 'routes/clients.tsx'),
    route(PATHS.PAGOS, 'routes/payments.tsx'),
    route(PATHS.API_KEYS, 'routes/api-keys.tsx'),
    route(PATHS.WEB_BOOK, 'routes/web-book.tsx'),
  ]),
] satisfies RouteConfig;
