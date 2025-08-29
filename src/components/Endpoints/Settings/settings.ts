import { EModelEndpoint } from 'atlasx-data-provider';
import type { FC } from 'react';
import type { TModelSelectProps } from '~/common';
// import { GoogleSettings, PluginSettings } from './MultiView'; // معطل في النسخة الطبية
// import AssistantsSettings from './Assistants'; // محذوف
import AnthropicSettings from './Anthropic';
// import BedrockSettings from './Bedrock'; // محذوف
// import OpenAISettings from './OpenAI'; // محذوف

const settings: { [key: string]: FC<TModelSelectProps> | undefined } = {
  // [EModelEndpoint.assistants]: AssistantsSettings, // معطل في النسخة الطبية
  // [EModelEndpoint.azureAssistants]: AssistantsSettings, // معطل في النسخة الطبية
  // [EModelEndpoint.agents]: OpenAISettings, // معطل في النسخة الطبية
  // [EModelEndpoint.openAI]: OpenAISettings, // معطل في النسخة الطبية
  // [EModelEndpoint.custom]: OpenAISettings, // معطل في النسخة الطبية
  // [EModelEndpoint.azureOpenAI]: OpenAISettings, // معطل في النسخة الطبية
  [EModelEndpoint.anthropic]: AnthropicSettings, // متاح مؤقتاً حتى إضافة BioGPT
  // [EModelEndpoint.bedrock]: BedrockSettings, // معطل في النسخة الطبية
};

export const getSettings = () => {
  return {
    settings,
    multiViewSettings: {
      // [EModelEndpoint.google]: GoogleSettings, // معطل في النسخة الطبية
      // [EModelEndpoint.gptPlugins]: PluginSettings, // معطل في النسخة الطبية
    },
  };
};