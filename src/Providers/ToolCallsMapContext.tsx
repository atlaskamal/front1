import { createContext, useContext, useMemo } from 'react';

// Hook بديل بسيط بدلاً من useToolCallsMap المحذوف
const useSimpleToolCallsMap = ({ conversationId }: { conversationId: string }) => {
  return useMemo(() => {
    // مرجع فارغ بسيط - يمكن تطويره لاحقاً للاحتياجات الطبية
    return {
      toolCallsMap: new Map(),
      setToolCallsMap: () => {},
      // أي خصائص أخرى مطلوبة يمكن إضافتها هنا
    };
  }, [conversationId]);
};

type ToolCallsMapContextType = ReturnType<typeof useSimpleToolCallsMap>;

export const ToolCallsMapContext = createContext<ToolCallsMapContextType>(
  {} as ToolCallsMapContextType,
);
export const useToolCallsMapContext = () => useContext(ToolCallsMapContext);

interface ToolCallsMapProviderProps {
  children: React.ReactNode;
  conversationId: string;
}

export function ToolCallsMapProvider({ children, conversationId }: ToolCallsMapProviderProps) {
  const toolCallsMap = useSimpleToolCallsMap({ conversationId });

  return (
    <ToolCallsMapContext.Provider value={toolCallsMap}>{children}</ToolCallsMapContext.Provider>
  );
}