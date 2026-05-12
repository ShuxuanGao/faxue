import React, { useState } from 'react';
import Home from './components/Home';
import CaseLibrary from './components/CaseLibrary';
import LegalQA from './components/LegalQA';
import IPManagement from './components/IPManagement';
import Visualization from './components/Visualization';

const navItems = [
  { key: 'home', label: '首页' },
  { key: 'cases', label: '案例库' },
  { key: 'qa', label: '法律问答' },
  { key: 'ip', label: '知识产权管理' },
  { key: 'visualization', label: '数据可视化' }
];

// App coordinates the platform shell, navigation and shared legal domain state.
export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [domain, setDomain] = useState('civil');

  const renderPage = () => {
    if (activePage === 'cases') {
      return <CaseLibrary domain={domain} setDomain={setDomain} />;
    }

    if (activePage === 'qa') {
      return <LegalQA />;
    }

    if (activePage === 'ip') {
      return <IPManagement />;
    }

    if (activePage === 'visualization') {
      return <Visualization />;
    }

    return <Home domain={domain} setDomain={setDomain} onNavigate={setActivePage} />;
  };

  return (
    <div className="app-shell">
      <nav className="navbar navbar-expand-lg glass-nav sticky-top">
        <div className="container app-container">
          <button className="navbar-brand brand-button" type="button" onClick={() => setActivePage('home')}>
            <span className="brand-mark">法</span>
            综合法学知识平台
          </button>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="切换导航"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="mainNavbar">
            <div className="navbar-nav ms-auto gap-lg-2">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  className={`nav-link nav-button ${activePage === item.key ? 'active' : ''}`}
                  type="button"
                  onClick={() => setActivePage(item.key)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main>{renderPage()}</main>
    </div>
  );
}
