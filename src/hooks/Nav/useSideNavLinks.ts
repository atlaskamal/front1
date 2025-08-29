import { useMemo } from 'react';
import { ArrowRightToLine, Settings2 } from 'lucide-react';
import {
  isAssistantsEndpoint,
  isAgentsEndpoint,
  isParamEndpoint,
  EModelEndpoint,
} from 'atlasx-data-provider';
import type { TInterfaceConfig, TEndpointsConfig } from 'atlasx-data-provider';
import type { NavLink } from '~/common';
import Parameters from '~/components/SidePanel/Parameters/Panel';

export default function useSideNavLinks({
  hidePanel,
  keyProvided,
  endpoint,
  endpointType,
  interfaceConfig,
  endpointsConfig,
}: {
  hidePanel: () => void;
  keyProvided: boolean;
  endpoint?: EModelEndpoint | null;
  endpointType?: EModelEndpoint | null;
  interfaceConfig: Partial<TInterfaceConfig>;
  endpointsConfig: TEndpointsConfig;
}) {
  const Links = useMemo(() => {
    const links: NavLink[] = [];

    // معاملات النموذج (مفيدة طبياً لضبط الاستجابات)
    if (
      interfaceConfig.parameters === true &&
      isParamEndpoint(endpoint ?? '', endpointType ?? '') === true &&
      !isAgentsEndpoint(endpoint) &&
      keyProvided
    ) {
      links.push({
        title: 'com_sidepanel_parameters',
        label: '',
        icon: Settings2,
        id: 'parameters',
        Component: Parameters,
      });
    }

    // إخفاء الشريط الجانبي
    links.push({
      title: 'com_sidepanel_hide_panel',
      label: '',
      icon: ArrowRightToLine,
      onClick: hidePanel,
      id: 'hide-panel',
    });

    return links;
  }, [
    endpointsConfig,
    interfaceConfig.parameters,
    keyProvided,
    endpointType,
    endpoint,
    hidePanel,
  ]);

  return Links;
}

// العناصر المحذوفة (غير طبية):
// ❌ Agent Builder - بناء وكلاء ذكية
// ❌ Prompts - قوالب المحادثات
// ❌ Memories - ذاكرة المحادثات
// ❌ Attach Files (الشريط الجانبي) - إرفاق ملفات عامة
// ❌ Bookmarks - حفظ المحادثات
// ❌ Assistant Builder - بناء مساعدين

// العناصر المحتفظ بها (مفيدة طبياً):
// ✅ Parameters - ضبط معاملات النموذج الطبي
// ✅ Hide Panel - إخفاء الشريط الجانبي