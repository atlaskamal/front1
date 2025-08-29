import throttle from 'lodash/throttle';
import { Constants } from 'atlasx-data-provider';
import { useEffect, useRef, useCallback } from 'react';
import type { TMessage } from 'atlasx-data-provider';
import { useChatContext } from '~/Providers';
import { getTextKey, logger } from '~/utils';

export default function useMessageProcess({ message }: { message?: TMessage | null }) {
  const latestText = useRef<string | number>('');
  const hasNoChildren = (message?.children?.length ?? 0) === 0;

  const {
    conversation,
    latestMessage,
    setAbortScroll,
    setLatestMessage,
    isSubmitting,
  } = useChatContext();

  useEffect(() => {
    const convoId = conversation?.conversationId;
    if (convoId === Constants.NEW_CONVO || !message || !hasNoChildren) {
      return;
    }

    const textKey = getTextKey(message, convoId);

    if (
      textKey !== latestText.current ||
      (convoId != null &&
        latestText.current &&
        convoId !== latestText.current.split(Constants.COMMON_DIVIDER)[2])
    ) {
      latestText.current = textKey;
      setLatestMessage({ ...message });
    }
  }, [hasNoChildren, message, setLatestMessage, conversation?.conversationId]);

  const handleScroll = useCallback(
    () => {
      throttle(() => {
        if (isSubmitting) {
          setAbortScroll(true);
        } else {
          setAbortScroll(false);
        }
      }, 500)();
    },
    [isSubmitting, setAbortScroll],
  );

  return {
    handleScroll,
    conversation,
    isSubmitting,
    latestMessage,
  };
}