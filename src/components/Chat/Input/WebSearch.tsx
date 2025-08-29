import { memo, useMemo, useCallback } from 'react';
import { Globe } from 'lucide-react';
import debounce from 'lodash/debounce';
import { Constants, Permissions, PermissionTypes, LocalStorageKeys } from 'atlasx-data-provider';
import { useLocalize, useHasAccess } from '~/hooks';
import CheckboxButton from '~/components/ui/CheckboxButton';
import useLocalStorage from '~/hooks/useLocalStorageAlt';

function WebSearch({ conversationId }: { conversationId?: string | null }) {
  const localize = useLocalize();
  const key = conversationId ?? Constants.NEW_CONVO;

  const canUseWebSearch = useHasAccess({
    permissionType: PermissionTypes.WEB_SEARCH,
    permission: Permissions.USE,
  });

  const [webSearch, setWebSearch] = useLocalStorage<boolean>(
    `${LocalStorageKeys.LAST_WEB_SEARCH_TOGGLE_}${key}`,
    false,
  );

  const handleChange = useCallback(
    (_e: React.ChangeEvent<HTMLInputElement>, isChecked: boolean) => {
      setWebSearch(isChecked);
    },
    [setWebSearch],
  );

  const debouncedChange = useMemo(
    () => debounce(handleChange, 50, { leading: true }),
    [handleChange],
  );

  if (!canUseWebSearch) {
    return null;
  }

  return (
    <CheckboxButton
      className="max-w-fit"
      defaultChecked={webSearch}
      setValue={debouncedChange}
      label={localize('com_ui_search')}
      isCheckedClassName="border-blue-600/40 bg-blue-500/10 hover:bg-blue-700/10"
      icon={<Globe className="icon-md" />}
    />
  );
}

export default memo(WebSearch);