import { useMediaQuery } from 'react-responsive';
import { BREAKPOINTS } from './utils/constants.js';

export const useIsMobile = () =>
  useMediaQuery({ maxWidth: BREAKPOINTS.TABLET - 1 });

export const useIsDesktop = () =>
  useMediaQuery({ minWidth: BREAKPOINTS.DESKTOP });
