import React, { useState } from 'react';
import { Link, useNavigate, useMatch } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';

import { useRegisterMutation, useLoginMutation } from '@/libs/apis/auth.apis';

import {
  isEmailAlreadyUsedError,
  loginValidationSchema,
  registerValidationSchema,
} from '@/modules/auth/_utils/validations';
import { getFieldErrors } from '@/store/Apis/apiErrors';
import type { ApiError } from '@/store/Apis/appApis.interfaces';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

import VerticalLogo from '@/assets/images/logo/vertical-logo.svg';

import { AuthMode } from '@/libs/consts/auth.consts';
import { ROUTING_CONFIGS } from '@/libs/consts/routing.consts';
import { getErrorMessage } from '@/libs/consts/errors.consts';

type LoginFormValues = z.infer<typeof loginValidationSchema>;
type RegisterFormValues = z.infer<typeof registerValidationSchema>;

const FORM_FIELDS = ['name', 'email', 'password'] as const;

const inputClassName =
  'w-full rounded-sm border border-gray-300 bg-white px-3 py-1 text-base leading-8 text-gray-700 shadow-even-1 outline-hidden transition-colors duration-200 ease-in-out focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200';

export const UserAuthForm: React.FC = () => {
  // Navigation
  const navigate = useNavigate();
  const loginRouteMatch = useMatch(
    ROUTING_CONFIGS.auth.pathname({ authMode: AuthMode.LOGIN })
  );
  const isLogin = !!loginRouteMatch;

  // States
  const [requestError, setRequestError] = useState<ApiError | null>(null);
  const isEmailAlreadyUsed = isEmailAlreadyUsedError(requestError?.code);
  const requestErrorMessage = requestError ? getErrorMessage(requestError) : '';

  // Form
  const { control, handleSubmit } = useForm<
    LoginFormValues | RegisterFormValues
  >({
    resolver: zodResolver(
      isLogin ? loginValidationSchema : registerValidationSchema
    ),
    defaultValues: {
      ...(isLogin ? {} : { name: '' }),
      email: '',
      password: '',
    },
  });

  // Mutations
  const [registerMutation, { isLoading: registerLoading }] =
    useRegisterMutation();
  const [loginMutation, { isLoading: loginLoading }] = useLoginMutation();

  const isLoading = loginLoading || registerLoading;

  const submitHandler = async (
    values: LoginFormValues | RegisterFormValues
  ) => {
    const callbacks = {
      onSuccess: () => {
        navigate(ROUTING_CONFIGS.userHomePage.pathname());
      },
      onError: (error: ApiError) => {
        // Server-side validation errors go under their fields; anything
        // else is shown as one message under the form.
        const fieldErrors = getFieldErrors(error, FORM_FIELDS);
        if (Object.keys(fieldErrors).length > 0) {
          // TODO: Handle backend validation errors
        } else {
          setRequestError(error);
        }
      },
    };

    if ('name' in values) {
      registerMutation({
        payload: {
          name: values.name.trim(),
          email: values.email,
          password: values.password,
        },
        ...callbacks,
      });
    } else {
      loginMutation({
        payload: { email: values.email, password: values.password },
        ...callbacks,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="relative z-10 mx-auto mt-10 h-screen w-full rounded-lg bg-white p-8 shadow-even-3 md:mt-0 md:h-auto md:w-lg"
    >
      <div className="mx-auto flex max-w-[20rem] flex-col">
        <Link
          to={ROUTING_CONFIGS.publicHomePage.pathname()}
          className="mx-auto max-w-44"
        >
          <img src={VerticalLogo} alt="Evernote Logo" />
        </Link>

        <p className="mx-auto mt-5 mb-12 text-neutral-600">
          Remember everything important.
        </p>

        {!isLogin && (
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <div className="relative mb-4">
                <input
                  {...field}
                  type="text"
                  id="name"
                  name="name"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    field.onChange(e);
                    setRequestError(null);
                  }}
                  autoComplete="name"
                  placeholder="Name"
                  className={inputClassName}
                />

                {fieldState.error ? (
                  <div className="mt-1 text-xs text-red-700">
                    {fieldState.error.message}
                  </div>
                ) : null}
              </div>
            )}
          />
        )}

        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <div className="relative mb-4">
              <input
                {...field}
                value={field.value}
                type="email"
                id="email"
                // name="email"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  field.onChange(e);
                  setRequestError(null);
                }}
                autoComplete="email"
                placeholder="Email"
                className={inputClassName}
              />

              {fieldState?.error || isEmailAlreadyUsed ? (
                <div className="mt-1 text-xs text-red-700">
                  {fieldState?.error?.message ?? requestErrorMessage}
                </div>
              ) : null}
            </div>
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <div className="relative mb-4">
              <input
                {...field}
                name="password"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  field.onChange(e);
                  setRequestError(null);
                }}
                type="password"
                id="password"
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                placeholder="Password"
                className={inputClassName}
              />

              {fieldState.error ? (
                <div className="mt-1 text-xs text-red-700">
                  {fieldState.error.message}
                </div>
              ) : null}

              {requestError && !isEmailAlreadyUsed && (
                <div className="mt-1 text-xs text-red-700">
                  {requestErrorMessage}
                </div>
              )}
            </div>
          )}
        />

        {/* Call to action */}
        <Button
          type={isLoading ? 'button' : 'submit'}
          aria-label={'Form Submit'}
          className="h-11 bg-green-500 px-6 text-lg font-normal hover:bg-green-600"
        >
          {!isLoading && (!isLogin ? 'Sign up' : 'Sign in')}
          {isLoading && <Spinner className="size-6" />}
        </Button>

        {isLogin && (
          <Button
            asChild
            variant="link"
            size="inline"
            className="mx-auto mt-4 text-sm text-green-600"
          >
            <Link to="">Forgot Password?</Link>
          </Button>
        )}

        {/* Terms & Privacy */}
        {!isLogin && (
          <p className="mt-3 text-center text-xs text-gray-500">
            By creating an account, you are agreeing to our
            <button
              aria-label={'Got to Terms of Service'}
              className="text-green-600"
            >
              Terms of Service
            </button>
            and{' '}
            <button
              aria-label="Go to Privacy Policy"
              className="text-green-600"
            >
              {' '}
              Privacy Policy
            </button>
          </p>
        )}

        {/* toggle auth form - login/register */}
        <div className="pt-8 text-center text-sm">
          <p className="text-sm text-neutral-500">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
          </p>

          <Button
            asChild
            variant="link"
            size="inline"
            className="text-green-600"
          >
            <Link
              to={ROUTING_CONFIGS.auth.pathname({
                authMode: isLogin ? AuthMode.REGISTER : AuthMode.LOGIN,
              })}
            >
              {isLogin ? 'Create account' : 'Sign in'}
            </Link>
          </Button>
        </div>
      </div>
    </form>
  );
};

export default UserAuthForm;
