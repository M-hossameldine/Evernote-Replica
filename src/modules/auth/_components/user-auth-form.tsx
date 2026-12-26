import { Link, useNavigate, useMatch } from 'react-router-dom';
import { useForm } from 'react-hook-form';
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
import { FieldError, FieldGroup } from '@/components/ui/field';
import { Spinner } from '@/components/ui/spinner';
import { AuthField } from './auth-field';

import VerticalLogo from '@/assets/images/logo/vertical-logo.svg';

import { AuthMode } from '@/libs/consts/auth.consts';
import { ROUTING_CONFIGS } from '@/libs/consts/routing.consts';
import { getErrorMessage } from '@/libs/consts/errors.consts';

type LoginFormValues = z.infer<typeof loginValidationSchema>;
type RegisterFormValues = z.infer<typeof registerValidationSchema>;

const LOGIN_FIELDS = ['email', 'password'] as const;
const REGISTER_FIELDS = ['name', ...LOGIN_FIELDS] as const;

export const UserAuthForm: React.FC = () => {
  // Navigation
  const navigate = useNavigate();
  const loginRouteMatch = useMatch(
    ROUTING_CONFIGS.auth.pathname({ authMode: AuthMode.LOGIN })
  );
  const isLogin = !!loginRouteMatch;

  // Form
  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<LoginFormValues | RegisterFormValues>({
    resolver: zodResolver(
      isLogin ? loginValidationSchema : registerValidationSchema
    ),
    defaultValues: {
      name: '', // not shown on login, where the schema drops it
      email: '',
      password: '',
    },
  });

  // Mutations
  const [registerMutation, { isLoading: registerLoading }] =
    useRegisterMutation();
  const [loginMutation, { isLoading: loginLoading }] = useLoginMutation();

  const isLoading = loginLoading || registerLoading;

  /**
   * Errors about a visible field go under it, anything else is shown as one
   * message under the fields.
   */
  const showRequestError = (error: ApiError) => {
    if (isEmailAlreadyUsedError(error.code)) {
      setError(
        'email',
        { type: 'server', message: getErrorMessage(error) },
        { shouldFocus: true }
      );
      return;
    }

    const fields = isLogin ? LOGIN_FIELDS : REGISTER_FIELDS;
    const fieldErrors = getFieldErrors<(typeof REGISTER_FIELDS)[number]>(
      error,
      fields
    );
    const invalidFields = fields.filter(field => fieldErrors[field]);

    if (invalidFields.length === 0) {
      setError('root', { type: 'server', message: getErrorMessage(error) });
      return;
    }
    invalidFields.forEach((field, index) =>
      setError(
        field,
        { type: 'server', message: fieldErrors[field] },
        { shouldFocus: index === 0 }
      )
    );
  };

  const clearRequestError = () => clearErrors('root');

  const submitHandler = async (
    values: LoginFormValues | RegisterFormValues
  ) => {
    const callbacks = {
      onSuccess: () => {
        navigate(ROUTING_CONFIGS.userHomePage.pathname());
      },
      onError: showRequestError,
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

        <FieldGroup className="mb-4 gap-4">
          {!isLogin && (
            <AuthField
              control={control}
              name="name"
              label="Name"
              type="text"
              autoComplete="name"
              onEdit={clearRequestError}
            />
          )}
          <AuthField
            control={control}
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            onEdit={clearRequestError}
          />
          <AuthField
            control={control}
            name="password"
            label="Password"
            type="password"
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            onEdit={clearRequestError}
          />
        </FieldGroup>

        <FieldError className="-mt-3 mb-4 text-xs" errors={[errors.root]} />

        {/* Call to action */}
        <Button
          type={isLoading ? 'button' : 'submit'}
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
            By creating an account, you are agreeing to our{' '}
            <Button
              type="button"
              variant="link"
              size="inline"
              className="text-xs text-green-600"
            >
              Terms of Service
            </Button>{' '}
            and{' '}
            <Button
              type="button"
              variant="link"
              size="inline"
              className="text-xs text-green-600"
            >
              Privacy Policy
            </Button>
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
              onClick={() => clearErrors()}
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
