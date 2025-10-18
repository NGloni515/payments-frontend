import { Box, Flex, Stack } from '@chakra-ui/react';
import { useState, type JSX } from 'react';
import { Navigate, Outlet } from 'react-router';

import { useAuth } from '~/auth/auth.context';
import { AppBar } from '~/shared/components/app-bar/AppBar';
import SidenavProvider from '~/shared/components/sidenav/sidenav-context';
import SidenavBar from '~/shared/components/sidenav-bar';
import PageLoading from '~/shared/components/ui/page-loading';
import { PATHS } from '~/shared/constants/path';

export default function MainLayout(): JSX.Element {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { isLoading, isAuthenticated } = useAuth();

  return (
    <SidenavProvider>
      <Flex minH="100vh" width={'100%'}>
        <Box
          as="aside"
          flexShrink={0}
          w={{ base: 0, md: isCollapsed ? '80px' : '280px' }}
          transition="width 0.3s ease"
          overflow="hidden"
        >
          <SidenavBar
            isCollapsed={isCollapsed}
            onToggleCollapse={() => setIsCollapsed((s) => !s)}
          />
        </Box>
        <Stack as="main" direction="column" flex={1} overflow="hidden" gap={0}>
          <AppBar />

          <Box as="main" flex={1} overflow="auto" bg="brandBase.300" py={6}>
            {isLoading ? (
              <PageLoading message="Cargando aplicación..." />
            ) : (
              <Outlet />
            )}
            {!isLoading && !isAuthenticated && (
              <Navigate to={PATHS.AUTH.SIGNIN} replace />
            )}
          </Box>
        </Stack>
      </Flex>
    </SidenavProvider>
  );
}
