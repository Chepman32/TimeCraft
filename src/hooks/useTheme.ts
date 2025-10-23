import { useAppSelector } from './useAppSelector';
import { getTheme } from '../theme';

export const useTheme = () => {
  const themeMode = useAppSelector(state => state.ui.theme);
  return getTheme(themeMode);
};
