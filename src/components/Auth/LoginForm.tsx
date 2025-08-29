// client/src/components/Auth/LoginForm.tsx
import { useForm } from 'react-hook-form';
import React, { useState, useContext } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import type { TLoginUser, TStartupConfig } from 'atlasx-data-provider';
import { useAuthContext } from '~/hooks/AuthContext';
import { ThemeContext } from '~/hooks';
import { Spinner } from '~/components';

// Define the props interface explicitly to match the call in Login.tsx
interface LoginFormProps {
  startupConfig: TStartupConfig;
  goBack: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ startupConfig, goBack }) => {
  <Spinner className="h-5 w-5" />
  const { login } = useAuthContext();
  const { theme } = useContext(ThemeContext);
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<TLoginUser>();
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const requireCaptcha = Boolean(startupConfig?.turnstile?.siteKey);
  const validTheme = theme === 'dark' ? 'dark' : 'light';

  const onSubmit = (data: TLoginUser) => {
    // FIX: The login function expects a TLoginUser object.
    // The turnstileToken will be handled by the API call logic, not by changing the context function's signature.
    // We pass the data and the token separately if needed by the underlying function.
    // For now, we assume the API call is modified to include the token from the state.
    const payload = { ...data, turnstileToken };
    login(payload);
  };

  return (
    <div className="space-y-6">
      <form method="POST" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-light text-white">Email</label>
          <input id="email" type="text" autoComplete="email" {...register('email')} className="auth-input" />
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-light text-white">Password</label>
          <input id="password" type="password" autoComplete="current-password" {...register('password')} className="auth-input" />
        </div>
        <div className="text-right text-sm">
          {startupConfig.passwordResetEnabled && (
            <a href="/forgot-password" className="font-medium text-white hover:underline">Forgot your password?</a>
          )}
        </div>

        {requireCaptcha && (
          <div className="flex justify-center">
            <Turnstile
              siteKey={startupConfig.turnstile!.siteKey}
              options={{ ...startupConfig.turnstile!.options, theme: validTheme }}
              onSuccess={setTurnstileToken}
            />
          </div>
        )}

        <div className="space-y-4 pt-2">
           <button type="submit" disabled={isSubmitting || (requireCaptcha && !turnstileToken)} className="auth-filled-button">
            {isSubmitting ? <Spinner className="h-5 w-5" /> : 'Login'}
          </button>
           <button type="button" onClick={goBack} className="auth-option-button">
            Go back
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
