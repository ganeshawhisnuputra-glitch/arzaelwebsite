import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS, SECONDARY_NAV_ITEMS } from '../../data/navigation';
import { Mail } from 'lucide-react';

interface PrimaryNavProps {
  onOpenMobileMenu: () => void;
}

export const PrimaryNavigation: React.FC<PrimaryNavProps> = ({ onOpenMobileMenu }) => {
  const navigate = useNavigate();

  const handleWriteToMe = () => {
    navigate('/letters?open=1', { state: { openLetter: true } });
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-[#050708]/90 backdrop-blur-md border-b border-[#0D4A56]/60 transition-colors">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Brand signature — protected with shrink-0 & whitespace-nowrap so never clipped */}
        <Link
          to="/"
          className="flex items-center gap-2.5 lg:gap-3 group focus:outline-none focus:ring-1 focus:ring-[#C96A73] p-1 shrink-0 whitespace-nowrap"
        >
          <span className="font-serif text-base sm:text-lg lg:text-xl tracking-widest-artist font-semibold text-[#F3EFE6] group-hover:text-[#C96A73] transition-colors">
            ARZAEL
          </span>
          <span className="hidden sm:inline-block font-sans text-[10px] text-[#C96A73]/90 tracking-widest uppercase border-l border-[#0D4A56] pl-2.5 lg:pl-3 py-0.5 font-medium">
            SELF SABOTAGE
          </span>
        </Link>

        {/* Desktop primary nav items */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-4 lg:gap-7 animate-fade-in whitespace-nowrap"
        >
          {PRIMARY_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-[11px] lg:text-xs font-sans tracking-widest-artist uppercase py-1 transition-all duration-200 focus:outline-none ${
                  isActive
                    ? 'text-[#C96A73] border-b-2 border-[#C96A73] font-semibold'
                    : 'text-[#F3EFE6]/75 hover:text-[#F3EFE6]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {SECONDARY_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-[11px] lg:text-xs font-sans tracking-widest-artist uppercase py-1 transition-all duration-200 focus:outline-none ${
                  isActive
                    ? 'text-[#C96A73] border-b-2 border-[#C96A73] font-semibold'
                    : 'text-[#F3EFE6]/55 hover:text-[#F3EFE6]/85'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Action button & Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0 animate-fade-in">
          <button
            onClick={handleWriteToMe}
            aria-label="Write to ARZAEL"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#072C2E]/90 border border-[#C96A73]/60 text-[11px] font-sans tracking-widest uppercase text-[#C96A73] hover:bg-[#C96A73] hover:text-[#050708] transition-all rounded-xs cursor-pointer font-semibold whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>WRITE TO ME</span>
          </button>

          {/* Mobile hamburger menu button */}
          <button
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="md:hidden p-2 text-[#F3EFE6]/80 hover:text-[#F3EFE6] focus:outline-none focus:ring-1 focus:ring-[#C96A73] cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};
