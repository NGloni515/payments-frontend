import { ICONS } from '~/shared/constants/icons';
import { PATHS } from '~/shared/constants/path';
import { ROLES } from '~/shared/constants/role';

import type { SidenavItem, SidenavMenuItem } from './sidenav-items';

export function getNavItems(role: ROLES): SidenavItem[] {
  const settingsMenu: SidenavMenuItem[] = [
    {
      label: 'API Keys',
      to: PATHS.API_KEYS,
    },
    {
      label: 'Web Hook',
      to: PATHS.WEB_HOOK,
    },
  ];

  const navItems: SidenavItem[] = [
    {
      icon: ICONS.CLIENTS,
      label: 'Clientes',
      to: PATHS.CLIENTES,
      allowedRoles: [ROLES.USER, ROLES.ADMIN],
    },
    {
      icon: ICONS.PAYMENTS,
      label: 'Pagos',
      to: PATHS.PAGOS,
      allowedRoles: [ROLES.USER, ROLES.ADMIN],
    },
    {
      icon: ICONS.SETTINGS,
      label: 'Configuraciones',
      isMenu: true,
      to: PATHS.API_KEYS,
      menu: settingsMenu,
      allowedRoles: [ROLES.USER, ROLES.ADMIN],
    },
  ];

  return navItems.filter((item) => item.allowedRoles?.includes(role));
}
