export type DeviceStatus = 'ONLINE' | 'OFFLINE' | 'DEGRADED';

export interface Device {
    id: number;
    deviceId: string,
    name: string;
    type: string;
    ipAddress: string;
    location: string;
    deviceStatus: DeviceStatus;
    createdAt: string;
    lastReport: string | null;
    isStale: boolean;
}

export interface StatusReport {
    id: number;
    deviceId: string;
    deviceStatus: DeviceStatus;
    message: string | null;
    createdAt: string;
}

export interface DeviceDetailResponse{
    deviceInfoResponse: Device;
    reports: StatusReport[];
    totalElements: number;
    totalPages: number;
    hasNext: boolean;
}

export interface AddDeviceRequest {
    name: string;
    type: string;
    ipAddress: string;
    location: string;
    deviceId: string;
}

export interface SubmitReportRequest {
    deviceId: string;
    deviceStatus: DeviceStatus;
    message?: string;
}