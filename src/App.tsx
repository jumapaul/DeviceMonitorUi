import React, { useState } from 'react';
import DeviceList from './pages/DeviceList';
import DeviceDetail from './pages/DeviceDetail';
import RegisterDevice from './pages/RegisterDevice';
import SubmitReport from './pages/SubmitReport';
import './App.css';

export type Page =
    | { name: 'list' }
    | { name: 'detail'; deviceId: string }
    | { name: 'register' }
    | { name: 'report'; deviceId?: string };

export default function App() {
  const [page, setPage] = useState<Page>({ name: 'list' });

  const navigate = (p: Page) => setPage(p);

  return (
      <div className="app">
        <header className="app-header">
          <div className="header-inner">
            <div className="brand" onClick={() => navigate({ name: 'list' })}>
              <span className="brand-icon">◈</span>
              <span className="brand-name">NetWatch</span>
              <span className="brand-sub">Device Monitor</span>
            </div>
            <nav className="header-nav">
              <button
                  className={`nav-btn ${page.name === 'list' ? 'active' : ''}`}
                  onClick={() => navigate({ name: 'list' })}
              >
                All Devices
              </button>
              <button
                  className={`nav-btn ${page.name === 'register' ? 'active' : ''}`}
                  onClick={() => navigate({ name: 'register' })}
              >
                + Register
              </button>
              <button
                  className={`nav-btn ${page.name === 'report' ? 'active' : ''}`}
                  onClick={() => navigate({ name: 'report' })}
              >
                Submit Report
              </button>
            </nav>
          </div>
        </header>

        <main className="app-main">
          {page.name === 'list' && <DeviceList navigate={navigate} />}
          {page.name === 'detail' && (
              <DeviceDetail deviceId={page.deviceId} navigate={navigate} />
          )}
          {page.name === 'register' && <RegisterDevice navigate={navigate} />}
          {page.name === 'report' && (
              <SubmitReport navigate={navigate} preselectedDeviceId={page.deviceId}/>
          )}
        </main>
      </div>
  );
}