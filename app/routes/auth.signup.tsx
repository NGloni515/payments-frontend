import { Heading, Stack, Text, Box } from '@chakra-ui/react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router';

import { useAuth } from '~/auth/auth.context';
import { signUpSchema } from '~/auth/auth.schema';
import Button from '~/shared/components/ui/button';
import Card from '~/shared/components/ui/card';
import { toaster } from '~/shared/components/ui/toaster';
import { PATHS } from '~/shared/constants/path';
import FormInput from '~/shared/form/form-input';
import { HttpServiceError } from '~/shared/utils';

import type { Route } from './+types/auth.signup';
import type { JSX } from 'react';
import type { SignUpFormData } from '~/auth/auth.interface';

export function meta(_args: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'Registrarse - Payments App' },
    { name: 'description', content: 'Crea tu cuenta nueva' },
  ];
}

export default function SignUpPage(): JSX.Element {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    resolver: yupResolver(signUpSchema),
  });

  const onSubmit = handleSubmit(async (data: SignUpFormData): Promise<void> => {
    const toastId = 'signup-toast';

    toaster.loading({
      id: toastId,
      title: 'Creando cuenta',
      description: 'Por favor espera un momento...',
    });

    try {
      const isSignedUp = await signUp(data);
      if (isSignedUp) {
        toaster.update(toastId, {
          title: '¡Cuenta creada!',
          description: 'Tu cuenta ha sido creada exitosamente',
          type: 'success',
          duration: 3000,
        });

        void navigate(PATHS.DASHBOARD);
      } else {
        toaster.update(toastId, {
          title: 'Error al crear la cuenta',
          description: 'Por favor, intenta de nuevo.',
          type: 'error',
          duration: 5000,
        });
      }
    } catch (err) {
      if (err instanceof HttpServiceError) {
        console.error('Error en registro:', err);
      }

      toaster.update(toastId, {
        title: 'Error al crear la cuenta',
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
            Crear Cuenta
          </Heading>
          <Text color="base.content" fontSize="sm">
            Regístrate para comenzar a usar la plataforma
          </Text>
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

            <Button
              type="submit"
              variant="primary"
              size="lg"
              width="full"
              loading={isSubmitting}
            >
              Crear Cuenta
            </Button>
          </Stack>
        </form>

        <Box textAlign="center">
          <Text fontSize="sm" color="base.content">
            ¿Ya tienes una cuenta?{' '}
            <Link to="/auth/signin">
              <Text
                as="span"
                color="primary.500"
                fontWeight="medium"
                _hover={{ textDecoration: 'underline' }}
              >
                Inicia sesión
              </Text>
            </Link>
          </Text>
        </Box>
      </Stack>
    </Card>
  );
}
