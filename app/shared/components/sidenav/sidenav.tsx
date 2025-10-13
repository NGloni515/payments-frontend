import {
  Drawer,
  VStack,
  Icon,
  Text,
  Flex,
  Center,
  Box,
  IconButton,
  Portal,
  CloseButton,
} from '@chakra-ui/react';
import React from 'react';
import { useNavigate } from 'react-router';

import { ICONS } from '~/shared/constants/icons';
import { PATHS } from '~/shared/constants/path';

import { useSidenav } from './sidenav-context';
import SidenavItems, { type SidenavItem } from './sidenav-items';

export interface SidenavProps {
  navItems: SidenavItem[];
}

export function Sidenav({ navItems }: SidenavProps): React.ReactNode {
  const { open, onClose } = useSidenav();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const handleLogoClick = (): void => {
    void navigate(PATHS.DASHBOARD);
    if (open) {
      onClose();
    }
  };

  const toggleCollapse = (): void => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <React.Fragment>
      <VStack
        gap="0"
        as="nav"
        display={{ base: 'none', md: 'flex' }}
        alignItems="flex-start"
        position="relative"
      >
        {/* Header fijo con logo */}
        <Flex
          p="20px"
          w="full"
          h={'100px'}
          pos="fixed"
          top="0"
          left="0"
          zIndex="999"
          bg="brandBase.100"
          borderBottom="1px solid"
          borderColor="brandBase.300"
          alignItems="center"
          justifyContent="space-between"
          boxShadow="sm"
        >
          <Box
            cursor="pointer"
            onClick={handleLogoClick}
            display="flex"
            alignItems="center"
            transition="all 0.2s ease"
            _hover={{
              transform: 'scale(1.05)',
            }}
          >
            <Icon boxSize={8}>
              <ICONS.APP_LOGO />
            </Icon>
            {!isCollapsed && (
              <Center ml="12px">
                <Text fontSize="2xl" fontWeight="bold" color="brandPrimary.500">
                  Payments App
                </Text>
              </Center>
            )}
          </Box>

          {/* Botón para colapsar/expandir */}
          <IconButton
            aria-label="Toggle sidebar"
            size="sm"
            variant="ghost"
            onClick={toggleCollapse}
            color="brandSecondary.500"
            _hover={{
              bg: 'brandBase.200',
              color: 'brandPrimary.500',
            }}
          >
            {isCollapsed ? <ICONS.EXPAND /> : <ICONS.COLLAPSE />}
          </IconButton>
        </Flex>

        {/* Contenido del sidebar */}
        <Box
          w={isCollapsed ? '80px' : 'full'}
          transition="width 0.3s ease"
          overflow="hidden"
        >
          <SidenavItems navItems={navItems} isCollapsed={isCollapsed} />
        </Box>
      </VStack>

      {/* Drawer para móviles */}
      <Drawer.Root
        open={open}
        onOpenChange={(e) => e.open === false && onClose()}
        placement="start"
        size="sm"
      >
        <Portal>
          <Drawer.Backdrop backdropFilter="blur(4px)" />
          <Drawer.Positioner>
            <Drawer.Content>
              <Drawer.CloseTrigger
                asChild
                position="absolute"
                top="20px"
                right="20px"
              >
                <CloseButton
                  size="sm"
                  color="brandSecondary.500"
                  _hover={{
                    bg: 'brandBase.200',
                    color: 'brandError.500',
                  }}
                />
              </Drawer.CloseTrigger>
              <Drawer.Header
                py="20px"
                borderBottom="1px solid"
                borderColor="brandBase.300"
              >
                <Flex
                  cursor="pointer"
                  onClick={handleLogoClick}
                  alignItems="center"
                  transition="all 0.2s ease"
                  _hover={{
                    transform: 'scale(1.05)',
                  }}
                >
                  <Icon boxSize={8}>
                    <ICONS.APP_LOGO />
                  </Icon>
                  <Center ml="12px">
                    <Text
                      fontSize="2xl"
                      fontWeight="bold"
                      color="brandPrimary.500"
                    >
                      Payments App
                    </Text>
                  </Center>
                </Flex>
              </Drawer.Header>
              <Drawer.Body p="0">
                <SidenavItems navItems={navItems} isCollapsed={isCollapsed} />
              </Drawer.Body>
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>
    </React.Fragment>
  );
}

export default Sidenav;
