'use client';
import {
  Box,
  Flex,
  Icon,
  IconButton,
  Text,
  Drawer,
  Portal,
  CloseButton,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router';

import { useAuth } from '~/auth/auth.context';
import { ICONS } from '~/shared/constants/icons';

import { useSidenav } from './sidenav/sidenav-context';
import SidenavItems from './sidenav/sidenav-items';
import { PATHS } from '../constants/path';
import { getNavItems } from './sidenav/SideNavItems';
import { ROLES } from '../constants/role';

export default function SidenavBar({
  isCollapsed,
  onToggleCollapse,
}: {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}): React.ReactNode {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { open, onClose } = useSidenav();

  return (
    <>
      {/* DESKTOP / VISTA FIJA */}
      <Flex
        direction="column"
        pos="sticky"
        top="0"
        h="100vh"
        w={{ base: 0, md: isCollapsed ? '100px' : '280px' }}
        bg="brandBase.100"
        borderRight="1px solid"
        borderColor="brandBase.300"
        boxShadow="0 4px 20px rgba(0, 0, 0, 0.1)"
        overflow="hidden"
        transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        zIndex={10}
      >
        {/* Header con gradiente moderno */}
        <Box
          bgGradient="linear(135deg, brandPrimary.500 0%, brandAccent.500 100%)"
          position="relative"
          _after={{
            content: '""',
            position: 'absolute',
            bottom: '0',
            left: '0',
            right: '0',
            height: '1px',
            bg: 'whiteAlpha.400',
          }}
          h={'90px'}
        >
          <Flex
            align="center"
            justify="space-between"
            p="6"
            h="90px"
            position="relative"
            mr={isCollapsed ? '4' : 'auto'}
          >
            {/* Logo con efecto hover */}
            <Flex
              align="center"
              cursor="pointer"
              onClick={() => window.location.assign('/dashboard')}
              transition="all 0.2s"
              _hover={{
                transform: 'scale(1.05)',
              }}
              display={{ md: isCollapsed ? 'none' : 'flex' }}
            >
              <Box
                p="2"
                bg="whiteAlpha.400"
                borderRadius="xl"
                backdropFilter="blur(10px)"
                border="1px solid"
                borderColor="whiteAlpha.300"
              >
                <Icon boxSize="8" color="brandPrimary.500">
                  <ICONS.APP_LOGO />
                </Icon>
              </Box>
              {!isCollapsed && (
                <Text
                  ml="2"
                  fontSize="md"
                  fontWeight="bold"
                  color="brandPrimary.500"
                  letterSpacing="wide"
                  textShadow="0 2px 4px rgba(0,0,0,0.2)"
                >
                  Payments App
                </Text>
              )}
            </Flex>

            {/* Botón de colapsar con mejor diseño */}
            <IconButton
              aria-label="Colapsar sidebar"
              size="md"
              variant="ghost"
              color="brandPrimary.500"
              onClick={onToggleCollapse}
              borderRadius="lg"
              bg="brandBase.200"
              backdropFilter="blur(10px)"
              border="1px solid"
              borderColor="brandBase.300"
              _hover={{
                bg: 'brandBase.200',
                transform: 'scale(1.1)',
              }}
              transition="all 0.2s"
            >
              {isCollapsed ? <ICONS.EXPAND /> : <ICONS.COLLAPSE />}
            </IconButton>
          </Flex>
        </Box>

        {/* Lista scrollable con mejor diseño */}
        <Box
          flex="1"
          overflowY="auto"
          overflowX="hidden"
          px={isCollapsed ? 0 : 2}
          py="4"
          css={{
            '&::-webkit-scrollbar': {
              width: '6px',
            },
            '&::-webkit-scrollbar-track': {
              background: 'transparent',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#3B82F6',
              borderRadius: '3px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              background: '#3B82F6',
            },
          }}
        >
          <SidenavItems
            navItems={getNavItems(user?.role ?? ROLES.USER)}
            isCollapsed={isCollapsed}
          />
        </Box>

        {/* Footer con gradiente sutil */}
        {!isCollapsed && (
          <Box
            h="60px"
            bgGradient="linear(to-t, brandBase.200 0%, transparent 100%)"
            borderTop="1px solid"
            borderColor="brandBase.300"
            display="flex"
            alignItems="center"
            justifyContent="center"
            px="4"
          >
            <Text fontSize="xs" color="brandBase.content" textAlign="center">
              © 2025 Payments App
            </Text>
          </Box>
        )}
      </Flex>

      {/* DRAWER para móvil con mejor diseño */}
      <Drawer.Root
        open={open}
        placement="start"
        onOpenChange={(e) => e.open === false && onClose()}
        size="xs"
      >
        <Portal>
          <Drawer.Backdrop backdropFilter="blur(4px)" />
          <Drawer.Positioner>
            <Drawer.Content
              borderRadius="0 20px 20px 0"
              shadow="2xl"
              bg="brandBase.100"
            >
              <Drawer.CloseTrigger asChild position="absolute" mt="6" mr="4">
                <CloseButton
                  size="lg"
                  borderRadius="full"
                  _hover={{
                    bg: 'brandBase.200',
                    transform: 'scale(1.1)',
                  }}
                  transition="all 0.2s"
                />
              </Drawer.CloseTrigger>
              <Drawer.Body p="0">
                {/* Header dentro del drawer con gradiente */}
                <Box
                  bgGradient="linear(135deg, brandPrimary.500 0%, brandAccent.500 100%)"
                  position="relative"
                  _after={{
                    content: '""',
                    position: 'absolute',
                    bottom: '0',
                    left: '0',
                    right: '0',
                    height: '1px',
                    bg: 'whiteAlpha.200',
                  }}
                >
                  <Flex
                    align="center"
                    justify="space-between"
                    p="6"
                    h="120px"
                    position="relative"
                  >
                    <Flex
                      align="center"
                      cursor="pointer"
                      onClick={() => {
                        onClose();
                        void navigate(PATHS.DASHBOARD);
                      }}
                      transition="all 0.2s"
                      _hover={{
                        transform: 'scale(1.05)',
                      }}
                    >
                      <Box
                        p="2"
                        bg="whiteAlpha.200"
                        borderRadius="xl"
                        backdropFilter="blur(10px)"
                        border="1px solid"
                        borderColor="whiteAlpha.300"
                      >
                        <Icon boxSize="8" color="brandPrimary.500">
                          <ICONS.APP_LOGO />
                        </Icon>
                      </Box>
                      <Text
                        ml="4"
                        fontSize="xl"
                        fontWeight="bold"
                        color="brandPrimary.500"
                        letterSpacing="wide"
                        textShadow="0 2px 4px rgba(0,0,0,0.2)"
                      >
                        Payments App
                      </Text>
                    </Flex>
                  </Flex>
                </Box>

                {/* Lista con scroll personalizado */}
                <Box
                  overflowY="auto"
                  flex="1"
                  css={{
                    '&::-webkit-scrollbar': {
                      width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                      background: 'transparent',
                    },
                    '&::-webkit-scrollbar-thumb': {
                      background: '#3B82F6',
                      borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb:hover': {
                      background: '#3B82F6',
                    },
                  }}
                >
                  <SidenavItems
                    navItems={getNavItems(user?.role ?? ROLES.USER)}
                    isCollapsed={false}
                  />
                </Box>

                {/* Footer en drawer */}
                <Box
                  h="60px"
                  bgGradient="linear(to-t, brandBase.200 0%, transparent 100%)"
                  borderTop="1px solid"
                  borderColor="brandBase.300"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  px="4"
                >
                  <Text
                    fontSize="xs"
                    color="brandSecondary.500"
                    textAlign="center"
                  >
                    © 2025 Payments App
                  </Text>
                </Box>
              </Drawer.Body>
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>
    </>
  );
}
