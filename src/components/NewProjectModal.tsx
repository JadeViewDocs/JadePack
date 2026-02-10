import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (projectName: string, template: string) => void;
}

const NewProjectModal: React.FC<NewProjectModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [projectName, setProjectName] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('Standard');

  const handleCreate = () => {
    onCreate(projectName, selectedTemplate);
    setProjectName('');
    setSelectedTemplate('Standard');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          id="modal-new-project" 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div 
            className="bg-gs-surface border border-gs-border rounded-2xl w-[480px] shadow-2xl p-6"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ 
              duration: 0.2,
              type: 'spring',
              damping: 25,
              stiffness: 300
            }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white">创建新构建项目</h3>
              <button onClick={onClose} className="text-gs-dim hover:text-white"><i className="ri-close-line text-xl"></i></button>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-gs-dim">项目名称</label>
                <input 
                  type="text" 
                  placeholder="例如: Jade Wallet Android" 
                  className="w-full bg-gs-bg border border-gs-border rounded-lg px-4 py-2.5 text-sm text-white focus:border-brand-blue outline-none"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-medium text-gs-dim">选择模板</label>
                <div className="grid grid-cols-2 gap-3">
                  <motion.div 
                    className={`border ${selectedTemplate === 'Standard' ? 'border-brand-blue bg-brand-blue/10' : 'border-gs-border bg-gs-bg'} p-3 rounded-xl cursor-pointer hover:border-gs-dim transition-colors`}
                    onClick={() => setSelectedTemplate('Standard')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`text-sm font-bold mb-1 ${selectedTemplate === 'Standard' ? 'text-brand-blue' : 'text-white'}`}>Standard</div>
                    <div className="text-[10px] text-gs-dim">通用二进制打包</div>
                  </motion.div>
                  <motion.div 
                    className={`border ${selectedTemplate === 'Android APK' ? 'border-brand-blue bg-brand-blue/10' : 'border-gs-border bg-gs-bg'} p-3 rounded-xl cursor-pointer hover:border-gs-dim transition-colors`}
                    onClick={() => setSelectedTemplate('Android APK')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`text-sm font-bold mb-1 ${selectedTemplate === 'Android APK' ? 'text-brand-blue' : 'text-white'}`}>Android APK</div>
                    <div className="text-[10px] text-gs-dim">APK 签名与对齐</div>
                  </motion.div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-8">
              <motion.button 
                onClick={onClose} 
                className="px-5 py-2 text-xs font-medium text-gs-dim hover:text-white transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                取消
              </motion.button>
              <motion.button 
                onClick={handleCreate}
                className="px-5 py-2 bg-brand-blue hover:bg-brand-hover text-gs-bg font-bold text-xs rounded-lg transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                确认创建
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NewProjectModal;