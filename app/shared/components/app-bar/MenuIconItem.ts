import { ICONS } from '~/shared/constants/icons';

import type { MenuItemProps } from './MenuIcon';
import type { User } from '~/auth/auth.interface';

export function getTopBarItems(user: User): MenuItemProps[] {
  const menuItems: MenuItemProps[] = [
    {
      icon: ICONS.PROFILE,
      label: 'Perfil',
      to: `/dashboard/user/${user?.id}`,
    },
    {
      icon: ICONS.LOGOUT,
      label: 'Cerrar sesión',
      to: '/api/auth/signout',
    },
  ];

  return menuItems;
}
