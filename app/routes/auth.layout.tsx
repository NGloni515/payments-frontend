import { Box, Container, Flex, Heading, Stack } from '@chakra-ui/react';
import { Navigate, Outlet } from 'react-router';

import { useAuth } from '~/auth/auth.context';
import { PATHS } from '~/shared/constants/path';

import type { JSX } from 'react';

export default function AuthLayout(): JSX.Element {
  const { user } = useAuth();

  if (user) {
    return <Navigate to={PATHS.DASHBOARD} replace />;
  }

  return (
    <Flex minH="100vh" align="center" justify="center" bg="brandBase.300" p={4}>
      <Container maxW={{ base: 'sm', md: 'md', lg: 'lg' }} w="full">
        <Stack gap={6}>
          <Box textAlign="center">
            <Heading as="h1" size="xl" color="primary.500">
              Payments App
            </Heading>
          </Box>
          <Outlet />
        </Stack>
      </Container>
    </Flex>
  );
}
