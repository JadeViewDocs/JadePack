import React from 'react';

interface HeaderProps {
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="h-[40px] flex items-center justify-between bg-gs-bg app-drag shrink-0 z-50">
      <div className="flex items-center px-4 gap-3 h-full">
        <img src="https://jade.run/logo/dark.svg" className="h-4 w-auto opacity-90" />
        <span className="text-xs text-gs-dim tracking-wide font-medium pt-0.5">Jade Build Console</span>
      </div>
      <div className="flex items-center h-full no-drag">
        {onLogout && (
          <div 
            className="px-4 h-full flex items-center cursor-pointer hover:bg-gs-hover transition-colors"
            onClick={onLogout}
          >
            <i className="ri-logout-box-r-line text-gs-dim hover:text-red-400"></i>
          </div>
        )}
        <div className="win-control"><i className="ri-subtract-line"></i></div>
        <div className="win-control"><i className="ri-checkbox-blank-line text-[10px]"></i></div>
        <div className="win-control win-close text-lg"><i className="ri-close-line"></i></div>
      </div>
    </header>
  );
};

export default Header;