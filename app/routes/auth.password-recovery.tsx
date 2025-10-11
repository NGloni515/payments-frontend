import { Heading, Stack, Text, Box } from '@chakra-ui/react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';

import { passwordRecoverySchema } from '~/auth/auth.schema';
import authService from '~/auth/auth.service';
import Button from '~/shared/components/button';
import Card from '~/shared/components/card';
import FormInput from '~/shared/form/form-input';
import { HttpServiceError } from '~/shared/utils';

import type { Route } from './+types/auth.password-recovery';
import type { JSX } from 'react';
import type { PasswordRecoveryFormData } from '~/auth/auth.interface';

export function meta(_args: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'Recuperar Contraseña - Payments App' },
    { name: 'description', content: 'Recupera el acceso a tu cuenta' },
  ];
}

export default function PasswordRecovery(): JSX.Element {
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PasswordRecoveryFormData>({
    resolver: yupResolver(passwordRecoverySchema),
  });

  const onSubmit = handleSubmit(
    async (data: PasswordRecoveryFormData): Promise<void> => {
      try {
        setError('');
        setSuccess('');
        const response = await authService.passwordRecovery(data);
        setSuccess(
          response.message ||
            'Se han enviado las instrucciones de recuperación a tu email.'
        );
        reset();
      } catch (err) {
        if (err instanceof HttpServiceError) {
          setError(err.message);
        } else {
          setError(
            'Error al procesar la solicitud. Por favor, intenta de nuevo.'
          );
        }
        console.error('Error en recuperación de contraseña:', err);
      }
    }
  );

  return (
    <Card w="full" maxW="md" mx="auto">
      <Stack gap={6}>
        <Box textAlign="center">
          <Heading as="h2" size="lg" mb={2}>
            Recuperar Contraseña
          </Heading>
          <Text color="base.content" fontSize="sm">
            Ingresa tu email para recibir instrucciones de recuperación
          </Text>
        </Box>

        <form
          onSubmit={(e) => {
            void onSubmit(e);
          }}
        >
          <Stack gap={4}>
            {error && (
              <Box
                bg="red.50"
                color="red.600"
                p={3}
                borderRadius="md"
                fontSize="sm"
              >
                {error}
              </Box>
            )}

            {success && (
              <Box
                bg="green.50"
                color="green.600"
                p={3}
                borderRadius="md"
                fontSize="sm"
              >
                {success}
              </Box>
            )}

            <FormInput
              name="email"
              label="Email"
              type="email"
              placeholder="tu@email.com"
              register={register}
              error={errors.email}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              width="full"
              loading={isSubmitting}
            >
              Enviar Instrucciones
            </Button>
          </Stack>
        </form>

        <Box textAlign="center">
          <Text fontSize="sm" color="base.content">
            ¿Recordaste tu contraseña?{' '}
            <Link to="/auth/signin">
              <Text
                as="span"
                color="primary.500"
                fontWeight="medium"
                _hover={{ textDecoration: 'underline' }}
              >
                Volver a iniciar sesión
              </Text>
            </Link>
          </Text>
        </Box>
      </Stack>
    </Card>
  );
}
