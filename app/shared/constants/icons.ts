import { AiOutlineUser } from 'react-icons/ai';
import { BsCreditCard, BsPeople, BsPersonGear } from 'react-icons/bs';
import { FaCogs, FaPowerOff, FaSpinner } from 'react-icons/fa';
import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiDownload,
  FiPlus,
  FiMenu,
} from 'react-icons/fi';

export const ICONS = {
  COLLAPSE: FiChevronLeft,
  EXPAND: FiChevronRight,
  DROPDOWN: FiChevronDown,
  ADD: FiPlus,
  APP_LOGO: FiDownload,
  MENU: FiMenu,

  SPINNER: FaSpinner,

  CLIENTS: BsPeople,
  PAYMENTS: BsCreditCard,
  SETTINGS: FaCogs,

  // User menu icons
  USER: AiOutlineUser,
  PROFILE: BsPersonGear,
  LOGOUT: FaPowerOff,
} as const;

export type { IconType } from 'react-icons';
