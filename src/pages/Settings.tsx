import React, { useState, useEffect } from 'react';

import { motion } from 'framer-motion';
import Dropdown from '../components/Dropdown';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ checked, onChange }) => {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input 
        type="checkbox" 
        className="sr-only peer" 
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <div className="w-10 h-5 bg-gray-300 rounded-full peer peer-checked:bg-blue-500 relative">
        <motion.div
          className="absolute top-[2px] left-[2px] bg-white rounded-full h-4 w-4"
          animate={{ x: checked ? 20 : 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        />
      </div>
    </label>
  );
};

const Settings: React.FC = () => {
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [themeMode, setThemeMode] = useState('System');

  useEffect(() => {
    console.log('主题模式已切换:', themeMode);
    // 实际的主题切换逻辑
    const body = document.body;
    
    // 移除所有主题类
    body.classList.remove('theme-light', 'theme-dark');
    
    // 根据选择的主题设置相应的类
    if (themeMode === 'Dark') {
      body.classList.add('theme-dark');
      body.style.backgroundColor = '#131314';
      body.style.color = '#e3e3e3';
    } else if (themeMode === 'Light') {
      body.classList.add('theme-light');
      body.style.backgroundColor = '#ffffff';
      body.style.color = '#333333';
    } else {
      // 跟随系统设置
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        body.classList.add('theme-dark');
        body.style.backgroundColor = '#131314';
        body.style.color = '#e3e3e3';
      } else {
        body.classList.add('theme-light');
        body.style.backgroundColor = '#ffffff';
        body.style.color = '#333333';
      }
    }
  }, [themeMode]);

  const handleManageSubscription = () => {
    console.log('管理订阅与授权');
  };

  return (
    <div id="page-settings" className="px-8 py-6">
      <h2 className="text-xl font-normal text-white mb-6">系统设置</h2>
      
      <div className="max-w-2xl space-y-8">
        <section>
          <h3 className="text-xs font-bold text-brand-blue uppercase mb-4">通用 (General)</h3>
          <div className="bg-gs-surface border border-gs-border rounded-xl">
            <div className="p-4 flex items-center justify-between">
              <div>
                <div className="text-sm text-white">自动检查更新</div>
                <div className="text-xs text-gs-dim mt-0.5">启动时检查 Jade Client 新版本</div>
              </div>
              <ToggleSwitch 
                checked={autoUpdate}
                onChange={setAutoUpdate}
              />
            </div>
            <div className="p-4 flex items-center justify-between border-t border-gs-border/50">
              <div>
                <div className="text-sm text-white">主题设置</div>
                <div className="text-xs text-gs-dim mt-0.5">当前: {themeMode}</div>
              </div>
              <Dropdown
                menu={{
                  items: [
                    {
                      key: 'dark',
                      label: 'Dark',
                      onClick: () => setThemeMode('Dark')
                    },
                    {
                      key: 'light',
                      label: 'Light',
                      onClick: () => setThemeMode('Light')
                    },
                    {
                      key: 'system',
                      label: 'System',
                      onClick: () => setThemeMode('System')
                    }
                  ]
                }}
              >
                <button className="bg-gs-bg border border-gs-border text-xs text-white rounded px-2 py-1 outline-none flex items-center gap-1 w-32 justify-between">
                  <span>{themeMode}</span>
                  <i className="ri-arrow-down-s-line text-xs"></i>
                </button>
              </Dropdown>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold text-brand-blue uppercase mb-4">账户 (Account)</h3>
          <div className="bg-gs-surface border border-gs-border rounded-xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gs-bg border border-gs-border flex items-center justify-center text-xl font-bold">AD</div>
              <div>
                <div className="text-base font-bold text-white">Admin User</div>
                <div className="text-xs text-gs-dim">admin@jade.io</div>
                <div className="mt-2 text-[10px] bg-brand-blue/20 text-brand-blue px-2 py-0.5 rounded inline-block">Enterprise Plan</div>
              </div>
            </div>
            <button 
              onClick={handleManageSubscription}
              className="w-full py-2 border border-gs-border rounded-lg text-xs text-gs-dim hover:bg-gs-hover hover:text-white transition-colors"
            >
              管理订阅与授权
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;