import FadeIn from './FadeIn';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <FadeIn delay={0} y={-20} as="div" className="fixed left-0 right-0 top-4 z-50 flex justify-center px-4 sm:top-6">
      <nav
        className="flex items-center gap-3 rounded-full px-5 py-2.5 sm:gap-6 sm:px-7 sm:py-3 md:gap-8 md:px-9"
        style={{
          background: 'rgba(24, 24, 24, 0.65)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          boxShadow:
            '6px 6px 14px rgba(0, 0, 0, 0.55), -6px -6px 14px rgba(255, 255, 255, 0.04), inset 1px 1px 1px rgba(255, 255, 255, 0.06)',
        }}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="whitespace-nowrap text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-sm md:text-base"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </FadeIn>
  );
}
