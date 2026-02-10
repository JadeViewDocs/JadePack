import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Dropdown from './Dropdown';

interface TableColumn {
  title: string;
  dataIndex: string;
  width?: string | number;
  render?: (value: any, record: any) => React.ReactNode;
  valueEnum?: Record<string, string>;
  sorter?: boolean;
  filterable?: boolean;
}

interface TableComponentProps {
  dataSource: any[];
  columns: TableColumn[];
  rowKey: string;
  searchPlaceholder?: string;
}

const TableComponent: React.FC<TableComponentProps> = ({
  dataSource,
  columns,
  rowKey,
  searchPlaceholder = '搜索...'
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [sortedColumn, setSortedColumn] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'ascend' | 'descend' | null>(null);
  const filterPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterPanelRef.current && filterPanelRef.current.contains(event.target as Node)) {
        return;
      }
      setIsFilterOpen(false);
    };

    document.body.addEventListener('click', handleClickOutside);
    return () => {
      document.body.removeEventListener('click', handleClickOutside);
    };
  }, []);

  // 过滤和排序数据
  const getFilteredData = () => {
    let filtered = dataSource;

    // 搜索过滤
    if (searchTerm) {
      filtered = filtered.filter(item => {
        return Object.values(item).some(value => {
          return String(value).toLowerCase().includes(searchTerm.toLowerCase());
        });
      });
    }

    // 筛选条件过滤
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== 'All') {
        filtered = filtered.filter(item => item[key] === value);
      }
    });

    // 排序
    if (sortedColumn) {
      filtered = [...filtered].sort((a, b) => {
        if (a[sortedColumn] < b[sortedColumn]) {
          return sortOrder === 'ascend' ? -1 : 1;
        }
        if (a[sortedColumn] > b[sortedColumn]) {
          return sortOrder === 'ascend' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  };

  // 处理排序
  const handleSort = (column: string) => {
    if (sortedColumn === column) {
      if (sortOrder === 'ascend') {
        setSortOrder('descend');
      } else if (sortOrder === 'descend') {
        setSortOrder(null);
        setSortedColumn(null);
      } else {
        setSortOrder('ascend');
      }
    } else {
      setSortedColumn(column);
      setSortOrder('ascend');
    }
  };

  // 生成筛选条件
  const generateFilters = () => {
    const filterConfig: Record<string, string[]> = {};

    columns.forEach(column => {
      if (column.filterable === true) {
        const values = new Set(dataSource.map(item => item[column.dataIndex]));
        filterConfig[column.dataIndex] = Array.from(values);
      }
    });

    return filterConfig;
  };

  const filterConfig = generateFilters();

  return (
    <div className="w-full">
      {/* 搜索和筛选栏 */}
      <div className="flex gap-2 mb-4 relative">
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-gs-surface border border-gs-border rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-brand-blue flex-1"
        />
        <button
          className="px-3 py-1.5 bg-gs-surface border border-gs-border rounded-lg text-xs hover:bg-gs-hover"
          onClick={(e) => {
            e.stopPropagation();
            setIsFilterOpen(!isFilterOpen);
          }}
        >
          <i className="ri-filter-3-line"></i>
        </button>

        {/* 筛选器面板 */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full right-0 mt-2 w-64 bg-gs-surface border border-gs-border rounded-lg shadow-lg z-10 p-4"
                  ref={filterPanelRef}
                >
              <h3 className="text-sm font-medium text-white mb-3">筛选条件</h3>

              <div className="space-y-3">
                {columns.map(column => {
                  if (column.filterable === false) return null;

                  const values = filterConfig[column.dataIndex] || [];
                  if (values.length === 0) return null;

                  return (
                    <div key={column.dataIndex}>
                      <label className="block text-xs text-gs-dim mb-1">{column.title}</label>
                      <Dropdown
                    menu={{
                      items: [
                        {
                          key: 'all',
                          label: '全部',
                          onClick: () => setFilters({ ...filters, [column.dataIndex]: 'All' })
                        },
                        ...values.map((value, index) => ({
                          key: `value-${index}`,
                          label: value,
                          onClick: () => setFilters({ ...filters, [column.dataIndex]: value })
                        }))
                      ]
                    }}
                  >
                    <button
                      className="w-full bg-gs-bg border border-gs-border rounded-lg px-3 py-1.5 text-xs text-white outline-none flex justify-between items-center"
                    >
                      <span>{filters[column.dataIndex] || '全部'}</span>
                      <i className="ri-arrow-down-s-line text-xs"></i>
                    </button>
                  </Dropdown>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => {
                    setFilters({});
                    setIsFilterOpen(false);
                  }}
                  className="flex-1 px-3 py-1.5 bg-gs-bg border border-gs-border rounded-lg text-xs hover:bg-gs-hover"
                >
                  重置
                </button>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="flex-1 px-3 py-1.5 bg-brand-blue hover:bg-brand-hover text-gs-bg font-medium text-xs rounded-lg"
                >
                  应用
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 表格 */}
      <div className="border border-gs-border rounded-xl overflow-hidden bg-gs-surface">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gs-hover/50 text-xs text-gs-dim border-b border-gs-border">
              {columns.map((column, index) => (
                <th
                  key={index}
                  className={`p-4 font-medium ${column.width ? `w-${column.width}` : ''}`}
                  style={{ width: column.width }}
                >
                  <div className="flex items-center gap-1">
                    {column.title}
                    {column.sorter && (
                      <button
                        onClick={() => handleSort(column.dataIndex)}
                        className="text-xs hover:text-white"
                      >
                        {sortedColumn === column.dataIndex ? (
                          sortOrder === 'ascend' ? (
                            <i className="ri-arrow-up-s-line"></i>
                          ) : (
                            <i className="ri-arrow-down-s-line"></i>
                          )
                        ) : (
                          <i className="ri-sort-2-line"></i>
                        )}
                      </button>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm">
            {getFilteredData().map((record, index) => (
              <tr
                key={record[rowKey] || index}
                className="border-b border-gs-border/50 hover:bg-gs-hover/30 transition-colors"
              >
                {columns.map((column, index) => (
                  <td key={index} className="p-4">
                    {column.render ? (
                      column.render(record[column.dataIndex], record)
                    ) : (
                      record[column.dataIndex]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* 空状态 */}
        {getFilteredData().length === 0 && (
          <div className="text-center py-12 text-gs-dim">
            <i className="ri-file-search-line text-4xl mb-3"></i>
            <p>没有找到数据</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TableComponent;