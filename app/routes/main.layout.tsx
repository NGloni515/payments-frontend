import { Container, Flex, Stack } from '@chakra-ui/react';
import { Outlet } from 'react-router';

import type { JSX } from 'react';

export default function MainLayout(): JSX.Element {
  return (
    <Flex minH="100vh" align="center" justify="center" bg="brandBase.300" p={4}>
      <Container maxW={{ base: 'sm', md: 'md', lg: 'lg' }} w="full">
        <Stack gap={6}>
          <Outlet />
        </Stack>
      </Container>
    </Flex>
  );
}
