import { Box, Grid, GridItem } from '@chakra-ui/react';
import { type ReactNode, type ReactElement } from 'react';

export interface SidenavContainerProps {
  children: ReactNode;
  sidenav: ReactElement;
}

export function SidenavContainer({
  children,
  sidenav,
}: SidenavContainerProps): React.ReactNode {
  return (
    <Grid
      templateAreas={`'sidebar main'`}
      templateColumns={{ base: '1fr', md: '250px 1fr' }}
      width="100%"
      minH="100vh"
      p="0"
    >
      <GridItem
        area="sidebar"
        as="aside"
        w="full"
        p={0}
        display={{ base: 'none', md: 'block' }}
      >
        <Box
          pos="sticky"
          top={0}
          w="full"
          borderRight="1px solid"
          borderColor="brandBase.300"
          p="0"
          height="100vh"
          overflow="hidden"
          bg="brandBase.100"
          transition="all 0.3s ease"
          boxShadow="sm"
        >
          {/* Scrollable content area */}
          <Box
            height="100%"
            overflow="auto"
            pb="80px" // Space for footer
            css={{
              '&::-webkit-scrollbar': {
                width: '4px',
              },
              '&::-webkit-scrollbar-track': {
                background: 'transparent',
              },
              '&::-webkit-scrollbar-thumb': {
                background: '#3B82F6',
                borderRadius: '2px',
              },
              '&::-webkit-scrollbar-thumb:hover': {
                background: '#3B82F6',
              },
            }}
          >
            {sidenav}
          </Box>
        </Box>
      </GridItem>

      <GridItem
        as="main"
        area="main"
        p="0"
        w="100%"
        bg="brandBase.300"
        minH="100vh"
        transition="all 0.3s ease"
      >
        <Box
          w="100%"
          h="100%"
          overflow="auto"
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
          {children}
        </Box>
      </GridItem>
    </Grid>
  );
}

export default SidenavContainer;
