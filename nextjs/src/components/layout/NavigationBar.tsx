'use client';

import { useState, forwardRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@/components/ui/collapsible';
import { ChevronDown, Menu, Search, User } from 'lucide-react';
import ThemeToggle from '@/components/ui/ThemeToggle';
import SearchModal from '@/components/ui/SearchModal';
import Container from '@/components/ui/container';
import { setAttr } from '@directus/visual-editing';
import CartButton from '../CartButton';
import CartSheet from '../CartSheet';

interface NavigationBarsProps {
  logo: string;
  globals?: any;
  headerNavigation?: any;
}

const NavigationBars = forwardRef<HTMLElement, NavigationBarsProps>(
  ({ logo, globals, headerNavigation }, ref) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const directusURL = process.env.NEXT_PUBLIC_DIRECTUS_URL;
    const lightLogoUrl = logo || '/images/logo.svg';
    const darkLogoUrl = globals?.logo_dark_mode
      ? `${directusURL}/assets/${globals.logo_dark_mode}`
      : '';

    const handleLinkClick = () => {
      setMenuOpen(false);
    };

    return (
      <header
        ref={ref}
        className="sticky top-0 z-50 bg-white transition-shadow shadow-sm text-foreground"
      >
        <Container className="flex items-center justify-between px-6 py-4 gap-6">
          {/* LEFT: LOGO */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src={lightLogoUrl}
              alt={globals?.title || 'Logo'}
              width={120}
              height={40}
              className="object-contain dark:hidden"
              priority
            />
            {darkLogoUrl && (
              <Image
                src={darkLogoUrl}
                alt="Logo (Dark)"
                width={120}
                height={40}
                className="object-contain hidden dark:block"
                priority
              />
            )}
          </Link>

          {/* CENTER: DESKTOP NAVIGATION */}
          <nav
            className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-900"
            data-directus={
              headerNavigation
                ? setAttr({
                    collection: 'navigation',
                    item: headerNavigation.id,
                    fields: ['items'],
                    mode: 'modal',
                  })
                : undefined
            }
          >
            {headerNavigation?.items?.map((item: any) => (
              <div key={item.id} className="relative group">
                {item.children?.length > 0 ? (
                  <>
                    <button className="font-bold hover:text-[#003865] flex items-center gap-1">
                      {item.title}
                      <ChevronDown className="size-4 transition-transform group-hover:rotate-180" />
                    </button>
                    <div className="absolute left-0 mt-2 hidden group-hover:block bg-white rounded-lg shadow-lg py-2 z-40">
                      {item.children.map((sub: any) => (
                        <Link
                          key={sub.id}
                          href={sub.page?.permalink || sub.url || '#'}
                          className="block px-4 py-2 text-sm text-gray-800 hover:bg-gray-100"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.page?.permalink || item.url || '#'}
                    className="font-bold hover:text-[#003865] transition"
                  >
                    {item.title}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* RIGHT: ICONS (SEARCH, USER, THEME) */}
          <div className="flex items-center gap-4 text-gray-800 ms-auto">
            <SearchModal />
           
            <button aria-label="Account" className="hover:text-[#003865]">
              <User size={20} />
            </button>
       <CartButton/>
	   <CartSheet/>
          </div>

          {/* MOBILE MENU */}
          <div className="flex md:hidden">
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="link"
                  size="icon"
                  aria-label="Open menu"
                  className="dark:text-white dark:hover:text-accent"
                >
                  <Menu />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="top-full w-screen p-6 shadow-md max-w-full overflow-hidden bg-white dark:bg-gray-900"
              >
                <div className="flex flex-col gap-4">
                  {headerNavigation?.items?.map((section: any) => (
                    <div key={section.id}>
                      {section.children && section.children.length > 0 ? (
                        <Collapsible>
                          <CollapsibleTrigger className="font-heading text-nav hover:text-[#003865] w-full text-left flex items-center justify-between focus:outline-none">
                            <span>{section.title}</span>
                            <ChevronDown className="size-4 ml-1 transition-transform" />
                          </CollapsibleTrigger>
                          <CollapsibleContent className="ml-4 mt-2 flex flex-col gap-2">
                            {section.children.map((child: any) => (
                              <Link
                                key={child.id}
                                href={child.page?.permalink || child.url || '#'}
                                className="font-heading text-nav"
                                onClick={handleLinkClick}
                              >
                                {child.title}
                              </Link>
                            ))}
                          </CollapsibleContent>
                        </Collapsible>
                      ) : (
                        <Link
                          href={section.page?.permalink || section.url || '#'}
                          className="font-heading text-nav"
                          onClick={handleLinkClick}
                        >
                          {section.title}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </Container>
      </header>
    );
  },
);

NavigationBars.displayName = 'NavigationBars';
export default NavigationBars;
