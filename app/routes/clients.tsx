import { Box, Heading } from '@chakra-ui/react';

import type { Route } from './+types/clients';
import type { JSX } from 'react';

export function meta(_args: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'Clientes - Payments App' },
    { name: 'description', content: 'Clientes de Payments App' },
  ];
}

export default function ClientsPage(): JSX.Element {
  return (
    <Box textAlign="center">
      <Heading as="h1" size="6xl" color="primary.500">
        Clients Page
      </Heading>
    </Box>
  );
}
