// client/src/components/Auth/Registration.tsx
import React, { useState, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useOutletContext, useLocation } from 'react-router-dom';
import { Turnstile } from '@marsidev/react-turnstile';
import { useRegisterUserMutation } from 'atlasx-data-provider/react-query';
import type { TRegisterUser } from 'atlasx-data-provider';
import type { TLoginLayoutContext } from '~/common';
import SocialLoginRender from './SocialLoginRender';
import { Mail } from 'lucide-react';
import { Spinner } from '~/components';
import { useLocalize, ThemeContext } from '~/hooks';

const OptionButton = ({ icon, text, onClick }) => (
  <button type="button" onClick={onClick} className="auth-option-button">
    {icon}
    <span>{text}</span>
  </button>
);

const SignUpForm = ({ goBack, startupConfig }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<TRegisterUser>();
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const { theme } = useContext(ThemeContext);
  
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get('token');

  const registerUser = useRegisterUserMutation({
    onSuccess: () => navigate('/c/new', { replace: true }),
  });
  
  const requireCaptcha = Boolean(startupConfig?.turnstile?.siteKey);
  const validTheme = theme === 'dark' ? 'dark' : 'light';
  
  const onSubmit = (data: TRegisterUser) => {
    const payload = { 
      ...data, 
      turnstileToken, 
      token: token ?? undefined 
    };
    registerUser.mutate(payload);
  };

  const renderInput = (id, label, type, autoComplete) => (
      <div>
        <label htmlFor={id} className="mb-2 block text-sm font-light text-white">{label}</label>
        <input id={id} type={type} autoComplete={autoComplete} {...register(id)} className="auth-input" />
      </div>
  );

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {renderInput('name', 'Full name', 'text', 'name')}
        {renderInput('email', 'Email', 'email', 'email')}
        {renderInput('password', 'Password', 'password', 'new-password')}
        {renderInput('confirm_password', 'Confirm password', 'password', 'new-password')}
        
        {requireCaptcha && (
          <div className="flex justify-center py-2">
            <Turnstile
              siteKey={startupConfig.turnstile.siteKey}
              options={{ ...startupConfig.turnstile.options, theme: validTheme }}
              onSuccess={setTurnstileToken}
            />
          </div>
        )}

        <div className="space-y-4 pt-2">
            <button type="submit" disabled={isSubmitting || (requireCaptcha && !turnstileToken)} className="auth-filled-button">
                {isSubmitting ? <Spinner className="h-5 w-5" /> : 'Sign up'}
            </button>
            <button type="button" onClick={goBack} className="auth-option-button">
                Go Back
            </button>
        </div>
      </form>
    </div>
  );
};

const Registration = () => {
  const localize = useLocalize();
  const [showEmailForm, setShowEmailForm] = useState(false);
  const { startupConfig, isFetching } = useOutletContext<TLoginLayoutContext>();

  if (isFetching || !startupConfig) {
    return <div className="h-[450px]" />;
  }
  
  if (showEmailForm) {
    return <SignUpForm goBack={() => setShowEmailForm(false)} startupConfig={startupConfig} />;
  }

  return (
    <div className="space-y-3">
      {startupConfig.emailLoginEnabled && (
        <OptionButton
          icon={<Mail className="h-5 w-5 text-gray-400" />}
          text="Sign up with email"
          onClick={() => setShowEmailForm(true)}
        />
      )}
      <SocialLoginRender startupConfig={startupConfig} />
      <div className="pt-6 text-center text-sm text-gray-400">
        Already have an account?{' '}
        <a href="/login" className="font-medium text-white hover:underline">
          Sign in
        </a>
      </div>
    </div>
  );
};

export default Registration;
