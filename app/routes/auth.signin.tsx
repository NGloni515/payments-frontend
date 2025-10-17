import { Heading, Stack, Text, Box } from '@chakra-ui/react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router';

import { useAuth } from '~/auth/auth.context';
import { signInSchema } from '~/auth/auth.schema';
import Button from '~/shared/components/ui/button';
import Card from '~/shared/components/ui/card';
import { toaster } from '~/shared/components/ui/toaster';
import { PATHS } from '~/shared/constants/path';
import FormInput from '~/shared/form/form-input';
import { HttpServiceError } from '~/shared/utils';

import type { Route } from './+types/auth.signin';
import type { JSX } from 'react';
import type { SignInFormData } from '~/auth/auth.interface';

export function meta(_args: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'Iniciar Sesión - Payments App' },
    { name: 'description', content: 'Inicia sesión en tu cuenta' },
  ];
}

export default function SignInPage(): JSX.Element {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: yupResolver(signInSchema),
  });

  const onSubmit = handleSubmit(async (data: SignInFormData): Promise<void> => {
    const toastId = 'signin-toast';

    toaster.loading({
      id: toastId,
      title: 'Iniciando sesión',
      description: 'Por favor espera un momento...',
    });

    try {
      const isSignedIn = await signIn(data);
      if (isSignedIn) {
        toaster.update(toastId, {
          title: '¡Bienvenido!',
          description: 'Has iniciado sesión exitosamente',
          type: 'success',
          duration: 3000,
        });

        void navigate(PATHS.DASHBOARD);
      } else {
        toaster.update(toastId, {
          title: 'Error al iniciar sesión',
          description: 'Por favor, intenta de nuevo.',
          type: 'error',
          duration: 5000,
        });
      }
    } catch (err) {
      if (err instanceof HttpServiceError) {
        console.error('Error en inicio de sesión:', err);
      }

      toaster.update(toastId, {
        title: 'Error al iniciar sesión',
        description: 'Por favor, intenta de nuevo.',
        type: 'error',
        duration: 5000,
      });
    }
  });

  return (
    <Card w="full" maxW="md" mx="auto">
      <Stack gap={6}>
        <Box textAlign="center">
          <Heading as="h2" size="lg" mb={2}>
            Iniciar Sesión
          </Heading>
          <Text fontSize="sm">Ingresa tus credenciales para acceder</Text>
        </Box>

        <form
          onSubmit={(e) => {
            void onSubmit(e);
          }}
        >
          <Stack gap={4}>
            <FormInput
              name="email"
              label="Email"
              type="email"
              placeholder="tu@email.com"
              register={register}
              error={errors.email}
            />

            <FormInput
              name="password"
              label="Contraseña"
              type="password"
              placeholder="••••••••"
              register={register}
              error={errors.password}
            />

            <Box textAlign="right">
              <Link to="/auth/password-recovery">
                <Text
                  as="span"
                  color="primary.500"
                  fontSize="sm"
                  _hover={{ textDecoration: 'underline' }}
                >
                  ¿Olvidaste tu contraseña?
                </Text>
              </Link>
            </Box>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              width="full"
              loading={isSubmitting}
            >
              Iniciar Sesión
            </Button>
          </Stack>
        </form>

        <Box textAlign="center">
          <Text fontSize="sm" color="base.content">
            ¿No tienes una cuenta?{' '}
            <Link to="/auth/signup">
              <Text
                as="span"
                color="primary.500"
                fontWeight="medium"
                _hover={{ textDecoration: 'underline' }}
              >
                Regístrate
              </Text>
            </Link>
          </Text>
        </Box>
      </Stack>
    </Card>
  );
}
