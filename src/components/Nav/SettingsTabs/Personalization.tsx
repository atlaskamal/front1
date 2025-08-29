import { useLocalize } from '~/hooks';

interface PersonalizationProps {
  hasAnyPersonalizationFeature: boolean;
}

export default function Personalization({
  hasAnyPersonalizationFeature,
}: PersonalizationProps) {
  const localize = useLocalize();

  if (!hasAnyPersonalizationFeature) {
    return (
      <div className="flex flex-col gap-3 text-sm text-text-primary">
        <div className="text-text-secondary">{localize('com_ui_no_personalization_available')}</div>
      </div>
    );
  }

  // The main feature "Memories" was removed.
  // You can add new personalization options here in the future.
  return (
    <div className="flex flex-col gap-3 text-sm text-text-primary">
       <div className="text-text-secondary">{localize('com_ui_no_personalization_available')}</div>
    </div>
  );
}