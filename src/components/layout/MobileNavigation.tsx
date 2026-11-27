import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS, SECONDARY_NAV_ITEMS } from '../../data/navigation';
import { X, Mail } from 'lucide-react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNavigation: React.FC<MobileNavProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleWriteToMe = () => {
    onClose();
    navigate('/letters?open=1', { state: { openLetter: true } });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 bg-[#050708]/98 backdrop-blur-md flex flex-col justify-between p-6 pb-[120px] animate-fade-in md:hidden overflow-y-auto"
    >
      <div className="flex items-center justify-between border-b border-[#0D4A56]/60 pb-4">
        <div className="flex items-center gap-2">
          <span className="font-serif text-xl tracking-widest-artist font-semibold text-[#F3EFE6]">
            ARZAEL
          </span>
          <span className="font-sans text-[10px] text-[#C96A73] tracking-widest uppercase border border-[#C96A73]/40 px-1.5 py-0.5">
            SELF SABOTAGE
          </span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close navigation menu"
          className="p-2 text-[#F3EFE6]/70 hover:text-[#F3EFE6] focus:outline-none focus:ring-1 focus:ring-[#C96A73] cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col space-y-5 my-auto py-8">
        {PRIMARY_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `text-xl font-serif tracking-editorial transition-colors flex items-center justify-between ${
                isActive ? 'text-[#C96A73] font-bold' : 'text-[#F3EFE6]/90 hover:text-[#C96A73]'
              }`
            }
          >
            <span>{item.label}</span>
            {item.description && (
              <span className="font-sans text-[10px] text-[#F3EFE6]/50 uppercase tracking-wider">
                {item.description}
              </span>
            )}
          </NavLink>
        ))}

        <div className="pt-4 border-t border-[#0D4A56]/60 space-y-3">
          {SECONDARY_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `text-sm font-sans tracking-widest uppercase block ${
                  isActive ? 'text-[#C96A73]' : 'text-[#F3EFE6]/60 hover:text-[#F3EFE6]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Bottom action */}
      <div className="border-t border-[#0D4A56]/60 pt-6 flex flex-col items-center gap-4">
        <button
          onClick={handleWriteToMe}
          className="w-full py-3 bg-[#072C2E] border border-[#C96A73] text-xs font-sans tracking-widest uppercase text-[#C96A73] hover:bg-[#C96A73] hover:text-[#050708] flex items-center justify-center gap-2 transition-colors font-medium cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          <span>WRITE TO ME</span>
        </button>

        <div className="flex items-center gap-2 text-[#F3EFE6]/40 text-[10px] font-sans">
          <span>A PRIVATE PLACE ON THE INTERNET</span>
        </div>
      </div>
    </div>
  );
};
