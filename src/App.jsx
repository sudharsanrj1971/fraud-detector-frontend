import { useState } from 'react';
import { Layout, Menu } from 'antd';
import {
  ScanOutlined,
  HistoryOutlined,
  SafetyCertificateOutlined,
  AlertOutlined,
  SafetyOutlined,
} from '@ant-design/icons';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';

import ScannerPage from './pages/ScannerPage';
import HistoryPage from './pages/HistoryPage';
import SafetyTipsPage from './pages/SafetyTipsPage';
import ReportPage from './pages/ReportPage';

const { Sider, Content } = Layout;

const menuItems = [
  {
    key: '/',
    icon: <ScanOutlined />,
    label: 'Fraud Scanner',
  },
  {
    key: '/history',
    icon: <HistoryOutlined />,
    label: 'Scan History',
  },
  {
    key: '/safety-tips',
    icon: <SafetyCertificateOutlined />,
    label: 'Safety Tips',
  },
  {
    key: '/report',
    icon: <AlertOutlined />,
    label: 'Report Scams',
  },
];

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        className="app-sider"
        width={260}
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        collapsedWidth={0}
        trigger={null}
      >
        <div className="app-logo" style={{ opacity: collapsed ? 0 : 1, transition: 'opacity 0.2s' }}>
          <SafetyOutlined style={{ fontSize: 36, color: '#3b82f6', marginBottom: 8 }} />
          <h2>Fraud Detector</h2>
          <p>AI-Powered Protection</p>
        </div>

        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ marginTop: 12 }}
        />

        <div style={{
          position: 'absolute',
          bottom: 24,
          left: 0,
          right: 0,
          textAlign: 'center',
          padding: '0 16px',
          opacity: collapsed ? 0 : 1,
          transition: 'opacity 0.2s',
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #eff6ff, #f5f3ff)',
            borderRadius: 12,
            padding: '16px 12px',
            fontSize: 12,
            color: '#64748b',
            lineHeight: 1.5,
          }}>
            <SafetyOutlined style={{ fontSize: 20, color: '#3b82f6', display: 'block', marginBottom: 8 }} />
            <strong style={{ color: '#334155' }}>Stay Protected</strong>
            <br />
            Always verify scholarships through official university portals.
          </div>
        </div>
      </Sider>

      <Layout>
        <Content className="app-content">
          <Routes>
            <Route path="/" element={<ScannerPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/safety-tips" element={<SafetyTipsPage />} />
            <Route path="/report" element={<ReportPage />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
}

export default App;
