import React, {useEffect, useState, useCallback} from 'react';
import {api} from '../services/api';
import {Device} from '../types';
import {Page} from '../App';

interface Props {
    navigate: (p: Page) => void;
}

function formatDate(dt: string | null) {
    if (!dt) return '—';
    return new Date(dt).toLocaleString('en-GB', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
}

export default function DeviceList({navigate}: Props) {
    const [devices, setDevices] = useState<Device[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const load = useCallback(async () => {
        try {
            setLoading(true);
            setError('');
            const data = await api.getAllDevices();
            setDevices(data);
        } catch (e: any) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    // auto-refresh every 30s
    useEffect(() => {
        const t = setInterval(load, 30000);
        return () => clearInterval(t);
    }, [load]);

    const total = devices.length;
    const online = devices.filter(d => d.deviceStatus === 'ONLINE').length;
    const offline = devices.filter(d => d.deviceStatus === 'OFFLINE').length;
    const degraded = devices.filter(d => d.deviceStatus === 'DEGRADED').length;
    const stale = devices.filter(d => d.isStale).length;

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Device Registry</h1>
                <p className="page-subtitle">All registered network devices — auto-refreshes every 30s</p>
            </div>

            <div className="stats-bar">
                <div className="stat-card">
                    <div className="stat-label">Total</div>
                    <div className="stat-value total">{total}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Online</div>
                    <div className="stat-value online">{online}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Offline</div>
                    <div className="stat-value offline">{offline}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Degraded</div>
                    <div className="stat-value degraded">{degraded}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Stale</div>
                    <div className="stat-value stale">{stale}</div>
                </div>
            </div>

            {loading && (
                <div className="state-box">
                    <div className="spinner"/>
                </div>
            )}

            {error && (
                <div className="state-box">
                    <span className="error-msg">⚠ {error}</span>
                    <button className="btn btn-ghost" onClick={load}>Retry</button>
                </div>
            )}

            {!loading && !error && devices.length === 0 && (
                <div className="state-box">
                    <span>No devices registered yet.</span>
                    <button className="btn btn-primary" onClick={() => navigate({name: 'register'})}>
                        Register your first device
                    </button>
                </div>
            )}

            {!loading && !error && devices.length > 0 && (
                <div className="card">
                    <div className="device-table-wrap">
                        <table className="device-table">
                            <thead>
                            <tr>
                                <th>Device</th>
                                <th>Type</th>
                                <th>IP Address</th>
                                <th>Location</th>
                                <th>Status</th>
                                <th>Last Report</th>
                                <th>Stale</th>
                            </tr>
                            </thead>
                            <tbody>
                            {devices.map(device => (
                                <tr key={device.id}
                                    onClick={() => navigate({name: 'detail', deviceId: device.deviceId})}>
                                    <td><span className="device-name">{device.name}</span></td>
                                    <td><span className="device-type">{device.type}</span></td>
                                    <td><span className="ip-addr">{device.ipAddress}</span></td>
                                    <td>{device.location}</td>
                                    <td>
                      <span className={`status-badge ${device.deviceStatus}`}>
                        {device.deviceStatus}
                      </span>
                                    </td>
                                    <td><span className="timestamp">{formatDate(device.lastReport)}</span></td>
                                    <td>
                                        {device.isStale
                                            ? <span className="stale-badge">⚑ stale</span>
                                            : <span style={{color: 'var(--text3)', fontSize: 12}}>—</span>
                                        }
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}