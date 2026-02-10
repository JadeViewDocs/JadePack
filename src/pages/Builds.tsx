import React, { useState } from 'react';

const Builds: React.FC = () => {
  const [inputPath, setInputPath] = useState('D:\Projects\Jade\Src');
  const [outputPath, setOutputPath] = useState('C:\Builds\Release');
  const [certPath, setCertPath] = useState('./cert/jade_release.p12');
  const [certPassword, setCertPassword] = useState('••••••••••••');
  const [isSignatureEnabled, setIsSignatureEnabled] = useState(true);

  const handleReset = () => {
    setInputPath('D:\Projects\Jade\Src');
    setOutputPath('C:\Builds\Release');
    setCertPath('./cert/jade_release.p12');
    setCertPassword('••••••••••••');
    setIsSignatureEnabled(true);
    console.log('重置参数');
  };

  const handleBuild = () => {
    console.log('开始构建', {
      inputPath,
      outputPath,
      isSignatureEnabled,
      certPath,
      certPassword
    });
  };

  return (
    <div id="page-builds" className="px-8 pb-8">
      <div className="py-6 flex items-center justify-between shrink-0 sticky top-0 bg-gs-bg z-10 border-b border-gs-border/30 mb-6">
        <h2 className="text-lg font-normal text-white">构建配置</h2>
        <div className="flex gap-2">
          <button 
            onClick={handleReset}
            className="px-4 py-1.5 bg-gs-surface hover:bg-gs-hover border border-gs-border text-xs rounded-lg transition-colors"
          >
            重置参数
          </button>
          <button 
            onClick={handleBuild}
            className="px-4 py-1.5 bg-brand-blue hover:bg-brand-hover text-gs-bg font-bold text-xs rounded-lg transition-colors flex items-center gap-2"
          >
            <i className="ri-play-fill"></i> 立即构建
          </button>
        </div>
      </div>

      <div className="max-w-4xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gs-surface border border-gs-border rounded-xl p-5 space-y-3">
            <label className="text-xs font-bold text-gs-dim uppercase">源文件目录 (Input)</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={inputPath}
                onChange={(e) => setInputPath(e.target.value)}
                className="flex-1 bg-gs-bg border border-gs-border rounded-lg px-3 py-2 text-xs text-white focus:border-brand-blue outline-none font-mono"
              />
              <button className="px-3 bg-gs-hover rounded-lg text-xs border border-gs-border">...</button>
            </div>
          </div>
          <div className="bg-gs-surface border border-gs-border rounded-xl p-5 space-y-3">
            <label className="text-xs font-bold text-gs-dim uppercase">输出目录 (Output)</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={outputPath}
                onChange={(e) => setOutputPath(e.target.value)}
                className="flex-1 bg-gs-bg border border-gs-border rounded-lg px-3 py-2 text-xs text-white focus:border-brand-blue outline-none font-mono"
              />
              <button className="px-3 bg-gs-hover rounded-lg text-xs border border-gs-border">...</button>
            </div>
          </div>
        </div>

        <div className="bg-gs-surface border border-gs-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                <i className="ri-shield-check-line text-xl"></i>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">数字签名</h3>
                <p className="text-xs text-gs-dim">为生成的二进制文件提供完整性校验</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={isSignatureEnabled}
                onChange={(e) => setIsSignatureEnabled(e.target.checked)}
              />
              <div className="w-9 h-5 bg-gs-border rounded-full peer peer-checked:bg-brand-blue after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4"></div>
            </label>
          </div>
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gs-border/50">
            <div className="space-y-2">
              <label className="text-xs text-gs-dim">证书路径 (.p12/.jks)</label>
              <input 
                type="text" 
                value={certPath}
                onChange={(e) => setCertPath(e.target.value)}
                className="w-full bg-gs-bg border border-gs-border rounded-lg px-3 py-2 text-xs text-white outline-none font-mono"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-gs-dim">证书密码</label>
              <input 
                type="password" 
                value={certPassword}
                onChange={(e) => setCertPassword(e.target.value)}
                className="w-full bg-gs-bg border border-gs-border rounded-lg px-3 py-2 text-xs text-white outline-none font-mono"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builds;