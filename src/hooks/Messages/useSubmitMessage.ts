import { useCallback } from 'react';
import { useChatContext, useChatFormContext } from '~/Providers';

export default function useSubmitMessage() {
  const methods = useChatFormContext();
  const { ask, getMessages, setMessages, latestMessage } = useChatContext();

  const submitMessage = useCallback(
    (data?: { text: string }) => {
      if (!data) {
        return console.warn('No data provided to submitMessage');
      }
      const rootMessages = getMessages();
      const isLatestInRootMessages = rootMessages?.some(
        (message) => message.messageId === latestMessage?.messageId,
      );
      if (!isLatestInRootMessages && latestMessage) {
        setMessages([...(rootMessages || []), latestMessage]);
      }

      ask({
        text: data.text,
      });

      methods.reset();
    },
    [ask, methods, setMessages, getMessages, latestMessage],
  );

  return { submitMessage };
}