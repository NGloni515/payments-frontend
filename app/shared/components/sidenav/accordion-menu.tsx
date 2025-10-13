import {
  Accordion,
  Box,
  Flex,
  Icon,
  Link,
  Text,
  Badge,
} from '@chakra-ui/react';
import { useLocation } from 'react-router';

import { Tooltip } from '~/shared/components/ui/tooltip';
import { ICONS } from '~/shared/constants/icons';

import { type SidenavItem } from './sidenav-items';

interface AccordionMenuProps {
  item: SidenavItem;
}

export function AccordionMenu({ item }: AccordionMenuProps): React.ReactNode {
  const pathname = useLocation().pathname;

  const isItemActive = (itemPath: string): boolean => {
    return pathname === itemPath || pathname.startsWith(itemPath + '/');
  };

  const isMenuItemActive = (item: SidenavItem): boolean => {
    return item.menu?.some((menuItem) => isItemActive(menuItem.to)) || false;
  };

  const renderBadge = (
    badge?: SidenavItem['badge']
  ): React.ReactNode | null => {
    if (!badge) return null;

    return (
      <Badge
        ml="auto"
        variant={badge.variant || 'solid'}
        colorScheme={badge.color || 'blue'}
        fontSize="xs"
        borderRadius="full"
        minW={badge.count ? '20px' : '8px'}
        h={badge.count ? '20px' : '8px'}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        {badge.count || ''}
      </Badge>
    );
  };

  const renderNewIndicator = (isNew?: boolean): React.ReactNode | null => {
    if (!isNew) return null;

    return (
      <Box
        w="6px"
        h="6px"
        bg="orange.400"
        borderRadius="full"
        ml="2"
        animation="pulse 2s infinite"
      />
    );
  };

  return (
    <Accordion.Root w="full" borderY="0px">
      <Accordion.Item value={item.label} borderY="0px">
        <Accordion.ItemTrigger
          px="16px"
          py="14px"
          bgColor={isMenuItemActive(item) ? 'brandBase.200' : 'transparent'}
          borderRadius="lg"
          _hover={{
            bg: 'brandBase.200',
            borderColor: 'brandBase.300',
            transform: 'translateX(2px)',
          }}
          transition="all 0.2s ease"
          border="1px solid"
          borderColor={
            isMenuItemActive(item) ? 'brandPrimary.500' : 'transparent'
          }
          opacity={item.disabled ? 0.5 : 1}
          cursor={item.disabled ? 'not-allowed' : 'pointer'}
        >
          <Box flex="1" textAlign="left">
            <Flex alignItems="center">
              <Icon
                boxSize="5"
                as={item.icon}
                color={
                  isMenuItemActive(item)
                    ? 'brandPrimary.500'
                    : 'brandSecondary.500'
                }
              />
              <Text
                ml={3}
                fontWeight={isMenuItemActive(item) ? 'semibold' : 'medium'}
                color={
                  isMenuItemActive(item)
                    ? 'brandPrimary.500'
                    : 'brandBase.content'
                }
              >
                {item.label}
              </Text>
              {renderNewIndicator(item.isNew)}
              {renderBadge(item.badge)}
            </Flex>
          </Box>
          <ICONS.DROPDOWN />
        </Accordion.ItemTrigger>

        <Accordion.ItemContent pb={2} pl={4}>
          {item.menu?.map((menuItem, index) => (
            <Tooltip
              key={index}
              content={menuItem.disabled ? 'Funcionalidad no disponible' : ''}
              disabled={!menuItem.disabled}
            >
              <Link
                display="block"
                href={menuItem.disabled ? '#' : menuItem.to}
                _focus={{
                  bg: 'brandBase.200',
                  outline: 'none',
                }}
                _hover={{
                  bg: menuItem.disabled ? 'transparent' : 'brandBase.200',
                  transform: menuItem.disabled ? 'none' : 'translateX(4px)',
                }}
                bg={isItemActive(menuItem.to) ? 'brandBase.200' : 'transparent'}
                w="full"
                borderRadius="md"
                mb={1}
                transition="all 0.2s ease"
                cursor={menuItem.disabled ? 'not-allowed' : 'pointer'}
                opacity={menuItem.disabled ? 0.5 : 1}
                position="relative"
                overflow="hidden"
              >
                {isItemActive(menuItem.to) && (
                  <Box
                    position="absolute"
                    left="0"
                    top="0"
                    bottom="0"
                    w="2px"
                    bg="brandPrimary.500"
                    borderRadius="0 1px 1px 0"
                  />
                )}
                <Flex alignItems="center" p={3} pl={8}>
                  <Box
                    w="4px"
                    h="4px"
                    bg={
                      isItemActive(menuItem.to)
                        ? 'brandPrimary.500'
                        : 'brandBase.300'
                    }
                    borderRadius="full"
                    mr={3}
                  />
                  <Text
                    fontSize="sm"
                    fontWeight={
                      isItemActive(menuItem.to) ? 'semibold' : 'medium'
                    }
                    color={
                      isItemActive(menuItem.to)
                        ? 'brandPrimary.500'
                        : 'brandBase.content'
                    }
                  >
                    {menuItem.label}
                  </Text>
                  {renderNewIndicator(menuItem.isNew)}
                  {renderBadge(menuItem.badge)}
                </Flex>
              </Link>
            </Tooltip>
          ))}
        </Accordion.ItemContent>
      </Accordion.Item>
    </Accordion.Root>
  );
}
