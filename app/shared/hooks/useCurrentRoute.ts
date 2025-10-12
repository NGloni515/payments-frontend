import { useLocation } from 'react-router';

interface CurrentRouteInfo {
  pathname: string;
}

export function useCurrentRoute(): CurrentRouteInfo {
  const location = useLocation();
  const pathname = location.pathname;

  return {
    pathname,
  };
}
