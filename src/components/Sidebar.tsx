import React from 'react';
import NavItem from './NavItem';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNewProjectClick: () => void;
  onLogout?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, onNewProjectClick, onLogout }) => {
  return (
    <aside className="w-[240px] bg-gs-surface flex flex-col py-3 shrink-0 border-r border-gs-border/30">
      <div className="px-3 mb-6">
        <button 
          onClick={onNewProjectClick}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gs-hover hover:bg-gs-border rounded-xl transition-all border border-gs-border/50 group"
        >
          <i className="ri-add-line text-lg text-brand-blue group-hover:scale-110 transition-transform"></i>
          <span className="text-sm font-medium text-brand-blue">新建项目</span>
        </button>
      </div>

      <nav className="flex-1 px-2 space-y-1">
        <NavItem
          id="nav-home"
          icon="ri-dashboard-3-line"
          label="仪表盘 (Home)"
          isActive={activeTab === 'home'}
          onClick={() => onTabChange('home')}
        />
        <NavItem
          id="nav-builds"
          icon="ri-hammer-line"
          label="我的构建"
          isActive={activeTab === 'builds'}
          onClick={() => onTabChange('builds')}
        />
        <NavItem
          id="nav-history"
          icon="ri-history-line"
          label="构建历史"
          isActive={activeTab === 'history'}
          onClick={() => onTabChange('history')}
        />
        <NavItem
          id="nav-certificates"
          icon="ri-shield-keyhole-line"
          label="证书管理"
          isActive={activeTab === 'certificates'}
          onClick={() => onTabChange('certificates')}
        />
        <div className="my-2 border-t border-gs-border/50 mx-4"></div>
        <NavItem
          id="nav-settings"
          icon="ri-settings-3-line"
          label="设置"
          isActive={activeTab === 'settings'}
          onClick={() => onTabChange('settings')}
        />
      </nav>

      <div className="p-4 border-t border-gs-border/30">
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gs-hover cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-brand-blue/20 flex items-center justify-center text-brand-blue font-bold text-xs">
            AD
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="text-xs font-medium text-white">Administrator</div>
            <div className="text-[10px] text-gs-dim truncate">Pro License</div>
          </div>
          <i 
            className="ri-logout-box-r-line text-gs-dim hover:text-red-400 cursor-pointer"
            onClick={onLogout}
          ></i>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;