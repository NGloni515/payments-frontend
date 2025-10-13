import { ICONS } from '~/shared/constants/icons';
import { PATHS } from '~/shared/constants/path';

import type { SidenavItem, SidenavMenuItem } from './sidenav-items';
import type { ROLES } from '~/shared/constants/role';

export function getNavItems(role: ROLES): SidenavItem[] {
  const settingsMenu: SidenavMenuItem[] = [
    {
      label: 'API Keys',
      to: PATHS.API_KEYS,
    },
    {
      label: 'Web Book',
      to: PATHS.WEB_BOOK,
    },
  ];

  const navItems: SidenavItem[] = [
    {
      icon: ICONS.CLIENTS,
      label: 'Clientes',
      to: PATHS.CLIENTES,
      allowedRoles: ['USER'],
    },
    {
      icon: ICONS.PAYMENTS,
      label: 'Pagos',
      to: PATHS.PAGOS,
      allowedRoles: ['USER'],
    },
    {
      icon: ICONS.SETTINGS,
      label: 'Configuraciones',
      isMenu: true,
      to: PATHS.API_KEYS,
      menu: settingsMenu,
      allowedRoles: ['USER'],
    },
  ];

  return navItems.filter((item) => item.allowedRoles?.includes(role));
}
