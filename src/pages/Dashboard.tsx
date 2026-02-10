import React from 'react';

interface StatusCardProps {
  icon: string;
  title: string;
  value: string;
  description: string;
  color: string;
}

const StatusCard: React.FC<StatusCardProps> = ({ icon, title, value, description, color }) => {
  return (
    <div className="bg-gs-surface border border-gs-border rounded-2xl p-5">
      <div className="flex items-center gap-3 mb-2">
        <div className={`w-8 h-8 rounded-lg bg-${color}/10 text-${color} flex items-center justify-center`}>
          <i className={icon}></i>
        </div>
        <span className="text-xs text-gs-dim font-medium">{title}</span>
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-[10px] text-gs-dim mt-1">{description}</div>
    </div>
  );
};

interface ProjectCardProps {
  name: string;
  lastBuild: string;
  status: 'Success' | 'Failed';
}

const ProjectCard: React.FC<ProjectCardProps> = ({ name, lastBuild, status }) => {
  const isSuccess = status === 'Success';
  return (
    <div className="bg-gs-surface border border-gs-border rounded-xl p-4 hover:border-gs-dim transition-colors cursor-pointer group">
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded bg-gs-bg flex items-center justify-center text-white border border-gs-border font-bold">
            {name.charAt(0)}
          </div>
          <div>
            <h4 className="text-sm font-medium text-white group-hover:text-brand-blue">{name}</h4>
            <p className="text-xs text-gs-dim">最后构建: {lastBuild}</p>
          </div>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] bg-${isSuccess ? 'green' : 'red'}-500/10 text-${isSuccess ? 'green' : 'red'}-400 border border-${isSuccess ? 'green' : 'red'}-500/20`}>
          {status}
        </span>
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  // 获取系统信息
  const getSystemInfo = () => {
    let os = 'Unknown';
    let arch = 'Unknown';
    
    // 检测操作系统
    const userAgent = navigator.userAgent;
    const platform = navigator.platform;
    
    if (userAgent.includes('Windows') || platform.includes('Win')) {
      os = 'Windows';
    } else if (userAgent.includes('Macintosh') || platform.includes('Mac')) {
      os = 'macOS';
    } else if (userAgent.includes('Linux') || platform.includes('Linux')) {
      os = 'Linux';
    }
    
    // 检测CPU架构
    if (userAgent.includes('ARM') || platform.includes('ARM')) {
      arch = 'ARM';
    } else if (userAgent.includes('x64') || platform.includes('x64')) {
      arch = 'x64';
    } else if (userAgent.includes('x86') || platform.includes('x86')) {
      arch = 'x86';
    }
    
    return { os, arch };
  };

  const systemInfo = getSystemInfo();

  const statusCards = [
    {
      icon: 'ri-checkbox-circle-line',
      title: '构建成功率',
      value: '98.2%',
      description: '本周执行 142 次',
      color: 'green-500'
    },
    {
      icon: 'ri-time-line',
      title: '平均耗时',
      value: '42s',
      description: '较上周优化 12%',
      color: 'blue-500'
    },
    {
      icon: 'ri-shield-keyhole-line',
      title: '证书有效期',
      value: '280天',
      description: 'jade_ent_2026.p12',
      color: 'purple-500'
    },
    {
      icon: 'ri-computer-line',
      title: '系统信息',
      value: `${systemInfo.os} ${systemInfo.arch}`,
      description: '当前运行环境',
      color: 'yellow-500'
    }
  ];

  const projects = [
    {
      name: 'Jade Client Core',
      lastBuild: '2小时前',
      status: 'Success' as const
    },
    {
      name: 'Wallet Service',
      lastBuild: '昨日',
      status: 'Failed' as const
    }
  ];

  return (
    <div id="page-home" className="p-8">
      <header className="mb-8">
        <h1 className="text-2xl font-light text-white mb-1">下午好，开发者</h1>
        <p className="text-xs text-gs-dim">这是今日的构建概览与系统状态。</p>
      </header>

      <div className="grid grid-cols-4 gap-4 mb-8">
        {statusCards.map((card, index) => (
          <StatusCard
            key={index}
            icon={card.icon}
            title={card.title}
            value={card.value}
            description={card.description}
            color={card.color}
          />
        ))}
      </div>

      <h3 className="text-sm font-medium text-white mb-4">最近项目</h3>
      <div className="grid grid-cols-2 gap-4">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            name={project.name}
            lastBuild={project.lastBuild}
            status={project.status}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;