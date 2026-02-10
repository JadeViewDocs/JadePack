import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import NewProjectModal from './components/NewProjectModal';
import Dashboard from './pages/Dashboard';
import Builds from './pages/Builds';
import History from './pages/History';
import Settings from './pages/Settings';
import Certificates from './pages/Certificates';
import Login from './pages/Login';

const AppContent: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // 初始化登录状态
  useEffect(() => {
    // 检查localStorage中是否有登录状态
    const savedAuth = localStorage.getItem('isAuthenticated');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // 初始化主题设置，跟随系统
  useEffect(() => {
    const body = document.body;
    
    // 移除所有主题类
    body.classList.remove('theme-light', 'theme-dark');
    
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
  }, []);

  // 登录处理函数
  const handleLogin = (email: string, _password: string) => {
    // 模拟登录成功
    setIsAuthenticated(true);
    // 保存登录状态到localStorage
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userEmail', email);
    // 重定向到仪表盘
    navigate('/home');
  };

  // 登出处理函数
  const handleLogout = () => {
    setIsAuthenticated(false);
    // 清除localStorage中的登录状态
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    // 重定向到登录页面
    navigate('/login');
  };

  const activeTab = location.pathname.slice(1) || 'home';

  const handleTabChange = (tab: string) => {
    navigate(`/${tab}`);
  };

  const handleNewProjectClick = () => {
    setIsNewProjectModalOpen(true);
  };

  const handleNewProjectClose = () => {
    setIsNewProjectModalOpen(false);
  };

  const handleNewProjectCreate = (projectName: string, template: string) => {
    console.log('创建新项目:', { projectName, template });
    // 这里可以添加模拟后端交互的逻辑
  };

  const variants = {
    initial: { y: "100%", filter: "blur(10px)" },
    animate: {
      y: "0%",
      filter: "blur(0px)",
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] // iOS风格的曲线动画
      },
    },
    exit: {
      y: "-80%",
      filter: "blur(0px)",
      transition: {
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] // iOS风格的曲线动画
      },
    },
  };

  return (
    <Routes>
      {/* 登录路由 */}
      <Route path="/login" element={
        <AnimatePresence mode="wait">
          {!isAuthenticated ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Login onLogin={handleLogin} />
            </motion.div>
          ) : (
            <Navigate to="/home" replace />
          )}
        </AnimatePresence>
      } />
      
      {/* 受保护的路由 */}
      <Route 
        path="/*" 
        element={
          <AnimatePresence mode="wait">
            {isAuthenticated ? (
              <motion.div
                key="app"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="h-screen w-screen flex flex-col border border-gs-border/30">
                  <Header onLogout={handleLogout} />
                  
                  <div className="flex-1 flex overflow-hidden">
                    <Sidebar 
                      activeTab={activeTab}
                      onTabChange={handleTabChange}
                      onNewProjectClick={handleNewProjectClick}
                      onLogout={handleLogout}
                    />
                    
                    <main className="flex-1 bg-gs-bg relative overflow-hidden flex flex-col">
                      <div className="flex-1 overflow-y-auto relative">
                        <AnimatePresence mode="sync">
                          <motion.div
                            key={location.pathname}
                            variants={variants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            style={{
                              position: "absolute",
                              width: "100%",
                              height: "100%",
                              top: 0,
                              left: 0,
                            }}
                          >
                            <Routes>
                              <Route path="/" element={<Dashboard />} />
                              <Route path="/home" element={<Dashboard />} />
                              <Route path="/builds" element={<Builds />} />
                              <Route path="/history" element={<History />} />
                              <Route path="/settings" element={<Settings />} />
                              <Route path="/certificates" element={<Certificates />} />
                            </Routes>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </main>
                  </div>
                  
                  <NewProjectModal 
                    isOpen={isNewProjectModalOpen}
                    onClose={handleNewProjectClose}
                    onCreate={handleNewProjectCreate}
                  />
                </div>
              </motion.div>
            ) : (
              <Navigate to="/login" replace />
            )}
          </AnimatePresence>
        }
      />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;