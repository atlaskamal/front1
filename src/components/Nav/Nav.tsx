import { useCallback, useEffect, useState, memo, lazy, Suspense } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { QueryKeys, Constants } from 'atlasx-data-provider';
import { useMediaQuery } from '~/hooks';
import { useChatContext } from '~/Providers';
import SearchBar from './SearchBar';
import { cn } from '~/utils';

// تأكد من أن أسماء الأيقونات هذه صحيحة لمشروعك
import { NewChatIcon, VoiceIcon, FileIcon } from '~/components/svg';

const AccountSettings = lazy(() => import('./AccountSettings'));

const NAV_WIDTH_DESKTOP = '260px';
const NAV_WIDTH_MOBILE = '320px';

const NavMask = memo(
  ({ navVisible, toggleNavVisible }: { navVisible: boolean; toggleNavVisible: () => void }) => (
    <div
      id="mobile-nav-mask-toggle"
      role="button"
      tabIndex={0}
      className={`nav-mask transition-opacity duration-200 ease-in-out ${
        navVisible ? 'active opacity-100' : 'opacity-0'
      }`}
      onClick={toggleNavVisible}
    />
  ),
);

const Nav = memo(
  ({
    navVisible,
    setNavVisible,
  }: {
    navVisible: boolean;
    setNavVisible: React.Dispatch<React.SetStateAction<boolean>>;
  }) => {
    const [navWidth, setNavWidth] = useState(NAV_WIDTH_DESKTOP);
    const isSmallScreen = useMediaQuery('(max-width: 768px)');

    const toggleNavVisible = useCallback(() => {
      setNavVisible((prev: boolean) => !prev);
    }, [setNavVisible]);

    useEffect(() => {
      setNavWidth(isSmallScreen ? NAV_WIDTH_MOBILE : NAV_WIDTH_DESKTOP);
    }, [isSmallScreen]);

    const queryClient = useQueryClient();
    const { conversation, newConversation } = useChatContext();

    const newChatHandler = (e) => {
      e.preventDefault();
      if (conversation?.conversationId === Constants.NEW_CONVO) {
        return;
      }
      queryClient.setQueryData(
        [QueryKeys.messages, conversation?.conversationId ?? Constants.NEW_CONVO],
        [],
      );
      queryClient.invalidateQueries({ queryKey: [QueryKeys.messages] });
      newConversation();
    };

    return (
      <>
        <div
          data-testid="nav"
          className={cn(
            'nav active flex h-full flex-shrink-0 transform flex-col transition-all duration-200 ease-in-out border-r border-black/10 dark:border-white/10 bg-white dark:bg-surface-primary-alt',
            navVisible ? 'w-[320px] md:w-[260px]' : 'w-0',
          )}
        >
          <div
            className={cn(
              'flex h-full w-full flex-col p-2 transition-opacity duration-200',
              navVisible ? 'opacity-100' : 'opacity-0',
            )}
          >
            <div className="flex-shrink-0">
              <img src="/assets/logo.svg" className="h-8 w-auto self-start mb-2" />
            </div>

            <div className="flex-grow overflow-y-auto">
              <nav className="flex flex-col space-y-1">
                {/* شريط البحث */}
                <div className="flex w-full items-center justify-start gap-3 rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">
                  <SearchBar />
                </div>
                
                {/* زر Chat (نشط) */}
                <button
                  onClick={newChatHandler}
                  className="flex w-full items-center justify-start gap-3 rounded-lg px-3 py-2 bg-gray-200 text-gray-900 dark:bg-gray-800 dark:text-white"
                >
                  <NewChatIcon className="h-5 w-5" />
                  <span className="truncate">Chat</span>
                </button>

                {/* زر Voice (غير نشط) */}
                <a href="#" className="flex w-full items-center justify-start gap-3 rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">
                  {/* <VoiceIcon className="h-5 w-5" /> */}
                  <span className="truncate">Voice</span>
                </a>
                
                {/* زر Files (غير نشط) */}
                <a href="#" className="flex w-full items-center justify-start gap-3 rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">
                  {/* <FileIcon className="h-5 w-5" /> */}
                  <span className="truncate">Files</span>
                </a>
              </nav>
            </div>

            <div className="flex-shrink-0">
              <Suspense fallback={null}>
                <AccountSettings />
              </Suspense>
            </div>
          </div>
        </div>

        {isSmallScreen && <NavMask navVisible={navVisible} toggleNavVisible={toggleNavVisible} />}
      </>
    );
  },
);

Nav.displayName = 'Nav';

export default Nav;