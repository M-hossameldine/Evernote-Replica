import { setAccessToken } from '@/store/Apis';
import type { AppDispatch } from '@/store/store';

import { saveLogin, saveLogout } from '@/store/slices/auth.slice';
import type {
  AuthResponseDto,
  AuthRequestResult,
  UserDto,
} from '@/libs/types/auth.types';
import type { User } from '@/libs/types/user.types';

// Mapping Utils

export const mapUserDtoToUser = (dto: UserDto): User => ({
  id: dto.id,
  email: dto.email,
  name: dto.name,
  avatarUrl: dto.avatarUrl,
  createdAt: dto.createdAt,
  updatedAt: dto.updatedAt,
});

/** Drops the tokens: only the user reaches the presentation layer. */
export const mapAuthResponse = (dto: AuthResponseDto): AuthRequestResult => ({
  user: mapUserDtoToUser(dto.user),
});

// Session Utils

/**
 * Starts a session from an auth response (login / register / refresh).
 * The access token goes to the in-memory token store; only the user goes to
 * Redux. The refresh token is an httpOnly cookie the browser manages.
 */
export const startSession = (dispatch: AppDispatch, dto: AuthResponseDto) => {
  setAccessToken(dto.accessToken);
  dispatch(saveLogin({ user: mapUserDtoToUser(dto.user) }));
};

/**
 * Ends the session locally. The `saveLogout` listener (store/listeners.ts)
 * clears the access token and drops every cached API result.
 */
export const endSession = (dispatch: AppDispatch) => {
  dispatch(saveLogout());
};
