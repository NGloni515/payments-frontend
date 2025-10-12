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
import { FiChevronLeft, FiChevronRight, FiDownload } from 'react-icons/fi';

import { useSidenav } from './sidenav/sidenav-context';
import SidenavItems from './sidenav/sidenav-items';
import { getNavItems } from './sidenav/SideNavItems';

export default function SidenavBar({
  isCollapsed,
  onToggleCollapse,
}: {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}): React.ReactNode {
  const navItems = getNavItems();

  // Colores con mejor contraste y gradientes modernos
  const bg = 'gray.800';
  const borderColor = 'gray.700';
  const scrollbarThumbColor = '#48BB78';
  const scrollbarThumbHover = '#38A169';

  const shadowColor = 'rgba(0, 0, 0, 0.3)';

  // Gradiente moderno para el header
  const headerBg = 'linear(135deg, green.500 0%, green.700 100%)';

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
        bg={bg}
        borderRight="1px solid"
        borderColor={borderColor}
        boxShadow={`0 4px 20px ${shadowColor}`}
        overflow="hidden"
        transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        zIndex={10}
      >
        {/* Header con gradiente moderno */}
        <Box
          bgGradient={headerBg}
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
                bg="whiteAlpha.200"
                borderRadius="xl"
                backdropFilter="blur(10px)"
                border="1px solid"
                borderColor="whiteAlpha.300"
              >
                <Icon boxSize="8" color="white">
                  <FiDownload />
                </Icon>
              </Box>
              {!isCollapsed && (
                <Text
                  ml="2"
                  fontSize="md"
                  fontWeight="bold"
                  color="white"
                  letterSpacing="wide"
                  textShadow="0 2px 4px rgba(0,0,0,0.2)"
                >
                  Banamétricas
                </Text>
              )}
            </Flex>

            {/* Botón de colapsar con mejor diseño */}
            <IconButton
              aria-label="Colapsar sidebar"
              size="sm"
              variant="ghost"
              color="white"
              onClick={onToggleCollapse}
              borderRadius="lg"
              bg="whiteAlpha.200"
              backdropFilter="blur(10px)"
              border="1px solid"
              borderColor="whiteAlpha.300"
              _hover={{
                bg: 'whiteAlpha.300',
                transform: 'scale(1.1)',
              }}
              transition="all 0.2s"
            >
              {isCollapsed ? <FiChevronRight /> : <FiChevronLeft />}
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
              background: scrollbarThumbColor,
              borderRadius: '3px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              background: scrollbarThumbHover,
            },
          }}
        >
          <SidenavItems navItems={navItems} isCollapsed={isCollapsed} />
        </Box>

        {/* Footer con gradiente sutil */}
        <Box
          h="60px"
          bgGradient={'linear(to-t, gray.700 0%, transparent 100%)'}
          borderTop="1px solid"
          borderColor={borderColor}
          display="flex"
          alignItems="center"
          justifyContent="center"
          px="4"
        >
          {!isCollapsed && (
            <Text fontSize="xs" color={borderColor} textAlign="center">
              © 2025 BanaTech
            </Text>
          )}
        </Box>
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
            <Drawer.Content borderRadius="0 20px 20px 0" shadow="2xl" bg={bg}>
              <Drawer.CloseTrigger asChild position="absolute" mt="6" mr="4">
                <CloseButton
                  size="lg"
                  borderRadius="full"
                  _hover={{
                    bg: 'gray.700',
                    transform: 'scale(1.1)',
                  }}
                  transition="all 0.2s"
                />
              </Drawer.CloseTrigger>
              <Drawer.Body p="0">
                {/* Header dentro del drawer con gradiente */}
                <Box
                  bgGradient={headerBg}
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
                        window.location.assign('/dashboard');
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
                        <Icon boxSize="8" color="white">
                          <FiDownload />
                        </Icon>
                      </Box>
                      <Text
                        ml="4"
                        fontSize="xl"
                        fontWeight="bold"
                        color="white"
                        letterSpacing="wide"
                        textShadow="0 2px 4px rgba(0,0,0,0.2)"
                      >
                        BanaTech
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
                      background: 'gray.600',
                      borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb:hover': {
                      background: 'gray.500',
                    },
                  }}
                >
                  <SidenavItems navItems={navItems} isCollapsed={false} />
                </Box>

                {/* Footer en drawer */}
                <Box
                  h="60px"
                  bgGradient={'linear(to-t, gray.700 0%, transparent 100%)'}
                  borderTop="1px solid"
                  borderColor={borderColor}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  px="4"
                >
                  <Text fontSize="xs" color={'gray.400'} textAlign="center">
                    © 2025 BanaTech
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
