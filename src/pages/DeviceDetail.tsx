import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Device, StatusReport } from '../types';
import { Page } from '../App';

interface Props {
    deviceId: string;
    navigate: (p: Page) => void;
}

function formatDate(dt: string | null) {
    if (!dt) return '—';
    return new Date(dt).toLocaleString('en-GB', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
}

export default function DeviceDetail({ deviceId, navigate }: Props) {
    const [device, setDevice] = useState<Device | null>(null);
    const [reports, setReports] = useState<StatusReport[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                setError('');
                const data = await api.getDeviceReport(deviceId);
                setDevice(data.device);
                setReports(data.reports);
            } catch (e: any) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        })();
    }, [deviceId]);

    if (loading) return <div className="state-box"><div className="spinner" /></div>;
    if (error)   return <div className="state-box"><span className="error-msg">⚠ {error}</span></div>;
    if (!device) return null;

    return (
        <div>
            <button className="back-btn" onClick={() => navigate({ name: 'list' })}>
                ← back to devices
            </button>

            <div className="page-header">
                <h1 className="page-title">{device.name}</h1>
                <p className="page-subtitle">Device detail — last 20 status reports</p>
            </div>

            <div className="detail-grid">
                {/* Left — device metadata */}
                <div className="card">
                    <div className="meta-row">
                        <span className="meta-label">Status</span>
                        <span>
              <span className={`status-badge ${device.deviceStatus}`}>{device.deviceStatus}</span>
                            {device.isStale && <span className="stale-badge" style={{ marginLeft: 8 }}>⚑ stale</span>}
            </span>
                    </div>
                    <div className="meta-row">
                        <span className="meta-label">Device ID</span>
                        <span className="meta-value" style={{ fontFamily: 'var(--mono)', fontSize: 13 }}>{device.id}</span>
                    </div>
                    <div className="meta-row">
                        <span className="meta-label">Type</span>
                        <span className="meta-value"><span className="device-type">{device.type}</span></span>
                    </div>
                    <div className="meta-row">
                        <span className="meta-label">IP Address</span>
                        <span className="meta-value ip-addr">{device.ipAddress}</span>
                    </div>
                    <div className="meta-row">
                        <span className="meta-label">Location</span>
                        <span className="meta-value">{device.location}</span>
                    </div>
                    <div className="meta-row">
                        <span className="meta-label">Registered At</span>
                        <span className="meta-value timestamp">{formatDate(device.createdAt)}</span>
                    </div>
                    <div className="meta-row">
                        <span className="meta-label">Last Report</span>
                        <span className="meta-value timestamp">{formatDate(device.lastReport)}</span>
                    </div>
                    <div style={{ marginTop: 20 }}>
                        <button
                            className="btn btn-ghost"
                            style={{ width: '100%', justifyContent: 'center' }}
                            onClick={() => navigate({ name: 'report', deviceId: device?.deviceId })}
                        >
                            Submit Status Report
                        </button>
                    </div>
                </div>

                {/* Right — status reports */}
                <div className="card">
                    <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text3)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Status History
            </span>
                        <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text3)' }}>
              {reports.length} / 20
            </span>
                    </div>

                    {reports.length === 0 ? (
                        <div className="state-box" style={{ padding: '40px 0' }}>
                            <span>No reports submitted yet.</span>
                        </div>
                    ) : (
                        <div className="report-list">
                            {reports.map((r) => (
                                <div className="report-item" key={r.id}>
                                    <span className={`status-badge ${r.deviceStatus}`}>{r.deviceStatus}</span>
                                    <span className={r.message ? 'report-msg' : 'report-no-msg'}>
                    {r.message || 'No message'}
                  </span>
                                    <span className="timestamp">{formatDate(r.createdAt)}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}