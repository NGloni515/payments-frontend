import { Box, Spinner, Text } from '@chakra-ui/react';

import type { JSX } from 'react';

interface PageLoadingProps {
  message?: string;
}

export function PageLoading({
  message = 'Cargando...',
}: PageLoadingProps): JSX.Element {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minH="400px"
      gap={4}
    >
      <Spinner size="xl" color="primary.500" />
      <Text color="brandBase.content" fontSize="md">
        {message}
      </Text>
    </Box>
  );
}

export default PageLoading;
