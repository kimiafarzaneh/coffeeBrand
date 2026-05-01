import "@/styles/globals.css";
import "@/styles/fonts.css";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Music2,
} from "lucide-react";
import { fetchSiteData } from "@/lib/directus/fetchers";
import NavigationBars from "@/components/layout/NavigationBar";



export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { globals, headerNavigation, footerNavigation } = await fetchSiteData();

  const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL;
  const logo = globals?.logo
    ? `${DIRECTUS_URL}/assets/${globals.logo}`
    : "/images/logo.svg";
  const social = globals?.social_links || [];

  const renderFooterItems = (items: any[]) => {
    if (!items?.length) return null;

    return (
      <ul className="space-y-2">
        {items.map((item) => {
          const href = item.page?.permalink || item.url || "#";
          return (
            <li key={item.id}>
              <Link href={href} className="hover:underline">
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-[#e3ecf1]">
        {/* HEADER */}
        <NavigationBars
          logo={logo}
          globals={globals}
          headerNavigation={headerNavigation}
        />

        {/* MAIN CONTENT */}
        <main className="flex-1">{children}</main>
       

        {/* FOOTER */}
        <footer className="bg-white rounded-t-3xl ">
          <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* LEFT: Site Info */}
            <div>
              <h2 className="text-2xl font-bold text-[#003865]">
                {globals?.title || "Our Coffee"}
              </h2>
              {globals?.description && (
                <p className="text-sm text-gray-600 my-3 max-w-xs">
                  {globals.description}
                </p>
              )}

              {/* SOCIAL ICONS */}
              <div className="flex gap-3 text-[#003865] mt-4">
                {Array.isArray(social) &&
                  social.map((s: any) => {
                    const service = s.service?.toLowerCase();
                    const url = s.url || "#";

                    const Icon =
                      service === "facebook"
                        ? Facebook
                        : service === "instagram"
                        ? Instagram
                        : service === "youtube"
                        ? Youtube
                        : service === "twitter" || service === "x"
                        ? Twitter
                        : service === "tiktok"
                        ? Music2
                        : null;

                    if (!Icon) return null;

                    return (
                      <Link
                        key={service}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#003865] transition"
                      >
                        <Icon size={20} />
                      </Link>
                    );
                  })}
              </div>
            </div>

            {/* CENTER: Image */}
            <div className="flex justify-center items-center">
              <Image
                src="/images/footer-img.svg"
                alt="Footer Illustration"
                width={150}
                height={150}
              />
            </div>

            {/* RIGHT: Footer Navigation */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-6 text-sm">
              {footerNavigation?.items?.map((section: any) => (
                <div key={section.id}>
                  <h3 className="font-semibold mb-3">{section.title}</h3>
                  {renderFooterItems(section.children || [section])}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-300 py-4 text-center text-xs text-gray-600">
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms & Conditions</Link>
              <span>
                © {new Date().getFullYear()} {globals?.title || "Coffee Inc."}.
                All Rights Reserved.
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
