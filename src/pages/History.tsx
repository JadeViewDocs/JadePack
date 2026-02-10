import React from 'react';
import TableComponent from '../components/TableComponent';

interface BuildHistoryItem {
  id: number;
  status: 'Success' | 'Failed';
  version: string;
  branch: string;
  completedAt: string;
  duration: string;
}

const History: React.FC = () => {

  const buildHistory: BuildHistoryItem[] = [
    {
      id: 1,
      status: 'Success',
      version: 'v2.4.0-rc1',
      branch: 'main',
      completedAt: '今天 14:20',
      duration: '45s'
    },
    {
      id: 2,
      status: 'Failed',
      version: 'v2.3.9',
      branch: 'feature/ui',
      completedAt: '昨天 18:05',
      duration: '12s'
    },
    {
      id: 3,
      status: 'Success',
      version: 'v2.3.8',
      branch: 'main',
      completedAt: '2026-02-08',
      duration: '48s'
    }
  ];

  const handleViewLogs = (id: number) => {
    console.log('查看构建日志:', id);
  };

  const handleDownload = (id: number) => {
    console.log('下载构建产物:', id);
  };

  return (
    <div id="page-history" className="px-8 py-6">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-xl font-normal text-white">构建历史日志</h2>
          <p className="text-xs text-gs-dim mt-1">保存最近 30 天的打包记录</p>
        </div>
      </header>

      <TableComponent
        dataSource={buildHistory}
        rowKey="id"
        searchPlaceholder="搜索版本号..."
        columns={[
          {
            title: '状态',
            dataIndex: 'status',
            width: 100,
            render: (status) => (
              <span className={`text-${status === 'Success' ? 'green' : 'red'}-400 flex items-center gap-1.5`}>
                <i className={`ri-${status === 'Success' ? 'checkbox-circle-fill' : 'close-circle-fill'}`}></i>
                {status}
              </span>
            ),
            filterable: true
          },
          {
            title: '版本 (Version)',
            dataIndex: 'version',
            width: 150,
            render: (version) => <span className="font-mono text-white">{version}</span>
          },
          {
            title: '分支',
            dataIndex: 'branch',
            width: 120,
            render: (branch) => (
              <span className="text-gs-dim">
                <i className="ri-git-branch-line"></i> {branch}
              </span>
            ),
            filterable: true
          },
          {
            title: '完成时间',
            dataIndex: 'completedAt',
            width: 120,
            render: (completedAt) => <span className="text-gs-dim">{completedAt}</span>
          },
          {
            title: '耗时',
            dataIndex: 'duration',
            width: 80,
            render: (duration) => <span className="text-gs-dim">{duration}</span>
          },
          {
            title: '操作',
            dataIndex: 'id',
            width: 100,
            render: (id, record) => (
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => handleViewLogs(id)}
                  className="text-gs-dim hover:text-white px-2"
                >
                  <i className="ri-file-list-line"></i>
                </button>
                <button 
                  onClick={() => handleDownload(id)}
                  className={`text-gs-dim hover:text-white px-2 ${record.status === 'Failed' ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={record.status === 'Failed'}
                >
                  <i className="ri-download-line"></i>
                </button>
              </div>
            ),
            filterable: false
          }
        ]}
      />
    </div>
  );
};

export default History;