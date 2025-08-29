// client/src/components/Auth/SocialButton.tsx
import React from 'react';

const SocialButton = ({ id, enabled, serverDomain, oauthPath, Icon, label }) => {
  if (!enabled) {
    return null;
  }

  return (
    <a
      href={`${serverDomain}/oauth/${oauthPath}`}
      className="auth-option-button" // The CSS class will handle all the styling
      data-testid={id}
    >
      <Icon className="h-5 w-5 flex-shrink-0" />
      <span>{label}</span>
    </a>
  );
};

export default SocialButton;
