import type { RouteProp } from '@react-navigation/native';
import type { AppRouteParams } from './AppRouteParams';

export interface SettingsScreenProps {
  readonly route: RouteProp<AppRouteParams, 'Preferences'>;
}