import { PageProgress } from '@/components/page-progress';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SiteIntro } from '@/components/site-intro';
import { StickyCta } from '@/components/sticky-cta';
import { WhatsAppFab } from '@/components/whatsapp-fab';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteIntro />
      <PageProgress />
      <SiteHeader />
      <main className="pb-16 lg:pb-0">{children}</main>
      <SiteFooter />
      <StickyCta />
      <WhatsAppFab />
    </>
  );
}
