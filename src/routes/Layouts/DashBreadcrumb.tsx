import { useMemo, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '~/components/ui';
import { useLocalize, useCustomLink } from '~/hooks';
import { useDashboardContext } from '~/Providers';

const getConversationId = (prevLocationPath: string) => {
  if (!prevLocationPath || prevLocationPath.includes('/d/')) {
    return 'new';
  }
  const lastPathnameParts = prevLocationPath.split('/');
  return lastPathnameParts[lastPathnameParts.length - 1];
};

export default function DashBreadcrumb() {
  const localize = useLocalize();
  const { prevLocationPath } = useDashboardContext();
  const lastConversationId = useMemo(() => getConversationId(prevLocationPath), [prevLocationPath]);

  const clickCallback = useCallback(() => {
    // This callback is now empty but preserved for the link handler structure
  }, []);

  const chatLinkHandler = useCustomLink('/c/' + lastConversationId, clickCallback);

  return (
    <div className="mr-2 mt-2 flex h-10 items-center justify-between">
      <Breadcrumb className="mt-1 px-2 dark:text-gray-200">
        <BreadcrumbList>
          <BreadcrumbItem className="hover:dark:text-white">
            <BreadcrumbLink
              onClick={chatLinkHandler}
              className="cursor-pointer transition-colors hover:text-text-primary"
            >
              {localize('com_ui_chat')}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="text-text-secondary">
              {localize('com_ui_dashboard')}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-center justify-center gap-2">
        {/* يمكن إضافة إعدادات طبية هنا لاحقاً */}
      </div>
    </div>
  );
}