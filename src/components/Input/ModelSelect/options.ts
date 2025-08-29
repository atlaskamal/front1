import { EModelEndpoint } from 'atlasx-data-provider';
import type { TModelSelectProps } from '~/common';
import type { FC } from 'react';

import Anthropic from './Anthropic';

export const options: { [key: string]: FC<TModelSelectProps> } = {
  [EModelEndpoint.anthropic]: Anthropic,
};

export const multiChatOptions = {
  ...options,
};
