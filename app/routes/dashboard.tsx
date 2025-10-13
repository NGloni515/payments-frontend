import { Box, Heading } from '@chakra-ui/react';

import type { Route } from './+types/dashboard';
import type { JSX } from 'react';

export function meta(_args: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'Dashboard - Payments App' },
    { name: 'description', content: 'Dashboard de Payments App' },
  ];
}

export default function DashboardPage(): JSX.Element {
  return (
    <Box textAlign="center">
      <Heading as="h1" size="6xl" color="primary.500">
        Payments Dashboard
      </Heading>
    </Box>
  );
}
