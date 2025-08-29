import { useState } from 'react';
import { useForm } from 'react-hook-form';

// Hook بديل بسيط لـ useSearchApiKeyForm
export const useSearchApiKeyForm = (options: any = {}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const methods = useForm();

  const onSubmit = (data: any) => {
    console.log('Search API Key form submitted:', data);
    setIsDialogOpen(false);
  };

  const handleRevokeApiKey = () => {
    console.log('Search API Key revoked');
    setIsDialogOpen(false);
  };

  return {
    methods,
    onSubmit,
    isDialogOpen,
    setIsDialogOpen,
    handleRevokeApiKey,
  };
};

export default useSearchApiKeyForm;