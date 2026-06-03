import React, { useState } from 'react';
import { api } from '../services/api';
import { Page } from '../App';

interface Props {
    navigate: (p: Page) => void;
}

const DEVICE_TYPES = ['CPE', 'ROUTER', 'SWITCH', 'ACCESS_POINT', 'FIREWALL', 'ONT'];

export default function RegisterDevice({ navigate }: Props) {
    const [form, setForm] = useState({
        name: '',
        type: '',
        ipAddress: '',
        location: '',
        deviceId: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError]     = useState('');
    const [success, setSuccess] = useState('');

    const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm(f => ({ ...f, [field]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        if (!form.name || !form.type || !form.ipAddress || !form.location || !form.deviceId) {
            setError('All fields are required.');
            return;
        }
        try {
            setLoading(true);
            const device = await api.registerDevice(form);
            setSuccess(`Device "${device.name}" registered successfully.`);
            setForm({ name: '', type: '', ipAddress: '', location: '', deviceId: '' });
            setTimeout(() => navigate({ name: 'list' }), 1500);
        } catch (e: any) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: 640 }}>
            <button className="back-btn" onClick={() => navigate({ name: 'list' })}>
                ← back to devices
            </button>

            <div className="page-header">
                <h1 className="page-title">Register Device</h1>
                <p className="page-subtitle">Add a new network device to the monitoring system</p>
            </div>

            <div className="card">
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="deviceId">Device ID</label>
                            <input
                                id="deviceId"
                                type="text"
                                placeholder="e.g. a1b2c3d4-e5f6-7890-abcd-ef1234567890"
                                value={form.deviceId}
                                onChange={set('deviceId')}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="name">Device Name</label>
                            <input
                                id="name"
                                type="text"
                                placeholder="e.g. Core-Router-01"
                                value={form.name}
                                onChange={set('name')}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="type">Device Type</label>
                            <select id="type" value={form.type} onChange={set('type')}>
                                <option value="">Select type…</option>
                                {DEVICE_TYPES.map(t => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="ipAddress">IP Address</label>
                            <input
                                id="ipAddress"
                                type="text"
                                placeholder="e.g. 192.168.1.10"
                                value={form.ipAddress}
                                onChange={set('ipAddress')}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="location">Location / Site</label>
                            <input
                                id="location"
                                type="text"
                                placeholder="e.g. Data Centre — Rack B3"
                                value={form.location}
                                onChange={set('location')}
                            />
                        </div>
                    </div>

                    {error && <p className="error-msg" style={{marginTop: 16}}>⚠ {error}</p>}
                    {success && <p className="success-msg" style={{marginTop: 16}}>✓ {success}</p>}

                    <div style={{marginTop: 24, display: 'flex', gap: 12}}>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Registering…' : 'Register Device'}
                        </button>
                        <button type="button" className="btn btn-ghost" onClick={() => navigate({ name: 'list' })}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}