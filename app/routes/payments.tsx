import { Box, Heading } from '@chakra-ui/react';

import type { Route } from './+types/dashboard';
import type { JSX } from 'react';

export function meta(_args: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'Pagos - Payments App' },
    { name: 'description', content: 'Pagos de Payments App' },
  ];
}

export default function PaymentsPage(): JSX.Element {
  return (
    <Box textAlign="center">
      <Heading as="h1" size="6xl" color="primary.500">
        Payments Payments
      </Heading>
    </Box>
  );
}
