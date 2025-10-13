import { Box, Heading } from '@chakra-ui/react';

import type { Route } from './+types/web-book';
import type { JSX } from 'react';

export function meta(_args: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'Web Book - Payments App' },
    { name: 'description', content: 'Web Book de Payments App' },
  ];
}

export default function WebBookPage(): JSX.Element {
  return (
    <Box textAlign="center">
      <Heading as="h1" size="6xl" color="primary.500">
        Payments Web Book
      </Heading>
    </Box>
  );
}
