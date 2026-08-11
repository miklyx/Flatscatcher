import type { RouteProp } from '@react-navigation/native';
import type { AppRouteParams } from './AppRouteParams';

export interface PreferredFlatsScreenProps {
  readonly route: RouteProp<AppRouteParams, 'Map'>;
}