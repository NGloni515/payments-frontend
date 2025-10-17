'use client';
import {
  Avatar,
  Box,
  Heading,
  IconButton,
  Menu,
  Portal,
  Text,
  Icon,
  HStack,
  Badge,
} from '@chakra-ui/react';

import { useAuth } from '~/auth/auth.context';
import { ICONS } from '~/shared/constants/icons';

import { getTopBarItems } from './MenuIconItem';

import type { JSX } from 'react';
import type { IconType } from 'react-icons';

export interface MenuItemProps {
  icon: IconType;
  label: string;
  to: string;
}

export default function MenuIcon(): JSX.Element {
  const { user, logout } = useAuth();
  const menuItems = getTopBarItems(user!);

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <IconButton
          bg="brandAccent.500"
          h="50px"
          w="50px"
          aria-label="user-pic"
          rounded="full"
          color="brandAccent.content"
          transition="all 0.2s"
          _hover={{
            bg: 'brandPrimary.500',
            transform: 'scale(1.05)',
            boxShadow: `0 4px 12px rgba(20, 184, 166, 0.4)`,
          }}
          _active={{
            bg: 'brandSecondary.500',
            transform: 'scale(0.95)',
          }}
          border="2px solid"
          borderColor="brandBase.300"
        >
          <ICONS.USER size="30px" />
        </IconButton>
      </Menu.Trigger>

      <Portal>
        <Menu.Positioner>
          <Menu.Content
            minWidth="260px"
            bg="brandBase.100"
            borderColor="brandBase.300"
            borderRadius="xl"
            boxShadow="0 20px 40px rgba(0, 0, 0, 0.1)"
            py={2}
            border="1px solid"
          >
            {/* Header del usuario - Diseño moderno */}
            <Box p={4}>
              <HStack gap={3}>
                <Avatar.Root
                  bg="brandAccent.500"
                  h="44px"
                  w="44px"
                  rounded="full"
                  color="brandAccent.content"
                  border="2px solid"
                  borderColor="brandBase.300"
                >
                  <Avatar.Fallback>
                    <ICONS.USER size="24px" />
                  </Avatar.Fallback>
                </Avatar.Root>
                <Box flex={1} mr={4}>
                  <Heading
                    fontSize="md"
                    fontWeight="semibold"
                    color="brandBase.content"
                  >
                    {user?.firstname + ' ' + user?.lastname || 'Usuario'}
                  </Heading>
                  <Text fontSize="sm" color="brandSecondary.500">
                    {user?.email || 'usuario@example.com'}
                  </Text>
                </Box>
                <Badge
                  bg="brandSuccess.500"
                  color="brandSuccess.content"
                  variant="subtle"
                  borderRadius="full"
                  px={4}
                >
                  En línea
                </Badge>
              </HStack>
            </Box>

            <Menu.Separator borderColor="brandBase.300" />

            {/* Menu items modernos */}
            <Menu.ItemGroup>
              {menuItems.map((item, index) => (
                <Menu.Item
                  key={index}
                  value={item.to}
                  onClick={() => {
                    if (item.label === 'Cerrar sesión') {
                      logout();
                    } else {
                      window.location.href = item.to;
                    }
                  }}
                >
                  <Box
                    px={4}
                    py={3}
                    mx={2}
                    borderRadius="lg"
                    transition="all 0.2s"
                    cursor="pointer"
                    _hover={{
                      bg: 'brandBase.200',
                      transform: 'translateX(4px)',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    }}
                    _active={{
                      bg: 'brandBase.200',
                    }}
                  >
                    <HStack gap={3}>
                      <Box
                        p={2}
                        borderRadius="lg"
                        bg="brandBase.200"
                        color="brandBase.content"
                      >
                        <Icon as={item.icon} boxSize={4} />
                      </Box>
                      <Text
                        fontWeight="medium"
                        color="brandBase.content"
                        fontSize="sm"
                      >
                        {item.label}
                      </Text>
                    </HStack>
                  </Box>
                </Menu.Item>
              ))}
            </Menu.ItemGroup>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
