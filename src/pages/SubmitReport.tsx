import React, {useEffect, useState} from 'react';
import {api} from '../services/api';
import {Device, DeviceStatus} from '../types';
import {Page} from '../App';

interface Props {
    navigate: (p: Page) => void;
    preselectedDeviceId?: string
}

const STATUSES: DeviceStatus[] = ['ONLINE', 'OFFLINE', 'DEGRADED'];

export default function SubmitReport({navigate, preselectedDeviceId}: Props) {
    const [devices, setDevices] = useState<Device[]>([]);
    const [form, setForm] = useState(
        {
            deviceId: preselectedDeviceId ?? '',
            status: '' as DeviceStatus | '', message: ''
        });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (preselectedDeviceId) {
            setForm(f => ({...f, deviceId: preselectedDeviceId}));
        }
        api.getAllDevices()
            .then(setDevices)
            .catch(e => setError(e.message))
            .finally(() => setFetching(false));
    }, [preselectedDeviceId]);

    const set = (field: string) =>
        (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
            setForm(f => ({...f, [field]: e.target.value}));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        if (!form.deviceId || !form.status) {
            setError('Device and status are required.');
            return;
        }
        try {
            setLoading(true);
            await api.submitReport({
                deviceId: form.deviceId,
                deviceStatus: form.status as DeviceStatus,
                message: form.message || undefined,
            });
            const device = devices.find(d => d.deviceId === form.deviceId);
            setSuccess(`Report submitted for "${device?.name ?? 'device'}".`);
            setForm({deviceId: '', status: '', message: ''});
            setTimeout(() => navigate({name: 'list'}), 1500);
        } catch (e: any) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{maxWidth: 560}}>
            <button className="back-btn" onClick={() => navigate({name: 'list'})}>
                ← back to devices
            </button>

            <div className="page-header">
                <h1 className="page-title">Submit Report</h1>
                <p className="page-subtitle">Submit a status report for a registered device</p>
            </div>

            <div className="card">
                {fetching ? (
                    <div className="state-box" style={{padding: '40px 0'}}>
                        <div className="spinner"/>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="form-grid">
                            <div className="form-group full">
                                <label htmlFor="deviceId">Device</label>
                                <select id="deviceId" value={form.deviceId} onChange={set('deviceId')}
                                        disabled={!!preselectedDeviceId}
                                >
                                    <option value="">Select device…</option>
                                    {devices.map(d => (
                                        <option key={d.deviceId} value={d.deviceId}>
                                            {d.name} — {d.type} ({d.ipAddress})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group full">
                                <label htmlFor="status">Status</label>
                                <select id="status" value={form.status} onChange={set('status')}>
                                    <option value="">Select status…</option>
                                    {STATUSES.map(s => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group full">
                                <label htmlFor="message">Diagnostic Message <span
                                    style={{color: 'var(--text3)', fontWeight: 400}}>(optional)</span></label>
                                <textarea
                                    id="message"
                                    placeholder="e.g. High CPU usage detected, packet loss 3%…"
                                    value={form.message}
                                    onChange={set('message')}
                                />
                            </div>
                        </div>

                        {error && <p className="error-msg" style={{marginTop: 16}}>⚠ {error}</p>}
                        {success && <p className="success-msg" style={{marginTop: 16}}>✓ {success}</p>}

                        <div style={{marginTop: 24, display: 'flex', gap: 12}}>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Submitting…' : 'Submit Report'}
                            </button>
                            <button type="button" className="btn btn-ghost" onClick={() => navigate({name: 'list'})}>
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}