import { PageProgress } from '@/components/page-progress';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { WhatsAppFab } from '@/components/whatsapp-fab';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageProgress />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <WhatsAppFab />
    </>
  );
}
