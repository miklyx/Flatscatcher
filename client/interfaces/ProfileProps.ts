import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { AppRouteParams } from './AppRouteParams';

export interface ProfileProps {
  navigation: StackNavigationProp<AppRouteParams, 'Profile'>;
  route: RouteProp<AppRouteParams, 'Profile'>;
}