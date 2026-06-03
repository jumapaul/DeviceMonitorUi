import {AddDeviceRequest, Device, DeviceDetailResponse, StatusReport, SubmitReportRequest} from '../types';

const BASE_URL = 'http://localhost:8080/api/v1/';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, {
        headers: {'Content-Type': 'application/json'},
        ...options,
    });
    if (!res.ok) {
        const error = await res.json().catch(() => ({message: 'Request failed'}));
        throw new Error(error.message || `HTTP ${res.status}`);
    }
    return res.json();
}

export const api = {
    registerDevice: (data: AddDeviceRequest) =>
        request<Device>('device/register', {method: 'POST', body: JSON.stringify(data)}),

    submitReport: (data: SubmitReportRequest) =>
        request<void>('report/submit', {method: 'POST', body: JSON.stringify(data)}),

    getAllDevices: async (): Promise<Device[]> => {
        const res = await request<{ message: string; data: Device[] }>('device');

        return res.data;
    },

    getDeviceReport: async (id: string): Promise<{ device: Device; reports: StatusReport[] }> => {
        const res = await request<{ message: string; data: DeviceDetailResponse }>(`report/${id}`);
        return {
            device: res.data.deviceInfoResponse,
            reports: res.data.reports,
        }
    }
};