import { Box, Heading } from '@chakra-ui/react';

import type { Route } from './+types/web-hook';
import type { JSX } from 'react';

export function meta(_args: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'Web Hook - Payments App' },
    { name: 'description', content: 'Web Hook de Payments App' },
  ];
}

export default function WebHookPage(): JSX.Element {
  return (
    <Box textAlign="center">
      <Heading as="h1" size="6xl" color="primary.500">
        Payments Web Hook
      </Heading>
    </Box>
  );
}
