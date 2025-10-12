import {
  Accordion,
  Box,
  Flex,
  Icon,
  Link,
  Text,
  Badge,
} from '@chakra-ui/react';
import { FaChevronDown } from 'react-icons/fa';
import { useLocation } from 'react-router';

import { Tooltip } from '~/components/ui/tooltip';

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
        colorScheme={badge.color || 'green'}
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
          bgColor={isMenuItemActive(item) ? 'green.100' : 'transparent'}
          borderRadius="lg"
          _hover={{
            bg: 'green.50',
            borderColor: 'green.300',
            transform: 'translateX(2px)',
          }}
          transition="all 0.2s ease"
          border="1px solid"
          borderColor={isMenuItemActive(item) ? 'green.200' : 'transparent'}
          opacity={item.disabled ? 0.5 : 1}
          cursor={item.disabled ? 'not-allowed' : 'pointer'}
        >
          <Box flex="1" textAlign="left">
            <Flex alignItems="center">
              <Icon
                boxSize="5"
                as={item.icon}
                color={isMenuItemActive(item) ? 'green.600' : 'gray.600'}
              />
              <Text
                ml={3}
                fontWeight={isMenuItemActive(item) ? 'semibold' : 'medium'}
                color={isMenuItemActive(item) ? 'green.700' : 'gray.700'}
              >
                {item.label}
              </Text>
              {renderNewIndicator(item.isNew)}
              {renderBadge(item.badge)}
            </Flex>
          </Box>
          <FaChevronDown />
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
                  bg: 'green.50',
                  outline: 'none',
                }}
                _hover={{
                  bg: menuItem.disabled ? 'transparent' : 'green.50',
                  transform: menuItem.disabled ? 'none' : 'translateX(4px)',
                }}
                bg={isItemActive(menuItem.to) ? 'green.100' : 'transparent'}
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
                    bg="green.500"
                    borderRadius="0 1px 1px 0"
                  />
                )}
                <Flex alignItems="center" p={3} pl={8}>
                  <Box
                    w="4px"
                    h="4px"
                    bg={isItemActive(menuItem.to) ? 'green.500' : 'gray.300'}
                    borderRadius="full"
                    mr={3}
                  />
                  <Text
                    fontSize="sm"
                    fontWeight={
                      isItemActive(menuItem.to) ? 'semibold' : 'medium'
                    }
                    color={isItemActive(menuItem.to) ? 'green.700' : 'gray.600'}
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
