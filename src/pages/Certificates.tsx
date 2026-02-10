import React, { useState } from 'react';
import TableComponent from '../components/TableComponent';

interface Certificate {
  id: number;
  name: string;
  type: string;
  issuer: string;
  validity: string;
  status: 'Valid' | 'Expiring' | 'Expired';
}

const Certificates: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([
    {
      id: 1,
      name: 'jade_ent_2026.p12',
      type: 'PKCS #12',
      issuer: 'Jade Technologies Inc.',
      validity: '2026-02-10 - 2027-02-10',
      status: 'Valid'
    },
    {
      id: 2,
      name: 'android_release.keystore',
      type: 'Java KeyStore',
      issuer: 'Jade Mobile Team',
      validity: '2025-08-15 - 2026-08-15',
      status: 'Expiring'
    },
    {
      id: 3,
      name: 'ios_distribution.p12',
      type: 'PKCS #12',
      issuer: 'Apple Inc.',
      validity: '2024-05-20 - 2025-05-20',
      status: 'Expired'
    }
  ]);



  const handleAddCertificate = () => {
    console.log('添加证书');
    // 这里可以添加打开文件选择器的逻辑
  };

  const handleEditCertificate = (id: number) => {
    console.log('编辑证书:', id);
  };

  const handleDeleteCertificate = (id: number) => {
    console.log('删除证书:', id);
    setCertificates(certificates.filter(cert => cert.id !== id));
  };

  const handleExportCertificate = (id: number) => {
    console.log('导出证书:', id);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Valid':
        return 'text-green-400';
      case 'Expiring':
        return 'text-yellow-400';
      case 'Expired':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };



  return (
    <div id="page-certificates" className="px-8 py-6">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-xl font-normal text-white">证书管理</h2>
          <p className="text-xs text-gs-dim mt-1">管理所有构建和发布所需的证书</p>
        </div>
        <button 
          onClick={handleAddCertificate}
          className="px-4 py-2 bg-brand-blue hover:bg-brand-hover text-gs-bg font-bold text-xs rounded-lg transition-colors"
        >
          <i className="ri-add-line mr-1"></i> 添加证书
        </button>
      </header>

      <TableComponent
        dataSource={certificates}
        rowKey="id"
        searchPlaceholder="搜索证书..."
        columns={[
          {
            title: '证书名称',
            dataIndex: 'name',
            width: 180,
            render: (name) => <span className="font-mono text-white">{name}</span>
          },
          {
            title: '类型',
            dataIndex: 'type',
            width: 120,
            render: (type) => <span className="text-gs-dim">{type}</span>,
            filterable: true
          },
          {
            title: '签发者',
            dataIndex: 'issuer',
            width: 200,
            render: (issuer) => <span className="text-gs-dim">{issuer}</span>
          },
          {
            title: '有效期',
            dataIndex: 'validity',
            width: 150,
            render: (validity) => <span className="text-gs-dim">{validity}</span>
          },
          {
            title: '状态',
            dataIndex: 'status',
            width: 100,
            render: (status) => (
              <span className={`${getStatusColor(status)} font-medium`}>
                {status}
              </span>
            ),
            filterable: true
          },
          {
            title: '操作',
            dataIndex: 'id',
            width: 120,
            render: (id) => (
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => handleEditCertificate(id)}
                  className="text-gs-dim hover:text-white px-2"
                >
                  <i className="ri-edit-line"></i>
                </button>
                <button 
                  onClick={() => handleExportCertificate(id)}
                  className="text-gs-dim hover:text-white px-2"
                >
                  <i className="ri-download-line"></i>
                </button>
                <button 
                  onClick={() => handleDeleteCertificate(id)}
                  className="text-gs-dim hover:text-red-400 px-2"
                >
                  <i className="ri-delete-line"></i>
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

export default Certificates;