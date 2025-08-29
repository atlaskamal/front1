// client/src/components/Auth/AuthLayout.tsx
import { TranslationKeys, useLocalize } from '~/hooks';
import { TStartupConfig } from 'atlasx-data-provider';
import { ErrorMessage } from '~/components/Auth/ErrorMessage';
import { ThemeSelector } from '~/components';
import { Banner } from '../Banners';
import Footer from './Footer';

function AuthLayout({
  children,
  header,
  startupConfig,
  error,
}: {
  children: React.ReactNode;
  header: React.ReactNode;
  startupConfig: TStartupConfig | null | undefined;
  error: TranslationKeys | null;
  [key: string]: any;
}) {
  const localize = useLocalize();

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Banner />
      {/* Left Column: Form Section */}
      <div className="flex w-full flex-col bg-[#0C0C0C] p-6 md:w-1/2 lg:w-2/5 md:justify-center">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-12 flex items-center justify-between">
            <img
              src="/assets/logo.svg"
              className="h-8 w-auto"
              alt={localize('com_ui_logo', { 0: startupConfig?.appTitle ?? 'AtlasX' })}
            />
            <ThemeSelector />
          </div>

          <h1 className="mb-10 text-left text-2xl font-medium">{header}</h1>

          {error && <ErrorMessage>{localize(error)}</ErrorMessage>}

          {children}
        </div>
        
        <div className="mx-auto mt-auto w-full max-w-sm pt-8">
          <Footer startupConfig={startupConfig} />
        </div>
      </div>

      {/* Right Column: Background Video */}
      <div className="hidden w-full overflow-hidden bg-black md:block md:w-1/2 lg:w-3/5">
        <video autoPlay loop muted className="h-full w-full object-cover opacity-30">
          <source src="/assets/tt.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}

export default AuthLayout;
