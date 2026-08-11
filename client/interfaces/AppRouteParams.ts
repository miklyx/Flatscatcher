import type { ParamListBase } from '@react-navigation/native';
import type { UserData } from './UserData';
import type { UserPreferences } from './UserPreferences';
import type { UserStats } from './UserStats';

export interface AppRouteParams extends ParamListBase {
  Login: undefined;
  Profile: {
    userId: string | number;
  };
  List: {
    userId: string | number;
    userData: UserData | null;
  };
  Map: {
    userId: string | number;
    userData: UserData | null;
  };
  Preferences: {
    userId: string | number;
    userData: UserData | null;
    userStats: UserStats | null;
    userPreferences: UserPreferences | null;
  };
}