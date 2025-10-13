import {
  List,
  Icon,
  Flex,
  Text,
  Link,
  Accordion,
  Box,
  Badge,
  IconButton,
  Popover,
  VStack,
  Portal,
} from '@chakra-ui/react';
import { useLocation } from 'react-router';

import { Tooltip } from '~/shared/components/ui/tooltip';
import { ICONS, type IconType } from '~/shared/constants/icons';

import type { JSX } from 'react';

export interface SidenavItem {
  icon: IconType;
  label: string;
  to: string;
  isMenu?: boolean;
  menu?: SidenavMenuItem[];
  allowedRoles?: string[];
  badge?: {
    count?: number;
    color?: string;
    variant?: 'solid' | 'subtle' | 'outline';
  };
  isNew?: boolean;
  disabled?: boolean;
}

export interface SidenavMenuItem {
  label: string;
  to: string;
  badge?: {
    count?: number;
    color?: string;
    variant?: 'solid' | 'subtle' | 'outline';
  };
  isNew?: boolean;
  disabled?: boolean;
}

export interface SidenavItemsProps {
  navItems: SidenavItem[];
  mode?: 'semi' | 'over';
  isCollapsed: boolean;
}

export function SidenavItems({
  navItems,
  mode = 'semi',
  isCollapsed,
}: SidenavItemsProps): JSX.Element {
  const pathname = useLocation().pathname;
  const isAble = pathname !== '/dashboard/onboarding';

  const isItemActive = (itemPath: string): boolean =>
    pathname === itemPath || pathname.startsWith(itemPath + '/');

  const isMenuItemActive = (item: SidenavItem): boolean =>
    item.menu?.some((m) => isItemActive(m.to)) || false;

  const renderBadge = (
    badge?: SidenavItem['badge']
  ): React.ReactNode | null => {
    if (!badge) return null;
    return (
      <Badge
        variant={badge.variant || 'solid'}
        colorScheme={badge.color || 'blue'}
        fontSize="xs"
        borderRadius="full"
        minW={badge.count ? '22px' : '8px'}
        h={badge.count ? '22px' : '8px'}
        display="flex"
        alignItems="center"
        justifyContent="center"
        fontWeight="semibold"
        shadow="sm"
      >
        {badge.count || ''}
      </Badge>
    );
  };

  const renderNewIndicator = (isNew?: boolean): JSX.Element | null =>
    isNew ? (
      <Box
        w="8px"
        h="8px"
        bg="orange.400"
        borderRadius="full"
        animation="pulse 2s infinite"
        shadow="sm"
        position="relative"
        _after={{
          content: '""',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          w: '12px',
          h: '12px',
          bg: 'orange.200',
          borderRadius: 'full',
          animation: 'ping 2s infinite',
        }}
      />
    ) : null;

  // Componente para menu colapsado
  const CollapsedMenuItem = ({ item }: { item: SidenavItem }): JSX.Element => {
    const active = isMenuItemActive(item);

    return (
      <Popover.Root positioning={{ placement: 'right-start' }}>
        <Popover.Trigger asChild>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            w="65px"
            h="65px"
            borderRadius="xl"
            bg={active ? 'brandBase.200' : 'transparent'}
            border="2px solid"
            borderColor={active ? 'brandPrimary.500' : 'transparent'}
            transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
            _hover={{
              bg: active ? 'brandBase.200' : 'brandBase.200',
              transform: 'translateY(-1px)',
              shadow: 'md',
            }}
            cursor="pointer"
            position="relative"
            overflow="hidden"
          >
            {active && (
              <Box
                position="absolute"
                left="0"
                top="0"
                bottom="0"
                w="4px"
                bg="brandPrimary.500"
                borderRadius="0 4px 4px 0"
              />
            )}
            <Icon
              as={item.icon}
              boxSize="20px"
              color={active ? 'brandPrimary.500' : 'brandSecondary.500'}
              transition="all 0.2s"
            />
            {item.isNew && (
              <Box
                position="absolute"
                top="8px"
                right="8px"
                w="6px"
                h="6px"
                bg="orange.400"
                borderRadius="full"
                animation="pulse 2s infinite"
              />
            )}
            {item.badge && (
              <Box position="absolute" top="6px" right="6px">
                {renderBadge(item.badge)}
              </Box>
            )}
          </Box>
        </Popover.Trigger>
        <Portal>
          <Popover.Positioner>
            <Popover.Content
              bg="brandBase.100"
              border="1px solid"
              borderColor="brandBase.300"
              borderRadius="lg"
              boxShadow="xl"
              w="200px"
              ml={2}
            >
              <Popover.Body p={2}>
                <VStack gap={1} align="stretch">
                  <Text
                    fontSize="xs"
                    fontWeight="semibold"
                    color="brandBase.content"
                    px={2}
                    py={1}
                    bg="brandBase.200"
                    borderRadius="md"
                  >
                    {item.label}
                  </Text>
                  {item.menu?.map((mi, i) => (
                    <Tooltip
                      key={i}
                      content={mi.disabled ? 'Funcionalidad no disponible' : ''}
                    >
                      <Link
                        href={mi.disabled ? '#' : mi.to}
                        display="block"
                        bg={
                          isItemActive(mi.to) ? 'brandBase.200' : 'transparent'
                        }
                        w="full"
                        borderRadius="lg"
                        transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                        _hover={{
                          bg: mi.disabled ? 'transparent' : 'brandBase.200',
                          transform: mi.disabled ? 'none' : 'translateX(6px)',
                          shadow: mi.disabled ? 'none' : 'sm',
                          textDecoration: 'none',
                        }}
                        cursor={mi.disabled ? 'not-allowed' : 'pointer'}
                        opacity={mi.disabled ? 0.5 : 1}
                        border="1px solid"
                        borderColor={
                          isItemActive(mi.to)
                            ? 'brandPrimary.500'
                            : 'transparent'
                        }
                        position="relative"
                        overflow="hidden"
                      >
                        {isItemActive(mi.to) && (
                          <Box
                            position="absolute"
                            left="0"
                            top="0"
                            bottom="0"
                            w="3px"
                            bg="brandPrimary.500"
                            borderRadius="0 2px 2px 0"
                          />
                        )}
                        <Flex align="center" p={2} pl={3}>
                          <Box
                            w="6px"
                            h="6px"
                            bg={
                              isItemActive(mi.to)
                                ? 'brandPrimary.500'
                                : 'brandBase.300'
                            }
                            borderRadius="full"
                            mr={2}
                            transition="all 0.2s"
                            transform={
                              isItemActive(mi.to) ? 'scale(1.2)' : 'scale(1)'
                            }
                          />
                          <Text
                            fontSize="sm"
                            fontWeight={
                              isItemActive(mi.to) ? 'semibold' : 'medium'
                            }
                            color={
                              isItemActive(mi.to)
                                ? 'brandPrimary.500'
                                : 'brandBase.content'
                            }
                            transition="all 0.2s"
                          >
                            {mi.label}
                          </Text>
                          <Flex ml="auto" align="center" gap={1}>
                            {renderNewIndicator(mi.isNew)}
                            {renderBadge(mi.badge)}
                          </Flex>
                        </Flex>
                      </Link>
                    </Tooltip>
                  ))}
                </VStack>
              </Popover.Body>
            </Popover.Content>
          </Popover.Positioner>
        </Portal>
      </Popover.Root>
    );
  };

  const sidebarItemInSemiMode = (
    item: SidenavItem,
    idx: number
  ): JSX.Element => {
    // Si está colapsado y es un menú, mostrar popover
    if (isCollapsed && item.isMenu) {
      return (
        <List.Item key={idx} opacity={item.disabled ? 0.5 : 1}>
          <CollapsedMenuItem item={item} />
        </List.Item>
      );
    }

    // caso dual "Agregar / Mostrar"
    if (
      item.isMenu &&
      item.menu?.length === 2 &&
      item.menu[0].label.startsWith('Agregar') &&
      item.menu[1].label.startsWith('Mostrar')
    ) {
      const add = item.menu[0];
      const show = item.menu[1];

      const activeShow = isItemActive(show.to);
      const activeAdd = isItemActive(add.to); // NUEVO
      const active = activeShow || activeAdd;

      return (
        <List.Item key={idx} opacity={item.disabled ? 0.5 : 1}>
          <Box
            position="relative"
            overflow="hidden"
            borderRadius="xl"
            bg={active ? 'brandBase.200' : 'transparent'}
            border="2px solid"
            borderColor={active ? 'brandPrimary.500' : 'transparent'}
            transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
            _hover={{
              bg: active ? 'brandBase.200' : 'brandBase.200',
              transform: 'translateY(-1px)',
              shadow: 'md',
            }}
            w={isCollapsed ? '65px' : 'auto'}
            h={isCollapsed ? '65px' : 'auto'}
          >
            {active && (
              <Box
                position="absolute"
                left="0"
                top="0"
                bottom="0"
                w="4px"
                bg="brandPrimary.500"
                borderRadius="0 4px 4px 0"
              />
            )}
            <Flex
              align="center"
              justify={isCollapsed ? 'center' : 'space-between'}
              px={isCollapsed ? 0 : '20px'}
              py={isCollapsed ? 0 : '16px'}
              h={isCollapsed ? '100%' : 'auto'}
            >
              {/* Link principal (puedes decidir si mandar a show o dejarlo neutro) */}
              <Link
                href={show.to}
                display="flex"
                alignItems="center"
                justifyContent={isCollapsed ? 'center' : 'flex-start'}
                flex={isCollapsed ? 'none' : '1'}
                w={isCollapsed ? '100%' : 'auto'}
                h={isCollapsed ? '100%' : 'auto'}
                _hover={{ textDecoration: 'none' }}
              >
                <Icon
                  as={item.icon}
                  boxSize="20px"
                  color={active ? 'brandPrimary.500' : 'brandSecondary.500'}
                  transition="all 0.2s"
                />
                {!isCollapsed && (
                  <Text
                    ml="4"
                    fontWeight={active ? 'semibold' : 'medium'}
                    color={active ? 'brandPrimary.500' : 'brandBase.content'}
                    fontSize="sm"
                    transition="all 0.2s"
                  >
                    {item.label}
                  </Text>
                )}
              </Link>

              {/* Botón Agregar */}
              {!isCollapsed && (
                <Box ml="auto">
                  <Link href={add.to}>
                    <IconButton
                      aria-label={add.label}
                      size="sm"
                      fontSize="16px"
                      borderRadius="lg"
                      variant={activeAdd ? 'ghost' : 'ghost'}
                      colorScheme={activeAdd ? 'green' : undefined}
                      color={
                        activeAdd ? 'brandPrimary.500' : 'brandPrimary.500'
                      }
                      bg={activeAdd ? 'brandBase.200' : 'transparent'}
                      border={
                        activeAdd
                          ? '1px solid var(--chakra-colors-green-200)'
                          : 'none'
                      }
                      _hover={{
                        bg: activeAdd ? 'brandBase.300' : 'brandBase.200',
                        color: activeAdd ? 'white' : 'brandPrimary.500',
                        transform: 'scale(1.08)',
                      }}
                      _active={{
                        bg: activeAdd ? 'brandBase.200' : 'brandBase.200',
                        transform: 'scale(0.95)',
                      }}
                      transition="all 0.2s"
                    >
                      <ICONS.ADD />
                    </IconButton>
                  </Link>
                </Box>
              )}
            </Flex>
          </Box>
        </List.Item>
      );
    }

    // menú normal
    if (item.isMenu) {
      return (
        <List.Item key={idx} opacity={item.disabled ? 0.5 : 1}>
          <Accordion.Root collapsible w="full">
            <Accordion.Item value={item.to}>
              <Box
                borderRadius="xl"
                bg={isMenuItemActive(item) ? 'brandBase.200' : 'transparent'}
                border="2px solid"
                borderColor={
                  isMenuItemActive(item) ? 'brandPrimary.500' : 'transparent'
                }
                transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                _hover={{
                  bg: isMenuItemActive(item)
                    ? 'brandBase.200'
                    : 'brandBase.200',
                  transform: 'translateY(-1px)',
                  shadow: 'md',
                }}
                position="relative"
                overflow="hidden"
              >
                {isMenuItemActive(item) && (
                  <Box
                    position="absolute"
                    left="0"
                    top="0"
                    bottom="0"
                    w="4px"
                    bg="brandPrimary.500"
                    borderRadius="0 4px 4px 0"
                  />
                )}
                <Accordion.ItemTrigger
                  px="20px"
                  py="16px"
                  bg="transparent"
                  borderRadius="xl"
                  _hover={{ bg: 'transparent' }}
                  _expanded={{ bg: 'transparent' }}
                  transition="all 0.2s"
                >
                  <Flex align="center" flex="1">
                    <Icon
                      as={item.icon}
                      boxSize="20px"
                      color={
                        isMenuItemActive(item)
                          ? 'brandPrimary.500'
                          : 'brandSecondary.500'
                      }
                      transition="all 0.2s"
                    />
                    {!isCollapsed && (
                      <Text
                        ml="4"
                        fontWeight={
                          isMenuItemActive(item) ? 'semibold' : 'medium'
                        }
                        color={
                          isMenuItemActive(item)
                            ? 'brandPrimary.500'
                            : 'brandBase.content'
                        }
                        fontSize="sm"
                        transition="all 0.2s"
                        textAlign="left"
                      >
                        {item.label}
                      </Text>
                    )}
                  </Flex>

                  {!isCollapsed && (
                    <Flex align="center" gap={2} ml="auto">
                      {renderNewIndicator(item.isNew)}
                      {renderBadge(item.badge)}
                      <Accordion.ItemIndicator>
                        <Box
                          as="span"
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          color="brandPrimary.500"
                          transition="all 0.2s"
                        >
                          <Icon as={ICONS.DROPDOWN} boxSize="16px" />
                        </Box>
                      </Accordion.ItemIndicator>
                    </Flex>
                  )}
                </Accordion.ItemTrigger>
              </Box>
              <Accordion.ItemContent>
                <Accordion.ItemBody pb={2} pl={6} pr={2}>
                  <Box
                    borderLeft="2px solid"
                    borderColor="brandPrimary.500"
                    ml="10px"
                    pl="16px"
                  >
                    {item.menu?.map((mi, i) => (
                      <Tooltip
                        key={i}
                        content={
                          mi.disabled ? 'Funcionalidad no disponible' : ''
                        }
                      >
                        <Link
                          href={mi.disabled ? '#' : mi.to}
                          display="block"
                          bg={
                            isItemActive(mi.to)
                              ? 'brandBase.200'
                              : 'transparent'
                          }
                          w="full"
                          borderRadius="lg"
                          mb={1}
                          transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                          _hover={{
                            bg: mi.disabled ? 'transparent' : 'brandBase.200',
                            transform: mi.disabled ? 'none' : 'translateX(6px)',
                            shadow: mi.disabled ? 'none' : 'sm',
                            textDecoration: 'none',
                          }}
                          cursor={mi.disabled ? 'not-allowed' : 'pointer'}
                          opacity={mi.disabled ? 0.5 : 1}
                          border="1px solid"
                          borderColor={
                            isItemActive(mi.to)
                              ? 'brandPrimary.500'
                              : 'transparent'
                          }
                          position="relative"
                          overflow="hidden"
                        >
                          {isItemActive(mi.to) && (
                            <Box
                              position="absolute"
                              left="0"
                              top="0"
                              bottom="0"
                              w="3px"
                              bg="brandPrimary.500"
                              borderRadius="0 2px 2px 0"
                            />
                          )}
                          <Flex align="center" p={3} pl={4}>
                            <Box
                              minW="6px"
                              h="6px"
                              bg={
                                isItemActive(mi.to)
                                  ? 'brandPrimary.500'
                                  : 'brandBase.300'
                              }
                              borderRadius="full"
                              mr={3}
                              transition="all 0.2s"
                              transform={
                                isItemActive(mi.to) ? 'scale(1.2)' : 'scale(1)'
                              }
                            />
                            <Text
                              fontSize="sm"
                              fontWeight={
                                isItemActive(mi.to) ? 'semibold' : 'medium'
                              }
                              color={
                                isItemActive(mi.to)
                                  ? 'brandPrimary.500'
                                  : 'brandBase.content'
                              }
                              transition="all 0.2s"
                            >
                              {mi.label}
                            </Text>
                            <Flex ml="auto" align="center" gap={1}>
                              {renderNewIndicator(mi.isNew)}
                              {renderBadge(mi.badge)}
                            </Flex>
                          </Flex>
                        </Link>
                      </Tooltip>
                    ))}
                  </Box>
                </Accordion.ItemBody>
              </Accordion.ItemContent>
            </Accordion.Item>
          </Accordion.Root>
        </List.Item>
      );
    }

    // ítem simple
    const active = isItemActive(item.to);
    return (
      <List.Item key={idx} opacity={item.disabled ? 0.5 : 1}>
        <Tooltip
          content={item.disabled ? 'Funcionalidad no disponible' : item.label}
          disabled={!isCollapsed}
        >
          <Link
            href={item.disabled || !isAble ? '#' : item.to}
            display="flex"
            alignItems="center"
            justifyContent={isCollapsed ? 'center' : 'flex-start'}
            px={isCollapsed ? 0 : '20px'}
            py={isCollapsed ? 0 : '16px'}
            bg={active ? 'brandBase.200' : 'transparent'}
            w={isCollapsed ? '65px' : 'full'}
            h={isCollapsed ? '65px' : 'auto'}
            borderRadius="xl"
            border="2px solid"
            borderColor={active ? 'brandPrimary.500' : 'transparent'}
            transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
            _hover={{
              bg: item.disabled
                ? 'transparent'
                : active
                  ? 'brandBase.200'
                  : 'brandBase.200',
              transform: item.disabled ? 'none' : 'translateY(-1px)',
              shadow: item.disabled ? 'none' : 'md',
              textDecoration: 'none',
            }}
            cursor={item.disabled ? 'not-allowed' : 'pointer'}
            position="relative"
            overflow="hidden"
          >
            {active && (
              <Box
                position="absolute"
                left="0"
                top="0"
                bottom="0"
                w="4px"
                bg="brandPrimary.500"
                borderRadius="0 4px 4px 0"
              />
            )}
            <Icon
              as={item.icon}
              boxSize="20px"
              color={active ? 'brandPrimary.500' : 'brandSecondary.500'}
              transition="all 0.2s"
            />
            {!isCollapsed && (
              <>
                <Text
                  ml="4"
                  fontWeight={active ? 'semibold' : 'medium'}
                  color={active ? 'brandPrimary.500' : 'brandBase.content'}
                  fontSize="sm"
                  transition="all 0.2s"
                >
                  {item.label}
                </Text>
                <Flex ml="auto" align="center" gap={1}>
                  {renderNewIndicator(item.isNew)}
                  {renderBadge(item.badge)}
                </Flex>
              </>
            )}
            {/* Indicadores cuando está colapsado */}
            {isCollapsed && (
              <>
                {item.isNew && (
                  <Box
                    position="absolute"
                    top="8px"
                    right="8px"
                    w="6px"
                    h="6px"
                    bg="orange.400"
                    borderRadius="full"
                    animation="pulse 2s infinite"
                  />
                )}
                {item.badge && (
                  <Box position="absolute" top="6px" right="6px">
                    {renderBadge(item.badge)}
                  </Box>
                )}
              </>
            )}
          </Link>
        </Tooltip>
      </List.Item>
    );
  };

  return (
    <List.Root gap={3} w="full" px={isCollapsed ? 2 : 4} py={4}>
      {mode === 'semi'
        ? navItems.map(sidebarItemInSemiMode)
        : navItems.map((item, i) => (
            <List.Item key={i}>{/* similar OverMode logic */}</List.Item>
          ))}
    </List.Root>
  );
}

export default SidenavItems;
