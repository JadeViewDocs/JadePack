import React from 'react';

interface NavItemProps {
  id: string;
  icon: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ id, icon, label, isActive, onClick }) => {
  return (
    <button
      id={id}
      className={`nav-item ${isActive ? 'active' : ''} w-full flex items-center gap-3 px-4 py-2.5 text-gs-dim hover:text-white hover:bg-gs-hover rounded-full transition-all text-left`}
      onClick={onClick}
    >
      <i className={`${icon} text-lg`}></i>
      <span className="text-sm">{label}</span>
    </button>
  );
};

export default NavItem;