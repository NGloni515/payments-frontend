import { Box, Heading } from '@chakra-ui/react';

import type { Route } from './+types/api-keys';
import type { JSX } from 'react';

export function meta(_args: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'API Keys - Payments App' },
    { name: 'description', content: 'API Keys de Payments App' },
  ];
}

export default function ApiKeysPage(): JSX.Element {
  return (
    <Box textAlign="center">
      <Heading as="h1" size="6xl" color="primary.500">
        Payments API Keys
      </Heading>
    </Box>
  );
}
