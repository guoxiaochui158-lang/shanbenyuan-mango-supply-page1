import { useState } from "react";

type HeaderProps = {
  brandName: string;
  navItems: Array<{ label: string; href: string }>;
};

export default function Header({ brandName, navItems }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-leaf-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label={`${brandName}首页`}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-leaf-700 text-sm font-bold text-white">膳</span>
          <span>
            <span className="block text-base font-semibold text-leaf-900">{brandName}</span>
            <span className="block text-xs text-earth-500">广西产地水果供应</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="主导航">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded px-3 py-2 text-sm font-medium text-earth-500 hover:bg-leaf-50 hover:text-leaf-700">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="rounded border border-leaf-100 px-3 py-2 text-sm font-medium text-leaf-700 lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          导航
        </button>
      </div>

      {isOpen ? (
        <nav id="mobile-nav" className="border-t border-leaf-100 bg-white px-4 py-3 lg:hidden" aria-label="移动端导航">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded border border-leaf-100 bg-leaf-50 px-3 py-2 text-sm font-medium text-leaf-700"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
