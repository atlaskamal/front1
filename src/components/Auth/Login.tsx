// client/src/components/Auth/Login.tsx
import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { TLoginLayoutContext } from '~/common';
import { useAuthContext } from '~/hooks/AuthContext';
import { useLocalize } from '~/hooks';
import { getLoginError } from '~/utils';
import SocialLoginRender from './SocialLoginRender';
import LoginForm from './LoginForm';
import { ErrorMessage } from './ErrorMessage';
import { Mail } from 'lucide-react';

const OptionButton = ({ icon, text, onClick }) => (
  <button type="button" onClick={onClick} className="auth-option-button">
    {icon}
    <span>{text}</span>
  </button>
);

function Login() {
  const localize = useLocalize();
  const { error } = useAuthContext();
  const { startupConfig, isFetching } = useOutletContext<TLoginLayoutContext>();
  const [showEmailForm, setShowEmailForm] = useState(false);

  useEffect(() => {
    if (startupConfig) {
      const { emailLoginEnabled, googleLoginEnabled, facebookLoginEnabled, openidLoginEnabled, githubLoginEnabled, discordLoginEnabled, samlLoginEnabled } = startupConfig;
      const socialLogins = [googleLoginEnabled, facebookLoginEnabled, openidLoginEnabled, githubLoginEnabled, discordLoginEnabled, samlLoginEnabled];
      const anySocialLoginEnabled = socialLogins.some(enabled => enabled);
      if (emailLoginEnabled && !anySocialLoginEnabled) {
        setShowEmailForm(true);
      }
    }
  }, [startupConfig]);

  if (isFetching || !startupConfig) {
    return <div className="h-[350px]" />;
  }

  if (showEmailForm) {
    return <LoginForm startupConfig={startupConfig} goBack={() => setShowEmailForm(false)} />;
  }

  return (
    <div className="space-y-3">
      {error && <ErrorMessage>{localize(getLoginError(error))}</ErrorMessage>}
      
      {startupConfig.emailLoginEnabled && (
        <OptionButton
          icon={<Mail className="h-5 w-5 text-gray-400" />}
          text="Login with email"
          onClick={() => setShowEmailForm(true)}
        />
      )}

      <SocialLoginRender startupConfig={startupConfig} />

      <div className="pt-6 text-center text-sm text-gray-400">
        {localize('com_auth_no_account')}{' '}
        <a href="/register" className="font-medium text-white hover:underline">
          {localize('com_auth_sign_up')}
        </a>
      </div>
    </div>
  );
}

export default Login;
