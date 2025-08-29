import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '~/components/ui/Dialog';

// Props مبسطة متوافقة مع الاستخدام الحالي
interface ApiKeyDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (data: any) => void;
  onRevoke?: () => void;
  triggerRef?: React.RefObject<HTMLElement>;
  register?: any;
  handleSubmit?: any;
  isToolAuthenticated?: boolean;
  isUserProvided?: boolean;
  authTypes?: any[]; // إضافة authTypes
}

// Component بديل بسيط للنسخة الطبية
const ApiKeyDialog: React.FC<ApiKeyDialogProps> = ({
  isOpen,
  onOpenChange,
  onSubmit,
  onRevoke,
  isToolAuthenticated,
  isUserProvided,
  authTypes = [], // قيمة افتراضية
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>مطلوب مفتاح API</DialogTitle>
        </DialogHeader>
        <div className="p-4 text-center">
          <p className="text-sm text-gray-600 mb-4">
            هذه الميزة تتطلب إعداد مفتاح API. سيتم تطوير هذه الواجهة قريباً للنسخة الطبية.
          </p>
          <div className="flex gap-2 justify-center">
            {isUserProvided && onRevoke && (
              <button
                onClick={onRevoke}
                className="px-4 py-2 text-sm bg-red-500 text-white rounded hover:bg-red-600"
              >
                إلغاء المفتاح
              </button>
            )}
            <button
              onClick={() => onOpenChange(false)}
              className="px-4 py-2 text-sm bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              إغلاق
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ApiKeyDialog;