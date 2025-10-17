# Sugerencias para la Gestión de Autenticación - Payments Frontend

## 📋 Análisis del Estado Actual

### ✅ Lo que ya está implementado:

- **Servicio de autenticación básico** (`auth.service.ts`) con métodos para signin, signup, password recovery
- **Interfaces TypeScript** bien definidas para formularios de autenticación
- **Validación con Yup** para formularios de auth
- **Gestión de tokens** en localStorage
- **Estructura de rutas** separada entre públicas y protegidas
- **Layouts diferenciados** para auth y main
- **Manejo de errores** con toasts informativos

### ⚠️ Áreas de mejora identificadas:

- **Falta protección de rutas** - Las rutas protegidas no verifican autenticación
- **No hay gestión de estado global** para el usuario autenticado
- **Falta validación de tokens** expirados
- **No hay refresh token** implementado
- **Falta middleware de autenticación** en el layout principal

---

## 🚀 Sugerencias de Implementación

### 1. **Context de Autenticación Global**

Crear un contexto React para manejar el estado de autenticación:

```typescript
// app/auth/auth.context.tsx
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (data: SignInFormData) => Promise<void>;
  signUp: (data: SignUpFormData) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}
```

**Beneficios:**

- Estado global accesible desde cualquier componente
- Evita prop drilling
- Centraliza la lógica de autenticación

### 2. **Hook de Autenticación Personalizado**

```typescript
// app/auth/useAuth.ts
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

### 3. **Protección de Rutas**

#### Opción A: HOC (Higher Order Component)

```typescript
// app/auth/ProtectedRoute.tsx
export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate(PATHS.AUTH.SIGNIN);
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return null;

  return <>{children}</>;
};
```

#### Opción B: Loader en React Router v7

```typescript
// app/routes/dashboard.tsx
export async function loader({ request }: Route.LoaderArgs) {
  const token = getTokenFromRequest(request);
  if (!token || !isValidToken(token)) {
    throw redirect(PATHS.AUTH.SIGNIN);
  }
  return null;
}
```

### 4. **Middleware de Autenticación en MainLayout**

```typescript
// app/routes/main.layout.tsx
export default function MainLayout() {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <Navigate to={PATHS.AUTH.SIGNIN} replace />;
  }

  // Resto del layout...
}
```

### 5. **Gestión Avanzada de Tokens**

#### Refresh Token Implementation

```typescript
// app/auth/auth.service.ts
interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
  expiresIn: number;
}

export const authService = {
  // ... métodos existentes

  async refreshToken(): Promise<AuthResponse> {
    const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    if (!refreshToken) throw new Error('No refresh token available');

    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ refreshToken }),
    });

    const result = await handleResponse<AuthResponse>('refreshToken', response);

    // Guardar nuevos tokens
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, result.accessToken);
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, result.refreshToken);

    return result;
  },

  isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  },
};
```

### 6. **Interceptor HTTP Automático**

```typescript
// app/shared/utils/http.util.ts
export async function authenticatedFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = authService.getToken();

  if (token && authService.isTokenExpired(token)) {
    try {
      await authService.refreshToken();
    } catch {
      authService.logout();
      window.location.href = PATHS.AUTH.SIGNIN;
      throw new Error('Session expired');
    }
  }

  const headers = {
    ...options.headers,
    ...getHeaders(true), // includeAuth = true
  };

  return fetch(url, { ...options, headers });
}
```

### 7. **Gestión de Roles y Permisos**

```typescript
// app/auth/permissions.ts
export const hasPermission = (user: User, permission: string): boolean => {
  // Implementar lógica de permisos basada en roles
  return user.role === ROLES.ADMIN || user.permissions?.includes(permission);
};

// app/auth/usePermissions.ts
export const usePermissions = () => {
  const { user } = useAuth();

  return {
    canAccess: (permission: string) => hasPermission(user!, permission),
    isAdmin: () => user?.role === ROLES.ADMIN,
    isUser: () => user?.role === ROLES.USER,
  };
};
```

### 8. **Persistencia de Sesión Mejorada**

```typescript
// app/auth/auth.service.ts
export const authService = {
  // ... métodos existentes

  async initializeAuth(): Promise<User | null> {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);

    if (!token) return null;

    if (this.isTokenExpired(token)) {
      try {
        const refreshed = await this.refreshToken();
        return refreshed.user;
      } catch {
        this.logout();
        return null;
      }
    }

    // Validar token con el servidor
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify`, {
        headers: getHeaders(true),
      });

      if (response.ok) {
        const { user } = await response.json();
        return user;
      }
    } catch {
      this.logout();
    }

    return null;
  },
};
```

### 9. **Manejo de Errores de Autenticación**

```typescript
// app/auth/auth.errors.ts
export class AuthenticationError extends Error {
  constructor(
    message: string,
    public code: 'INVALID_CREDENTIALS' | 'TOKEN_EXPIRED' | 'ACCOUNT_LOCKED',
    public statusCode: number = 401
  ) {
    super(message);
    this.name = 'AuthenticationError';
  }
}

// En el servicio
export const authService = {
  async signIn(data: SignInFormData): Promise<AuthResponse> {
    try {
      // ... implementación existente
    } catch (error: any) {
      if (error.status === 401) {
        throw new AuthenticationError(
          'Credenciales inválidas',
          'INVALID_CREDENTIALS',
          401
        );
      }
      throw error;
    }
  },
};
```

### 10. **Configuración de Seguridad**

```typescript
// app/auth/security.config.ts
export const SECURITY_CONFIG = {
  TOKEN_EXPIRY_BUFFER: 5 * 60 * 1000, // 5 minutos antes de expirar
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60 * 1000, // 15 minutos
  SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutos de inactividad
} as const;

// Auto-logout por inactividad
export const useInactivityTimeout = () => {
  const { logout } = useAuth();

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const resetTimeout = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        logout();
      }, SECURITY_CONFIG.SESSION_TIMEOUT);
    };

    // Reset timeout on user activity
    ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(
      (event) => document.addEventListener(event, resetTimeout)
    );

    resetTimeout();

    return () => {
      clearTimeout(timeoutId);
      ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(
        (event) => document.removeEventListener(event, resetTimeout)
      );
    };
  }, [logout]);
};
```

---

## 📁 Estructura de Archivos Sugerida

```
app/
├── auth/
│   ├── auth.context.tsx          # Context global de autenticación
│   ├── auth.interface.ts         # ✅ Ya existe
│   ├── auth.service.ts           # ✅ Ya existe (mejorar)
│   ├── auth.schema.ts            # ✅ Ya existe
│   ├── auth.errors.ts            # Nuevo: Manejo de errores
│   ├── permissions.ts            # Nuevo: Lógica de permisos
│   ├── security.config.ts        # Nuevo: Configuración de seguridad
│   ├── useAuth.ts               # Nuevo: Hook personalizado
│   ├── usePermissions.ts        # Nuevo: Hook de permisos
│   ├── useInactivityTimeout.ts  # Nuevo: Auto-logout
│   └── ProtectedRoute.tsx       # Nuevo: Componente de protección
├── shared/
│   └── utils/
│       └── http.util.ts         # ✅ Ya existe (mejorar)
```

---

## 🎯 Plan de Implementación Recomendado

### Fase 1: Fundación (Semana 1)

1. ✅ Crear `AuthContext` y `useAuth` hook
2. ✅ Implementar `ProtectedRoute` component
3. ✅ Actualizar `MainLayout` con verificación de auth

### Fase 2: Seguridad (Semana 2)

1. ✅ Implementar refresh tokens
2. ✅ Agregar interceptor HTTP automático
3. ✅ Validación de tokens expirados

### Fase 3: Funcionalidades Avanzadas (Semana 3)

1. ✅ Sistema de permisos y roles
2. ✅ Auto-logout por inactividad
3. ✅ Manejo avanzado de errores

### Fase 4: Optimización (Semana 4)

1. ✅ Persistencia de sesión mejorada
2. ✅ Configuración de seguridad
3. ✅ Testing y documentación

---

## 🔧 Consideraciones Técnicas

### React Router v7

- Usar `loader` functions para protección server-side
- Implementar `ErrorBoundary` para manejo de errores de auth
- Considerar `meta` functions para SEO en rutas protegidas

### Performance

- Lazy loading de componentes de auth
- Memoización de context values
- Debounce en validaciones de formulario

### Testing

- Unit tests para `authService`
- Integration tests para flujos de autenticación
- E2E tests para casos de uso críticos

### Accesibilidad

- Manejo de focus después de login/logout
- Mensajes de error accesibles
- Navegación por teclado en formularios

---

## 📚 Recursos Adicionales

- [React Router v7 Authentication Guide](https://reactrouter.com/en/main/guides/auth)
- [JWT Best Practices](https://auth0.com/blog/a-look-at-the-latest-draft-for-jwt-bcp/)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

---

_Este documento debe ser actualizado conforme se implementen las mejoras y se identifiquen nuevas necesidades del proyecto._
