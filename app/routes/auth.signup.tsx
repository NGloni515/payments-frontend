import { Heading, Stack, Text, Box } from '@chakra-ui/react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router';

import { signUpSchema } from '~/auth/auth.schema';
import authService from '~/auth/auth.service';
import Button from '~/shared/components/button';
import Card from '~/shared/components/card';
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

export default function SignUp(): JSX.Element {
  const navigate = useNavigate();
  const [error, setError] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    resolver: yupResolver(signUpSchema),
  });

  const onSubmit = handleSubmit(async (data: SignUpFormData): Promise<void> => {
    try {
      setError('');
      const response = await authService.signUp(data);
      console.log('Registro exitoso:', response);
      // Redirigir al home después del registro exitoso
      await Promise.resolve(navigate('/'));
    } catch (err) {
      if (err instanceof HttpServiceError) {
        setError(err.message);
      } else {
        setError('Error al crear la cuenta. Por favor, intenta de nuevo.');
      }
      console.error('Error en registro:', err);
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
