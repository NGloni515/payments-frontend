import {
  BsBagCheck,
  BsBarChart,
  BsCalendar2Date,
  BsHouseAdd,
  BsPerson,
} from 'react-icons/bs';
import { FaCogs } from 'react-icons/fa';

import type { SidenavItem, SidenavMenuItem } from './sidenav-items';

export function getNavItems(): SidenavItem[] {
  const haciendaMenu: SidenavMenuItem[] = [
    {
      label: 'Agregar Hacienda',
      to: '/dashboard/hacienda/add-hacienda',
    },
    {
      label: 'Mostrar Haciendas',
      to: '/dashboard/hacienda/show-hacienda',
    },
  ];
  const haciendaShowMenu: SidenavMenuItem[] = [
    {
      label: 'Mostrar Haciendas',
      to: '/dashboard/hacienda/show-hacienda',
    },
  ];
  const employeeMenu: SidenavMenuItem[] = [
    {
      label: 'Agregar Empleados',
      to: '/dashboard/employee/add-employee',
    },
    {
      label: 'Mostrar Empleados',
      to: '/dashboard/employee/show-employee',
    },
  ];
  const employeeShowMenu: SidenavMenuItem[] = [
    {
      label: 'Mostrar Empleados',
      to: '/dashboard/employee/show-employee',
    },
  ];
  const laborMenu: SidenavMenuItem[] = [
    {
      label: 'Agregar Labor',
      to: '/dashboard/labor/add-labor',
    },
    {
      label: 'Mostrar Labores',
      to: '/dashboard/labor/show-labor',
    },
  ];
  const laborShowMenu: SidenavMenuItem[] = [
    {
      label: 'Mostrar Labores',
      to: '/dashboard/labor/show-labor',
    },
  ];
  const personalAdvanceMenu: SidenavMenuItem[] = [
    {
      label: 'Agregar Avance Personal',
      to: '/dashboard/personal-advance/add-personalAdvance',
    },
    {
      label: 'Mostrar Avances',
      to: '/dashboard/personal-advance/show-personalAdvance',
    },
    {
      label: 'Agregar Progreso',
      to: '/dashboard/work-progress/add-progress',
    },
  ];
  const personalAdvanceShowMenu: SidenavMenuItem[] = [
    {
      label: 'Mostrar Avances',
      to: '/dashboard/personal-advance/show-personalAdvance',
    },
  ];
  const egresoMenu: SidenavMenuItem[] = [
    {
      label: 'Agregar Egresos a empleados',
      to: '/dashboard/egreso/add-egreso',
    },
    {
      label: 'Mostrar Egresos de los empleados',
      to: '/dashboard/egreso/show-egreso',
    },
  ];
  const egresoShowMenu: SidenavMenuItem[] = [
    {
      label: 'Mostrar Egresos de los empleados',
      to: '/dashboard/egreso/show-egreso',
    },
  ];
  const prepaymentMenu: SidenavMenuItem[] = [
    {
      label: 'Agregar Anticipos a empleados',
      to: '/dashboard/prepayment/add-prepayment',
    },
    {
      label: 'Mostrar anticipos de los empleados',
      to: '/dashboard/prepayment/show-prepayment',
    },
  ];
  const prepaymentShowMenu: SidenavMenuItem[] = [
    {
      label: 'Mostrar anticipos de los empleados',
      to: '/dashboard/prepayment/show-prepayment',
    },
  ];
  const workProgressMenu: SidenavMenuItem[] = [
    {
      label: 'Mostrar los progresos',
      to: '/dashboard/work-progress/show-workProgress',
    },
  ];
  const payrollMenu: SidenavMenuItem[] = [
    {
      label: 'Agregar Roles de pago',
      to: '/dashboard/payroll/add-payroll',
    },
    {
      label: 'Mostrar Roles de Pago',
      to: '/dashboard/payroll/show-payroll',
    },
  ];
  const payrollShowMenu: SidenavMenuItem[] = [
    {
      label: 'Mostrar Roles de Pago',
      to: '/dashboard/payroll/show-payroll',
    },
  ];
  const squadMenu: SidenavMenuItem[] = [
    {
      label: 'Agregar Empaques',
      to: '/dashboard/squad/add-squad',
    },
    {
      label: 'Mostrar Empaques',
      to: '/dashboard/squad/show-squad',
    },
  ];
  const squadShowMenu: SidenavMenuItem[] = [
    {
      label: 'Mostrar Empaques',
      to: '/dashboard/squad/show-squad',
    },
  ];
  const settingsMenu: SidenavMenuItem[] = [];

  const navItems: SidenavItem[] = [
    {
      icon: BsHouseAdd,
      label: 'Haciendas',
      isMenu: true,
      to: '/dashboard/hacienda',
      menu: haciendaMenu,
      allowedRoles: ['MASTER', 'PRODUCTION'],
      // badge: {
      //   count: 5,
      //   color: 'red',
      //   variant: 'solid',
      // },
    },
    {
      icon: BsHouseAdd,
      label: 'Haciendas',
      isMenu: true,
      to: '/dashboard/hacienda',
      menu: haciendaShowMenu,
      allowedRoles: ['EXECUTIVE'],
      isNew: true,
    },
    {
      icon: BsPerson,
      label: 'Empleados',
      isMenu: true,
      to: '/dashboard/employee',
      menu: employeeMenu,
      allowedRoles: ['MASTER', 'ADMINISTRATION'],
    },
    {
      icon: BsPerson,
      label: 'Empleados',
      isMenu: true,
      to: '/dashboard/employee',
      menu: employeeShowMenu,
      allowedRoles: ['EXECUTIVE'],
    },
    {
      icon: BsBarChart,
      label: 'Labores',
      isMenu: true,
      to: '/dashboard/labor',
      menu: laborMenu,
      allowedRoles: ['MASTER'],
    },
    {
      icon: BsBarChart,
      label: 'Labores',
      isMenu: true,
      to: '/dashboard/labor',
      menu: laborShowMenu,
      allowedRoles: ['EXECUTIVE'],
    },
    {
      icon: BsCalendar2Date,
      label: 'Avances Personales',
      isMenu: true,
      to: '/dashboard/personal-advance',
      menu: personalAdvanceMenu,
      allowedRoles: ['MASTER', 'PRODUCTION'],
    },
    {
      icon: BsCalendar2Date,
      label: 'Avances Personales',
      isMenu: true,
      to: '/dashboard/personal-advance',
      menu: personalAdvanceShowMenu,
      allowedRoles: ['EXECUTIVE'],
    },
    {
      icon: BsCalendar2Date,
      label: 'Egresos Empleados',
      isMenu: true,
      to: '/dashboard/egreso',
      menu: egresoMenu,
      allowedRoles: ['MASTER', 'ADMINISTRATION'],
    },
    {
      icon: BsCalendar2Date,
      label: 'Egresos Empleados',
      isMenu: true,
      to: '/dashboard/egreso',
      menu: egresoShowMenu,
      allowedRoles: ['EXECUTIVE'],
    },
    {
      icon: BsCalendar2Date,
      label: 'Anticipos Empleados',
      isMenu: true,
      to: '/dashboard/prepayment',
      menu: prepaymentMenu,
      allowedRoles: ['MASTER', 'ADMINISTRATION'],
    },
    {
      icon: BsCalendar2Date,
      label: 'Anticipos Empleados',
      isMenu: true,
      to: '/dashboard/prepayment',
      menu: prepaymentShowMenu,
      allowedRoles: ['EXECUTIVE'],
    },
    {
      icon: BsCalendar2Date,
      label: 'Progreso Empleados',
      isMenu: true,
      to: '/dashboard/work-progress',
      menu: workProgressMenu,
      allowedRoles: ['MASTER', 'ADMINISTRATION', 'EXECUTIVE'],
    },
    {
      icon: BsBagCheck,
      label: 'Roles de Pago',
      isMenu: true,
      to: '/dashboard/payroll',
      menu: payrollMenu,
      allowedRoles: ['MASTER', 'ADMINISTRATION'],
    },
    {
      icon: BsBagCheck,
      label: 'Roles de Pago',
      isMenu: true,
      to: '/dashboard/payroll',
      menu: payrollShowMenu,
      allowedRoles: ['EXECUTIVE'],
    },
    {
      icon: BsBagCheck,
      label: 'Empaques',
      isMenu: true,
      to: '/dashboard/squad',
      menu: squadMenu,
      allowedRoles: ['MASTER', 'PRODUCTION'],
    },
    {
      icon: BsBagCheck,
      label: 'Empaques',
      isMenu: true,
      to: '/dashboard/squad',
      menu: squadShowMenu,
      allowedRoles: ['EXECUTIVE'],
    },
    {
      icon: FaCogs,
      label: 'Configuraciones',
      isMenu: true,
      to: '/dashboard/settings',
      menu: settingsMenu,
      allowedRoles: ['MASTER'],
    },
  ];

  return navItems;
}
