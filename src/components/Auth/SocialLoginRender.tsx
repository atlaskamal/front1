// client/src/components/Auth/SocialLoginRender.tsx
import {
  GoogleIcon,
  FacebookIcon,
  OpenIDIcon,
  GithubIcon,
  DiscordIcon,
  AppleIcon,
  SamlIcon,
} from '~/components';
import SocialButton from './SocialButton';
import { useLocalize } from '~/hooks';
import { TStartupConfig } from 'atlasx-data-provider';

function SocialLoginRender({ startupConfig }: { startupConfig: TStartupConfig | null | undefined; }) {
  const localize = useLocalize();

  if (!startupConfig || !startupConfig.socialLoginEnabled) {
    return null;
  }

  const socialLogins = startupConfig.socialLogins || [];
  
  const providerComponents = {
    google: {
      enabled: startupConfig.googleLoginEnabled,
      component: <SocialButton key="google" enabled={startupConfig.googleLoginEnabled} serverDomain={startupConfig.serverDomain} oauthPath="google" Icon={GoogleIcon} label={"Continue with Google"} id="google" />
    },
    facebook: {
      enabled: startupConfig.facebookLoginEnabled,
      component: <SocialButton key="facebook" enabled={startupConfig.facebookLoginEnabled} serverDomain={startupConfig.serverDomain} oauthPath="facebook" Icon={FacebookIcon} label={"Continue with Facebook"} id="facebook" />
    },
    openid: {
      enabled: startupConfig.openidLoginEnabled,
      component: <SocialButton key="openid" enabled={startupConfig.openidLoginEnabled} serverDomain={startupConfig.serverDomain} oauthPath="openid" Icon={() => startupConfig.openidImageUrl ? <img src={startupConfig.openidImageUrl} alt="OpenID Logo" className="h-5 w-5" /> : <OpenIDIcon />} label={startupConfig.openidLabel} id="openid" />
    },
    github: {
      enabled: startupConfig.githubLoginEnabled,
      component: <SocialButton key="github" enabled={startupConfig.githubLoginEnabled} serverDomain={startupConfig.serverDomain} oauthPath="github" Icon={GithubIcon} label={"Continue with Github"} id="github" />
    },
    discord: {
      enabled: startupConfig.discordLoginEnabled,
      component: <SocialButton key="discord" enabled={startupConfig.discordLoginEnabled} serverDomain={startupConfig.serverDomain} oauthPath="discord" Icon={DiscordIcon} label={"Continue with Discord"} id="discord" />
    },
    apple: {
      enabled: startupConfig.appleLoginEnabled,
      component: <SocialButton key="apple" enabled={startupConfig.appleLoginEnabled} serverDomain={startupConfig.serverDomain} oauthPath="apple" Icon={AppleIcon} label={"Sign in with Apple"} id="apple" />
    },
    saml: {
      enabled: startupConfig.samlLoginEnabled,
      component: <SocialButton key="saml" enabled={startupConfig.samlLoginEnabled} serverDomain={startupConfig.serverDomain} oauthPath="saml" Icon={() => startupConfig.samlImageUrl ? <img src={startupConfig.samlImageUrl} alt="SAML Logo" className="h-5 w-5" /> : <SamlIcon />} label={startupConfig.samlLabel ?? localize('com_auth_saml_login')} id="saml" />
    },
  };
  
  const enabledProviders = socialLogins
    .map(provider => providerComponents[provider]?.enabled ? providerComponents[provider].component : null)
    .filter(Boolean);

  if (enabledProviders.length === 0) {
    return null;
  }

  return (
    <>
      <div className="relative my-4 flex items-center">
        <div className="flex-grow border-t border-gray-700"></div>
        <span className="mx-4 flex-shrink text-xs uppercase text-gray-500">OR</span>
        <div className="flex-grow border-t border-gray-700"></div>
      </div>
      <div className="space-y-3">
        {enabledProviders}
      </div>
    </>
  );
}

export default SocialLoginRender;
