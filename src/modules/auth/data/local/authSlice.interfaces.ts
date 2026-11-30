import type { User } from '@/libs/types/User-temp';

export type AuthSliceState = {
  user: User | null;
  isLoggedIn: boolean;
};

export type SaveLoginActionPayload = {
  user: User | null;
};
