import { Box, Heading } from '@chakra-ui/react';

import type { JSX } from 'react';

export default function Dashboard(): JSX.Element {
  return (
    <Box textAlign="center">
      <Heading as="h1" size="6xl" color="primary.500">
        Payments Dashboard
      </Heading>
    </Box>
  );
}
