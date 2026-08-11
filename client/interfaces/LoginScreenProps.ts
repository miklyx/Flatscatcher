import type { StackNavigationProp } from '@react-navigation/stack';
import type { AppRouteParams } from './AppRouteParams';

export interface LoginScreenProps {
  navigation: StackNavigationProp<AppRouteParams, 'Login'>;
}