import { useOutletContext } from 'react-router-dom';
import { useGetStartupConfig } from '~/data-provider';
import { useMediaQuery } from '~/hooks';
import ModelSelector from './Menus/Endpoints/ModelSelector';
import { OpenSidebar } from './Menus';
import ExportAndShareMenu from './ExportAndShareMenu';
import { TemporaryChat } from './TemporaryChat';
import type { ContextType } from '~/common';

export default function Header() {
  const { data: startupConfig } = useGetStartupConfig();
  const { navVisible, setNavVisible } = useOutletContext<ContextType>();
  const isSmallScreen = useMediaQuery('(max-width: 768px)');

  return (
    <div className="sticky top-0 z-10 flex h-14 w-full items-center justify-between gap-2 bg-white p-2 font-semibold text-text-primary dark:bg-gray-901">
      {/* المجموعة اليسرى: زر القائمة واختيار النموذج */}
      <div className="flex items-center gap-2">
        <OpenSidebar navVisible={navVisible} setNavVisible={setNavVisible} />
        <ModelSelector startupConfig={startupConfig} />
      </div>

      {/* المجموعة اليمنى: بقية الأزرار */}
      <div className="flex flex-shrink-0 items-center gap-2">
        {!isSmallScreen && (
          <>
            <ExportAndShareMenu
              isSharedButtonEnabled={startupConfig?.sharedLinksEnabled ?? false}
            />
            <TemporaryChat />
          </>
        )}
      </div>
    </div>
  );
}