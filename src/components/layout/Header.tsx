import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";
import { DesktopNav } from "./DesktopNav";
import { HeaderShell } from "./HeaderShell";
import { MobileNav } from "./MobileNav";

/** Sticky site header: logo, primary navigation, call to action and mobile menu. */
export function Header() {
  const contacts = [site.contact.whatsapp, site.contact.email];
  return (
    <HeaderShell>
      <Container className="flex h-full items-center justify-between gap-6">
        <div className="origin-left transition-transform duration-300 ease-out-expo group-data-scrolled/header:scale-90">
          <Logo tone="dark" />
        </div>
        <div className="flex items-center gap-4 xl:gap-8">
          <DesktopNav items={site.nav} />
          <ButtonLink href={site.primaryCta.href} arrow className="hidden xl:inline-flex">
            {site.primaryCta.label}
          </ButtonLink>
          <MobileNav
            items={site.nav}
            cta={site.primaryCta}
            contacts={contacts}
            notice={site.previewNotice}
          />
        </div>
      </Container>
    </HeaderShell>
  );
}
