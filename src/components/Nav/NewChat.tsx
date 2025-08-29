import { useQueryClient } from '@tanstack/react-query';
import { QueryKeys, Constants } from 'atlasx-data-provider';
import { useChatContext } from '~/Providers';
import { NewChatIcon } from '~/components/svg';

export default function NewChat({
  isCollapsed,
  isSmallScreen,
}: {
  isCollapsed: boolean;
  isSmallScreen: boolean;
}) {
  const queryClient = useQueryClient();
  const { conversation, newConversation } = useChatContext();

  const newChatHandler = () => {
    queryClient.setQueryData(
      [QueryKeys.messages, conversation?.conversationId ?? Constants.NEW_CONVO],
      [],
    );
    queryClient.invalidateQueries({ queryKey: [QueryKeys.messages] });
    newConversation();
  };

  return (
    // -> للتحكم في المسافة من الأعلى، غير قيمة "pt-24"
    <div className="px-2 ">
     <button
  onClick={newChatHandler}
  className="flex h-full w-full items-center justify-start gap-3"
  aria-label="Chat"
>
        <NewChatIcon className="h-5 w-5" />
        {!isCollapsed && !isSmallScreen && (
          <span className="truncate">New Chat</span>
        )}
      </button>
    </div>
  );
}