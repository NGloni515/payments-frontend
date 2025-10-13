'use client';
import { Box, IconButton, HStack } from '@chakra-ui/react';

import { ICONS } from '~/shared/constants/icons';

import MenuIcon from './MenuIcon';
import { useSidenav } from '../sidenav/sidenav-context';

import type { JSX } from 'react';

export const AppBar = (): JSX.Element => {
  const { onOpen } = useSidenav();

  return (
    <Box
      as="header"
      px={{ base: '16px', md: '24px' }}
      py="16px"
      w="100%"
      h="90px"
      bg="brandBase.100"
      borderBottom="1px solid"
      borderColor="brandBase.300"
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      position="sticky"
      top="0"
      zIndex="100"
      boxShadow="0 2px 12px rgba(0, 0, 0, 0.2)"
      backdropFilter="blur(8px)"
    >
      {/* Controles modernos */}
      <HStack
        gap={4}
        align="center"
        justifyContent={{ base: 'flex-end' }}
        flex={{ base: 1, md: 'auto' }}
      >
        {/* Botón hamburguesa moderno */}
        <IconButton
          aria-label="Abrir menú"
          display={{ base: 'flex', md: 'none' }}
          onClick={onOpen}
          variant="ghost"
          size="md"
          color="brandBase.content"
          borderRadius="lg"
          h="40px"
          w="40px"
          transition="all 0.2s"
          _hover={{
            bg: 'brandAccent.500',
            color: 'brandAccent.content',
            transform: 'scale(1.05)',
          }}
          _active={{
            bg: 'brandSecondary.500',
            transform: 'scale(0.95)',
          }}
        >
          <ICONS.MENU />
        </IconButton>

        <MenuIcon />
      </HStack>
    </Box>
  );
};
