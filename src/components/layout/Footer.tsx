import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { FooterLinkColumn } from "@/components/ui/FooterLinkColumn";
import { getIcon } from "@/lib/icons";
import { siteConfig, footerLinks, socialLinks } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800/50 bg-zinc-950">
      <Container className="py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = getIcon(social.icon);
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-zinc-500 hover:text-zinc-100 transition-colors"
                  >
                    <Icon size={18} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Link Columns */}
          <FooterLinkColumn title="Knowledge" links={footerLinks.knowledge} />
          <FooterLinkColumn title="Company" links={footerLinks.company} />
          <FooterLinkColumn title="Contact" links={footerLinks.contact} />
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-zinc-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-zinc-600 text-xs font-mono">
              © {currentYear} {siteConfig.name}. Engineered with precision.
            </p>
            <p className="text-zinc-700 text-xs font-mono">
              built with next.js + tailwind css + bun
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
